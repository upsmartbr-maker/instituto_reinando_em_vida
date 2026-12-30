import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Users, Target, CheckCircle2, X } from 'lucide-react';
import { useApp, Project } from '../context/AppContext';

interface SocialActionsProps {
  setCurrentTab: (tab: string) => void;
}

export const SocialActions: React.FC<SocialActionsProps> = ({ setCurrentTab }) => {
  const { t } = useTranslation();
  const { projects } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: t('actions.all') },
    { id: 'children', label: t('actions.children') },
    { id: 'families', label: t('actions.families') },
    { id: 'food', label: t('actions.food') },
    { id: 'education', label: t('actions.education') },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1.5 rounded-full border border-brand-200">
          Transformação Comunitária
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          {t('actions.title')}
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          {t('actions.subtitle')}
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all ${
              selectedCategory === cat.id
                ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col group"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
                {project.category}
              </span>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-2xl font-extrabold leading-tight">
                  {project.title}
                </h3>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
              <p className="text-slate-600 text-sm leading-relaxed">
                {project.description}
              </p>

              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 font-medium block">Meta Financeira</span>
                  <span className="font-bold text-slate-800 text-sm">{project.goal}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-medium block">Impacto Direto</span>
                  <span className="font-bold text-brand-600 text-sm">{project.impact}</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 pt-2">
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="flex-1 py-3 px-4 rounded-xl border border-brand-600 text-brand-600 font-bold text-sm hover:bg-brand-50 transition-colors text-center"
                >
                  {t('actions.detailsButton')}
                </button>
                <button
                  onClick={() => setCurrentTab('donations')}
                  className="py-3 px-5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md transition-colors flex items-center space-x-1"
                >
                  <Heart className="w-4 h-4 fill-current mr-1" />
                  <span>Apoiar</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-100 relative">
            <div className="relative h-72">
              <img
                src={activeModalProject.image}
                alt={activeModalProject.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveModalProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="px-3 py-1 rounded-full bg-brand-500 text-white text-xs font-bold uppercase tracking-wider inline-block mb-2">
                  {activeModalProject.category}
                </span>
                <h3 className="text-3xl font-extrabold">{activeModalProject.title}</h3>
              </div>
            </div>

            <div className="p-8 space-y-6">
              <div className="space-y-3">
                <h4 className="text-lg font-bold text-slate-900">Sobre o Projeto</h4>
                <p className="text-slate-600 text-base leading-relaxed">
                  {activeModalProject.description}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100">
                <h4 className="text-sm font-bold uppercase text-slate-400 tracking-wider">Metas & Indicadores</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <Target className="w-6 h-6 text-brand-600" />
                    <div>
                      <span className="text-xs text-slate-500 block">Objetivo Mensal</span>
                      <span className="text-sm font-extrabold text-slate-900">{activeModalProject.goal}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <Users className="w-6 h-6 text-ocean-600" />
                    <div>
                      <span className="text-xs text-slate-500 block">Público Atendido</span>
                      <span className="text-sm font-extrabold text-slate-900">{activeModalProject.impact}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end space-x-4">
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50"
                >
                  Fechar
                </button>
                <button
                  onClick={() => {
                    setActiveModalProject(null);
                    setCurrentTab('donations');
                  }}
                  className="px-8 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm shadow-lg shadow-brand-600/30 flex items-center space-x-2"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span>Apoiar este Projeto Agora</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
