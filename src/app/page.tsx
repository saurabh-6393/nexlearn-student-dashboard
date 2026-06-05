import { Suspense } from "react";
import { fetchCourses } from "@/lib/courses";
import BentoGrid, { BentoHero, BentoWide, BentoCell } from "@/components/BentoGrid";
import HeroCard from "@/components/HeroCard";
import CourseCard from "@/components/CourseCard";
import ActivityCard from "@/components/ActivityCard";
import SkeletonDashboard from "@/components/SkeletonDashboard";

async function CoursesSection() {
  const courses = await fetchCourses();

  return (
    <>
      {courses.map((course, i) => (
        <BentoCell key={course.id}>
          <CourseCard course={course} index={i} />
        </BentoCell>
      ))}
    </>
  );
}

export default function DashboardPage() {
  return (
    <BentoGrid>
      <BentoHero>
        <HeroCard />
      </BentoHero>

      <Suspense
        fallback={
          <>
            <BentoCell>
              <div className="h-48 animate-pulse rounded-2xl bg-zinc-900" />
            </BentoCell>
            <BentoCell>
              <div className="h-48 animate-pulse rounded-2xl bg-zinc-900" />
            </BentoCell>
            <BentoCell>
              <div className="h-48 animate-pulse rounded-2xl bg-zinc-900" />
            </BentoCell>
            <BentoCell>
              <div className="h-48 animate-pulse rounded-2xl bg-zinc-900" />
            </BentoCell>
          </>
        }
      >
        <CoursesSection />
      </Suspense>

      <BentoWide>
        <ActivityCard />
      </BentoWide>
    </BentoGrid>
  );
}
