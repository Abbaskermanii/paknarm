"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Menu,
  X,
  Sparkles,
  PackageCheck,
  ShieldCheck,
  BadgeCheck,
  ShoppingBag,
  Gift,
  CheckCircle2,
  ArrowLeft,
  MessageSquareText,
  ClipboardCheck,
  Boxes,
  Timer,
  Store,
  Home as HomeIcon,
  Building2,
  WalletCards,
} from "lucide-react";

const baleBotLink = "https://ble.ir/PakNarmBot";

const products = [
  {
    title: "پک اقتصادی ۵۰۰ برگی",
    tag: "پرفروش",
    emoji: "🧻",
    color: "from-sky-500 to-cyan-400",
    items: ["۵۰۰ برگ", "لطافت مناسب", "قیمت اقتصادی"],
  },
  {
    title: "پک ۱۲ تایی دستمال توالت",
    tag: "اقتصادی",
    emoji: "🚽",
    color: "from-teal-500 to-emerald-400",
    items: ["۱۲ عددی", "مصرف روزانه", "بسته‌بندی مرتب"],
  },
  {
    title: "پک ۶ تایی دستمال حوله‌ای",
    tag: "کاربردی",
    emoji: "🧼",
    color: "from-blue-500 to-indigo-400",
    items: ["۶ عددی", "جذب مناسب", "کاربردی و تمیز"],
  },
];

const features = [
  {
    icon: <Sparkles size={21} />,
    title: "لطافت مناسب",
    desc: "محصولات پاک نرم برای مصرف روزمره طراحی شده‌اند.",
  },
  {
    icon: <PackageCheck size={21} />,
    title: "پک‌های اقتصادی",
    desc: "انتخاب ساده‌تر برای خرید خانگی، اداری و عمده.",
  },
  {
    icon: <Bot size={21} />,
    title: "ثبت سفارش با ربات بله",
    desc: "بدون تماس تلفنی و بدون فرم پیچیده.",
  },
  {
    icon: <ShieldCheck size={21} />,
    title: "خرید مطمئن‌تر",
    desc: "محصولات واضح معرفی شده‌اند تا تصمیم‌گیری راحت‌تر باشد.",
  },
];

