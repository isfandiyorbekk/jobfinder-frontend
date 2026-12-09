import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  UserRound,
  MapPin,
  Wallet,
  Phone,
  Building2,
  FileText,
  Plus,
  X,
  Loader2,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

const API_URL = "https://jobfinder-kx44.onrender.com";

function Create() {
  const navigate = useNavigate();

  const [type, setType] = useState("job");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    company: "",
    firstName: "",
    lastName: "",
    description: "",
    location: "",
    salary: "",
    phone: "",
    experience: "Tajriba talab qilinmaydi",
    employmentType: "Kelishiladi",
    skills: [],
  });

  const [skillInput, setSkillInput] = useState("");

  // Input qiymatlarini boshqarish
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Könikma qo'shish
  const addSkill = () => {
    const skill = skillInput.trim();

    if (!skill) return;

    if (form.skills.includes(skill)) {
      setSkillInput("");
      return;
    }

    setForm((prev) => ({
      ...prev,
      skills: [...prev.skills, skill],
    }));

    setSkillInput("");
  };

  // Könikmani öchirish
  const removeSkill = (skill) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.filter((item) => item !== skill),
    }));
  };

  // E'lonni backendga yuborish
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      // 1. Foydalanuvchini localStorage dan olish
      let user;

      try {
        user = JSON.parse(localStorage.getItem("jobfinder_user") || "null");
      } catch {
        throw new Error("Foydalanuvchi ma'lumotlari noto'g'ri formatda!");
      }

      // 2. Foydalanuvchini tekshirish
      if (!user?._id) {
        throw new Error("Avval akkauntingizga kiring.");
      }

      // 3. Backendga yuboriladigan ma'lumotlar
      const payload = {
        ...form,

        type,

        // MUHIM: E'lonni foydalanuvchiga bog'lash
        userId: user._id,

        salary: form.salary.trim() || "Kelishiladi",

        company: type === "job" ? form.company.trim() : "",

        firstName: type === "worker" ? form.firstName.trim() : "",

        lastName: type === "worker" ? form.lastName.trim() : "",
      };

      console.log("Backendga yuborilayotgan ma'lumot:", payload);

      // 4. Backendga POST so'rov yuborish
      const response = await fetch(`${API_URL}/api/vacancies`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      // 5. Backend javobini olish
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "E'lon joylashtirishda xatolik yuz berdi.",
        );
      }

      // 6. Muvaffaqiyatli javob
      console.log("Backend javobi:", data);

      setSuccess(true);

      // 7. Mening e'lonlarim sahifasiga o'tish
      setTimeout(() => {
        navigate("/my-vacancies");
      }, 1500);
    } catch (err) {
      console.error("E'lon joylashtirish xatosi:", err);

      setError(err.message || "Server bilan bog'lanishda xatolik.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7FC] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-purple-600"
          >
            <ArrowLeft size={18} />
            Orqaga qaytish
          </Link>

          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Yangi e'lon joylashtirish
          </h1>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Özingizga mos e'lon turini tanlang va ma'lumotlarni to'ldiring.
          </p>
        </div>

        {/* E'lon turini tanlash */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Ishchi kerak */}
          <button
            type="button"
            onClick={() => setType("job")}
            className={`rounded-2xl border-2 p-5 text-left transition ${
              type === "job"
                ? "border-purple-600 bg-purple-50 shadow-sm"
                : "border-gray-200 bg-white hover:border-purple-300"
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                <BriefcaseBusiness size={24} />
              </div>

              <div
                className={`h-5 w-5 rounded-full border-2 ${
                  type === "job"
                    ? "border-purple-600 bg-purple-600"
                    : "border-gray-300"
                }`}
              >
                {type === "job" && (
                  <div className="m-1 h-2 w-2 rounded-full bg-white" />
                )}
              </div>
            </div>

            <h3 className="font-bold text-gray-900">Işçi kerak</h3>

            <p className="mt-1 text-sm text-gray-500">
              Kompaniyangiz uchun yangi xodim qidiring.
            </p>
          </button>

          {/* Ish qidiryapman */}
          <button
            type="button"
            onClick={() => setType("worker")}
            className={`rounded-2xl border-2 p-5 text-left transition ${
              type === "worker"
                ? "border-purple-600 bg-purple-50 shadow-sm"
                : "border-gray-200 bg-white hover:border-purple-300"
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                <UserRound size={24} />
              </div>

              <div
                className={`h-5 w-5 rounded-full border-2 ${
                  type === "worker"
                    ? "border-purple-600 bg-purple-600"
                    : "border-gray-300"
                }`}
              >
                {type === "worker" && (
                  <div className="m-1 h-2 w-2 rounded-full bg-white" />
                )}
              </div>
            </div>

            <h3 className="font-bold text-gray-900">Iş qidiryapman</h3>

            <p className="mt-1 text-sm text-gray-500">
              Öz tajribangiz va könikmalaringizni taklif qiling.
            </p>
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
        >
          <div className="mb-7 border-b border-gray-100 pb-5">
            <h2 className="text-xl font-bold text-gray-900">
              {type === "job" ? "Iş haqida ma'lumot" : "Şaxsiy ma'lumotlar"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Barcha kerakli ma'lumotlarni kiriting.
            </p>
          </div>

          <div className="space-y-5">
            {/* Ish qidirayotgan foydalanuvchi ismi */}
            {type === "worker" && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Input
                  label="Ismingiz"
                  name="firstName"
                  placeholder="Ismingizni kiriting"
                  value={form.firstName}
                  onChange={handleChange}
                  icon={<UserRound size={18} />}
                  required
                />

                <Input
                  label="Familiyangiz"
                  name="lastName"
                  placeholder="Familiyangizni kiriting"
                  value={form.lastName}
                  onChange={handleChange}
                  icon={<UserRound size={18} />}
                  required
                />
              </div>
            )}

            {/* Kompaniya */}
            {type === "job" && (
              <Input
                label="Kompaniya nomi"
                name="company"
                placeholder="Masalan: Google, IT Company"
                value={form.company}
                onChange={handleChange}
                icon={<Building2 size={18} />}
                required
              />
            )}

            {/* Kasb yoki lavozim */}
            <Input
              label={type === "job" ? "Lavozim nomi" : "Kasbingiz"}
              name="title"
              placeholder={
                type === "job"
                  ? "Masalan: Frontend developer"
                  : "Masalan: Frontend developer, Dizayner"
              }
              value={form.title}
              onChange={handleChange}
              icon={<BriefcaseBusiness size={18} />}
              required
            />

            {/* Batafsil ma'lumot */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Batafsil ma'lumot
              </label>

              <div className="relative">
                <FileText
                  size={18}
                  className="absolute left-4 top-4 text-gray-400"
                />

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="E'lon haqida batafsil yozing..."
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />
              </div>
            </div>

            {/* Manzil va maosh */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Input
                label="Manzil"
                name="location"
                placeholder="Masalan: Farg'ona"
                value={form.location}
                onChange={handleChange}
                icon={<MapPin size={18} />}
                required
              />

              <Input
                label="Maosh"
                name="salary"
                placeholder="Masalan: 5 000 000 so'm"
                value={form.salary}
                onChange={handleChange}
                icon={<Wallet size={18} />}
              />
            </div>

            {/* Telefon */}
            <Input
              label="Telefon raqam"
              name="phone"
              placeholder="+998 90 123 45 67"
              value={form.phone}
              onChange={handleChange}
              icon={<Phone size={18} />}
              required
            />

            {/* Tajriba va ish turi */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Select
                label="Tajriba"
                name="experience"
                value={form.experience}
                onChange={handleChange}
                options={[
                  {
                    label: "Tajriba talab qilinmaydi",
                    value: "Tajriba talab qilinmaydi",
                  },
                  {
                    label: "1 yilgacha",
                    value: "1 yilgacha",
                  },
                  {
                    label: "1-3 yil",
                    value: "1-3 yil",
                  },
                  {
                    label: "3-5 yil",
                    value: "3-5 yil",
                  },
                  {
                    label: "5 yildan ortiq",
                    value: "5 yildan ortiq",
                  },
                ]}
              />

              <Select
                label="Iş turi"
                name="employmentType"
                value={form.employmentType}
                onChange={handleChange}
                options={[
                  {
                    label: "Kelishiladi",
                    value: "Kelishiladi",
                  },
                  {
                    label: "Töliq stavka",
                    value: "To‘liq stavka",
                  },
                  {
                    label: "Yarim stavka",
                    value: "Yarim stavka",
                  },
                  {
                    label: "Masofaviy",
                    value: "Masofaviy",
                  },
                  {
                    label: "Freelance",
                    value: "Freelance",
                  },
                  {
                    label: "Amaliyot",
                    value: "Amaliyot",
                  },
                ]}
              />
            </div>

            {/* Könikmalar */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Könikmalar
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                  placeholder="Masalan: React, JavaScript"
                  className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />

                <button
                  type="button"
                  onClick={addSkill}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-600 text-white transition hover:bg-purple-700"
                >
                  <Plus size={21} />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {form.skills.map((skill) => (
                  <span
                    key={skill}
                    className="flex items-center gap-2 rounded-lg bg-purple-50 px-3 py-2 text-sm font-medium text-purple-700"
                  >
                    {skill}

                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="text-purple-500 hover:text-red-500"
                    >
                      <X size={15} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Xatolik */}
          {error && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Muvaffaqiyat */}
          {success && (
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
              <CheckCircle2 size={20} />
              E'lon muvaffaqiyatli joylashtirildi!
            </div>
          )}

          {/* Yuborish tugmasi */}
          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
            <Link
              to="/"
              className="rounded-xl border border-gray-200 px-6 py-3 text-center text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
            >
              Bekor qilish
            </Link>

            <button
              type="submit"
              disabled={loading || success}
              className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Yuborilmoqda...
                </>
              ) : (
                <>
                  <Plus size={19} />
                  E'lon joylashtirish
                </>
              )}
            </button>
          </div>
        </form>

        <p className="mt-5 text-center text-xs text-gray-400">
          E'lon joylashtirish orqali kiritilgan ma'lumotlarning to'g'riligini
          tasdiqlaysiz.
        </p>
      </div>
    </div>
  );
}

/* Input component */
function Input({ label, icon, ...props }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>

      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </span>

        <input
          {...props}
          className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
        />
      </div>
    </div>
  );
}

/* Select component */
function Select({ label, options, ...props }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>

      <select
        {...props}
        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Create;
