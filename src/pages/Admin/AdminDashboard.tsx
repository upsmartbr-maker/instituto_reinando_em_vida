import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Shield, CreditCard, PhoneCall, Users, FileCode2, Save, Download, Plus, Trash2, CheckCircle2, Search, ExternalLink } from 'lucide-react';
import { useApp, Volunteer } from '../../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { t } = useTranslation();
  const {
    siteSettings,
    updateSiteSettings,
    volunteers,
    updateVolunteerStatus,
    deleteVolunteer,
    exportVolunteersCsv,
    bulletins,
    addBulletin,
    deleteBulletin,
    pdfResources,
    addPdfResource,
    deletePdfResource,
    videoResources,
    addVideoResource,
    deleteVideoResource
  } = useApp();

  const [activeTab, setActiveTab] = useState<'payments' | 'contact' | 'volunteers' | 'cms'>('payments');
  const [saveToast, setSaveToast] = useState(false);

  // Settings Forms State
  const [settingsForm, setSettingsForm] = useState({ ...siteSettings });

  // Volunteer Filter State
  const [volunteerSearch, setVolunteerSearch] = useState('');
  const [volunteerStatusFilter, setVolunteerStatusFilter] = useState<string>('all');

  // CMS New Item Forms
  const [newBulletin, setNewBulletin] = useState({
    title: '',
    category: 'Ação Social',
    content: '',
    author: 'Equipe de Comunicação',
    image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1000&auto=format&fit=crop'
  });

  const [newPdf, setNewPdf] = useState({
    title: '',
    description: '',
    fileSize: '3.5 MB',
    pages: 15,
    downloadUrl: '#'
  });

  const [newVideo, setNewVideo] = useState({
    title: '',
    category: 'Capacitação',
    duration: '15:00',
    embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop'
  });

  const triggerToast = () => {
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 3000);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings(settingsForm);
    triggerToast();
  };

  const filteredVolunteers = volunteers.filter((v) => {
    const matchesSearch = v.name.toLowerCase().includes(volunteerSearch.toLowerCase()) ||
      v.email.toLowerCase().includes(volunteerSearch.toLowerCase()) ||
      v.city.toLowerCase().includes(volunteerSearch.toLowerCase());
    const matchesStatus = volunteerStatusFilter === 'all' || v.status === volunteerStatusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0 border border-slate-800">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-brand-600 flex items-center justify-center text-white">
            <Shield className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              {t('admin.title')}
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              {t('admin.subtitle')}
            </p>
          </div>
        </div>

        {saveToast && (
          <div className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center space-x-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span>Configurações salvas com sucesso!</span>
          </div>
        )}
      </div>

      {/* Main Grid: Sidebar + Module Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Nav */}
        <div className="lg:col-span-3 space-y-2">
          <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm space-y-1">
            
            <button
              onClick={() => setActiveTab('payments')}
              className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-bold flex items-center space-x-3 transition-colors ${
                activeTab === 'payments'
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <CreditCard className="w-5 h-5" />
              <span>{t('admin.tabPayments')}</span>
            </button>

            <button
              onClick={() => setActiveTab('contact')}
              className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-bold flex items-center space-x-3 transition-colors ${
                activeTab === 'contact'
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <PhoneCall className="w-5 h-5" />
              <span>{t('admin.tabContact')}</span>
            </button>

            <button
              onClick={() => setActiveTab('volunteers')}
              className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-bold flex items-center justify-between transition-colors ${
                activeTab === 'volunteers'
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5" />
                <span>{t('admin.tabVolunteers')}</span>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-mono font-extrabold ${activeTab === 'volunteers' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'}`}>
                {volunteers.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('cms')}
              className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-bold flex items-center space-x-3 transition-colors ${
                activeTab === 'cms'
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <FileCode2 className="w-5 h-5" />
              <span>{t('admin.tabCMS')}</span>
            </button>

          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-md">
          
          {/* TAB 1: PAYMENTS & CRYPTO WALLET SETTINGS */}
          {activeTab === 'payments' && (
            <form onSubmit={handleSaveSettings} className="space-y-6 animate-in fade-in">
              <h2 className="text-xl font-extrabold text-slate-900 border-b pb-4">
                Credenciais de Pagamento & Carteiras de Criptomoeda
              </h2>

              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                  Gateways Tradicionais (Stripe & PayPal)
                </h3>
                
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-600">Stripe Publishable Key</label>
                  <input
                    type="text"
                    value={settingsForm.stripePublishableKey}
                    onChange={(e) => setSettingsForm({ ...settingsForm, stripePublishableKey: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 font-mono text-xs text-slate-800"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-600">PayPal Client ID</label>
                  <input
                    type="text"
                    value={settingsForm.paypalClientId}
                    onChange={(e) => setSettingsForm({ ...settingsForm, paypalClientId: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 font-mono text-xs text-slate-800"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                  Endereços Públicos de Carteiras Cripto
                </h3>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-600">Bitcoin (BTC) Public Wallet Address</label>
                  <input
                    type="text"
                    value={settingsForm.cryptoWallets.btc}
                    onChange={(e) => setSettingsForm({
                      ...settingsForm,
                      cryptoWallets: { ...settingsForm.cryptoWallets, btc: e.target.value }
                    })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 font-mono text-xs text-slate-800"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-600">Ethereum (ETH) Public Wallet Address</label>
                  <input
                    type="text"
                    value={settingsForm.cryptoWallets.eth}
                    onChange={(e) => setSettingsForm({
                      ...settingsForm,
                      cryptoWallets: { ...settingsForm.cryptoWallets, eth: e.target.value }
                    })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 font-mono text-xs text-slate-800"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-600">Tether (USDT) Public Wallet Address</label>
                  <input
                    type="text"
                    value={settingsForm.cryptoWallets.usdt}
                    onChange={(e) => setSettingsForm({
                      ...settingsForm,
                      cryptoWallets: { ...settingsForm.cryptoWallets, usdt: e.target.value }
                    })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 font-mono text-xs text-slate-800"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm shadow-md flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{t('admin.save')}</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: CONTACT & SOCIAL LINKS MANAGEMENT */}
          {activeTab === 'contact' && (
            <form onSubmit={handleSaveSettings} className="space-y-6 animate-in fade-in">
              <h2 className="text-xl font-extrabold text-slate-900 border-b pb-4">
                Gerenciador de Contatos & Redes Sociais Institucionais
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-600">Telefone / WhatsApp Principal</label>
                  <input
                    type="text"
                    value={settingsForm.phone}
                    onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-600">E-mail Oficial</label>
                  <input
                    type="email"
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-sm"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-600">Endereço Físico Completo</label>
                  <input
                    type="text"
                    value={settingsForm.address}
                    onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                  URLs das Redes Sociais
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-600">Link Instagram</label>
                    <input
                      type="url"
                      value={settingsForm.instagram}
                      onChange={(e) => setSettingsForm({ ...settingsForm, instagram: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-xs"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-600">Link Facebook</label>
                    <input
                      type="url"
                      value={settingsForm.facebook}
                      onChange={(e) => setSettingsForm({ ...settingsForm, facebook: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-xs"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-600">Link YouTube</label>
                    <input
                      type="url"
                      value={settingsForm.youtube}
                      onChange={(e) => setSettingsForm({ ...settingsForm, youtube: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-xs"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-600">Link Direto WhatsApp</label>
                    <input
                      type="url"
                      value={settingsForm.whatsapp}
                      onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm shadow-md flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{t('admin.save')}</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: VOLUNTEER MANAGEMENT */}
          {activeTab === 'volunteers' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    Gestão de Voluntários Inscritos
                  </h2>
                  <p className="text-xs text-slate-500">
                    Altere o status ou exporte os dados cadastrados.
                  </p>
                </div>

                <button
                  onClick={exportVolunteersCsv}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md flex items-center justify-center space-x-2 shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>{t('admin.exportCsv')}</span>
                </button>
              </div>

              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Filtrar por nome, e-mail ou cidade..."
                    value={volunteerSearch}
                    onChange={(e) => setVolunteerSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-brand-500"
                  />
                </div>

                <select
                  value={volunteerStatusFilter}
                  onChange={(e) => setVolunteerStatusFilter(e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 bg-white outline-none"
                >
                  <option value="all">Todos os Status</option>
                  <option value="pending">Pendente</option>
                  <option value="contacted">Contatado</option>
                  <option value="approved">Aprovado</option>
                </select>
              </div>

              {/* Volunteers Table */}
              <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700 uppercase font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-3">Nome / Contato</th>
                      <th className="p-3">Cidade</th>
                      <th className="p-3">Área de Interesse</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {filteredVolunteers.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="p-6 text-center text-slate-400">
                          Nenhum voluntário encontrado para estes filtros.
                        </td>
                      </tr>
                    ) : (
                      filteredVolunteers.map((vol) => (
                        <tr key={vol.id} className="hover:bg-slate-50">
                          <td className="p-3">
                            <span className="font-bold text-slate-900 block">{vol.name}</span>
                            <span className="text-slate-400 block">{vol.email} • {vol.whatsapp}</span>
                          </td>
                          <td className="p-3 text-slate-600">{vol.city}</td>
                          <td className="p-3">
                            <span className="font-semibold text-brand-700">{vol.area}</span>
                            <span className="text-slate-400 block">{vol.availability}</span>
                          </td>
                          <td className="p-3">
                            <select
                              value={vol.status}
                              onChange={(e) => updateVolunteerStatus(vol.id, e.target.value as Volunteer['status'])}
                              className={`px-2.5 py-1 rounded-lg font-extrabold text-xs outline-none ${
                                vol.status === 'approved'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : vol.status === 'contacted'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              <option value="pending">Pendente</option>
                              <option value="contacted">Contatado</option>
                              <option value="approved">Aprovado</option>
                            </select>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => deleteVolunteer(vol.id)}
                              className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                              title="Remover"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: CMS CONTENT MANAGER */}
          {activeTab === 'cms' && (
            <div className="space-y-10 animate-in fade-in">
              <h2 className="text-xl font-extrabold text-slate-900 border-b pb-4">
                Gerenciador de Conteúdo CMS
              </h2>

              {/* SECTION: DAILY BULLETINS */}
              <div className="space-y-4">
                <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider flex items-center justify-between">
                  <span>1. Novo Boletim Diário</span>
                  <span className="text-xs text-slate-400 font-normal">({bulletins.length} publicados)</span>
                </h3>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    addBulletin(newBulletin);
                    setNewBulletin({
                      title: '',
                      category: 'Ação Social',
                      content: '',
                      author: 'Equipe de Comunicação',
                      image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1000&auto=format&fit=crop'
                    });
                    triggerToast();
                  }}
                  className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Título do Boletim"
                    value={newBulletin.title}
                    onChange={(e) => setNewBulletin({ ...newBulletin, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                  />
                  <textarea
                    rows={3}
                    required
                    placeholder="Conteúdo informativo do boletim..."
                    value={newBulletin.content}
                    onChange={(e) => setNewBulletin({ ...newBulletin, content: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium resize-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-brand-600 text-white font-bold text-xs flex items-center space-x-1"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Publicar Boletim</span>
                  </button>
                </form>

                {/* Published Bulletins List */}
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {bulletins.map((b) => (
                    <div key={b.id} className="p-3 bg-white border border-slate-100 rounded-xl flex items-center justify-between text-xs">
                      <div>
                        <strong className="text-slate-900 block">{b.title}</strong>
                        <span className="text-slate-400">{b.date} • {b.author}</span>
                      </div>
                      <button onClick={() => deleteBulletin(b.id)} className="text-rose-500 hover:bg-rose-50 p-1 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION: PDF BOOKLETS */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider flex items-center justify-between">
                  <span>2. Cadastrar Apostila PDF</span>
                  <span className="text-xs text-slate-400 font-normal">({pdfResources.length} disponíveis)</span>
                </h3>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    addPdfResource(newPdf);
                    setNewPdf({
                      title: '',
                      description: '',
                      fileSize: '3.5 MB',
                      pages: 15,
                      downloadUrl: '#'
                    });
                    triggerToast();
                  }}
                  className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Título da Apostila / Cartilha PDF"
                    value={newPdf.title}
                    onChange={(e) => setNewPdf({ ...newPdf, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Breve Descrição do Conteúdo"
                    value={newPdf.description}
                    onChange={(e) => setNewPdf({ ...newPdf, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center space-x-1"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Adicionar PDF</span>
                  </button>
                </form>
              </div>

              {/* SECTION: VIDEO LESSONS */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider flex items-center justify-between">
                  <span>3. Cadastrar Videoaula</span>
                  <span className="text-xs text-slate-400 font-normal">({videoResources.length} disponíveis)</span>
                </h3>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    addVideoResource(newVideo);
                    setNewVideo({
                      title: '',
                      category: 'Capacitação',
                      duration: '15:00',
                      embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
                      thumbnail: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop'
                    });
                    triggerToast();
                  }}
                  className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Título da Videoaula"
                    value={newVideo.title}
                    onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                  />
                  <input
                    type="url"
                    required
                    placeholder="URL Embed do Vídeo (ex: YouTube embed)"
                    value={newVideo.embedUrl}
                    onChange={(e) => setNewVideo({ ...newVideo, embedUrl: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-ocean-600 text-white font-bold text-xs flex items-center space-x-1"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Adicionar Videoaula</span>
                  </button>
                </form>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
