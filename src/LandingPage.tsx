import React from 'react';
import { 
  PlayCircleIcon, 
  VideoCameraIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  CalendarDaysIcon,
  MapPinIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  ChatBubbleLeftEllipsisIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GlobeAltIcon,
  ChatBubbleOvalLeftIcon
} from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';

export default function LandingPage() {
  return (
    <div className="bg-surface text-on-surface antialiased">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm dark:shadow-none">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tight text-blue-600 dark:text-blue-500">Lexend Scholar</div>
          <div className="hidden md:flex items-center space-y-0 space-x-8">
            <a className="text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 pb-1 font-medium" href="#">Students</a>
            <a className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium" href="#">Tutors</a>
            <a className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium" href="#">Courses</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-5 py-2 text-slate-600 dark:text-slate-400 font-medium hover:opacity-80 transition-opacity">Login</button>
            <button className="px-6 py-2 bg-primary text-on-primary rounded-xl font-medium shadow-lg shadow-primary/20 hover:opacity-90 active:scale-95 transition-all">Sign Up</button>
          </div>
        </nav>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden hero-gradient min-h-[870px] flex items-center">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">
            <div className="order-2 md:order-1">
              <h1 className="text-5xl md:text-6xl font-bold text-on-surface leading-[1.1] tracking-tight mb-6">
                Master English with the <span className="text-primary">World's Best</span> Native Tutors.
              </h1>
              <p className="text-lg text-on-surface-variant mb-10 max-w-lg leading-relaxed">
                Personalized 1-on-1 lessons designed for high-performance learners. Experience academic excellence with a digital concierge approach.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-primary text-on-primary rounded-xl font-bold text-lg shadow-lg shadow-primary/30 hover:opacity-90 active:scale-[0.98] transition-all">
                  Find My Tutor
                </button>
                <button className="px-8 py-4 bg-surface-container-high text-on-surface-variant rounded-xl font-bold text-lg hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-2">
                  <PlayCircleIcon className="w-6 h-6" />
                  How it Works
                </button>
              </div>
              <div className="mt-12 flex items-center gap-4">
                <div className="flex -space-x-3">
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJpyZewAxd3ogrPr7AfK3Qe4q1yTESyEGy7y0mZM_uK0fk2EtEqtuEzcvcBq3UjOomgSBzmak0_WyybE0rqaIC_3M6n9rhRLAosCEE6vrmqe4VWb5mQJ0xzRTGKW_hfHOKPhSVVFtfWofORFvc_CZrZclncJ_MefkvbV9XpZmATvogyyYuY29DUuAX364yCBfh_4Z4w47TEKM8a_9lrUourflKvhOu9HUm1engeKT9P5rviNh3YmS841WvsdOUVmgDyfRMudJHK3g" alt="Student 1" />
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZzBSOy37gjxQyzUieF_OX4YMYPQndE6O-ook3AHJT64ACH2BPKUHmwJTY469P4z6BXDFPLrHG93yKc7Tqzsdm2Y16aZgK9oeHK--ndyXBM2Yo2UeM_DPpOUbX6ADDSXwOSUW2sjTgyPL7g1KXgFhsiHLVJMu4Gy3YI389h4lB-Ox62m0Y06aT62fXt-Hmv4NL0chJHQAKYvwMojZb-ld8MqEBqTHf7EkV0Dliovbwi_7H-Za0O4cU40WTkTWLxwv3Gei1lr4vpoU" alt="Student 2" />
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtVnHTeZteUo539YHwpFENN-3qqDD8duV2hpmyhFEKMzVr1znDfRWz1Yw6oFIuO5xVlPrfVMZFHAIeoVLjI5CEZxFIlHJM912IEiW_NPAvNHRGbx--A8PPFQvvSyYuEbvETmztfJEjMntXOhO7hH2KS-LuZ6HlGAc7ypthz-wjetXVLK8E_s4xbLt1yYr8LIug_pSUTK0VyclFo9l2KqS3a_pjphESUYo1y243pA0QDhT9sTh_76bzeDd8wStWCwwalib7JLqrsW0" alt="Student 3" />
                </div>
                <p className="text-sm text-on-surface-variant font-medium">Joined by <span className="text-primary font-bold">10k+</span> students this month</p>
              </div>
            </div>
            
            <div className="order-1 md:order-2 relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-tertiary/10 rounded-full blur-3xl"></div>
              <div className="rounded-3xl overflow-hidden shadow-2xl relative z-10 aspect-[4/5] md:aspect-square">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNdYM0XLeXOMtZ9-R0cBe35HzgRjqjSsS2BWwhPs-xdHdfxi06LBXyYIXicCw0aF6RsB4NaVEblmG9HT0Buc6URoVRJbJ7V32fTl6Jo8OMaRWfM-Rtzq8Hvyn485ihmmGydERO7bv_cBsHv1fwFyV3GJbrXlblHPkwIvqAbVshqiuaLRyfNSc6qi0u9tY_D1u4zw1Xk8Nsa_Zra0Sa9lpbLfI-DwFE8r-SCprxf5gFN5xd8rNb7O-Kn4FLxJ2KuGtr8OXWU7_-WU8" alt="Happy student" />
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/80 backdrop-blur-md rounded-2xl border border-white/40 flex items-center gap-4 shadow-xl">
                  <div className="bg-primary-container p-3 rounded-xl">
                    <VideoCameraIcon className="w-6 h-6 text-on-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface">Live Class: Advanced IELTS</p>
                    <p className="text-xs text-on-surface-variant">with Sarah Jenkins, Oxford Alum</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tutor Discovery */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div className="max-w-2xl">
                <h2 className="text-4xl font-bold tracking-tight mb-4 text-on-surface">Find Your Perfect Native Match</h2>
                <p className="text-on-surface-variant leading-relaxed">Search through our vetted network of elite educators from prestigious academic backgrounds.</p>
              </div>
            </div>

            {/* Search & Filters */}
            <div className="bg-surface-container-low rounded-3xl p-4 shadow-sm border border-outline mb-12">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-1 relative flex items-center">
                  <MagnifyingGlassIcon className="w-5 h-5 absolute left-4 text-on-surface-variant" />
                  <input className="w-full pl-12 pr-4 py-4 bg-surface rounded-2xl border-none focus:ring-2 focus:ring-primary text-on-surface placeholder:text-slate-400" placeholder="Search by name or skill..." type="text" />
                </div>
                <div className="relative group">
                  <select className="w-full appearance-none px-6 py-4 bg-surface rounded-2xl border-none focus:ring-2 focus:ring-primary text-on-surface font-medium cursor-pointer">
                    <option value="">Select Accent</option>
                    <option value="us">United States</option>
                    <option value="uk">United Kingdom</option>
                    <option value="au">Australia</option>
                    <option value="ca">Canada</option>
                  </select>
                  <ChevronDownIcon className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
                </div>
                <div className="relative group">
                  <select className="w-full appearance-none px-6 py-4 bg-surface rounded-2xl border-none focus:ring-2 focus:ring-primary text-on-surface font-medium cursor-pointer">
                    <option value="">Availability</option>
                    <option value="morning">Morning</option>
                    <option value="afternoon">Afternoon</option>
                    <option value="evening">Evening</option>
                    <option value="weekend">Weekend</option>
                  </select>
                  <CalendarDaysIcon className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
                </div>
                <button className="bg-primary text-on-primary py-4 rounded-2xl font-bold hover:opacity-90 active:scale-[0.98] transition-all">
                  Apply Filters
                </button>
              </div>
            </div>

            {/* Tutor Cards Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Tutor Card 1 */}
              <div className="bg-surface-container-low rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:shadow-primary/5 transition-all group border border-outline">
                <div className="relative h-64 overflow-hidden">
                  <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGFE8aiQC46KpnhzclxwEVDPUYT8Lz_4N7AELFcU1TK1xxzspJRDR4nhdPgpdnBOXLoZdfa4Zjdcxxiz1NqOPBec4M-k2wJTzstNKILz3gFasMAarOiPHHnyz2fxENtSbDWQV9FQy6TP-XbHkAhSzsfQvkH_XOQXJi8cdCT3BMs58Q6LXqQ2ltuJ88wAXnaSRhieCMH1qq4UPP7q-r63QIsb9pafb9lqGt6vMntE9QN3RQa4RexLXyemyDm5s2xQBYJO2w6M76tU4" alt="Dr. Elizabeth R." />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary flex items-center gap-1">
                    <StarIcon className="w-4 h-4 text-primary" /> 5.0 (124 reviews)
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-on-surface">Dr. Elizabeth R.</h3>
                      <p className="text-sm text-on-surface-variant flex items-center gap-1">
                        <MapPinIcon className="w-4 h-4" /> Oxford, UK
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">$45</p>
                      <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Per Hour</p>
                    </div>
                  </div>
                  <p className="text-sm text-on-surface-variant line-clamp-2 mb-6">Expert in Business English and IELTS preparation with 10+ years of academic experience.</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider rounded-full">Business</span>
                    <span className="px-3 py-1 bg-tertiary/10 text-tertiary text-[10px] font-bold uppercase tracking-wider rounded-full">IELTS</span>
                    <span className="px-3 py-1 bg-secondary/10 text-secondary text-[10px] font-bold uppercase tracking-wider rounded-full">UK Accent</span>
                  </div>
                  <button className="w-full py-3 bg-surface-container-highest text-on-surface font-bold rounded-xl hover:bg-primary hover:text-on-primary transition-all active:scale-95">Book Trial Lesson</button>
                </div>
              </div>

              {/* Tutor Card 2 */}
              <div className="bg-surface-container-low rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:shadow-primary/5 transition-all group border border-outline">
                <div className="relative h-64 overflow-hidden">
                  <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxUmRagaO9iRu9bFt4xNdpk498_gmjzSsTLThvbWixWjw9dzESHiELK_ycNWhSLlPJ-q1XhA8FlP4XEPc3a2WLw0WMoENea9Ncm4D7cPkFDClQL9NrYPw1tQ_wxAX676M5BdjozcS5W59YUHFtaXd4P945ST7ZY8P1NbwQNF2cJeF_RsMXbRZDQZJI67NjEYNQPq0YkgRRmHrR7B0v8qEuY3q5SCmq3zml3BQW888RSUJdEDxM3b-h5XGQf-2UVZrBqFe0xKuIpBY" alt="Prof. James Miller" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary flex items-center gap-1">
                    <StarIcon className="w-4 h-4 text-primary" /> 4.9 (88 reviews)
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-on-surface">Prof. James Miller</h3>
                      <p className="text-sm text-on-surface-variant flex items-center gap-1">
                        <MapPinIcon className="w-4 h-4" /> New York, USA
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">$52</p>
                      <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Per Hour</p>
                    </div>
                  </div>
                  <p className="text-sm text-on-surface-variant line-clamp-2 mb-6">Specialize in American accent reduction and conversational fluency for tech executives.</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider rounded-full">Fluency</span>
                    <span className="px-3 py-1 bg-tertiary/10 text-tertiary text-[10px] font-bold uppercase tracking-wider rounded-full">TOEFL</span>
                    <span className="px-3 py-1 bg-secondary/10 text-secondary text-[10px] font-bold uppercase tracking-wider rounded-full">US Accent</span>
                  </div>
                  <button className="w-full py-3 bg-surface-container-highest text-on-surface font-bold rounded-xl hover:bg-primary hover:text-on-primary transition-all active:scale-95">Book Trial Lesson</button>
                </div>
              </div>

              {/* Tutor Card 3 */}
              <div className="bg-surface-container-low rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:shadow-primary/5 transition-all group border border-outline">
                <div className="relative h-64 overflow-hidden">
                  <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9cdav4QlDCZKaxxUApByggubUHgwlNoPFf8Kqb_F2RHzBcGYhZF1FS6gZm_GlScynMUNraGnOc4mOWxhoTDDETXe3kb-0vkfqPuGfpxKtDfztvlJ3yrqWWRcoOT1CeCsCb5Ajq1WRqkbXlkG8ASmBbu14d3sDqQtN3cdvH8xeUulqySRHj0KHkllSM5CgAUl08ohOfQn2v-52AFrMUJtwj9De0m_OhHaPp6bWwBIXgkO_qC1P22yIeqfY_MFqKusF0blcsvP6eOI" alt="Sarah O'Connor" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary flex items-center gap-1">
                    <StarIcon className="w-4 h-4 text-primary" /> 5.0 (215 reviews)
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-on-surface">Sarah O'Connor</h3>
                      <p className="text-sm text-on-surface-variant flex items-center gap-1">
                        <MapPinIcon className="w-4 h-4" /> Melbourne, AU
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">$40</p>
                      <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Per Hour</p>
                    </div>
                  </div>
                  <p className="text-sm text-on-surface-variant line-clamp-2 mb-6">Dynamic conversationalist helping students build confidence through natural dialogue.</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider rounded-full">Speaking</span>
                    <span className="px-3 py-1 bg-tertiary/10 text-tertiary text-[10px] font-bold uppercase tracking-wider rounded-full">Basics</span>
                    <span className="px-3 py-1 bg-secondary/10 text-secondary text-[10px] font-bold uppercase tracking-wider rounded-full">AU Accent</span>
                  </div>
                  <button className="w-full py-3 bg-surface-container-highest text-on-surface font-bold rounded-xl hover:bg-primary hover:text-on-primary transition-all active:scale-95">Book Trial Lesson</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specialized Courses */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-primary font-bold text-[10px] uppercase tracking-[0.2em] mb-4 block">Curated Learning Paths</span>
              <h2 className="text-4xl font-bold tracking-tight text-on-surface mb-4">Master Your Specific Goals</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">Structured curriculum designed by linguistic experts to fast-track your proficiency in specialized domains.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Course 1 */}
              <div className="group cursor-pointer">
                <div className="relative rounded-3xl overflow-hidden mb-6 aspect-video">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhtMHcAYdtRv7Pp3MXsrvdmzEeJNr5qVWi37SVU17M4ufE3owVhv8LcPhUMFUh9iBM-hvR2OSxwaCPZlyr_6L50oK8J89EcxLFzZN4HA_P7vc9aRKI_xrpjqa9VOJzbsFUAsfNgcDMveKuM5pCVtoYRgZy-YDbyqv4310dwvRqjPHcsSZBK__fCZSdZlKjtjMykFYpatLtaR86w-Pvy3NsnJSkcVCHrHRtO1inDDo3E-pff2lRi_3rLtLC37cvA-v1wiGBAQllxuU" alt="Business English" />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-6 py-2 bg-white text-primary rounded-full font-bold">Explore Path</span>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-2xl text-primary shrink-0">
                    <BriefcaseIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-on-surface mb-2">Business English</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed">Master negotiations, presentations, and professional email etiquette for the global corporate stage.</p>
                  </div>
                </div>
              </div>

              {/* Course 2 */}
              <div className="group cursor-pointer">
                <div className="relative rounded-3xl overflow-hidden mb-6 aspect-video">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0bk3mRhPPQlanp941NohgcO1hm-zecfiB2F_0Vj_NLCeytrwd7GuxFxkPnTpDelftMt0sNHR5Nb2pdD2EUTVwSAp3aGUVKNRlnqxwIT9jWviIFY7nQuBdjLkOsXaX7MRzzZ6RdQ7239R0urG7arrREEl6Z08O_k9lrAL2wEjLkv7S1gOI3lOQA7bZmpyjGCbPeGDNPknh1Vg3GfPNe8tMMkW4120JaepSUtSo3BdKQT_X8VjXTrD1NwTpEd17X3CU8-A6rvfERq0" alt="IELTS & TOEFL Prep" />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-6 py-2 bg-white text-primary rounded-full font-bold">Explore Path</span>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-2xl text-primary shrink-0">
                    <AcademicCapIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-on-surface mb-2">IELTS & TOEFL Prep</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed">Intensive exam strategies and practice sessions designed to help you hit your target university scores.</p>
                  </div>
                </div>
              </div>

              {/* Course 3 */}
              <div className="group cursor-pointer">
                <div className="relative rounded-3xl overflow-hidden mb-6 aspect-video">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVvYEsMVH0r44L44oMkrSy1imP8KitFf5YRigQ43FVBKnOh2zgIePi-47TkGyroKOdNKwUBMtzUMpH4k70rsMmE0n6AwZgMhGnedcWf7eSoM5tRGa-bOYOtvK37nFAUGdujf34dr49CXg226ibj_x5Wyd3rs6moPtzxWp87Xuptv1iLj8uEt2RzQHlhxokjS7Tic9cPIdV5WN2wLiILB6jUjwjQ0Bo6EPP9sYCjVSG37NcnCERt3Afgj1STm2osdMTTLGokaWdRjc" alt="Conversational English" />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-6 py-2 bg-white text-primary rounded-full font-bold">Explore Path</span>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-2xl text-primary shrink-0">
                    <ChatBubbleLeftEllipsisIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-on-surface mb-2">Conversational English</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed">Break through your fear of speaking with natural, everyday English idioms and common expressions.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Student Testimonials */}
        <section className="py-24 bg-surface-container-low overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-12 gap-12 items-center">
              <div className="md:col-span-4">
                <h2 className="text-4xl font-bold tracking-tight text-on-surface mb-6">What Our Scholars Say</h2>
                <p className="text-on-surface-variant mb-8 leading-relaxed">Join thousands of students who have transformed their careers and education through Lexend Scholar.</p>
                <div className="flex gap-4">
                  <button className="w-12 h-12 rounded-full border border-outline flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all text-on-surface-variant">
                    <ChevronLeftIcon className="w-6 h-6" />
                  </button>
                  <button className="w-12 h-12 rounded-full border border-outline flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all text-on-surface-variant">
                    <ChevronRightIcon className="w-6 h-6" />
                  </button>
                </div>
              </div>
              <div className="md:col-span-8">
                <div className="flex gap-8 overflow-x-auto pb-12 snap-x scrollbar-hide">
                  {/* Testimonial 1 */}
                  <div className="min-w-[400px] snap-center p-10 bg-white rounded-3xl shadow-lg shadow-slate-200/50 border border-outline relative">
                    <p className="text-lg text-on-surface italic leading-relaxed mb-8 relative z-10">
                      "The tutors here aren't just teachers; they are mentors. I improved my IELTS score from 6.5 to 8.0 in just two months. Now I'm at Cambridge!"
                    </p>
                    <div className="flex items-center gap-4">
                      <img className="w-12 h-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_WttrVDQ3JvEuTGP0qbCr5vm3QGAyWw9SAKg3Vfv0GOip9JrCNcxovgdYfs82jlnik5HEGwykD893-xMutMK9VPH2-95oSLt5fqooeJuurPUEsBHDYS0hc2BpQBHsugYW5RZgdjTU6UBSs3Qlk3h8q1FrH9iNkBF8airuB8MlWcn4cv4QKtz8BQ8nYgAFjMWacwf30XH_3dLaL2AXx-jweDUewSeymNUwwT8kcOJ6nReYaDkUuQ-TJyXZfmqVCbZOps_kXrQ9Qck" alt="Maya Zhang" />
                      <div>
                        <h4 className="font-bold text-on-surface">Maya Zhang</h4>
                        <p className="text-xs text-on-surface-variant">Cambridge University Student</p>
                      </div>
                    </div>
                  </div>
                  {/* Testimonial 2 */}
                  <div className="min-w-[400px] snap-center p-10 bg-white rounded-3xl shadow-lg shadow-slate-200/50 border border-outline relative">
                    <p className="text-lg text-on-surface italic leading-relaxed mb-8 relative z-10">
                      "As a non-native executive, confidence was my biggest hurdle. My tutor James helped me sound authoritative and natural in high-stakes meetings."
                    </p>
                    <div className="flex items-center gap-4">
                      <img className="w-12 h-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuBCHy5A48vz5LxYufcwjPQAse5ZxamuiMc42NVugEUx3jcGUCyKGl983z_2vIAETlIkqs20kiu76xD5nCFXRb4yDYiM3jUykdG7ScUyCqRbi-lA4DB92QtzCvnt6mqTXC6ZldpjOm78LQZpPvA0EXW_tsydYHqEPH58PlwppeSINZ6GhJ3qmtpUv8vg1NO7uEDe0ZHDBmWcKq0X-8XyaY8r210OO4KDtrL6SJskD10G_bWeZBlg6Lrra7Yx8D3uw42wfU8aKUQ4E" alt="Carlos Silva" />
                      <div>
                        <h4 className="font-bold text-on-surface">Carlos Silva</h4>
                        <p className="text-xs text-on-surface-variant">VP at TechGlobal Corp</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-6">
            <div className="bg-primary-container rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
              <h2 className="text-4xl md:text-5xl font-bold text-on-primary mb-6 relative z-10">Ready to transform your English?</h2>
              <p className="text-on-primary/80 text-lg mb-10 max-w-xl mx-auto relative z-10">Join Lexend Scholar today and book your first lesson with a native tutor who understands your goals.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                <button className="px-10 py-5 bg-white text-primary rounded-2xl font-bold text-lg hover:bg-surface-container transition-colors shadow-xl">Get Started Now</button>
                <button className="px-10 py-5 bg-white/10 text-on-primary rounded-2xl font-bold text-lg hover:bg-white/20 transition-colors backdrop-blur-sm">View All Tutors</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-950 w-full py-12 px-6 flex flex-col items-center space-y-8 border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl w-full flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-bold text-slate-900 dark:text-white">Lexend Scholar</div>
          <div className="flex flex-wrap justify-center gap-8">
            <a className="text-slate-500 hover:text-blue-600 font-['Lexend'] text-sm transition-colors duration-200" href="#">About Us</a>
            <a className="text-slate-500 hover:text-blue-600 font-['Lexend'] text-sm transition-colors duration-200" href="#">Contact</a>
            <a className="text-slate-500 hover:text-blue-600 font-['Lexend'] text-sm transition-colors duration-200" href="#">Privacy Policy</a>
            <a className="text-slate-500 hover:text-blue-600 font-['Lexend'] text-sm transition-colors duration-200" href="#">Terms of Service</a>
            <a className="text-slate-500 hover:text-blue-600 font-['Lexend'] text-sm transition-colors duration-200" href="#">FAQ</a>
          </div>
          <div className="flex gap-4">
            <button className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all">
              <GlobeAltIcon className="w-5 h-5 flex-shrink-0" />
            </button>
            <button className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all">
              <ChatBubbleOvalLeftIcon className="w-5 h-5 flex-shrink-0" />
            </button>
          </div>
        </div>
        <p className="font-['Lexend'] text-sm text-slate-500 dark:text-slate-400 text-center max-w-2xl">
            © 2024 Lexend Scholar. Empowering global communication through modern academic excellence.
        </p>
      </footer>
    </div>
  );
}
