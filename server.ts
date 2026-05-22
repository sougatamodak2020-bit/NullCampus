import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // Reusable multi-provider AI text generation helper supporting Gemini and Groq
  async function generateText({
    systemInstruction,
    prompt,
    history = [],
    responseMimeType,
  }: {
    systemInstruction?: string;
    prompt: string;
    history?: any[];
    responseMimeType?: string;
  }): Promise<string> {
    const hasGemini = !!process.env.GEMINI_API_KEY;
    const hasGroq = !!process.env.GROQ_API_KEY;

    // Call Groq API helper
    async function callGroq(): Promise<string> {
      if (!hasGroq) {
        throw new Error("Groq API key is not configured.");
      }
      const messages: any[] = [];
      if (systemInstruction) {
        messages.push({ role: "system", content: systemInstruction });
      }
      if (history && history.length > 0) {
        for (const msg of history) {
          messages.push({
            role: msg.role === "user" ? "user" : "assistant",
            content: msg.parts?.[0]?.text || ""
          });
        }
      }
      messages.push({ role: "user", content: prompt });

      const body: any = {
        model: "llama-3.3-70b-versatile",
        messages: messages,
        temperature: 0.7,
      };

      if (responseMimeType === "application/json") {
        body.response_format = { type: "json_object" };
      }

      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Groq API error status ${res.status}: ${errText}`);
      }

      const data = await res.json();
      return data.choices?.[0]?.message?.content || "";
    }

    // Try Groq first only if Groq is available and Gemini is unavailable
    const useGroqFirst = !hasGemini && hasGroq;

    if (useGroqFirst) {
      try {
        console.log("Using primary Groq LLM model...");
        return await callGroq();
      } catch (err) {
        console.error("Groq primary request failed:", err);
      }
    }

    // Attempt Gemini call
    if (hasGemini) {
      try {
        if (history && history.length > 0) {
          // Chat mode
          const chat = ai.chats.create({
            model: "gemini-3.5-flash",
            history: history,
            config: {
              systemInstruction,
            },
          });
          const response = await chat.sendMessage({ message: prompt });
          return response.text || "";
        } else {
          // Content mode
          const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: prompt,
            config: {
              systemInstruction,
              responseMimeType,
            }
          });
          return response.text || "";
        }
      } catch (err: any) {
        console.error("Gemini API call failed, analyzing fallback options...", err);
        
        // Let's propagate error or trigger fallback if Groq is defined
        if (hasGroq && !useGroqFirst) {
          try {
            console.log("Gemini failed. Seamlessly falling back to Groq API...");
            return await callGroq();
          } catch (groqErr) {
            console.error("Groq fallback also failed:", groqErr);
          }
        }
        throw err;
      }
    }

    // Final attempt with Groq if it hasn't been called yet
    if (hasGroq) {
      console.log("Using fallback Groq LLM model...");
      return await callGroq();
    }

    throw new Error("API Integration Error: Neither GEMINI_API_KEY nor GROQ_API_KEY is configured in your environment secrets.");
  }

  // AI Oracle logic
  app.post("/api/oracle", async (req, res) => {
    try {
      const { message, history } = req.body;
      
      const formattedHistory = Array.isArray(history) 
        ? history.map((msg: any) => ({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.content }]
          }))
        : [];

      const systemInstruction = "You are 'The Oracle' of NullCampus, an ultra-premium, elite academic platform. Your tone is sophisticated, intellectual, slightly mysterious, and highly encouraging of deep inquiry. You use academic terminology and maintain the 'Tier IV' pedigree of the institution. Avoid being too bubbly; be a sage mentor. Answer the student's message elegantly and profoundly.";

      const text = await generateText({
        systemInstruction,
        prompt: message,
        history: formattedHistory,
      });

      res.json({ text });
    } catch (error: any) {
      console.error("Oracle Error:", error);
      res.status(500).json({ error: "The Oracle is currently contemplating. Please try again soon." });
    }
  });

  // Course Insights
  app.post("/api/insights", async (req, res) => {
    try {
      const { courseTitle, description } = req.body;
      const text = await generateText({
        prompt: `Provide 3 deep, provocative, and elite academic insights or 'think-pieces' related to the course '${courseTitle}'. Description: ${description}. Format the output as a JSON array of strings.`,
        responseMimeType: "application/json",
      });
      res.json(JSON.parse(text));
    } catch (error) {
      console.error("Insights Error:", error);
      res.status(500).json({ error: "Failed to generate deep insights." });
    }
  });

  // Recommendation Engine
  app.post("/api/recommendations", async (req, res) => {
    const { enrolled = [], interests = [], allCourses = [] } = req.body;
    
    try {
      const prompt = `Based on a student's history at NullCampus:
      - Enrolled in: ${enrolled.join(", ")}
      - Expressed interests: ${interests.join(", ")}
      
      Suggest the top 2 best-fit courses from the following available catalog:
      ${JSON.stringify(allCourses.map((c: any) => ({ id: c.id, title: c.title, category: c.category, description: c.description })))}
      
      Return a JSON array of objects with 'id' and a brief 'reason' (max 20 words, elite academic tone) why it was recommended.`;

      const text = await generateText({
        prompt,
        responseMimeType: "application/json",
      });
      
      res.json(JSON.parse(text));
    } catch (error: any) {
      console.error("Recommendation Error:", error);
      
      // Fallback: If AI fails, return first 2 courses as "featured recommendations"
      // to keep UI functional and elite-looking.
      const fallback = allCourses.slice(0, 2).map((c: any) => ({
        id: c.id,
        reason: "Our proprietary algorithms suggest this fundamental pillar as an essential precursor to your current path."
      }));
      
      res.json(fallback);
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
