import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  UserRound,
  MapPin,
  Wallet,
  Phone,
  CalendarDays,
  Trash2,
  Eye,
  Plus,
  Loader2,
  AlertCircle,
  RefreshCw,
  X,
  Search,
  FileText,
  Building2,
} from "lucide-react";

const API_URL = "https://jobfinder-kx44.onrender.com";

function MyVacancies() {
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");

  const [deleteModal, setDeleteModal] = useState(false);
  const [selectedVacancy, setSelectedVacancy] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Foydalanuvçi maʼlumotlarini oliş
  const getUser = () => {
    try {
      const savedUser = localStorage.getItem("jobfinder_user");

      if (!savedUser) return null;

      const parsed = JSON.parse(savedUser);

      // ID turli körinişlarda saqlangan bölişi mumkin
      const userId =
        typeof parsed === "string"
          ? parsed
          : parsed?._id || parsed?.id || parsed?.userId || parsed?.user?._id;

      // MongoDB ObjectId formatini tekşiriş
      if (!userId || !/^[a-f\d]{24}$/i.test(userId)) {
        console.error("Nötoğri userId:", userId);
        return null;
      }

      return {
        ...((typeof parsed === "object" && parsed) || {}),
        _id: userId,
      };
    } catch (error) {
      console.error("User maʼlumotlarini öqişda xato:", error);
      return null;
    }
  };

  // JSON javobni xavfsiz öqiş
  const readResponse = async (response) => {
    const text = await response.text();

    let data;

    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      throw new Error(
        "Server JSON formatida javob bermadi. Backendni tekşiring.",
      );
    }

    if (!response.ok) {
      throw new Error(
        data.message || "Server bilan boğlanişda xatolik yuz berdi.",
      );
    }

    return data;
  };

  // Foydalanuvçining eʼlonlarini oliş
  const fetchMyVacancies = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError("");

      const user = getUser();

      if (!user) {
        setVacancies([]);
        setError("Eʼlonlaringizni köriş uçun akkauntingizga qayta kiring.");
        return;
      }

      const response = await fetch(`${API_URL}/api/vacancies/my/${user._id}`, {
        signal,
      });

      const data = await readResponse(response);

      const result = Array.isArray(data)
        ? data
        : Array.isArray(data.vacancies)
          ? data.vacancies
          : [];

      setVacancies(result);
    } catch (err) {
      if (err.name === "AbortError") return;

      console.error("Eʼlonlarni oliş xatosi:", err);

      setError(err.message || "Eʼlonlarni yuklaşda xatolik yuz berdi.");
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  // Sahifa oçilganda eʼlonlarni oliş
  useEffect(() => {
    const controller = new AbortController();

    fetchMyVacancies(controller.signal);

    return () => controller.abort();
  }, [fetchMyVacancies]);

  // Eʼlonni öçiriş
  const handleDelete = async () => {
    if (!selectedVacancy?._id) return;

    try {
      setDeleting(true);
      setDeleteError("");

      const response = await fetch(
        `${API_URL}/api/vacancies/${selectedVacancy._id}`,
        {
          method: "DELETE",
        },
      );

      await readResponse(response);

      setVacancies((prev) =>
        prev.filter((item) => item._id !== selectedVacancy._id),
      );

      setDeleteModal(false);
      setSelectedVacancy(null);
    } catch (err) {
      console.error("Eʼlonni öçiriş xatosi:", err);

      setDeleteError(err.message || "Eʼlonni öçirişda xatolik yuz berdi.");
    } finally {
      setDeleting(false);
    }
  };

  // Sana formatlaş
  const formatDate = (date) => {
    if (!date) return "Sana körsatilmagan";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Sana körsatilmagan";
    }

    return parsedDate.toLocaleDateString("uz-UZ", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // Qidiriş va filter
  const filteredVacancies = useMemo(() => {
    return vacancies.filter((item) => {
      const matchesTab = activeTab === "all" || item.type === activeTab;

      const searchText = search.trim().toLowerCase();

      const fullName =
        `${item.firstName || ""} ${item.lastName || ""}`.toLowerCase();

      const matchesSearch =
        item.title?.toLowerCase().includes(searchText) ||
        item.company?.toLowerCase().includes(searchText) ||
        item.location?.toLowerCase().includes(searchText) ||
        item.description?.toLowerCase().includes(searchText) ||
        fullName.includes(searchText);

      return matchesTab && matchesSearch;
    });
  }, [vacancies, activeTab, search]);

  // Statistikalar
  const jobCount = vacancies.filter((item) => item.type === "job").length;

  const workerCount = vacancies.filter((item) => item.type === "worker").length;

  return (
    <div className="min-h-screen bg-[#F8F7FC] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-purple-600">
              <FileText size={17} />
              Şaxsiy kabinet
            </div>

            <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Mening eʼlonlarim
            </h1>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Siz joylaştirgan barça eʼlonlarni şu yerda boşqaring.
            </p>
          </div>

          <Link
            to="/create-vacancy"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700"
          >
            <Plus size={19} />
            Yangi eʼlon
          </Link>
        </div>

        {/* STATISTICS */}
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            title="Jami eʼlonlar"
            count={vacancies.length}
            icon={<FileText size={23} />}
          />

          <StatCard
            title="Vakansiyalar"
            count={jobCount}
            icon={<BriefcaseBusiness size={23} />}
          />

          <StatCard
            title="İşçi eʼlonlari"
            count={workerCount}
            icon={<UserRound size={23} />}
          />
        </div>

        {/* FILTERS */}
        <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* TABS */}
            <div className="flex flex-wrap gap-2">
              <TabButton
                active={activeTab === "all"}
                onClick={() => setActiveTab("all")}
              >
                Barçasi ({vacancies.length})
              </TabButton>

              <TabButton
                active={activeTab === "job"}
                onClick={() => setActiveTab("job")}
              >
                Vakansiyalar ({jobCount})
              </TabButton>

              <TabButton
                active={activeTab === "worker"}
                onClick={() => setActiveTab("worker")}
              >
                İşçilar ({workerCount})
              </TabButton>
            </div>

            {/* SEARCH */}
            <div className="relative w-full lg:max-w-xs">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Eʼlonni qidiriş..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
              />
            </div>
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <AlertCircle size={22} className="shrink-0 text-red-500" />

              <p className="text-sm text-red-600">{error}</p>
            </div>

            <button
              onClick={() => fetchMyVacancies()}
              className="flex items-center justify-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
            >
              <RefreshCw size={16} />
              Qayta uriniş
            </button>
          </div>
        )}

        {/* LOADING */}
        {loading ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center">
            <Loader2 size={38} className="animate-spin text-purple-600" />

            <p className="mt-4 text-sm font-medium text-gray-500">
              Eʼlonlaringiz yuklanmoqda...
            </p>
          </div>
        ) : !error && filteredVacancies.length === 0 ? (
          /* EMPTY STATE */
          <div className="rounded-3xl border border-gray-100 bg-white px-5 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-purple-50 text-purple-600">
              {search || activeTab !== "all" ? (
                <Search size={34} />
              ) : (
                <BriefcaseBusiness size={34} />
              )}
            </div>

            <h2 className="mt-6 text-xl font-bold text-gray-900">
              {search || activeTab !== "all"
                ? "Eʼlon topilmadi"
                : "Hozirça eʼlonlaringiz yöq"}
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              {search || activeTab !== "all"
                ? "Qidiruv sözini yoki tanlangan bölimni özgantirib köring."
                : "Birinçi eʼloningizni joylaštiring va yangi imkoniyatlarga ega böling."}
            </p>

            {!search && activeTab === "all" && (
              <Link
                to="/create-vacancy"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-purple-700"
              >
                <Plus size={18} />
                Eʼlon joylaştiriş
              </Link>
            )}
          </div>
        ) : (
          /* VACANCY LIST */
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredVacancies.map((item) => (
              <VacancyCard
                key={item._id}
                item={item}
                formatDate={formatDate}
                onDelete={() => {
                  setSelectedVacancy(item);
                  setDeleteError("");
                  setDeleteModal(true);
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* DELETE MODAL */}
      {deleteModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget && !deleting) {
              setDeleteModal(false);
            }
          }}
        >
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <button
              onClick={() => setDeleteModal(false)}
              disabled={deleting}
              className="absolute right-5 top-5 rounded-full p-2 text-gray-400 hover:bg-gray-100 disabled:opacity-50"
            >
              <X size={20} />
            </button>

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <AlertCircle size={32} />
            </div>

            <h2 className="mt-5 text-center text-xl font-extrabold text-gray-900">
              Eʼlonni öçirmoqçimisiz?
            </h2>

            <p className="mt-3 text-center text-sm leading-6 text-gray-500">
              "{selectedVacancy?.title}" eʼloni öçiriladi. Bu amalni ortga
              qaytarib bölmaydi.
            </p>

            {deleteError && (
              <div className="mt-4 rounded-xl bg-red-50 p-3 text-center text-sm text-red-600">
                {deleteError}
              </div>
            )}

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => setDeleteModal(false)}
                disabled={deleting}
                className="flex-1 rounded-xl border border-gray-200 py-3 font-bold text-gray-600 hover:bg-gray-50"
              >
                Bekor qiliş
              </button>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500 py-3 font-bold text-white transition hover:bg-red-600 disabled:opacity-60"
              >
                {deleting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Öçirilmoqda...
                  </>
                ) : (
                  <>
                    <Trash2 size={17} />
                    Ha, öçiriş
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// STAT CARD
function StatCard({ title, count, icon }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>

          <h3 className="mt-2 text-3xl font-extrabold text-gray-900">
            {count}
          </h3>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
          {icon}
        </div>
      </div>
    </div>
  );
}

// TAB BUTTON
function TabButton({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
        active
          ? "bg-purple-600 text-white shadow-md shadow-purple-100"
          : "bg-gray-50 text-gray-500 hover:bg-purple-50 hover:text-purple-600"
      }`}
    >
      {children}
    </button>
  );
}

// VACANCY CARD
function VacancyCard({ item, formatDate, onDelete }) {
  const isJob = item.type === "job";

  const fullName = `${item.firstName || ""} ${item.lastName || ""}`.trim();

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      {/* CARD TOP */}
      <div className="p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
            {isJob ? <BriefcaseBusiness size={24} /> : <UserRound size={24} />}
          </div>

          <span
            className={`rounded-full px-3 py-1.5 text-xs font-bold ${
              isJob ? "bg-blue-50 text-blue-600" : "bg-green-50 text-green-600"
            }`}
          >
            {isJob ? "Vakansiya" : "İş qidiryapman"}
          </span>
        </div>

        {/* TITLE */}
        <h3 className="line-clamp-1 text-lg font-extrabold text-gray-900 transition group-hover:text-purple-600">
          {item.title}
        </h3>

        <p className="mt-1 flex items-center gap-2 text-sm font-medium text-gray-500">
          {isJob ? (
            <>
              <Building2 size={15} />
              {item.company || "Kompaniya körsatilmagan"}
            </>
          ) : (
            <>
              <UserRound size={15} />
              {fullName || "Foydalanuvçi"}
            </>
          )}
        </p>

        {/* DESCRIPTION */}
        <p className="mt-4 line-clamp-3 min-h-[60px] text-sm leading-6 text-gray-500">
          {item.description}
        </p>

        {/* DETAILS */}
        <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">
          <DetailItem
            icon={<MapPin size={17} />}
            text={item.location || "Manzil körsatilmagan"}
          />

          <DetailItem
            icon={<Wallet size={17} />}
            text={item.salary || "Kelişiladi"}
          />

          {item.phone && (
            <DetailItem icon={<Phone size={17} />} text={item.phone} />
          )}

          <DetailItem
            icon={<CalendarDays size={17} />}
            text={formatDate(item.createdAt)}
          />
        </div>

        {/* EXPERIENCE */}
        {item.experience && (
          <div className="mt-4">
            <span className="rounded-lg bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-700">
              {item.experience}
            </span>
          </div>
        )}

        {/* EMPLOYMENT TYPE */}
        {item.employmentType && (
          <div className="mt-3">
            <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
              {item.employmentType}
            </span>
          </div>
        )}

        {/* SKILLS */}
        {item.skills?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {item.skills.slice(0, 4).map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="rounded-lg border border-gray-100 bg-gray-50 px-2.5 py-1.5 text-xs font-medium text-gray-600"
              >
                {skill}
              </span>
            ))}

            {item.skills.length > 4 && (
              <span className="rounded-lg bg-gray-100 px-2.5 py-1.5 text-xs font-medium text-gray-500">
                +{item.skills.length - 4}
              </span>
            )}
          </div>
        )}
      </div>

      {/* CARD FOOTER */}
      <div className="flex items-center justify-between gap-3 border-t border-gray-100 bg-gray-50/70 p-4">
        <button
          onClick={onDelete}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-red-500 transition hover:bg-red-50"
        >
          <Trash2 size={17} />
          Öçiriş
        </button>
      </div>
    </div>
  );
}

// DETAIL ITEM
function DetailItem({ icon, text }) {
  return (
    <div className="flex items-center gap-3 text-sm text-gray-500">
      <span className="shrink-0 text-purple-500">{icon}</span>

      <span className="truncate">{text}</span>
    </div>
  );
}

export default MyVacancies;
