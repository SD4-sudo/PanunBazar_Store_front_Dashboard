import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { APP_ROUTES } from './core/routes/routes';

// Layouts
import SideBar from './components/layout/SideBar'; 

// Pages
import Home from './pages/home/Home';
import Login from './pages/auth/Login'; 
import Register from './pages/auth/Register';
import SelectStore from './pages/Select-Store/SelectStore';
import Contact from './pages/contact/Contact';
import Templates from './pages/dashboard/store/Templates';
import MyStore from './pages/dashboard/store/MyStore';
import Preview from './pages/dashboard/store/Preview';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. Public Routes (Top Level) */}
        <Route path={APP_ROUTES.PUBLIC.HOME} element={<Home />} />
        
        {/* The Contact route goes here, completely outside the Dashboard route! */}
        <Route path={APP_ROUTES.PUBLIC.CONTACT} element={<Contact />} />

        {/* 2. Auth Routes */}
        <Route path={APP_ROUTES.AUTH.LOGIN} element={<Login />} />
        <Route path={APP_ROUTES.AUTH.REGISTER} element={<Register />} />
        <Route path={APP_ROUTES.AUTH.SELECT_STORE} element={<SelectStore />} />

        {/* 3. Protected Dashboard Routes (Nested) */}
        <Route path={APP_ROUTES.DASHBOARD.ROOT} element={<SideBar />}>

          {/* Store Module Routes */}
          <Route path={APP_ROUTES.DASHBOARD.STORE.TEMPLATES} element={<Templates />} />
          <Route path={APP_ROUTES.DASHBOARD.STORE.MY_STORE} element={<MyStore />} />
          <Route path={APP_ROUTES.DASHBOARD.STORE.PREVIEW} element={<Preview />} />
          
          {/* Default Dashboard View */}
          <Route index element={
            <div className="bg-white p-8 rounded-xl shadow-sm border border-[#D5DFCF]/50 text-center">
              <h2 className="text-xl font-bold text-[#020C04]">Dashboard Overview</h2>
              <p className="text-[#132A1A]/70">Analytics coming soon...</p>
            </div>
          } />

          {/* Orders Module */}
          <Route path={APP_ROUTES.DASHBOARD.ORDERS} element={
            <div className="p-8">Orders List Page Placeholder</div>
          } />
          <Route path={APP_ROUTES.DASHBOARD.ADD_ORDER} element={
            <div className="p-8">Add Order Page Placeholder</div>
          } />

          {/* Products Module */}
          <Route path={APP_ROUTES.DASHBOARD.PRODUCTS} element={
            <div className="p-8">Products List Page Placeholder</div>
          } />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}