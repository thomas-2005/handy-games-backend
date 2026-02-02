import Link from "next/link";
import { mockGames } from "@/lib/mockData"; // ดึงข้อมูลเกมมา

// Import Shadcn UI Components
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function HomePage() {
  // กรองเอาเฉพาะเกมที่เป็น Featured
  const featuredGames = mockGames.filter((game) => game.isFeatured);

  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* 1. HERO SECTION: ส่วนหัวข้อใหญ่ด้านบน */}
      <section className="bg-slate-900 text-white py-24 text-center">
        <div className="container mx-auto px-4">
          <Badge variant="secondary" className="mb-4 text-md px-4 py-1">
            New Arrival
          </Badge>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Handy Games Store
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            แหล่งรวมเกมคุณภาพราคาประหยัด คีย์แท้ ออฟไลน์ และมือสอง 
            พร้อมบริการหลังการขายที่คุณวางใจได้
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/shop">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8">
                เลือกซื้อสินค้า
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-black text-lg px-8 bg-white/10 border-white/20 hover:bg-white/20 text-white">
                ติดต่อเรา
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FEATURED GAMES: เกมแนะนำ */}
      <section className="container mx-auto py-16 px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">🔥 เกมแนะนำห้ามพลาด</h2>
            <p className="text-slate-500 mt-2">คัดสรรเกมคุณภาพมาเพื่อคุณโดยเฉพาะ</p>
          </div>
          <Link href="/shop">
            <Button variant="ghost" className="hidden md:flex text-blue-600">
              ดูทั้งหมด →
            </Button>
          </Link>
        </div>

        {/* Grid แสดงการ์ดเกม */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredGames.map((game) => (
            <Card key={game.id} className="group hover:shadow-lg transition-all duration-300 border-slate-200 overflow-hidden">
              
              {/* รูปภาพเกม */}
              <div className="relative w-full h-56 overflow-hidden bg-slate-200">
                <img 
                  src={game.image} 
                  alt={game.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* ป้าย HOT มุมขวาบน */}
                <Badge className="absolute top-3 right-3 bg-red-500 hover:bg-red-600">
                  HOT
                </Badge>
              </div>

              {/* ข้อมูลเกม */}
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl font-bold truncate pr-2">
                    {game.title}
                  </CardTitle>
                  <span className="font-bold text-blue-600 text-lg">
                    ฿{game.price}
                  </span>
                </div>
                <CardDescription className="line-clamp-2">
                  {game.description}
                </CardDescription>
              </CardHeader>

              {/* ปุ่มกด */}
              <CardFooter>
                <Link href={`/game/${game.id}`} className="w-full">
                  <Button className="w-full" variant="secondary">
                    ดูรายละเอียด
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* ปุ่มดูทั้งหมด (สำหรับมือถือ) */}
        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="w-full">ดูเกมทั้งหมด</Button>
        </div>
      </section>

    </div>
  );
}