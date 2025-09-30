import { useState, useEffect, useCallback, useMemo } from 'react';
import { CalculosAstrologicosAvancados, PosicaoPlanetaria, Aspecto, TransitoPlanetario } from '../astro/calculosAvancadosExpandidos';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiry: number;
}

class AstroCache {
  private cache = new Map<string, CacheEntry<any>>();
  private readonly DEFAULT_EXPIRY = 5 * 60 * 1000; // 5 minutos

  set<T>(key: string, data: T, expiry: number = this.DEFAULT_EXPIRY): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      expiry
    });
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    const now = Date.now();
    if (now - entry.timestamp > entry.expiry) {
      this.cache.delete(key);
      return null;
    }

    return entry.data;
  }

  clear(): void {
    this.cache.clear();
  }

  size(): number {
    return this.cache.size;
  }
}

const astroCache = new AstroCache();

export interface UseAstroCalculationsOptions {
  enableCache?: boolean;
  updateInterval?: number;
  latitude?: number;
  longitude?: number;
  dataNascimento?: Date;
}

export interface AstroCalculationsResult {
  posicoes: PosicaoPlanetaria[];
  aspectos: Aspecto[];
  transitos: TransitoPlanetario[];
  loading: boolean;
  error: string | null;
  lastUpdate: Date | null;
  cacheSize: number;
  refreshData: () => void;
  clearCache: () => void;
}

export const useAstroCalculations = (options: UseAstroCalculationsOptions = {}): AstroCalculationsResult => {
  const {
    enableCache = true,
    updateInterval = 60000, // 1 minuto
    latitude = -23.5505,
    longitude = -46.6333,
    dataNascimento = new Date('1990-01-01')
  } = options;

  const [posicoes, setPosicoes] = useState<PosicaoPlanetaria[]>([]);
  const [aspectos, setAspectos] = useState<Aspecto[]>([]);
  const [transitos, setTransitos] = useState<TransitoPlanetario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [cacheSize, setCacheSize] = useState(0);

  const calculadora = useMemo(() => new CalculosAstrologicosAvancados(), []);

  const generateCacheKey = useCallback((type: string, date: Date): string => {
    const dateStr = date.toISOString().slice(0, 16); // Precisão de minuto
    return `${type}_${dateStr}_${latitude}_${longitude}`;
  }, [latitude, longitude]);

  const calculateData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const now = new Date();
      const posicoesKey = generateCacheKey('posicoes', now);
      const aspectosKey = generateCacheKey('aspectos', now);
      const transitosKey = generateCacheKey('transitos', now);

      let novasPosicoes: PosicaoPlanetaria[];
      let novosAspectos: Aspecto[];
      let novosTransitos: TransitoPlanetario[];

      // Verificar cache para posições
      if (enableCache) {
        const cachedPosicoes = astroCache.get<PosicaoPlanetaria[]>(posicoesKey);
        if (cachedPosicoes) {
          novasPosicoes = cachedPosicoes;
        } else {
          novasPosicoes = calculadora.calcularPosicoesCompletas(now, latitude, longitude);
          astroCache.set(posicoesKey, novasPosicoes);
        }

        const cachedAspectos = astroCache.get<Aspecto[]>(aspectosKey);
        if (cachedAspectos) {
          novosAspectos = cachedAspectos;
        } else {
          novosAspectos = calculadora.calcularAspectos(novasPosicoes);
          astroCache.set(aspectosKey, novosAspectos);
        }

        const cachedTransitos = astroCache.get<TransitoPlanetario[]>(transitosKey);
        if (cachedTransitos) {
          novosTransitos = cachedTransitos;
        } else {
          novosTransitos = calculadora.calcularTransitos(novasPosicoes, dataNascimento);
          astroCache.set(transitosKey, novosTransitos);
        }
      } else {
        novasPosicoes = calculadora.calcularPosicoesCompletas(now, latitude, longitude);
        novosAspectos = calculadora.calcularAspectos(novasPosicoes);
        novosTransitos = calculadora.calcularTransitos(novasPosicoes, dataNascimento);
      }

      setPosicoes(novasPosicoes);
      setAspectos(novosAspectos);
      setTransitos(novosTransitos);
      setLastUpdate(now);
      setCacheSize(astroCache.size());

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido nos cálculos astrológicos');
      console.error('Erro nos cálculos astrológicos:', err);
    } finally {
      setLoading(false);
    }
  }, [calculadora, generateCacheKey, enableCache, latitude, longitude, dataNascimento]);

  const refreshData = useCallback(() => {
    calculateData();
  }, [calculateData]);

  const clearCache = useCallback(() => {
    astroCache.clear();
    setCacheSize(0);
    calculateData();
  }, [calculateData]);

  // Efeito para cálculo inicial
  useEffect(() => {
    calculateData();
  }, [calculateData]);

  // Efeito para atualização periódica
  useEffect(() => {
    if (updateInterval > 0) {
      const interval = setInterval(calculateData, updateInterval);
      return () => clearInterval(interval);
    }
  }, [calculateData, updateInterval]);

  // Limpeza de cache expirado a cada 10 minutos
  useEffect(() => {
    const cleanupInterval = setInterval(() => {
      // Força uma verificação de cache ao tentar acessar uma chave inexistente
      astroCache.get('cleanup_check');
      setCacheSize(astroCache.size());
    }, 10 * 60 * 1000);

    return () => clearInterval(cleanupInterval);
  }, []);

  return {
    posicoes,
    aspectos,
    transitos,
    loading,
    error,
    lastUpdate,
    cacheSize,
    refreshData,
    clearCache
  };
};

