import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../../components/ui/card';
import { HeartPulse, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WorkerRegister() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    aadhaar: '',
    name: '',
    phone: '',
    dob: '',
    gender: '',
    bloodGroup: '',
    stateOrigin: '',
    district: '',
    employer: '',
    workType: '',
    language: 'ml', // Default Malayalam
  });

  const updateForm = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 5));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const healthIdPreview = `${formData.name.substring(0, 2).toUpperCase() || 'XX'}${formData.aadhaar.slice(-4) || '0000'}`;

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Aadhaar Last 4 Digits</label>
              <Input 
                type="text" maxLength={4} placeholder="e.g. 3946" 
                value={formData.aadhaar} onChange={e => updateForm('aadhaar', e.target.value)}
                className="font-mono tracking-widest text-lg"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Full Name (As per Aadhaar)</label>
              <Input 
                type="text" placeholder="e.g. Mohammed Imran" 
                value={formData.name} onChange={e => updateForm('name', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone Number</label>
              <div className="flex">
                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-border bg-slate-50 text-textMuted sm:text-sm">+91</span>
                <Input type="tel" placeholder="9876543210" className="rounded-l-none" value={formData.phone} onChange={e => updateForm('phone', e.target.value)} />
              </div>
            </div>
            {formData.name.length >= 2 && formData.aadhaar.length === 4 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-4 bg-primary/10 rounded-lg text-center border border-primary/20">
                <p className="text-sm text-primary font-medium mb-1">Your SwasthyaID Preview</p>
                <p className="text-2xl font-mono font-bold tracking-widest text-primary">{healthIdPreview}</p>
              </motion.div>
            )}
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Date of Birth</label>
                <Input type="date" value={formData.dob} onChange={e => updateForm('dob', e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Blood Group</label>
                <select 
                  className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                  value={formData.bloodGroup} onChange={e => updateForm('bloodGroup', e.target.value)}
                >
                  <option value="">Select</option>
                  <option value="A+">A+</option><option value="A-">A-</option>
                  <option value="B+">B+</option><option value="B-">B-</option>
                  <option value="AB+">AB+</option><option value="AB-">AB-</option>
                  <option value="O+">O+</option><option value="O-">O-</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Gender</label>
              <select 
                className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                value={formData.gender} onChange={e => updateForm('gender', e.target.value)}
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">State of Origin</label>
              <select 
                className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                value={formData.stateOrigin} onChange={e => updateForm('stateOrigin', e.target.value)}
              >
                <option value="">Select State</option>
                <option value="West Bengal">West Bengal</option>
                <option value="Assam">Assam</option>
                <option value="Uttar Pradesh">Uttar Pradesh</option>
                <option value="Bihar">Bihar</option>
                <option value="Odisha">Odisha</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Current District in Kerala</label>
              <select 
                className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                value={formData.district} onChange={e => updateForm('district', e.target.value)}
              >
                <option value="">Select District</option>
                <option value="Ernakulam">Ernakulam</option>
                <option value="Thiruvananthapuram">Thiruvananthapuram</option>
                <option value="Kozhikode">Kozhikode</option>
                <option value="Thrissur">Thrissur</option>
                <option value="Malappuram">Malappuram</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Employer / Contractor Name</label>
              <Input type="text" placeholder="Name of person you work for" value={formData.employer} onChange={e => updateForm('employer', e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Type of Work</label>
              <select 
                className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                value={formData.workType} onChange={e => updateForm('workType', e.target.value)}
              >
                <option value="">Select Occupation</option>
                <option value="Construction">Construction</option>
                <option value="Agriculture">Agriculture</option>
                <option value="Hospitality">Hospitality / Restaurant</option>
                <option value="Factory">Factory / Manufacturing</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Select your preferred language</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'ml', name: 'Malayalam (മലയാളം)' },
                  { id: 'hi', name: 'Hindi (हिंदी)' },
                  { id: 'bn', name: 'Bengali (বাংলা)' },
                  { id: 'ta', name: 'Tamil (தமிழ்)' },
                  { id: 'te', name: 'Telugu (తెలుగు)' },
                  { id: 'kn', name: 'Kannada (ಕನ್ನಡ)' },
                  { id: 'en', name: 'English' }
                ].map((lang) => (
                  <div 
                    key={lang.id}
                    onClick={() => updateForm('language', lang.id)}
                    className={`cursor-pointer rounded-lg border p-3 flex items-center justify-between transition-colors ${formData.language === lang.id ? 'border-primary bg-primary/5' : 'border-border hover:bg-slate-50'}`}
                  >
                    <span className="text-sm font-medium">{lang.name}</span>
                    {formData.language === lang.id && <CheckCircle2 className="w-5 h-5 text-primary" />}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-4 bg-slate-50 rounded-lg border border-border space-y-2 text-sm">
              <p><strong>Name:</strong> {formData.name}</p>
              <p><strong>SwasthyaID:</strong> {healthIdPreview}</p>
              <p><strong>Phone:</strong> +91 {formData.phone}</p>
            </div>
          </div>
        );
      case 5:
        return (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center justify-center py-6 text-center">
            <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-success" />
            </div>
            <h3 className="text-2xl font-bold text-textPrimary mb-2">Registration Complete!</h3>
            <p className="text-textMuted mb-6">Your SwasthyaID has been generated successfully.</p>
            
            <div className="w-full max-w-sm bg-gradient-hero text-white rounded-xl p-6 shadow-soft relative overflow-hidden mb-6 text-left">
              <div className="absolute top-0 right-0 p-4 opacity-20"><HeartPulse className="w-16 h-16" /></div>
              <p className="text-xs text-blue-200 mb-1">State of Kerala Digital Health</p>
              <h4 className="text-xl font-bold tracking-widest font-mono mb-4">{healthIdPreview}</h4>
              <p className="font-bold text-lg">{formData.name}</p>
              <p className="text-sm text-blue-100 mt-1">DOB: {formData.dob || 'N/A'}</p>
              <p className="text-sm text-blue-100 mt-1">Blood: {formData.bloodGroup || 'N/A'}</p>
            </div>
            
            <Button className="w-full" onClick={() => navigate('/worker/login')}>Go to Login</Button>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background border-t-4 border-t-primary flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="absolute top-4 left-4">
        <Link to="/" className="flex items-center text-sm font-medium text-textMuted hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
        </Link>
      </div>
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="text-center text-3xl font-heading font-extrabold text-textPrimary">Create SwasthyaID</h2>
        <p className="mt-2 text-center text-sm text-textMuted font-body cursor-default">Register to track your health records digitally</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card>
          <CardHeader className="pb-4">
            {step < 5 && (
              <div className="mb-4 flex items-center justify-between">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex-1 flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= i ? 'bg-primary text-white' : 'bg-slate-100 text-textMuted'}`}>
                      {i}
                    </div>
                    {i < 4 && <div className={`flex-1 h-1 mx-1 rounded-full ${step > i ? 'bg-primary' : 'bg-slate-100'}`} />}
                  </div>
                ))}
              </div>
            )}
            {step === 1 && <CardTitle>Identity Check</CardTitle>}
            {step === 2 && <CardTitle>Personal Info</CardTitle>}
            {step === 3 && <CardTitle>Work & Location</CardTitle>}
            {step === 4 && <CardTitle>Language & Review</CardTitle>}
          </CardHeader>
          <CardContent>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {renderStepContent()}
              </motion.div>
            </AnimatePresence>
          </CardContent>
          {step < 5 && (
            <CardFooter className="flex justify-between pt-2">
              <Button type="button" variant="ghost" onClick={prevStep} disabled={step === 1}>Back</Button>
              <Button type="button" onClick={nextStep}>{step === 4 ? 'Create ID' : 'Next'}</Button>
            </CardFooter>
          )}
        </Card>
      </div>
    </div>
  );
}
