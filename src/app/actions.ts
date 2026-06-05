'use server';

import { getSupabaseClient } from '@/lib/supabase';
import { revalidatePath } from 'next/cache';

export async function updateCourseProgress(courseId: string, newProgress: number) {
  const supabase = getSupabaseClient();
  const progress = Math.min(100, Math.max(0, newProgress));

  if (!supabase) {
    // Return success to simulate progress update in demo mode
    return { success: true, demo: true, progress };
  }

  const { error } = await supabase
    .from('courses')
    .update({ progress })
    .eq('id', courseId);

  if (error) {
    console.error('Failed to update progress:', error.message);
    return { success: false, error: error.message };
  }

  revalidatePath('/');
  revalidatePath('/courses');
  return { success: true, progress };
}
