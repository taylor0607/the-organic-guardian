import { motion } from 'motion/react';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

export const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col pt-20 overflow-x-hidden">
      <section className="relative px-6 md:px-12 py-12 flex-grow flex flex-col items-center justify-center">
        {/* Background Decorative Elements */}
        <div className="absolute top-20 right-[-10%] w-64 h-64 bg-secondary-container/30 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-10 left-[-5%] w-80 h-80 bg-primary-container/20 rounded-full blur-3xl -z-10" />
        
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 space-y-8"
          >
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 bg-surface-container-high rounded-sm text-on-tertiary-container font-label text-xs font-bold tracking-[0.05em] uppercase">
                尋找讓靈魂完整的伴侶
              </span>
              <h1 className="text-5xl md:text-7xl font-headline font-extrabold text-on-surface leading-[1.1] tracking-tight">
                給每個生命<br />
                <span className="text-primary">一個溫暖的歸屬</span>
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant max-w-lg leading-relaxed">
                我們相信每一隻浪浪都值得被愛。這裡不僅是媒合，更是一個承諾——讓我們攜手，為那些純真的眼神尋找生命中的守護者。
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link to="/discovery">
                <Button size="lg" className="group">
                  開始探索
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Button variant="ghost" size="lg">
                了解使命
              </Button>
            </div>

            <div className="pt-8 flex items-center gap-4 text-sm text-on-surface-variant/80">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <img
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`}
                    alt="User"
                    className="w-10 h-10 rounded-full ring-4 ring-surface"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <p>已有 <span className="font-bold text-secondary">2,400+</span> 位家庭在此遇見摯愛</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="grid grid-cols-2 gap-6 items-end">
              <div className="space-y-6">
                <div className="bg-surface-container-lowest rounded-t-xl rounded-b-lg overflow-hidden shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbOOFJJgUlukX54bq1ZdAWUOhL4k1_9wDWtGlvbkgfp9E7Ya6fNSeWltKWanGPiyKxTwQSDQ_wmIZVQkv-IWT5d7ol_0VAbRSXI-e9y5y59W4BbC0yNsw1bC-ePrD64bTZc9OyXgfQus_Lve2UBWGA5O2NXlUgpzh9AwrSqiq8orLmk6FNUhSpoTVxdO8b6-AkFstXMkvXb_uv6TZGP1FyymdmvycubtYNR8TvqddDgAlfDurbcY7Vz9l7s-QTndkwvpg029j390A" 
                    alt="Cat"
                    className="w-full h-48 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-6">
                    <span className="text-xs font-label text-secondary font-bold tracking-wider uppercase">待領養</span>
                    <h3 className="text-xl font-bold mt-1">嚕嚕</h3>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-4 rounded-xl shadow-lg flex items-center gap-4 transform translate-x-4">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                    <HeartHandshake size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-on-surface-variant">今日成功</p>
                    <p className="text-sm font-semibold">12 隻伴侶已回家</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6 mb-12">
                <div className="bg-surface-container-lowest rounded-t-xl rounded-b-lg overflow-hidden shadow-2xl transform rotate-6 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5EB6eJZms-veyo9CJI9b6_ySVq4NsWuIBAXgP0y7jZFZ56QzhVPTDE2s-57RLanwGqBo2K_Xsf8htyMmxdOfHS6v24UYmvOLp8B_V7q_ukD-vlFh9Hyw1FOvVB2bIerfwQtANaKnsTK3GtjDZGm9LVlCSlerJrTTPi6v_tqy9oVnKXvBPPmsJCNFrzmjSD0ICLccDXlChKWIeY9E6OsYdGc2I__pVJ3D9YwCTsL1jO0mw1rzusCTDxR9GGpgUJzucBzFcFztXuIA" 
                    alt="Dog"
                    className="w-full h-64 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-6">
                    <span className="text-xs font-label text-primary font-bold tracking-wider uppercase">特別需要</span>
                    <h3 className="text-xl font-bold mt-1">波比</h3>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 md:right-0 bg-white/40 backdrop-blur-xl border border-white/20 p-8 rounded-xl shadow-xl max-w-[240px]">
              <p className="text-sm italic text-on-tertiary-container leading-relaxed">
                「我們不只是在找一個寵物，而是在尋找那個能補足靈魂缺口的家人。」
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-6 h-[1px] bg-outline-variant" />
                <span className="text-[10px] font-bold tracking-widest uppercase">創辦人筆記</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-6 md:px-12 py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">為什麼選擇有機守護者？</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed">我們堅持去中心化的關懷模式，確保每一個決定都以動物的福祉為最高準則。</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: '嚴謹的健康認證', desc: '每一隻待領養的伴侶都經過完整的健康檢查與行為評估，確保您的新家人處於最佳狀態。', color: 'bg-orange-100', iconColor: 'text-orange-700' },
              { title: '透明的媒合過程', desc: '我們不收手續費，所有的資助與媒合數據完全公開透明，讓愛不被打折。', color: 'bg-green-100', iconColor: 'text-green-700' },
              { title: '終身支持社群', desc: '領養只是開始。我們提供終身的行為諮詢與醫療社群支持，陪伴您與伴侶成長。', color: 'bg-stone-100', iconColor: 'text-stone-700' },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-surface-container-lowest p-10 rounded-xl space-y-6"
              >
                <div className={cn("w-14 h-14 rounded-lg flex items-center justify-center", item.color, item.iconColor)}>
                  <HeartHandshake size={28} />
                </div>
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="text-on-surface-variant leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
