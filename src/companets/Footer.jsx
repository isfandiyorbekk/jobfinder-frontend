import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";

const partners = [
  {
    id: "tarbion",
    name: "Tarbion",
    subtitle: "Tarbiyaga asoslangan zamonaviy ta’lim",
    image: "/images/partners/tarbion.webp",
  },
  {
    id: "hashim-school",
    name: "Hashim School",
    subtitle: "Ta’lim va robototexnika",
    image: "/images/partners/hashim-school.webp",
  },
  {
    id: "fimmi",
    name: "Fimmi",
    subtitle: "Bepul e’lonlar platformasi",
    type: "fimmi",
    href: "https://fimmi.uz",
  },
  {
    id: "ershi",
    name: "Ershi Logistics",
    subtitle: "Move with us",
    image: "/images/partners/ershi-logistics.webp",
  },
  {
    id: "aslzar",
    name: "ASLZAR",
    subtitle: "Hamkor tashkilot",
    image: "/images/partners/aslzar.webp",
  },
  {
    id: "smart-english",
    name: "Smart English",
    subtitle: "Ingliz tili ta’limi",
    image: "/images/partners/smart-english.webp",
  },
  {
    id: "marhamat",
    name: "Marhamat",
    subtitle: "Naslli chorva MCHJ",
    image: "/images/partners/marhamat.webp",
  },
  {
    id: "oybek-kapital",
    name: "Oybek Kapital Chorvasi",
    subtitle: "Fermer xo‘jaligi",
    image: "/images/partners/oybek-kapital.webp",
  },
  {
    id: "tex-stroy",
    name: "Tex Stroy",
    subtitle: "Quriliş kompaniyasi",
    image: "/images/partners/tex-stroy.webp",
  },
];

function Footer() {
  const links = [
    { id: "footer-home", title: "Boş sahifa", path: "/" },
    { id: "footer-vacancies", title: "Vakansiyalar", path: "/vacancies" },
    { id: "footer-workers", title: "Işçilar", path: "/workers" },
    {
      id: "footer-create",
      title: "E’lon beriş",
      path: "/create-vacancy",
    },
    {
      id: "footer-employers",
      title: "Iş beruvçilar",
      path: "/vacancies",
    },
    {
      id: "footer-guide",
      title: "Qöllanmalar",
      path: "/about",
    },
  ];

  return (
    <footer className="relative mt-16 w-full overflow-hidden bg-[#171044] text-white">
      {/* DECORATION */}
      <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-purple-600/10 blur-3xl" />

      <div className="absolute -bottom-32 left-20 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-6 py-12 md:px-10 lg:px-14">
        {/* LOGO VA HAVOLALAR */}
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

        {/* HAMKORLAR */}
        <section className="mt-16 border-t border-white/10 pt-12">
          <div className="mb-9 text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-purple-400">
              Biz bilan birga
            </span>

            <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
              Hamkorlarimiz
            </h3>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-purple-200/70">
              Biz bilan birga yangi imkoniyatlar yaratib kelayotgan
              hamkorlarimiz.
            </p>
          </div>

          {/* PARTNER CARDS */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
            {partners.map((partner) => {
              const card = (
                <div className="group flex min-h-[190px] h-full flex-col items-center justify-between rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-white/[0.09] hover:shadow-xl hover:shadow-purple-900/20">
                  {/* LOGO */}
                  <div className="flex h-28 w-full items-center justify-center overflow-hidden rounded-xl bg-white p-3">
                    {partner.type === "fimmi" ? (
                      <div className="flex h-full w-full flex-col items-center justify-center rounded-lg bg-gradient-to-br from-[#6843E5] to-[#9B7AFF]">
                        <span className="text-4xl font-black tracking-tight text-white">
                          Fimmi
                        </span>

                        <span className="mt-1 text-xs font-semibold text-white/80">
                          fimmi.uz
                        </span>
                      </div>
                    ) : (
                      <img
                        src={partner.image}
                        alt={`${partner.name} logotipi`}
                        className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    )}
                  </div>

                  {/* NAME */}
                  <div className="mt-4">
                    <h4 className="text-sm font-extrabold text-white">
                      {partner.name}
                    </h4>

                    <p className="mt-1 text-[11px] leading-5 text-purple-200/60">
                      {partner.subtitle}
                    </p>

                    {partner.href && (
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-purple-300 transition group-hover:text-white">
                        Saytga o‘tiş
                        <ExternalLink size={12} />
                      </span>
                    )}
                  </div>
                </div>
              );

              return partner.href ? (
                <a
                  key={partner.id}
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${partner.name} saytiga o‘tish`}
                  className="h-full"
                >
                  {card}
                </a>
              ) : (
                <div key={partner.id} className="h-full">
                  {card}
                </div>
              );
            })}
          </div>
        </section>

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
