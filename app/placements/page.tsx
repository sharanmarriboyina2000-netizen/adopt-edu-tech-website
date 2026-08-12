import Navbar from "@/components/Navbar";

const preparationSteps = [
  {
    number: "01",
    title: "Skill Assessment",
    description:
      "Understand your current skill level and identify the areas you need to improve.",
  },
  {
    number: "02",
    title: "Technical Preparation",
    description:
      "Strengthen your technical knowledge through practical learning and projects.",
  },
  {
    number: "03",
    title: "Resume Building",
    description:
      "Create a professional resume that highlights your skills, projects and experience.",
  },
  {
    number: "04",
    title: "Mock Interviews",
    description:
      "Practice technical and HR interviews to improve your confidence and communication.",
  },
];

const careerSkills = [
  "Technical Skills",
  "Communication",
  "Problem Solving",
  "Interview Preparation",
  "Resume Building",
  "Project Presentation",
];

const careerPaths = [
  {
    title: "Software Development",
    description:
      "Build strong programming and web development skills for software engineering careers.",
    icon: "SD",
  },
  {
    title: "Data & AI",
    description:
      "Develop practical skills in data science, analytics, artificial intelligence and machine learning.",
    icon: "AI",
  },
  {
    title: "Cyber Security",
    description:
      "Build foundational security knowledge and practical skills for cybersecurity careers.",
    icon: "CS",
  },
  {
    title: "Analytics",
    description:
      "Learn how to transform data into meaningful insights for business and technology roles.",
    icon: "DA",
  },
];

export default function PlacementsPage() {
  const whatsappNumber = "918688925664";

  const whatsappMessage =
    "Hello ADOPT EDU TECH, I would like to know more about placement and career support.";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 px-6 pb-24 pt-36 text-white lg:px-8">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-200 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Career & Placement Support
            </div>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
              Learn skills.
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                Become job-ready.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              Build the technical skills, practical experience and
              interview confidence you need to take the next step
              toward your career.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#career-support"
                className="rounded-full bg-white px-7 py-3.5 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Explore Career Support
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                Talk to Counsellor
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4 lg:px-8">
          <div className="text-center">
            <p className="text-3xl font-extrabold text-blue-700">
              100+
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Practical Projects
            </p>
          </div>

          <div className="text-center">
            <p className="text-3xl font-extrabold text-blue-700">
              20+
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Learning Programs
            </p>
          </div>

          <div className="text-center">
            <p className="text-3xl font-extrabold text-blue-700">
              1:1
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Career Guidance
            </p>
          </div>

          <div className="text-center">
            <p className="text-3xl font-extrabold text-blue-700">
              ✓
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Interview Preparation
            </p>
          </div>
        </div>
      </section>

      {/* CAREER SUPPORT */}
      <section
        id="career-support"
        className="bg-slate-50 px-6 py-24 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Career Support
            </p>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
              A structured path from learning to career.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              We help learners focus not only on completing a course,
              but also on developing the practical skills and confidence
              needed for career opportunities.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {preparationSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm font-extrabold text-blue-600">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOB READY SKILLS */}
      <section className="bg-white px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Job-Ready Skills
            </p>

            <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
              Skills that go beyond certificates.
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              A strong career requires more than technical knowledge.
              Develop the skills required to present yourself confidently
              in interviews and professional environments.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-slate-950 px-7 py-3.5 font-bold text-white transition hover:bg-blue-700"
            >
              Get Career Guidance →
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {careerSkills.map((skill, index) => (
              <div
                key={skill}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold text-white">
                  {index + 1}
                </div>

                <h3 className="mt-5 font-bold">
                  {skill}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER PATHS */}
      <section className="bg-slate-50 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Career Paths
            </p>

            <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
              Explore technology career opportunities.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Choose a domain, build practical expertise and prepare
              yourself for opportunities aligned with your interests.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {careerPaths.map((career) => (
              <div
                key={career.title}
                className="group rounded-3xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 font-bold text-white">
                    {career.icon}
                  </div>

                  <h3 className="text-2xl font-bold">
                    {career.title}
                  </h3>
                </div>

                <p className="mt-5 leading-7 text-slate-600">
                  {career.description}
                </p>

                <a
                  href="/courses"
                  className="mt-6 inline-flex font-bold text-blue-600 group-hover:text-blue-800"
                >
                  Explore Courses →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER ROADMAP */}
      <section className="bg-white px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Career Roadmap
            </p>

            <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
              Your journey starts with one step.
            </h2>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-5">
            {[
              "Learn",
              "Practice",
              "Build Projects",
              "Prepare",
              "Apply",
            ].map((step, index) => (
              <div
                key={step}
                className="rounded-2xl border border-slate-200 p-6 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                  {index + 1}
                </div>

                <h3 className="mt-4 font-bold">
                  {step}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 lg:px-8">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-700 px-8 py-16 text-center text-white md:px-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
            Start Your Career Journey
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold md:text-5xl">
            Ready to take the next step?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Talk to our counsellor about courses, internships and
            career-focused learning opportunities.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/courses"
              className="rounded-full bg-white px-8 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
            >
              Explore Courses →
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/40 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Talk to Counsellor
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-lg font-bold">
              ADOPT EDU TECH
            </p>

            <p className="mt-1 text-sm text-slate-400">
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