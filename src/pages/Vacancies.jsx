import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Wallet,
  Clock3,
  Building2,
  ArrowRight,
  Plus,
  Loader2,
  RefreshCw,
  X,
  Users,
} from "lucide-react";

const API_URL = "https://jobfinder-kx44.onrender.com";

function Vacancies() {
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  // Vakansiyalarni backenddan oliş
  const fetchVacancies = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/vacancies/jobs`);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Vakansiyalarni yuklaşda xatolik yuz berdi.",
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
        throw new Error("Serverdan vakansiyalar röyxati olinmadi.");
      }

      setVacancies(list.filter((item) => item.type === "job"));
    } catch (err) {
      console.error("Vakansiyalar xatosi:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVacancies();
  }, []);

  // Mavjud hududlar
  const locations = useMemo(() => {
    return [
      ...new Set(vacancies.map((item) => item.location).filter(Boolean)),
    ].sort();
  }, [vacancies]);

  // Qidiriş va filtrlash
  const filteredVacancies = useMemo(() => {
    return vacancies.filter((item) => {
      const searchText = search.toLowerCase().trim();

      const searchableText = [
        item.title,
        item.company,
        item.description,
        item.location,
        ...(Array.isArray(item.skills) ? item.skills : []),
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(searchText);

      const matchesLocation = !location || item.location === location;

      return matchesSearch && matchesLocation;
    });
  }, [vacancies, search, location]);

  // Sana formatlaş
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
    <div className="min-h-screen bg-[#F8F7FC] pb-16">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#6843E5] via-[#7959F8] to-[#9A7BFF]">
        <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white">
              <BriefcaseBusiness size={17} />
              JobFinder — Iş imkoniyatlari
            </div>

            <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Özingizga mos
              <br />
              vakansiyani toping!
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Turli kompaniyalar va iş beruvçilar tomonidan joylaştirilgan
              vakansiyalarni köring. Özingizga mos işni toping va yangi
              imkoniyatlardan foydalaning.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#vacancies-list"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-[#6843E5] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                Vakansiyalarni köriş
                <ArrowRight size={19} />
              </a>

              <Link
                to="/workers"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20"
              >
                Iş qidiruvçilar
                <Users size={19} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            icon={<BriefcaseBusiness size={23} />}
            title="Jami vakansiyalar"
            value={vacancies.length}
          />

          <StatCard
            icon={<Building2 size={23} />}
            title="Iş beruvçilar"
            value={
              new Set(
                vacancies.map((item) => item.company?.trim()).filter(Boolean),
              ).size
            }
          />

          <StatCard
            icon={<MapPin size={23} />}
            title="Hududlar"
            value={locations.length}
          />
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section
        id="vacancies-list"
        className="mx-auto mt-12 max-w-7xl px-5 sm:px-8"
      >
        {/* TITLE */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-purple-600">
              Iş imkoniyatlari
            </span>

            <h2 className="mt-2 text-2xl font-extrabold text-[#241B45] sm:text-3xl">
              Barça vakansiyalar
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Iş beruvçilar tomonidan joylaştirilgan vakansiyalar.
            </p>
          </div>

          <Link
            to="/create-vacancy"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7959F8] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-[#6745E8]"
          >
            <Plus size={19} />
            Vakansiya joylaştiriş
          </Link>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="mb-8 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_260px]">
            {/* SEARCH */}
            <div className="relative">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Lavozim yoki kompaniya nomini qidiring..."
                className="h-13 w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
              />
            </div>

            {/* LOCATION */}
            <div className="relative">
              <MapPin
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="h-13 w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
              >
                <option value="">Barça hududlar</option>

                {locations.map((item, index) => (
                  <option key={`location-${index}`} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {(search || location) && (
            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Qidiriş natijalari:{" "}
                <span className="font-bold text-purple-600">
                  {filteredVacancies.length}
                </span>
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setLocation("");
                }}
                className="flex items-center gap-1 text-sm font-semibold text-red-500 hover:text-red-600"
              >
                <X size={16} />
                Filtrlarni tozalash
              </button>
            </div>
          )}
        </div>

        {/* LOADING */}
        {loading && (
          <div className="flex min-h-[300px] flex-col items-center justify-center">
            <Loader2 size={40} className="animate-spin text-purple-600" />

            <p className="mt-4 text-sm font-medium text-gray-500">
              Vakansiyalar yuklanmoqda...
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-red-100 bg-white p-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500">
              <RefreshCw size={28} />
            </div>

            <h3 className="mt-5 text-xl font-bold text-gray-900">
              Maʼlumotlarni yuklab bölmadi
            </h3>

            <p className="mt-2 max-w-md text-sm text-gray-500">{error}</p>

            <button
              type="button"
              onClick={fetchVacancies}
              className="mt-6 flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-purple-700"
            >
              <RefreshCw size={17} />
              Qayta uriniş
            </button>
          </div>
        )}

        {/* VACANCIES LIST */}
        {!loading && !error && (
          <>
            {filteredVacancies.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {filteredVacancies.map((vacancy, index) => (
                  <div
                    key={vacancy._id || `vacancy-${index}`}
                    className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl sm:p-6"
                  >
                    {/* CARD TOP */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-indigo-100 text-purple-600">
                          <Building2 size={27} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#6843E5]">
                            {vacancy.company || "Iş beruvçi"}
                          </p>

                          <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                            <Clock3 size={13} />
                            {formatDate(vacancy.createdAt)}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-600">
                        Yangi
                      </span>
                    </div>

                    {/* TITLE */}
                    <h3 className="mt-6 text-xl font-extrabold text-[#241B45] transition group-hover:text-purple-600">
                      {vacancy.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="mt-3 min-h-[48px] text-sm leading-6 text-gray-500">
                      {vacancy.description?.length > 125
                        ? `${vacancy.description.slice(0, 125)}...`
                        : vacancy.description}
                    </p>

                    {/* DETAILS */}
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <InfoItem
                        icon={<MapPin size={17} />}
                        text={vacancy.location || "Körsatilmagan"}
                      />

                      <InfoItem
                        icon={<Wallet size={17} />}
                        text={vacancy.salary || "Kelişiladi"}
                      />

                      <InfoItem
                        icon={<BriefcaseBusiness size={17} />}
                        text={vacancy.employmentType || "Kelişiladi"}
                      />

                      <InfoItem
                        icon={<Clock3 size={17} />}
                        text={vacancy.experience || "Tajriba şart emas"}
                      />
                    </div>

                    {/* SKILLS */}
                    {Array.isArray(vacancy.skills) &&
                      vacancy.skills.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {vacancy.skills
                            .slice(0, 4)
                            .map((skill, skillIndex) => (
                              <span
                                key={`${vacancy._id}-skill-${skillIndex}`}
                                className="rounded-lg bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-600"
                              >
                                {skill}
                              </span>
                            ))}

                          {vacancy.skills.length > 4 && (
                            <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-500">
                              +{vacancy.skills.length - 4}
                            </span>
                          )}
                        </div>
                      )}

                    {/* BOTTOM */}
                    <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                      <div>
                        <p className="text-xs text-gray-400">Maoş</p>

                        <p className="mt-1 font-extrabold text-[#241B45]">
                          {vacancy.salary || "Kelişiladi"}
                        </p>
                      </div>
                      <Link
                        to={`/vacancy/${vacancy._id}`}
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-purple-50 px-4 py-3 text-sm font-bold text-purple-600 transition hover:bg-purple-600 hover:text-white"
                      >
                        Batafsil
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* EMPTY STATE */
              <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-8 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-purple-50 text-purple-500">
                  <BriefcaseBusiness size={35} />
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#241B45]">
                  Vakansiyalar topilmadi
                </h3>

                <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
                  Hozirça bu yerda mos vakansiya mavjud emas. Boşqa kalit söz
                  yoki hudud böyiça qidirib köring.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setLocation("");
                  }}
                  className="mt-6 rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-purple-700"
                >
                  Filtrlarni tozalash
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* BOTTOM CTA */}
      <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#241B45] to-[#6843E5] px-6 py-10 sm:px-12 sm:py-12">
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-7 md:flex-row">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                Sizga xodim kerakmi?
              </h2>

              <p className="mt-3 text-sm leading-6 text-white/75">
                JobFinder orqali kompaniyangiz üçün munosib xodimlarni toping va
                vakansiyangizni joylaštiring.
              </p>
            </div>

            <Link
              to="/create-vacancy"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-4 font-bold text-[#6843E5] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
            >
              <Plus size={20} />
              Eʼlon joylaştiriş
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// STATISTICS CARD
function StatCard({ icon, title, value }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
        {icon}
      </div>

      <div>
        <p className="text-sm text-gray-500">{title}</p>

        <p className="mt-1 text-2xl font-extrabold text-[#241B45]">{value}</p>
      </div>
    </div>
  );
}

// VACANCY INFO
function InfoItem({ icon, text }) {
  return (
    <div className="flex min-w-0 items-center gap-2 text-sm text-gray-500">
      <span className="shrink-0 text-purple-500">{icon}</span>

      <span className="truncate">{text}</span>
    </div>
  );
}

export default Vacancies;
