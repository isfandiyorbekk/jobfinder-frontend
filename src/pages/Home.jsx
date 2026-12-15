import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Categories from "../companets/Categories";
import {
  MapPin,
  Wallet,
  BriefcaseBusiness,
  Clock3,
  ArrowRight,
  Loader2,
  Building2,
  UserRound,
  RefreshCw,
  Video,
  Play,
} from "lucide-react";

const API_URL = "https://jobfinder-kx44.onrender.com";

const videos = [
  {
    id: "vodiy-video",
    title: "Vodiy1.uz",
    description: "Ta’lim va yoshlar haqida video lavha",
    src: "/videos/777.mp4",
  },
  {
    id: "second-video",
    title: "Ikkinchi video",
    description: "Video lavha",
    src: "/videos/77.mp4",
  },
];

function Home() {
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Eng so‘nggi e’lonlarni olish
  const fetchLatestVacancies = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/vacancies`);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "E’lonlarni yuklashda xatolik yuz berdi.",
        );
      }

      const list = Array.isArray(data)
        ? data
        : Array.isArray(data.vacancies)
          ? data.vacancies
          : Array.isArray(data.data)
            ? data.data
            : null;

      if (!list) {
        throw new Error("Serverdan e’lonlar ro‘yxati olinmadi.");
      }

      // Eng yangilarini birinchi joylashtirish
      const sortedVacancies = [...list].sort((a, b) => {
        const dateA = new Date(a.createdAt || 0).getTime() || 0;
        const dateB = new Date(b.createdAt || 0).getTime() || 0;

        return dateB - dateA;
      });

      // Faqat oxirgi 9 ta e’lon
      setVacancies(sortedVacancies.slice(0, 9));
    } catch (err) {
      console.error("Home e’lonlar xatosi:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLatestVacancies();
  }, []);

  // Sana
  const formatDate = (date) => {
    if (!date) return "Yangi";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Yangi";
    }

    return parsedDate.toLocaleDateString("uz-UZ", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F7FC] pb-12">
      {/* HERO BANNER */}
      <section className="w-full px-4 pt-5 md:px-6">
        <div className="mx-auto max-w-[1440px] overflow-hidden rounded-2xl">
          <img
            src="/images/hero-girl.png"
            alt="JobFinder — Orzudagi işni toping!"
            className="block h-auto w-full"
          />
        </div>
      </section>

      {/* CATEGORIES */}
      <Categories />
      {/* VIDEOLAR BO‘LIMI */}
      <section className="mx-auto mt-16 max-w-[1440px] px-4 md:px-6">
        {/* HEADER */}
        <div className="mb-8 text-center">
          <div className="mb-3 flex justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
              <Video size={25} />
            </span>
          </div>

          <span className="text-sm font-bold uppercase tracking-widest text-purple-600">
            Video lavhalar
          </span>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
            Bizning videolarimizni tomosha qiling va yangi imkoniyatlar bilan
            tanishing.
          </p>
        </div>

        {/* VIDEO CARDS */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {videos.map((video) => (
            <div
              key={video.id}
              className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-lg sm:p-5"
            >
              {/* VIDEO TITLE */}
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                  <Play size={21} />
                </div>

                <div>
                  <h3 className="font-extrabold text-[#241B45]">
                    {video.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {video.description}
                  </p>
                </div>
              </div>

              {/* REAL VIDEO PLAYER */}
              <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
                <video
                  controls
                  playsInline
                  preload="auto"
                  className="block h-full w-full object-contain"
                  controlsList="nodownload"
                >
                  <source src={video.src} type="video/mp4" />
                  Brauzeringiz videoni qöllab-quvvatlamaydi.
                </video>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* LATEST VACANCIES */}
      <section className="mx-auto mt-14 max-w-[1440px] px-4 md:px-6">
        {/* SECTION HEADER */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-purple-600" />

              <span className="text-sm font-bold uppercase tracking-wider text-purple-600">
                Yangi imkoniyatlar
              </span>
            </div>

            <h2 className="text-2xl font-extrabold text-[#241B45] sm:text-3xl">
              Sönggi e’lonlar
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Platformaga joylashtirilgan eng yangi 9 ta e’lon.
            </p>
          </div>

          <Link
            to="/vacancies"
            className="inline-flex items-center gap-2 self-start rounded-xl bg-purple-50 px-5 py-3 text-sm font-bold text-purple-600 transition hover:bg-purple-600 hover:text-white sm:self-auto"
          >
            Barcha e’lonlar
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white">
            <Loader2 size={38} className="animate-spin text-purple-600" />

            <p className="mt-4 text-sm font-medium text-gray-500">
              E’lonlar yuklanmoqda...
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-red-100 bg-white p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500">
              <RefreshCw size={28} />
            </div>

            <h3 className="mt-5 text-lg font-bold text-gray-900">
              E’lonlarni yuklab bo‘lmadi
            </h3>

            <p className="mt-2 max-w-md text-sm text-gray-500">{error}</p>

            <button
              type="button"
              onClick={fetchLatestVacancies}
              className="mt-5 flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-purple-700"
            >
              <RefreshCw size={17} />
              Qayta urinish
            </button>
          </div>
        )}

        {/* VACANCIES */}
        {!loading && !error && (
          <>
            {vacancies.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {vacancies.map((item, index) => {
                  const isJob = item.type === "job";

                  const fullName = `${item.firstName || ""} ${
                    item.lastName || ""
                  }`.trim();

                  return (
                    <div
                      key={item._id || `latest-${index}`}
                      className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl sm:p-6"
                    >
                      {/* CARD HEADER */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                            {isJob ? (
                              <Building2 size={24} />
                            ) : (
                              <UserRound size={24} />
                            )}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#6843E5]">
                              {isJob
                                ? item.company || "Iş beruvçi"
                                : fullName || "Iş qidiruvçi"}
                            </p>

                            <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                              <Clock3 size={12} />
                              {formatDate(item.createdAt)}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold ${
                            isJob
                              ? "bg-blue-50 text-blue-600"
                              : "bg-green-50 text-green-600"
                          }`}
                        >
                          {isJob ? "Vakansiya" : "Iş qidiryapti"}
                        </span>
                      </div>

                      {/* TITLE */}
                      <h3 className="mt-6 text-lg font-extrabold text-[#241B45] transition group-hover:text-purple-600">
                        {item.title}
                      </h3>

                      {/* DESCRIPTION */}
                      <p className="mt-3 min-h-[48px] text-sm leading-6 text-gray-500">
                        {item.description?.length > 100
                          ? `${item.description.slice(0, 100)}...`
                          : item.description}
                      </p>

                      {/* DETAILS */}
                      <div className="mt-5 space-y-3">
                        <InfoItem
                          icon={<MapPin size={17} />}
                          text={item.location || "Manzil körsatilmagan"}
                        />

                        <InfoItem
                          icon={<Wallet size={17} />}
                          text={item.salary || "Kelişiladi"}
                        />

                        <InfoItem
                          icon={<BriefcaseBusiness size={17} />}
                          text={item.employmentType || "Kelişiladi"}
                        />
                      </div>

                      {/* SKILLS */}
                      {Array.isArray(item.skills) && item.skills.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {item.skills.slice(0, 3).map((skill, skillIndex) => (
                            <span
                              key={`${item._id}-skill-${skillIndex}`}
                              className="rounded-lg bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-600"
                            >
                              {skill}
                            </span>
                          ))}

                          {item.skills.length > 3 && (
                            <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-500">
                              +{item.skills.length - 3}
                            </span>
                          )}
                        </div>
                      )}

                      {/* BOTTOM */}
                      <div className="mt-auto mt-6 flex items-center justify-between gap-3 border-t border-gray-100 pt-5">
                        <div className="min-w-0">
                          <p className="text-xs text-gray-400">
                            {isJob
                              ? "Taklif qilinayotgan maoş"
                              : "Kutilayotgan maoş"}
                          </p>

                          <p className="mt-1 truncate text-sm font-extrabold text-[#241B45]">
                            {item.salary || "Kelişiladi"}
                          </p>
                        </div>

                        <Link
                          to={`/vacancy/${item._id}`}
                          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-purple-50 px-4 py-3 text-sm font-bold text-purple-600 transition hover:bg-purple-600 hover:text-white"
                        >
                          Batafsil
                          <ArrowRight size={16} />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* EMPTY STATE */
              <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-8 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-purple-50 text-purple-500">
                  <BriefcaseBusiness size={35} />
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#241B45]">
                  Hozirça e’lonlar mavjud emas
                </h3>

                <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
                  Birinçi bölib e’lon joylaştiring va yangi imkoniyatlardan
                  foydalaning.
                </p>

                <Link
                  to="/create-vacancy"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-purple-700"
                >
                  E’lon joylaştiriş
                  <ArrowRight size={17} />
                </Link>
              </div>
            )}
          </>
        )}

        {/* ALL ADS BUTTON */}
        {!loading && !error && vacancies.length > 0 && (
          <div className="mt-9 flex justify-center">
            <Link
              to="/vacancies"
              className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-white px-8 py-3.5 text-sm font-bold text-purple-600 shadow-sm transition hover:border-purple-600 hover:bg-purple-600 hover:text-white"
            >
              Barcha e’lonlarni köriş
              <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

// E’LON MA’LUMOTLARI
function InfoItem({ icon, text }) {
  return (
    <div className="flex min-w-0 items-center gap-2 text-sm text-gray-500">
      <span className="shrink-0 text-purple-500">{icon}</span>

      <span className="truncate">{text}</span>
    </div>
  );
}

export default Home;
