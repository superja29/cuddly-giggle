import React from 'react';
import DashboardLayout from './DashboardLayout';
import { 
  ArrowDownTrayIcon,
  PencilSquareIcon,
  DocumentIcon,
  DocumentTextIcon,
  SpeakerWaveIcon,
  PlusIcon
} from '@heroicons/react/24/outline';

const DUMMY_RESOURCES = [
  {
    id: 1,
    title: 'Advanced Phrasal Verbs',
    category: 'Grammar Worksheets',
    type: 'PDF',
    size: '2.4 MB',
    icon: DocumentTextIcon,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50'
  },
  {
    id: 2,
    title: 'Business Intro Roleplay',
    category: 'ESL Lesson Plans',
    type: 'DOCX',
    size: '1.1 MB',
    icon: DocumentIcon,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50'
  },
  {
    id: 3,
    title: 'Native Speaker Interview #4',
    category: 'Audio Materials',
    type: 'MP3',
    size: '8.5 MB',
    icon: SpeakerWaveIcon,
    color: 'text-purple-500',
    bgColor: 'bg-purple-50'
  },
  {
    id: 4,
    title: 'IELTS Speaking Section 2 Tips',
    category: 'ESL Lesson Plans',
    type: 'PDF',
    size: '3.2 MB',
    icon: DocumentTextIcon,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50'
  }
];

export default function Resources() {
  return (
    <DashboardLayout>
      <div className="p-8 pb-12 w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Teaching Resources</h1>
            <p className="text-slate-500 mt-1">Manage your worksheets, plans, and audio materials.</p>
          </div>
          
          <div className="flex items-center gap-3">
             <button className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-primary/20 hover:scale-[0.98] transition-all flex items-center gap-2">
              <PlusIcon className="w-5 h-5" />
              Upload Resource
            </button>
          </div>
        </div>

        {/* Categories Tab */}
        <div className="flex space-x-2 mb-8 overflow-x-auto pb-2">
          <button className="px-5 py-2 bg-slate-900 text-white rounded-full text-sm font-bold shadow-sm whitespace-nowrap">All Files</button>
          <button className="px-5 py-2 bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 rounded-full text-sm font-bold transition whitespace-nowrap">Grammar Worksheets</button>
          <button className="px-5 py-2 bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 rounded-full text-sm font-bold transition whitespace-nowrap">ESL Lesson Plans</button>
          <button className="px-5 py-2 bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 rounded-full text-sm font-bold transition whitespace-nowrap">Audio Materials</button>
        </div>

        {/* Action/Curriculum callout */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-6 flex flex-col items-start gap-4">
          <div>
            <h3 className="font-bold text-blue-900 text-lg">Curriculum Builder</h3>
            <p className="text-sm text-blue-700 mt-1 max-w-2xl">Combine individual resources into structured learning paths for your students. Create custom bundles to assign directly before lessons.</p>
          </div>
          <button className="px-4 py-2 bg-white border border-blue-200 text-primary font-bold text-sm rounded-xl shadow-sm hover:bg-slate-50 transition">
            Create Path
          </button>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DUMMY_RESOURCES.map(resource => (
            <div key={resource.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:border-primary/30 hover:shadow-md transition group">
              <div className={`w-12 h-12 rounded-xl ${resource.bgColor} flex items-center justify-center mb-4`}>
                <resource.icon className={`w-6 h-6 ${resource.color}`} />
              </div>
              
              <div className="mb-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">{resource.category}</span>
                <h3 className="font-bold text-slate-900 mt-1 line-clamp-2" title={resource.title}>
                  {resource.title}
                </h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs font-semibold text-slate-500 bg-surface px-2 py-0.5 rounded">{resource.type}</span>
                  <span className="text-xs font-medium text-slate-400">{resource.size}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-slate-50 relative mt-4">
                <button className="flex-1 justify-center py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-sm font-bold transition flex items-center gap-2">
                  <ArrowDownTrayIcon className="w-4 h-4" />
                </button>
                <button className="flex-1 justify-center py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-sm font-bold transition flex items-center gap-2">
                  <PencilSquareIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
