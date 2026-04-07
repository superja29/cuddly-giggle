import React from 'react';
import StudentLayout from './StudentLayout';
import {
  VideoCameraIcon,
  ClockIcon,
  DocumentTextIcon,
  ArrowTrendingUpIcon,
  StarIcon,
  CheckCircleIcon,
  PlayCircleIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarSolid } from '@heroicons/react/24/solid';

export default function StudentDashboard() {
  return (
    <StudentLayout>
      <div className="p-8 pb-12 w-full max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Welcome back, Leo!</h1>
            <p className="text-slate-500 mt-1">You are consistently improving. Ready for your next challenge?</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-sm font-medium text-slate-600">Streak: 5 Days</span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          
          {/* Left Column: Hero and Assignments */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            
            {/* Hero: Next Lesson Card */}
            <div className="relative overflow-hidden bg-primary rounded-3xl p-8 text-white shadow-lg shadow-primary/30 group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl opacity-70 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-10 -mb-10 blur-2xl"></div>
              
              <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-4">
                  <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-md">Starts in 15 Minutes</span>
                  <div>
                    <h2 className="text-3xl font-bold">Business English: Negotiation</h2>
                    <div className="flex items-center gap-2 mt-2">
                      <img className="w-6 h-6 rounded-full object-cover border border-white/30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTmn9T-zeOfTq1q58y31mvx9t1wvid-5QRul4RyihWliesV7yPwea_jEB1VS9eelqHQfBmhCDwqXrkaEksH6OqzG48-YcGWd_IAn2I2utf0HVcA_spDL95WFCmkk8dapGS54-IzCWl-UkDvYUu0qalnnyscvhmVH9oa-iTe0021Q8pVFw8HQvlz3MMWMVlAkbEqJIpUo6XuaVwX5uBcfqr0FSLJs4hbzpbgXWhNZdExNpl0pikUd5iORaV1Sp0LkzaO8HfqYS_vbw" alt="Tutor" />
                      <p className="text-white/90 font-medium">Tutor: Sarah Miller</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 bg-white/10 p-3 rounded-2xl backdrop-blur-sm inline-block">
                    <div className="flex items-center gap-2">
                      <ClockIcon className="w-5 h-5 text-white/80" />
                      <span className="text-sm font-medium">10:30 AM - 11:30 AM</span>
                    </div>
                    <div className="w-[1px] h-4 bg-white/30 hidden sm:block"></div>
                    <div className="flex items-center gap-2">
                      <DocumentTextIcon className="w-5 h-5 text-white/80" />
                      <span className="text-sm font-medium border-b border-white/30 hover:border-white transition-colors cursor-pointer">Prep Material Attached</span>
                    </div>
                  </div>
                </div>
                
                <button className="bg-white text-primary px-8 py-4 rounded-2xl font-bold text-base shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 whitespace-nowrap">
                  <VideoCameraIcon className="w-5 h-5" />
                  Join Lesson
                </button>
              </div>
            </div>

            {/* Current Assignments */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-50">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-slate-900">Current Assignments</h2>
                <button className="text-primary text-sm font-bold hover:underline">View All</button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-surface border border-transparent hover:border-slate-200 transition-colors cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0 mt-1">
                    <DocumentTextIcon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-900">Write a cold outreach email</h4>
                      <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded">Due Today</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-1 line-clamp-1">Draft an introductory email targeting a potential B2B partner using formal business tone.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-surface border border-transparent hover:border-slate-200 transition-colors cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0 mt-1">
                    <PlayCircleIcon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-900">Listen: TED Talk Analysis</h4>
                      <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">Due Friday</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-1 line-clamp-1">Listen to "The power of vulnerability" and summarize the main arguments in 3 paragraphs.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Progress and Tutors */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            
            {/* My Progress Indicator */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-50">
               <h2 className="text-lg font-bold text-slate-900 mb-6">My Progress</h2>
               
               <div className="mb-8 flex flex-col items-center justify-center relative">
                 {/* Circular Progress Mockup */}
                 <svg className="w-32 h-32 transform -rotate-90">
                    <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                    <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="351.858" strokeDashoffset="87.9" className="text-primary" />
                 </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                   <span className="text-3xl font-bold text-slate-900">B2</span>
                   <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mt-1">Upper Int.</span>
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div className="bg-surface p-4 rounded-2xl text-center border border-slate-100">
                   <p className="text-2xl font-bold text-slate-900">45</p>
                   <p className="text-xs font-medium text-slate-500 mt-1">Hours Studied</p>
                 </div>
                 <div className="bg-surface p-4 rounded-2xl text-center border border-slate-100">
                   <p className="text-2xl font-bold text-slate-900">12</p>
                   <p className="text-xs font-medium text-slate-500 mt-1">Lessons Left</p>
                 </div>
               </div>
               
               <button className="w-full mt-6 py-3 bg-blue-50 text-blue-700 rounded-xl text-sm font-bold hover:bg-blue-100 transition-colors">
                 View Detailed Report
               </button>
            </div>

            {/* Recommended Tutors */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-50">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-slate-900">Recommended Tutors</h2>
              </div>
              
              <div className="space-y-5">
                {/* Tutor 1 */}
                <div className="flex gap-4 items-center group cursor-pointer">
                  <div className="relative">
                    <img className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-sm group-hover:border-primary/20 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkrA71LtzusxgX_9HA63W0cz5nPrieFQeBngCAsY0UNm_2nPoV2rlhAYXuAftLYF_aA7J6lsfb19Z0nhyZ559nB-tK8o54HQ1arpT17CQfSs996S6oJgA9t5ZiL4dXYSY8FwCd-hTqPXcT2w8TSTkC5WROsfu3h-ft6AQ6MY_Ip_eznsyaOdrSVehHuI4ryhLOgVBGCkoMbUohqMpe8s6bSLXM0yA1QePz5dBNJVwOc3B6dVgw3Molrta6sYttcGEyT7x7oToe6jI" alt="Tutor" />
                    <div className="absolute bottom-[-4px] right-[-4px] w-4 h-4 bg-tertiary border-2 border-white rounded-full"></div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900 text-sm group-hover:text-primary transition-colors">Michael Chen</h4>
                    <p className="text-xs text-slate-500">IELTS Specialized • UK</p>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded text-yellow-700">
                    <StarSolid className="w-3 h-3" />
                    <span className="text-[10px] font-bold">4.9</span>
                  </div>
                </div>

                {/* Tutor 2 */}
                <div className="flex gap-4 items-center group cursor-pointer">
                  <div className="relative">
                    <img className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-sm group-hover:border-primary/20 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDibRLHp4zKTTVoCeqBiuur7yhhp3nLX7Ok1Trs1piHz4TR2KpRjTIMMxr_lzUV2SGfaqvnUj2dmK5e_FfN-o05s8YT7fV78sHU3q1SRvj2qnbsiQIfIG42IqKMnZiuaCtGFHDsPDplwmJa8ooo7ui7egSSLS4iPaKd6nt-8qgbhR0kpAKiElFXj_jBexS_4VItaT8NcJoKySgt3Ua2lMq0qpgMoRC_vV5DFZhzM7H_rRVTO28veqUao-YHw4ZEdkdbPId1uNOl0iE" alt="Tutor" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900 text-sm group-hover:text-primary transition-colors">Emma Davis</h4>
                    <p className="text-xs text-slate-500">Business English • USA</p>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded text-yellow-700">
                    <StarSolid className="w-3 h-3" />
                    <span className="text-[10px] font-bold">5.0</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </StudentLayout>
  );
}
