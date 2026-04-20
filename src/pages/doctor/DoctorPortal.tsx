import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Search, User, FileText, Plus, LogOut, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export default function DoctorPortal() {
  const [searchQuery, setSearchQuery] = useState('');
  const [patientFound, setPatientFound] = useState(false);
  const [activeTab, setActiveTab] = useState('history');
  
  const navigate = useNavigate();
  const logout = useAuthStore(state => state.logout);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim().length >= 4) {
      setPatientFound(true);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Doctor Header */}
      <header className="bg-white border-b sticky top-0 z-10 w-full shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex flex-col">
              <span className="font-heading font-bold text-lg text-textPrimary leading-tight">Dr. Sarah Thomas</span>
              <span className="text-xs text-textMuted pb-1">General Physician • Govt Hospital Ernakulam</span>
            </div>
            <div className="px-2 py-1 bg-accent/10 border border-accent/20 text-accent text-xs font-bold rounded">GOVT</div>
          </div>
          <button onClick={handleLogout} className="text-textMuted hover:text-danger flex items-center space-x-1 text-sm transition-colors">
            <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <main className="flex-1 container mx-auto p-4 md:p-8">
        
        {/* Search Bar section */}
        <div className="max-w-2xl mx-auto mb-8">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-textMuted" />
              <Input 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Enter Worker's Health ID (e.g., MI3946)" 
                className="pl-10 h-12 text-lg font-mono uppercase tracking-wider shadow-sm"
              />
            </div>
            <Button type="submit" variant="accent" className="h-12 px-8 text-white">Search</Button>
          </form>
          {!patientFound && (
            <div className="mt-8 text-center text-textMuted">
              <p>Search for a patient using their SwasthyaID to view records or add a new consultation.</p>
            </div>
          )}
        </div>

        {/* Patient Profile View */}
        {patientFound && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-[300px_1fr] gap-6">
            
            {/* Left Sidebar: Patient Info */}
            <div className="space-y-4">
              <Card className="border-t-4 border-t-primary">
                <CardHeader className="pb-2">
                  <div className="w-16 h-16 bg-primary/10 text-primary flex items-center justify-center rounded-full mb-2"><User className="w-8 h-8" /></div>
                  <CardTitle className="text-xl">Mohammed Imran</CardTitle>
                  <p className="font-mono text-textMuted font-bold tracking-widest">{searchQuery.toUpperCase()}</p>
                </CardHeader>
                <CardContent className="text-sm space-y-2 mt-2">
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-textMuted">Age/Gender</span>
                    <span className="font-medium">32 / Male</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-textMuted">Blood Group</span>
                    <span className="font-medium text-danger">B+</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-textMuted">Origin</span>
                    <span className="font-medium">West Bengal</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-textMuted">Pref. Language</span>
                    <span className="font-medium">Bengali</span>
                  </div>
                </CardContent>
              </Card>

              {/* Navigation Menu */}
              <div className="flex flex-col space-y-1">
                <Button 
                  variant={activeTab === 'history' ? 'default' : 'ghost'} 
                  className={`justify-start ${activeTab === 'history' ? '' : 'text-textMuted'}`}
                  onClick={() => setActiveTab('history')}
                >
                  <FileText className="w-4 h-4 mr-2" /> Past Medical History
                </Button>
                <Button 
                  variant={activeTab === 'add' ? 'accent' : 'ghost'} 
                  className={`justify-start ${activeTab === 'add' ? 'text-white' : 'text-textMuted'}`}
                  onClick={() => setActiveTab('add')}
                >
                  <Plus className="w-4 h-4 mr-2" /> Add Consultation
                </Button>
              </div>
            </div>

            {/* Right Main Area */}
            <div>
              {activeTab === 'history' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-heading font-bold text-textPrimary">Medical Records</h3>
                  <Card>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between">
                        <CardTitle className="text-lg">Viral Fever</CardTitle>
                        <span className="text-sm text-textMuted">Oct 12, 2024</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm mb-2 text-textMuted">Govt Hospital Ernakulam • Dr. Anoop M</p>
                      <div className="bg-slate-50 p-3 rounded-md text-sm border">
                        <p className="font-medium mb-1">Prescription:</p>
                        <ul className="list-disc list-inside space-y-1 text-textMuted">
                          <li>Paracetamol 500mg - 1-1-1 (5 days)</li>
                          <li>Cetirizine 10mg - 0-0-1 (3 days)</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {activeTab === 'add' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <h3 className="text-xl font-heading font-bold text-textPrimary">New Consultation Note</h3>
                  <Card>
                    <CardContent className="p-6 space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Date</label>
                          <Input type="date" defaultValue={new Date().toISOString().split('T')[0]} />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Next Appointment</label>
                          <Input type="date" />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Diagnosis</label>
                        <Input type="text" placeholder="e.g. Acute Bronchitis" />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Symptoms Tracker</label>
                        <Input type="text" placeholder="e.g. Cough, Fever, Body ache (comma separated)" />
                      </div>

                      <div className="space-y-2 border-t pt-4">
                        <label className="text-sm font-medium flex justify-between">
                          <span>Prescription</span>
                          <button className="text-primary text-xs hover:underline flex items-center"><Plus className="w-3 h-3 mr-1"/> Add Medicine</button>
                        </label>
                        <div className="flex gap-2">
                          <Input type="text" placeholder="Drug Name" className="flex-2" />
                          <Input type="text" placeholder="Dosage" className="flex-1" />
                          <Input type="text" placeholder="Freq (1-0-1)" className="flex-1" />
                          <Input type="text" placeholder="Days" className="w-16" />
                        </div>
                      </div>

                      <div className="space-y-2 border-t pt-4">
                        <label className="text-sm font-medium">Additional Notes</label>
                        <textarea className="w-full flex min-h-[80px] rounded-md border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" placeholder="Rest advised..."></textarea>
                      </div>

                      <Button variant="accent" className="w-full text-white"><CheckCircle2 className="w-4 h-4 mr-2" /> Save Medical Record</Button>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
