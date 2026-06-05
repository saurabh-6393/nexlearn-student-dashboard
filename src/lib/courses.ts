import { getSupabaseClient } from './supabase';
import type { Course } from '@/types';

const demoCourses: Course[] = [
  {
    id: '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
    title: 'Advanced React Patterns',
    progress: 75,
    icon_name: 'Code',
    created_at: new Date().toISOString(),
  },
  {
    id: '2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e',
    title: 'Next.js & Server Components',
    progress: 42,
    icon_name: 'Layers',
    created_at: new Date().toISOString(),
  },
  {
    id: '3c4d5e6f-7a8b-9c0d-1e2f-3a4b5c6d7e8f',
    title: 'UI Motion & Interaction',
    progress: 90,
    icon_name: 'Sparkles',
    created_at: new Date().toISOString(),
  },
  {
    id: '4d5e6f7a-8b9c-0d1e-2f3a-4b5c6d7e8f9a',
    title: 'Database Design with Postgres',
    progress: 28,
    icon_name: 'Database',
    created_at: new Date().toISOString(),
  },
];

export async function fetchCourses(): Promise<Course[]> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    await new Promise((r) => setTimeout(r, 1200));
    return demoCourses;
  }

  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Failed to fetch courses:', error.message);
    return demoCourses;
  }

  return (data as Course[]) ?? demoCourses;
}
