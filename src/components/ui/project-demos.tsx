"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import {
  Search,
  Star,
  ShoppingBag,
  Check,
  TrendingUp,
  Link2,
} from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";

const formatPrice = (rub: number, isRu: boolean) => {
  if (isRu) return `${rub.toLocaleString("ru-RU")} ₽`;
  const usd = Math.round(rub / 90);
  return `$${usd.toLocaleString("en-US")}`;
};

/* 1. Мини-песочница для Wildberries Clone SPA */
const DEMO_PRODUCTS = [
  {
    id: 1,
    titleRu: "Механическая клавиатура Keychron",
    titleEn: "Keychron Mechanical Keyboard",
    price: 8900,
    oldPrice: 11500,
    rating: 4.9,
  },
  {
    id: 2,
    titleRu: "Беспроводная мышь Logitech MX",
    titleEn: "Logitech MX Wireless Mouse",
    price: 7400,
    oldPrice: 9200,
    rating: 4.8,
  },
  {
    id: 3,
    titleRu: "USB-C Хаб 7-в-1 алюминий",
    titleEn: "Aluminum USB-C Hub 7-in-1",
    price: 2400,
    oldPrice: 3100,
    rating: 4.3,
  },
  {
    id: 4,
    titleRu: 'Монитор 27" 4K IPS 144Hz',
    titleEn: '27" 4K IPS 144Hz Monitor',
    price: 32500,
    oldPrice: 38900,
    rating: 4.9,
  },
];

