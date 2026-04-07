import React from 'react';
import DashboardLayout from './DashboardLayout';
import { ChevronLeftIcon, ChevronRightIcon, CalendarDaysIcon, ClockIcon } from '@heroicons/react/24/outline';

export default function Schedule() {
  return (
    <DashboardLayout>
      <div className="p-8 pb-12 w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Academic Schedule</h1>
            <p className="text-slate-500 mt-1">Manage your teaching availability and lesson plan.</p>
          </div>
          <button className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-primary/20 hover:scale-[0.98] transition-all flex items-center gap-2">
            <CalendarDaysIcon className="w-5 h-5" />
            Set Availability
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Main Calendar View */}
          <div className="col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-slate-50">
            {/* Calendar Header Controls */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-900">October 14 – 20, 2024</h2>
              <div className="flex items-center gap-2">
                <button className="p-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition">
                  <ChevronLeftIcon className="w-4 h-4" />
                </button>
                <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium text-sm rounded-lg hover:bg-slate-50 transition">
                  Today
                </button>
                <button className="p-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition">
                  <ChevronRightIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Weekly Header row */}
            <div className="grid grid-cols-7 gap-4 mb-4">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                <div key={day} className="text-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{day}</span>
                  <div className={`mt-1 h-10 w-10 mx-auto flex items-center justify-center rounded-xl font-bold text-sm ${idx === 2 ? 'bg-primary text-white shadow-md' : 'text-slate-700'}`}>
                    {14 + idx}
                  </div>
                </div>
              ))}
            </div>

            {/* Mock Calendar Grid / Slots */}
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-16 text-right text-xs font-bold text-slate-400 uppercase pt-2">09:00</div>
                <div className="flex-1 bg-surface rounded-2xl h-16 border-dashed border-2 border-slate-200 flex items-center justify-center">
                  <span className="text-slate-400 text-sm font-medium">Available</span>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-16 text-right text-xs font-bold text-slate-400 uppercase pt-2">10:00</div>
                <div className="flex-1 bg-blue-50 border border-blue-100 rounded-2xl p-3 flex justify-between items-center group cursor-pointer hover:shadow-md transition">
                  <div>
                    <h4 className="font-bold text-blue-900">Advanced Physics</h4>
                    <p className="text-sm text-blue-700">Marco Rossi</p>
                  </div>
                  <div className="bg-white/50 px-2 py-1 rounded text-xs font-bold text-blue-600">Online</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-16 text-right text-xs font-bold text-slate-400 uppercase pt-2">11:30</div>
                <div className="flex-1 bg-slate-100 rounded-2xl p-3 flex justify-center items-center">
                  <span className="text-slate-500 font-bold text-sm">Blocked</span>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-16 text-right text-xs font-bold text-slate-400 uppercase pt-2">13:00</div>
                <div className="flex-1 bg-emerald-50 border border-emerald-100 rounded-2xl p-3 flex justify-between items-center group cursor-pointer hover:shadow-md transition">
                  <div>
                    <h4 className="font-bold text-emerald-900">Organic Chemistry</h4>
                    <p className="text-sm text-emerald-700">Elena Gilbert</p>
                  </div>
                  <div className="bg-white/50 px-2 py-1 rounded text-xs font-bold text-emerald-600">Online</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-16 text-right text-xs font-bold text-slate-400 uppercase pt-2">15:00</div>
                <div className="flex-1 bg-purple-50 border border-purple-100 rounded-2xl p-3 flex justify-between items-center group cursor-pointer hover:shadow-md transition">
                  <div>
                    <h4 className="font-bold text-purple-900">Bio-Tech Pre-Read</h4>
                    <p className="text-sm text-purple-700">Bonnie B.</p>
                  </div>
                  <div className="bg-white/50 px-2 py-1 rounded text-xs font-bold text-purple-600">Review</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar Timeline */}
          <div className="bg-surface-variant/30 rounded-3xl p-6 shadow-inner border border-slate-100 h-full">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Today's Sessions</h2>
            
            <div className="space-y-6">
              {/* Session 1 */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-50 hover:border-primary/30 transition cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-slate-900">Stefan Salvatore</h4>
                  <span className="px-2 py-1 bg-emerald-50 text-emerald-700 text-[10px] uppercase font-bold rounded">Confirmed</span>
                </div>
                <p className="text-sm text-slate-500 mb-3">Pure Math • Practice Let #4</p>
                <div className="flex items-center gap-2 text-slate-600">
                  <ClockIcon className="w-4 h-4" />
                  <span className="text-xs font-medium">01:00 PM – 02:20 PM</span>
                </div>
              </div>

              {/* Session 2 */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-50 hover:border-primary/30 transition cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-slate-900">Elena Gilbert</h4>
                  <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] uppercase font-bold rounded">Next</span>
                </div>
                <p className="text-sm text-slate-500 mb-3">Organic Chem • Basics Review</p>
                <div className="flex items-center gap-2 text-slate-600">
                  <ClockIcon className="w-4 h-4" />
                  <span className="text-xs font-medium">10:00 AM – 11:30 AM</span>
                </div>
              </div>
            </div>

            {/* Quick Action Footer */}
            <div className="mt-8 bg-blue-50/50 p-4 rounded-2xl border border-blue-100 text-center">
              <h4 className="font-bold text-blue-900 mb-1">Manage Availability</h4>
              <p className="text-xs text-blue-700/80 mb-3 leading-relaxed">Update your working hours or set vacation blocks for the upcoming month.</p>
              <button className="w-full bg-white text-primary border border-primary/20 py-2 rounded-xl text-sm font-bold shadow-sm hover:shadow transition">
                Open Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
