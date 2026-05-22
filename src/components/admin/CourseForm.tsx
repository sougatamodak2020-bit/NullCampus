import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "../ui/select";
import { Loader2 } from "lucide-react";

const courseSchema = z.object({
  title: z.string().min(2, "Title is too short"),
  description: z.string().min(10, "Description is too short"),
  faculty: z.string().min(2, "Faculty name is required"),
  instructorRole: z.string().optional(),
  category: z.string().min(1, "Please select a category"),
  price: z.string().min(1, "Price is required"),
  originalPrice: z.string().optional(),
  image: z.string().url("Please enter a valid image URL"),
  level: z.string().min(1, "Level is required"),
  duration: z.string().min(1, "Duration is required"),
});

type CourseFormValues = z.infer<typeof courseSchema>;

interface CourseFormProps {
  onSubmit: (values: CourseFormValues) => void;
  initialValues?: Partial<CourseFormValues> | null;
  isLoading?: boolean;
}

export function CourseForm({ onSubmit, initialValues, isLoading }: CourseFormProps) {
  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema),
    defaultValues: initialValues || {
      category: "Development",
      level: "Beginner",
    }
  });

  useEffect(() => {
    if (initialValues) {
      reset(initialValues as CourseFormValues);
    } else {
      reset({
        category: "Development",
        level: "Beginner",
        title: "",
        description: "",
        faculty: "",
        instructorRole: "",
        price: "",
        originalPrice: "",
        image: "",
        duration: ""
      });
    }
  }, [initialValues, reset]);

  const currentCategory = watch("category");
  const currentLevel = watch("level");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 text-cream">
      <div className="space-y-2">
        <Label htmlFor="title" className="text-[10px] uppercase tracking-widest text-gold font-bold">Course Title</Label>
        <Input 
          id="title" 
          {...register("title")} 
          placeholder="e.g. Full-Stack Mastery"
          className="bg-charcoal/50 border-white/10 rounded-none focus-visible:ring-gold/50"
        />
        {errors.title && <span className="text-burgundy text-[10px] uppercase font-bold">{errors.title.message}</span>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="faculty" className="text-[10px] uppercase tracking-widest text-gold font-bold">Faculty Lead</Label>
          <Input 
            id="faculty" 
            {...register("faculty")} 
            placeholder="e.g. John Doe"
            className="bg-charcoal/50 border-white/10 rounded-none focus-visible:ring-gold/50"
          />
          {errors.faculty && <span className="text-burgundy text-[10px] uppercase font-bold">{errors.faculty.message}</span>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="instructorRole" className="text-[10px] uppercase tracking-widest text-gold font-bold">Faculty Role</Label>
          <Input 
            id="instructorRole" 
            {...register("instructorRole")} 
            placeholder="e.g. Senior Architect"
            className="bg-charcoal/50 border-white/10 rounded-none focus-visible:ring-gold/50"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-[10px] uppercase tracking-widest text-gold font-bold">Master's Intent (Description)</Label>
        <Textarea 
          id="description" 
          {...register("description")} 
          placeholder="Describe the philosophical and technical journey..."
          className="bg-charcoal/50 border-white/10 rounded-none min-h-[100px] focus-visible:ring-gold/50"
        />
        {errors.description && <span className="text-burgundy text-[10px] uppercase font-bold">{errors.description.message}</span>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-[10px] uppercase tracking-widest text-gold font-bold">Category</Label>
          <Select 
            value={currentCategory} 
            onValueChange={(val) => setValue("category", val)}
          >
            <SelectTrigger className="bg-charcoal/50 border-white/10 rounded-none focus:ring-gold/50">
              <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent className="bg-charcoal border-white/10 text-cream rounded-none">
              <SelectItem value="Development">Development</SelectItem>
              <SelectItem value="Design">Design</SelectItem>
              <SelectItem value="Data Science">Data Science</SelectItem>
              <SelectItem value="Modern Alchemy">Modern Alchemy</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label className="text-[10px] uppercase tracking-widest text-gold font-bold">Level</Label>
          <Select 
            value={currentLevel} 
            onValueChange={(val) => setValue("level", val)}
          >
            <SelectTrigger className="bg-charcoal/50 border-white/10 rounded-none focus:ring-gold/50">
              <SelectValue placeholder="Select Level" />
            </SelectTrigger>
            <SelectContent className="bg-charcoal border-white/10 text-cream rounded-none">
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediate">Intermediate</SelectItem>
              <SelectItem value="Advanced">Advanced Tier IV</SelectItem>
              <SelectItem value="Certificate">Certificate</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="price" className="text-[10px] uppercase tracking-widest text-gold font-bold">Offer Price</Label>
          <Input 
            id="price" 
            {...register("price")} 
            placeholder="₹4,999"
            className="bg-charcoal/50 border-white/10 rounded-none focus-visible:ring-gold/50"
          />
          {errors.price && <span className="text-burgundy text-[10px] uppercase font-bold">{errors.price.message}</span>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="originalPrice" className="text-[10px] uppercase tracking-widest text-gold font-bold">Original Price</Label>
          <Input 
            id="originalPrice" 
            {...register("originalPrice")} 
            placeholder="₹9,999"
            className="bg-charcoal/50 border-white/10 rounded-none focus-visible:ring-gold/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="duration" className="text-[10px] uppercase tracking-widest text-gold font-bold">Duration</Label>
          <Input 
            id="duration" 
            {...register("duration")} 
            placeholder="e.g. 40 hours"
            className="bg-charcoal/50 border-white/10 rounded-none focus-visible:ring-gold/50"
          />
          {errors.duration && <span className="text-burgundy text-[10px] uppercase font-bold">{errors.duration.message}</span>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="image" className="text-[10px] uppercase tracking-widest text-gold font-bold">Image URL</Label>
          <Input 
            id="image" 
            {...register("image")} 
            placeholder="https://images.unsplash.com/..."
            className="bg-charcoal/50 border-white/10 rounded-none focus-visible:ring-gold/50"
          />
          {errors.image && <span className="text-burgundy text-[10px] uppercase font-bold">{errors.image.message}</span>}
        </div>
      </div>

      <Button 
        type="submit" 
        disabled={isLoading}
        className="w-full bg-gold text-charcoal hover:bg-gold/90 rounded-none h-14 uppercase tracking-[0.2em] font-bold mt-8 shadow-2xl"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Synchronizing Registry...
          </>
        ) : initialValues ? "Update Protocol" : "Archive New Discipline"}
      </Button>
    </form>
  );
}
