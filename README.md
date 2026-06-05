# NexLearn — Student Dashboard

A high-fidelity, animated student learning dashboard built with Next.js 15, Supabase, Framer Motion, and Tailwind CSS v4.

![Dark Theme](https://img.shields.io/badge/theme-dark-1a1a2e?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue?style=flat-square&logo=typescript)

## Architecture

### Server / Client Component Split

The application follows Next.js App Router conventions with a clear separation between server and client responsibilities:

**Server Components (RSC):**
- `app/page.tsx` — The main dashboard page. Contains `CoursesSection`, an async server component that fetches course data from Supabase (or falls back to demo data).
- `app/layout.tsx` — Root layout. Renders the sidebar and wraps children in a semantic `<main>` element.
- `app/loading.tsx` — Route-level loading UI shown while the page streams in.

**Client Components (`'use client'`):**
- `Sidebar` — Manages collapsed/expanded state and active navigation with `layoutId` animations.
- `HeroCard` — Animated greeting card with SVG streak ring, stat pills, and gradient mesh.
- `CourseCard` — Individual course tile with spring-animated progress bar and hover elevation.
- `ActivityCard` — Contribution heatmap with staggered cell entrance.
- `BentoGrid` — Motion wrapper providing staggered children entrance.
- `SkeletonDashboard` — Shimmer-animated loading state matching the grid layout.

### Data Flow

```
Supabase (PostgreSQL)
    ↓
lib/supabase.ts → getSupabaseClient()
    ↓
lib/courses.ts → fetchCourses()
    ↓
app/page.tsx → CoursesSection (async RSC, wrapped in <Suspense>)
    ↓
CourseCard (client) — receives typed Course props
```

If `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are not set, the app seamlessly falls back to demo data with a simulated 1.2s delay (to demonstrate loading skeletons).

### Animation Strategy

All animations use `transform` and `opacity` exclusively to avoid layout shifts (CLS = 0):
- **Entrance:** `translateY` + `opacity` with spring physics via Framer Motion
- **Hover:** `scale(1.01–1.02)` using `type: "spring"` with `stiffness: 300, damping: 20`
- **Navigation:** `layoutId` for smooth active indicator transitions
- **Progress bars:** Spring-animated `width` from 0% → target, staggered by card index

### Responsive Breakpoints

| Breakpoint     | Layout                                          |
|----------------|--------------------------------------------------|
| Desktop >1024  | Full sidebar + 3-column bento grid               |
| Tablet 768-1024| Icon-only sidebar + 2-column grid                |
| Mobile <768    | Bottom navigation bar + single-column stack      |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Environment Variables

Copy the example file and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

> **Note:** The app works without Supabase credentials — it will use demo data automatically.

### Database Setup (Optional)

If you have a Supabase project, create the `courses` table:

```sql
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Code'),
  ('Next.js & Server Components', 42, 'Layers'),
  ('UI Motion & Interaction', 90, 'Sparkles'),
  ('Database Design with Postgres', 28, 'Database');
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Database:** Supabase (PostgreSQL)

## Challenges & Decisions

1. **Tailwind v4 Migration:** The project uses CSS-first configuration via `@theme inline` instead of the legacy `tailwind.config.ts` approach. Custom animation keyframes are defined directly in `globals.css`.

2. **Zero Layout Shifts:** All hover and entrance animations are constrained to `transform` and `opacity` properties, which are composited on the GPU and don't trigger layout recalculation.

3. **Deterministic Heatmap:** The activity card uses a seeded pseudo-random number generator to produce consistent contribution data across renders, avoiding hydration mismatches between server and client.

4. **Graceful Degradation:** The Supabase integration degrades gracefully — missing credentials, network errors, and empty responses all fall back to realistic demo data with simulated latency.
