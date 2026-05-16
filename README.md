# 🎪 FestivaAI — AI-Powered Festival Creative Maker

> Create stunning festival banners, WhatsApp ads, and social media creatives for Indian businesses in 30 seconds using AI. **100% Free to build and deploy.**

![FestivaAI](https://image.pollinations.ai/prompt/FestivaAI%20Indian%20festival%20creative%20SaaS%20app%20banner%20colorful%20Diwali%20Holi?width=1200&height=400&nologo=true)

## ✨ Features

- 🤖 **AI Content Generation** — Headlines, body copy, CTAs, hashtags via OpenRouter free models + Pollinations AI
- 🎨 **Canva-like Editor** — Fabric.js drag & drop canvas editor with layers, text, shapes, images
- 🪔 **50+ Festival Templates** — Diwali, Holi, Eid, Independence Day, school admissions, and more
- 🏢 **16+ Industry Types** — Schools, restaurants, hospitals, retail, gyms, real estate, NGOs, and more
- 📱 **Multi-Platform Sizes** — Instagram, WhatsApp, Facebook, Twitter, print-ready
- 🌐 **3 Language Support** — English, Hindi, Hinglish
- 💾 **Brand Kit** — Save logo, colors, fonts, contact details
- 📥 **Free Export** — PNG, JPG, PDF downloads
- 🔐 **Auth** — Google + email/password via Supabase
- 👑 **Admin Panel** — User & template management

## 🆓 Free Tech Stack

| Layer | Technology | Free Tier |
|-------|-----------|-----------|
| Frontend | Next.js 14 + TypeScript | ✅ |
| Styling | Tailwind CSS + ShadCN | ✅ |
| Database | Supabase PostgreSQL | ✅ 500MB |
| Auth | Supabase Auth | ✅ 50k MAU |
| Storage | Supabase Storage | ✅ 1GB |
| Hosting | Vercel | ✅ |
| AI Images | Pollinations AI | ✅ No key needed |
| AI Text | OpenRouter (free models) | ✅ |
| Canvas | Fabric.js | ✅ |
| State | Zustand | ✅ |

## 🚀 Deploy in 15 Minutes

### Step 1 — Clone & Push to GitHub
```bash
git clone <your-repo> festivai
cd festivai
git init
git add .
git commit -m "Initial FestivaAI commit"
git remote add origin https://github.com/YOUR_USERNAME/festivai.git
git push -u origin main
```

### Step 2 — Setup Supabase (Free)
1. Go to [supabase.com](https://supabase.com) → New Project
2. Copy your **Project URL** and **Anon Key** from Settings → API
3. Go to SQL Editor → paste contents of `supabase/migrations/001_initial.sql` → Run
4. Go to Storage → Create buckets: `assets`, `logos` (set to Public)
5. Go to Authentication → Providers → Enable Google OAuth

### Step 3 — Deploy on Vercel (Free)
1. Go to [vercel.com](https://vercel.com) → New Project → Import GitHub repo
2. Framework: **Next.js** (auto-detected)
3. Add Environment Variables:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
OPENROUTER_API_KEY=sk-or-your-key  # Optional, free at openrouter.ai
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
ADMIN_EMAIL=your@email.com
```
4. Click **Deploy** → Done! 🎉

### Step 4 — Configure Supabase Auth Redirect
1. Supabase Dashboard → Authentication → URL Configuration
2. Site URL: `https://your-app.vercel.app`
3. Redirect URLs: `https://your-app.vercel.app/api/auth/callback`

## 🏗️ Project Structure

```
festivai/
├── app/
│   ├── (auth)/               # Login & Signup pages
│   │   ├── login/
│   │   └── signup/
│   ├── (dashboard)/          # Protected dashboard pages
│   │   ├── dashboard/        # Main dashboard
│   │   ├── create/           # AI creation wizard
│   │   ├── editor/[id]/      # Fabric.js canvas editor
│   │   ├── templates/        # Template marketplace
│   │   ├── brand-kit/        # Brand identity management
│   │   └── projects/         # Saved projects
│   ├── (admin)/admin/        # Admin panel
│   ├── api/                  # API routes
│   │   ├── ai/generate/      # AI content + image generation
│   │   ├── projects/         # CRUD for projects
│   │   ├── templates/        # Template listing
│   │   ├── brand-kit/        # Brand kit CRUD
│   │   ├── upload/           # File upload to Supabase Storage
│   │   └── auth/callback/    # OAuth callback
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Landing page
├── components/
│   ├── landing/              # Landing page sections
│   ├── dashboard/            # Dashboard layout components
│   ├── create/               # 4-step creation wizard
│   ├── editor/               # Fabric.js editor components
│   ├── admin/                # Admin panel
│   └── shared/               # Shared components
├── services/
│   ├── ai/                   # AI generation services
│   │   ├── pollinationsService.ts  # Free image generation
│   │   └── captionService.ts       # Free text generation
│   └── export/               # Canvas export (PNG/JPG/PDF)
├── store/                    # Zustand state management
├── hooks/                    # Custom React hooks
├── lib/
│   ├── supabase/             # Supabase client (browser + server)
│   ├── constants.ts          # Festivals, industries, canvas sizes
│   └── utils.ts              # Utility functions
├── types/                    # TypeScript types
├── supabase/migrations/      # Database schema
├── .env.example              # Environment variables template
├── vercel.json               # Vercel deployment config
└── middleware.ts             # Auth protection middleware
```

## 🤖 AI Generation Strategy (100% Free)

### Images — Pollinations AI
- **No API key required** — completely free
- Endpoint: `https://image.pollinations.ai/prompt/{prompt}`
- Used for: festival backgrounds, decorative elements
- Models: Flux (default), Stable Diffusion

### Text — OpenRouter Free Models
- Sign up at [openrouter.ai](https://openrouter.ai) for free
- Free models: `meta-llama/llama-3.1-8b-instruct:free`
- Used for: headlines, body copy, CTAs, hashtags
- Fallback: Pollinations text endpoint (no key needed)
- Ultimate fallback: pre-built template content

### Generation Flow
```
User Input → Rate Limit Check → AI Text (OpenRouter/Pollinations) 
→ AI Background (Pollinations) → Canvas Builder → Editor
```

## 💰 Cost Optimization

- **0 server costs** — serverless Vercel functions
- **0 database costs** — Supabase free tier (500MB, 50k MAU)
- **0 AI costs** — Pollinations AI (free), OpenRouter free models
- **0 storage costs** — Supabase Storage free tier (1GB)
- Daily generation limit (10/user) prevents abuse

## 🔮 Future Monetization (Architecture Ready)

- Stripe integration for Pro plans
- AI credits system
- Premium templates marketplace
- Team workspaces
- White-label API

## 📝 Local Development

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Fill in your Supabase credentials

# Run development server
npm run dev

# Open http://localhost:3000
```

## 📊 Database Schema

- **profiles** — User profiles (extends Supabase auth)
- **projects** — User-created designs (Fabric.js canvas JSON)
- **templates** — Pre-built festival templates
- **brand_kits** — Brand identity storage (1 per user)

All tables have RLS (Row Level Security) enabled.

## 🇮🇳 Indian Festival Support

| Festival | Category | Months |
|----------|----------|--------|
| Diwali | Religious | Oct-Nov |
| Holi | Religious | March |
| Eid | Religious | April-May |
| Navratri | Religious | Oct, Apr |
| Ganesh Chaturthi | Religious | Aug-Sep |
| Independence Day | National | August |
| Republic Day | National | January |
| Teachers Day | Educational | September |
| Pongal | Religious | January |
| Onam | Religious | Aug-Sep |
| Durga Puja | Religious | October |
| Raksha Bandhan | Religious | August |
| Christmas | Religious | December |
| + 5 more business occasions | Business | All year |

## 📄 License

MIT License — Free for commercial and personal use.

---

**Built with ❤️ for Indian Businesses**
