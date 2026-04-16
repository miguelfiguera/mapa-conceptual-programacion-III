import type { ConceptMapData } from './types';

/**
 * Mapa conceptual de visión general.
 * Muestra la relación macro entre TypeScript y Node.js
 * como lenguaje y entorno de ejecución complementarios.
 *
 * Coordenadas en milímetros sobre una página A4 útil de 190x277 mm.
 */
export const overviewMap: ConceptMapData = {
  width: 190,
  height: 277,
  nodes: [
    { id: 'prog', label: 'Programación', x: 95, y: 22, tone: 'root' },

    { id: 'ts', label: 'TypeScript', x: 55, y: 72, tone: 'typescript' },
    { id: 'node', label: 'Node.js', x: 135, y: 72, tone: 'nodejs' },

    { id: 'tipado', label: 'Tipado Estático', x: 55, y: 122, tone: 'section' },
    { id: 'runtime', label: 'Runtime V8\nAsíncrono', x: 135, y: 122, tone: 'section' },

    { id: 'seguridad', label: 'Errores detectados\nen compilación', x: 25, y: 172, tone: 'leaf' },
    { id: 'abstraccion', label: 'Clases, Interfaces\ny Genéricos', x: 85, y: 172, tone: 'leaf' },
    { id: 'fs', label: 'Sistema de Archivos\ny Streams', x: 135, y: 172, tone: 'leaf' },
    { id: 'servers', label: 'Servidores HTTP\ny Express', x: 170, y: 172, tone: 'leaf' },

    { id: 'fullstack', label: 'Aplicación Full-Stack\ntipada y escalable', x: 95, y: 230, tone: 'root' },
  ],
  links: [
    { from: 'prog', to: 'ts', label: 'se escribe en', curve: 'left' },
    { from: 'prog', to: 'node', label: 'se ejecuta en', curve: 'right' },

    { from: 'ts', to: 'tipado', label: 'aporta' },
    { from: 'node', to: 'runtime', label: 'proporciona' },

    { from: 'tipado', to: 'seguridad', label: 'previene', curve: 'left' },
    { from: 'tipado', to: 'abstraccion', label: 'habilita', curve: 'right' },
    { from: 'runtime', to: 'fs', label: 'expone', curve: 'left' },
    { from: 'runtime', to: 'servers', label: 'permite crear', curve: 'right' },

    { from: 'seguridad', to: 'fullstack', label: 'elevan calidad de', curve: 'right' },
    { from: 'abstraccion', to: 'fullstack', label: 'estructuran' },
    { from: 'fs', to: 'fullstack', label: 'soportan' },
    { from: 'servers', to: 'fullstack', label: 'sirven como base de', curve: 'left' },
  ],
};
