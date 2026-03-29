/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Bed, Bath, Square, TrendingUp, ChevronRight } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onAnalyze: (p: Property) => void;
  key?: string | number;
}

export const PropertyCard = ({ property, onAnalyze }: PropertyCardProps) => (
  <div className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
    <div className="relative h-48 overflow-hidden">
      <img 
        src={property.image} 
        alt={property.address} 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-slate-700">
        {property.type}
      </div>
      <div className="absolute top-3 right-3 bg-emerald-500 text-white px-2 py-1 rounded text-xs font-bold">
        ${property.price.toLocaleString()}
      </div>
    </div>
    <div className="p-4">
      <div className="flex items-start gap-1 text-slate-400 mb-1">
        <MapPin size={14} className="mt-0.5" />
        <span className="text-xs font-medium uppercase tracking-tight">{property.city}, {property.state}</span>
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-4">{property.address}</h3>
      
      <div className="grid grid-cols-3 gap-2 mb-6">
        <div className="flex flex-col items-center p-2 bg-slate-50 rounded-lg">
          <Bed size={14} className="text-slate-400 mb-1" />
          <span className="text-xs font-bold text-slate-700">{property.beds}</span>
          <span className="text-[10px] text-slate-400 uppercase">Beds</span>
        </div>
        <div className="flex flex-col items-center p-2 bg-slate-50 rounded-lg">
          <Bath size={14} className="text-slate-400 mb-1" />
          <span className="text-xs font-bold text-slate-700">{property.baths}</span>
          <span className="text-[10px] text-slate-400 uppercase">Baths</span>
        </div>
        <div className="flex flex-col items-center p-2 bg-slate-50 rounded-lg">
          <Square size={14} className="text-slate-400 mb-1" />
          <span className="text-xs font-bold text-slate-700">{property.sqft.toLocaleString()}</span>
          <span className="text-[10px] text-slate-400 uppercase">Sqft</span>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1 text-emerald-600">
          <TrendingUp size={14} />
          <span className="text-xs font-bold uppercase tracking-wider">Est. Yield</span>
        </div>
        <span className="text-sm font-bold text-emerald-600">{property.estYield}%</span>
      </div>

      <button 
        onClick={() => onAnalyze(property)}
        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 rounded-lg font-bold text-sm transition-colors flex items-center justify-center gap-2"
      >
        Analyze ROI <ChevronRight size={16} />
      </button>
    </div>
  </div>
);
