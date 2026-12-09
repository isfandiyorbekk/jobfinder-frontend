import React, { useState } from "react";
import {
  UserRound,
  ArrowRight,
  BriefcaseBusiness,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const API_URL = "https://jobfinder-kx44.onrender.com";

function Login() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const cleanFirstName = firstName.trim();
    const cleanLastName = lastName.trim();

    if (!cleanFirstName || !cleanLastName) {
      setError("Iltimos, barça maydonlarni töldiring!");
      return;
    }

    try {
      setLoading(true);

      // 1. Backenddan mavjud foydalanuvçilarni oliş
      const usersResponse = await fetch(`${API_URL}/api/users`);

      if (!usersResponse.ok) {
        throw new Error("Server bilan boğlanişda xatolik!");
      }

      const users = await usersResponse.json();

      if (!Array.isArray(users)) {
        throw new Error("Backenddan nötoğri maʼlumot keldi!");
      }

      // 2. Avval röyxatdan ötganini tekşiriş
      const alreadyRegistered = users.some(
        (user) =>
          user.firstName?.trim().toLowerCase() ===
            cleanFirstName.toLowerCase() &&
          user.lastName?.trim().toLowerCase() === cleanLastName.toLowerCase(),
      );

      if (alreadyRegistered) {
        setError("Siz allaqaçon röyxatdan ötgansiz!");
        return;
      }

      // 3. Backendga yangi foydalanuvçini yuboriş
      const response = await fetch(`${API_URL}/api/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: cleanFirstName,
          lastName: cleanLastName,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Maʼlumot yuborişda xatolik!");
      }

      // 4. Backend javobidan foydalanuvçini oliş
      const newUser = data.user || data;

      if (!newUser._id) {
        throw new Error("Backend foydalanuvçi ID sini qaytarmadi!");
      }

      // 5. Brauzerda saqlaş
      localStorage.setItem("jobfinder_user", JSON.stringify(newUser));

      // 6. Navbar'ga xabar beriş
      window.dispatchEvent(
        new CustomEvent("jobfinder-auth-change", {
          detail: newUser,
        }),
      );

      // 7. Boş sahifaga qaytiş
      alert("Muvaffaqiyatli röyxatdan ötdingiz!");
      navigate("/");

      setFirstName("");
      setLastName("");
    } catch (err) {
      console.error("Röyxatdan ötiş xatosi:", err);
      setError(err.message || "Server bilan boğlanişda xatolik!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6FC] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-[1050px] bg-white rounded-[28px] overflow-hidden shadow-[0_15px_60px_rgba(75,55,150,0.08)] grid md:grid-cols-2">
        {/* ÇAP TARAF */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-[#6D4AFF] via-[#7959F8] to-[#9C7AFF] p-12 text-white relative overflow-hidden">
          <div className="absolute w-72 h-72 rounded-full bg-white/10 -top-24 -right-20" />
          <div className="absolute w-80 h-80 rounded-full bg-white/10 -bottom-32 -left-20" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center">
                <BriefcaseBusiness className="text-[#7959F8]" size={25} />
              </div>

              <span className="text-2xl font-extrabold">JobFinder</span>
            </div>

            <div className="mt-28">
              <span className="text-sm font-semibold text-white/70 uppercase tracking-[3px]">
                Karyerangizni boşlang
              </span>

              <h1 className="text-4xl font-extrabold leading-[1.2] mt-5">
                Orzudagi işni
                <br />
                topişga bir
                <br />
                qadam qoldi!
              </h1>

              <p className="text-white/80 mt-6 leading-7 max-w-sm">
                JobFinder orqali özingizga mos vakansiyalarni toping va
                kelajagingiz sari dadil qadam taşlang.
              </p>
            </div>
          </div>

          <div className="relative z-10 text-sm text-white/60">
            © 2026 JobFinder. Barça huquqlar himoyalangan.
          </div>
        </div>

        {/* ÖNG TARAF */}
        <div className="p-7 sm:p-12 md:p-14 flex flex-col justify-center">
          <div className="md:hidden flex items-center gap-2 mb-10">
            <div className="w-10 h-10 rounded-xl bg-[#7959F8] flex items-center justify-center">
              <BriefcaseBusiness className="text-white" size={23} />
            </div>

            <span className="text-2xl font-extrabold text-[#241B45]">
              JobFinder
            </span>
          </div>

          <div className="w-14 h-14 rounded-2xl bg-[#F0EBFF] flex items-center justify-center mb-7">
            <UserRound size={27} className="text-[#7959F8]" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#241B45]">
            Xuş kelibsiz!
          </h2>

          <p className="text-gray-500 mt-3 leading-6">
            Davom etiş uçun ismingiz va familiyangizni kiriting.
          </p>

          <form onSubmit={handleSubmit} className="mt-9 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#332B50] mb-2">
                Ismingiz
              </label>

              <input
                type="text"
                placeholder="Ismingizni kiriting"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full h-14 px-4 rounded-xl border border-gray-200 outline-none text-[#241B45] placeholder:text-gray-400 focus:border-[#7959F8] focus:ring-4 focus:ring-[#7959F8]/10 transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#332B50] mb-2">
                Familiyangiz
              </label>

              <input
                type="text"
                placeholder="Familiyangizni kiriting"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full h-14 px-4 rounded-xl border border-gray-200 outline-none text-[#241B45] placeholder:text-gray-400 focus:border-[#7959F8] focus:ring-4 focus:ring-[#7959F8]/10 transition"
                required
              />
            </div>

            {/* XATOLIK */}
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            {/* TUGMA */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-14 rounded-xl bg-[#7959F8] hover:bg-[#6745E8] disabled:opacity-60 text-white font-bold flex items-center justify-center gap-3 shadow-lg shadow-[#7959F8]/20 transition-all duration-300"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Yuborilmoqda...
                </>
              ) : (
                <>
                  Davom etiş
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-8">
            JobFinder — Yaxşı iş, yorqin kelajak!
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
