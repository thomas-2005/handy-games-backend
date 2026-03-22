import Link from "next/link";
import { mockGames, comingSoonGames, voteGames, type Game } from "@/lib/mockData";
import { Button } from "@/components/ui/button";

// ── ข้อมูล Hero Stats ────────────────────────────────────────────────────────
const stats = [
  { num: "500+", label: "เกมในคลัง" },
  { num: "98%", label: "ลูกค้าพึงพอใจ" },
  { num: "24h", label: "จัดส่งทันที" },
];

// ── สีตาม Genre ──────────────────────────────────────────────────────────────
const genreColor: Record<Game["genre"], string> = {
  Action: "bg-orange-500/15 text-orange-400 border-orange-500/20",
  RPG: "bg-violet-500/15 text-violet-400 border-violet-500/20",
  Simulation: "bg-green-500/15 text-green-400 border-green-500/20",
  Strategy: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  Horror: "bg-red-500/15 text-red-400 border-red-500/20",
  Shooter: "bg-cyan-500/15 text-cyan-400 border-cyan-500/20",
};

// ── ป้ายประเภทสินค้า ──────────────────────────────────────────────────────────
const typeLabel: Record<Game["type"], string> = {
  Key: "🔑 คีย์แท้",
  Offline: "💿 ออฟไลน์",
  SecondHand: "📦 มือสอง",
};

// ── ไอคอน Platform ────────────────────────────────────────────────────────────
const platformIcon: Record<Game["platform"], string> = {
  Steam: "🎮",
  "Epic Games": "⚡",
  Ubisoft: "🔷",
  Origin: "🟠",
  Other: "🎲",
};

