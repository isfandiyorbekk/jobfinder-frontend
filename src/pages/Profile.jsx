import React, { useEffect, useState } from "react";
import {
  UserRound,
  ShieldCheck,
  BriefcaseBusiness,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const API_URL = "https://jobfinder-kx44.onrender.com";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    try {
      const savedUser = JSON.parse(
        localStorage.getItem("jobfinder_user") || "null",
      );

      setUser(savedUser);
    } catch (error) {
      console.error("Profilni olişda xatolik:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const initials = `${user?.firstName?.charAt(0) || ""}${
    user?.lastName?.charAt(0) || ""
  }`;

  // Akkauntni backenddan öçiriş
  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm(
      "Haqiqatan ham akkauntingizni butunlay öçirmoqçimisiz? Bu amalni ortga qaytarib bölmaydi.",
    );

    if (!confirmDelete) return;

    try {
      setDeleting(true);

      const response = await fetch(`${API_URL}/api/users/${user._id}`, {
        method: "DELETE",
      });

      let data = {};

      try {
        data = await response.json();
      } catch {
        // Backend böş javob qaytarsa ham işlaydi
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Akkauntni öçirişda xatolik yuz berdi!",
        );
      }

      // Backend muvaffaqiyatli öçirgandan keyin
      localStorage.removeItem("jobfinder_user");

      window.dispatchEvent(
        new CustomEvent("jobfinder-auth-change", {
          detail: null,
        }),
      );

      alert("Akkauntingiz muvaffaqiyatli öçirildi!");

      navigate("/", { replace: true });
    } catch (error) {
      console.error("Akkauntni öçiriş xatosi:", error);
      alert(error.message || "Server bilan boğlanişda xatolik!");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-purple-200 border-t-[#7959F8] rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center bg-white p-8 rounded-3xl shadow-sm">
          <UserRound size={45} className="mx-auto text-[#7959F8] mb-4" />

          <h2 className="text-xl font-bold text-[#241B45]">Profil topilmadi</h2>

          <p className="text-gray-500 mt-2">Davom etiş uçun tizimga kiring.</p>

          <button
            onClick={() => navigate("/login")}
            className="mt-6 px-6 py-3 rounded-xl bg-[#7959F8] text-white font-bold hover:bg-[#6745E8] transition"
          >
            Kiriş
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F6FC] px-4 py-8 sm:py-12">
      <div className="max-w-5xl mx-auto">
        {/* HEADER */}
        <div className="mb-8">
          <span className="text-sm font-bold text-[#7959F8]">
            JOBFINDER / PROFIL
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#241B45] mt-3">
            Mening profilim
          </h1>

          <p className="text-gray-500 mt-2">
            Şaxsiy maʼlumotlaringiz va akkauntingiz.
          </p>
        </div>

        {/* PROFILE CARD */}
        <div className="bg-white rounded-[28px] overflow-hidden shadow-[0_10px_45px_rgba(75,55,150,0.07)] border border-purple-50">
          {/* COVER */}
          <div className="h-36 sm:h-48 bg-gradient-to-r from-[#6843E5] via-[#7959F8] to-[#A58BFF] relative overflow-hidden">
            <div className="absolute w-64 h-64 rounded-full bg-white/10 -top-32 -right-10" />
            <div className="absolute w-52 h-52 rounded-full bg-white/10 -bottom-36 left-20" />

            <div className="absolute top-6 right-6 text-white/80">
              <BriefcaseBusiness size={30} />
            </div>
          </div>

          {/* USER INFO */}
          <div className="px-5 sm:px-10 pb-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 -mt-14 relative">
              {/* AVATAR */}
              <div className="w-28 h-28 rounded-3xl border-4 border-white bg-gradient-to-br from-[#7959F8] to-[#4723BE] flex items-center justify-center text-white text-3xl font-extrabold shadow-lg">
                {initials.toUpperCase()}
              </div>

              {/* DELETE BUTTON */}
              <button
                onClick={handleDeleteAccount}
                disabled={deleting}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-50 hover:bg-red-100 border border-red-100 text-red-600 font-bold text-sm transition disabled:opacity-50"
              >
                <Trash2 size={18} />
                {deleting ? "Öçirilmoqda..." : "Akkauntni öçiriş"}
              </button>
            </div>

            {/* NAME */}
            <div className="mt-5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#241B45]">
                {user.firstName} {user.lastName}
              </h2>

              <p className="text-gray-500 mt-2 flex items-center gap-2 text-sm">
                <ShieldCheck size={17} className="text-green-500" />
                JobFinder foydalanuvçisi
              </p>
            </div>

            <div className="h-px bg-gray-100 my-8" />

            {/* PERSONAL INFORMATION */}
            <h3 className="text-xl font-bold text-[#241B45] mb-6">
              Şaxsiy maʼlumotlar
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* FIRST NAME */}
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#FAF9FF] border border-purple-50">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-purple-100 flex items-center justify-center text-[#7959F8]">
                  <UserRound size={22} />
                </div>

                <div>
                  <p className="text-xs text-gray-400 font-semibold">Ism</p>

                  <p className="font-bold text-[#241B45] mt-1">
                    {user.firstName}
                  </p>
                </div>
              </div>

              {/* LAST NAME */}
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#FAF9FF] border border-purple-50">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-purple-100 flex items-center justify-center text-[#7959F8]">
                  <UserRound size={22} />
                </div>

                <div>
                  <p className="text-xs text-gray-400 font-semibold">
                    Familiya
                  </p>

                  <p className="font-bold text-[#241B45] mt-1">
                    {user.lastName}
                  </p>
                </div>
              </div>

              {/* USER ID */}
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#FAF9FF] border border-purple-50 sm:col-span-2">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-purple-100 flex items-center justify-center text-[#7959F8]">
                  <ShieldCheck size={22} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-gray-400 font-semibold">
                    Foydalanuvçi ID
                  </p>

                  <p className="font-bold text-[#241B45] mt-1 break-all">
                    {user._id}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM CARD */}
        <div className="mt-6 bg-gradient-to-r from-[#6843E5] to-[#7959F8] rounded-3xl p-6 sm:p-8 text-white flex items-center gap-5">
          <div className="w-14 h-14 shrink-0 rounded-2xl bg-white/15 flex items-center justify-center">
            <BriefcaseBusiness size={27} />
          </div>

          <div>
            <h3 className="font-extrabold text-lg">
              JobFinder bilan yangi imkoniyatlar!
            </h3>

            <p className="text-white/75 text-sm mt-1">
              Sizga mos iş va vakansiyalarni topişda davom eting.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