// Hook específico para aspectos
export const useAspectos = (options: UseAstroCalculationsOptions = {}) => {
  const { aspectos, loading, error, refreshData } = useAstroCalculations(options);
  
  const aspectosPorTipo = useMemo(() => {
    const grupos: { [key: string]: Aspecto[] } = {};
    aspectos.forEach(aspecto => {
      if (!grupos[aspecto.tipo]) {
        grupos[aspecto.tipo] = [];
      }
      grupos[aspecto.tipo].push(aspecto);
    });
    return grupos;
  }, [aspectos]);

  const aspectosFortes = useMemo(() => {
    return aspectos.filter(aspecto => aspecto.forca >= 7);
  }, [aspectos]);

  const aspectosExatos = useMemo(() => {
    return aspectos.filter(aspecto => aspecto.exato);
  }, [aspectos]);

  return {
    aspectos,
    aspectosPorTipo,
    aspectosFortes,
    aspectosExatos,
    loading,
    error,
    refreshData
  };
};

// Hook específico para trânsitos
export const useTransitos = (dataNascimento: Date, options: UseAstroCalculationsOptions = {}) => {
  const { transitos, loading, error, refreshData } = useAstroCalculations({
    ...options,
    dataNascimento
  });

  const transitosHoje = useMemo(() => {
    const hoje = new Date();
    const inicioHoje = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
    const fimHoje = new Date(inicioHoje.getTime() + 24 * 60 * 60 * 1000);
    
    return transitos.filter(transito => 
      transito.dataExata >= inicioHoje && transito.dataExata < fimHoje
    );
  }, [transitos]);

  const transitosProximos = useMemo(() => {
    const agora = new Date();
    const proximos7Dias = new Date(agora.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    return transitos.filter(transito => 
      transito.dataExata > agora && transito.dataExata <= proximos7Dias
    ).sort((a, b) => a.dataExata.getTime() - b.dataExata.getTime());
  }, [transitos]);

  const transitosIntensos = useMemo(() => {
    return transitos.filter(transito => transito.intensidade >= 8);
  }, [transitos]);

  return {
    transitos,
    transitosHoje,
    transitosProximos,
    transitosIntensos,
    loading,
    error,
    refreshData
  };
};

export default useAstroCalculations;
