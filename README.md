# DisciplineOS

A production-ready discipline tracking system for serious users focused on measurable self-improvement.

## Features

- **Habit Management**: Create, edit, and delete habits with customizable frequency (daily/weekly) and types (binary, duration, count)
- **Daily Tracking**: Mark habits complete, input duration/count values, view daily completion percentage
- **Streak System**: Automatic streak calculation with recovery tokens (1 per 30 days)
- **Discipline Score**: Quantified metric (0-100) based on weekly completion, streak stability, and today's performance
- **Statistics**: Weekly completion charts, monthly heatmap, habit consistency tracking
- **Dark Mode**: Professional, minimal dark UI design

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Supabase (Auth + PostgreSQL)
- **Charts**: Chart.js with react-chartjs-2
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd disciplineos
```

2. Install dependencies:
```bash
npm install
```

3. Set up Supabase:
   - Create a new Supabase project
   - Run the SQL schema from `supabase/schema.sql`
   - Enable Google OAuth (optional)
   - See `supabase/SETUP.md` for detailed instructions

4. Configure environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (dashboard)/        # Protected dashboard routes
│   │   ├── dashboard/      # Main dashboard page
│   │   └── statistics/     # Statistics page
│   ├── auth/               # Auth callback route
│   ├── login/              # Login page
│   ├── signup/             # Signup page
│   └── page.tsx            # Landing page
├── actions/                # Server actions
│   ├── habits.ts           # Habit CRUD operations
│   └── completions.ts      # Completion logging
├── components/             # React components
│   ├── dashboard/          # Dashboard components
│   ├── habits/             # Habit management components
│   └── statistics/         # Chart components
├── hooks/                  # React hooks
│   └── useAuth.tsx         # Auth context and hook
├── lib/                    # Library code
│   └── supabase/           # Supabase clients
├── types/                  # TypeScript types
└── utils/                  # Utility functions
    ├── dates.ts            # Date helpers
    ├── score.ts            # Discipline score calculation
    └── streaks.ts          # Streak calculation
```

## Discipline Score Formula

```
Score = (Weekly Completion Rate × 0.6)
      + (Streak Stability × 0.3)
      + (Today Completion × 0.1)
```

- **Weekly Completion Rate**: Percentage of habits completed this week
- **Streak Stability**: Current streak as a percentage of longest streak
- **Today Completion**: Percentage of daily habits completed today

## Database Schema

### Tables

- **habits**: User habits with type, frequency, threshold
- **completions**: Daily completion records
- **recovery_tokens**: Streak recovery token usage
- **user_settings**: User preferences (timezone, etc.)

All tables have Row-Level Security (RLS) enabled - users can only access their own data.

## Deployment to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Update Supabase redirect URLs with your Vercel domain
5. Deploy

## Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
```

## Security

- Row-Level Security (RLS) enabled on all tables
- Server-side date validation to prevent manipulation
- Input validation on all forms
- Protected        routes via middleware

## License

MIT
