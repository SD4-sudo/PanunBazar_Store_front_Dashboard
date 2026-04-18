import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Store, 
  ChevronDown, 
  ChevronUp, 
  LayoutTemplate, 
  Settings, 
  Eye,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';

import { APP_ROUTES } from '@/core/routes/routes';
import { MOCK_USER_STORES } from '@/core/mocks/auth.mock';
import TopHeader from './DashboardHeader';


// Navigation Configuration
const MENU_ITEMS = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    path: APP_ROUTES.DASHBOARD.ROOT,
    exact: true,
  },
  {
    title: 'Store',
    icon: Store,
    subItems: [
      { title: 'Templates', icon: LayoutTemplate, path: APP_ROUTES.DASHBOARD.STORE.TEMPLATES },
      { title: 'My Store', icon: Settings, path: APP_ROUTES.DASHBOARD.STORE.MY_STORE },
      { title: 'Preview', icon: Eye, path: APP_ROUTES.DASHBOARD.STORE.PREVIEW },
    ]
  }
];

export default function SideBar() {
  const location = useLocation();
  
  // Interaction States
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({ Store: false });
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);

  const activeStore = MOCK_USER_STORES[0];

  const handleMenuClick = (title: string, hasSubItems: boolean) => {
    // If sidebar is collapsed, clicking an item automatically expands it
    if (isDesktopCollapsed) {
      setIsDesktopCollapsed(false);
      if (hasSubItems) {
        setOpenMenus(prev => ({ ...prev, [title]: true }));
      }
    } else if (hasSubItems) {
      setOpenMenus(prev => ({ ...prev, [title]: !prev[title] }));
    }
  };

  return (
    <div data-testid="dashboard-layout-wrapper" className="min-h-screen bg-[#F8FAF8] flex relative overflow-hidden">
      
      {/* Mobile Backdrop Overlay */}
      {isMobileSidebarOpen && (
        <div 
          data-testid="sidebar-mobile-overlay"
          className="fixed inset-0 bg-[#020C04]/40 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation Container */}
      <aside 
        data-testid="admin-sidebar" 
        className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-[#D5DFCF]/50 shadow-sm transition-all duration-300 ease-in-out md:relative flex flex-col
          ${isMobileSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'} 
          ${isDesktopCollapsed ? 'md:translate-x-0 md:w-20' : 'md:translate-x-0 md:w-64'}
        `}
      >
        {/* Brand Container */}
        <div data-testid="sidebar-brand" className={`p-5 border-b border-[#D5DFCF]/50 flex items-center ${isDesktopCollapsed ? 'justify-center' : 'justify-start'} h-[68px] overflow-hidden`}>
          <div className="flex items-center gap-3 whitespace-nowrap">
            <div className="w-8 h-8 bg-[#49724B] rounded-md flex items-center justify-center flex-shrink-0 shadow-sm">
              <Store className="w-5 h-5 text-white" />
            </div>
            {!isDesktopCollapsed && (
              <div className="flex flex-col">
                <span className="text-[15px] font-bold text-[#020C04] leading-tight truncate">
                  {activeStore.name}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Module Navigation Links */}
        <nav data-testid="sidebar-nav-links" className="flex-1 overflow-y-auto py-6 px-3 space-y-1.5 custom-scrollbar">
          {MENU_ITEMS.map((item) => {
            const isExactActive = item.exact ? location.pathname === item.path : location.pathname.includes(item.path!);
            
            return (
              <div key={item.title} data-testid={`nav-group-${item.title.toLowerCase()}`}>
                {!item.subItems ? (
                  <Link 
                    to={item.path!} 
                    onClick={() => { setIsMobileSidebarOpen(false); }}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-3xl transition-colors overflow-hidden whitespace-nowrap ${
                      isExactActive
                        ? 'bg-[#49724B] text-white font-medium shadow-sm'
                        : 'text-[#132A1A]/70 hover:bg-gray-100 hover:text-[#132A1A] font-medium'
                    }`}
                  >
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    {!isDesktopCollapsed && <span>{item.title}</span>}
                  </Link>
                ) : (
                  <>
                    <button 
                      onClick={() => handleMenuClick(item.title, true)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-3xl transition-colors overflow-hidden whitespace-nowrap ${
                        isExactActive && !openMenus[item.title]
                          ? 'bg-[#49724B] text-white font-medium shadow-sm'
                          : 'text-[#132A1A]/70 hover:bg-gray-100 hover:text-[#132A1A] font-medium'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5 flex-shrink-0" />
                        {!isDesktopCollapsed && <span>{item.title}</span>}
                      </div>
                      {!isDesktopCollapsed && (
                        openMenus[item.title] ? <ChevronUp className="w-4 h-4 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 flex-shrink-0" />
                      )}
                    </button>

                    {openMenus[item.title] && !isDesktopCollapsed && (
                      <div className="mt-1 mb-2 ml-4 pl-4 border-l border-[#D5DFCF] space-y-1">
                        {item.subItems.map((subItem) => (
                          <Link 
                            key={subItem.title}
                            to={subItem.path}
                            onClick={() => setIsMobileSidebarOpen(false)}
                            className={`flex items-center gap-3 px-3 py-2 rounded-3xl text-sm transition-colors ${
                              location.pathname === subItem.path
                                ? 'bg-[#49724B] text-white font-medium shadow-sm'
                                : 'text-[#132A1A]/70 hover:bg-gray-100 hover:text-[#132A1A] font-medium'
                            }`}
                          >
                            <subItem.icon className="w-4 h-4 flex-shrink-0" />
                            {subItem.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </nav>

        {/* Desktop Collapse Action */}
        <div className="mt-auto p-4 border-t border-[#D5DFCF]/50 hidden md:flex" style={{ justifyContent: isDesktopCollapsed ? 'center' : 'flex-end' }}>
          <button 
            data-testid="btn-collapse-sidebar"
            onClick={() => setIsDesktopCollapsed(!isDesktopCollapsed)}
            className="p-2 text-gray-400 hover:bg-gray-100 hover:text-[#132A1A] rounded-lg transition-colors"
          >
            {isDesktopCollapsed ? <PanelLeftOpen className="w-5 h-5" /> : <PanelLeftClose className="w-5 h-5" />}
          </button>
        </div>
      </aside>

      {/* Main Dashboard Interface */}
      <main data-testid="dashboard-main-area" className="flex-1 flex flex-col h-screen overflow-hidden w-full">
        <TopHeader onMobileMenuToggle={() => setIsMobileSidebarOpen(true)} />
        
        {/* Contextual Module Injection Area */}
        <div data-testid="dashboard-page-content" className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#F8FAF8]">
          <Outlet /> 
        </div>
      </main>
    </div>
  );
}