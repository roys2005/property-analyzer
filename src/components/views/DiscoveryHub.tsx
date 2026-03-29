/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, Filter } from 'lucide-react';
import { motion } from 'motion/react';
import { PropertyCard } from '../PropertyCard';
import { Property } from '../../types';
import { MOCK_PROPERTIES } from '../../data/mockData';

interface DiscoveryHubProps {
  onAnalyze: (property: Property) => void;
}

export const DiscoveryHub = ({ onAnalyze }: DiscoveryHubProps) => (
  <motion.div
    key="discovery"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="max-w-6xl mx-auto"
  >
    <header className="text-center mb-12">
      <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-widest rounded-full mb-4">
        Investment Discovery Engine
      </span>
      <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">
        Find Your Next <span className="text-emerald-500 italic">High-Yield</span> Deal
      </h1>
      <p className="text-slate-500 max-w-2xl mx-auto text-lg">
        Enter an address, city, or zip code to find your next deal. Our engine analyzes thousands of listings to surface top investment opportunities.
      </p>
    </header>

    <div className="relative max-w-3xl mx-auto mb-16">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
        <Search size={20} />
      </div>
      <input 
        type="text" 
        placeholder="Search by address, city, or zip code..."
        className="w-full pl-12 pr-32 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all text-slate-700"
      />
      <div className="absolute right-2 inset-y-2 flex items-center gap-2">
        <button className="px-4 py-2 text-slate-500 hover:bg-slate-50 rounded-xl text-sm font-bold flex items-center gap-2">
          <Filter size={16} /> Filters
        </button>
        <button className="px-6 py-2 bg-emerald-500 text-white rounded-xl text-sm font-bold hover:bg-emerald-600 transition-colors">
          Search
        </button>
      </div>
    </div>

    <div className="flex items-center justify-between mb-8">
      <h2 className="text-2xl font-bold text-slate-900">Premium Listings</h2>
      <div className="flex items-center gap-4 text-sm">
        <span className="text-slate-400">SORT BY:</span>
        <select className="bg-transparent font-bold text-slate-700 outline-none cursor-pointer">
          <option>Projected ROI</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {MOCK_PROPERTIES.map(prop => (
        <PropertyCard key={prop.id} property={prop} onAnalyze={onAnalyze} />
      ))}
    </div>
  </motion.div>
);
