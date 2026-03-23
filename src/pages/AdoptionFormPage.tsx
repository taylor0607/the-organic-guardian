import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, Home, Heart, Info, ArrowLeft, CloudUpload, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { getSuccessStories, submitApplication } from '@/src/services/api';
import { SuccessStory } from '@/src/types';
import { cn } from '@/src/lib/utils';

export const AdoptionFormPage = () => {
  const [successStories, setSuccessStories] = useState<SuccessStory[]>([]);
  const [formData, setFormData] = useState({
    applicantName: '',
    phone: '',
    email: '',
    housing: '大樓公寓',
    hasOtherPets: false,
    motivation: ''
  });
  const updateForm = (key: string, value: any) => setFormData(prev => ({...prev, [key]: value}));

  useEffect(() => {
    getSuccessStories().then(setSuccessStories);
  }, []);
  const navigate = useNavigate();

  return (
    <div className="pt-24 pb-32 px-6 max-w-4xl mx-auto">
      <header className="mb-12 text-center">
        <span className="text-xs font-bold tracking-[0.15em] text-primary uppercase mb-3 block">Adoption Journey</span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight mb-4">開啟一段新的守護關係</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl mx-auto leading-relaxed">
          感謝您選擇領養。透過這份申請，我們能更了解您與毛孩的契合度，為牠們尋找最溫嫩的家。
        </p>
      </header>

      <div className="flex items-center justify-between mb-16 px-4 relative">
        <div className="absolute top-1/2 left-0 w-full h-px bg-surface-container-high -z-10" />
        {[
          { step: 1, label: '基本資料', active: true },
          { step: 2, label: '居家環境', active: false },
          { step: 3, label: '領養動機', active: false },
        ].map((item) => (
          <div key={item.step} className="flex flex-col items-center gap-3">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all",
              item.active ? "bg-primary text-on-primary shadow-lg shadow-primary/20" : "bg-surface-container-lowest text-on-surface-variant border-2 border-surface-container-high"
            )}>
              {item.step}
            </div>
            <span className={cn("text-xs font-bold tracking-wider uppercase", item.active ? "text-primary" : "text-on-surface-variant")}>
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <div className="space-y-12">
        <section className="bg-surface-container-lowest rounded-xl p-8 md:p-12 shadow-[0_4px_30px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-secondary-container rounded-lg flex items-center justify-center">
              <User className="text-on-secondary-container" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">個人基本聯絡資料</h2>
              <p className="text-on-surface-variant text-sm">我們將以此資訊與您進行後續連繫</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest text-on-surface-variant uppercase px-1">姓名</label>
              <input 
                type="text" 
                value={formData.applicantName}
                onChange={e => updateForm('applicantName', e.target.value)}
                placeholder="您的真實姓名"
                className="w-full bg-surface-container-low border-none rounded-lg px-6 py-4 focus:ring-2 focus:ring-primary-container focus:bg-surface-bright transition-all placeholder:text-outline-variant"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest text-on-surface-variant uppercase px-1">聯絡電話</label>
              <input 
                type="tel" 
                value={formData.phone}
                onChange={e => updateForm('phone', e.target.value)}
                placeholder="09XX-XXX-XXX"
                className="w-full bg-surface-container-low border-none rounded-lg px-6 py-4 focus:ring-2 focus:ring-primary-container focus:bg-surface-bright transition-all placeholder:text-outline-variant"
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-bold tracking-widest text-on-surface-variant uppercase px-1">電子郵件</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={e => updateForm('email', e.target.value)}
                placeholder="example@email.com"
                className="w-full bg-surface-container-low border-none rounded-lg px-6 py-4 focus:ring-2 focus:ring-primary-container focus:bg-surface-bright transition-all placeholder:text-outline-variant"
              />
            </div>
          </div>
        </section>

        <section className="bg-surface-container-low rounded-xl p-8 md:p-12 space-y-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-tertiary-container rounded-lg flex items-center justify-center">
              <Home className="text-on-tertiary-container" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">居家與生活環境</h2>
              <p className="text-on-surface-variant text-sm">了解毛孩未來的居住空間</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-3">
              <label className="text-xs font-bold tracking-widest text-on-surface-variant uppercase px-1 mb-3 block">居住房型</label>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => updateForm('housing', '大樓公寓')}
                  className={cn("px-8 py-4 rounded-full font-semibold transition-all", formData.housing === '大樓公寓' ? "bg-surface-container-lowest text-on-surface border-2 border-primary ring-4 ring-primary/5 shadow-sm" : "bg-surface-container-lowest text-on-surface-variant border border-transparent hover:bg-white")}
                >大樓公寓</button>
                <button 
                  onClick={() => updateForm('housing', '透天住宅')}
                  className={cn("px-8 py-4 rounded-full font-semibold transition-all", formData.housing === '透天住宅' ? "bg-surface-container-lowest text-on-surface border-2 border-primary ring-4 ring-primary/5 shadow-sm" : "bg-surface-container-lowest text-on-surface-variant border border-transparent hover:bg-white")}
                >透天住宅</button>
                <button 
                  onClick={() => updateForm('housing', '獨立套房')}
                  className={cn("px-8 py-4 rounded-full font-semibold transition-all", formData.housing === '獨立套房' ? "bg-surface-container-lowest text-on-surface border-2 border-primary ring-4 ring-primary/5 shadow-sm" : "bg-surface-container-lowest text-on-surface-variant border border-transparent hover:bg-white")}
                >獨立套房</button>
              </div>
            </div>

            <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container-lowest p-6 rounded-lg space-y-4">
                <p className="font-bold text-on-surface">家中是否有其他寵物？</p>
                <div className="flex gap-4">
                  <label className="flex items-center gap-3 cursor-pointer group" onClick={() => updateForm('hasOtherPets', true)}>
                    <div className={cn("w-6 h-6 rounded-full border-2 flex items-center justify-center p-1 transition-colors", formData.hasOtherPets ? "border-primary" : "border-outline group-hover:border-primary")}>
                      <div className={cn("w-full h-full rounded-full bg-primary transition-opacity", formData.hasOtherPets ? "opacity-100" : "opacity-0")} />
                    </div>
                    <span className={cn("font-medium", formData.hasOtherPets ? "text-on-surface font-bold" : "text-on-surface-variant")}>是，有養寵物</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group" onClick={() => updateForm('hasOtherPets', false)}>
                    <div className={cn("w-6 h-6 rounded-full border-2 flex items-center justify-center p-1 transition-colors", !formData.hasOtherPets ? "border-primary" : "border-outline group-hover:border-primary")}>
                      <div className={cn("w-full h-full rounded-full bg-primary transition-opacity", !formData.hasOtherPets ? "opacity-100" : "opacity-0")} />
                    </div>
                    <span className={cn("font-medium", !formData.hasOtherPets ? "text-on-surface font-bold" : "text-on-surface-variant")}>否，目前沒有</span>
                  </label>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-lg flex flex-col justify-center">
                <p className="font-bold text-on-surface mb-2">上傳居住環境照 (可選)</p>
                <div className="border-2 border-dashed border-outline-variant/30 rounded-lg p-4 flex items-center justify-center gap-2 text-on-surface-variant hover:bg-surface-bright transition-colors cursor-pointer">
                  <CloudUpload size={20} />
                  <span className="text-sm font-medium">選擇檔案或拖曳至此</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-surface-container-lowest rounded-xl p-8 md:p-12 shadow-[0_4px_30px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-primary-container/30 rounded-lg flex items-center justify-center">
              <Heart className="text-primary" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">領養初衷</h2>
              <p className="text-on-surface-variant text-sm">分享您想要帶牠回家的原因</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest text-on-surface-variant uppercase px-1">為什麼想領養毛孩？</label>
              <textarea 
                className="w-full bg-surface-container-low border-none rounded-lg px-6 py-4 focus:ring-2 focus:ring-primary-container focus:bg-surface-bright transition-all placeholder:text-outline-variant resize-none"
                placeholder="請告訴我們您的想法..."
                rows={4}
                value={formData.motivation}
                onChange={e => updateForm('motivation', e.target.value)}
              />
            </div>
            <div className="flex items-start gap-4 p-6 bg-secondary-container/20 rounded-lg border-l-4 border-secondary">
              <Info className="text-secondary mt-1" size={20} />
              <div>
                <p className="text-sm font-bold text-on-secondary-container mb-1">小提醒</p>
                <p className="text-xs text-on-secondary-container/80 leading-relaxed">
                  領養是一輩子的承諾。我們將在 3-5 個工作天內審核您的申請，並透過 Email 或電話與您聯繫安排面談。
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8">
          <button 
            onClick={() => navigate(-1)}
            className="text-on-surface font-bold flex items-center gap-2 hover:text-primary transition-colors order-2 md:order-1"
          >
            <ArrowLeft size={20} /> 返回首頁
          </button>
          <div className="flex items-center gap-4 w-full md:w-auto order-1 md:order-2">
            <Button variant="ghost" className="flex-1 md:flex-none">暫存草稿</Button>
            <Button 
              className="flex-1 md:flex-none px-12"
              onClick={async () => {
                try {
                  await submitApplication({
                    petName: '小金 (Goldie)',
                    petImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAu2GzoDfoWXxpqGkM2xM_s5wPNzpSubrNDx3JaY9jddhL7MoHyzwa7l0rSHpaR99mYK-LONbpPtgLLgqQ4a_S1cyObiO62B1TazKbFr1DPStx7gvSRfbWZ9XLF9sj7y9a9c54aOwk7jc8xL2zEC1pmYHiPtl0QgmNccZVOiMnc9EfLymyIzhUt0E5-MdlM9gdNacoBLsD5zjwy8Cm6YKv3JINaef-f3qVQlPtpyG3VE7rqX-eXjdq05Sde73Id3rYLOVxomDu_vhw',
                    status: '審核中',
                    progress: 25,
                    ...formData
                  });
                  alert('申請成功送出！請至「個人帳戶」查看進度。');
                  navigate('/profile');
                } catch (e) {
                  alert('送出失敗，請重試。');
                }
              }}
            >
              送出申請
            </Button>
          </div>
        </div>
      </div>

      <aside className="mt-32">
        <div className="mb-12 flex items-end justify-between">
          <div className="max-w-md">
            <h3 className="text-3xl font-extrabold tracking-tight mb-2">幸福見證</h3>
            <p className="text-on-surface-variant">這些毛孩都已經在新的家庭展開了幸福生活。</p>
          </div>
          <div className="flex gap-2">
            <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-on-surface-variant hover:text-primary transition-colors">
              <ChevronLeft size={24} />
            </button>
            <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-on-surface-variant hover:text-primary transition-colors">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
        
        <div className="flex gap-8 overflow-x-auto pb-8 no-scrollbar">
          {successStories.map((story) => (
            <div key={story.id} className="flex-shrink-0 w-[24rem] h-[32rem] bg-white rounded-xl overflow-hidden relative group">
              <img 
                src={story.image} 
                alt={story.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                <span className="text-xs font-bold tracking-widest uppercase mb-2 opacity-80">{story.category}</span>
                <h4 className="text-2xl font-bold mb-2">{story.title}</h4>
                <p className="text-sm text-white/80 line-clamp-2">{story.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
};
