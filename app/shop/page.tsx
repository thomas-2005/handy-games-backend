"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation"; // 1. ดึงตัวอ่าน URL มา
import { mockGames } from "@/lib/mockData";

// Components
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Filter } from "lucide-react";

// สร้าง Component หลักแยกออกมาเพื่อให้ใส่ Suspense ได้ (เป็นกฎของ Next.js เวลาใช้ useSearchParams)
function ShopContent() {
  const searchParams = useSearchParams();
  
  // --- STATE ---
  // อ่านค่าจาก URL มาตั้งเป็นค่าเริ่มต้น
  const defaultType = searchParams.get("type"); 
  
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  // ถ้ามีค่าส่งมาจาก Navbar ให้ใส่เป็นค่าเริ่มต้นเลย
  const [selectedTypes, setSelectedTypes] = useState<string[]>(defaultType ? [defaultType] : []); 
  const [maxPrice, setMaxPrice] = useState<number>(2000);

  // --- LOGIC การกรอง ---
  const filteredGames = mockGames.filter((game) => {
    const matchPlatform = selectedPlatforms.length === 0 || selectedPlatforms.includes(game.platform);
    const matchGenre = selectedGenres.length === 0 || selectedGenres.includes(game.genre);
    const matchPrice = game.price <= maxPrice;
    // เพิ่ม Logic กรอง Type
    const matchType = selectedTypes.length === 0 || selectedTypes.includes(game.type);

    return matchPlatform && matchGenre && matchPrice && matchType;
  });

  const toggleFilter = (item: string, list: string[], setList: (val: string[]) => void) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  // --- Sidebar Component ---
  const FilterSidebar = () => (
    <div className="space-y-6">
      
      {/* 1. กรองประเภทสินค้า (เพิ่มใหม่!) */}
      <div>
        <h3 className="font-bold mb-4">ประเภทสินค้า</h3>
        <div className="space-y-3">
          {[
            { id: "Key", label: "🔑 คีย์เกมแท้" },
            { id: "Offline", label: "💿 เกม PC ออฟไลน์" },
            { id: "SecondHand", label: "♻️ เกมมือสอง" }
          ].map((type) => (
            <div key={type.id} className="flex items-center space-x-2">
              <Checkbox 
                id={type.id} 
                checked={selectedTypes.includes(type.id)}
                onCheckedChange={() => toggleFilter(type.id, selectedTypes, setSelectedTypes)}
              />
              <label htmlFor={type.id} className="text-sm font-medium leading-none cursor-pointer">
                {type.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* 2. กรองราคา */}
      <div>
        <h3 className="font-bold mb-4">ช่วงราคา (สูงสุด: ฿{maxPrice})</h3>
        <Slider
          defaultValue={[2000]}
          max={2000}
          step={50}
          value={[maxPrice]}
          onValueChange={(val) => setMaxPrice(val[0])}
          className="my-4"
        />
        <div className="flex justify-between text-sm text-gray-500">
          <span>฿0</span>
          <span>฿2,000+</span>
        </div>
      </div>

      <Separator />

      {/* 3. กรอง Platform */}
      <div>
        <h3 className="font-bold mb-4">แพลตฟอร์ม</h3>
        <div className="space-y-3">
          {["Steam", "Epic Games", "Ubisoft", "Origin"].map((platform) => (
            <div key={platform} className="flex items-center space-x-2">
              <Checkbox 
                id={platform} 
                checked={selectedPlatforms.includes(platform)}
                onCheckedChange={() => toggleFilter(platform, selectedPlatforms, setSelectedPlatforms)}
              />
              <label htmlFor={platform} className="text-sm font-medium leading-none">
                {platform}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* 4. กรองแนวเกม */}
      <div>
        <h3 className="font-bold mb-4">แนวเกม</h3>
        <div className="space-y-3">
          {["Action", "RPG", "Simulation", "Strategy", "Horror", "Shooter"].map((genre) => (
            <div key={genre} className="flex items-center space-x-2">
              <Checkbox 
                id={genre} 
                checked={selectedGenres.includes(genre)}
                onCheckedChange={() => toggleFilter(genre, selectedGenres, setSelectedGenres)}
              />
              <label htmlFor={genre} className="text-sm font-medium leading-none">
                {genre}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Mobile Filter */}
      <div className="md:hidden w-full mb-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full">
              <Filter className="mr-2 h-4 w-4" /> ตัวกรองสินค้า
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
             <div className="mt-4">
               <FilterSidebar />
             </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* PC Sidebar */}
      <aside className="hidden md:block w-64 flex-shrink-0">
          <FilterSidebar />
      </aside>

      {/* Content */}
      <main className="flex-1">
        <div className="mb-4">
           <h1 className="text-3xl font-bold">สินค้าทั้งหมด ({filteredGames.length})</h1>
           {/* แสดงให้รู้ว่ากำลังกรองอะไรอยู่ */}
           {selectedTypes.length > 0 && (
             <p className="text-gray-500 text-sm mt-1">
               กำลังแสดง: <span className="font-bold text-blue-600">{selectedTypes.join(", ")}</span>
             </p>
           )}
        </div>

        {filteredGames.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGames.map((game) => (
              <Card key={game.id} className="group overflow-hidden hover:shadow-lg transition-all">
                <div className="relative h-48 bg-gray-200">
                  <img src={game.image} alt={game.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute top-2 right-2 flex gap-1">
                      <Badge variant="secondary" className="bg-black/70 text-white">
                          {game.platform}
                      </Badge>
                      <Badge className={`${game.type === 'Key' ? 'bg-blue-500' : game.type === 'Offline' ? 'bg-green-500' : 'bg-orange-500'}`}>
                          {game.type}
                      </Badge>
                  </div>
                </div>
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-lg font-bold truncate">{game.title}</CardTitle>
                  <p className="text-sm text-gray-500">{game.genre}</p>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <p className="font-bold text-xl text-blue-600 mt-2">฿{game.price}</p>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Link href={`/game/${game.id}`} className="w-full">
                    <Button className="w-full">ดูรายละเอียด</Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500 bg-gray-50 rounded-lg border border-dashed">
            <h3 className="text-xl font-bold">ไม่พบสินค้า</h3>
            <p>ลองปรับเปลี่ยนตัวกรองดูนะครับ</p>
            <Button 
              variant="link" 
              onClick={() => {
                setSelectedPlatforms([]); 
                setSelectedGenres([]); 
                setSelectedTypes([]); // Reset Type ด้วย
                setMaxPrice(2000);
              }}
              className="mt-2 text-blue-600"
            >
              ล้างตัวกรองทั้งหมด
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}

// Main Page Component
export default function ShopPage() {
  return (
    <div className="container mx-auto py-8 px-4 min-h-screen">
      <Suspense fallback={<div>Loading...</div>}>
        <ShopContent />
      </Suspense>
    </div>
  );
}