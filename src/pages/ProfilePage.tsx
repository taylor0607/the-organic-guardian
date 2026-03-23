import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Bell, ShieldCheck, HelpCircle, LogOut, ChevronRight, Heart } from 'lucide-react';
import { getApplications, getPets } from '@/src/services/api';
import { Application, Pet } from '@/src/types';
import { cn } from '@/src/lib/utils';

export const ProfilePage = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [favoritePets, setFavoritePets] = useState<Pet[]>([]);

  useEffect(() => {
    getApplications().then(setApplications);
    getPets().then(data => setFavoritePets(data.slice(0, 2)));
  }, []);

  return (
    <div className="pt-20 pb-32 px-6 max-w-2xl mx-auto space-y-10">
      <section className="flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <div className="w-32 h-32 rounded-xl overflow-hidden shadow-2xl rotate-3 transform transition-transform hover:rotate-0 duration-500">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDM6mRFB-qUc7L-68Kfx0Qi-dUF9nc9c0htSfGRsW_xcU8wzIypesmfh-NVl_5pZQbQkUNzQEcslXMG30sfJV8eu1r2UpVAV9CDe78_x_bDoCQcZL7R4AflfGRvXuRbEudWi1nMoEDNINmipUxQlu4oG19hwKQ2i7MYeUB1aCVk16ywT9ZWEJvjTNrZzE4Bl48IyoM5mvRvMx8u_WwFzuk5rxjv_E85It05cA_KRJcr61jSIv8J8p1NbzwyXiiJ_esxOpogqL6K7ZU" 
              alt="個人頭像"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-gradient-to-br from-primary to-primary-container text-on-primary px-4 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-lg">
            尊榮守護者
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-headline font-extrabold tracking-tight text-on-surface">林書雅</h2>
          <p className="text-on-surface-variant text-sm mt-1">自 2022 年起的寵物倡導者</p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4">
        <div className="bg-primary text-on-primary p-8 rounded-xl flex items-center justify-between relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-sm font-label uppercase tracking-widest opacity-80 mb-1">總體影響力</p>
            <h3 className="text-4xl font-headline font-extrabold">您已幫助了 12 隻寵物</h3>
          </div>
          <div className="relative z-10 bg-surface/20 p-4 rounded-full backdrop-blur-md">
            <Heart size={36} fill="currentColor" />
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-container/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h3 className="text-xl font-headline font-bold text-on-surface">領養申請</h3>
          <span className="text-primary text-sm font-bold border-b-2 border-primary-container pb-1 cursor-pointer">查看全部</span>
        </div>
        <div className="space-y-4">
          {applications.map((app) => (
            <div key={app.id} className="bg-surface-container-lowest p-5 rounded-xl flex items-center gap-5 shadow-sm">
              <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                <img src={app.petImage} alt={app.petName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-lg">{app.petName}</h4>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                    app.status === '審核中' ? "bg-secondary-container text-on-secondary-container" : "bg-tertiary-container text-on-tertiary-container"
                  )}>
                    {app.status}
                  </span>
                </div>
                <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full rounded-full transition-all duration-1000", app.status === '審核中' ? "bg-secondary" : "bg-tertiary")} 
                    style={{ width: `${app.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h3 className="text-xl font-headline font-bold text-on-surface">我的收藏</h3>
          <span className="text-primary text-sm font-bold border-b-2 border-primary-container pb-1 cursor-pointer">瀏覽更多</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {favoritePets.map((pet) => (
            <div key={pet.id} className="relative rounded-xl overflow-hidden aspect-[4/5] group">
              <img 
                src={pet.image} 
                alt={pet.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 right-3 bg-surface/80 backdrop-blur-md p-2 rounded-full shadow-lg">
                <Heart size={18} className="text-primary" fill="currentColor" />
              </div>
              <div className="absolute bottom-0 w-full p-4 bg-gradient-to-t from-on-surface/80 to-transparent">
                <p className="text-white font-bold">{pet.name.split(' ')[0]}</p>
                <p className="text-white/80 text-xs">{pet.breed}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface-container-low rounded-xl p-2 space-y-1">
        {[
          { icon: Bell, label: '通知設定', color: 'text-on-surface-variant' },
          { icon: ShieldCheck, label: '隱私與安全', color: 'text-on-surface-variant' },
          { icon: HelpCircle, label: '幫助與支援', color: 'text-on-surface-variant' },
          { icon: LogOut, label: '登出', color: 'text-error', isLast: true },
        ].map((item, idx) => (
          <button 
            key={idx}
            className={cn(
              "w-full flex items-center justify-between p-4 rounded-lg transition-colors group",
              item.isLast ? "hover:bg-red-50" : "hover:bg-surface-container-lowest"
            )}
          >
            <div className="flex items-center gap-4">
              <item.icon className={cn(item.color, !item.isLast && "group-hover:text-primary")} size={20} />
              <span className={cn("font-medium", item.isLast ? "text-red-600" : "text-on-surface")}>{item.label}</span>
            </div>
            <ChevronRight className={cn("text-outline-variant", item.isLast && "text-red-400")} size={20} />
          </button>
        ))}
      </section>
    </div>
  );
};
