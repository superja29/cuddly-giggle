import React from 'react';
import DashboardLayout from './DashboardLayout';
import { 
  MagnifyingGlassIcon, 
  ChatBubbleLeftRightIcon, 
  EllipsisVerticalIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const DUMMY_STUDENTS = [
  {
    id: 1,
    name: 'Aris Thorne',
    level: 'B2 Upper Intermediate',
    goal: 'Business Negotiation',
    progress: 75,
    lastLesson: 'Oct 12',
    nextLesson: 'Oct 16',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEti36NeM_-LWawNS2227M7CNK8FSA21iN3f2iFRJP3mde0yRUNOKU_47YJgASe_MDeo3uDwuz2hUCXX-wWWJpgvixnMrCUfNbBs_sV9nbCCjUkHYRKPRTFwFEatxklUPQD-qw1oc5QwmdTiKeEprBqbL20Uvsk2CWr11ICFDpkZy_LrF3GFpZ2Yr1EHLXUEPHtdeuVujQCrnUr2iRLZi-dKU4FKbQFxifWx44iE1CPD3oAB55G0lHl7IHcgg66U40N1retkt8gdQ'
  },
  {
    id: 2,
    name: 'Elena Rossi',
    level: 'C1 Advanced',
    goal: 'Academic Writing (IELTS)',
    progress: 90,
    lastLesson: 'Oct 14',
    nextLesson: 'Oct 15',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDibRLHp4zKTTVoCeqBiuur7yhhp3nLX7Ok1Trs1piHz4TR2KpRjTIMMxr_lzUV2SGfaqvnUj2dmK5e_FfN-o05s8YT7fV78sHU3q1SRvj2qnbsiQIfIG42IqKMnZiuaCtGFHDsPDplwmJa8ooo7ui7egSSLS4iPaKd6nt-8qgbhR0kpAKiElFXj_jBexS_4VItaT8NcJoKySgt3Ua2lMq0qpgMoRC_vV5DFZhzM7H_rRVTO28veqUao-YHw4ZEdkdbPId1uNOl0iE'
  },
  {
    id: 3,
    name: 'Kaito Tanaka',
    level: 'A2 Elementary',
    goal: 'Conversational Fluency',
    progress: 30,
    lastLesson: 'Oct 10',
    nextLesson: 'Oct 17',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXw71nDXx3lYZ-C6w8_e4DlRlStmKmNhtZGlwplUx8MmQETD3qRnUFFjL3csrTSOH8dRFzVKxVPgIi2ULGLSzCfsfub4o-Q28XC5XvaBcLd6HKiVKbZLi5Yq5rM7F7_BdC8pfmOJJsJlHNgUV_8UAnYowIxJltmEi7TxRHLUqEVqL5YstkOJhjFQKqt1ueSKi3d_lTQLqH50wNgjBxpT1QAHuSGq-nRSW7JAefaF8zbXTQ9Zpt74R879xtJKtnL581LAaTO-p-c60'
  }
];

export default function Students() {
  return (
    <DashboardLayout>
      <div className="p-8 pb-12 w-full max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">My Students</h1>
            <p className="text-slate-500 mt-1">Track progress, levels, and upcoming goals.</p>
          </div>
          
          <div className="relative w-full md:w-80">
            <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name or level..." 
              className="w-full bg-white border border-slate-200 rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DUMMY_STUDENTS.map(student => (
            <div key={student.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative overflow-hidden group">
              {/* Optional decor */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-10 -mt-10 blur-xl group-hover:bg-primary/10 transition-colors"></div>
              
              <div className="flex justify-between items-start mb-4 relative z-10">
                <img 
                  src={student.avatar} 
                  alt={student.name} 
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-sm"
                />
                <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition">
                  <EllipsisVerticalIcon className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1 mb-4 relative z-10">
                <h3 className="font-bold text-lg text-slate-900">{student.name}</h3>
                <div className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-tertiary" />
                  <span className="text-sm font-medium text-slate-600">{student.level}</span>
                </div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Goal: {student.goal}</p>
              </div>

              <div className="mb-6">
                <div className="flex justify-between text-xs font-medium text-slate-500 mb-1.5">
                  <span>Course Progress</span>
                  <span>{student.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-primary h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${student.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div className="bg-surface p-3 rounded-xl border border-slate-50">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Last Class</span>
                  <span className="font-semibold text-slate-700">{student.lastLesson}</span>
                </div>
                <div className="bg-primary/5 p-3 rounded-xl border border-primary/10">
                  <span className="block text-[10px] font-bold text-primary/70 uppercase tracking-wider mb-1">Next Class</span>
                  <span className="font-semibold text-primary">{student.nextLesson}</span>
                </div>
              </div>

              <div className="flex gap-3 relative z-10">
                <button className="flex-1 py-2.5 border border-slate-200 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-50 transition">
                  View Profile
                </button>
                <button className="px-4 py-2.5 bg-primary text-white rounded-xl font-bold shadow-md shadow-primary/20 hover:scale-[0.98] transition flex justify-center items-center">
                  <ChatBubbleLeftRightIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
