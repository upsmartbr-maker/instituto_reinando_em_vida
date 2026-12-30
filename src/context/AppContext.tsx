import React, { createContext, useContext, useState, useEffect } from 'react';

export interface SiteSettings {
  phone: string;
  email: string;
  address: string;
  instagram: string;
  facebook: string;
  youtube: string;
  whatsapp: string;
  stripePublishableKey: string;
  paypalClientId: string;
  cryptoWallets: {
    btc: string;
    eth: string;
    usdt: string;
  };
}

export interface Volunteer {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  city: string;
  area: string;
  availability: string;
  status: 'pending' | 'contacted' | 'approved';
  createdAt: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'children' | 'families' | 'food' | 'education';
  description: string;
  image: string;
  goal: string;
  impact: string;
}

export interface Bulletin {
  id: string;
  date: string;
  title: string;
  category: string;
  content: string;
  author: string;
  image: string;
}

export interface PdfResource {
  id: string;
  title: string;
  description: string;
  fileSize: string;
  pages: number;
  downloadUrl: string;
}

export interface VideoResource {
  id: string;
  title: string;
  category: string;
  duration: string;
  embedUrl: string;
  thumbnail: string;
}

interface AppContextType {
  siteSettings: SiteSettings;
  updateSiteSettings: (newSettings: Partial<SiteSettings>) => void;
  volunteers: Volunteer[];
  addVolunteer: (vol: Omit<Volunteer, 'id' | 'status' | 'createdAt'>) => void;
  updateVolunteerStatus: (id: string, status: Volunteer['status']) => void;
  deleteVolunteer: (id: string) => void;
  exportVolunteersCsv: () => void;
  projects: Project[];
  bulletins: Bulletin[];
  addBulletin: (b: Omit<Bulletin, 'id' | 'date'>) => void;
  deleteBulletin: (id: string) => void;
  pdfResources: PdfResource[];
  addPdfResource: (pdf: Omit<PdfResource, 'id'>) => void;
  deletePdfResource: (id: string) => void;
  videoResources: VideoResource[];
  addVideoResource: (video: Omit<VideoResource, 'id'>) => void;
  deleteVideoResource: (id: string) => void;
}

const defaultSettings: SiteSettings = {
  phone: "+55 (11) 99876-5432",
  email: "contato@reinandoemvida.org.br",
  address: "Av. Paulista, 1000 - Bela Vista, São Paulo - SP, Brasil",
  instagram: "https://instagram.com/institutoreinandoemvida",
  facebook: "https://facebook.com/institutoreinandoemvida",
  youtube: "https://youtube.com/c/institutoreinandoemvida",
  whatsapp: "https://wa.me/5511998765432",
  stripePublishableKey: "pk_test_51Nx...SampleStripeKey",
  paypalClientId: "AQk...SamplePayPalClientId",
  cryptoWallets: {
    btc: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
    eth: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
    usdt: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F"
  }
};

const initialVolunteers: Volunteer[] = [
  {
    id: 'vol-1',
    name: 'Ana Silva',
    email: 'ana.silva@email.com',
    whatsapp: '+55 (11) 98765-4321',
    city: 'São Paulo - SP',
    area: 'Educação e Reforço Escolar',
    availability: 'Fins de Semana',
    status: 'approved',
    createdAt: '2026-07-20'
  },
  {
    id: 'vol-2',
    name: 'Carlos Eduardo Santos',
    email: 'carlos.edu@email.com',
    whatsapp: '+55 (11) 97654-3210',
    city: 'Guarulhos - SP',
    area: 'Logística e Distribuição',
    availability: 'Dias Úteis (Manhã / Tarde)',
    status: 'contacted',
    createdAt: '2026-07-24'
  },
  {
    id: 'vol-3',
    name: 'Mariana Oliveira',
    email: 'mariana.o@email.com',
    whatsapp: '+55 (21) 99123-4567',
    city: 'Rio de Janeiro - RJ',
    area: 'Mídia e Comunicação',
    availability: 'Flexível / Remoto',
    status: 'pending',
    createdAt: '2026-07-26'
  }
];

const initialProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'Projeto Reinar com Infância',
    category: 'children',
    description: 'Acompanhamento pedagógico, oficinas de música, esporte e apoio psicológico para mais de 150 crianças de comunidades vulneráveis.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000&auto=format&fit=crop',
    goal: 'R$ 25.000 / mês',
    impact: '150+ Crianças Beneficiadas'
  },
  {
    id: 'proj-2',
    title: 'Mesa Farta & Esperança',
    category: 'food',
    description: 'Distribuição mensal de cestas básicas e marmitas nutritivas para famílias em situação de extrema pobreza nas periferias.',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1000&auto=format&fit=crop',
    goal: 'R$ 40.000 / mês',
    impact: '300+ Famílias Alimentadas'
  },
  {
    id: 'proj-3',
    title: 'Capacitação Vida & Trabalho',
    category: 'education',
    description: 'Cursos profissionalizantes de informática básica, empreendedorismo e artesanato para jovens e mães solo.',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop',
    goal: 'R$ 18.000 / turma',
    impact: '80+ Formandos por Ano'
  },
  {
    id: 'proj-4',
    title: 'Acolhimento Familiar & Restauração',
    category: 'families',
    description: 'Atendimento social, jurídico comunitário e aconselhamento emocional para reestruturação do núcleo familiar.',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1000&auto=format&fit=crop',
    goal: 'R$ 15.000 / mês',
    impact: '120 Famílias Atendidas'
  }
];

const initialBulletins: Bulletin[] = [
  {
    id: 'bul-1',
    date: '27 de Julho de 2026',
    title: 'Grande Ação de Inverno Aquece Mais de 200 Famílias neste Fim de Semana',
    category: 'Ação Social',
    content: 'Graças às doações de nossos parceiros e ao trabalho de 35 voluntários dedicados, distribuímos agasalhos, cobertores e sopas quentes durante a noite de sábado. Cada gesto de amor faz a diferença!',
    author: 'Equipe de Comunicação',
    image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'bul-2',
    date: '25 de Julho de 2026',
    title: 'Abertura das Inscrições para o Curso de Informática Comunitária',
    category: 'Educação',
    content: 'Estão me abertas as vagas para a nova turma do módulo de inclusão digital. O curso atende jovens de 14 a 21 anos que buscam o primeiro emprego no mercado de trabalho.',
    author: 'Coordenação Pedagógica',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'bul-3',
    date: '22 de Julho de 2026',
    title: 'Relatório de Transparência do Mês de Junho Disponível para Download',
    category: 'Institucional',
    content: 'Publicamos hoje o balanço financeiro e métricas de impacto referentes ao último mês. A transparência e a boa mordomia são pilares inegociáveis do Instituto Reinando em Vida.',
    author: 'Diretoria Financeira',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop'
  }
];

const initialPdfs: PdfResource[] = [
  {
    id: 'pdf-1',
    title: 'Cartilha de Apoio à Saúde Mental Infantil e Familiar',
    description: 'Guia prático para pais e educadores sobre acolhimento emocional, identificação de traumas e fortalecimento do vínculo familiar.',
    fileSize: '4.2 MB',
    pages: 28,
    downloadUrl: '#'
  },
  {
    id: 'pdf-2',
    title: 'Manual do Voluntário Transformador',
    description: 'Orientação com valores institucionais, regras de segurança, código de conduta e melhores práticas para o serviço comunitário.',
    fileSize: '2.8 MB',
    pages: 18,
    downloadUrl: '#'
  },
  {
    id: 'pdf-3',
    title: 'Relatório Anual de Impacto & Prestação de Contas 2025/2026',
    description: 'Demonstrativo completo de investimentos, origem das receitas, histórias de vida transformadas e metas para os próximos anos.',
    fileSize: '8.5 MB',
    pages: 45,
    downloadUrl: '#'
  }
];

