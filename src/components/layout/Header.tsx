import React from 'react';
import { Menu } from 'lucide-react';
import { Button } from '../ui/button'; 
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom'; // 1. Import the hook
import { APP_ROUTES } from '../../core/routes/routes'; // 2. Import your routes

export default function Header() {
  const navigate = useNavigate(); // 3. Initialize the hook

  return (
    <div className="pt-6 px-4 md:px-8 absolute top-0 left-0 w-full z-50">
      <nav className="relative flex items-center justify-between px-6 md:px-8 py-3 max-w-6xl mx-auto bg-white rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.06)]">
        <div onClick={() => navigate(APP_ROUTES.PUBLIC.HOME)} className="text-2xl font-bold tracking-tight z-10 cursor-pointer">
          <span className="text-[#020C04]">Eco</span><span className="text-[#49724B]">Commerce</span>
        </div>
        
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-8 font-medium text-[#74966F]">
          <a href="#" className="hover:text-[#2B4E31] transition-colors">Features</a>
          <a href="#" className="hover:text-[#2B4E31] transition-colors">Stories</a>
          <a href="#" className="hover:text-[#2B4E31] transition-colors">Partners</a>
          <a href="#" className="hover:text-[#2B4E31] transition-colors">Pricing</a>
          <Link to={APP_ROUTES.PUBLIC.CONTACT} className="hover:text-[#2B4E31] transition-colors">Contact</Link>
          <a href="#" className="hover:text-[#2B4E31] transition-colors">FAQ</a>
        </div>

        <div className="hidden md:flex items-center z-10">
          <Button 
            onClick={() => navigate(APP_ROUTES.AUTH.LOGIN)} 
            className="px-8 py-5 bg-[#49724B] text-white font-semibold rounded-full hover:bg-[#2B4E31] transition-colors shadow-md shadow-[#49724B]/20"
          >
            Login
          </Button>
        </div>
        
        <button className="md:hidden p-2 text-[#132A1A] z-10">
          <Menu className="w-6 h-6" />
        </button>
      </nav>
    </div>
  );
}