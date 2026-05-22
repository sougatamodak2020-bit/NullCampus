-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- PROFILES
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  username TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  tier TEXT DEFAULT 'Scholar',
  protocol_points INTEGER DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- COURSES
CREATE TABLE IF NOT EXISTS courses (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT,
  tag TEXT,
  level TEXT,
  duration TEXT,
  price TEXT,
  original_price TEXT,
  instructor_role TEXT,
  faculty TEXT,
  image TEXT,
  description TEXT,
  rating NUMERIC DEFAULT 0,
  reviews INTEGER DEFAULT 0,
  enrollment_count INTEGER DEFAULT 0,
  resources JSONB DEFAULT '[]',
  curriculum JSONB DEFAULT '[]', -- Array of modules
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- USER INTERESTS (For recommendations)
CREATE TABLE IF NOT EXISTS user_interests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  interest TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, interest)
);

-- ENROLLMENTS
CREATE TABLE IF NOT EXISTS enrollments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  course_id UUID REFERENCES courses ON DELETE CASCADE NOT NULL,
  progress INTEGER DEFAULT 0,
  status TEXT DEFAULT 'active', -- active, completed
  enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, course_id)
);

-- ACHIEVEMENTS
CREATE TABLE IF NOT EXISTS achievements (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  icon TEXT,
  description TEXT,
  awarded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Set up Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_interests ENABLE ROW LEVEL SECURITY;

-- POLICIES
-- Profiles
DO $$ BEGIN
  CREATE POLICY "Public profiles are viewable by everyone." ON profiles FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "Users can manage their own profile." ON profiles ALL USING (auth.uid() = id);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Courses (Public Read)
DO $$ BEGIN
  CREATE POLICY "Courses are viewable by everyone." ON courses FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Enrollments
DO $$ BEGIN
  CREATE POLICY "Enrollments are viewable by owner." ON enrollments FOR SELECT USING (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "Users can enroll themselves." ON enrollments FOR INSERT WITH CHECK (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Achievements
DO $$ BEGIN
  CREATE POLICY "Achievements are viewable by everyone." ON achievements FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Interests
DO $$ BEGIN
  CREATE POLICY "Users can manage their own interests." ON user_interests ALL USING (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- SEED DATA
INSERT INTO courses (slug, title, category, tag, level, duration, price, original_price, instructor_role, faculty, image, description, rating, reviews, enrollment_count, resources, curriculum)
VALUES 
(
  'web-development-masterclass', 
  'Web Development Masterclass', 
  'Development', 
  '50% OFF', 
  'Beginner', 
  '40 hours', 
  '₹4,999', 
  '₹9,999', 
  'Senior Full-Stack Developer', 
  'John Doe', 
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200',
  'A comprehensive journey from zero to hero in web development. Master HTML, CSS, JavaScript, React, and Node.js with real-world projects.',
  4.8,
  156,
  2500,
  '["40 hours of on-demand video", "156 downloadable resources", "Full lifetime access", "Certificate of completion"]',
  '[{"title": "Frontend Fundamentals", "lessons": ["HTML5 Semantic Structure", "Advanced CSS3"], "duration": "10 Hours"}]'
),
(
  'ui-ux-design-fundamentals', 
  'UI/UX Design Fundamentals', 
  'Design', 
  '54% OFF', 
  'Intermediate', 
  '30 hours', 
  '₹3,999', 
  '₹7,999', 
  'Lead UX Designer', 
  'Jane Smith', 
  'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1200',
  'Master the art of creating beautiful and functional user interfaces. Learn design thinking and prototyping.',
  4.9,
  120,
  1800,
  '["30 hours of design content", "Figma tutorials", "Certificate of completion"]',
  '[{"title": "Design Thinking", "lessons": ["User Research", "Wireframing"], "duration": "8 Hours"}]'
)
ON CONFLICT (slug) DO NOTHING;