// ─────────────────────────────────────────────────────────────────────────────
// Component: Section Header (ใช้ซ้ำใน Featured / New / Best Seller)
// ─────────────────────────────────────────────────────────────────────────────
function SectionHeader({
  label,
  title,
  href,
}: {
  label: string;
  title: string;
  href?: string;
}) {
  return (
    <div className="mb-8 flex items-end justify-between">
      <div>
        <p className="mb-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-violet-500">
          {label}
        </p>
        <h2 className="text-3xl font-light text-slate-800">{title}</h2>
      </div>
      {href && (
        <Link
          href={href}
          className="group hidden items-center gap-1 text-sm font-medium text-violet-500 transition-all hover:text-violet-700 md:flex"
        >
          ดูทั้งหมด
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Component: การ์ดเกมทั่วไป (Featured / New / Best Seller)
// ─────────────────────────────────────────────────────────────────────────────
function GameCard({
  game,
  badge,
}: {
  game: Game;
  badge?: { text: string; color: string };
}) {
  const originalPrice = game.isFeatured ? Math.round(game.price * 1.25) : null;
  const rating = (3.8 + (game.id % 5) * 0.2).toFixed(1);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_12px_40px_rgba(109,40,217,0.12)]">
      {/* รูปภาพ */}
      <div className="relative h-44 overflow-hidden bg-slate-100">
        <img
          src={game.image}
          alt={game.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Badge (Hot / New / #1 ฯลฯ) */}
        {badge && (
          <span className={`absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-white shadow-lg ${badge.color}`}>
            {badge.text}
          </span>
        )}

        {/* Platform มุมซ้ายล่างของรูป */}
        <div className="absolute bottom-2.5 left-3 text-xs text-white/80">
          {platformIcon[game.platform]} {game.platform}
        </div>
      </div>

      {/* รายละเอียด */}
      <div className="flex flex-1 flex-col gap-2.5 p-4">
        {/* ชื่อ + ราคา */}
        <div className="flex items-start justify-between gap-2">
          <span className="line-clamp-1 font-semibold text-slate-800">{game.title}</span>
          <div className="shrink-0 text-right">
            {originalPrice && (
              <div className="text-[0.7rem] text-slate-400 line-through">
                ฿{originalPrice.toLocaleString()}
              </div>
            )}
            <div className="font-semibold text-violet-600">
              ฿{game.price.toLocaleString()}
            </div>
          </div>
        </div>

        {/* คำอธิบาย */}
        <p className="line-clamp-2 text-sm leading-relaxed text-slate-500">
          {game.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          <span className={`rounded-full border px-2 py-0.5 text-[0.68rem] font-medium ${genreColor[game.genre]}`}>
            {game.genre}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[0.68rem] font-medium text-slate-500">
            {typeLabel[game.type]}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5 text-sm">
          <span className="text-amber-400">★</span>
          <span className="font-medium text-slate-700">{rating}</span>
          <span className="text-xs text-slate-400">({20 + game.id * 13} รีวิว)</span>
        </div>
      </div>

      {/* ปุ่ม */}
      <div className="px-4 pb-4">
        <Link href={`/game/${game.id}`} className="block">
          <Button
            variant="ghost"
            className="w-full rounded-xl border border-violet-100 bg-violet-50 text-violet-700 transition-all hover:border-violet-600 hover:bg-violet-600 hover:text-white"
          >
            ดูรายละเอียด
          </Button>
        </Link>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Page หลัก
// ─────────────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const featuredGames = mockGames.filter((g) => g.isFeatured);
  const newGames = mockGames.filter((g) => g.isNew);
  const bestSellers = mockGames
    .filter((g) => g.isBestSeller)
    .sort((a, b) => b.soldCount - a.soldCount);

  return (
    <div className="min-h-screen bg-[#faf9fb]">

      {/* ════════════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-violet-950 px-4 py-10 text-center">
        {/* Grid texture */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(167,139,250,0.07) 1px,transparent 1px),linear-gradient(90deg,rgba(167,139,250,0.07) 1px,transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        {/* Glow */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[600px] -translate-x-1/2 rounded-full bg-violet-600/30 blur-3xl" />

        <div className="relative mx-auto max-w-2xl">
          {/* Badge */}
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-violet-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
            New Arrival
          </span>

          <h1 className="mb-5 text-5xl font-light leading-tight tracking-tight text-white md:text-6xl">
            เกมดี ราคาโอเค
            <br />
            <span className="italic text-violet-400">Handy Games</span>
          </h1>

          <p className="mx-auto mb-9 max-w-md text-base font-light leading-relaxed text-white/50">
            แหล่งรวมเกมคุณภาพราคาประหยัด คีย์แท้ ออฟไลน์ และมือสอง
            <br />
            พร้อมบริการหลังการขายที่คุณวางใจได้
          </p>

          {/* CTA */}
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/shop">
              <Button className="rounded-xl bg-violet-600 px-7 text-white shadow-[0_4px_20px_rgba(139,92,246,0.4)] transition-all hover:-translate-y-px hover:bg-violet-700 hover:shadow-[0_6px_28px_rgba(139,92,246,0.5)]">
                เลือกซื้อสินค้า →
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="ghost"
                className="rounded-xl border border-white/15 text-white/70 transition-all hover:border-white/30 hover:bg-white/5 hover:text-white"
              >
                ติดต่อเรา
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-12 flex justify-center gap-12 border-t border-white/10 pt-10">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-light text-white">{s.num}</div>
                <div className="mt-1 text-[0.72rem] uppercase tracking-widest text-white/40">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          FEATURED — เกมแนะนำห้ามพลาด
      ════════════════════════════════════════════════════════ */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionHeader label="Featured" title="เกมแนะนำห้ามพลาด" href="/shop" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredGames.map((game) => (
            <GameCard key={game.id} game={game} badge={{ text: "Hot", color: "bg-violet-600" }} />
          ))}
        </div>
        <div className="mt-6 md:hidden">
          <Link href="/shop">
            <Button variant="outline" className="w-full rounded-xl border-violet-200 text-violet-600 hover:bg-violet-50">
              ดูเกมทั้งหมด →
            </Button>
          </Link>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          NEW GAMES — เกมใหม่เพิ่งเข้า
      ════════════════════════════════════════════════════════ */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeader label="New Arrival" title="เกมใหม่เพิ่งเข้าร้าน 🆕" href="/shop" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {newGames.map((game) => (
              <GameCard key={game.id} game={game} badge={{ text: "New", color: "bg-emerald-500" }} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          BEST SELLERS — เกมขายดี (แสดงเป็น Rank list)
      ════════════════════════════════════════════════════════ */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionHeader label="Best Sellers" title="เกมขายดีตลอดกาล 🔥" href="/shop" />

        <div className="flex flex-col gap-3">
          {bestSellers.map((game, i) => (
            <Link key={game.id} href={`/game/${game.id}`}>
              <div className="group flex items-center gap-5 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-sm transition-all hover:-translate-x-0.5 hover:border-violet-200 hover:shadow-md">
                {/* Rank number */}
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-lg font-bold ${
                  i === 0 ? "bg-amber-400 text-white" :
                  i === 1 ? "bg-slate-300 text-slate-700" :
                  i === 2 ? "bg-amber-700/60 text-white" :
                  "bg-slate-100 text-slate-400"
                }`}>
                  {i + 1}
                </div>

                {/* รูป */}
                <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                  <img src={game.image} alt={game.title} className="h-full w-full object-cover" />
                </div>

                {/* ข้อมูล */}
                <div className="flex flex-1 items-center justify-between gap-4">
                  <div>
                    <div className="font-semibold text-slate-800">{game.title}</div>
                    <div className="mt-0.5 flex items-center gap-2">
                      <span className={`rounded-full border px-2 py-0.5 text-[0.65rem] font-medium ${genreColor[game.genre]}`}>
                        {game.genre}
                      </span>
                      <span className="text-xs text-slate-400">{platformIcon[game.platform]} {game.platform}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-violet-600">฿{game.price.toLocaleString()}</div>
                    <div className="mt-0.5 text-xs text-slate-400">ขายแล้ว {game.soldCount.toLocaleString()} ชิ้น</div>
                  </div>
                </div>

                {/* Arrow */}
                <span className="text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-violet-400">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          COMING SOON — เกมกำลังมา
      ════════════════════════════════════════════════════════ */}
      <section className="bg-violet-950 py-16">
        <div className="mx-auto max-w-6xl px-5">
          {/* Header สีขาวเพราะพื้นหลังมืด */}
          <div className="mb-8">
            <p className="mb-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-violet-400">
              Coming Soon
            </p>
            <h2 className="text-3xl font-light text-white">เกมที่กำลังจะเข้าร้าน ⏳</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {comingSoonGames.map((game) => (
              <div
                key={game.id}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all hover:border-violet-400/30 hover:bg-white/10"
              >
                {/* รูป + overlay หนา (เพราะ coming soon ยังไม่เปิดขาย) */}
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={game.image}
                    alt={game.title}
                    className="h-full w-full object-cover opacity-50 transition-opacity duration-300 group-hover:opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-violet-950/80 to-violet-950/20" />

                  {/* วันที่เข้าขาย */}
                  <span className="absolute bottom-3 left-3 rounded-full bg-violet-500/80 px-3 py-1 text-xs font-semibold text-white">
                    📅 {game.releaseDate}
                  </span>
                </div>

                {/* ข้อมูล */}
                <div className="p-4">
                  <div className="mb-1.5 font-semibold text-white">{game.title}</div>
                  <p className="mb-3 text-sm leading-relaxed text-white/50">{game.description}</p>
                  <div className="flex items-center gap-2">
                    <span className={`rounded-full border px-2 py-0.5 text-[0.68rem] font-medium ${genreColor[game.genre]}`}>
                      {game.genre}
                    </span>
                    <span className="text-xs text-white/40">
                      {platformIcon[game.platform]} {game.platform}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          COMMUNITY VOTE — โหวตให้เพิ่มเกมที่อยากได้
      ════════════════════════════════════════════════════════ */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-8">
          <p className="mb-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-violet-500">
            Community Vote
          </p>
          <h2 className="text-3xl font-light text-slate-800">โหวตเกมที่อยากให้เพิ่ม 🗳️</h2>
          <p className="mt-2 text-sm text-slate-400">
            เกมไหนโหวตถึง 2,000 เสียง เราจะนำมาเพิ่มในร้านทันที!
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {voteGames.map((game) => {
            const percent = Math.round((game.votes / game.targetVotes) * 100);
            return (
              <div
                key={game.id}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                {/* รูป */}
                <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                  <img src={game.image} alt={game.title} className="h-full w-full object-cover" />
                </div>

                {/* ข้อมูล + Progress */}
                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="font-semibold text-slate-800">{game.title}</span>
                    <span className={`rounded-full border px-2 py-0.5 text-[0.65rem] font-medium ${genreColor[game.genre]}`}>
                      {game.genre}
                    </span>
                  </div>
                  <p className="mb-3 text-sm text-slate-400">{game.description}</p>

                  {/* Progress bar */}
                  <div className="flex items-center gap-3">
                    <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-violet-400 transition-all"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-violet-600">
                      {game.votes.toLocaleString()} / {game.targetVotes.toLocaleString()}
                    </span>
                    <span className="shrink-0 text-xs text-slate-400">{percent}%</span>
                  </div>
                </div>

                {/* ปุ่มโหวต */}
                <Button className="shrink-0 rounded-xl bg-violet-600 px-5 text-white shadow-[0_4px_12px_rgba(139,92,246,0.3)] transition-all hover:bg-violet-700">
                  👍 โหวต
                </Button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
