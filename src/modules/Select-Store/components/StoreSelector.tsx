import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Store, Plus, ArrowRight, Settings } from 'lucide-react';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { APP_ROUTES } from '@/core/routes/routes';
import { MOCK_USER_PROFILE, MOCK_USER_STORES } from '@/core/mocks/auth.mock';

export default function StoreSelector() {
  const navigate = useNavigate();

  const handleStoreSelect = (storeId: string) => {
    navigate(APP_ROUTES.DASHBOARD.ROOT);
  };

  // Dynamic grid configuration based on the user's total associated stores
  const storeCount = MOCK_USER_STORES.length;
  const gridLayoutClass = 
    storeCount === 1 ? 'lg:grid-cols-1 max-w-2xl' :
    storeCount === 2 ? 'lg:grid-cols-2 max-w-5xl' :
    'lg:grid-cols-3 max-w-[90rem]';

  return (
    <>
      {/* Page Header Area */}
      <div 
        data-testid="select-store-header" 
        className={`w-full mb-10 flex flex-col md:flex-row justify-between items-center gap-6 ${gridLayoutClass.split(' ')[1]}`}
      >
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold text-[#020C04]">
            Welcome back, {MOCK_USER_PROFILE.firstName}
          </h1>
          <p className="text-[#132A1A]/70 mt-2 text-lg">
            Select a storefront to manage or set up a new one.
          </p>
        </div>
        
        {/* Create Store Action */}
        <Button 
          data-testid="btn-create-new-store"
          className="bg-[#49724B] hover:bg-[#2B4E31] text-white flex items-center gap-2 shadow-md hover:shadow-lg transition-all px-6 py-6 rounded-full font-bold text-md w-full md:w-auto"
        >
          <Plus className="w-5 h-5" /> Create New Store
        </Button>
      </div>

      {/* Dynamic Store Selection Grid */}
      <div 
        data-testid="stores-grid" 
        className={`w-full grid grid-cols-1 md:grid-cols-2 ${gridLayoutClass} gap-8`}
      >
        {MOCK_USER_STORES.map((store) => (
          <Card 
            key={store.id} 
            data-testid={`store-card-${store.id}`}
            className={`p-6 rounded-[2rem] border-2 transition-all duration-300 hover:shadow-xl flex flex-col bg-white ${
              store.status === 'Active' 
                ? 'border-[#D5DFCF]/50 hover:border-[#A3BA9C]' 
                : 'border-gray-100 opacity-80 hover:opacity-100'
            }`}
          >
            {/* Visual Storefront Preview Container */}
            <div className="w-full aspect-[4/3] bg-[#F8FAF8] rounded-3xl p-4 md:p-8 flex flex-col items-center justify-center border border-[#D5DFCF]/30 relative group overflow-hidden">
              
              {/* Simulated Browser Interface */}
              <div className="w-full h-full bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
                
                {/* Browser Toolbar */}
                <div className="h-8 bg-gray-50 border-b flex items-center px-4 gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-200"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-200"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-200"></div>
                </div>
                
                {/* Store Branding and Details */}
                <div className="flex-1 flex flex-col items-center justify-center p-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#F8FAF8] flex items-center justify-center text-[#49724B] mb-4">
                    <Store className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-[#020C04] line-clamp-1">{store.name}</h3>
                  <span className="text-xs font-bold px-3 py-1 bg-[#D5DFCF]/30 text-[#49724B] rounded-full uppercase tracking-wider mt-3">
                    {store.role}
                  </span>
                </div>
              </div>

               {/* Operational Status Badge */}
               <div className="absolute top-6 right-6 flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm">
                <div className={`w-2 h-2 rounded-full ${store.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                <span className="text-xs font-bold text-gray-700">{store.status}</span>
              </div>
            </div>

            {/* Interactive Actions and Information */}
            <div className="mt-8 flex flex-col gap-6 px-2">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h2 data-testid={`store-title-${store.id}`} className="text-xl font-bold text-[#020C04] line-clamp-1">
                    Manage {store.name}
                  </h2>
                  <p className="text-[#132A1A]/70 mt-2 text-sm">
                    Choose this storefront to manage your <strong className="text-[#020C04]">{store.orders}</strong> total orders.
                  </p>
                </div>
                
                {/* Store Settings Access */}
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-full flex-shrink-0 text-gray-400 hover:text-[#49724B] hover:bg-[#F8FAF8] h-12 w-12"
                >
                   <Settings className="w-6 h-6" />
                </Button>
              </div>

              {/* Gateway Entry Action */}
              <Button 
                data-testid={`btn-enter-${store.id}`}
                onClick={() => handleStoreSelect(store.id)}
                className="w-full bg-[#F8FAF8] hover:bg-[#49724B] text-[#49724B] hover:text-white border border-[#D5DFCF] transition-colors group py-6 rounded-xl font-bold text-md mt-2"
              >
                Manage Store <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            
          </Card>
        ))}
      </div>
    </>
  );
}