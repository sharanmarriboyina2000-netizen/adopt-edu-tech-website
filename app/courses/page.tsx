import Navbar from "@/components/Navbar";

const courses = [
  {
    title: "Artificial Intelligence",
    slug: "artificial-intelligence",
    description:
      "Build practical AI skills with modern tools, machine learning concepts and real-world projects.",
    icon: "AI",
  },
  {
    title: "Data Science",
    slug: "data-science",
    description:
      "Learn Python, statistics, data analysis, visualization and machine learning through practical projects.",
    icon: "DS",
  },
  {
    title: "Machine Learning",
    slug: "machine-learning",
    description:
      "Understand ML algorithms and build predictive models using real datasets and practical projects.",
    icon: "ML",
  },
  {
    title: "Web Development",
    slug: "web-development",
    description:
      "Master HTML, CSS, JavaScript and modern web development through practical projects.",
    icon: "WD",
  },
  {
    title: "Data Analytics",
    slug: "data-analytics",
    description:
      "Turn raw data into meaningful business insights using analytics tools and practical projects.",
    icon: "DA",
  },
  {
    title: "Cyber Security",
    slug: "cyber-security",
    description:
      "Develop foundational cyber security skills through practical learning and real-world scenarios.",
    icon: "CS",
  },
];

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
              Explore Courses
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Skills that move your career forward.
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Choose a learning path designed around practical skills,
              projects and the technologies used in today's industry.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <div
                key={course.slug}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 font-bold text-white">
                  {course.icon}
                </div>

                <h2 className="mt-7 text-2xl font-bold">
                  {course.title}
                </h2>

                <p className="mt-4 leading-7 text-slate-600">
                  {course.description}
                </p>

                <a
                  href={`/courses/${course.slug}`}
                  className="mt-6 inline-flex font-semibold text-blue-600 hover:text-blue-800"
                >
                  Learn more →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}