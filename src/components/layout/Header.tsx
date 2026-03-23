import { Menu, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-2">
          <div className="text-primary">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </div>
          <h1 className="text-xl font-extrabold text-primary font-headline tracking-tight">
            The Organic Guardian
          </h1>
        </Link>
        
        <nav className="hidden md:flex gap-8 items-center">
          <Link to="/" className="text-primary font-semibold">發現</Link>
          <Link to="/discovery" className="text-on-surface-variant hover:bg-surface-container-low px-3 py-1 rounded-full transition-colors">搜尋</Link>
          <Link to="/favorites" className="text-on-surface-variant hover:bg-surface-container-low px-3 py-1 rounded-full transition-colors">我的收藏</Link>
          <Link to="/profile" className="text-on-surface-variant hover:bg-surface-container-low px-3 py-1 rounded-full transition-colors">個人帳戶</Link>
        </nav>

        <div className="md:hidden">
          <Menu className="text-on-surface-variant" />
        </div>
        
        <div className="hidden md:block">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdixriNzWE5m24AI-Z0FRz66h6kXYfNb5mRDoHfbUMqy4_3c_7EOaiu3JfwOktWmiFK-_VeHmW1BJJS5FH3IoRHbH-U7MD0hl0eV7D9-GRcJ0x4yeumQZxhOizX_Jc3SZVGF-xPD9Z850sL9SS0JHi30DIdSwhlM5mli2fJ3Ch2edpM83OLmRDDfojCtWudSsk9dp8XeYQ2yMPfLOFdRzN6SezvMSRVc4arB5wTGM24PUXx4TWTqCsm4NkypzI6NKopoKAAFmX_bE" 
              alt="User"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
