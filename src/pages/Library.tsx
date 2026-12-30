import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, Play, Newspaper, FileText, Search, ExternalLink, Calendar, User, X } from 'lucide-react';
import { useApp, Bulletin, PdfResource, VideoResource } from '../context/AppContext';

export const Library: React.FC = () => {
  const { t } = useTranslation();
  const { pdfResources, videoResources, bulletins } = useApp();

  const [activeTab, setActiveTab] = useState<'downloads' | 'videos' | 'bulletin'>('downloads');
  const [selectedBulletin, setSelectedBulletin] = useState<Bulletin | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoResource | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBulletins = bulletins.filter(
    (b) =>
      b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-200 inline-flex items-center space-x-1">
          <FileText className="w-3.5 h-3.5 mr-1" />
          <span>Conhecimento & Notícias</span>
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          {t('library.title')}
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          {t('library.subtitle')}
        </p>
      </div>

      {/* Main Tab Navigation */}
      <div className="flex justify-center border-b border-slate-200">
        <div className="flex space-x-2 sm:space-x-8">
          <button
            onClick={() => setActiveTab('downloads')}
            className={`pb-4 px-4 text-sm sm:text-base font-extrabold flex items-center space-x-2 border-b-2 transition-colors ${
              activeTab === 'downloads'
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Download className="w-5 h-5" />
            <span>{t('library.tabDownloads')}</span>
          </button>

          <button
            onClick={() => setActiveTab('videos')}
            className={`pb-4 px-4 text-sm sm:text-base font-extrabold flex items-center space-x-2 border-b-2 transition-colors ${
              activeTab === 'videos'
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Play className="w-5 h-5" />
            <span>{t('library.tabVideos')}</span>
          </button>

          <button
            onClick={() => setActiveTab('bulletin')}
            className={`pb-4 px-4 text-sm sm:text-base font-extrabold flex items-center space-x-2 border-b-2 transition-colors ${
              activeTab === 'bulletin'
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Newspaper className="w-5 h-5" />
            <span>{t('library.tabBulletin')}</span>
          </button>
        </div>
      </div>

      {/* TAB 1: DOWNLOADS (PDF BOOKLETS) */}
      {activeTab === 'downloads' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in">
          {pdfResources.map((pdf) => (
            <div
              key={pdf.id}
              className="bg-white rounded-3xl p-6 border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 leading-snug">
                  {pdf.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pdf.description}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <span>Tamanho: {pdf.fileSize}</span>
                  <span>{pdf.pages} Páginas</span>
                </div>
                <a
                  href={pdf.downloadUrl}
                  onClick={(e) => {
                    e.preventDefault();
                    alert(`Iniciando download da apostila PDF: "${pdf.title}"`);
                  }}
                  className="w-full py-3 rounded-xl bg-slate-900 hover:bg-brand-600 text-white font-bold text-sm flex items-center justify-center space-x-2 transition-colors shadow-md"
                >
                  <Download className="w-4 h-4" />
                  <span>{t('library.downloadButton')}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: VIDEO CLASSES */}
      {activeTab === 'videos' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in">
          {videoResources.map((video) => (
            <div
              key={video.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  onClick={() => setSelectedVideo(video)}
                  className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-brand-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"
                >
                  <Play className="w-6 h-6 fill-current ml-1" />
                </button>
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/80 text-white text-xs font-bold font-mono">
                  {video.duration}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-xs font-bold text-brand-600 uppercase tracking-wider block mb-1">
                    {video.category}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {video.title}
                  </h3>
                </div>

                <button
                  onClick={() => setSelectedVideo(video)}
                  className="w-full py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs flex items-center justify-center space-x-1"
                >
                  <span>{t('library.watchButton')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: DAILY BULLETIN BLOG FEED */}
      {activeTab === 'bulletin' && (
        <div className="space-y-8 animate-in fade-in">
          
          {/* Search Input */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Buscar boletins diários..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:border-brand-500 text-slate-900 text-sm font-medium outline-none bg-white shadow-sm"
            />
          </div>

          {/* Bulletins List */}
          <div className="space-y-6">
            {filteredBulletins.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                <div className="md:col-span-4 h-48 rounded-2xl overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="md:col-span-8 space-y-4">
                  <div className="flex items-center space-x-4 text-xs font-semibold text-slate-500">
                    <span className="flex items-center space-x-1 text-brand-600 font-bold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.date}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <User className="w-3.5 h-3.5" />
                      <span>{item.author}</span>
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold text-slate-900 leading-tight">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-2">
                    {item.content}
                  </p>

                  <button
                    onClick={() => setSelectedBulletin(item)}
                    className="px-5 py-2.5 rounded-xl bg-brand-50 text-brand-700 hover:bg-brand-100 font-bold text-sm transition-colors"
                  >
                    {t('library.readBulletin')}
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* Video Modal Player */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-950 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-800 relative">
            <div className="p-4 flex items-center justify-between border-b border-slate-800 text-white">
              <h4 className="font-bold text-sm">{selectedVideo.title}</h4>
              <button
                onClick={() => setSelectedVideo(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video w-full">
              <iframe
                src={selectedVideo.embedUrl}
                title={selectedVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* Bulletin Detail View Modal */}
      {selectedBulletin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 relative p-8 space-y-6">
            <button
              onClick={() => setSelectedBulletin(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-bold text-brand-600 uppercase tracking-widest">
                {selectedBulletin.category} • {selectedBulletin.date}
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900">
                {selectedBulletin.title}
              </h2>
            </div>

            <div className="h-64 rounded-2xl overflow-hidden">
              <img
                src={selectedBulletin.image}
                alt={selectedBulletin.title}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-slate-700 text-base leading-relaxed whitespace-pre-line">
              {selectedBulletin.content}
            </p>

            <div className="pt-4 border-t border-slate-100 text-xs text-slate-500">
              Publicado por: <strong>{selectedBulletin.author}</strong>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
