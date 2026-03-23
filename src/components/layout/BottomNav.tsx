import { NavLink } from 'react-router-dom';
import { Compass, Search, Heart, User } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const BottomNav = () => {
  const navItems = [
    { icon: Compass, label: '發現', path: '/' },
    { icon: Search, label: '搜尋', path: '/discovery' },
    { icon: Heart, label: '我的收藏', path: '/favorites' },
    { icon: User, label: '個人帳戶', path: '/profile' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-white/90 backdrop-blur-xl z-50 rounded-t-[3rem] shadow-[0_-4px_24px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center justify-center px-5 py-2 transition-all duration-200',
              isActive
                ? 'bg-primary/10 text-primary rounded-full'
                : 'text-on-surface-variant hover:text-primary'
            )
          }
        >
          <item.icon size={24} />
          <span className="font-label text-[11px] font-medium tracking-wide uppercase mt-1">
            {item.label}
          </span>
        </NavLink>
      ))}
    </nav>
  );
};
