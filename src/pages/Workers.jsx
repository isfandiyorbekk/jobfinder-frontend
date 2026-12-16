import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Wallet,
  Clock3,
  UserRound,
  ArrowRight,
  Plus,
  Loader2,
  RefreshCw,
  X,
  Users,
  GraduationCap,
} from "lucide-react";

const API_URL = "https://jobfinder-kx44.onrender.com";

function Workers() {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  // Iş qidiruvçilar eʼlonlarini backenddan oliş
  const fetchWorkers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/vacancies/workers`);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Iş qidiruvçilarni yuklaşda xatolik yuz berdi.",
        );
      }

      const list = Array.isArray(data)
        ? data
        : Array.isArray(data.vacancies)
          ? data.vacancies
          : Array.isArray(data.workers)
            ? data.workers
            : Array.isArray(data.data)
              ? data.data
              : null;

      if (!list) {
        throw new Error("Serverdan iş qidiruvçilar röyxati olinmadi.");
      }

      setWorkers(list.filter((item) => item.type === "worker"));
    } catch (err) {
      console.error("Workers sahifasi xatosi:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkers();
  }, []);

  // Mavjud hududlar
  const locations = useMemo(() => {
    return [
      ...new Set(workers.map((item) => item.location).filter(Boolean)),
    ].sort();
  }, [workers]);

  // Qidiriş va filtrlash
  const filteredWorkers = useMemo(() => {
    return workers.filter((item) => {
      const searchText = search.toLowerCase().trim();

      const fullName = `${item.firstName || ""} ${item.lastName || ""}`;

      const searchableText = [
        item.title,
        fullName,
        item.description,
        item.location,
        item.experience,
        ...(Array.isArray(item.skills) ? item.skills : []),
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(searchText);

      const matchesLocation = !location || item.location === location;

      return matchesSearch && matchesLocation;
    });
  }, [workers, search, location]);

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
      <section className="relative overflow-hidden bg-gradient-to-r from-[#241B45] via-[#6843E5] to-[#7959F8]">
        <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white">
              <Users size={17} />
              JobFinder — Iş qidiruvçilar
            </div>

            <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Iqtidorli mutaxassislarni
              <br />
              şu yerdan toping!
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Öz bilim va tajribasini taklif qilayotgan insonlarning eʼlonlarini
              köring. Özingizga kerakli mutaxassisni toping va u bilan
              boğlaning.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() =>
                  document.getElementById("workers-list")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-[#6843E5] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                Iş qidiruvçilarni köriş
                <ArrowRight size={19} />
              </button>

              <Link
                to="/vacancies"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20"
              >
                Vakansiyalar
                <BriefcaseBusiness size={19} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            icon={<Users size={23} />}
            title="Jami eʼlonlar"
            value={workers.length}
          />

          <StatCard
            icon={<BriefcaseBusiness size={23} />}
            title="Turli kasblar"
            value={
              new Set(
                workers
                  .map((item) => item.title?.trim().toLowerCase())
                  .filter(Boolean),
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
        id="workers-list"
        className="mx-auto mt-12 max-w-7xl px-5 sm:px-8"
      >
        {/* TITLE */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-purple-600">
              Mutaxassislar
            </span>

            <h2 className="mt-2 text-2xl font-extrabold text-[#241B45] sm:text-3xl">
              Iş qidiruvçilar
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Iş izlayotgan insonlarning eʼlonlari.
            </p>
          </div>

          <Link
            to="/create-vacancy"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7959F8] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-[#6745E8]"
          >
            <Plus size={19} />
            Özim haqimda eʼlon beriş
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
                placeholder="Kasb yoki ism böyiça qidiring..."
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
                  <option key={`worker-location-${index}`} value={item}>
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
                  {filteredWorkers.length}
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
              Iş qidiruvçilar yuklanmoqda...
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
              onClick={fetchWorkers}
              className="mt-6 flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-purple-700"
            >
              <RefreshCw size={17} />
              Qayta uriniş
            </button>
          </div>
        )}

        {/* WORKERS LIST */}
        {!loading && !error && (
          <>
            {filteredWorkers.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {filteredWorkers.map((worker, index) => {
                  const fullName = `${worker.firstName || ""} ${
                    worker.lastName || ""
                  }`.trim();

                  return (
                    <div
                      key={worker._id || `worker-${index}`}
                      className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl sm:p-6"
                    >
                      {/* CARD TOP */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-indigo-100 text-purple-600">
                            <UserRound size={27} />
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#6843E5]">
                              {fullName || "Iş qidiruvçi"}
                            </p>

                            <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                              <Clock3 size={13} />
                              {formatDate(worker.createdAt)}
                            </p>
                          </div>
                        </div>

                        <span className="shrink-0 rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-600">
                          Iş qidiryapti
                        </span>
                      </div>

                      {/* TITLE */}
                      <h3 className="mt-6 text-xl font-extrabold text-[#241B45] transition group-hover:text-purple-600">
                        {worker.title || "Kasb körsatilmagan"}
                      </h3>

                      {/* DESCRIPTION */}
                      <p className="mt-3 min-h-[48px] text-sm leading-6 text-gray-500">
                        {worker.description?.length > 125
                          ? `${worker.description.slice(0, 125)}...`
                          : worker.description}
                      </p>

                      {/* DETAILS */}
                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <InfoItem
                          icon={<MapPin size={17} />}
                          text={worker.location || "Körsatilmagan"}
                        />

                        <InfoItem
                          icon={<Wallet size={17} />}
                          text={worker.salary || "Kelişiladi"}
                        />

                        <InfoItem
                          icon={<GraduationCap size={17} />}
                          text={worker.experience || "Tajriba körsatilmagan"}
                        />

                        <InfoItem
                          icon={<BriefcaseBusiness size={17} />}
                          text={worker.employmentType || "Kelişiladi"}
                        />
                      </div>

                      {/* SKILLS */}
                      {Array.isArray(worker.skills) &&
                        worker.skills.length > 0 && (
                          <div className="mt-5 flex flex-wrap gap-2">
                            {worker.skills
                              .slice(0, 4)
                              .map((skill, skillIndex) => (
                                <span
                                  key={`${worker._id}-skill-${skillIndex}`}
                                  className="rounded-lg bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-600"
                                >
                                  {skill}
                                </span>
                              ))}

                            {worker.skills.length > 4 && (
                              <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-500">
                                +{worker.skills.length - 4}
                              </span>
                            )}
                          </div>
                        )}

                      {/* BOTTOM */}
                      <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                        <div>
                          <p className="text-xs text-gray-400">
                            Kutilayotgan maoş
                          </p>

                          <p className="mt-1 font-extrabold text-[#241B45]">
                            {worker.salary || "Kelişiladi"}
                          </p>
                        </div>
                        <Link
                          to={`/vacancy/${worker._id}`}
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
              <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-8 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-purple-50 text-purple-500">
                  <Users size={35} />
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#241B45]">
                  Iş qidiruvçilar topilmadi
                </h3>

                <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
                  Hozirça bu yerda mos eʼlon mavjud emas. Boşqa kasb yoki hudud
                  böyiça qidirib köring.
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
                Siz ham iş qidiryapsizmi?
              </h2>

              <p className="mt-3 text-sm leading-6 text-white/75">
                Öz bilimingiz va tajribangiz haqida eʼlon joylaštiring. Iş
                beruvçilar sizni JobFinder orqali topişlari mumkin.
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

// WORKER INFO
function InfoItem({ icon, text }) {
  return (
    <div className="flex min-w-0 items-center gap-2 text-sm text-gray-500">
      <span className="shrink-0 text-purple-500">{icon}</span>

      <span className="truncate">{text}</span>
    </div>
  );
}

export default Workers;