export function MarketplaceDemo() {
  const { locale } = useLanguage();
  const isRu = locale === "ru";
  const [query, setQuery] = useState("");
  const [onlyHighRating, setOnlyHighRating] = useState(false);
  const [cartIds, setCartIds] = useState<number[]>([1]);

  const filtered = useMemo(() => {
    return DEMO_PRODUCTS.filter((item) => {
      const title = isRu ? item.titleRu : item.titleEn;
      const matchesQuery = title.toLowerCase().includes(query.toLowerCase());
      const matchesRating = !onlyHighRating || item.rating >= 4.5;
      return matchesQuery && matchesRating;
    });
  }, [query, onlyHighRating, isRu]);

  const toggleCart = (id: number) => {
    setCartIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const { total, savings } = useMemo(() => {
    return DEMO_PRODUCTS.filter((p) => cartIds.includes(p.id)).reduce(
      (acc, item) => ({
        total: acc.total + item.price,
        savings: acc.savings + (item.oldPrice - item.price),
      }),
      { total: 0, savings: 0 },
    );
  }, [cartIds]);

  const urlPreview = useMemo(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (onlyHighRating) params.set("rating", "4.5+");
    const str = params.toString();
    return `/catalog${str ? `?${str}` : ""}`;
  }, [query, onlyHighRating]);

  return (
    <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-xs sm:p-4">
      {/* Панель поиска и URLSearchParams */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="relative min-w-[160px] flex-1">
          <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-[var(--muted-foreground)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isRu ? "Поиск по каталогу..." : "Search catalog..."}
            className="h-7 w-full rounded-md border border-[var(--border)] bg-[var(--muted)]/40 pl-8 pr-2.5 text-xs outline-none focus:border-[var(--accent)]"
          />
        </div>

        <button
          type="button"
          onClick={() => setOnlyHighRating((p) => !p)}
          className={`inline-flex h-7 items-center gap-1 rounded-md border px-2.5 font-medium transition-colors ${
            onlyHighRating
              ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
              : "border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          }`}
        >
          <Star className="h-3 w-3 fill-current" />
          <span>4.5+</span>
        </button>
      </div>

      {/* Индикатор синхронизации с URL */}
      <div className="flex min-w-0 items-center gap-1.5 rounded bg-[var(--muted)]/50 px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)]">
        <Link2 className="h-3 w-3 shrink-0 text-[var(--accent)]" />
        <span className="truncate">URLSearchParams: {urlPreview}</span>
      </div>

      {/* Список мини-карточек */}
      <div className="grid min-w-0 gap-2 sm:grid-cols-2">
        {filtered.map((item) => {
          const inCart = cartIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="flex min-w-0 items-center justify-between gap-2 overflow-hidden rounded-md border border-[var(--border)] p-2.5"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">
                  {isRu ? item.titleRu : item.titleEn}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]">
                  <span className="font-semibold">
                    {formatPrice(item.price, isRu)}
                  </span>
                  <span className="text-[var(--muted-foreground)] line-through">
                    {formatPrice(item.oldPrice, isRu)}
                  </span>
                  <span className="inline-flex items-center gap-0.5 font-medium text-amber-700 dark:text-amber-400">
                    <Star className="h-2.5 w-2.5 fill-current" />
                    {item.rating}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleCart(item.id)}
                aria-label={inCart ? "Remove from cart" : "Add to cart"}
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  inCart
                    ? "border-emerald-600/40 bg-emerald-500/15 text-emerald-700 dark:border-emerald-500/40 dark:text-emerald-400"
                    : "border-[var(--border)] hover:bg-[var(--muted)]"
                }`}
              >
                {inCart ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <ShoppingBag className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Итог корзины */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5 text-[11px]">
        <span className="text-[var(--muted-foreground)]">
          {isRu
            ? `В корзине: ${cartIds.length} шт.`
            : `In cart: ${cartIds.length} items`}
        </span>
        <div className="flex items-center gap-3">
          {savings > 0 && (
            <span
              className="
              font-medium
              text-emerald-700
              dark:text-emerald-400"
            >
              {isRu
                ? `Выгода: −${formatPrice(savings, true)}`
                : `Saved: −${formatPrice(savings, false)}`}
            </span>
          )}
          <span className="font-mono font-semibold">
            {formatPrice(total, isRu)}
          </span>
        </div>
      </div>
    </div>
  );
}

/* 2. Мини-песочница для FinPulse Admin Dashboard */
const FINPULSE_DATA = {
  "7d": {
    balance: 1420500,
    income: 380000,
    profit: 142000,
    growth: "+12.4%",
    bars: new Array(35, 52, 44, 68, 59, 82, 95),
  },
  "30d": {
    balance: 4890200,
    income: 1640000,
    profit: 610000,
    growth: "+18.7%",
    bars: new Array(45, 60, 50, 75, 65, 88, 72, 92, 80, 98),
  },
  "1y": {
    balance: 18350000,
    income: 19400000,
    profit: 7250000,
    growth: "+34.2%",
    bars: new Array(30, 42, 48, 55, 62, 58, 70, 78, 84, 90, 94, 100),
  },
};

export function FinPulseDemo() {
  const { locale } = useLanguage();
  const isRu = locale === "ru";
  const [period, setPeriod] = useState<"7d" | "30d" | "1y">("30d");
  const current = FINPULSE_DATA[period];

  const periods: { key: "7d" | "30d" | "1y"; label: string }[] = [
    { key: "7d", label: isRu ? "7 дней" : "7 days" },
    { key: "30d", label: isRu ? "30 дней" : "30 days" },
    { key: "1y", label: isRu ? "1 год" : "1 year" },
  ];

  return (
    <div className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-xs sm:p-4">
      {/* Переключатель периодов */}
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-medium text-[var(--muted-foreground)]">
          {isRu ? "Срез аналитики (Cash Flow)" : "Analytics Period (Cash Flow)"}
        </span>
        <div className="flex w-full rounded-md border border-[var(--border)] bg-[var(--muted)]/40 p-0.5 sm:inline-flex sm:w-auto">
          {periods.map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => setPeriod(p.key)}
              className={`flex-1 rounded px-2.5 py-1.5 text-center text-[11px] font-medium transition-colors sm:flex-initial sm:py-1 ${
                period === p.key
                  ? "bg-[var(--background)] text-[var(--foreground)] shadow-xs"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Карточки */}
      <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
        <div className="flex min-w-0 items-center justify-between gap-2 rounded-md border border-[var(--border)] p-2.5 sm:block sm:p-3">
          <p className="shrink-0 text-[11px] text-[var(--muted-foreground)]">
            {isRu ? "Баланс" : "Balance"}
          </p>
          <p className="whitespace-nowrap font-mono text-[10px] font-semibold min-[375px]:text-[11px] sm:mt-1.5 sm:text-xs">
            {formatPrice(current.balance, isRu)}
          </p>
        </div>

        <div className="flex min-w-0 items-center justify-between gap-2 rounded-md border border-[var(--border)] p-2.5 sm:block sm:p-3">
          <p className="shrink-0 text-[11px] text-[var(--muted-foreground)]">
            {isRu ? "Поступления" : "Income"}
          </p>
          <p className="whitespace-nowrap font-mono text-[10px] font-semibold font-medium text-emerald-700 dark:text-emerald-400 min-[375px]:text-[11px] sm:mt-1.5 sm:text-xs">
            +{formatPrice(current.income, isRu)}
          </p>
        </div>

        <div className="flex min-w-0 items-center justify-between gap-1.5 rounded-md border border-[var(--border)] p-2.5 sm:block sm:p-3">
          <p className="shrink-0 text-[11px] text-[var(--muted-foreground)]">
            {isRu ? "Прибыль" : "Net Profit"}
          </p>
          <div className="flex items-center gap-1 sm:mt-1.5 sm:justify-between">
            <span className="whitespace-nowrap font-mono text-[10px] font-semibold min-[375px]:text-[11px] sm:text-xs">
              +{formatPrice(current.profit, isRu)}
            </span>
            <span className="inline-flex shrink-0 items-center whitespace-nowrap text-[9px] font-medium text-emerald-700 dark:text-emerald-400 min-[375px]:text-[10px]">
              <TrendingUp className="mr-0.5 h-2.5 w-2.5" />
              {current.growth}
            </span>
          </div>
        </div>
      </div>

      {/* Анимированный мини-график */}
      <div className="flex h-24 items-end gap-1 rounded-md border border-[var(--border)] bg-[var(--muted)]/20 px-2.5 pt-4 pb-0 sm:gap-1.5 sm:px-3">
        {current.bars.map((height, idx) => (
          <motion.div
            key={idx}
            initial={false}
            animate={{ height: `${height}%` }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="w-full rounded-t bg-[var(--accent)]/80 transition-colors hover:bg-[var(--accent)]"
          />
        ))}
      </div>
    </div>
  );
}
