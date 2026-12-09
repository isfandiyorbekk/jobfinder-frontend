import React from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    title: "Vakansiyalar",
    icon: "💼",
    path: "/vacancies",
    color: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    title: "Işçilar",
    icon: "👨‍💻",
    path: "/workers",
    color: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    title: "Eʼlon beriş",
    icon: "📄",
    path: "/create-vacancy",
    color: "bg-orange-100",
    iconColor: "text-orange-600",
  },
  {
    title: "Iş beruvçilar",
    icon: "🏢",
    path: "/vacancies",
    color: "bg-indigo-100",
    iconColor: "text-indigo-600",
  },
  {
    title: "Qöllanmalar",
    icon: "📚",
    path: "/about",
    color: "bg-pink-100",
    iconColor: "text-pink-600",
  },
  {
    title: "JobFinder haqida",
    icon: "✨",
    path: "/about",
    color: "bg-green-100",
    iconColor: "text-green-600",
  },
];

function Categories() {
  return (
    <section className="w-full px-4 md:px-6 py-7">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 md:gap-5">
          {categories.map((category) => (
            <Link
              to={category.path}
              key={category.title}
              className="group flex flex-col items-center justify-center gap-3 py-5 px-2 rounded-2xl bg-white border border-gray-100 hover:border-purple-200 hover:shadow-lg hover:shadow-purple-100/50 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl ${category.color} flex items-center justify-center text-2xl md:text-3xl group-hover:scale-110 transition-transform duration-300`}
              >
                {category.icon}
              </div>

              <span className="text-[11px] sm:text-xs md:text-sm font-bold text-[#242044] text-center group-hover:text-[#7046E8] transition-colors">
                {category.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
