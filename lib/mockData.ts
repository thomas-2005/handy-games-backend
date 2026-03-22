// src/lib/mockData.ts

export interface Game {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  // ── flags สำหรับแต่ละ section ──────────────────────────────
  isFeatured: boolean;    // เกมแนะนำ (Featured)
  isNew: boolean;         // เกมใหม่เพิ่งเข้า
  isBestSeller: boolean;  // เกมขายดี
  // ── ข้อมูลกรอง ──────────────────────────────────────────────
  platform: "Steam" | "Epic Games" | "Ubisoft" | "Origin" | "Other";
  genre: "Action" | "RPG" | "Simulation" | "Strategy" | "Horror" | "Shooter";
  type: "Key" | "Offline" | "SecondHand";
  soldCount: number;      // ยอดขายสะสม (ใช้เรียงขายดี)
}

// ── เกมที่ Community โหวตให้เพิ่มในร้าน ─────────────────────
export interface VoteGame {
  id: number;
  title: string;
  description: string;
  image: string;
  genre: Game["genre"];
  votes: number;          // จำนวนโหวตสะสม
  targetVotes: number;    // เป้าโหวตที่จะนำเกมเข้าขาย
}

// ── เกมที่กำลังจะเข้าร้าน (Coming Soon) ─────────────────────
export interface ComingSoonGame {
  id: number;
  title: string;
  description: string;
  image: string;
  genre: Game["genre"];
  platform: Game["platform"];
  releaseDate: string;    // วันที่คาดว่าจะเข้าขาย
}

// ─────────────────────────────────────────────────────────────
// ข้อมูลหลัก
// ─────────────────────────────────────────────────────────────

export const mockGames: Game[] = [
  {
    id: 1,
    title: "Cyber Adventure 2077",
    price: 1590,
    description: "ผจญภัยในโลกอนาคตสุดล้ำ แสงสีนีออน เมืองไซเบอร์พังค์",
    image: "https://placehold.co/600x400/111827/a78bfa?text=Cyber+Adventure",
    isFeatured: true,
    isNew: false,
    isBestSeller: true,
    platform: "Steam",
    genre: "Action",
    type: "Key",
    soldCount: 842,
  },
  {
    id: 2,
    title: "Farming Valley",
    price: 450,
    description: "ปลูกผัก เลี้ยงไก่ ชีวิตสโลว์ไลฟ์สบายใจ",
    image: "https://placehold.co/600x400/14532d/86efac?text=Farming+Valley",
    isFeatured: true,
    isNew: false,
    isBestSeller: true,
    platform: "Epic Games",
    genre: "Simulation",
    type: "Offline",
    soldCount: 1203,
  },
  {
    id: 3,
    title: "Neon Drift",
    price: 790,
    description: "แข่งรถนีออนความเร็วสูงในเมืองอนาคต",
    image: "https://placehold.co/600x400/1e1b4b/818cf8?text=Neon+Drift",
    isFeatured: false,
    isNew: true,
    isBestSeller: false,
    platform: "Steam",
    genre: "Action",
    type: "Key",
    soldCount: 56,
  },
  {
    id: 4,
    title: "Shadow Realm RPG",
    price: 1290,
    description: "RPG โลกแฟนตาซีมืด เลือกชะตากรรมของโลก",
    image: "https://placehold.co/600x400/1c1917/d6d3d1?text=Shadow+Realm",
    isFeatured: false,
    isNew: true,
    isBestSeller: false,
    platform: "Steam",
    genre: "RPG",
    type: "Key",
    soldCount: 34,
  },
  {
    id: 5,
    title: "Horror House",
    price: 590,
    description: "บ้านผีสิงสุดหลอน สยองขวัญสั่นประสาท",
    image: "https://placehold.co/600x400/450a0a/fca5a5?text=Horror+House",
    isFeatured: false,
    isNew: true,
    isBestSeller: false,
    platform: "Ubisoft",
    genre: "Horror",
    type: "Offline",
    soldCount: 12,
  },
  {
    id: 6,
    title: "Kingdom Wars",
    price: 990,
    description: "วางแผนการรบ สร้างอาณาจักร พิชิตดินแดน",
    image: "https://placehold.co/600x400/422006/fde68a?text=Kingdom+Wars",
    isFeatured: false,
    isNew: false,
    isBestSeller: true,
    platform: "Steam",
    genre: "Strategy",
    type: "Key",
    soldCount: 677,
  },
];

// ── เกมกำลังมา ───────────────────────────────────────────────
export const comingSoonGames: ComingSoonGame[] = [
  {
    id: 101,
    title: "Starfall Chronicles",
    description: "Space RPG กาแล็กซีแบบ Open World ครั้งแรกในไทย",
    image: "https://placehold.co/600x400/0c4a6e/7dd3fc?text=Starfall",
    genre: "RPG",
    platform: "Steam",
    releaseDate: "เม.ย. 2025",
  },
  {
    id: 102,
    title: "Mech Uprising",
    description: "บังคับหุ่นยนต์ยักษ์สู้ในสงครามโลกอนาคต",
    image: "https://placehold.co/600x400/1e3a5f/93c5fd?text=Mech+Rising",
    genre: "Action",
    platform: "Epic Games",
    releaseDate: "พ.ค. 2025",
  },
  {
    id: 103,
    title: "Whispering Woods",
    description: "เกม Horror สำรวจป่าสุดลึกลับ ระทึกใจทุกก้าว",
    image: "https://placehold.co/600x400/14532d/4ade80?text=Whispering+Woods",
    genre: "Horror",
    platform: "Steam",
    releaseDate: "มิ.ย. 2025",
  },
];

// ── เกมที่ Community กำลังโหวต ───────────────────────────────
export const voteGames: VoteGame[] = [
  {
    id: 201,
    title: "Elden Frontier",
    description: "Action RPG โลกเปิดสุดยิ่งใหญ่ ขอแค่มีคนโหวตพอ!",
    image: "https://placehold.co/600x400/1c1917/e7e5e4?text=Elden+Frontier",
    genre: "RPG",
    votes: 1847,
    targetVotes: 2000,
  },
  {
    id: 202,
    title: "Pixel Dungeon Legends",
    description: "Roguelike pixel art สุดคลาสสิก ชุมชนร้องขอมานาน",
    image: "https://placehold.co/600x400/312e81/a5b4fc?text=Pixel+Dungeon",
    genre: "Action",
    votes: 934,
    targetVotes: 2000,
  },
  {
    id: 203,
    title: "Harvest Moon Reborn",
    description: "เกมทำฟาร์มในตำนาน รีเมคใหม่กราฟิก HD",
    image: "https://placehold.co/600x400/166534/86efac?text=Harvest+Moon",
    genre: "Simulation",
    votes: 712,
    targetVotes: 2000,
  },
];
