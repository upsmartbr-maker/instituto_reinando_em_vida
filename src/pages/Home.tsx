import React from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Users, Sparkles, ArrowRight, ShieldCheck, Newspaper, Award, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface HomeProps {
  setCurrentTab: (tab: string) => void;
}

export const Home: React.FC<HomeProps> = ({ setCurrentTab }) => {
  const { t } = useTranslation();
  const { projects, bulletins } = useApp();

  const featuredProjects = projects.slice(0, 3);
  const latestBulletin = bulletins[0];

  return (
    <div className="space-y-20 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-brand-950 text-white pt-12 pb-24 lg:pt-20 lg:pb-32">
        {/* Decorative background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-ocean-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-brand-400" />
                <span>{t('hero.badge')}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white">
                {t('hero.headline')}
              </h1>

              <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                {t('hero.subtitle')}
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={() => setCurrentTab('donations')}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-500 to-ocean-500 hover:from-brand-600 hover:to-ocean-600 text-white font-extrabold text-base shadow-xl shadow-brand-500/30 hover:shadow-2xl transition-all transform hover:-translate-y-1 flex items-center justify-center space-x-2"
                >
                  <Heart className="w-5 h-5 fill-current text-white" />
                  <span>{t('hero.ctaSupport')}</span>
                </button>

                <button
                  onClick={() => setCurrentTab('volunteers')}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-base border border-white/20 backdrop-blur-md transition-all flex items-center justify-center space-x-2"
                >
                  <Users className="w-5 h-5 text-brand-400" />
                  <span>{t('hero.ctaVolunteer')}</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-8 border-t border-slate-800 flex items-center justify-center lg:justify-start space-x-6 text-xs text-slate-400">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-brand-400" />
                  <span>Transparência Total</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-brand-400" />
                  <span>Organização Credenciada</span>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Card Grid */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
                  <img
                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000&auto=format&fit=crop"
                    alt="Crianças sorrindo no Instituto Reinando em Vida"
                    className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-white/10 text-white">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-400">Impacto Direto</span>
                    <p className="text-sm font-semibold mt-1">
                      "Cuidando de cada criança como a promessa de um futuro brilhante e cheio de dignidade."
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Impact Metrics Counter */}
      <section className="-mt-16 relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
          
          <div className="pt-4 md:pt-0 space-y-2">
            <div className="text-4xl sm:text-5xl font-black text-brand-600 tracking-tight">
              +500
            </div>
            <div className="text-base font-bold text-slate-800">
              {t('hero.statChildren')}
            </div>
            <p className="text-xs text-slate-500">Alimentação, reforço escolar e apoio socioemocional</p>
          </div>

          <div className="pt-6 md:pt-0 space-y-2">
            <div className="text-4xl sm:text-5xl font-black text-ocean-600 tracking-tight">
              +20
            </div>
            <div className="text-base font-bold text-slate-800">
              {t('hero.statProjects')}
            </div>
            <p className="text-xs text-slate-500">Iniciativas em saúde, nutrição e capacitação profissional</p>
          </div>

          <div className="pt-6 md:pt-0 space-y-2">
            <div className="text-4xl sm:text-5xl font-black text-amber-500 tracking-tight">
              +100
            </div>
            <div className="text-base font-bold text-slate-800">
              {t('hero.statVolunteers')}
            </div>
            <p className="text-xs text-slate-500">Mãos dedicadas a fazer a diferença semanalmente</p>
          </div>

        </div>
      </section>

      {/* Featured Social Actions Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0">
          <div>
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">Projetos em Destaque</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
              {t('actions.title')}
            </h2>
          </div>
          <button
            onClick={() => setCurrentTab('actions')}
            className="inline-flex items-center space-x-2 text-brand-600 hover:text-brand-700 font-bold text-sm group"
          >
            <span>Ver Todos os Projetos</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProjects.map((proj) => (
            <div
              key={proj.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
                  {proj.category}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">
                    Impacto: <strong className="text-brand-600">{proj.impact}</strong>
                  </span>
                  <button
                    onClick={() => setCurrentTab('actions')}
                    className="p-2 rounded-xl bg-slate-50 hover:bg-brand-600 hover:text-white text-slate-700 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Daily Bulletin Preview */}
      {latestBulletin && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-brand-900 via-slate-900 to-slate-900 rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden shadow-2xl border border-brand-800/40">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-bold uppercase tracking-wider">
                  <Newspaper className="w-4 h-4 text-brand-400" />
                  <span>Último Boletim Diário • {latestBulletin.date}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-white">
                  {latestBulletin.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed line-clamp-3">
                  {latestBulletin.content}
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => setCurrentTab('library')}
                    className="px-6 py-3 rounded-xl bg-white text-slate-900 hover:bg-brand-50 font-bold text-sm transition-colors shadow-md flex items-center space-x-2"
                  >
                    <span>{t('library.readBulletin')}</span>
                    <ArrowRight className="w-4 h-4 text-brand-600" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg h-64">
                  <img
                    src={latestBulletin.image}
                    alt={latestBulletin.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* Final Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 bg-gradient-to-r from-ocean-500 to-brand-600 rounded-3xl p-10 sm:p-14 text-white shadow-xl">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Você Pode Ser a Resposta que Alguém Espera
        </h2>
        <p className="text-base sm:text-lg max-w-2xl mx-auto text-white/90 leading-relaxed font-medium">
          Seja doando R$ 10,00 ou dedicando 2 horas da sua semana como voluntário, a sua atitude transforma o futuro de vidas reais.
        </p>
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <button
            onClick={() => setCurrentTab('donations')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white text-brand-700 hover:bg-slate-50 font-extrabold text-base shadow-lg transition-all"
          >
            {t('nav.donateNow')}
          </button>
          <button
            onClick={() => setCurrentTab('volunteers')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-base transition-all"
          >
            {t('hero.ctaVolunteer')}
          </button>
        </div>
      </section>

    </div>
  );
};
