/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  User, 
  Settings2, 
  CreditCard, 
  Bell, 
  ShieldAlert, 
  CheckCircle2, 
  Moon, 
  Sun, 
  Globe 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserSettings } from '../../types';

interface SettingsViewProps {
  settings: UserSettings;
  onSave: (newSettings: UserSettings) => void;
}

export const SettingsView = ({ settings, onSave }: SettingsViewProps) => {
  const [localSettings, setLocalSettings] = useState<UserSettings>(settings);
  const [showToast, setShowToast] = useState(false);

  const handleSave = () => {
    onSave(localSettings);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-4xl mx-auto pb-20"
    >
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900 mb-2">Settings</h1>
          <p className="text-slate-500 text-lg">Manage your account, investment defaults, and preferences.</p>
        </div>
        <button 
          onClick={handleSave}
          className="px-8 py-3 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2"
        >
          Save Changes
        </button>
      </div>

      <div className="space-y-8">
        {/* Profile Section */}
        <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-8 border-b border-slate-100 pb-4">
            <User className="text-emerald-500" size={24} />
            <h2 className="text-xl font-bold text-slate-900">Profile Information</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
              <input 
                type="text" 
                value={localSettings.name}
                onChange={e => setLocalSettings({...localSettings, name: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-700"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
              <input 
                type="email" 
                value={localSettings.email}
                onChange={e => setLocalSettings({...localSettings, email: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-700"
              />
            </div>
          </div>
          <div className="mt-8">
            <button className="text-emerald-600 font-bold text-sm hover:underline flex items-center gap-2">
              Change Password
            </button>
          </div>
        </section>

        {/* Investment Defaults Section */}
        <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2 border-b border-slate-100 pb-4">
            <Settings2 className="text-emerald-500" size={24} />
            <h2 className="text-xl font-bold text-slate-900">Investment Defaults</h2>
          </div>
          <p className="text-slate-400 text-sm mb-8">
            These values will automatically pre-fill all new property analyses to save you time.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Default Down Payment (%)</label>
              <div className="relative">
                <span className="absolute left-4 inset-y-0 flex items-center text-slate-400">%</span>
                <input 
                  type="number" 
                  value={localSettings.defaultDownPayment}
                  onChange={e => setLocalSettings({...localSettings, defaultDownPayment: Number(e.target.value)})}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-slate-700"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Default Interest Rate (%)</label>
              <div className="relative">
                <span className="absolute left-4 inset-y-0 flex items-center text-slate-400">%</span>
                <input 
                  type="number" 
                  step="0.01"
                  value={localSettings.defaultInterestRate}
                  onChange={e => setLocalSettings({...localSettings, defaultInterestRate: Number(e.target.value)})}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-slate-700"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Maintenance Reserve (%)</label>
              <div className="relative">
                <span className="absolute left-4 inset-y-0 flex items-center text-slate-400">%</span>
                <input 
                  type="number" 
                  value={localSettings.maintenanceReserve}
                  onChange={e => setLocalSettings({...localSettings, maintenanceReserve: Number(e.target.value)})}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-slate-700"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Subscription Section */}
        <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-8 border-b border-slate-100 pb-4">
            <CreditCard className="text-emerald-500" size={24} />
            <h2 className="text-xl font-bold text-slate-900">Subscription Plan</h2>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between border border-slate-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-slate-400 border border-slate-200">
                <ShieldAlert size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Free Tier</h3>
                <p className="text-xs text-slate-500">Limited to 3 saved deals per month.</p>
              </div>
            </div>
            <button className="px-6 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors">
              Upgrade to Pro
            </button>
          </div>
        </section>

        {/* Preferences Section */}
        <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-8 border-b border-slate-100 pb-4">
            <Bell className="text-emerald-500" size={24} />
            <h2 className="text-xl font-bold text-slate-900">Preferences</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                  {localSettings.darkMode ? <Moon size={20} /> : <Sun size={20} />}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Dark Mode</h4>
                  <p className="text-xs text-slate-400">Switch between light and dark themes.</p>
                </div>
              </div>
              <button 
                onClick={() => setLocalSettings({...localSettings, darkMode: !localSettings.darkMode})}
                className={`w-12 h-6 rounded-full transition-all relative ${localSettings.darkMode ? 'bg-emerald-500' : 'bg-slate-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${localSettings.darkMode ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                  <Globe size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Currency</h4>
                  <p className="text-xs text-slate-400">Select your preferred currency.</p>
                </div>
              </div>
              <select 
                value={localSettings.currency}
                onChange={e => setLocalSettings({...localSettings, currency: e.target.value as any})}
                className="bg-slate-50 border border-slate-100 rounded-lg px-3 py-1 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
          </div>
        </section>

        {/* Danger Zone */}
        <section className="bg-red-50 p-8 rounded-3xl border border-red-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <ShieldAlert className="text-red-500" size={24} />
            <h2 className="text-xl font-bold text-red-900">Danger Zone</h2>
          </div>
          <p className="text-red-700 text-sm mb-6">
            Deleting your account will permanently remove all your saved deals, portfolio data, and settings. This action cannot be undone.
          </p>
          <button className="px-6 py-3 bg-white border border-red-200 text-red-600 rounded-xl text-sm font-bold hover:bg-red-50 transition-colors">
            Delete Account
          </button>
        </section>
      </div>

      {/* Success Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-10 right-10 bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 z-50 border border-slate-800"
          >
            <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
              <CheckCircle2 size={14} />
            </div>
            <span className="font-bold text-sm">Settings saved successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
