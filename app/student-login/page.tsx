import Navbar from "@/components/Navbar";

const LMS_URL =
  "https://learning-s-site-ab7a.thinkific.com/users/sign_in";

const supportNumber = "918688925664";

export default function StudentLoginPage() {
  const whatsappLink = `https://wa.me/${supportNumber}?text=${encodeURIComponent(
    "Hello ADOPT EDU TECH, I need help with my student LMS login."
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
              ADOPT EDU TECH Student Portal
            </div>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
              Your learning.
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                Always within reach.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              Access your ADOPT EDU TECH learning portal to continue your
              courses, watch lessons, access learning materials and track
              your learning journey.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={LMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-7 py-3.5 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Login to LMS →
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                Login Help
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* LOGIN CARD */}
      <section className="px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-xl font-bold text-blue-700">
                01
              </div>

              <h2 className="mt-6 text-xl font-bold">
                Open Student Portal
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                Click the login button to access your ADOPT EDU TECH
                learning portal.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-xl font-bold text-violet-700">
                02
              </div>

              <h2 className="mt-6 text-xl font-bold">
                Sign In
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                Use the email address and password associated with
                your ADOPT EDU TECH account.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-xl font-bold text-green-700">
                03
              </div>

              <h2 className="mt-6 text-xl font-bold">
                Continue Learning
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                Access your enrolled courses, lessons, resources and
                other available learning content.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-slate-50 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Student Experience
            </p>

            <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
              Everything you need to continue learning.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Your student portal gives you access to the learning
              resources associated with your enrolled programs.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "▶",
                title: "Course Lessons",
                description:
                  "Access your enrolled course lessons and continue learning at your own pace.",
              },
              {
                icon: "▣",
                title: "Learning Materials",
                description:
                  "Access available resources and supporting materials for your program.",
              },
              {
                icon: "✓",
                title: "Course Progress",
                description:
                  "Continue your learning journey and keep track of completed content.",
              },
              {
                icon: "◆",
                title: "Practical Learning",
                description:
                  "Apply concepts through assignments and practical project work.",
              },
              {
                icon: "★",
                title: "Certificates",
                description:
                  "Access certificate-related information after completing applicable programs.",
              },
              {
                icon: "?",
                title: "Student Support",
                description:
                  "Contact the ADOPT EDU TECH team if you need help accessing your account.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 font-bold text-white">
                  {item.icon}
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOGIN CTA */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-700 px-8 py-16 text-center text-white md:px-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
            Student Portal
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold md:text-5xl">
            Ready to continue learning?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Log in to your ADOPT EDU TECH student account and
            continue where you left off.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={LMS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-8 py-4 font-bold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Login to Student Portal →
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/40 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Need Login Help?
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