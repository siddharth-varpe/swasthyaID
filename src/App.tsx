import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Landing from './pages/Landing';
import WorkerLogin from './pages/worker/WorkerLogin';
import WorkerRegister from './pages/worker/WorkerRegister';
import WorkerDashboard from './pages/worker/WorkerDashboard';
import DoctorLogin from './pages/doctor/DoctorLogin';
import DoctorPortal from './pages/doctor/DoctorPortal';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/worker/login" element={<WorkerLogin />} />
          <Route path="/worker/register" element={<WorkerRegister />} />
          <Route path="/worker/dashboard" element={<WorkerDashboard />} />
          <Route path="/doctor/login" element={<DoctorLogin />} />
          <Route path="/doctor/portal" element={<DoctorPortal />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
