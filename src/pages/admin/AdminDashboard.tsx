import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Map, AlertTriangle, Users, FileBarChart, LogOut, ArrowRight, Activity, Syringe, CloudRain } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

// Mock Data
const districtData = [
  { name: 'EKM', workers: 1400 },
  { name: 'TVM', workers: 850 },
  { name: 'TSR', workers: 700 },
  { name: 'KKD', workers: 600 },
  { name: 'MLP', workers: 550 },
  { name: 'KNR', workers: 400 },
];

const diseaseTrendData = [
  { week: 'W1', cases: 120 },
  { week: 'W2', cases: 145 },
  { week: 'W3', cases: 130 },
  { week: 'W4', cases: 210 }, // Speculated outbreak anomaly
  { week: 'W5', cases: 180 },
];

const originData = [
  { name: 'West Bengal', value: 45 },
  { name: 'Uttar Pradesh', value: 20 },
  { name: 'Assam', value: 15 },
  { name: 'Bihar', value: 10 },
  { name: 'Odisha', value: 10 },
];

const COLORS = ['#1B6CA8', '#F4A024', '#16A34A', '#8B5CF6', '#F43F5E'];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const logout = useAuthStore(state => state.logout);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Admin Header */}
      <header className="bg-textPrimary text-white shadow-sm border-b border-slate-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Activity className="h-6 w-6 text-accent" />
            <span className="font-heading font-bold text-xl tracking-tight">SwasthyaID Admin Center</span>
          </div>
          <div className="flex items-center space-x-6 text-sm font-medium">
            <span className="hidden md:inline px-3 py-1 bg-white/10 rounded-full">Kerala Dept of Health</span>
            <button onClick={handleLogout} className="text-slate-300 hover:text-white flex items-center space-x-1 transition-colors">
              <LogOut className="w-4 h-4" /> <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto p-4 md:p-8 space-y-6">
        {/* Outbreak Alert Banner */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="bg-danger/10 border border-danger/50 rounded-xl p-4 flex items-start sm:items-center space-x-4 max-w-full">
          <AlertTriangle className="text-danger w-8 h-8 flex-shrink-0" />
          <div className="flex-1">
            <h4 className="font-bold text-danger text-lg">AI Outbreak Alert: Elevated Dengue Cases</h4>
            <p className="text-sm text-danger/80 mt-1 sm:mt-0">The predictive model detected a 42% spike in Dengue and Viral Fever symptoms reported in Ernakulam district (Aluva sector) over the last 72 hours.</p>
          </div>
          <button className="hidden sm:inline-flex bg-danger text-white px-4 py-2 rounded-lg text-sm font-bold shadow hover:bg-danger/90 whitespace-nowrap">View Report File</button>
        </motion.div>

        {/* Global Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-primary">
            <CardHeader className="pb-2 pt-4 px-4 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-textMuted">Total Workers</CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <div className="text-3xl font-bold text-textPrimary">4.8M</div>
              <p className="text-xs text-success flex items-center font-bold mt-1"><ArrowRight className="w-3 h-3 -rotate-45 mr-1"/> +12% from last month</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-accent">
            <CardHeader className="pb-2 pt-4 px-4 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-textMuted">Health Records</CardTitle>
              <FileBarChart className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <div className="text-3xl font-bold text-textPrimary">12.5M</div>
              <p className="text-xs text-textMuted mt-1">Generated digitally</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-success">
            <CardHeader className="pb-2 pt-4 px-4 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-textMuted">Vaccine Coverage</CardTitle>
              <Syringe className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <div className="text-3xl font-bold text-textPrimary">84%</div>
              <p className="text-xs text-textMuted mt-1">Fully vaccinated (mandatory)</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-danger">
            <CardHeader className="pb-2 pt-4 px-4 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-textMuted">Active Disease Alerts</CardTitle>
              <CloudRain className="h-4 w-4 text-danger" />
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <div className="text-3xl font-bold text-danger">3</div>
              <p className="text-xs text-textMuted mt-1">EKM, TSR, KNR</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Disease Timeline Trend (Last 5 Weeks)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={diseaseTrendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--danger)" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="var(--danger)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="week" stroke="#64748B" fontSize={12} tickLine={false} />
                    <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="cases" stroke="var(--danger)" fillOpacity={1} fill="url(#colorCases)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Workers by District (Top 6)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={districtData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="name" stroke="#64748B" fontSize={12} tickLine={false} />
                    <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{fill: '#F8FAFC'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="workers" fill="var(--primary)" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle>Recent Outbreak Activity Log</CardTitle>
              <button className="text-sm font-medium text-primary hover:underline">Export CSV</button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-textMuted uppercase bg-slate-50 border-b">
                    <tr>
                      <th className="px-4 py-3">District</th>
                      <th className="px-4 py-3">Disease</th>
                      <th className="px-4 py-3 text-right">Reported Cases</th>
                      <th className="px-4 py-3">Severity</th>
                      <th className="px-4 py-3">Last Identified</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-medium">Ernakulam</td>
                      <td className="px-4 py-3">Dengue</td>
                      <td className="px-4 py-3 text-right font-mono font-bold text-danger">210</td>
                      <td className="px-4 py-3"><span className="px-2 py-1 bg-danger/10 text-danger rounded text-xs font-bold">HIGH</span></td>
                      <td className="px-4 py-3 text-textMuted">2 hours ago</td>
                    </tr>
                    <tr className="border-b hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-medium">Thrissur</td>
                      <td className="px-4 py-3">Viral Fever</td>
                      <td className="px-4 py-3 text-right font-mono">145</td>
                      <td className="px-4 py-3"><span className="px-2 py-1 bg-accent/10 text-accent rounded text-xs font-bold">MEDIUM</span></td>
                      <td className="px-4 py-3 text-textMuted">5 hours ago</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-medium">Kannur</td>
                      <td className="px-4 py-3">Typhoid</td>
                      <td className="px-4 py-3 text-right font-mono">34</td>
                      <td className="px-4 py-3"><span className="px-2 py-1 bg-success/10 text-success rounded text-xs font-bold">LOW</span></td>
                      <td className="px-4 py-3 text-textMuted">1 day ago</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
