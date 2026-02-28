# Supabase Setup Instructions for DisciplineOS

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Fill in:
   - Project name: `disciplineos`
   - Database password: (save this securely)
   - Region: Choose closest to your users
5. Click "Create new project"
6. Wait for project to be ready (1-2 minutes)

## 2. Get Your API Keys

1. Go to Project Settings → API
2. Copy these values:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (keep secret!)

## 3. Run Database Schema

1. Go to SQL Editor in Supabase dashboard
2. Copy the contents of `supabase/schema.sql`
3. Paste and click "Run"
4. Verify tables were created in Table Editor

## 4. Configure Authentication

### Email/Password Authentication
1. Go to Authentication → Providers
2. Email provider should be enabled by default
3. Configure settings:
   - Enable email confirmations (optional for dev)
   - Set minimum password length to 8

### Google OAuth Setup
1. Go to Authentication → Providers → Google
2. Enable Google provider
3. You'll need to set up Google Cloud Console:

#### Google Cloud Console Setup:
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Go to APIs & Services → Credentials
4. Click "Create Credentials" → "OAuth client ID"
5. Configure consent screen if prompted
6. Application type: "Web application"
7. Authorized JavaScript origins:
   - `http://localhost:3000` (development)
   - `https://your-domain.com` (production)
8. Authorized redirect URIs:
   - `https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback`
   - (Get this URL from Supabase Auth → Providers → Google)
9. Copy Client ID and Client Secret
10. Paste into Supabase Google provider settings

## 5. Configure Redirect URLs

1. Go to Authentication → URL Configuration
2. Set:
   - Site URL: `http://localhost:3000` (or your production URL)
   - Redirect URLs: 
     - `http://localhost:3000/auth/callback`
     - `https://your-production-domain.com/auth/callback`

## 6. Environment Variables

Create `.env.local` in your project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 7. Verify Setup

Run the development server:
```bash
npm run dev
```

1. Navigate to http://localhost:3000
2. Try signing up with email
3. Try signing in with Google
4. Verify habits can be created

## Troubleshooting

### RLS Blocking Queries
- Ensure user is authenticated before making requests
- Check RLS policies in SQL Editor

### Google OAuth Not Working
- Verify redirect URI matches exactly (no trailing slash issues)
- Check Google Cloud Console for any errors

### Database Errors
- Check SQL Editor for syntax errors
- Verify tables exist in Table Editor
- Check column names match your queries

## Production Deployment (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_APP_URL` (your Vercel domain)
4. Update Supabase redirect URLs with your Vercel domain
5. Deploy!
