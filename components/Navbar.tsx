"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

const courses = [
  {
    title: "Artificial Intelligence",
    slug: "artificial-intelligence",
    description: "AI & modern technologies",
  },
  {
    title: "Data Science",
    slug: "data-science",
    description: "Data & analytics",
  },
  {
    title: "Machine Learning",
    slug: "machine-learning",
    description: "Build intelligent systems",
  },
  {
    title: "Web Development",
    slug: "web-development",
    description: "Full-stack development",
  },
  {
    title: "Data Analytics",
    slug: "data-analytics",
    description: "Insights from data",
  },
  {
    title: "Cyber Security",
    slug: "cyber-security",
    description: "Security & protection",
  },
];

const whatsappNumber = "918688925664";

const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hello ADOPT EDU TECH, I am interested in your courses. Please share the details."
)}`;

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setCoursesOpen(false);
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">

        {/* Main Navbar */}
        <nav className="relative flex min-h-[72px] items-center justify-between rounded-2xl border border-slate-200 bg-white/95 px-4 shadow-sm backdrop-blur-md sm:px-6">

          {/* ==================== LOGO ==================== */}
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="flex items-center"
          >
            <Image
              src="/adopt-logo.png"
              alt="ADOPT EDU TECH"
              width={180}
              height={55}
              className="h-auto w-[150px] object-contain sm:w-[180px]"
              priority
            />
          </Link>

          {/* ==================== DESKTOP NAVIGATION ==================== */}
          <div className="hidden items-center gap-6 lg:flex">

            {/* Home */}
            <Link
              href="/"
              className="text-sm font-semibold text-slate-700 transition hover:text-blue-600"
            >
              Home
            </Link>

            {/* Courses Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setCoursesOpen(!coursesOpen)}
                className="flex items-center gap-1 text-sm font-semibold text-slate-700 transition hover:text-blue-600"
              >
                Courses
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    coursesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {coursesOpen && (
                <div className="absolute left-1/2 top-full mt-4 w-[270px] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">

                  {courses.map((course) => (
                    <Link
                      key={course.slug}
                      href={`/courses/${course.slug}`}
                      onClick={() => setCoursesOpen(false)}
                      className="block rounded-xl px-4 py-3 transition hover:bg-blue-50"
                    >
                      <div className="text-sm font-semibold text-slate-900">
                        {course.title}
                      </div>

                      <div className="mt-1 text-xs text-slate-500">
                        {course.description}
                      </div>
                    </Link>
                  ))}

                  {/* View All Courses */}
                  <Link
                    href="/courses"
                    onClick={() => setCoursesOpen(false)}
                    className="mt-2 flex items-center justify-between rounded-xl border-t border-slate-100 px-4 py-3 pt-4 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                  >
                    <span>View all courses</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>

            {/* Internships */}
            <Link
              href="/internships"
              className="text-sm font-semibold text-slate-700 transition hover:text-blue-600"
            >
              Internships
            </Link>

            {/* Placements */}
            <Link
              href="/placements"
              className="text-sm font-semibold text-slate-700 transition hover:text-blue-600"
            >
              Placements
            </Link>

            {/* About */}
            <Link
              href="/about"
              className="text-sm font-semibold text-slate-700 transition hover:text-blue-600"
            >
              About
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              className="text-sm font-semibold text-slate-700 transition hover:text-blue-600"
            >
              Contact
            </Link>
          </div>

          {/* ==================== DESKTOP RIGHT SIDE ==================== */}
          <div className="hidden items-center gap-5 lg:flex">

            {/* Student Login */}
            <Link
              href="/student-login"
              className="text-sm font-semibold text-slate-800 transition hover:text-blue-600"
            >
              Student Login
            </Link>

            {/* Get Started */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
            >
              Get Started
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* ==================== MOBILE MENU BUTTON ==================== */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-800 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </nav>

        {/* ==================== MOBILE NAVIGATION ==================== */}
        {mobileMenuOpen && (
          <div className="mt-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl lg:hidden">

            {/* Home */}
            <Link
              href="/"
              onClick={closeMobileMenu}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-blue-50"
            >
              Home
            </Link>

            {/* Mobile Courses */}
            <button
              type="button"
              onClick={() => setCoursesOpen(!coursesOpen)}
              className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-blue-50"
            >
              <span>Courses</span>

              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  coursesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {coursesOpen && (
              <div className="ml-3 border-l border-slate-200 pl-3">

                {courses.map((course) => (
                  <Link
                    key={course.slug}
                    href={`/courses/${course.slug}`}
                    onClick={closeMobileMenu}
                    className="block rounded-xl px-4 py-3 hover:bg-blue-50"
                  >
                    <div className="text-sm font-semibold text-slate-900">
                      {course.title}
                    </div>

                    <div className="mt-1 text-xs text-slate-500">
                      {course.description}
                    </div>
                  </Link>
                ))}

                <Link
                  href="/courses"
                  onClick={closeMobileMenu}
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-blue-600 hover:bg-blue-50"
                >
                  View all courses
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            )}

            {/* Internships */}
            <Link
              href="/internships"
              onClick={closeMobileMenu}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-blue-50"
            >
              Internships
            </Link>

            {/* Placements */}
            <Link
              href="/placements"
              onClick={closeMobileMenu}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-blue-50"
            >
              Placements
            </Link>

            {/* About */}
            <Link
              href="/about"
              onClick={closeMobileMenu}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-blue-50"
            >
              About
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-blue-50"
            >
              Contact
            </Link>

            {/* Divider */}
            <div className="my-2 border-t border-slate-100" />

            {/* Student Login */}
            <Link
              href="/student-login"
              onClick={closeMobileMenu}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-blue-50"
            >
              Student Login
            </Link>

            {/* WhatsApp / Get Started */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
            >
              Get Started
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}