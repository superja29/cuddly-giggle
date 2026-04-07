import React from 'react';
import { Link } from 'react-router-dom';
import {
  StarIcon as StarSolid,
  CheckBadgeIcon as CheckBadgeSolid,
  ChevronLeftIcon,
  PlayCircleIcon
} from '@heroicons/react/24/solid';
import {
  AcademicCapIcon,
  LanguageIcon,
  MapPinIcon,
  ClockIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  CalendarDaysIcon,
  DocumentTextIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

export default function TutorProfile() {
  return (
    <div className="bg-surface min-h-screen pb-20">
      
      {/* Top Floating Nav (Public View) */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors">
          <ChevronLeftIcon className="w-5 h-5" />
          <span className="font-bold text-sm">Back to Search</span>
        </Link>
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <AcademicCapIcon className="w-5 h-5" />
            </div>
            <h1 className="font-bold text-blue-700 leading-none">Lexend Scholar</h1>
        </div>
        <div className="w-[100px]"></div> {/* spacer for centering */}
      </nav>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 pt-24 md:pt-32 flex flex-col lg:flex-row gap-8">
        
        {/* Left Column (Main Info & Setup) */}
        <div className="flex-1 space-y-8">
            
          {/* Hero Section */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-full h-32 bg-gradient-to-r from-blue-50 to-indigo-50"></div>
             
             <div className="relative pt-12 flex flex-col md:flex-row gap-6 items-start">
               <div className="relative">
                 <img 
                   src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTmn9T-zeOfTq1q58y31mvx9t1wvid-5QRul4RyihWliesV7yPwea_jEB1VS9eelqHQfBmhCDwqXrkaEksH6OqzG48-YcGWd_IAn2I2utf0HVcA_spDL95WFCmkk8dapGS54-IzCWl-UkDvYUu0qalnnyscvhmVH9oa-iTe0021Q8pVFw8HQvlz3MMWMVlAkbEqJIpUo6XuaVwX5uBcfqr0FSLJs4hbzpbgXWhNZdExNpl0pikUd5iORaV1Sp0LkzaO8HfqYS_vbw" 
                   alt="Sarah Miller" 
                   className="w-32 h-32 rounded-3xl object-cover border-4 border-white shadow-md z-10 relative"
                 />
                 <div className="absolute -bottom-2 -right-2 bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-lg text-[10px] font-bold border-2 border-white flex items-center gap-1 z-20 shadow-sm">
                   <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                   Online
                 </div>
               </div>
               
               <div className="flex-1 mt-2">
                 <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
                          Sarah Miller
                          <CheckBadgeSolid className="w-6 h-6 text-tertiary" title="Verified Tutor" />
                        </h1>
                        <p className="text-primary font-medium mt-1">Expert in IELTS & Business English</p>
                    </div>
                    
                    <div className="flex gap-4 items-center bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
                        <div className="text-center">
                            <div className="flex items-center gap-1 text-yellow-500 justify-center">
                                <StarSolid className="w-4 h-4" />
                                <span className="font-bold text-slate-900">4.9</span>
                            </div>
                            <span className="text-[10px] uppercase font-bold text-slate-400">120 Reviews</span>
                        </div>
                        <div className="w-[1px] h-8 bg-slate-200"></div>
                        <div className="text-center">
                            <span className="font-bold text-slate-900 text-sm">850+</span>
                            <span className="block text-[10px] uppercase font-bold text-slate-400">Lessons</span>
                        </div>
                    </div>
                 </div>

                 <div className="flex flex-wrap gap-4 mt-6">
                     <span className="flex items-center gap-1.5 text-sm font-medium text-slate-600 bg-surface px-3 py-1.5 rounded-xl">
                        <LanguageIcon className="w-4 h-4 text-slate-400" />
                        Speaks: English (Native), Spanish (C1)
                     </span>
                     <span className="flex items-center gap-1.5 text-sm font-medium text-slate-600 bg-surface px-3 py-1.5 rounded-xl">
                        <MapPinIcon className="w-4 h-4 text-slate-400" />
                        London, UK (GMT +1)
                     </span>
                 </div>
               </div>
             </div>
          </section>

          {/* About Me */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
             <h2 className="text-xl font-bold text-slate-900 mb-4">About Me</h2>
             <div className="space-y-4 text-slate-600 leading-relaxed text-sm">
                <p>
                  Hello! I'm Sarah, a certified CELTA instructor with over 5 years of experience helping professionals and students achieve their goals in English. My approach is highly tailored to your needs, whether you are trying to pass an important exam or looking to feel more confident in business meetings.
                </p>
                <p>
                  My lessons are highly interactive. We focus on speaking, active correction, and learning vocabulary in context rather than just memorizing grammar rules.
                </p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-8 border-t border-slate-50">
                <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
                    <h3 className="font-bold text-blue-900 mb-1">Education</h3>
                    <p className="text-xs text-blue-800">BA in English Literature<br/>University of Oxford</p>
                </div>
                <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100">
                    <h3 className="font-bold text-emerald-900 mb-1">Certification</h3>
                    <p className="text-xs text-emerald-800">CELTA PASS A<br/>Cambridge Assessment</p>
                </div>
                <div className="bg-purple-50/50 p-4 rounded-2xl border border-purple-100">
                    <h3 className="font-bold text-purple-900 mb-1">Experience</h3>
                    <p className="text-xs text-purple-800">5+ Years<br/>Online & Classroom</p>
                </div>
             </div>
          </section>

           {/* Video Intro Placeholder */}
           <section className="bg-slate-900 rounded-3xl p-2 shadow-lg relative overflow-hidden group">
             <div className="aspect-video bg-slate-800 rounded-2xl relative overflow-hidden flex items-center justify-center">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTmn9T-zeOfTq1q58y31mvx9t1wvid-5QRul4RyihWliesV7yPwea_jEB1VS9eelqHQfBmhCDwqXrkaEksH6OqzG48-YcGWd_IAn2I2utf0HVcA_spDL95WFCmkk8dapGS54-IzCWl-UkDvYUu0qalnnyscvhmVH9oa-iTe0021Q8pVFw8HQvlz3MMWMVlAkbEqJIpUo6XuaVwX5uBcfqr0FSLJs4hbzpbgXWhNZdExNpl0pikUd5iORaV1Sp0LkzaO8HfqYS_vbw" 
                  alt="Video Thumbnail"
                  className="w-full h-full object-cover opacity-50 transition duration-500 group-hover:scale-105 group-hover:opacity-70"
                />
                <button className="absolute bg-white/20 hover:bg-white/30 backdrop-blur-md p-4 rounded-full transition-all hover:scale-110 shadow-xl">
                   <PlayCircleIcon className="w-16 h-16 text-white" />
                </button>
             </div>
          </section>

          {/* Student Reviews */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
             <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                   Student Reviews
                   <span className="bg-surface text-slate-500 text-xs px-2 py-0.5 rounded-lg">120</span>
                </h2>
             </div>
             
             <div className="space-y-6">
                <div className="pb-6 border-b border-slate-100">
                   <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                         <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEti36NeM_-LWawNS2227M7CNK8FSA21iN3f2iFRJP3mde0yRUNOKU_47YJgASe_MDeo3uDwuz2hUCXX-wWWJpgvixnMrCUfNbBs_sV9nbCCjUkHYRKPRTFwFEatxklUPQD-qw1oc5QwmdTiKeEprBqbL20Uvsk2CWr11ICFDpkZy_LrF3GFpZ2Yr1EHLXUEPHtdeuVujQCrnUr2iRLZi-dKU4FKbQFxifWx44iE1CPD3oAB55G0lHl7IHcgg66U40N1retkt8gdQ" alt="Aris" className="w-10 h-10 rounded-full object-cover" />
                         <div>
                            <p className="font-bold text-slate-900 text-sm">Aris Thorne</p>
                            <p className="text-xs text-slate-400">12 Lessons</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-1 text-yellow-500">
                         <StarSolid className="w-4 h-4" /><StarSolid className="w-4 h-4" /><StarSolid className="w-4 h-4" /><StarSolid className="w-4 h-4" /><StarSolid className="w-4 h-4" />
                      </div>
                   </div>
                   <p className="text-sm text-slate-600 mt-2">Sarah is amazing! She helped me prepare for my job interview in English. We practiced common questions and she corrected my pronunciation gracefully. Highly recommend her Business English path!</p>
                </div>
             </div>
             <button className="w-full mt-4 py-3 bg-surface text-slate-600 font-bold rounded-xl text-sm hover:bg-slate-100 transition">
                Load More Reviews
             </button>
          </section>

        </div>

        {/* Right Column (Sticky Booking Widget) */}
        <div className="w-full lg:w-96 relative">
           <div className="sticky top-28 bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100">
              <div className="flex items-end justify-between mb-6 pb-6 border-b border-slate-100">
                 <div>
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Rate</span>
                    <div className="text-3xl font-bold text-slate-900 mt-1">$25<span className="text-base text-slate-500 font-normal">/50min</span></div>
                 </div>
                 <div className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg text-xs font-bold border border-emerald-100">Highly Booked</div>
              </div>

              <div className="space-y-4 mb-8">
                 <div className="flex justify-between items-center bg-surface p-4 rounded-xl">
                    <div className="flex items-center gap-3">
                       <ClockIcon className="w-5 h-5 text-slate-400" />
                       <span className="text-sm font-medium text-slate-700">Trial Lesson</span>
                    </div>
                    <span className="font-bold text-slate-900">$10</span>
                 </div>
                 <div className="flex justify-between items-center bg-surface p-4 rounded-xl">
                    <div className="flex items-center gap-3">
                       <DocumentTextIcon className="w-5 h-5 text-slate-400" />
                       <span className="text-sm font-medium text-slate-700">Standard Lesson</span>
                    </div>
                    <span className="font-bold text-slate-900">$25</span>
                 </div>
              </div>

              <button className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-base shadow-lg shadow-primary/30 hover:scale-[0.98] transition-all flex justify-center items-center gap-2 mb-3">
                 <CalendarDaysIcon className="w-5 h-5" />
                 Book Trial Lesson
              </button>
              <button className="w-full py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold text-base hover:bg-slate-50 transition-colors flex justify-center items-center gap-2">
                 <ChatBubbleOvalLeftEllipsisIcon className="w-5 h-5" />
                 Message Sarah
              </button>

              <div className="mt-6 pt-6 border-t border-slate-100">
                 <div className="flex items-center gap-2 text-slate-500 text-xs justify-center">
                    <GlobeAltIcon className="w-4 h-4" />
                    <span>Average response time: 2 hours</span>
                 </div>
              </div>
           </div>
        </div>

      </main>
    </div>
  );
}
