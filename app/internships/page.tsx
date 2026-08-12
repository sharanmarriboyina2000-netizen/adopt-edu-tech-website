import Navbar from "@/components/Navbar";

const internshipPrograms = [
  {
    title: "Artificial Intelligence",
    description:
      "Build practical AI knowledge and work on an industry-oriented project.",
    duration: "2 Months Training + 1 Month Project",
    skills: ["Python", "AI Fundamentals", "Machine Learning", "Projects"],
    icon: "AI",
  },
  {
    title: "Data Science",
    description:
      "Develop practical data science skills through training, assignments and a project.",
    duration: "2 Months Training + 1 Month Project",
    skills: ["Python", "Pandas", "Statistics", "Machine Learning"],
    icon: "DS",
  },
  {
    title: "Machine Learning",
    description:
      "Learn ML concepts and apply algorithms to practical real-world problems.",
    duration: "2 Months Training + 1 Month Project",
    skills: ["Python", "ML Algorithms", "Data", "Model Building"],
    icon: "ML",
  },
  {
    title: "Web Development",
    description:
      "Learn modern web development and build responsive, practical applications.",
    duration: "2 Months Training + 1 Month Project",
    skills: ["HTML", "CSS", "JavaScript", "Web Projects"],
    icon: "WD",
  },
  {
    title: "Data Analytics",
    description:
      "Learn to analyze data and convert information into meaningful insights.",
    duration: "2 Months Training + 1 Month Project",
    skills: ["Excel", "SQL", "Data Analysis", "Visualization"],
    icon: "DA",
  },
  {
    title: "Cyber Security",
    description:
      "Develop foundational security skills through practical learning and project work.",
    duration: "2 Months Training + 1 Month Project",
    skills: ["Networking", "Security", "Linux", "Security Projects"],
    icon: "CS",
  },
];

const benefits = [
  {
    number: "01",
    title: "Practical Training",
    description:
      "Learn concepts through practical exercises and structured training.",
  },
  {
    number: "02",
    title: "Real Project",
    description:
      "Work on a project that helps you demonstrate your skills.",
  },
  {
    number: "03",
    title: "Industry Skills",
    description:
      "Develop skills aligned with current technology and industry requirements.",
  },
  {
    number: "04",
    title: "Certificate",
    description:
      "Receive an internship certificate after successful completion.",
  },
];

export default function InternshipsPage() {
  const whatsappNumber = "918688925664";

  const whatsappMessage =
    "Hello ADOPT EDU TECH, I am interested in your internship programs.";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 px-6 pb-24 pt-36 text-white lg:px-8">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-200 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Industry-Oriented Internship Programs
            </div>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
              Learn.
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                Build. Experience.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              Gain practical experience through structured training,
              real-world projects and career-focused internship programs
              designed for students and aspiring professionals.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#programs"
                className="rounded-full bg-white px-7 py-3.5 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Explore Internships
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

      {/* QUICK INFO */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4 lg:px-8">
          <div className="text-center">
            <p className="text-3xl font-extrabold text-blue-700">
              2+1
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Training + Project Months
            </p>
          </div>

          <div className="text-center">
            <p className="text-3xl font-extrabold text-blue-700">
              6+
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Technology Domains
            </p>
          </div>

          <div className="text-center">
            <p className="text-3xl font-extrabold text-blue-700">
              100%
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Project Focus
            </p>
          </div>

          <div className="text-center">
            <p className="text-3xl font-extrabold text-blue-700">
              ✓
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Certificate
            </p>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section
        id="programs"
        className="bg-slate-50 px-6 py-24 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Internship Domains
            </p>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
              Choose your internship path.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Choose a domain that matches your career goals and build
              practical experience through structured learning and projects.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {internshipPrograms.map((program) => (
              <div
                key={program.title}
                className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 font-bold text-white">
                    {program.icon}
                  </div>

                  <span className="text-sm font-semibold text-slate-400">
                    Internship
                  </span>
                </div>

                <h3 className="mt-7 text-2xl font-bold">
                  {program.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {program.description}
                </p>

                <div className="mt-6 rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Duration
                  </p>

                  <p className="mt-2 text-sm font-semibold text-slate-800">
                    {program.duration}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Skills
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {program.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex font-bold text-blue-600 transition group-hover:text-blue-800"
                >
                  Apply for Internship →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              How It Works
            </p>

            <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
              From learning to practical experience.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.number}
                className="rounded-3xl border border-slate-200 p-7"
              >
                <span className="text-sm font-extrabold text-blue-600">
                  {benefit.number}
                </span>

                <h3 className="mt-5 text-xl font-bold">
                  {benefit.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO CAN APPLY */}
      <section className="bg-slate-50 px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Who Can Apply
            </p>

            <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
              Built for learners ready to gain experience.
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Our internship programs are designed for students,
              recent graduates and aspiring professionals who want
              to strengthen their practical skills.
            </p>
          </div>

          <div className="space-y-4">
            {[
              "College students",
              "Recent graduates",
              "Students looking for practical experience",
              "Aspiring IT professionals",
              "Learners building their first portfolio",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                  ✓
                </div>

                <span className="font-semibold">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-700 px-8 py-16 text-center text-white md:px-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
            Start Your Internship
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold md:text-5xl">
            Turn your knowledge into practical experience.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Choose your domain and talk to our counsellor about
            upcoming internship batches and registration.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-bold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Talk to Counsellor →
          </a>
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