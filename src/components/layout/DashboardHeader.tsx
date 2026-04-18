import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Menu, ChevronDown, LogOut, User, CreditCard, Store } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';

import { APP_ROUTES } from '@/core/routes/routes';
import { MOCK_USER_PROFILE } from '@/core/mocks/auth.mock';

interface TopHeaderProps {
  onMobileMenuToggle: () => void;
}

export default function TopHeader({ onMobileMenuToggle }: TopHeaderProps) {
  const navigate = useNavigate();

  return (
    <header data-testid="dashboard-top-header" className="bg-white border-b border-[#D5DFCF]/50 px-4 md:px-8 h-[70px] flex justify-between items-center z-10 gap-4 relative">
      
      {/* Mobile Sidebar Toggle */}
      <button 
        data-testid="btn-mobile-menu"
        className="md:hidden p-2 text-[#132A1A] hover:bg-gray-100 rounded-lg transition-colors"
        onClick={onMobileMenuToggle}
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Global Universal Search (Restored fully rounded design) */}
      <div data-testid="header-search-bar" className="flex-1 max-w-lg relative hidden sm:block mx-4">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <Input 
          type="text" 
          placeholder="Search orders, customers, or products..." 
          className="pl-12 pr-4 py-5 w-full bg-[#F8FAF8] border border-[#D5DFCF] hover:border-[#A3BA9C] focus-visible:ring-0 focus-visible:border-[#49724B] rounded-full text-[15px] shadow-sm transition-colors" 
        />
      </div>

      {/* Mobile spacer to push profile to the right */}
      <div className="flex-1 sm:hidden"></div>

      {/* User Utility Actions (Restored the card wrapper around profile/notifications) */}
      <div data-testid="header-user-card" className="flex items-center gap-1 md:gap-3 border border-[#D5DFCF]/80 bg-white rounded-full p-1.5 pr-2 shadow-sm ml-auto sm:ml-0 flex-shrink-0 hover:shadow-md transition-shadow">
        
        {/* System Notifications */}
        <button className="p-2 relative text-gray-500 hover:text-[#132A1A] hover:bg-gray-50 rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full box-content"></span>
        </button>

        <div className="w-px h-6 bg-[#D5DFCF] hidden md:block mx-1"></div>

        {/* Profile Management Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 cursor-pointer outline-none group p-1 hover:bg-gray-50 rounded-full md:rounded-r-full transition-colors">
            <div className="w-8 h-8 rounded-full bg-[#49724B] text-white flex items-center justify-center font-bold text-xs shadow-inner">
              {MOCK_USER_PROFILE.avatarInitials}
            </div>
            <div className="hidden lg:block text-sm text-left">
              <p className="font-bold text-[#020C04] leading-none group-hover:text-[#49724B] transition-colors">
                {MOCK_USER_PROFILE.firstName} {MOCK_USER_PROFILE.lastName}
              </p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400 hidden lg:block group-hover:text-[#49724B] transition-colors" />
          </DropdownMenuTrigger>
          
          {/* Expanded Profile Actions */}
          <DropdownMenuContent align="end" className="w-72 mt-3 rounded-2xl p-2 shadow-xl border-[#D5DFCF]/80 bg-white">
            <div className="px-3 py-3 border-b border-[#D5DFCF]/50 mb-2 bg-[#F8FAF8] rounded-xl">
              <p className="font-bold text-[#020C04] text-[15px]">{MOCK_USER_PROFILE.firstName} {MOCK_USER_PROFILE.lastName}</p>
              <p className="text-sm text-[#132A1A]/70">{MOCK_USER_PROFILE.email}</p>
            </div>
            
            <DropdownMenuItem className="cursor-pointer py-3 px-3 rounded-xl hover:bg-[#F8FAF8] transition-colors">
              <User className="w-4 h-4 mr-3 text-[#49724B]" />
              <span className="font-medium text-[#132A1A]">Profile Settings</span>
            </DropdownMenuItem>
            
            <DropdownMenuItem className="cursor-pointer py-3 px-3 rounded-xl hover:bg-[#F8FAF8] transition-colors">
              <CreditCard className="w-4 h-4 mr-3 text-[#49724B]" />
              <span className="font-medium text-[#132A1A]">Billing & Subscriptions</span>
            </DropdownMenuItem>
            
            <DropdownMenuItem 
              onClick={() => navigate(APP_ROUTES.AUTH.SELECT_STORE)} 
              className="cursor-pointer py-3 px-3 rounded-xl hover:bg-[#F8FAF8] transition-colors"
            >
              <Store className="w-4 h-4 mr-3 text-[#49724B]" />
              <span className="font-medium text-[#132A1A]">Switch Store</span>
            </DropdownMenuItem>
            
            <DropdownMenuSeparator className="bg-[#D5DFCF]/50 my-2" />
            
            <DropdownMenuItem className="cursor-pointer py-3 px-3 rounded-xl text-red-600 focus:text-red-700 focus:bg-red-50 transition-colors">
              <LogOut className="w-4 h-4 mr-3" />
              <span className="font-medium">Logout Safely</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}