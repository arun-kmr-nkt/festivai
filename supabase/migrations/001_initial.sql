-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- PROFILES table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT,
  avatar_url TEXT,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'business')),
  generations_used INTEGER DEFAULT 0,
  generations_limit INTEGER DEFAULT 10,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- PROJECTS table
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL DEFAULT 'Untitled Design',
  thumbnail TEXT,
  canvas_data TEXT NOT NULL DEFAULT '{}',
  width INTEGER NOT NULL DEFAULT 1080,
  height INTEGER NOT NULL DEFAULT 1080,
  festival TEXT,
  industry TEXT,
  template_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- TEMPLATES table
CREATE TABLE IF NOT EXISTS public.templates (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  thumbnail TEXT NOT NULL,
  category TEXT NOT NULL,
  festival TEXT,
  industry TEXT,
  tags TEXT[] DEFAULT '{}',
  is_premium BOOLEAN DEFAULT FALSE,
  is_trending BOOLEAN DEFAULT FALSE,
  canvas_data TEXT,
  width INTEGER DEFAULT 1080,
  height INTEGER DEFAULT 1080,
  usage_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- BRAND_KITS table
CREATE TABLE IF NOT EXISTS public.brand_kits (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL UNIQUE,
  business_name TEXT NOT NULL DEFAULT '',
  tagline TEXT,
  primary_color TEXT DEFAULT '#FF6B35',
  secondary_color TEXT DEFAULT '#FFD700',
  accent_color TEXT DEFAULT '#C0392B',
  logo_url TEXT,
  font_heading TEXT DEFAULT 'Poppins',
  font_body TEXT DEFAULT 'Open Sans',
  phone TEXT,
  email TEXT,
  address TEXT,
  website TEXT,
  instagram_handle TEXT,
  facebook_handle TEXT,
  whatsapp_number TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ROW LEVEL SECURITY
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brand_kits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.templates ENABLE ROW LEVEL SECURITY;

-- PROFILES policies
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Service role can insert profiles" ON public.profiles
  FOR INSERT WITH CHECK (TRUE);

-- PROJECTS policies
CREATE POLICY "Users can view own projects" ON public.projects
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own projects" ON public.projects
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own projects" ON public.projects
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own projects" ON public.projects
  FOR DELETE USING (auth.uid() = user_id);

-- BRAND_KITS policies
CREATE POLICY "Users can view own brand kit" ON public.brand_kits
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own brand kit" ON public.brand_kits
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own brand kit" ON public.brand_kits
  FOR UPDATE USING (auth.uid() = user_id);

-- TEMPLATES policies (public read)
CREATE POLICY "Anyone can view templates" ON public.templates
  FOR SELECT USING (TRUE);

-- AUTO-CREATE PROFILE on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- AUTO-UPDATE updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_brand_kits_updated_at BEFORE UPDATE ON public.brand_kits
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- INDEXES for performance
CREATE INDEX IF NOT EXISTS idx_projects_user_id ON public.projects(user_id);
CREATE INDEX IF NOT EXISTS idx_projects_updated_at ON public.projects(updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_templates_category ON public.templates(category);
CREATE INDEX IF NOT EXISTS idx_templates_festival ON public.templates(festival);
CREATE INDEX IF NOT EXISTS idx_templates_trending ON public.templates(is_trending);

-- SEED some demo templates
INSERT INTO public.templates (title, description, thumbnail, category, festival, is_trending, tags) VALUES
('Diwali Glow', 'Beautiful Diwali greeting with golden glow', 'https://picsum.photos/seed/diwali1/400/400', 'festival', 'diwali', true, ARRAY['diwali', 'festival', 'greeting']),
('Holi Colors', 'Vibrant Holi celebration poster', 'https://picsum.photos/seed/holi1/400/400', 'festival', 'holi', true, ARRAY['holi', 'colors', 'celebration']),
('Eid Mubarak', 'Elegant Eid greeting card', 'https://picsum.photos/seed/eid1/400/400', 'festival', 'eid', false, ARRAY['eid', 'mubarak', 'greeting']),
('Admissions 2024', 'School admissions announcement', 'https://picsum.photos/seed/school1/400/400', 'educational', 'admissions-open', true, ARRAY['admissions', 'school', 'education']),
('Grand Opening', 'Business launch announcement', 'https://picsum.photos/seed/opening1/400/400', 'business', 'grand-opening', true, ARRAY['opening', 'launch', 'business']),
('Independence Day', 'Patriotic Independence Day poster', 'https://picsum.photos/seed/india1/400/400', 'national', 'independence-day', false, ARRAY['independence', 'patriotic', 'india']);
