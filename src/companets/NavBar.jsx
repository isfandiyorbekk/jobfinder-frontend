import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  ChevronDown,
  Trash2,
  X,
  AlertTriangle,
  Loader2,
} from "lucide-react";

const API_URL = "https://jobfinder-kx44.onrender.com";

function Navbar() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  const [deleteModal, setDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // JSON maʼlumotni xavfsiz oʻqish
  const parseJSON = (value) => {
    try {
      return JSON.parse(value);
    } catch {
      return null;
    }
  };

  // Foydalanuvchini tekshirish
  useEffect(() => {
    let mounted = true;

    const checkUser = async () => {
      try {
        const savedUser = localStorage.getItem("jobfinder_user");

        if (!savedUser) {
          if (mounted) setUser(null);
          return;
        }

        const parsedUser = parseJSON(savedUser);

        // LocalStorage ichidagi maʼlumot notoʻgʻri boʻlsa
        if (!parsedUser || !parsedUser._id) {
          localStorage.removeItem("jobfinder_user");

          if (mounted) setUser(null);
          return;
        }

        // Avval saqlangan foydalanuvchini koʻrsatamiz
        if (mounted) setUser(parsedUser);

        // Backenddan foydalanuvchini tekshiramiz
        const response = await fetch(`${API_URL}/api/users`);

        const text = await response.text();

        if (!response.ok) {
          throw new Error(`Server xatosi: ${response.status}`);
        }

        const data = parseJSON(text);

        if (!data) {
          throw new Error("Backend JSON formatida javob qaytarmadi.");
        }

        const users = Array.isArray(data)
          ? data
          : Array.isArray(data.users)
            ? data.users
            : null;

        if (!users) {
          throw new Error("Backenddan foydalanuvçilar roʻyxati olinmadi.");
        }

        const currentUser = users.find((item) => item._id === parsedUser._id);

        if (currentUser) {
          if (mounted) setUser(currentUser);

          localStorage.setItem("jobfinder_user", JSON.stringify(currentUser));
        } else {
          localStorage.removeItem("jobfinder_user");

          if (mounted) setUser(null);
        }
      } catch (error) {
        console.error("checkUser xatosi:", error);

        // Backend vaqtincha işlamasa, saqlangan profilni koʻrsatamiz
        const savedUser = localStorage.getItem("jobfinder_user");
        const parsedUser = savedUser ? parseJSON(savedUser) : null;

        if (mounted) {
          setUser(parsedUser && parsedUser._id ? parsedUser : null);
        }
      } finally {
        if (mounted) setChecking(false);
      }
    };

    checkUser();

    const updateUser = () => {
      setChecking(true);
      checkUser();
    };

    window.addEventListener("jobfinder-auth-change", updateUser);

    return () => {
      mounted = false;
      window.removeEventListener("jobfinder-auth-change", updateUser);
    };
  }, []);

  // NAVIGATION LINKS
  // Har bir link üçün takrorlanmaydigan ID
  const navLinks = [
    {
      id: "navbar-home",
      name: "Boş sahifa",
      path: "/",
    },
    {
      id: "navbar-vacancies",
      name: "Vakansiyalar",
      path: "/vacancies",
    },
    {
      id: "navbar-workers",
      name: "Işçilar",
      path: "/workers",
    },
    {
      id: "navbar-create",
      name: "Eʼlon beriş",
      path: "/create-vacancy",
    },
  ];

  // PROFILE INITIALS
  const initials = user
    ? `${user.firstName?.charAt(0) || ""}${user.lastName?.charAt(0) || ""}`
    : "";

  // PROFILE LINKS
  const profileLinks = [
    {
      id: "profile-account",
      name: "Mening profilim",
      path: "/profile",
    },
    {
      id: "profile-my-vacancies",
      name: "Mening eʼlonlarim",
      path: "/my-vacancies",
    },
  ];

  // MENULARNI YOPIŞ
  const closeMenus = () => {
    setMenuOpen(false);
    setProfileOpen(false);
  };

  // AKKAUNTNI ÖÇIRIŞ
  const handleDeleteAccount = async () => {
    if (!user?._id) return;

    try {
      setDeleting(true);
      setDeleteError("");

      const response = await fetch(`${API_URL}/api/users/${user._id}`, {
        method: "DELETE",
      });

      const text = await response.text();
      const data = parseJSON(text);

      if (!response.ok) {
        throw new Error(data?.message || text || "Akkauntni öçirib boʻlmadi!");
      }

      localStorage.removeItem("jobfinder_user");

      setUser(null);
      setDeleteModal(false);
      setProfileOpen(false);
      setMenuOpen(false);

      window.dispatchEvent(
        new CustomEvent("jobfinder-auth-change", {
          detail: null,
        }),
      );

      navigate("/", { replace: true });
    } catch (error) {
      console.error("Akkauntni öçiriş xatosi:", error);
      setDeleteError(error.message);
    } finally {
      setDeleting(false);
    }
  };

  // PROFILE BUTTON
  const ProfileButton = ({ mobile = false }) => (
    <div className="relative">
      <button
        type="button"
        onClick={() => mobile && setProfileOpen((prev) => !prev)}
        onMouseEnter={() => !mobile && setProfileOpen(true)}
        aria-expanded={profileOpen}
        aria-label="Profil menyusi"
        className="flex items-center gap-1.5"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#7959F8] to-[#4723BE] text-xs font-bold text-white shadow-md shadow-purple-200 transition hover:scale-105 sm:h-11 sm:w-11 sm:text-base">
          {initials ? initials.toUpperCase() : <UserRound size={20} />}
        </span>

        {mobile && (
          <ChevronDown
            size={15}
            className={`text-[#4723BE] transition-transform ${
              profileOpen ? "rotate-180" : ""
            }`}
          />
        )}
      </button>

      {profileOpen && (
        <div
          onMouseLeave={() => !mobile && setProfileOpen(false)}
          className="absolute right-0 top-12 z-50 w-56 rounded-xl border border-purple-100 bg-white p-2 shadow-xl"
        >
          {profileLinks.map((link) => (
            <Link
              key={link.id}
              to={link.path}
              onClick={closeMenus}
              className="block rounded-lg px-4 py-3 text-sm font-semibold text-[#242044] transition hover:bg-purple-50 hover:text-[#6038DD]"
            >
              {link.name}
            </Link>
          ))}

          <div className="my-2 h-px bg-gray-100" />

          <button
            type="button"
            onClick={() => {
              setProfileOpen(false);
              setDeleteError("");
              setDeleteModal(true);
            }}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
          >
            <Trash2 size={17} />
            Akkauntni öçiriş
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      <header className="relative z-40 w-full border-b border-purple-100 bg-[#FAF9FF]">
        <nav className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between px-3 sm:h-[72px] sm:px-5 md:px-8">
          {/* LOGO */}
          <Link to="/" className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <svg
              viewBox="0 0 40 40"
              className="h-7 w-7 text-[#5734D5] sm:h-9 sm:w-9"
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

            <span className="text-[18px] font-extrabold tracking-tight text-[#17133D] sm:text-[22px]">
              JobFinder
            </span>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                to={link.path}
                className="text-[14px] font-semibold text-[#242044] transition-colors hover:text-[#6038DD]"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* DESKTOP PROFILE / LOGIN */}
          <div className="hidden items-center gap-5 sm:flex">
            {!checking &&
              (user ? (
                <div
                  onMouseEnter={() => setProfileOpen(true)}
                  onMouseLeave={() => setProfileOpen(false)}
                >
                  <ProfileButton />
                </div>
              ) : (
                <Link
                  to="/login"
                  className="rounded-full bg-gradient-to-r from-[#6843E5] to-[#4723BE] px-5 py-2.5 text-[12px] font-bold text-white shadow-md shadow-purple-200 transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Kiriş / Röyxatdan ötiş
                </Link>
              ))}
          </div>

          {/* MOBILE PROFILE + MENU BUTTON */}
          <div className="flex items-center gap-2 sm:hidden">
            {!checking && user && <ProfileButton mobile />}

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="p-1.5 text-[#211B45]"
              aria-label={menuOpen ? "Menyuni yopiş" : "Menyuni oçiş"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X size={22} />
              ) : (
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth="2"
                    strokeLinecap="round"
                    d="M4 7h16M4 12h16M4 17h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="border-b border-purple-100 bg-white px-4 py-4 shadow-lg sm:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  to={link.path}
                  onClick={closeMenus}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-[#242044] transition hover:bg-purple-50 hover:text-[#6038DD]"
                >
                  {link.name}
                </Link>
              ))}

              {!checking && !user && (
                <Link
                  to="/login"
                  onClick={closeMenus}
                  className="mt-2 rounded-full bg-gradient-to-r from-[#6843E5] to-[#4723BE] px-5 py-2.5 text-center text-xs font-bold text-white shadow-md shadow-purple-200"
                >
                  Kiriş / Röyxatdan ötiş
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* DELETE ACCOUNT MODAL */}
      {deleteModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget && !deleting) {
              setDeleteModal(false);
            }
          }}
        >
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => setDeleteModal(false)}
              disabled={deleting}
              className="absolute right-5 top-5 rounded-full p-2 text-gray-400 transition hover:bg-gray-100 disabled:opacity-50"
              aria-label="Modalni yopiş"
            >
              <X size={20} />
            </button>

            {/* ICON */}
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-500">
              <AlertTriangle size={24} />
            </div>

            {/* TITLE */}
            <h3 className="mb-2 text-lg font-bold text-[#17133D]">
              Akkauntni öçirmoqçimisiz?
            </h3>

            {/* DESCRIPTION */}
            <p className="mb-6 text-sm text-gray-600">
              Akkauntingiz va unga tegişli maʼlumotlar öçiriladi. Bu amalni
              ortga qaytarib boʻlmaydi.
            </p>

            {/* ERROR */}
            {deleteError && (
              <div className="mb-4 rounded-xl bg-red-50 p-3 text-xs text-red-500">
                {deleteError}
              </div>
            )}

            {/* BUTTONS */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setDeleteModal(false)}
                disabled={deleting}
                className="flex-1 rounded-xl border border-gray-200 py-3 font-bold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
              >
                Bekor qiliş
              </button>

              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={deleting}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500 py-3 font-bold text-white transition hover:bg-red-600 disabled:opacity-50"
              >
                {deleting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Öçirilmoqda...
                  </>
                ) : (
                  <>Ha, öçiriş</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
