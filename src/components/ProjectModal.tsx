import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { X, ExternalLink, Cpu, Target, CheckCircle } from 'lucide-react';

interface ProjectDetail {
  id: string;
  title: string;
  problem_statement: string;
  role: string;
  approach_solution: string;
  result_outcome: string;
  project_url: string;
  tech_stack: string;
  thumbnail_url: string;
}

export default function ProjectModal({ projectId }: { projectId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState<ProjectDetail | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    const { data: project } = await supabase
      .from('projects')
      .select('*')
      .eq('id', projectId)
      .single();
    setData(project);
    setLoading(false);
  };

  const handleOpen = () => {
    setIsOpen(true);
    if (!data) fetchData();
  };

  return (
    <>
      {/* Nút trigger (bọc quanh Card dự án) */}
      <div onClick={handleOpen} className="group cursor-pointer">
        <slot name="trigger" />
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/90 backdrop-blur-sm p-4 md:p-8">
          <div className="relative w-full max-w-6xl h-full max-h-[90vh] overflow-y-auto bg-white border border-slate-200 shadow-2xl rounded-2xl flex flex-col md:flex-row">
            
            {/* Nút đóng */}
            <button onClick={() => setIsOpen(false)} className="absolute right-6 top-6 z-20 p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X className="w-6 h-6 text-slate-500" />
            </button>

            {loading ? (
              /* Skeleton Loading theo phong cách Hacker [cite: 93] */
              <div className="flex-1 p-12 space-y-8 animate-pulse">
                <div className="h-12 bg-slate-100 rounded-md w-1/3"></div>
                <div className="h-64 bg-slate-50 rounded-xl"></div>
                <div className="grid grid-cols-3 gap-8">
                  <div className="h-32 bg-slate-50 rounded-md"></div>
                  <div className="h-32 bg-slate-50 rounded-md col-span-2"></div>
                </div>
              </div>
            ) : data && (
              <>
                {/* Sidebar (Thông tin nhanh)  */}
                <aside className="w-full md:w-80 border-r border-slate-100 bg-slate-50/50 p-8 pt-12">
                  <div className="sticky top-0 space-y-8">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Role</h4>
                      <p className="text-sm font-bold text-slate-900">{data.role}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Tech Stack</h4>
                      <p className="text-sm font-bold text-slate-900 leading-relaxed">{data.tech_stack}</p>
                    </div>
                    {data.project_url && (
                      <a href={data.project_url} target="_blank" className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:underline">
                        Live Preview <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </aside>

                {/* Main Content [cite: 18-34] */}
                <div className="flex-1 p-8 md:p-12 lg:p-16">
                  <header className="mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-slate-900 mb-6">{data.title}</h2>
                    <img src={data.thumbnail_url} alt={data.title} className="w-full aspect-[16/10] object-cover rounded-xl border border-slate-200 shadow-sm" />
                  </header>

                  <section className="space-y-16">
                    {/* Problem */}
                    <div>
                      <div className="flex items-center gap-3 mb-4 text-slate-900">
                        <Target className="w-6 h-6" />
                        <h3 className="text-xl font-bold">Problem</h3>
                      </div>
                      <p className="text-lg text-slate-600 leading-relaxed whitespace-pre-line">{data.problem_statement}</p>
                    </div>

                    {/* Solution */}
                    <div>
                      <div className="flex items-center gap-3 mb-4 text-slate-900">
                        <Cpu className="w-6 h-6" />
                        <h3 className="text-xl font-bold">Approach & Solution</h3>
                      </div>
                      <p className="text-lg text-slate-600 leading-relaxed whitespace-pre-line">{data.approach_solution}</p>
                    </div>

                    {/* Result */}
                    <div className="pb-12">
                      <div className="flex items-center gap-3 mb-4 text-slate-900">
                        <CheckCircle className="w-6 h-6" />
                        <h3 className="text-xl font-bold">Result & Outcome</h3>
                      </div>
                      <p className="text-lg text-slate-600 leading-relaxed whitespace-pre-line">{data.result_outcome}</p>
                    </div>
                  </section>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}