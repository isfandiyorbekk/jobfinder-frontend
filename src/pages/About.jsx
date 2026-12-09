import React from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Users,
  Search,
  UserRound,
  Building2,
  Target,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  FilePlus2,
  Handshake,
  TrendingUp,
} from "lucide-react";

function About() {
  const features = [
    {
      id: "about-vacancies",
      icon: <Search size={25} />,
      title: "Vakansiyalarni topiş",
      description:
        "Turli kompaniyalar tomonidan joylaştirilgan iş örinlarini köriş va özingizga mos vakansiyani izlaş.",
    },
    {
      id: "about-workers",
      icon: <Users size={25} />,
      title: "Mutaxassislarni topiş",
      description:
        "Iş beruvçilar üçün öz bilim va tajribasini taklif qilayotgan mutaxassislarni topiş imkoniyati.",
    },
    {
      id: "about-create",
      icon: <FilePlus2 size={25} />,
      title: "Eʼlon joylaştiriş",
      description:
        "Iş beruvçi yoki iş qidiruvçi sifatida öz eʼloningizni platformaga joylaştiriş.",
    },
    {
      id: "about-connect",
      icon: <Handshake size={25} />,
      title: "Yangi imkoniyatlar",
      description:
        "Iş beruvçilar va iş qidiruvçilarni bir platformada uçraştiriş va hamkorlikka yöl oçiş.",
    },
  ];

  const steps = [
    {
      id: "step-1",
      number: "01",
      icon: <UserRound size={25} />,
      title: "Röyxatdan öting",
      description:
        "JobFinder platformasiga kiring va öz profilingizni yarating.",
    },
    {
      id: "step-2",
      number: "02",
      icon: <Search size={25} />,
      title: "Kerakli eʼlonni toping",
      description:
        "Vakansiyalar yoki iş qidiruvçilar bölimidan özingizga kerakli eʼlonni izlang.",
    },
    {
      id: "step-3",
      number: "03",
      icon: <TrendingUp size={25} />,
      title: "Imkoniyatdan foydalaning",
      description:
        "Eʼlon tafsilotlarini köring va körsatilgan aloqa maʼlumotlari orqali boğlaning.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F7FC]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#241B45] via-[#5132B8] to-[#7959F8]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-purple-300/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-300/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
              <Sparkles size={17} />
              JobFinder haqida
            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Yaxşı iş,
              <br />
              yorqin kelajak!
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              JobFinder — iş qidiruvçilar va iş beruvçilarni birlaştiruvçi
              zamonaviy platforma. Bizning maqsadimiz iş topiş va munosib xodim
              izlaş jarayonini osonlaştirişdir.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/vacancies"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#6843E5] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                Vakansiyalarni köriş
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/create-vacancy"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Eʼlon joylaştiriş
                <FilePlus2 size={19} />
              </Link>
            </div>
          </div>

          {/* HERO INFO CARD */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#7959F8]">
                  <BriefcaseBusiness size={32} />
                </div>

                <div>
                  <h2 className="text-2xl font-extrabold text-white">
                    JobFinder
                  </h2>

                  <p className="mt-1 text-sm text-white/60">
                    Imkoniyatlar platformasi
                  </p>
                </div>
              </div>

              <div className="my-8 h-px bg-white/15" />

              <div className="space-y-5">
                <HeroPoint text="Iş qidiruvçilar üçün vakansiyalar" />

                <HeroPoint text="Iş beruvçilar üçün mutaxassislar" />

                <HeroPoint text="Oson va qulay eʼlon joylaştiriş" />

                <HeroPoint text="Turli kasb va sohalardagi imkoniyatlar" />
              </div>

              <div className="mt-8 rounded-2xl bg-white/10 p-5">
                <p className="text-sm leading-7 text-white/80">
                  Har bir inson öz bilim va salohiyatiga mos imkoniyatni topişga
                  haqli.
                </p>
              </div>
            </div>

            <div className="absolute -right-5 -top-5 -z-0 h-24 w-24 rounded-3xl bg-purple-300/20 blur-2xl" />
          </div>
        </div>
      </section>

      {/* ABOUT JOBFINDER */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-purple-600">
            Biz haqimizda
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-[#241B45] sm:text-4xl">
            JobFinder nima?
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-500">
            JobFinder — iş topmoqçi bölgan insonlar va öz jamoasiga yangi xodim
            izlayotgan iş beruvçilar üçün yaratilgan onlayn platforma. Bu yerda
            kompaniyalar vakansiyalarini joylaştirişi, mutaxassislar esa öz
            tajribasi, kasbi va könikmalari haqida eʼlon berişi mumkin.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-500">
            Platformaning asosiy vazifasi ikki tomonni bir joyda birlaştiriş,
            kerakli maʼlumotlarni topişni osonlaştiriş va yangi mehnat
            imkoniyatlarini kaşf etişga yordam berişdir.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-purple-600">
              Imkoniyatlar
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#241B45] sm:text-4xl">
              JobFinder nimalarni taklif qiladi?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              Platformamiz orqali iş qidiriş, xodim topiş va öz
              imkoniyatlaringizni boşqalarga taqdim etiş mumkin.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="group rounded-2xl border border-gray-100 bg-[#FAF9FF] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-purple-200 hover:bg-white hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600 transition group-hover:bg-purple-600 group-hover:text-white">
                  {feature.icon}
                </div>

                <h3 className="mt-6 text-lg font-extrabold text-[#241B45]">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOR WORKERS AND EMPLOYERS */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-12 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-purple-600">
            Kimlar üçün?
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-[#241B45] sm:text-4xl">
            Barçaga mos imkoniyatlar
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* JOB SEEKERS */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#6843E5] to-[#967AFF] p-7 sm:p-9">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10" />

            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-white">
                <UserRound size={32} />
              </div>

              <h3 className="mt-7 text-2xl font-extrabold text-white">
                Iş qidiruvçilar üçün
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/80">
                Öz kasbingiz, bilimingiz va tajribangiz haqida eʼlon
                joylaştiring. Iş beruvçilar sizning imkoniyatlaringiz bilan
                tanişişlari mumkin.
              </p>

              <div className="mt-7 space-y-4">
                <WhitePoint text="Öz kasbingiz haqida eʼlon beriş" />
                <WhitePoint text="Könikma va tajribangizni körsatiş" />
                <WhitePoint text="Yangi iş imkoniyatlarini izlaş" />
              </div>

              <Link
                to="/workers"
                className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#6843E5] transition hover:-translate-y-1"
              >
                Iş qidiruvçilar
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* EMPLOYERS */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#241B45] to-[#49338E] p-7 sm:p-9">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10" />

            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-white">
                <Building2 size={32} />
              </div>

              <h3 className="mt-7 text-2xl font-extrabold text-white">
                Iş beruvçilar üçün
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/80">
                Kompaniyangizga kerakli xodimni izlang. Vakansiyangizni
                joylaştiring va iş qidirayotgan mutaxassislar bilan tanişing.
              </p>

              <div className="mt-7 space-y-4">
                <WhitePoint text="Yangi vakansiyalar joylaştiriş" />
                <WhitePoint text="Kerakli mutaxassislarni izlaş" />
                <WhitePoint text="Nomzodlarning tajribasi bilan tanişiş" />
              </div>

              <Link
                to="/vacancies"
                className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#49338E] transition hover:-translate-y-1"
              >
                Vakansiyalar
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-14 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-purple-600">
              Işlaş tartibi
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#241B45] sm:text-4xl">
              JobFinder qanday işlaydi?
            </h2>

            <p className="mt-4 text-sm text-gray-500 sm:text-base">
              Kerakli imkoniyatni topiş üçün uçta oddiy qadam.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className="relative rounded-2xl border border-gray-100 bg-[#FAF9FF] p-7 text-center transition hover:-translate-y-2 hover:shadow-lg"
              >
                <span className="absolute right-6 top-5 text-3xl font-extrabold text-purple-100">
                  {step.number}
                </span>

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                  {step.icon}
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#241B45]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="rounded-3xl border border-purple-100 bg-gradient-to-br from-white to-purple-50 p-8 sm:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
              <Target size={32} />
            </div>

            <h2 className="mt-6 text-3xl font-extrabold text-[#241B45] sm:text-4xl">
              Bizning maqsadimiz
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-500">
              JobFinderʼning asosiy maqsadi — insonlarga öz salohiyatini namoyon
              qiliş, munosib iş topiş va kompaniyalarga kerakli mutaxassislarni
              izlaşda yordam berişdir.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-500">
              Biz iş qidiriş va xodim tanlaş jarayoni yanada qulay, tuşunarli va
              hammaga oçiq bölişini istaymiz.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#241B45] to-[#7959F8] px-6 py-12 sm:px-12 sm:py-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="absolute -bottom-28 left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-white">
              <BriefcaseBusiness size={32} />
            </div>

            <h2 className="mt-7 text-3xl font-extrabold text-white sm:text-4xl">
              Kelajagingiz sari ilk qadamni bugun boşlang!
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/75 sm:text-base">
              JobFinder bilan yangi iş imkoniyatlarini kaşf eting yoki
              kompaniyangiz üçün kerakli mutaxassisni toping.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                to="/vacancies"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#6843E5] shadow-lg transition hover:-translate-y-1"
              >
                Iş topiş
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/create-vacancy"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Eʼlon joylaştiriş
                <FilePlus2 size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// HERO CARD POINT
function HeroPoint({ text }) {
  return (
    <div className="flex items-center gap-3">
      <CheckCircle2 size={20} className="shrink-0 text-purple-200" />
      <p className="text-sm font-medium text-white/90">{text}</p>
    </div>
  );
}

// WHITE CARD POINT
function WhitePoint({ text }) {
  return (
    <div className="flex items-center gap-3">
      <CheckCircle2 size={19} className="shrink-0 text-white" />
      <p className="text-sm font-medium text-white/90">{text}</p>
    </div>
  );
}

export default About;
