import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Wallet,
  BriefcaseBusiness,
  Clock3,
  Building2,
  UserRound,
  Phone,
  GraduationCap,
  CheckCircle2,
  Loader2,
  CalendarDays,
  AlertCircle,
} from "lucide-react";

const API_URL = "https://jobfinder-kx44.onrender.com";

function DetailPage() {
  const { id } = useParams();

  const [vacancy, setVacancy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchVacancy = async () => {
      try {
        setLoading(true);
        setError("");
        setVacancy(null);

        const response = await fetch(`${API_URL}/api/vacancies`, {
          signal: controller.signal,
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "E’lonni yuklashda xatolik yuz berdi.",
          );
        }

        const list = Array.isArray(result)
          ? result
          : Array.isArray(result.vacancies)
            ? result.vacancies
            : Array.isArray(result.data)
              ? result.data
              : [];

        const foundVacancy = list.find(
          (item) => String(item._id) === String(id),
        );

        if (!foundVacancy) {
          setError("Bu e’lon topilmadi yoki o‘chirib tashlangan.");
          return;
        }

        setVacancy(foundVacancy);
      } catch (err) {
        if (err.name === "AbortError") return;

        console.error("DetailPage xatosi:", err);
        setError(err.message || "Server bilan bog‘lanishda xatolik.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchVacancy();

    return () => controller.abort();
  }, [id]);

  // Sana
  const formatDate = (date) => {
    if (!date) return "Ko‘rsatilmagan";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Ko‘rsatilmagan";
    }

    return parsedDate.toLocaleDateString("uz-UZ", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // Telefon raqam
  const cleanPhone = (phone) => {
    return phone?.replace(/[^\d+]/g, "") || "";
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F8F7FC]">
        <Loader2 size={42} className="animate-spin text-purple-600" />

        <p className="mt-4 text-sm font-medium text-gray-500">
          E’lon ma’lumotlari yuklanmoqda...
        </p>
      </div>
    );
  }

  if (error || !vacancy) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F8F7FC] px-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-500">
          <AlertCircle size={38} />
        </div>

        <h2 className="mt-6 text-2xl font-extrabold text-[#241B45]">
          E’lon topilmadi
        </h2>

        <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
          {error || "Bu e’lon mavjud emas."}
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-bold text-white transition hover:bg-purple-700"
        >
          <ArrowLeft size={18} />
          Bosh sahifaga qaytish
        </Link>
      </div>
    );
  }

  const isJob = vacancy.type === "job";

  const fullName = `${vacancy.firstName || ""} ${
    vacancy.lastName || ""
  }`.trim();

  return (
    <div className="min-h-screen bg-[#F8F7FC] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* ORQAGA */}
        <Link
          to={isJob ? "/vacancies" : "/workers"}
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-purple-600"
        >
          <ArrowLeft size={19} />
          {isJob ? "Vakansiyalarga qaytish" : "Ish qidiruvchilarga qaytish"}
        </Link>

        {/* MAIN CARD */}
        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
          {/* TOP HEADER */}
          <div className="relative overflow-hidden bg-gradient-to-r from-[#6843E5] to-[#967AFF] px-6 py-9 sm:px-10 sm:py-12">
            <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10" />

            <div className="relative">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-bold text-white">
                  {isJob ? "Vakansiya" : "Ish qidiryapti"}
                </span>

                <span className="rounded-full bg-green-400/20 px-4 py-2 text-xs font-bold text-white">
                  <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-green-300" />
                  E’lon
                </span>
              </div>

              <h1 className="mt-6 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                {vacancy.title}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/85">
                <div className="flex items-center gap-2">
                  {isJob ? <Building2 size={18} /> : <UserRound size={18} />}

                  <span>
                    {isJob
                      ? vacancy.company || "Ish beruvchi"
                      : fullName || "Ish qidiruvchi"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin size={18} />
                  {vacancy.location}
                </div>
              </div>
            </div>
          </div>

          {/* BODY */}
          <div className="grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_320px]">
            {/* LEFT */}
            <div>
              {/* DESCRIPTION */}
              <section>
                <h2 className="text-xl font-extrabold text-[#241B45]">
                  {isJob ? "Ish haqida ma’lumot" : "Mutaxassis haqida"}
                </h2>

                <div className="mt-4 whitespace-pre-wrap text-sm leading-8 text-gray-600">
                  {vacancy.description || "Ma’lumot kiritilmagan."}
                </div>
              </section>

              {/* DETAILS */}
              <section className="mt-10">
                <h2 className="text-xl font-extrabold text-[#241B45]">
                  Asosiy ma’lumotlar
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <DetailItem
                    icon={<MapPin size={20} />}
                    title="Manzil"
                    value={vacancy.location || "Ko‘rsatilmagan"}
                  />

                  <DetailItem
                    icon={<Wallet size={20} />}
                    title="Maosh"
                    value={vacancy.salary || "Kelishiladi"}
                  />

                  <DetailItem
                    icon={<BriefcaseBusiness size={20} />}
                    title="Ish turi"
                    value={vacancy.employmentType || "Kelishiladi"}
                  />

                  <DetailItem
                    icon={<GraduationCap size={20} />}
                    title="Tajriba"
                    value={vacancy.experience || "Tajriba ko‘rsatilmagan"}
                  />

                  <DetailItem
                    icon={<CalendarDays size={20} />}
                    title="Joylashtirilgan sana"
                    value={formatDate(vacancy.createdAt)}
                  />
                </div>
              </section>

              {/* SKILLS */}
              {Array.isArray(vacancy.skills) && vacancy.skills.length > 0 && (
                <section className="mt-10">
                  <h2 className="text-xl font-extrabold text-[#241B45]">
                    Kerakli ko‘nikmalar
                  </h2>

                  <div className="mt-5 flex flex-wrap gap-3">
                    {vacancy.skills.map((skill, index) => (
                      <span
                        key={`${vacancy._id}-skill-${index}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-purple-50 px-4 py-3 text-sm font-semibold text-purple-700"
                      >
                        <CheckCircle2 size={16} />
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* RIGHT SIDEBAR */}
            <aside>
              <div className="rounded-2xl border border-gray-100 bg-[#FAF9FF] p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                  {isJob ? <Building2 size={27} /> : <UserRound size={27} />}
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-[#241B45]">
                  {isJob
                    ? vacancy.company || "Ish beruvchi"
                    : fullName || "Ish qidiruvchi"}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {isJob
                    ? "Yangi xodim izlamoqda"
                    : "Yangi ish imkoniyatlarini izlamoqda"}
                </p>

                <div className="my-6 h-px bg-gray-200" />

                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  {isJob ? "Taklif qilinayotgan maosh" : "Kutilayotgan maosh"}
                </p>

                <p className="mt-2 text-2xl font-extrabold text-purple-600">
                  {vacancy.salary || "Kelishiladi"}
                </p>

                {vacancy.phone && (
                  <a
                    href={`tel:${cleanPhone(vacancy.phone)}`}
                    className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700"
                  >
                    <Phone size={19} />
                    Bog‘lanish
                  </a>
                )}

                {vacancy.phone && (
                  <p className="mt-4 text-center text-sm font-semibold text-gray-600">
                    {vacancy.phone}
                  </p>
                )}
              </div>

              {/* INFORMATION */}
              <div className="mt-5 rounded-2xl border border-purple-100 bg-purple-50/70 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-purple-600"
                  />

                  <p className="text-sm leading-6 text-gray-600">
                    E’lon ma’lumotlarini diqqat bilan o‘rganing va bog‘lanishdan
                    oldin barcha shartlarni aniqlashtiring.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* BACK BUTTON */}
        <div className="mt-8 text-center">
          <Link
            to={isJob ? "/vacancies" : "/workers"}
            className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-white px-7 py-3 font-bold text-purple-600 transition hover:bg-purple-600 hover:text-white"
          >
            <ArrowLeft size={18} />
            Orqaga qaytish
          </Link>
        </div>
      </div>
    </div>
  );
}

// DETAIL ITEM
function DetailItem({ icon, title, value }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium text-gray-400">{title}</p>

        <p className="mt-1 break-words text-sm font-bold text-[#241B45]">
          {value}
        </p>
      </div>
    </div>
  );
}

export default DetailPage;
