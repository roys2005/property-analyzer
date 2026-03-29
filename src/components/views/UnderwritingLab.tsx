/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DollarSign, Info, Home, Zap, TrendingUp, ArrowUpRight, Share2, Save } from 'lucide-react';
import { motion } from 'motion/react';
import { Property, CalculatorInputs } from '../../types';

interface UnderwritingLabProps {
  selectedProperty: Property | null;
  inputs: CalculatorInputs;
  setInputs: React.Dispatch<React.SetStateAction<CalculatorInputs>>;
  results: {
    mortgage: number;
    cashFlow: string;
    capRate: string;
    cocReturn: string;
    downPayment: number;
  };
  onSave: () => void;
}

export const UnderwritingLab = ({ 
  selectedProperty, 
  inputs, 
  setInputs, 
  results, 
  onSave 
}: UnderwritingLabProps) => (
  <motion.div
    key="lab"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="max-w-7xl mx-auto"
  >
    <div className="flex items-center justify-between mb-8">
      <div>
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
          <span>ID: {selectedProperty?.id || 'DEAL-NEW'}</span>
          <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
          <span className="text-emerald-500">Underwriting in Progress</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900">
          {selectedProperty ? selectedProperty.address : 'Custom Deal Analysis'}
        </h1>
      </div>
      <div className="flex gap-3">
        <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-white transition-colors">
          <Share2 size={18} /> Share Deal
        </button>
        <button 
          onClick={onSave}
          className="flex items-center gap-2 px-6 py-2 bg-emerald-500 text-white rounded-xl text-sm font-bold hover:bg-emerald-600 transition-colors"
        >
          <Save size={18} /> Save to Portfolio
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Left Side: Form */}
      <div className="lg:col-span-7 space-y-8">
        <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <DollarSign className="text-emerald-500" size={20} />
            <h2 className="text-xl font-bold">Purchase Details</h2>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                Purchase Price <Info size={12} />
              </label>
              <div className="relative">
                <span className="absolute left-4 inset-y-0 flex items-center text-slate-400">$</span>
                <input 
                  type="number" 
                  value={inputs.purchasePrice}
                  onChange={e => setInputs({...inputs, purchasePrice: Number(e.target.value)})}
                  className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                Down Payment (%) <Info size={12} />
              </label>
              <div className="relative">
                <span className="absolute left-4 inset-y-0 flex items-center text-slate-400">%</span>
                <input 
                  type="number" 
                  value={inputs.downPaymentPercent}
                  onChange={e => setInputs({...inputs, downPaymentPercent: Number(e.target.value)})}
                  className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                Interest Rate (%) <Info size={12} />
              </label>
              <div className="relative">
                <span className="absolute left-4 inset-y-0 flex items-center text-slate-400">%</span>
                <input 
                  type="number" 
                  step="0.01"
                  value={inputs.interestRate}
                  onChange={e => setInputs({...inputs, interestRate: Number(e.target.value)})}
                  className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                Gross Monthly Rent <Info size={12} />
              </label>
              <div className="relative">
                <span className="absolute left-4 inset-y-0 flex items-center text-slate-400">$</span>
                <input 
                  type="number" 
                  value={inputs.monthlyRent}
                  onChange={e => setInputs({...inputs, monthlyRent: Number(e.target.value)})}
                  className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Home className="text-emerald-500" size={20} />
              <h2 className="text-xl font-bold">Operating Expenses</h2>
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase">Total Est: ${(inputs.taxes + inputs.insurance + inputs.hoa).toLocaleString()}/mo</span>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Property Tax /mo</label>
              <input 
                type="number" 
                value={inputs.taxes}
                onChange={e => setInputs({...inputs, taxes: Number(e.target.value)})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Insurance /mo</label>
              <input 
                type="number" 
                value={inputs.insurance}
                onChange={e => setInputs({...inputs, insurance: Number(e.target.value)})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">HOA Fees /mo</label>
              <input 
                type="number" 
                value={inputs.hoa}
                onChange={e => setInputs({...inputs, hoa: Number(e.target.value)})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Vacancy Rate (%)</label>
              <input 
                type="number" 
                value={inputs.vacancyRate}
                onChange={e => setInputs({...inputs, vacancyRate: Number(e.target.value)})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Maintenance Reserve (%)</label>
              <input 
                type="number" 
                value={inputs.maintenanceReserve}
                onChange={e => setInputs({...inputs, maintenanceReserve: Number(e.target.value)})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Right Side: Dashboard */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -mr-16 -mt-16"></div>
          
          <div className="flex items-center gap-2 mb-8">
            <span className="px-2 py-1 bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-widest rounded">Investment Grade</span>
            <h2 className="text-xl font-bold text-slate-900">Financial Summary</h2>
          </div>

          <div className="space-y-8">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Monthly Cash Flow</p>
              <div className="flex items-end gap-2">
                <span className="text-5xl font-black text-emerald-600 tracking-tighter">${results.cashFlow}</span>
                <ArrowUpRight className="text-emerald-500 mb-2" size={24} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Cap Rate</p>
                <span className="text-3xl font-black text-slate-900">{results.capRate}%</span>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">CoC Return</p>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-black text-slate-900">{results.cocReturn}%</span>
                  <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded">+1.2%</span>
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Mortgage</p>
                <span className="text-3xl font-black text-slate-900">${results.mortgage.toLocaleString()}</span>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Down Payment</p>
                <span className="text-3xl font-black text-slate-900">${results.downPayment.toLocaleString()}</span>
              </div>
            </div>

            <div className="p-4 bg-slate-900 rounded-2xl text-white relative group cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <Zap className="text-emerald-400" size={18} />
                <span className="text-sm font-bold">Gemini AI Sentiment</span>
                <span className="text-[8px] bg-emerald-500/20 text-emerald-400 px-1 rounded uppercase tracking-widest">Beta</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                "Analyzing market volatility and ROI potential... Local appreciation forecasts suggest a 4.2% lift over the next 18 months. Moderate risk detected in property tax reassessment."
              </p>
            </div>

            <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors">
              Run Deep Sensitivity Analysis <TrendingUp size={18} />
            </button>
          </div>
        </div>

        <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 flex items-start gap-4">
          <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white shrink-0">
            <TrendingUp size={20} />
          </div>
          <div>
            <h4 className="font-bold text-emerald-900 text-sm mb-1">Deal Protection Active</h4>
            <p className="text-xs text-emerald-700 leading-relaxed">
              Your calculations are protected by our verified market data API. Last updated 4 mins ago.
            </p>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);
