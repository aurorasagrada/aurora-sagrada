import React, { useState, useEffect, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Star, Heart, Settings, Palette, Globe, Clock, User, Save, Download, Upload } from 'lucide-react';

// Context para configurações globais
interface ConfiguracoesContextType {
  tema: 'claro' | 'escuro' | 'auto';
  setTema: (tema: 'claro' | 'escuro' | 'auto') => void;
  favoritos: string[];
  adicionarFavorito: (id: string) => void;
  removerFavorito: (id: string) => void;
  isFavorito: (id: string) => boolean;
  configuracoes: ConfiguracoesUsuario;
  atualizarConfiguracoes: (novasConfiguracoes: Partial<ConfiguracoesUsuario>) => void;
}

interface ConfiguracoesUsuario {
  nome: string;
  localizacao: {
    cidade: string;
    pais: string;
    latitude: number;
    longitude: number;
    fuso_horario: string;
  };
  preferencias: {
    sistema_casas: 'placidus' | 'koch' | 'equal' | 'whole_sign';
    orbes_aspectos: {
      conjuncao: number;
      oposicao: number;
      trigono: number;
      quadratura: number;
      sextil: number;
    };
    mostrar_asteroides: boolean;
    mostrar_estrelas_fixas: boolean;
    mostrar_partes_arabes: boolean;
    idioma: 'pt' | 'en' | 'es';
    formato_hora: '12h' | '24h';
  };
  dados_nascimento: {
    data: string;
    hora: string;
    local: string;
    latitude: number;
    longitude: number;
  };
  personalizacao: {
    cor_primaria: string;
    cor_secundaria: string;
    fonte_tamanho: 'pequena' | 'media' | 'grande';
    animacoes: boolean;
    sons: boolean;
  };
}

const ConfiguracoesContext = createContext<ConfiguracoesContextType | undefined>(undefined);

export const useConfiguracoes = () => {
  const context = useContext(ConfiguracoesContext);
  if (!context) {
    throw new Error('useConfiguracoes deve ser usado dentro de ConfiguracoesProvider');
  }
  return context;
};

// Provider de Configurações
export const ConfiguracoesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tema, setTema] = useState<'claro' | 'escuro' | 'auto'>('escuro');
  const [favoritos, setFavoritos] = useState<string[]>([]);
  const [configuracoes, setConfiguracoes] = useState<ConfiguracoesUsuario>({
    nome: '',
    localizacao: {
      cidade: 'São Paulo',
      pais: 'Brasil',
      latitude: -23.5505,
      longitude: -46.6333,
      fuso_horario: 'America/Sao_Paulo'
    },
    preferencias: {
      sistema_casas: 'placidus',
      orbes_aspectos: {
        conjuncao: 8,
        oposicao: 8,
        trigono: 8,
        quadratura: 8,
        sextil: 6
      },
      mostrar_asteroides: true,
      mostrar_estrelas_fixas: true,
      mostrar_partes_arabes: true,
      idioma: 'pt',
      formato_hora: '24h'
    },
    dados_nascimento: {
      data: '',
      hora: '',
      local: '',
      latitude: 0,
      longitude: 0
    },
    personalizacao: {
      cor_primaria: '#8B5CF6',
      cor_secundaria: '#06B6D4',
      fonte_tamanho: 'media',
      animacoes: true,
      sons: false
    }
  });

  // Carregar configurações do localStorage
  useEffect(() => {
    const configSalvas = localStorage.getItem('aurora-sagrada-config');
    if (configSalvas) {
      try {
        const config = JSON.parse(configSalvas);
        setTema(config.tema || 'escuro');
        setFavoritos(config.favoritos || []);
        setConfiguracoes(prev => ({ ...prev, ...config.configuracoes }));
      } catch (error) {
        console.error('Erro ao carregar configurações:', error);
      }
    }
  }, []);

  // Salvar configurações no localStorage
  useEffect(() => {
    const configParaSalvar = {
      tema,
      favoritos,
      configuracoes
    };
    localStorage.setItem('aurora-sagrada-config', JSON.stringify(configParaSalvar));
  }, [tema, favoritos, configuracoes]);

  // Aplicar tema
  useEffect(() => {
    const root = document.documentElement;
    if (tema === 'claro') {
      root.classList.add('tema-claro');
      root.classList.remove('tema-escuro');
    } else if (tema === 'escuro') {
      root.classList.add('tema-escuro');
      root.classList.remove('tema-claro');
    } else {
      // Auto - detectar preferência do sistema
      const prefereDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefereDark) {
        root.classList.add('tema-escuro');
        root.classList.remove('tema-claro');
      } else {
        root.classList.add('tema-claro');
        root.classList.remove('tema-escuro');
      }
    }
  }, [tema]);

  const adicionarFavorito = (id: string) => {
    setFavoritos(prev => [...prev, id]);
  };

  const removerFavorito = (id: string) => {
    setFavoritos(prev => prev.filter(fav => fav !== id));
  };

  const isFavorito = (id: string) => {
    return favoritos.includes(id);
  };

  const atualizarConfiguracoes = (novasConfiguracoes: Partial<ConfiguracoesUsuario>) => {
    setConfiguracoes(prev => ({ ...prev, ...novasConfiguracoes }));
  };

  return (
    <ConfiguracoesContext.Provider value={{
      tema,
      setTema,
      favoritos,
      adicionarFavorito,
      removerFavorito,
      isFavorito,
      configuracoes,
      atualizarConfiguracoes
    }}>
      {children}
    </ConfiguracoesContext.Provider>
  );
};

