// src/lib/mockData.ts

export interface Game {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  isFeatured: boolean;
  // เพิ่ม field ใหม่สำหรับกรอง
  platform: "Steam" | "Epic Games" | "Ubisoft" | "Origin" | "Other";
  genre: "Action" | "RPG" | "Simulation" | "Strategy" | "Horror" | "Shooter";
  type: "Key" | "Offline" | "SecondHand"; 
}

export const mockGames: Game[] = [
  {
    id: 1,
    title: "Cyber Adventure 2077",
    price: 1590,
    description: "ผจญภัยในโลกอนาคตสุดล้ำ แสงสีนีออน",
    image: "https://placehold.co/600x400/111/fff?text=Cyber+Game",
    isFeatured: true,
    platform: "Steam",
    genre: "Action",
    type: "Key",
  },
  {
    id: 2,
    title: "Farming Valley",
    price: 450,
    description: "ปลูกผัก เลี้ยงไก่ ชีวิตสโลว์ไลฟ์",
    image: "https://placehold.co/600x400/2ecc71/fff?text=Farming",
    isFeatured: true,
    platform: "Epic Games",
    genre: "Simulation",
    type: "Offline",
  },
  {
    id: 3,
    title: "Space Shooter",
    price: 300,
    description: "ขับยานยิงเอเลี่ยนนอกโลก",
    image: "https://placehold.co/600x400/3498db/fff?text=Space",
    isFeatured: false,
    platform: "Steam",
    genre: "Shooter",
    type: "SecondHand",
  },
  {
    id: 4,
    title: "Horror House",
    price: 590,
    description: "บ้านผีสิงสุดหลอน สยองขวัญสั่นประสาท",
    image: "https://placehold.co/600x400/e74c3c/fff?text=Horror",
    isFeatured: false,
    platform: "Ubisoft",
    genre: "Horror",
    type: "Offline",
  },
  {
    id: 5,
    title: "Kingdom Wars",
    price: 990,
    description: "วางแผนการรบ สร้างอาณาจักร",
    image: "https://placehold.co/600x400/f1c40f/000?text=Kingdom",
    isFeatured: false,
    platform: "Steam",
    genre: "Strategy",
    type: "Key",
  },
];