const initialVideos: VideoResource[] = [
  {
    id: 'vid-1',
    title: 'Aula 01: O Papel da Empatia no Serviço Voluntário',
    category: 'Capacitação',
    duration: '14:20',
    embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'vid-2',
    title: 'Documentário: 5 Anos de Reinando em Vida',
    category: 'Institucional',
    duration: '22:45',
    embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'vid-3',
    title: 'Oficina de Culinária Nutritiva e de Baixo Custo',
    category: 'Nutrição',
    duration: '18:10',
    embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=1000&auto=format&fit=crop'
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('riv_settings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  const [volunteers, setVolunteers] = useState<Volunteer[]>(() => {
    const saved = localStorage.getItem('riv_volunteers');
    return saved ? JSON.parse(saved) : initialVolunteers;
  });

  const [bulletins, setBulletins] = useState<Bulletin[]>(() => {
    const saved = localStorage.getItem('riv_bulletins');
    return saved ? JSON.parse(saved) : initialBulletins;
  });

  const [pdfResources, setPdfResources] = useState<PdfResource[]>(() => {
    const saved = localStorage.getItem('riv_pdfs');
    return saved ? JSON.parse(saved) : initialPdfs;
  });

  const [videoResources, setVideoResources] = useState<VideoResource[]>(() => {
    const saved = localStorage.getItem('riv_videos');
    return saved ? JSON.parse(saved) : initialVideos;
  });

  useEffect(() => {
    localStorage.setItem('riv_settings', JSON.stringify(siteSettings));
  }, [siteSettings]);

  useEffect(() => {
    localStorage.setItem('riv_volunteers', JSON.stringify(volunteers));
  }, [volunteers]);

  useEffect(() => {
    localStorage.setItem('riv_bulletins', JSON.stringify(bulletins));
  }, [bulletins]);

  useEffect(() => {
    localStorage.setItem('riv_pdfs', JSON.stringify(pdfResources));
  }, [pdfResources]);

  useEffect(() => {
    localStorage.setItem('riv_videos', JSON.stringify(videoResources));
  }, [videoResources]);

  const updateSiteSettings = (newSettings: Partial<SiteSettings>) => {
    setSiteSettings((prev) => ({
      ...prev,
      ...newSettings,
      cryptoWallets: {
        ...prev.cryptoWallets,
        ...(newSettings.cryptoWallets || {})
      }
    }));
  };

  const addVolunteer = (vol: Omit<Volunteer, 'id' | 'status' | 'createdAt'>) => {
    const newVol: Volunteer = {
      ...vol,
      id: `vol-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setVolunteers((prev) => [newVol, ...prev]);
  };

  const updateVolunteerStatus = (id: string, status: Volunteer['status']) => {
    setVolunteers((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status } : v))
    );
  };

  const deleteVolunteer = (id: string) => {
    setVolunteers((prev) => prev.filter((v) => v.id !== id));
  };

  const exportVolunteersCsv = () => {
    const headers = ["ID", "Nome", "E-mail", "WhatsApp", "Cidade", "Área de Interesse", "Disponibilidade", "Status", "Data de Inscrição"];
    const rows = volunteers.map(v => [
      v.id,
      `"${v.name}"`,
      `"${v.email}"`,
      `"${v.whatsapp}"`,
      `"${v.city}"`,
      `"${v.area}"`,
      `"${v.availability}"`,
      v.status,
      v.createdAt
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `voluntarios_reinando_em_vida_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const addBulletin = (b: Omit<Bulletin, 'id' | 'date'>) => {
    const newB: Bulletin = {
      ...b,
      id: `bul-${Date.now()}`,
      date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
    };
    setBulletins((prev) => [newB, ...prev]);
  };

  const deleteBulletin = (id: string) => {
    setBulletins((prev) => prev.filter((b) => b.id !== id));
  };

  const addPdfResource = (pdf: Omit<PdfResource, 'id'>) => {
    const newPdf: PdfResource = {
      ...pdf,
      id: `pdf-${Date.now()}`
    };
    setPdfResources((prev) => [newPdf, ...prev]);
  };

  const deletePdfResource = (id: string) => {
    setPdfResources((prev) => prev.filter((p) => p.id !== id));
  };

  const addVideoResource = (video: Omit<VideoResource, 'id'>) => {
    const newVid: VideoResource = {
      ...video,
      id: `vid-${Date.now()}`
    };
    setVideoResources((prev) => [newVid, ...prev]);
  };

  const deleteVideoResource = (id: string) => {
    setVideoResources((prev) => prev.filter((v) => v.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        siteSettings,
        updateSiteSettings,
        volunteers,
        addVolunteer,
        updateVolunteerStatus,
        deleteVolunteer,
        exportVolunteersCsv,
        projects: initialProjects,
        bulletins,
        addBulletin,
        deleteBulletin,
        pdfResources,
        addPdfResource,
        deletePdfResource,
        videoResources,
        addVideoResource,
        deleteVideoResource
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