// Componente de Favoritos
export const BotaoFavorito: React.FC<{ id: string; tipo: string; nome: string }> = ({ id, tipo, nome }) => {
  const { isFavorito, adicionarFavorito, removerFavorito } = useConfiguracoes();
  const favorito = isFavorito(id);

  const toggleFavorito = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorito) {
      removerFavorito(id);
    } else {
      adicionarFavorito(id);
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleFavorito}
      className={`p-2 rounded-full transition-colors ${
        favorito 
          ? 'text-red-400 hover:text-red-300' 
          : 'text-purple-400 hover:text-purple-300'
      }`}
      title={favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
    >
      <Heart className={`w-5 h-5 ${favorito ? 'fill-current' : ''}`} />
    </motion.button>
  );
};

// Componente de Alternador de Tema
export const AlternadorTema: React.FC = () => {
  const { tema, setTema } = useConfiguracoes();

  const proximoTema = () => {
    const temas: ('claro' | 'escuro' | 'auto')[] = ['escuro', 'claro', 'auto'];
    const indiceAtual = temas.indexOf(tema);
    const proximoIndice = (indiceAtual + 1) % temas.length;
    setTema(temas[proximoIndice]);
  };

  const getIconeTema = () => {
    switch (tema) {
      case 'claro': return <Sun className="w-5 h-5" />;
      case 'escuro': return <Moon className="w-5 h-5" />;
      case 'auto': return <Settings className="w-5 h-5" />;
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={proximoTema}
      className="p-2 rounded-full bg-purple-600/20 text-purple-300 hover:bg-purple-600/40 transition-colors"
      title={`Tema atual: ${tema}`}
    >
      {getIconeTema()}
    </motion.button>
  );
};

// Componente Principal de Configurações
const ConfiguracoesAvancadas: React.FC = () => {
  const { configuracoes, atualizarConfiguracoes, favoritos, tema, setTema } = useConfiguracoes();
  const [abaSelecionada, setAbaSelecionada] = useState<'geral' | 'localizacao' | 'preferencias' | 'personalizacao' | 'favoritos' | 'dados'>('geral');
  const [configuracoesAlteradas, setConfiguracoesAlteradas] = useState(false);

  const salvarConfiguracoes = () => {
    // Aqui você salvaria as configurações no backend
    setConfiguracoesAlteradas(false);
    // Mostrar notificação de sucesso
  };

  const exportarConfiguracoes = () => {
    const dadosExport = {
      tema,
      favoritos,
      configuracoes,
      versao: '2.0',
      data_export: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(dadosExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aurora-sagrada-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importarConfiguracoes = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const dadosImport = JSON.parse(e.target?.result as string);
          if (dadosImport.tema) setTema(dadosImport.tema);
          if (dadosImport.configuracoes) atualizarConfiguracoes(dadosImport.configuracoes);
          // Mostrar notificação de sucesso
        } catch (error) {
          console.error('Erro ao importar configurações:', error);
          // Mostrar notificação de erro
        }
      };
      reader.readAsText(file);
    }
  };

  const abas = [
    { id: 'geral', nome: 'Geral', icone: <Settings className="w-4 h-4" /> },
    { id: 'localizacao', nome: 'Localização', icone: <Globe className="w-4 h-4" /> },
    { id: 'preferencias', nome: 'Preferências', icone: <Star className="w-4 h-4" /> },
    { id: 'personalizacao', nome: 'Personalização', icone: <Palette className="w-4 h-4" /> },
    { id: 'favoritos', nome: 'Favoritos', icone: <Heart className="w-4 h-4" /> },
    { id: 'dados', nome: 'Dados Pessoais', icone: <User className="w-4 h-4" /> }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="aurora-card">
        <div className="flex items-center justify-between mb-6">
          <h1 className="aurora-title text-3xl flex items-center">
            <Settings className="w-8 h-8 mr-3" />
            Configurações Avançadas
          </h1>
          <div className="flex items-center space-x-2">
            <AlternadorTema />
            {configuracoesAlteradas && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={salvarConfiguracoes}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Salvar</span>
              </motion.button>
            )}
          </div>
        </div>

        {/* Navegação por Abas */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-purple-700/30 pb-4">
          {abas.map((aba) => (
            <button
              key={aba.id}
              onClick={() => setAbaSelecionada(aba.id as any)}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center space-x-2 ${
                abaSelecionada === aba.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-purple-600/20 text-purple-200 hover:bg-purple-600/40'
              }`}
            >
              {aba.icone}
              <span>{aba.nome}</span>
            </button>
          ))}
        </div>

        {/* Conteúdo das Abas */}
        <AnimatePresence mode="wait">
          <motion.div
            key={abaSelecionada}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {/* Aba Geral */}
            {abaSelecionada === 'geral' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-purple-800/20 rounded-lg p-4">
                    <h3 className="text-purple-300 font-medium mb-4">Tema da Aplicação</h3>
                    <div className="space-y-3">
                      {[
                        { valor: 'escuro', nome: 'Escuro', icone: <Moon className="w-4 h-4" /> },
                        { valor: 'claro', nome: 'Claro', icone: <Sun className="w-4 h-4" /> },
                        { valor: 'auto', nome: 'Automático', icone: <Settings className="w-4 h-4" /> }
                      ].map((opcao) => (
                        <label key={opcao.valor} className="flex items-center space-x-3 cursor-pointer">
                          <input
                            type="radio"
                            name="tema"
                            value={opcao.valor}
                            checked={tema === opcao.valor}
                            onChange={(e) => setTema(e.target.value as any)}
                            className="text-purple-600"
                          />
                          <div className="flex items-center space-x-2">
                            {opcao.icone}
                            <span className="text-purple-200">{opcao.nome}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="bg-purple-800/20 rounded-lg p-4">
                    <h3 className="text-purple-300 font-medium mb-4">Backup e Restauração</h3>
                    <div className="space-y-3">
                      <button
                        onClick={exportarConfiguracoes}
                        className="w-full px-4 py-2 bg-blue-600/20 text-blue-200 rounded-lg hover:bg-blue-600/40 transition-colors flex items-center justify-center space-x-2"
                      >
                        <Download className="w-4 h-4" />
                        <span>Exportar Configurações</span>
                      </button>
                      
                      <label className="w-full px-4 py-2 bg-green-600/20 text-green-200 rounded-lg hover:bg-green-600/40 transition-colors flex items-center justify-center space-x-2 cursor-pointer">
                        <Upload className="w-4 h-4" />
                        <span>Importar Configurações</span>
                        <input
                          type="file"
                          accept=".json"
                          onChange={importarConfiguracoes}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-800/20 border border-yellow-600/30 rounded-lg p-4">
                  <h3 className="text-yellow-300 font-medium mb-2">ℹ️ Informações da Aplicação</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-yellow-400">Versão:</span>
                      <span className="text-yellow-200 ml-2">2.0.0</span>
                    </div>
                    <div>
                      <span className="text-yellow-400">Última Atualização:</span>
                      <span className="text-yellow-200 ml-2">30/09/2025</span>
                    </div>
                    <div>
                      <span className="text-yellow-400">Favoritos:</span>
                      <span className="text-yellow-200 ml-2">{favoritos.length} itens</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Aba Localização */}
            {abaSelecionada === 'localizacao' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-purple-300 font-medium mb-2">Cidade</label>
                      <input
                        type="text"
                        value={configuracoes.localizacao.cidade}
                        onChange={(e) => {
                          atualizarConfiguracoes({
                            localizacao: { ...configuracoes.localizacao, cidade: e.target.value }
                          });
                          setConfiguracoesAlteradas(true);
                        }}
                        className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg text-purple-200"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-purple-300 font-medium mb-2">País</label>
                      <input
                        type="text"
                        value={configuracoes.localizacao.pais}
                        onChange={(e) => {
                          atualizarConfiguracoes({
                            localizacao: { ...configuracoes.localizacao, pais: e.target.value }
                          });
                          setConfiguracoesAlteradas(true);
                        }}
                        className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg text-purple-200"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-purple-300 font-medium mb-2">Latitude</label>
                      <input
                        type="number"
                        step="0.0001"
                        value={configuracoes.localizacao.latitude}
                        onChange={(e) => {
                          atualizarConfiguracoes({
                            localizacao: { ...configuracoes.localizacao, latitude: parseFloat(e.target.value) }
                          });
                          setConfiguracoesAlteradas(true);
                        }}
                        className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg text-purple-200"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-purple-300 font-medium mb-2">Longitude</label>
                      <input
                        type="number"
                        step="0.0001"
                        value={configuracoes.localizacao.longitude}
                        onChange={(e) => {
                          atualizarConfiguracoes({
                            localizacao: { ...configuracoes.localizacao, longitude: parseFloat(e.target.value) }
                          });
                          setConfiguracoesAlteradas(true);
                        }}
                        className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg text-purple-200"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-purple-300 font-medium mb-2">Fuso Horário</label>
                  <select
                    value={configuracoes.localizacao.fuso_horario}
                    onChange={(e) => {
                      atualizarConfiguracoes({
                        localizacao: { ...configuracoes.localizacao, fuso_horario: e.target.value }
                      });
                      setConfiguracoesAlteradas(true);
                    }}
                    className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg text-purple-200"
                  >
                    <option value="America/Sao_Paulo">América/São Paulo (UTC-3)</option>
                    <option value="America/New_York">América/Nova York (UTC-5)</option>
                    <option value="Europe/London">Europa/Londres (UTC+0)</option>
                    <option value="Europe/Paris">Europa/Paris (UTC+1)</option>
                    <option value="Asia/Tokyo">Ásia/Tóquio (UTC+9)</option>
                  </select>
                </div>
              </div>
            )}

            {/* Aba Preferências */}
            {abaSelecionada === 'preferencias' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-purple-800/20 rounded-lg p-4">
                    <h3 className="text-purple-300 font-medium mb-4">Sistema de Casas</h3>
                    <select
                      value={configuracoes.preferencias.sistema_casas}
                      onChange={(e) => {
                        atualizarConfiguracoes({
                          preferencias: { ...configuracoes.preferencias, sistema_casas: e.target.value as any }
                        });
                        setConfiguracoesAlteradas(true);
                      }}
                      className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg text-purple-200"
                    >
                      <option value="placidus">Placidus</option>
                      <option value="koch">Koch</option>
                      <option value="equal">Casas Iguais</option>
                      <option value="whole_sign">Signos Inteiros</option>
                    </select>
                  </div>

                  <div className="bg-purple-800/20 rounded-lg p-4">
                    <h3 className="text-purple-300 font-medium mb-4">Elementos Exibidos</h3>
                    <div className="space-y-3">
                      {[
                        { key: 'mostrar_asteroides', label: 'Asteroides' },
                        { key: 'mostrar_estrelas_fixas', label: 'Estrelas Fixas' },
                        { key: 'mostrar_partes_arabes', label: 'Partes Árabes' }
                      ].map((opcao) => (
                        <label key={opcao.key} className="flex items-center space-x-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={configuracoes.preferencias[opcao.key as keyof typeof configuracoes.preferencias] as boolean}
                            onChange={(e) => {
                              atualizarConfiguracoes({
                                preferencias: { 
                                  ...configuracoes.preferencias, 
                                  [opcao.key]: e.target.checked 
                                }
                              });
                              setConfiguracoesAlteradas(true);
                            }}
                            className="text-purple-600"
                          />
                          <span className="text-purple-200">{opcao.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h3 className="text-purple-300 font-medium mb-4">Orbes dos Aspectos</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {Object.entries(configuracoes.preferencias.orbes_aspectos).map(([aspecto, orbe]) => (
                      <div key={aspecto}>
                        <label className="block text-purple-400 text-sm mb-2 capitalize">
                          {aspecto.replace('_', ' ')}
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="15"
                          value={orbe}
                          onChange={(e) => {
                            atualizarConfiguracoes({
                              preferencias: {
                                ...configuracoes.preferencias,
                                orbes_aspectos: {
                                  ...configuracoes.preferencias.orbes_aspectos,
                                  [aspecto]: parseInt(e.target.value)
                                }
                              }
                            });
                            setConfiguracoesAlteradas(true);
                          }}
                          className="w-full px-3 py-2 bg-purple-900/30 border border-purple-700/50 rounded text-purple-200"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Aba Personalização */}
            {abaSelecionada === 'personalizacao' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-purple-800/20 rounded-lg p-4">
                    <h3 className="text-purple-300 font-medium mb-4">Cores</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-purple-400 text-sm mb-2">Cor Primária</label>
                        <input
                          type="color"
                          value={configuracoes.personalizacao.cor_primaria}
                          onChange={(e) => {
                            atualizarConfiguracoes({
                              personalizacao: { ...configuracoes.personalizacao, cor_primaria: e.target.value }
                            });
                            setConfiguracoesAlteradas(true);
                          }}
                          className="w-full h-10 rounded border border-purple-700/50"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-purple-400 text-sm mb-2">Cor Secundária</label>
                        <input
                          type="color"
                          value={configuracoes.personalizacao.cor_secundaria}
                          onChange={(e) => {
                            atualizarConfiguracoes({
                              personalizacao: { ...configuracoes.personalizacao, cor_secundaria: e.target.value }
                            });
                            setConfiguracoesAlteradas(true);
                          }}
                          className="w-full h-10 rounded border border-purple-700/50"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-800/20 rounded-lg p-4">
                    <h3 className="text-purple-300 font-medium mb-4">Interface</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-purple-400 text-sm mb-2">Tamanho da Fonte</label>
                        <select
                          value={configuracoes.personalizacao.fonte_tamanho}
                          onChange={(e) => {
                            atualizarConfiguracoes({
                              personalizacao: { ...configuracoes.personalizacao, fonte_tamanho: e.target.value as any }
                            });
                            setConfiguracoesAlteradas(true);
                          }}
                          className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg text-purple-200"
                        >
                          <option value="pequena">Pequena</option>
                          <option value="media">Média</option>
                          <option value="grande">Grande</option>
                        </select>
                      </div>

                      <div className="space-y-3">
                        <label className="flex items-center space-x-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={configuracoes.personalizacao.animacoes}
                            onChange={(e) => {
                              atualizarConfiguracoes({
                                personalizacao: { ...configuracoes.personalizacao, animacoes: e.target.checked }
                              });
                              setConfiguracoesAlteradas(true);
                            }}
                            className="text-purple-600"
                          />
                          <span className="text-purple-200">Animações</span>
                        </label>

                        <label className="flex items-center space-x-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={configuracoes.personalizacao.sons}
                            onChange={(e) => {
                              atualizarConfiguracoes({
                                personalizacao: { ...configuracoes.personalizacao, sons: e.target.checked }
                              });
                              setConfiguracoesAlteradas(true);
                            }}
                            className="text-purple-600"
                          />
                          <span className="text-purple-200">Sons</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Aba Favoritos */}
            {abaSelecionada === 'favoritos' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-purple-300 font-medium">Seus Favoritos ({favoritos.length})</h3>
                  <button
                    onClick={() => {
                      // Limpar todos os favoritos
                      favoritos.forEach(id => removerFavorito(id));
                    }}
                    className="px-4 py-2 bg-red-600/20 text-red-200 rounded-lg hover:bg-red-600/40 transition-colors"
                  >
                    Limpar Todos
                  </button>
                </div>

                {favoritos.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                    <p className="text-purple-300">Nenhum item favoritado ainda</p>
                    <p className="text-purple-400 text-sm">Use o botão ❤️ para adicionar itens aos favoritos</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {favoritos.map((id, index) => (
                      <motion.div
                        key={id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-purple-800/20 border border-purple-700/30 rounded-lg p-4 flex items-center justify-between"
                      >
                        <div>
                          <p className="text-purple-200 font-medium">Item #{id}</p>
                          <p className="text-purple-400 text-sm">Favoritado</p>
                        </div>
                        <BotaoFavorito id={id} tipo="item" nome={`Item ${id}`} />
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Aba Dados Pessoais */}
            {abaSelecionada === 'dados' && (
              <div className="space-y-6">
                <div className="bg-yellow-800/20 border border-yellow-600/30 rounded-lg p-4 mb-6">
                  <h3 className="text-yellow-300 font-medium mb-2">🔒 Privacidade</h3>
                  <p className="text-yellow-200 text-sm">
                    Seus dados pessoais são armazenados apenas localmente no seu navegador. 
                    Nenhuma informação é enviada para servidores externos.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-purple-300 font-medium mb-2">Nome (Opcional)</label>
                      <input
                        type="text"
                        value={configuracoes.nome}
                        onChange={(e) => {
                          atualizarConfiguracoes({ nome: e.target.value });
                          setConfiguracoesAlteradas(true);
                        }}
                        className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg text-purple-200"
                        placeholder="Seu nome"
                      />
                    </div>

                    <div>
                      <label className="block text-purple-300 font-medium mb-2">Data de Nascimento</label>
                      <input
                        type="date"
                        value={configuracoes.dados_nascimento.data}
                        onChange={(e) => {
                          atualizarConfiguracoes({
                            dados_nascimento: { ...configuracoes.dados_nascimento, data: e.target.value }
                          });
                          setConfiguracoesAlteradas(true);
                        }}
                        className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg text-purple-200"
                      />
                    </div>

                    <div>
                      <label className="block text-purple-300 font-medium mb-2">Hora de Nascimento</label>
                      <input
                        type="time"
                        value={configuracoes.dados_nascimento.hora}
                        onChange={(e) => {
                          atualizarConfiguracoes({
                            dados_nascimento: { ...configuracoes.dados_nascimento, hora: e.target.value }
                          });
                          setConfiguracoesAlteradas(true);
                        }}
                        className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg text-purple-200"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-purple-300 font-medium mb-2">Local de Nascimento</label>
                      <input
                        type="text"
                        value={configuracoes.dados_nascimento.local}
                        onChange={(e) => {
                          atualizarConfiguracoes({
                            dados_nascimento: { ...configuracoes.dados_nascimento, local: e.target.value }
                          });
                          setConfiguracoesAlteradas(true);
                        }}
                        className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg text-purple-200"
                        placeholder="Cidade, Estado, País"
                      />
                    </div>

                    <div>
                      <label className="block text-purple-300 font-medium mb-2">Latitude do Nascimento</label>
                      <input
                        type="number"
                        step="0.0001"
                        value={configuracoes.dados_nascimento.latitude}
                        onChange={(e) => {
                          atualizarConfiguracoes({
                            dados_nascimento: { ...configuracoes.dados_nascimento, latitude: parseFloat(e.target.value) }
                          });
                          setConfiguracoesAlteradas(true);
                        }}
                        className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg text-purple-200"
                      />
                    </div>

                    <div>
                      <label className="block text-purple-300 font-medium mb-2">Longitude do Nascimento</label>
                      <input
                        type="number"
                        step="0.0001"
                        value={configuracoes.dados_nascimento.longitude}
                        onChange={(e) => {
                          atualizarConfiguracoes({
                            dados_nascimento: { ...configuracoes.dados_nascimento, longitude: parseFloat(e.target.value) }
                          });
                          setConfiguracoesAlteradas(true);
                        }}
                        className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg text-purple-200"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ConfiguracoesAvancadas;
