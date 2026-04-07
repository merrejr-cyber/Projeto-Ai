import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Plus, 
  Pin, 
  Mail, 
  Phone, 
  MapPin, 
  Instagram, 
  Twitter, 
  Facebook,
  Search,
  Calendar,
  User
} from 'lucide-react';

// --- Types ---
interface Notice {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  category: string;
  color: string;
}

// --- Mock Data ---
const INITIAL_NOTICES: Notice[] = [
  {
    id: 1,
    title: "Feira de Trocas",
    content: "Traga seus livros e objetos que não usa mais para trocar por novos tesouros no próximo sábado na praça central.",
    author: "Associação de Moradores",
    date: "12 Abr 2026",
    category: "Evento",
    color: "bg-yellow-100 border-yellow-200"
  },
  {
    id: 2,
    title: "Aulas de Yoga Gratuitas",
    content: "Todas as terças e quintas às 7h da manhã. Traga seu tapete e venha relaxar conosco no parque.",
    author: "Clube do Bem-Estar",
    date: "08 Abr 2026",
    category: "Saúde",
    color: "bg-green-100 border-green-200"
  },
  {
    id: 3,
    title: "Vende-se Bicicleta",
    content: "Bicicleta aro 29 em ótimo estado. Pouco uso. Interessados entrar em contato via mensagem.",
    author: "Ricardo Silva",
    date: "05 Abr 2026",
    category: "Vendas",
    color: "bg-blue-100 border-blue-200"
  },
  {
    id: 4,
    title: "Procura-se: Gato Perdido",
    content: "Gato laranja com manchas brancas sumiu na Rua das Flores. Atende pelo nome de 'Mingau'.",
    author: "Família Oliveira",
    date: "03 Abr 2026",
    category: "Urgente",
    color: "bg-red-100 border-red-200"
  },
  {
    id: 5,
    title: "Workshop de Culinária",
    content: "Aprenda a fazer pães artesanais com o Chef Marco. Vagas limitadas! Inscrições abertas.",
    author: "Espaço Gourmet",
    date: "15 Abr 2026",
    category: "Educação",
    color: "bg-purple-100 border-purple-200"
  },
  {
    id: 6,
    title: "Doação de Agasalhos",
    content: "Estamos arrecadando roupas de frio para a campanha de inverno. Ponto de coleta no saguão principal.",
    author: "Solidariedade Já",
    date: "01 Abr 2026",
    category: "Social",
    color: "bg-orange-100 border-orange-200"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [notices, setNotices] = useState<Notice[]>(INITIAL_NOTICES);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddingNotice, setIsAddingNotice] = useState(false);
  const [newNotice, setNewNotice] = useState({ title: '', content: '', author: '', category: 'Geral' });

  // Filter notices based on search
  const filteredNotices = notices.filter(notice => 
    notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    notice.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    notice.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNotice.title || !newNotice.content) return;

    const colors = [
      "bg-blue-100 border-blue-200",
      "bg-green-100 border-green-200",
      "bg-yellow-100 border-yellow-200",
      "bg-purple-100 border-purple-200",
      "bg-pink-100 border-pink-200"
    ];

    const notice: Notice = {
      id: Date.now(),
      title: newNotice.title,
      content: newNotice.content,
      author: newNotice.author || "Anônimo",
      date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }),
      category: newNotice.category,
      color: colors[Math.floor(Math.random() * colors.length)]
    };

    setNotices([notice, ...notices]);
    setNewNotice({ title: '', content: '', author: '', category: 'Geral' });
    setIsAddingNotice(false);
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-blue-200">
      {/* --- Header --- */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Pin className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold font-sans tracking-tight text-slate-900">
              Quadro<span className="text-blue-600">Digital</span>
            </h1>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-sans font-medium text-slate-600">
            <a href="#inicio" className="hover:text-blue-600 transition-colors">Início</a>
            <a href="#quadro" className="hover:text-blue-600 transition-colors">O Quadro</a>
            <a href="#sobre" className="hover:text-blue-600 transition-colors">Sobre</a>
            <a href="#contato" className="hover:text-blue-600 transition-colors">Contato</a>
            <button 
              onClick={() => setIsAddingNotice(true)}
              className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
            >
              <Plus size={18} />
              Novo Aviso
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col gap-4 font-sans font-medium text-slate-600">
                <a href="#inicio" onClick={() => setIsMenuOpen(false)}>Início</a>
                <a href="#quadro" onClick={() => setIsMenuOpen(false)}>O Quadro</a>
                <a href="#sobre" onClick={() => setIsMenuOpen(false)}>Sobre</a>
                <a href="#contato" onClick={() => setIsMenuOpen(false)}>Contato</a>
                <button 
                  onClick={() => { setIsAddingNotice(true); setIsMenuOpen(false); }}
                  className="bg-blue-600 text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2"
                >
                  <Plus size={18} />
                  Novo Aviso
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow">
        {/* --- Hero Section --- */}
        <section id="inicio" className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-white"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-sans font-semibold tracking-wider text-blue-600 uppercase bg-blue-100 rounded-full">
                Conectando a Comunidade
              </span>
              <h2 className="text-4xl md:text-6xl font-sans font-bold text-slate-900 mb-6 leading-tight">
                Seu espaço para <br />
                <span className="text-blue-600">compartilhar e descobrir.</span>
              </h2>
              <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 font-serif leading-relaxed">
                Um quadro de avisos digital moderno e minimalista. Publique eventos, vendas, recados ou apenas uma mensagem positiva para seus vizinhos.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="#quadro" className="w-full sm:w-auto bg-slate-900 text-white px-8 py-4 rounded-xl font-sans font-semibold hover:bg-slate-800 transition-all shadow-xl">
                  Ver Avisos
                </a>
                <button 
                  onClick={() => setIsAddingNotice(true)}
                  className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-sans font-semibold hover:bg-slate-50 transition-all shadow-sm"
                >
                  Publicar Agora
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- Notices Board (Gallery) --- */}
        <section id="quadro" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
              <div>
                <h3 className="text-3xl font-sans font-bold text-slate-900 mb-2">O Quadro de Avisos</h3>
                <p className="text-slate-600 font-serif">Explore o que está acontecendo ao seu redor.</p>
              </div>
              
              <div className="relative w-full md:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Buscar avisos..."
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-sans"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {filteredNotices.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredNotices.map((notice, index) => (
                  <motion.div
                    key={notice.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className={`p-8 rounded-2xl border-2 ${notice.color} shadow-sm hover:shadow-md transition-all group relative overflow-hidden`}
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
                      <Pin size={24} className="-rotate-45" />
                    </div>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <span className="px-3 py-1 bg-white/60 backdrop-blur-sm rounded-full text-xs font-sans font-bold uppercase tracking-wider text-slate-700 border border-white/50">
                        {notice.category}
                      </span>
                    </div>

                    <h4 className="text-xl font-sans font-bold text-slate-900 mb-4">{notice.title}</h4>
                    <p className="text-slate-700 font-serif leading-relaxed mb-8">
                      {notice.content}
                    </p>

                    <div className="pt-6 border-t border-black/5 flex items-center justify-between text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <User size={14} />
                        <span className="font-sans font-medium">{notice.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={14} />
                        <span className="font-sans">{notice.date}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                <Search className="mx-auto text-slate-300 mb-4" size={48} />
                <p className="text-xl text-slate-500 font-sans">Nenhum aviso encontrado para sua busca.</p>
              </div>
            )}
          </div>
        </section>

        {/* --- About Section --- */}
        <section id="sobre" className="py-24 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[120px]"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="text-4xl font-sans font-bold mb-8">Nossa Missão</h3>
                <p className="text-lg text-slate-300 font-serif leading-relaxed mb-6">
                  O Quadro Digital nasceu da vontade de resgatar a conexão local em um mundo cada vez mais globalizado. Acreditamos que as melhores coisas acontecem quando vizinhos se ajudam e compartilham momentos.
                </p>
                <p className="text-lg text-slate-300 font-serif leading-relaxed">
                  Nossa plataforma é gratuita, aberta e focada na simplicidade. Sem algoritmos complicados, apenas pessoas reais compartilhando o que importa para elas.
                </p>
                
                <div className="mt-12 grid grid-cols-2 gap-8">
                  <div>
                    <div className="text-4xl font-sans font-bold text-blue-400 mb-2">500+</div>
                    <div className="text-slate-400 font-sans text-sm uppercase tracking-widest">Avisos Mensais</div>
                  </div>
                  <div>
                    <div className="text-4xl font-sans font-bold text-blue-400 mb-2">12</div>
                    <div className="text-slate-400 font-sans text-sm uppercase tracking-widest">Bairros Atendidos</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-square bg-slate-800 rounded-3xl overflow-hidden shadow-2xl border border-slate-700">
                  <img 
                    src="https://picsum.photos/seed/community/800/800" 
                    alt="Comunidade" 
                    className="w-full h-full object-cover opacity-60"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <blockquote className="text-2xl font-serif italic text-center text-white">
                      "A força de uma comunidade está na disposição de seus membros em se conectar."
                    </blockquote>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer (Contact) --- */}
      <footer id="contato" className="bg-white border-t border-slate-200 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-blue-600 p-1.5 rounded-md">
                  <Pin className="text-white w-5 h-5" />
                </div>
                <h1 className="text-xl font-bold font-sans tracking-tight text-slate-900">
                  Quadro<span className="text-blue-600">Digital</span>
                </h1>
              </div>
              <p className="text-slate-500 font-serif mb-6">
                Conectando vizinhos e fortalecendo comunidades através da informação compartilhada.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:bg-blue-600 hover:text-white transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:bg-blue-600 hover:text-white transition-all">
                  <Twitter size={20} />
                </a>
                <a href="#" className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:bg-blue-600 hover:text-white transition-all">
                  <Facebook size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-sans font-bold text-slate-900 mb-6">Navegação</h4>
              <ul className="space-y-4 font-sans text-slate-500">
                <li><a href="#inicio" className="hover:text-blue-600 transition-colors">Início</a></li>
                <li><a href="#quadro" className="hover:text-blue-600 transition-colors">O Quadro</a></li>
                <li><a href="#sobre" className="hover:text-blue-600 transition-colors">Sobre Nós</a></li>
                <li><a href="#contato" className="hover:text-blue-600 transition-colors">Contato</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-sans font-bold text-slate-900 mb-6">Categorias</h4>
              <ul className="space-y-4 font-sans text-slate-500">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Eventos</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Vendas & Trocas</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Serviços</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Urgente</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-sans font-bold text-slate-900 mb-6">Contato</h4>
              <ul className="space-y-4 font-sans text-slate-500">
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="text-blue-600 shrink-0" />
                  <span>Av. da Comunidade, 123 - Centro, Cidade Digital</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={20} className="text-blue-600 shrink-0" />
                  <span>(11) 98765-4321</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={20} className="text-blue-600 shrink-0" />
                  <span>ola@quadrodigital.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400 font-sans">
            <p>© 2026 Quadro Digital. Todos os direitos reservados.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-slate-600">Privacidade</a>
              <a href="#" className="hover:text-slate-600">Termos</a>
            </div>
          </div>
        </div>
      </footer>

      {/* --- Add Notice Modal --- */}
      <AnimatePresence>
        {isAddingNotice && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddingNotice(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-sans font-bold text-slate-900">Novo Aviso</h3>
                  <button onClick={() => setIsAddingNotice(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleAddNotice} className="space-y-6">
                  <div>
                    <label className="block text-sm font-sans font-bold text-slate-700 mb-2 uppercase tracking-wider">Título do Aviso</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Ex: Vende-se violão"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-sans"
                      value={newNotice.title}
                      onChange={(e) => setNewNotice({...newNotice, title: e.target.value})}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-sans font-bold text-slate-700 mb-2 uppercase tracking-wider">Seu Nome</label>
                      <input 
                        type="text" 
                        placeholder="Ex: Maria"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-sans"
                        value={newNotice.author}
                        onChange={(e) => setNewNotice({...newNotice, author: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-sans font-bold text-slate-700 mb-2 uppercase tracking-wider">Categoria</label>
                      <select 
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-sans appearance-none"
                        value={newNotice.category}
                        onChange={(e) => setNewNotice({...newNotice, category: e.target.value})}
                      >
                        <option>Geral</option>
                        <option>Evento</option>
                        <option>Vendas</option>
                        <option>Saúde</option>
                        <option>Educação</option>
                        <option>Urgente</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-sans font-bold text-slate-700 mb-2 uppercase tracking-wider">Mensagem</label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="Descreva seu aviso com detalhes..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-serif"
                      value={newNotice.content}
                      onChange={(e) => setNewNotice({...newNotice, content: e.target.value})}
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-sans font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                  >
                    Publicar Aviso
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
