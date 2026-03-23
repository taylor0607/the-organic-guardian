import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Search, Heart, LayoutGrid, Dog, Cat, Rabbit, Bird, HandHeart } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { getPets } from '@/src/services/api';
import { Pet } from '@/src/types';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

export const DiscoveryPage = () => {
  const [pets, setPets] = useState<Pet[]>([]);

  useEffect(() => {
    getPets().then(setPets);
  }, []);
  const categories = [
    { icon: LayoutGrid, label: '全部', active: true },
    { icon: Dog, label: '狗狗' },
    { icon: Cat, label: '貓咪' },
    { icon: Bird, label: '鳥類' },
  ];

  return (
    <div className="pt-24 pb-32 px-6 max-w-7xl mx-auto">
      <section className="mb-12">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8 leading-tight max-w-2xl"
        >
          尋找與你心靈契合的<span className="text-primary italic">毛孩夥伴</span>
        </motion.h2>
        
        <div className="relative max-w-3xl">
          <div className="flex items-center bg-surface-container-lowest p-2 rounded-full shadow-sm group focus-within:ring-2 focus-within:ring-primary/10 transition-all">
            <div className="pl-4 pr-2">
              <Search className="text-outline" size={20} />
            </div>
            <input 
              type="text" 
              placeholder="搜尋名字、品種或特徵..."
              className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-outline-variant py-3 font-medium"
            />
            <Button className="px-8 py-3">搜尋</Button>
          </div>
        </div>
      </section>

      <section className="mb-10 flex gap-4 overflow-x-auto pb-4 no-scrollbar">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-full font-bold shrink-0 transition-all active:scale-95",
              cat.active 
                ? "bg-secondary-container text-on-secondary-container" 
                : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container"
            )}
          >
            <cat.icon size={20} />
            <span>{cat.label}</span>
          </button>
        ))}
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {pets.map((pet) => (
          <Link key={pet.id} to={`/pet/${pet.id}`} className="group">
            <motion.div 
              whileHover={{ y: -5 }}
              className="rounded-[3rem_3rem_1.5rem_1.5rem] overflow-hidden bg-surface-container-lowest transition-all hover:shadow-2xl"
            >
              <div className="relative aspect-[4/5]">
                <img 
                  src={pet.image} 
                  alt={pet.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4">
                  <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-primary transition-all">
                    <Heart size={24} fill={pet.id === '1' ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-extrabold text-on-surface tracking-tight">{pet.name}</h3>
                    <p className="text-on-surface-variant font-medium">{pet.breed} • {pet.age} • {pet.gender}</p>
                  </div>
                  <span className={cn(
                    "px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-widest",
                    pet.status === '待領養' ? "bg-secondary-container text-on-secondary-container" : "bg-surface-container-high text-on-surface-variant"
                  )}>
                    {pet.status}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {pet.traits.map((trait, i) => (
                    <span key={i} className="bg-surface-container-high text-secondary text-xs font-bold px-3 py-1 rounded-sm">
                      {trait}
                    </span>
                  ))}
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed line-clamp-2 italic">
                  {pet.description}
                </p>
              </div>
            </motion.div>
          </Link>
        ))}

        <motion.div 
          whileHover={{ y: -5 }}
          className="lg:col-span-1 bg-primary text-on-primary rounded-[3rem_3rem_1.5rem_1.5rem] p-10 flex flex-col justify-between shadow-xl relative overflow-hidden group"
        >
          <div className="absolute -right-10 -bottom-10 opacity-10 transition-transform group-hover:scale-110">
            <HandHeart size={240} />
          </div>
          <div>
            <h3 className="text-3xl font-extrabold mb-4 leading-tight">為他們開啟<br />新的人生扉頁</h3>
            <p className="text-on-primary/80 font-medium mb-8">
              每一隻待領養的毛孩背後，都有一個等待被溫柔對待的故事。你的分享與關注，能讓愛傳遞得更遠。
            </p>
          </div>
          <Button variant="ghost" className="bg-white text-primary self-start shadow-md hover:shadow-lg">
            瞭解領養流程
          </Button>
        </motion.div>
      </div>
    </div>
  );
};
