import { Course } from "../components/CourseCard";

export interface ExtendedCourse extends Course {
  originalPrice?: string;
  rating?: number;
  reviews?: number;
  category?: string;
  tag?: string;
  description: string;
  instructorRole?: string;
  resources?: string[];
  enrollments?: string;
  modules?: { title: string; lessons: string[]; duration: string }[];
}

export const COURSES: ExtendedCourse[] = [
  {
    id: "web-dev-masterclass",
    title: "Web Development Masterclass",
    faculty: "John Doe",
    instructorRole: "Senior Full-Stack Developer",
    level: "Beginner",
    duration: "40 hours",
    price: "₹4,999",
    originalPrice: "₹9,999",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200",
    slug: "web-development-masterclass",
    description: "A comprehensive journey from zero to hero in web development. Master HTML, CSS, JavaScript, React, and Node.js with real-world projects.",
    rating: 4.8,
    reviews: 156,
    enrollments: "2,500",
    category: "Development",
    tag: "50% OFF",
    resources: ["40 hours of on-demand video", "156 downloadable resources", "Full lifetime access", "Certificate of completion"],
    modules: [
      {
        title: "Frontend Fundamentals",
        lessons: ["HTML5 Semantic Structure", "Advanced CSS3 & Grid/Flexbox", "Responsive Design Masterclass"],
        duration: "10 Hours"
      },
      {
        title: "JavaScript Engine",
        lessons: ["ES6+ Modern Syntax", "Async/Await & Promises", "DOM Manipulation Mastery"],
        duration: "15 Hours"
      },
      {
        title: "React & Beyond",
        lessons: ["Hooks & State Management", "Framing with motion/react", "Backend Integration with Node.js"],
        duration: "15 Hours"
      }
    ]
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design Fundamentals",
    faculty: "Jane Smith",
    instructorRole: "Lead UX Designer",
    level: "Intermediate",
    duration: "30 hours",
    price: "₹3,999",
    originalPrice: "₹7,999",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1200",
    slug: "ui-ux-design-fundamentals",
    description: "Master the art of creating beautiful and functional user interfaces. Learn design thinking, prototyping, and high-fidelity design using Figma and Adobe XD.",
    rating: 4.9,
    reviews: 120,
    enrollments: "1,800",
    category: "Design",
    tag: "54% OFF",
    resources: ["30 hours of design content", "Design projects and assignments", "Figma & Adobe XD tutorials", "Certificate of completion"],
    modules: [
      {
        title: "Design Thinking",
        lessons: ["User Research & Personas", "Wireframing Strategies", "Information Architecture"],
        duration: "8 Hours"
      },
      {
        title: "Visual Design Mastery",
        lessons: ["Typography & Color Theory", "Component Libraries in Figma", "Prototyping Interaction"],
        duration: "12 Hours"
      },
      {
        title: "UX Research & Portfolio",
        lessons: ["Usability Testing", "Case Study Development", "Career in UX Design"],
        duration: "10 Hours"
      }
    ]
  },
  {
    id: "data-science-python",
    title: "Data Science with Python",
    faculty: "Mike Johnson",
    instructorRole: "Data Science Lead",
    level: "Certificate",
    duration: "50 hours",
    price: "₹5,999",
    originalPrice: "₹12,999",
    image: "https://images.unsplash.com/photo-1551288049-bbbda5366991?auto=format&fit=crop&q=80&w=1200",
    slug: "data-science-with-python",
    description: "Dive deep into data analysis, visualization, and machine learning. Start your career in data science with hands-on projects using real-world datasets.",
    rating: 4.7,
    reviews: 180,
    enrollments: "3,200",
    category: "Data Science",
    tag: "Featured",
    resources: ["50 hours of comprehensive content", "Hands-on Python projects", "Real-world datasets", "Certificate of completion"],
    modules: [
      {
        title: "Python for Data Science",
        lessons: ["NumPy Basics", "Pandas DataFrames", "Data Cleaning Techniques"],
        duration: "15 Hours"
      },
      {
        title: "Data Visualization",
        lessons: ["Matplotlib & Seaborn", "Interactive Maps with Folium", "Storytelling with Data"],
        duration: "15 Hours"
      },
      {
        title: "Machine Learning Foundations",
        lessons: ["Scikit-Learn Algorithms", "Linear & Logistic Regression", "Clustering & Classification"],
        duration: "20 Hours"
      }
    ]
  }
];
