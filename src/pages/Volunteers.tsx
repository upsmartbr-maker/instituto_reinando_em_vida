import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Users, CheckCircle, ArrowRight, ArrowLeft, Heart, Shield, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';

interface VolunteersProps {
  setCurrentTab: (tab: string) => void;
}

export const Volunteers: React.FC<VolunteersProps> = ({ setCurrentTab }) => {
  const { t } = useTranslation();
  const { addVolunteer } = useApp();

  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    city: '',
    area: 'Educação e Reforço Escolar',
    availability: 'Fins de Semana',
    termsAccepted: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      setFormData((prev) => ({ ...prev, [name]: target.checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!formData.name || !formData.email || !formData.whatsapp || !formData.city) {
        alert('Por favor, preencha todos os campos obrigatórios do Passo 1.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.termsAccepted) {
      alert('Você precisa aceitar os termos de voluntariado para prosseguir.');
      return;
    }

    addVolunteer({
      name: formData.name,
      email: formData.email,
      whatsapp: formData.whatsapp,
      city: formData.city,
      area: formData.area,
      availability: formData.availability,
    });

    setSubmitted(true);

    // Launch celebration confetti effect!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-200 inline-flex items-center space-x-1">
          <Sparkles className="w-3.5 h-3.5 mr-1" />
          <span>Fazer a Diferença</span>
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          {t('volunteer.title')}
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          {t('volunteer.subtitle')}
        </p>
      </div>

      {submitted ? (
        /* Success State */
        <div className="bg-white rounded-3xl p-10 sm:p-14 text-center border border-slate-100 shadow-2xl space-y-6 animate-in zoom-in-95 duration-300">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900">
            {t('volunteer.successMessage')}
          </h2>
          <p className="text-slate-600 max-w-lg mx-auto text-base">
            Sua inscrição foi registrada com sucesso no sistema do Instituto Reinando em Vida. Nossa equipe de coordenadores entrará em contato via WhatsApp ou E-mail.
          </p>
          <div className="pt-4 flex justify-center space-x-4">
            <button
              onClick={() => {
                setSubmitted(false);
                setStep(1);
                setFormData({
                  name: '',
                  email: '',
                  whatsapp: '',
                  city: '',
                  area: 'Educação e Reforço Escolar',
                  availability: 'Fins de Semana',
                  termsAccepted: false,
                });
              }}
              className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50"
            >
              Nova Inscrição
            </button>
            <button
              onClick={() => setCurrentTab('home')}
              className="px-8 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md"
            >
              Voltar ao Início
            </button>
          </div>
        </div>
      ) : (
        /* Multi-Step Form Container */
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
          
          {/* Progress Steps Header */}
          <div className="bg-slate-900 text-white p-6 sm:p-8">
            <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold uppercase tracking-wider">
              <div className={`pb-2 border-b-4 ${step >= 1 ? 'border-brand-500 text-brand-400' : 'border-slate-700 text-slate-500'}`}>
                {t('volunteer.step1')}
              </div>
              <div className={`pb-2 border-b-4 ${step >= 2 ? 'border-brand-500 text-brand-400' : 'border-slate-700 text-slate-500'}`}>
                {t('volunteer.step2')}
              </div>
              <div className={`pb-2 border-b-4 ${step >= 3 ? 'border-brand-500 text-brand-400' : 'border-slate-700 text-slate-500'}`}>
                {t('volunteer.step3')}
              </div>
            </div>
          </div>

          <form onSubmit={step === 3 ? handleSubmit : handleNext} className="p-8 sm:p-12 space-y-8">
            
            {/* STEP 1: Personal Details */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <h3 className="text-xl font-extrabold text-slate-900 border-b pb-3">
                  Informações Pessoais de Contato
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2 sm:col-span-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      {t('volunteer.name')} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ex: Maria Aparecida Santos"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-slate-900 text-sm font-medium outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      {t('volunteer.email')} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="seu.email@exemplo.com"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-slate-900 text-sm font-medium outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      {t('volunteer.whatsapp')} *
                    </label>
                    <input
                      type="tel"
                      name="whatsapp"
                      required
                      value={formData.whatsapp}
                      onChange={handleChange}
                      placeholder="+55 (11) 99999-9999"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-slate-900 text-sm font-medium outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      {t('volunteer.city')} *
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Ex: São Paulo - SP"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-slate-900 text-sm font-medium outline-none transition-all"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Area & Availability */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <h3 className="text-xl font-extrabold text-slate-900 border-b pb-3">
                  Área de Atuação & Horários
                </h3>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      {t('volunteer.area')}
                    </label>
                    <select
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-slate-900 text-sm font-medium outline-none bg-white transition-all"
                    >
                      <option value="Educação e Reforço Escolar">{t('volunteer.areaEducation')}</option>
                      <option value="Logística e Distribuição">{t('volunteer.areaLogistics')}</option>
                      <option value="Mídia e Comunicação">{t('volunteer.areaMedia')}</option>
                      <option value="Eventos e Produção">{t('volunteer.areaEvents')}</option>
                      <option value="Apoio Emocional e Social">{t('volunteer.areaSupport')}</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      {t('volunteer.availability')}
                    </label>
                    <select
                      name="availability"
                      value={formData.availability}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-slate-900 text-sm font-medium outline-none bg-white transition-all"
                    >
                      <option value="Dias Úteis (Manhã / Tarde)">{t('volunteer.availWeekdays')}</option>
                      <option value="Fins de Semana">{t('volunteer.availWeekends')}</option>
                      <option value="Flexível / Remoto">{t('volunteer.availFlexible')}</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Terms & Confirmation */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <h3 className="text-xl font-extrabold text-slate-900 border-b pb-3">
                  Revisão dos Dados & Aceite de Termos
                </h3>

                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 text-sm">
                  <div><strong>Nome:</strong> {formData.name}</div>
                  <div><strong>E-mail:</strong> {formData.email}</div>
                  <div><strong>WhatsApp:</strong> {formData.whatsapp}</div>
                  <div><strong>Cidade:</strong> {formData.city}</div>
                  <div><strong>Área de Atuação:</strong> {formData.area}</div>
                  <div><strong>Disponibilidade:</strong> {formData.availability}</div>
                </div>

                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="termsAccepted"
                    name="termsAccepted"
                    checked={formData.termsAccepted}
                    onChange={handleChange}
                    className="w-5 h-5 text-brand-600 rounded border-slate-300 focus:ring-brand-500 mt-0.5"
                  />
                  <label htmlFor="termsAccepted" className="text-xs text-slate-700 font-medium cursor-pointer leading-relaxed">
                    {t('volunteer.terms')}
                  </label>
                </div>
              </div>
            )}

            {/* Navigation Form Buttons */}
            <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 flex items-center space-x-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t('volunteer.back')}</span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="submit"
                className="px-8 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm shadow-lg shadow-brand-600/30 flex items-center space-x-2 transition-transform active:scale-95"
              >
                <span>{step === 3 ? t('volunteer.submit') : t('volunteer.next')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </form>
        </div>
      )}

    </div>
  );
};
