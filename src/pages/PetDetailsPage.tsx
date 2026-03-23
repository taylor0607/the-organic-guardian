import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Share2, MapPin, Heart, Scale, ShieldCheck, Scissors, Bug, Activity, ClipboardCheck, CheckCircle2 } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { getPetById } from '@/src/services/api';
import { Pet } from '@/src/types';
import { cn } from '@/src/lib/utils';

export const PetDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pet, setPet] = useState<Pet | null>(null);

  useEffect(() => {
    if (id) {
      getPetById(id).then(data => {
        if (data) setPet(data);
      });
    }
  }, [id]);

  if (!pet) {
    return (
      <div className="pt-32 text-center text-on-surface-variant">
        載入中或找不到該寵物資料...
      </div>
    );
  }

  return (
    <div className="pt-16 pb-32 max-w-4xl mx-auto px-6 md:px-12">
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl flex justify-between items-center px-6 h-16">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="text-primary">
            <ArrowLeft size={24} />
          </button>
          <h1 className="font-headline font-bold text-primary text-lg">寵物詳情</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-primary">
            <Share2 size={24} />
          </button>
          <div className="w-8 h-8 rounded-full bg-surface-container overflow-hidden">
            <img 
              src="https://picsum.photos/seed/user1/100/100" 
              alt="Avatar"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </header>

      <section className="mt-8 relative">
        <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[400px] md:h-[500px]">
          <div className="col-span-4 md:col-span-3 row-span-2 rounded-xl overflow-hidden shadow-sm">
            <img 
              src={pet.image} 
              alt={pet.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hidden md:block col-span-1 row-span-1 rounded-xl overflow-hidden">
            <img 
              src="https://picsum.photos/seed/pet2/400/400" 
              alt="Gallery 1"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hidden md:block col-span-1 row-span-1 rounded-xl overflow-hidden relative">
            <img 
              src="https://picsum.photos/seed/pet3/400/400" 
              alt="Gallery 2"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer hover:bg-black/50 transition-colors">
              <span className="text-white font-bold text-lg">+5</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10 flex flex-col md:flex-row md:justify-between md:items-end gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
              {pet.status}
            </span>
            <span className="text-on-surface-variant font-medium text-sm flex items-center gap-1">
              <MapPin size={14} /> {pet.location}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface mb-2">{pet.name}</h2>
          <p className="text-xl text-primary font-semibold">{pet.breed} • {pet.age} • {pet.gender}</p>
        </div>
        <div className="flex gap-4">
          <button className="w-14 h-14 rounded-full bg-surface-container-lowest shadow-sm flex items-center justify-center hover:bg-primary-container transition-colors group">
            <Heart size={28} className="text-primary group-hover:text-on-primary-container" fill="currentColor" />
          </button>
          <div className="bg-surface-container-lowest px-6 py-2 rounded-xl flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Scale size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">體重</p>
              <p className="text-lg font-bold">{pet.weight || '28 kg'}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-surface-container-low p-8 rounded-xl">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <ShieldCheck size={24} className="text-primary" /> 健康報告
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { label: '疫苗施打', value: pet.healthReport?.vaccination || '已完成', icon: Activity },
              { label: '絕育手術', value: pet.healthReport?.sterilization || '已完成', icon: Scissors },
              { label: '驅蟲狀態', value: pet.healthReport?.deworming || '定期進行', icon: Bug },
              { label: '晶片植入', value: pet.healthReport?.microchip || '已植入', icon: ClipboardCheck },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-3">
                  <item.icon size={20} className="text-secondary" />
                </div>
                <p className="text-xs text-on-surface-variant font-medium mb-1">{item.label}</p>
                <p className={cn("text-sm font-bold", item.value === '已完成' ? 'text-secondary' : 'text-on-surface')}>{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface-container-highest p-8 rounded-xl flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold mb-6">個性特質</h3>
            <div className="flex flex-wrap gap-2">
              {pet.traits.map((trait, i) => (
                <span key={i} className="bg-white px-4 py-2 rounded-lg text-sm font-medium text-tertiary shadow-sm">
                  {trait}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-outline-variant/10">
            <p className="text-xs text-on-surface-variant italic">"{pet.description}"</p>
          </div>
        </div>
      </section>

      <section className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-7">
          <h3 className="text-2xl font-bold mb-6">關於{pet.name.split(' ')[0]}的故事</h3>
          <div className="text-on-surface-variant leading-relaxed space-y-4">
            <p>{pet.story || '布丁是在三個月前被我們的救援團隊發現的。當時他獨自在河堤邊徘徊，眼神中充滿了疑惑但沒有恐懼。經過這段時間的照顧與社會化訓練，他展現了典型黃金獵犬的優秀特質：極度的忠誠與對人類的無條件信任。'}</p>
          </div>
        </div>
        <div className="md:col-span-5 bg-tertiary-container/30 p-8 rounded-xl border border-outline-variant/10">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <ClipboardCheck size={24} className="text-tertiary" /> 領養條件
          </h3>
          <ul className="space-y-4">
            {(pet.adoptionConditions || [
              '認同不放養、不關籠、不鍊養',
              '家庭成員全數同意領養計畫',
              '需有穩定經濟能力支持醫療開銷',
              '願意配合後續追蹤與居家環境評估',
              '每年定期施打疫苗及預防針'
            ]).map((cond, i) => (
              <li key={i} className="flex gap-3">
                <CheckCircle2 size={16} className="text-primary shrink-0 mt-1" />
                <span className="text-sm text-on-surface">{cond}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="fixed bottom-0 left-0 w-full p-6 md:p-8 bg-surface/90 backdrop-blur-md z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-6">
          <div className="hidden md:block">
            <p className="text-sm text-on-surface-variant font-medium">還在考慮嗎？</p>
            <p className="text-lg font-bold text-on-surface">預約一次互動見面吧</p>
          </div>
          <div className="flex-1 md:flex-none flex gap-4">
            <Button variant="ghost" className="flex-1 md:flex-none border border-outline-variant">
              諮詢了解
            </Button>
            <Link to="/apply" className="flex-[2] md:flex-none">
              <Button className="w-full px-12">
                提交領養申請
              </Button>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