const audiences = [
  {
    icon: <HomeIcon size={20} />,
    title: "مصرف خانگی",
  },
  {
    icon: <Building2 size={20} />,
    title: "ادارات و شرکت‌ها",
  },
  {
    icon: <Store size={20} />,
    title: "مغازه‌ها و فروشگاه‌ها",
  },
  {
    icon: <Boxes size={20} />,
    title: "سفارش عمده",
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  show: {
    opacity: 1,
    y: 0,
  },
};

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-linear-to-b from-sky-50 via-white to-teal-50 text-slate-900">
      {/* Background light shapes */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-sky-200/50 blur-3xl" />
        <div className="absolute -left-24 top-105 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="fixed top-0 z-50 w-full px-3 py-3">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-3xl border border-white/70 bg-white/80 px-4 py-2.5 shadow-lg shadow-sky-100/70 backdrop-blur-xl">
          <a href="#home" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-linear-to-br from-sky-500 to-teal-400 text-lg font-black text-white shadow">
              پ
            </span>
            <div>
              <h1 className="text-base font-black">پاک نرم</h1>
              <p className="text-[11px] font-bold text-slate-500">
                لطافت در هر برگ
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-5 text-[13px] font-black text-slate-600 md:flex">
            <a className="hover:text-sky-600" href="#home">
              خانه
            </a>
            <a className="hover:text-sky-600" href="#products">
              محصولات
            </a>
            <a className="hover:text-sky-600" href="#why">
              مزایا
            </a>
            <a className="hover:text-sky-600" href="#order">
              روش سفارش
            </a>
          </div>

          <a
            href={baleBotLink}
            target="_blank"
            className="hidden items-center gap-2 rounded-2xl bg-slate-950 px-4 py-2.5 text-[13px] font-black text-white shadow transition hover:bg-sky-700 md:inline-flex"
          >
            <Bot size={18} />
            ثبت سفارش
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-100 text-slate-800 md:hidden"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>

        {open && (
          <div className="mx-auto mt-2 flex max-w-6xl flex-col gap-3 rounded-3xl border border-white/70 bg-white/95 p-4 text-sm font-black text-slate-700 shadow-lg md:hidden">
            {[
              ["خانه", "#home"],
              ["محصولات", "#products"],
              ["مزایا", "#why"],
              ["روش سفارش", "#order"],
            ].map(([label, href]) => (
              <a key={href} onClick={() => setOpen(false)} href={href}>
                {label}
              </a>
            ))}

            <a
              onClick={() => setOpen(false)}
              href={baleBotLink}
              target="_blank"
              className="mt-1 rounded-2xl bg-slate-950 px-4 py-3 text-center text-white"
            >
              ثبت سفارش در بله
            </a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section
        id="home"
        className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-4 pb-12 pt-28 lg:grid-cols-[1.05fr_0.95fr]"
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.55 }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-black text-sky-700 shadow">
            <Bot size={16} />
            ثبت سفارش فقط از طریق ربات بله
          </div>

          <h2 className="max-w-2xl text-[2.4rem] font-black leading-tight md:text-[4.1rem]">
            محصولات دستمال کاغذی{" "}
            <span className="bg-linear-to-l from-sky-600 to-teal-500 bg-clip-text text-transparent">
              پاک نرم
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-[15px] font-medium leading-8 text-slate-600">
            پاک نرم سه محصول اصلی دستمال کاغذی را معرفی می‌کند. انتخاب محصول،
            ثبت تعداد و پیگیری سفارش فقط از طریق ربات بله انجام می‌شود.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={baleBotLink}
              target="_blank"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-linear-to-l from-sky-500 to-teal-400 px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-sky-200 transition hover:-translate-y-1"
            >
              <Bot size={19} />
              ثبت سفارش در ربات بله
              <ArrowLeft size={17} />
            </a>

            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-sky-100 bg-white px-6 py-3.5 text-sm font-black text-slate-700 shadow transition hover:-translate-y-1"
            >
              <ShoppingBag size={18} />
              مشاهده محصولات
            </a>
          </div>
        </motion.div>

        {/* Hero Card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.55, delay: 0.15 }}
          className="rounded-[2.2rem] border border-white/80 bg-white/85 p-5 shadow-2xl shadow-sky-100 backdrop-blur"
        >
          <div className="rounded-[1.7rem] bg-linear-to-br from-sky-50 to-teal-50 p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-black text-sky-600">Pak Narm</p>
                <h3 className="text-2xl font-black">سفارش سریع</h3>
              </div>
              <span className="rounded-full bg-teal-100 px-3 py-1.5 text-xs font-black text-teal-700">
                ربات بله
              </span>
            </div>

            <div className="grid gap-3">
              {products.map((product) => (
                <div
                  key={product.title}
                  className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm"
                >
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${product.color} text-2xl`}
                  >
                    {product.emoji}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-black">
                      {product.title}
                    </p>
                  </div>

                  <CheckCircle2 size={18} className="text-teal-500" />
                </div>
              ))}
            </div>

            <a
              href={baleBotLink}
              target="_blank"
              className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-black text-white transition hover:bg-sky-700"
            >
              <Bot size={18} />
              ورود به ربات سفارش
            </a>
          </div>
        </motion.div>
      </section>

      {/* Products */}
      <section id="products" className="mx-auto max-w-6xl px-4 py-14">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mx-auto mb-9 max-w-2xl text-center"
        >
          <p className="text-sm font-black text-sky-600">محصولات پاک نرم</p>
          <h2 className="mt-2 text-3xl font-black md:text-4xl">
            سه محصول اصلی برای سفارش سریع
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            همه محصولات به‌صورت ساده، واضح و قابل سفارش از طریق ربات بله معرفی
            شده‌اند.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {products.map((product, index) => (
            <motion.article
              key={product.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="group overflow-hidden rounded-4xl bg-white p-5 shadow-xl shadow-sky-100 transition hover:-translate-y-1"
            >
              <div
                className={`mb-5 grid h-20 w-20 place-items-center rounded-[1.7rem] bg-linear-to-br ${product.color} text-4xl shadow`}
              >
                {product.emoji}
              </div>

              <span className="rounded-full bg-sky-50 px-3 py-1.5 text-xs font-black text-sky-700">
                {product.tag}
              </span>

              <h3 className="mt-8 text-xl font-black">{product.title}</h3>

              <div className="mt-4 grid gap-2">
                {product.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-2xl bg-slate-50 px-3 py-2 text-xs font-bold text-slate-600"
                  >
                    <CheckCircle2 size={16} className="text-teal-500" />
                    {item}
                  </div>
                ))}
              </div>

              <a
                href={baleBotLink}
                target="_blank"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-black text-white transition group-hover:bg-sky-600"
              >
                <Bot size={18} />
                سفارش از ربات بله
              </a>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Why */}
      <section id="why" className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-[2.2rem] bg-slate-950 p-6 text-white shadow-xl md:p-8"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-black text-sky-200">
              <Gift size={16} />
              سفارش ساده و سریع
            </div>

            <h2 className="text-3xl font-black leading-tight md:text-4xl">
              حذف واسطه ها، به نفع مشتری و تولید کننده{" "}
            </h2>

            <p className="mt-4 text-sm font-medium leading-8 text-slate-300">
              کیفیت بالا با قیمت مناسب
            </p>

            <a
              href={baleBotLink}
              target="_blank"
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-sky-100"
            >
              <Bot size={18} />
              ورود به ربات بله
            </a>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-[1.8rem] bg-white p-5 shadow-lg shadow-sky-100"
              >
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-sky-50 text-sky-600">
                  {feature.icon}
                </div>

                <h3 className="text-lg font-black">{feature.title}</h3>

                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {audiences.map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-3 rounded-3xl bg-white p-4 shadow"
            >
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-50 text-teal-600">
                {item.icon}
              </div>

              <h3 className="text-sm font-black">{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-14 pb-24">
        <div className="overflow-hidden rounded-[2.4rem] bg-linear-to-l from-slate-950 to-sky-950 p-6 text-white shadow-2xl md:p-9">
          <div className="grid items-center gap-7 lg:grid-cols-[1fr_0.75fr]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-black text-sky-200">
                <Bot size={16} />
                Pak Narm Order Bot
              </div>

              <h2 className="text-3xl font-black leading-tight md:text-5xl">
                آماده ثبت سفارش هستید؟
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-300">
                برای ثبت سفارش محصولات پاک نرم، وارد ربات بله شوید و محصول
                موردنظر خود را انتخاب کنید.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  {
                    icon: <Timer size={18} />,
                    text: "سریع و مرحله‌ای",
                  },
                  {
                    icon: <WalletCards size={18} />,
                    text: "مناسب سفارش عمده",
                  },
                  {
                    icon: <BadgeCheck size={18} />,
                    text: "قابل پیگیری",
                  },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-xs font-black"
                  >
                    {item.icon}
                    {item.text}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-5 text-slate-950">
              <div className="mb-4 flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-sky-500 to-teal-400 text-white">
                  <Bot size={25} />
                </div>

                <div>
                  <h3 className="text-xl font-black">ربات سفارش پاک نرم</h3>
                  <p className="text-xs font-bold text-slate-500">
                    مسیر اصلی ثبت سفارش
                  </p>
                </div>
              </div>

              <a
                href={baleBotLink}
                target="_blank"
                className="flex items-center justify-center gap-2 rounded-2xl bg-linear-to-l from-sky-500 to-teal-400 px-5 py-3.5 text-sm font-black text-white shadow-lg transition hover:-translate-y-1"
              >
                <Bot size={19} />
                ربات بله
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-sky-100 bg-white/70 px-4 py-7 text-center">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-slate-500 md:flex-row">
          <p className="font-bold">
            © {new Date().getFullYear()} پاک نرم - معرفی محصولات دستمال کاغذی
          </p>

          <a
            href={baleBotLink}
            target="_blank"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-xs font-black text-white transition hover:bg-sky-700"
          >
            <Bot size={16} />
            ثبت سفارش در بله
          </a>
        </div>
      </footer>
    </main>
  );
}
