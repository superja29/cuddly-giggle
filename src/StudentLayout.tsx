import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AcademicCapIcon,
  Squares2X2Icon,
  MapIcon,
  UsersIcon,
  BookOpenIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
  MagnifyingGlassIcon,
  BellIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';

interface StudentLayoutProps {
  children: React.ReactNode;
}

export default function StudentLayout({ children }: StudentLayoutProps) {
  const location = useLocation();

  const getNavClass = (path: string) => {
    const isActive = location.pathname === path;
    if (isActive) {
      return "flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-700 rounded-lg mx-2 transition-all duration-200 ease-in-out";
    }
    return "flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-lg mx-2 transition-all duration-200 ease-in-out";
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen">
      {/* SideNavBar Component */}
      <aside className="fixed left-0 top-0 h-screen w-64 border-r border-slate-100 bg-white flex flex-col py-6 gap-2 z-50 shadow-lg shadow-blue-500/5">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <AcademicCapIcon className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-blue-700 leading-none">Lexend Scholar</h1>
              <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mt-1">Student Portal</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 space-y-1">
          <Link to="/student/dashboard" className={getNavClass('/student/dashboard')}>
            <Squares2X2Icon className="w-5 h-5 flex-shrink-0" />
            <span className="font-medium text-sm">Overview</span>
          </Link>
          <Link to="/student/plan" className={getNavClass('/student/plan')}>
            <MapIcon className="w-5 h-5 flex-shrink-0" />
            <span className="font-medium text-sm">Study Plan</span>
          </Link>
          <Link to="/student/tutors" className={getNavClass('/student/tutors')}>
            <UsersIcon className="w-5 h-5 flex-shrink-0" />
            <span className="font-medium text-sm">Tutors</span>
          </Link>
          <Link to="/student/library" className={getNavClass('/student/library')}>
            <BookOpenIcon className="w-5 h-5 flex-shrink-0" />
            <span className="font-medium text-sm">Library</span>
          </Link>
        </nav>
        
        <div className="px-4 mb-6">
          <button className="w-full py-3 bg-primary text-white rounded-xl font-semibold text-sm shadow-lg shadow-primary/25 hover:scale-[0.98] transition-all">
            Book a Lesson
          </button>
        </div>
        
        <div className="border-t border-slate-50 pt-4 space-y-1">
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-lg mx-2 transition-all duration-200 ease-in-out" href="#">
            <UserCircleIcon className="w-5 h-5 flex-shrink-0" />
            <span className="font-medium text-sm">Profile</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-lg mx-2 transition-all duration-200 ease-in-out" href="#">
            <ArrowRightOnRectangleIcon className="w-5 h-5 flex-shrink-0" />
            <span className="font-medium text-sm">Logout</span>
          </a>
        </div>
      </aside>

      {/* TopAppBar Component */}
      <header className="fixed top-0 right-0 left-64 z-40 bg-white/90 backdrop-blur-md flex justify-between items-center h-16 px-6 shadow-sm border-b border-slate-100/50">
        <div className="flex items-center flex-1 max-w-xl">
          <div className="relative w-full">
            <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input className="w-full bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Search tutors, courses, or resources..." type="text" />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
            <BellIcon className="w-6 h-6" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
          </button>
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
            <Cog6ToothIcon className="w-6 h-6" />
          </button>
          <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
          <div className="flex items-center gap-3 cursor-pointer p-1 pr-3 rounded-full hover:bg-slate-50 transition-colors">
            <span className="text-sm font-semibold text-slate-700 pl-2">Leo Richardson</span>
            <img alt="Student profile photo" className="w-9 h-9 rounded-full object-cover border-2 border-primary/10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEti36NeM_-LWawNS2227M7CNK8FSA21iN3f2iFRJP3mde0yRUNOKU_47YJgASe_MDeo3uDwuz2hUCXX-wWWJpgvixnMrCUfNbBs_sV9nbCCjUkHYRKPRTFwFEatxklUPQD-qw1oc5QwmdTiKeEprBqbL20Uvsk2CWr11ICFDpkZy_LrF3GFpZ2Yr1EHLXUEPHtdeuVujQCrnUr2iRLZi-dKU4FKbQFxifWx44iE1CPD3oAB55G0lHl7IHcgg66U40N1retkt8gdQ" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="ml-64 pt-16 min-h-screen">
        {children}
      </main>
    </div>
  );
}
