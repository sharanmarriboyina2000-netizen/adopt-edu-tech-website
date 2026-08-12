import Navbar from "@/components/Navbar";

const courses = [
  {
    title: "Artificial Intelligence",
    slug: "artificial-intelligence",
    icon: "AI",
    description:
      "Build practical AI skills with modern tools, machine learning concepts and real-world projects.",
    duration: "3 Months",
    mode: "Live Online Training",
    level: "Beginner to Advanced",

    highlights: [
      "Learn practical Artificial Intelligence concepts",
      "Work with modern AI tools and technologies",
      "Understand machine learning fundamentals",
      "Build real-world AI projects",
      "Develop industry-ready practical skills",
    ],

    learn: [
      "Python fundamentals for AI",
      "Machine Learning fundamentals",
      "AI concepts and applications",
      "Working with real-world datasets",
      "Model building and evaluation",
      "Practical AI projects",
    ],

    projects: [
      "AI-based prediction project",
      "Machine Learning model",
      "Real-world AI application",
    ],
  },

  {
    title: "Data Science",
    slug: "data-science",
    icon: "DS",
    description:
      "Learn Python, statistics, data analysis, visualization and machine learning through practical projects.",
    duration: "3 Months",
    mode: "Live Online Training",
    level: "Beginner to Advanced",

    highlights: [
      "Learn Python for Data Science",
      "Understand statistics and data analysis",
      "Create meaningful data visualizations",
      "Work with real-world datasets",
      "Learn Machine Learning fundamentals",
    ],

    learn: [
      "Python programming",
      "NumPy and Pandas",
      "Statistics fundamentals",
      "Data cleaning and preprocessing",
      "Data visualization",
      "Machine Learning basics",
    ],

    projects: [
      "Data analysis project",
      "Business analytics project",
      "Machine Learning prediction project",
    ],
  },

  {
    title: "Machine Learning",
    slug: "machine-learning",
    icon: "ML",
    description:
      "Understand ML algorithms and build predictive models using real datasets and practical projects.",
    duration: "3 Months",
    mode: "Live Online Training",
    level: "Beginner to Advanced",

    highlights: [
      "Understand Machine Learning algorithms",
      "Work with real-world datasets",
      "Build predictive models",
      "Learn model evaluation techniques",
      "Complete practical ML projects",
    ],

    learn: [
      "Machine Learning fundamentals",
      "Supervised Learning",
      "Unsupervised Learning",
      "Regression algorithms",
      "Classification algorithms",
      "Model evaluation",
    ],

    projects: [
      "Prediction model",
      "Classification project",
      "Real-world Machine Learning project",
    ],
  },

  {
    title: "Web Development",
    slug: "web-development",
    icon: "WD",
    description:
      "Master HTML, CSS, JavaScript and modern web development through practical projects.",
    duration: "3 Months",
    mode: "Live Online Training",
    level: "Beginner to Advanced",

    highlights: [
      "Learn modern web development",
      "Build responsive websites",
      "Master HTML, CSS and JavaScript",
      "Develop practical web projects",
      "Build a complete final project",
    ],

    learn: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Web Design",
      "Frontend development",
      "Backend development fundamentals",
    ],

    projects: [
      "HTML practical project",
      "CSS responsive website",
      "JavaScript project",
      "Complete final web application",
    ],
  },

  {
    title: "Data Analytics",
    slug: "data-analytics",
    icon: "DA",
    description:
      "Turn raw data into meaningful business insights using analytics tools and practical projects.",
    duration: "3 Months",
    mode: "Live Online Training",
    level: "Beginner to Advanced",

    highlights: [
      "Understand data analytics concepts",
      "Clean and analyze real datasets",
      "Create meaningful dashboards",
      "Generate business insights",
      "Work on practical analytics projects",
    ],

    learn: [
      "Data analytics fundamentals",
      "Data cleaning",
      "Data visualization",
      "Excel fundamentals",
      "SQL fundamentals",
      "Business data analysis",
    ],

    projects: [
      "Sales data analysis",
      "Business dashboard",
      "Real-world data analytics project",
    ],
  },

  {
    title: "Cyber Security",
    slug: "cyber-security",
    icon: "CS",
    description:
      "Develop foundational cyber security skills through practical learning and real-world scenarios.",
    duration: "3 Months",
    mode: "Live Online Training",
    level: "Beginner to Advanced",

    highlights: [
      "Understand cyber security fundamentals",
      "Learn common security concepts",
      "Understand network security",
      "Explore security tools and practices",
      "Work through practical security scenarios",
    ],

    learn: [
      "Cyber Security fundamentals",
      "Networking fundamentals",
      "Information security",
      "Web security basics",
      "Security tools",
      "Common cyber threats",
    ],

    projects: [
      "Security assessment project",
      "Network security project",
      "Practical cyber security project",
    ],
  },
];

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const course = courses.find((item) => item.slug === slug);

  if (!course) {
    return (
      <main className="min-h-screen bg-white text-slate-900">
        <Navbar />

        <section className="flex min-h-[70vh] items-center justify-center px-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold">
              Course Not Found
            </h1>

            <p className="mt-4 text-slate-600">
              The course you are looking for does not exist.
            </p>

            <a
              href="/courses"
              className="mt-8 inline-flex rounded-full bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Back to Courses
            </a>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />

      {/* HERO */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <a
            href="/courses"
            className="mb-8 inline-flex text-sm font-semibold text-blue-100 hover:text-white"
          >
            ← Back to all courses
          </a>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-xl font-bold backdrop-blur">
                {course.icon}
              </div>

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-100">
                Industry-Focused Learning
              </p>

              <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">
                {course.title}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50">
                {course.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full bg-white/15 px-5 py-2 text-sm font-medium">
                  {course.duration}
                </span>

                <span className="rounded-full bg-white/15 px-5 py-2 text-sm font-medium">
                  {course.mode}
                </span>

                <span className="rounded-full bg-white/15 px-5 py-2 text-sm font-medium">
                  {course.level}
                </span>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="/contact"
                  className="rounded-full bg-white px-7 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                  Enroll Now →
                </a>

                <a
                  href="/contact"
                  className="rounded-full border border-white/40 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  Talk to Counsellor
                </a>
              </div>
            </div>

            {/* COURSE SUMMARY CARD */}
            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur">
              <div className="rounded-2xl bg-slate-950 p-7">
                <p className="text-sm text-slate-400">
                  Your learning path
                </p>

                <h2 className="mt-2 text-2xl font-bold">
                  {course.title}
                </h2>

                <div className="mt-8 space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-slate-400">
                      Duration
                    </span>

                    <span className="font-semibold">
                      {course.duration}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-slate-400">
                      Training
                    </span>

                    <span className="font-semibold">
                      Live Online
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-slate-400">
                      Projects
                    </span>

                    <span className="font-semibold">
                      {course.projects.length}+
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">
                      Level
                    </span>

                    <span className="font-semibold">
                      Beginner+
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
              Course Highlights
            </p>

            <h2 className="mt-4 text-4xl font-bold">
              Everything you need to build practical skills.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {course.highlights.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700">
                  ✓
                </div>

                <h3 className="mt-5 font-semibold">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT YOU WILL LEARN */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
              What You'll Learn
            </p>

            <h2 className="mt-4 text-4xl font-bold">
              Build skills that you can actually use.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Our learning approach focuses on practical knowledge,
              projects and technologies used in today's industry.
            </p>
          </div>

          <div className="space-y-4">
            {course.learn.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                  {index + 1}
                </div>

                <span className="font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            Practical Projects
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Learn by building real projects.
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {course.projects.map((project, index) => (
              <div
                key={index}
                className="rounded-3xl border border-slate-200 p-7"
              >
                <div className="text-4xl font-bold text-blue-600">
                  0{index + 1}
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {project}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  Gain hands-on experience by working through a
                  practical project based on real-world requirements.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 px-8 py-16 text-center text-white md:px-16">
          <h2 className="text-3xl font-bold md:text-5xl">
            Ready to start your {course.title} journey?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-blue-100">
            Explore the program, build practical skills and take
            the next step toward becoming a job-ready professional.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/contact"
              className="rounded-full bg-white px-8 py-3 font-semibold text-blue-700 hover:bg-blue-50"
            >
              Enroll Now →
            </a>

            <a
              href="/courses"
              className="rounded-full border border-white/40 px-8 py-3 font-semibold text-white hover:bg-white/10"
            >
              Explore Other Courses
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-sm text-slate-500 md:flex-row">
          <p>ADOPT EDU TECH</p>

          <p>
            © 2026 ADOPT EDU TECH. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}