import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  const links = [
    { id: "footer-home", title: "Boş sahifa", path: "/" },
    { id: "footer-vacancies", title: "Vakansiyalar", path: "/vacancies" },
    { id: "footer-workers", title: "Işçilar", path: "/workers" },
    {
      id: "footer-create",
      title: "Eʼlon beriş",
      path: "/create-vacancy",
    },
    {
      id: "footer-employers",
      title: "Iş beruvçilar",
      path: "/vacancies",
    },
    { id: "footer-guide", title: "Qöllanmalar", path: "/about" },
  ];

  return (
    <footer className="relative mt-16 w-full overflow-hidden bg-[#171044] text-white">
      {/* DECORATION */}
      <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-purple-600/10 blur-3xl" />
      <div className="absolute -bottom-32 left-20 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-6 py-12 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
          {/* LOGO */}
          <div className="flex flex-col items-center md:items-start">
            <Link to="/" className="group flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 transition group-hover:bg-white/15">
                <svg
                  viewBox="0 0 40 40"
                  className="h-9 w-9 text-[#A78BFA]"
                  fill="currentColor"
                >
                  <path d="M3 17.5L35 3L25 36L18 23L3 17.5Z" />

                  <path
                    d="M18 23L35 3L14 27"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <span className="text-3xl font-extrabold tracking-tight">
                JobFinder
              </span>
            </Link>

            <p className="mt-5 text-center text-sm text-purple-200 md:text-left">
              Yaxşı iş — yorqin kelajak!
            </p>

            <div className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-purple-400 to-indigo-400" />
          </div>

          {/* LINKS */}
          <div>
            <h3 className="mb-6 text-center text-lg font-bold md:text-left">
              Foydali havolalar
            </h3>

            <div className="grid grid-cols-2 gap-x-8 gap-y-5">
              {links.map((link) => (
                <Link
                  key={link.id}
                  to={link.path}
                  className="group flex items-center gap-2 text-sm text-purple-200 transition-all duration-300 hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-purple-400 transition-transform group-hover:scale-150" />

                  <span className="transition-transform group-hover:translate-x-1">
                    {link.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-center text-xs text-purple-300">
            © {new Date().getFullYear()} JobFinder. Barça huquqlar himoyalangan.
          </p>

          <p className="text-xs text-purple-300">
            JobFinder bilan orzudagi işni toping!
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
