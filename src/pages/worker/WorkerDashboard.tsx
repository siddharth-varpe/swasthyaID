import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { User, FileText, Syringe, MapPin, MessageSquareHeart, HeartPulse } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WorkerDashboard() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'records', label: 'Medical History', icon: FileText },
    { id: 'vaccinations', label: 'Vaccinations', icon: Syringe },
    { id: 'hospitals', label: 'Nearby Hospitals', icon: MapPin },
    { id: 'chat', label: 'AI Assistant', icon: MessageSquareHeart },
  ];

  return (
    <div className="min-h-screen bg-background border-t-4 border-t-primary">
      {/* Mobile-friendly Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <HeartPulse className="h-6 w-6 text-primary" />
            <span className="font-heading font-bold text-lg text-textPrimary tracking-tight">SwasthyaID Worker</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-accent/20 text-accent font-bold rounded-full flex items-center justify-center">MI</div>
          </div>
        </div>
      </header>

      <div className="container mx-auto flex flex-col md:flex-row pb-20 md:pb-0">
        {/* Desktop Sidebar / Mobile Bottom Nav */}
        <nav className="md:w-64 fixed bottom-0 left-0 right-0 md:relative md:flex-shrink-0 bg-white border-t md:border-t-0 md:border-r z-10 md:h-[calc(100vh-4rem)]">
          <ul className="flex md:flex-col justify-around md:justify-start p-2 md:p-4 gap-1 md:gap-2">
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <li key={tab.id} className="flex-1 md:flex-none">
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col md:flex-row items-center justify-center md:justify-start w-full p-2 md:px-4 md:py-3 rounded-lg transition-colors ${isActive ? 'text-primary bg-primary/10 font-medium' : 'text-textMuted hover:bg-slate-50 hover:text-textPrimary'}`}
                  >
                    <Icon className={`w-6 h-6 md:w-5 md:h-5 md:mr-3 ${isActive ? 'text-primary' : ''}`} />
                    <span className={`text-[10px] md:text-sm mt-1 md:mt-0 ${isActive ? 'text-primary font-bold' : ''}`}>{tab.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto h-[calc(100vh-4rem)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'profile' && (
                <div className="space-y-6 max-w-3xl">
                  <h2 className="text-2xl font-heading font-bold text-textPrimary mb-4">My Health Profile</h2>
                  <div className="w-full bg-gradient-hero text-white rounded-xl p-6 shadow-soft relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-20"><HeartPulse className="w-24 h-24" /></div>
                    <p className="text-xs text-blue-200 mb-1">State of Kerala Digital Health</p>
                    <h4 className="text-2xl font-bold tracking-widest font-mono mb-4">MI3946</h4>
                    <p className="font-bold text-xl">Mohammed Imran</p>
                    <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-blue-100 border-t border-blue-400/30 pt-4">
                      <div><span className="block text-blue-200 text-xs">DOB</span>1992-05-14</div>
                      <div><span className="block text-blue-200 text-xs">Blood Group</span>B+</div>
                      <div><span className="block text-blue-200 text-xs">District</span>Ernakulam</div>
                      <div><span className="block text-blue-200 text-xs">Origin</span>West Bengal</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-textMuted">Total Visits</CardTitle><div className="text-3xl font-bold text-primary">3</div></CardHeader></Card>
                    <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-textMuted">Vaccines Taken</CardTitle><div className="text-3xl font-bold text-success">4</div></CardHeader></Card>
                    <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-textMuted">Pending Tasks</CardTitle><div className="text-3xl font-bold text-accent">1</div></CardHeader></Card>
                  </div>
                </div>
              )}

              {activeTab === 'records' && (
                <div className="space-y-6 max-w-4xl">
                  <h2 className="text-2xl font-heading font-bold text-textPrimary mb-4">Medical History</h2>
                  
                  {/* Timeline representation */}
                  <div className="relative pl-6 space-y-8 border-l-2 border-border ml-2">
                    <div className="relative">
                      <div className="absolute w-4 h-4 rounded-full bg-primary -left-[33px] top-1 border-4 border-white shadow-sm"></div>
                      <Card className="hover:-translate-y-1 transition-transform">
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <CardTitle className="text-lg">Viral Fever</CardTitle>
                              <p className="text-sm text-textMuted">Oct 12, 2024</p>
                            </div>
                            <div className="px-2 py-1 bg-blue-50 text-primary text-xs font-medium rounded">Govt Hospital Ernakulam</div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-textPrimary mb-3">Prescription: Paracetamol 500mg (1-1-1) for 5 days.</p>
                          <button className="text-sm text-primary flex items-center font-medium hover:underline">
                            <MessageSquareHeart className="w-4 h-4 mr-1" /> Ask AI to Summarize
                          </button>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="relative">
                      <div className="absolute w-4 h-4 rounded-full bg-slate-300 -left-[33px] top-1 border-4 border-white shadow-sm"></div>
                      <Card>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <CardTitle className="text-lg flex items-center">Skin Allergy</CardTitle>
                              <p className="text-sm text-textMuted">Jun 05, 2024</p>
                            </div>
                            <div className="px-2 py-1 bg-orange-50 text-orange-600 text-xs font-medium rounded">Private Clinic</div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-textPrimary">Prescription: Cetirizine 10mg (0-0-1) for 3 days.</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'vaccinations' && (
                <div className="space-y-6 max-w-3xl">
                  <h2 className="text-2xl font-heading font-bold text-textPrimary mb-4">Vaccination Record</h2>
                  <Card>
                    <div className="divide-y">
                      <div className="p-4 flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center text-success"><Syringe className="w-5 h-5"/></div>
                          <div><p className="font-medium">COVID-19 (Covishield)</p><p className="text-sm text-textMuted">Dose 2 • Nov 2021</p></div>
                        </div>
                        <div className="px-3 py-1 bg-success/10 text-success rounded-full text-xs font-bold">Completed</div>
                      </div>
                      <div className="p-4 flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent"><Syringe className="w-5 h-5"/></div>
                          <div><p className="font-medium">Hepatitis B</p><p className="text-sm text-textMuted">Dose 3 • Due soon</p></div>
                        </div>
                        <div className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-bold">Due Nov 2024</div>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {activeTab === 'hospitals' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-heading font-bold text-textPrimary mb-4">Nearby Hospitals</h2>
                  <div className="h-96 w-full bg-slate-100 rounded-xl border flex items-center justify-center text-textMuted">
                    <p>Google Maps / Leaflet integration placeholder</p>
                  </div>
                </div>
              )}

              {activeTab === 'chat' && (
                <div className="space-y-4 max-w-2xl h-[calc(100vh-14rem)] flex flex-col">
                  <h2 className="text-2xl font-heading font-bold text-textPrimary mb-2 flex items-center">
                    <MessageSquareHeart className="w-6 h-6 mr-2 text-primary" /> Swasthya AI Assistant
                  </h2>
                  <Card className="flex-1 flex flex-col">
                    <div className="flex-1 p-4 overflow-y-auto space-y-4">
                      {/* Chat messages */}
                      <div className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mr-3 flex-shrink-0 text-primary font-bold text-xs">AI</div>
                        <div className="bg-slate-100 rounded-lg p-3 text-sm text-textPrimary rounded-tl-none">Hello Mohammed! I am your AI health assistant. I can answer questions about your records, prescriptions, and explain medical terms in your preferred language. How can I help you today?</div>
                      </div>
                    </div>
                    <div className="p-3 border-t bg-slate-50">
                      <div className="flex gap-2">
                        <input type="text" className="flex-1 border rounded-full px-4 h-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="Type your question..." />
                        <button className="h-10 w-10 bg-primary text-white flex justify-center items-center rounded-full hover:bg-primary-light">
                           <span className="material-icons text-sm">Send</span>
                        </button>
                      </div>
                    </div>
                  </Card>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
