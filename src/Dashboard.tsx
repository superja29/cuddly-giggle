import React from 'react';
import DashboardLayout from './DashboardLayout';
import {
  ClockIcon,
  DocumentTextIcon,
  VideoCameraIcon,
  ArrowTrendingUpIcon,
  CalendarDaysIcon,
  SparklesIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="p-8 pb-12">
        {/* Welcome Section */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Welcome back, Sarah!</h1>
            <p className="text-slate-500 mt-1">You have 4 sessions scheduled for today. Ready to inspire?</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></div>
            <span className="text-sm font-medium text-slate-600">Currently Online</span>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left Column: Primary Actions and Stats */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            
            {/* Hero: Next Lesson Card */}
            <div className="relative overflow-hidden bg-primary rounded-3xl p-8 text-white shadow-lg shadow-primary/30">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-10 -mb-10 blur-2xl"></div>
              <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-4">
                  <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest">Next Lesson: 15 Minutes</span>
                  <div>
                    <h2 className="text-3xl font-bold">Business English: Negotiation</h2>
                    <p className="text-white/80 mt-1">Student: Leo Richardson • B2 Upper Intermediate</p>
                  </div>
                  <div className="flex items-center gap-4 bg-white/10 p-3 rounded-2xl backdrop-blur-sm shadow-sm inline-block">
                    <div className="flex items-center gap-2">
                      <ClockIcon className="w-5 h-5 text-white/70" />
                      <span className="text-sm font-medium">10:30 AM - 11:30 AM</span>
                    </div>
                    <div className="w-[1px] h-4 bg-white/20"></div>
                    <div className="flex items-center gap-2 flex-grow">
                      <DocumentTextIcon className="w-5 h-5 text-white/70" />
                      <span className="text-sm font-medium">Roleplay: Closing a Deal</span>
                    </div>
                  </div>
                </div>
                <button className="bg-white text-primary px-8 py-4 rounded-2xl font-bold text-base shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 whitespace-nowrap">
                  <VideoCameraIcon className="w-5 h-5" />
                  Join Lesson Room
                </button>
              </div>
            </div>

            {/* Horizontal Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-50 flex flex-col">
                <span className="text-slate-500 text-sm font-medium">Hours Today</span>
                <div className="flex items-end justify-between mt-2">
                  <h3 className="text-3xl font-bold text-slate-900">6.5</h3>
                  <span className="text-tertiary text-xs font-bold flex items-center gap-1 bg-tertiary/10 px-2 py-1 rounded-lg">
                    <ArrowTrendingUpIcon className="w-4 h-4" /> +20%
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full mt-4 overflow-hidden">
                  <div className="bg-primary h-full rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-50 flex flex-col">
                <span className="text-slate-500 text-sm font-medium">Active Students</span>
                <div className="flex items-end justify-between mt-2">
                  <h3 className="text-3xl font-bold text-slate-900">12</h3>
                  <span className="text-slate-400 text-xs font-bold bg-slate-100 px-2 py-1 rounded-lg">Stable</span>
                </div>
                <div className="flex -space-x-2 mt-4">
                  <img className="w-6 h-6 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXw71nDXx3lYZ-C6w8_e4DlRlStmKmNhtZGlwplUx8MmQETD3qRnUFFjL3csrTSOH8dRFzVKxVPgIi2ULGLSzCfsfub4o-Q28XC5XvaBcLd6HKiVKbZLi5Yq5rM7F7_BdC8pfmOJJsJlHNgUV_8UAnYowIxJltmEi7TxRHLUqEVqL5YstkOJhjFQKqt1ueSKi3d_lTQLqH50wNgjBxpT1QAHuSGq-nRSW7JAefaF8zbXTQ9Zpt74R879xtJKtnL581LAaTO-p-c60" alt="Student 1" />
                  <img className="w-6 h-6 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMKpKAKxUjhWFOSXuJs1Qjh7i-JMhMtuiuepTO8OI1w_Gg1Dtrydgl4-2vFLJ--qQ-nbBSoNZ9bBknY7BPxLUO-NTl0GDMeiZufSF22ckraZz7uW_pxGWQnJX0NSnyTj15xDm6rC-mibnifnbqvvqirZyi0AE3Yq2vb6aHkmklJsGFLY2JZhdGGxLrX2J2PJhXmkG30QLxizx9e6RgG10p-oG9xST9nGAoi6Akq5AvRr1oBgoqITI9jwaQhe3NK2mRBeMaoCtGZhY" alt="Student 2" />
                  <img className="w-6 h-6 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkrA71LtzusxgX_9HA63W0cz5nPrieFQeBngCAsY0UNm_2nPoV2rlhAYXuAftLYF_aA7J6lsfb19Z0nhyZ559nB-tK8o54HQ1arpT17CQfSs996S6oJgA9t5ZiL4dXYSY8FwCd-hTqPXcT2w8TSTkC5WROsfu3h-ft6AQ6MY_Ip_eznsyaOdrSVehHuI4ryhLOgVBGCkoMbUohqMpe8s6bSLXM0yA1QePz5dBNJVwOc3B6dVgw3Molrta6sYttcGEyT7x7oToe6jI" alt="Student 3" />
                  <div className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-400">+9</div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-50 flex flex-col">
                <span className="text-slate-500 text-sm font-medium">Weekly Earnings</span>
                <div className="flex items-end justify-between mt-2">
                  <h3 className="text-3xl font-bold text-slate-900">$1,420</h3>
                  <span className="text-tertiary text-xs font-bold flex items-center gap-1 bg-tertiary/10 px-2 py-1 rounded-lg">
                    <ArrowTrendingUpIcon className="w-4 h-4" /> $240
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 mt-4 font-bold uppercase tracking-widest">Next Payout: Friday</p>
              </div>
            </div>

            {/* Pending Requests */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-50">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-slate-900">Pending Requests</h2>
                <a className="text-primary text-sm font-bold hover:underline" href="#">View All</a>
              </div>
              <div className="space-y-4">
                {/* Request Item 1 */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-surface transition hover:bg-slate-50">
                  <div className="flex items-center gap-4">
                    <img alt="Student photo" className="w-12 h-12 rounded-2xl object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEti36NeM_-LWawNS2227M7CNK8FSA21iN3f2iFRJP3mde0yRUNOKU_47YJgASe_MDeo3uDwuz2hUCXX-wWWJpgvixnMrCUfNbBs_sV9nbCCjUkHYRKPRTFwFEatxklUPQD-qw1oc5QwmdTiKeEprBqbL20Uvsk2CWr11ICFDpkZy_LrF3GFpZ2Yr1EHLXUEPHtdeuVujQCrnUr2iRLZi-dKU4FKbQFxifWx44iE1CPD3oAB55G0lHl7IHcgg66U40N1retkt8gdQ" />
                    <div>
                      <h4 className="font-bold text-slate-900">Marcus Wright</h4>
                      <p className="text-sm text-slate-500">Business English • Interview Prep</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 bg-white border border-outline text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors">Decline</button>
                    <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-bold shadow-md shadow-primary/20 hover:scale-[0.98] transition-all">Accept</button>
                  </div>
                </div>

                {/* Request Item 2 */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-surface transition hover:bg-slate-50">
                  <div className="flex items-center gap-4">
                    <img alt="Student photo" className="w-12 h-12 rounded-2xl object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDibRLHp4zKTTVoCeqBiuur7yhhp3nLX7Ok1Trs1piHz4TR2KpRjTIMMxr_lzUV2SGfaqvnUj2dmK5e_FfN-o05s8YT7fV78sHU3q1SRvj2qnbsiQIfIG42IqKMnZiuaCtGFHDsPDplwmJa8ooo7ui7egSSLS4iPaKd6nt-8qgbhR0kpAKiElFXj_jBexS_4VItaT8NcJoKySgt3Ua2lMq0qpgMoRC_vV5DFZhzM7H_rRVTO28veqUao-YHw4ZEdkdbPId1uNOl0iE" />
                    <div>
                      <h4 className="font-bold text-slate-900">Clara Jensen</h4>
                      <p className="text-sm text-slate-500">General English • Grammar Focus</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 bg-white border border-outline text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors">Decline</button>
                    <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-bold shadow-md shadow-primary/20 hover:scale-[0.98] transition-all">Accept</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Timeline/Schedule */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-50 h-full">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-lg font-bold text-slate-900">Today's Schedule</h2>
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                  <CalendarDaysIcon className="w-5 h-5 text-slate-400" />
                </div>
              </div>

              {/* Timeline Component */}
              <div className="relative pl-8 space-y-8">
                {/* Vertical Track */}
                <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-slate-100"></div>
                
                {/* Active Lesson Node */}
                <div className="relative">
                  <div className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-primary ring-4 ring-blue-50 z-10"></div>
                  <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
                    <span className="text-primary text-[10px] font-bold uppercase tracking-widest">In Progress</span>
                    <h4 className="font-bold text-slate-900 mt-1">Business English: Negotiation</h4>
                    <p className="text-sm text-slate-500">with Leo Richardson</p>
                    <div className="mt-3 flex items-center gap-2 text-primary">
                      <ClockIcon className="w-4 h-4" />
                      <span className="text-xs font-bold tracking-tight">Ends in 45m</span>
                    </div>
                  </div>
                </div>

                {/* Upcoming Node 1 */}
                <div className="relative text-left">
                  <div className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-white border-2 border-slate-300 z-10"></div>
                  <div className="p-4 rounded-2xl">
                    <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">1:00 PM - 2:30 PM</span>
                    <h4 className="font-bold text-slate-900 mt-1">IELTS Speaking Practice</h4>
                    <p className="text-sm text-slate-500">with Sarah Miller</p>
                  </div>
                </div>

                {/* Upcoming Node 2 */}
                <div className="relative text-left">
                  <div className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-white border-2 border-slate-300 z-10"></div>
                  <div className="p-4 rounded-2xl">
                    <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">4:00 PM - 5:00 PM</span>
                    <h4 className="font-bold text-slate-900 mt-1">Conversational Fluency</h4>
                    <p className="text-sm text-slate-500">with James Holden</p>
                  </div>
                </div>

                {/* Upcoming Node 3 */}
                <div className="relative text-left">
                  <div className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-white border-2 border-slate-300 z-10"></div>
                  <div className="p-4 rounded-2xl">
                    <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">6:30 PM - 7:30 PM</span>
                    <h4 className="font-bold text-slate-900 mt-1">TOEFL Reading Strategies</h4>
                    <p className="text-sm text-slate-500">with Maya Patel</p>
                  </div>
                </div>
              </div>

              {/* Footer CTA in sidebar */}
              <div className="mt-12 p-4 rounded-2xl bg-surface-variant/50 border border-slate-100 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
                  <SparklesIcon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Schedule Optimizer</p>
                  <p className="text-[11px] text-slate-500">AI found 2 new free slots.</p>
                </div>
                <button className="ml-auto p-2 text-primary hover:bg-white rounded-lg transition-colors">
                  <ChevronRightIcon className="w-5 h-5" />
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
