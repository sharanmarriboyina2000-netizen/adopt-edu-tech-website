import Navbar from "../components/Navbar";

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
    title: "Full Stack Development",
    slug: "full-stack-development",
    description:
      "Master frontend and backend development and build complete modern web applications.",
    icon: "FS",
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

const stats = [
  {
    number: "10K+",
    label: "Learners Reached",
  },
  {
    number: "20+",
    label: "Learning Programs",
  },
  {
    number: "100+",
    label: "Practical Projects",
  },
  {
    number: "24/7",
    label: "Learning Access",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-700"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
          
          {/* HERO LEFT */}
          <div>
            <div className="mb-6 inline-flex items-center rounded-full border border-blue-300/30 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100">
              <span className="mr-2 h-2 w-2 rounded-full bg-blue-300"></span>
              Industry-Focused Learning
            </div>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
              Learn skills.
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent">
                Build your future.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-100">
              Learn the skills companies are looking for through practical
              training, real-world projects, internships and career-focused
              programs.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#courses"
                className="rounded-full bg-white px-7 py-3 font-semibold text-blue-900 transition hover:bg-blue-50"
              >
                Explore Courses
              </a>

              <a
                href="#contact"
                className="rounded-full border border-white/40 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Talk to Counsellor
              </a>
            </div>
          </div>

          {/* HERO RIGHT */}
          <div className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">
            <div className="rounded-2xl bg-slate-950 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    Your learning
                  </p>

                  <h2 className="mt-1 text-2xl font-bold">
                    Career Dashboard
                  </h2>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500 font-bold">
                  A
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm text-slate-400">Courses</p>
                  <p className="mt-2 text-3xl font-bold">06</p>
                </div>

                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm text-slate-400">Projects</p>
                  <p className="mt-2 text-3xl font-bold">12+</p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-white/10 p-5">
                <div className="flex justify-between">
                  <p className="text-sm text-slate-300">
                    Learning Progress
                  </p>

                  <p className="font-bold text-blue-300">
                    78%
                  </p>
                </div>

                <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-cyan-300 to-purple-400"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-12 md:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-extrabold text-blue-700">
                {stat.number}
              </p>

              <p className="mt-2 text-sm font-medium text-slate-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* COURSES */}
      <section
        id="courses"
        className="bg-slate-50 px-6 py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          
          {/* SECTION HEADING */}
          <div className="max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Explore Courses
            </span>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
              Skills that move your career forward.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Choose a learning path designed around practical skills,
              projects and the technologies used in today's industry.
            </p>
          </div>

          {/* COURSE CARDS */}
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <div
                key={course.slug}
                className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* ICON */}
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 font-bold text-white shadow-lg">
                  {course.icon}
                </div>

                {/* TITLE */}
                <h3 className="mt-7 text-xl font-bold text-slate-900">
                  {course.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-3 leading-7 text-slate-600">
                  {course.description}
                </p>

                {/* LEARN MORE */}
                <a
                  href={`/courses/${course.slug}`}
                  className="mt-6 inline-flex items-center font-semibold text-blue-600 transition group-hover:text-blue-800"
                >
                  Learn more
                  <span className="ml-2 transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="px-6 py-20 lg:px-8"
      >
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 px-8 py-16 text-center text-white md:px-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
            Start Your Journey
          </p>

          <h2 className="mt-5 text-4xl font-extrabold md:text-5xl">
            Your next skill could change your career.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Explore our programs and take the next step toward becoming a
            job-ready professional.
          </p>

          <a
            href="#courses"
            className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-bold text-blue-900 transition hover:bg-blue-50"
          >
            Explore Courses →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <p className="font-bold text-slate-900">
              ADOPT EDU TECH
            </p>

            <p className="text-sm text-slate-500">
              Learn. Build. Grow.
            </p>
          </div>

          <p className="text-sm text-slate-500">
            © 2026 ADOPT EDU TECH. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}