/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Save, Briefcase, TrendingUp, LayoutDashboard, Filter, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SavedDeal, Property } from '../../types';

interface PortfolioProps {
  savedDeals: SavedDeal[];
  onAnalyze: (property: Property) => void;
}

export const Portfolio = ({ savedDeals, onAnalyze }: PortfolioProps) => (
  <motion.div
    key="portfolio"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="max-w-7xl mx-auto"
  >
    <div className="flex items-center justify-between mb-12">
      <div>
        <h1 className="text-4xl font-black text-slate-900 mb-2">Investor Portfolio</h1>
        <p className="text-slate-500">Advanced performance tracking for your high-priority acquisitions.</p>
      </div>
      <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors">
        <Save size={20} /> Export Model
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Portfolio AUM</p>
          <Briefcase className="text-emerald-500" size={16} />
        </div>
        <div className="flex items-end gap-2">
          <span className="text-3xl font-black text-slate-900">$2.24M</span>
          <span className="text-xs font-bold text-emerald-500 mb-1">+4.2%</span>
        </div>
      </div>
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Avg. Internal Rate of Return</p>
          <TrendingUp className="text-emerald-500" size={16} />
        </div>
        <div className="flex items-end gap-2">
          <span className="text-3xl font-black text-slate-900">15.42%</span>
          <span className="text-xs font-bold text-emerald-500 mb-1">+0.8%</span>
        </div>
      </div>
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Pipeline</p>
          <LayoutDashboard className="text-emerald-500" size={16} />
        </div>
        <div className="flex items-end gap-2">
          <span className="text-3xl font-black text-slate-900">12 Deals</span>
          <span className="text-xs font-bold text-slate-400 mb-1 italic">Underwriting</span>
        </div>
      </div>
    </div>

    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-lg font-bold">Saved Deals Portfolio</h3>
        <button className="flex items-center gap-2 text-sm font-bold text-slate-500">
          <Filter size={16} /> Filters
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <th className="px-6 py-4">Property Address</th>
              <th className="px-6 py-4">Acquisition Price</th>
              <th className="px-6 py-4">Cash Flow</th>
              <th className="px-6 py-4">Cap Rate</th>
              <th className="px-6 py-4">Projected ROI</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {savedDeals.map((deal, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0">
                      <img src={deal.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{deal.address}</p>
                      <p className="text-xs text-slate-400">{deal.city}, {deal.state}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 font-bold text-slate-700">${deal.price.toLocaleString()}</td>
                <td className="px-6 py-4 font-bold text-slate-700">${deal.cashFlow.toLocaleString()}</td>
                <td className="px-6 py-4 font-bold text-slate-700">{deal.capRate}%</td>
                <td className="px-6 py-4">
                  <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded text-xs">
                    {deal.cocReturn}%
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest ${
                    deal.status === 'High Priority' ? 'bg-emerald-500 text-white' : 
                    deal.status === 'Under Contract' ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {deal.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => onAnalyze(deal)}
                    className="p-2 text-slate-400 hover:text-emerald-500 transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </motion.div>
);
