import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, 
  Clock, 
  Database, 
  Zap, 
  Wifi, 
  HardDrive,
  Cpu,
  BarChart3,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react';

interface PerformanceMetrics {
  loadTime: number;
  renderTime: number;
  memoryUsage: number;
  cacheHits: number;
  cacheMisses: number;
  apiCalls: number;
  errorCount: number;
  lastUpdate: Date;
}

interface PerformanceMonitorProps {
  visible?: boolean;
  onToggle?: () => void;
}

const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({ 
  visible = false, 
  onToggle 
}) => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    loadTime: 0,
    renderTime: 0,
    memoryUsage: 0,
    cacheHits: 0,
    cacheMisses: 0,
    apiCalls: 0,
    errorCount: 0,
    lastUpdate: new Date()
  });

  const [isCollecting, setIsCollecting] = useState(false);

  useEffect(() => {
    const collectMetrics = () => {
      setIsCollecting(true);
      
      // Simular coleta de métricas de performance
      const startTime = performance.now();
      
      // Métricas de navegação
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const loadTime = navigation ? navigation.loadEventEnd - navigation.loadEventStart : 0;
      
      // Métricas de memória (se disponível)
      const memory = (performance as any).memory;
      const memoryUsage = memory ? (memory.usedJSHeapSize / memory.totalJSHeapSize) * 100 : 0;
      
      // Simular outras métricas
      const renderTime = performance.now() - startTime;
      
      setMetrics(prev => ({
        ...prev,
        loadTime: loadTime || Math.random() * 1000 + 500,
        renderTime: renderTime,
        memoryUsage: memoryUsage || Math.random() * 60 + 20,
        cacheHits: prev.cacheHits + Math.floor(Math.random() * 5),
        cacheMisses: prev.cacheMisses + Math.floor(Math.random() * 2),
        apiCalls: prev.apiCalls + Math.floor(Math.random() * 3),
        errorCount: prev.errorCount + (Math.random() > 0.95 ? 1 : 0),
        lastUpdate: new Date()
      }));
      
      setIsCollecting(false);
    };

    if (visible) {
      collectMetrics();
      const interval = setInterval(collectMetrics, 5000); // Atualiza a cada 5 segundos
      return () => clearInterval(interval);
    }
  }, [visible]);

  const getPerformanceStatus = (value: number, thresholds: { good: number; warning: number }) => {
    if (value <= thresholds.good) return { status: 'good', color: 'text-green-400', icon: CheckCircle };
    if (value <= thresholds.warning) return { status: 'warning', color: 'text-yellow-400', icon: AlertTriangle };
    return { status: 'poor', color: 'text-red-400', icon: XCircle };
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatTime = (ms: number) => {
    if (ms < 1000) return `${ms.toFixed(0)}ms`;
    return `${(ms / 1000).toFixed(2)}s`;
  };

  const cacheHitRate = metrics.cacheHits + metrics.cacheMisses > 0 
    ? (metrics.cacheHits / (metrics.cacheHits + metrics.cacheMisses)) * 100 
    : 0;

  if (!visible) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-4 right-4 z-50 p-3 bg-purple-600 hover:bg-purple-700 rounded-full shadow-lg transition-colors"
        title="Monitor de Performance"
      >
        <Activity className="w-5 h-5 text-white" />
      </button>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 300 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 300 }}
        transition={{ duration: 0.3 }}
        className="fixed top-4 right-4 z-50 w-80 max-h-[80vh] overflow-y-auto"
      >
        <div className="aurora-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-purple-200 flex items-center">
              <Activity className="w-5 h-5 mr-2" />
              Performance Monitor
            </h3>
            <div className="flex items-center space-x-2">
              {isCollecting && (
                <RefreshCw className="w-4 h-4 text-blue-400 animate-spin" />
              )}
              <button
                onClick={onToggle}
                className="p-1 hover:bg-purple-700/50 rounded"
              >
                <XCircle className="w-4 h-4 text-purple-400" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {/* Tempo de Carregamento */}
            <div className="bg-purple-800/30 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-purple-300 text-sm flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  Tempo de Carregamento
                </span>
                <span className={`text-sm font-medium ${
                  getPerformanceStatus(metrics.loadTime, { good: 1000, warning: 3000 }).color
                }`}>
                  {formatTime(metrics.loadTime)}
                </span>
              </div>
              <div className="w-full bg-purple-900/50 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    metrics.loadTime <= 1000 ? 'bg-green-400' :
                    metrics.loadTime <= 3000 ? 'bg-yellow-400' : 'bg-red-400'
                  }`}
                  style={{ width: `${Math.min((metrics.loadTime / 5000) * 100, 100)}%` }}
                ></div>
              </div>
            </div>

            {/* Uso de Memória */}
            <div className="bg-purple-800/30 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-purple-300 text-sm flex items-center">
                  <HardDrive className="w-4 h-4 mr-2" />
                  Uso de Memória
                </span>
                <span className={`text-sm font-medium ${
                  getPerformanceStatus(metrics.memoryUsage, { good: 50, warning: 80 }).color
                }`}>
                  {metrics.memoryUsage.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-purple-900/50 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    metrics.memoryUsage <= 50 ? 'bg-green-400' :
                    metrics.memoryUsage <= 80 ? 'bg-yellow-400' : 'bg-red-400'
                  }`}
                  style={{ width: `${metrics.memoryUsage}%` }}
                ></div>
              </div>
            </div>

            {/* Cache Performance */}
            <div className="bg-purple-800/30 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-purple-300 text-sm flex items-center">
                  <Database className="w-4 h-4 mr-2" />
                  Taxa de Cache Hit
                </span>
                <span className={`text-sm font-medium ${
                  getPerformanceStatus(100 - cacheHitRate, { good: 20, warning: 50 }).color
                }`}>
                  {cacheHitRate.toFixed(1)}%
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="text-green-300">
                  Hits: {metrics.cacheHits}
                </div>
                <div className="text-red-300">
                  Misses: {metrics.cacheMisses}
                </div>
              </div>
            </div>

            {/* Estatísticas Gerais */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-purple-800/30 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="text-purple-300 text-sm flex items-center">
                    <Wifi className="w-4 h-4 mr-1" />
                    API Calls
                  </span>
                  <span className="text-purple-200 font-medium">{metrics.apiCalls}</span>
                </div>
              </div>
              
              <div className="bg-purple-800/30 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="text-purple-300 text-sm flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-1" />
                    Erros
                  </span>
                  <span className={`font-medium ${
                    metrics.errorCount === 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {metrics.errorCount}
                  </span>
                </div>
              </div>
            </div>

            {/* Tempo de Renderização */}
            <div className="bg-purple-800/30 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <span className="text-purple-300 text-sm flex items-center">
                  <Cpu className="w-4 h-4 mr-2" />
                  Tempo de Renderização
                </span>
                <span className="text-purple-200 font-medium">
                  {formatTime(metrics.renderTime)}
                </span>
              </div>
            </div>

            {/* Última Atualização */}
            <div className="text-center text-xs text-purple-400">
              Última atualização: {metrics.lastUpdate.toLocaleTimeString('pt-BR')}
            </div>

            {/* Recomendações */}
            <div className="bg-blue-800/20 border border-blue-600/30 rounded-lg p-3">
              <h4 className="text-blue-300 font-medium mb-2 flex items-center">
                <BarChart3 className="w-4 h-4 mr-2" />
                Recomendações
              </h4>
              <ul className="text-xs text-blue-200 space-y-1">
                {metrics.loadTime > 3000 && (
                  <li>• Considere otimizar o carregamento inicial</li>
                )}
                {metrics.memoryUsage > 80 && (
                  <li>• Alto uso de memória detectado</li>
                )}
                {cacheHitRate < 70 && (
                  <li>• Melhore a eficiência do cache</li>
                )}
                {metrics.errorCount > 5 && (
                  <li>• Muitos erros detectados - verifique logs</li>
                )}
                {metrics.loadTime <= 1000 && metrics.memoryUsage <= 50 && cacheHitRate >= 80 && (
                  <li>• ✅ Performance excelente!</li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PerformanceMonitor;
