'use client'
import { ThreeDCardDemo } from "@/features/dashboard/ThreeDCardDemo";
import { ThreeDCardProps } from "@/types/index";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [cards, setCards] = useState<ThreeDCardProps[]>([]);
 

  useEffect(() => {
   async function getcars(){
      const response = await fetch("https://68e9a4c6f1eeb3f856e4848a.mockapi.io/producto");
      const json = await response.json();
      setCards(json);
    }
    getcars();   
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card) => (
          <div key={card.id} className="p-2">
            <ThreeDCardDemo
              id={card.id}
              title={card.title}
              description={card.description}
              url={card.url}
            />
          </div>
        ))}
      </div>
    </div>
  );
}