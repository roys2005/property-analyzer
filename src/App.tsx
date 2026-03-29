/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Search, 
  LayoutDashboard, 
  Briefcase, 
  TrendingUp, 
  Settings, 
  LogOut
} from 'lucide-react';
import { AnimatePresence } from 'motion/react';

// --- Types ---
import { Property, CalculatorInputs, SavedDeal, UserSettings } from './types';

// --- Data ---
import { INITIAL_SAVED_DEALS } from './data/mockData';

// --- Components ---
import { SidebarItem } from './components/SidebarItem';
import { DiscoveryHub } from './components/views/DiscoveryHub';
import { UnderwritingLab } from './components/views/UnderwritingLab';
import { Portfolio } from './components/views/Portfolio';
import { SettingsView } from './components/views/SettingsView';

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState<'discovery' | 'lab' | 'portfolio' | 'settings'>('discovery');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [savedDeals, setSavedDeals] = useState<SavedDeal[]>(INITIAL_SAVED_DEALS);
  
  // User Settings with LocalStorage persistence
  const [userSettings, setUserSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('property_analyzer_settings');
    return saved ? JSON.parse(saved) : {
      name: 'Investor User',
      email: 'investor@example.com',
      defaultDownPayment: 20,
      defaultInterestRate: 6.5,
      maintenanceReserve: 5,
      currency: 'USD',
      darkMode: false
    };
  });

  const [inputs, setInputs] = useState<CalculatorInputs>({
    purchasePrice: 425000,
    downPaymentPercent: userSettings.defaultDownPayment,
    interestRate: userSettings.defaultInterestRate,
    term: 30,
    monthlyRent: 3200,
    taxes: 420,
    insurance: 110,
    hoa: 0,
    vacancyRate: 5,
    maintenanceReserve: userSettings.maintenanceReserve
  });

  // Persist settings to localStorage
  const handleSaveSettings = (newSettings: UserSettings) => {
    setUserSettings(newSettings);
    localStorage.setItem('property_analyzer_settings', JSON.stringify(newSettings));
  };

  // Handle property selection
  const handleAnalyze = (property: Property) => {
    setSelectedProperty(property);
    setInputs(prev => ({
      ...prev,
      purchasePrice: property.price,
      downPaymentPercent: userSettings.defaultDownPayment,
      interestRate: userSettings.defaultInterestRate,
      maintenanceReserve: userSettings.maintenanceReserve,
      monthlyRent: Math.round(property.price * 0.0075) // Rough estimate
    }));
    setActiveTab('lab');
  };

  // Financial Calculations
  const results = useMemo(() => {
    const downPayment = inputs.purchasePrice * (inputs.downPaymentPercent / 100);
    const principal = inputs.purchasePrice - downPayment;
    const monthlyRate = inputs.interestRate / 100 / 12;
    const totalMonths = inputs.term * 12;

    // Monthly Mortgage: M = P [ r(1+r)^n / ((1+r)^n - 1) ]
    const mortgage = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
    
    const monthlyExpenses = inputs.taxes + inputs.insurance + inputs.hoa + 
      (inputs.monthlyRent * (inputs.vacancyRate / 100)) + 
      (inputs.monthlyRent * (inputs.maintenanceReserve / 100));
    const cashFlow = inputs.monthlyRent - mortgage - monthlyExpenses;
    
    const annualNOI = (inputs.monthlyRent - monthlyExpenses) * 12;
    const capRate = (annualNOI / inputs.purchasePrice) * 100;
    
    const annualCashFlow = cashFlow * 12;
    const cocReturn = (annualCashFlow / downPayment) * 100;

    return {
      mortgage: Math.round(mortgage),
      cashFlow: cashFlow.toFixed(2),
      capRate: capRate.toFixed(1),
      cocReturn: cocReturn.toFixed(1),
      downPayment: Math.round(downPayment)
    };
  }, [inputs]);

  const saveToPortfolio = () => {
    if (!selectedProperty) return;
    const newDeal: SavedDeal = {
      ...selectedProperty,
      price: inputs.purchasePrice,
      cashFlow: parseFloat(results.cashFlow),
      capRate: parseFloat(results.capRate),
      cocReturn: parseFloat(results.cocReturn),
      maintenanceReserve: inputs.maintenanceReserve,
      status: 'High Priority'
    };
    setSavedDeals([newDeal, ...savedDeals]);
    setActiveTab('portfolio');
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white">
            <TrendingUp size={40} />
          </div>
          <span className="text-xl font-black tracking-tight text-slate-900">Property Analyzer</span>
        </div>

        <nav className="flex-1 space-y-1">
          <SidebarItem 
            icon={Search} 
            label="Discovery Hub" 
            active={activeTab === 'discovery'} 
            onClick={() => setActiveTab('discovery')} 
          />
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Underwriting Lab" 
            active={activeTab === 'lab'} 
            onClick={() => setActiveTab('lab')} 
          />
          <SidebarItem 
            icon={Briefcase} 
            label="Portfolio" 
            active={activeTab === 'portfolio'} 
            onClick={() => setActiveTab('portfolio')} 
          />
        </nav>

        <div className="pt-6 border-t border-slate-100 space-y-1">
          <SidebarItem 
            icon={Settings} 
            label="Settings" 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')} 
          />
          <SidebarItem icon={LogOut} label="Logout" active={false} onClick={() => {}} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'discovery' && (
            <DiscoveryHub onAnalyze={handleAnalyze} />
          )}

          {activeTab === 'lab' && (
            <UnderwritingLab 
              selectedProperty={selectedProperty} 
              inputs={inputs} 
              setInputs={setInputs} 
              results={results} 
              onSave={saveToPortfolio} 
            />
          )}

          {activeTab === 'portfolio' && (
            <Portfolio 
              savedDeals={savedDeals} 
              onAnalyze={handleAnalyze} 
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView 
              settings={userSettings} 
              onSave={handleSaveSettings} 
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
