import { fetchCourses } from '@/lib/courses';
import CourseCard from '@/components/CourseCard';
import BentoGrid, { BentoCell } from '@/components/BentoGrid';

export const revalidate = 0; // Disable cache to see database updates instantly

export default async function CoursesPage() {
  const courses = await fetchCourses();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Your Courses</h1>
        <p className="text-sm text-zinc-400 mt-1">
          Select a course to view lessons and update your progress.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, i) => (
          <CourseCard key={course.id} course={course} index={i} />
        ))}
      </div>
    </div>
  );
}
