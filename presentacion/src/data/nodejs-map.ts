import type { ConceptMapData } from './types';

/**
 * Mapa conceptual de Node.js.
 * Organiza los conceptos fundamentales del entorno en tres
 * pilares: Módulos Nativos, Manejo de Datos y Construcción de
 * Servidores, culminando en un proyecto integrador CRUD.
 */
export const nodejsMap: ConceptMapData = {
  width: 190,
  height: 277,
  nodes: [
    // Nivel 0
    { id: 'node', label: 'Node.js', x: 95, y: 18, tone: 'nodejs' },

    // Nivel 1: características esenciales
    { id: 'motor', label: 'Motor V8\nEvent Loop Asíncrono', x: 95, y: 52, tone: 'section' },

    // Nivel 2: tres pilares
    { id: 'modulos', label: 'Módulos Nativos', x: 30, y: 92, tone: 'section' },
    { id: 'datos', label: 'Manejo de Datos', x: 95, y: 92, tone: 'section' },
    { id: 'servers', label: 'Servidores Web', x: 160, y: 92, tone: 'section' },

    // Nivel 3: bajo "Módulos Nativos"
    { id: 'require', label: 'CommonJS\nrequire / exports', x: 15, y: 135, tone: 'leaf' },
    { id: 'esm', label: 'ES Modules\nimport / export', x: 45, y: 135, tone: 'leaf' },

    { id: 'npm', label: 'npm\nnpm init -y', x: 15, y: 178, tone: 'leaf' },
    { id: 'events', label: 'EventEmitter\ny child_process', x: 45, y: 178, tone: 'leaf' },

    // Nivel 3: bajo "Manejo de Datos"
    { id: 'fs', label: 'Archivos (fs)', x: 80, y: 135, tone: 'leaf' },
    { id: 'streams', label: 'Streams', x: 110, y: 135, tone: 'leaf' },

    { id: 'fs-ops', label: 'readFile · writeFile\nunlink · stat', x: 80, y: 178, tone: 'leaf' },
    { id: 'streams-types', label: 'Readable · Writable\nDuplex · Transform', x: 110, y: 178, tone: 'leaf' },

    // Nivel 3: bajo "Servidores Web"
    { id: 'http', label: 'Módulo http', x: 145, y: 135, tone: 'leaf' },
    { id: 'express', label: 'Express', x: 175, y: 135, tone: 'leaf' },

    { id: 'static', label: 'Servidores\nEstáticos', x: 145, y: 178, tone: 'leaf' },
    { id: 'middleware', label: 'Rutas y\nMiddlewares', x: 175, y: 178, tone: 'leaf' },

    // Nivel 4: plantillas
    { id: 'templates', label: 'Plantillas Dinámicas\nEJS · Pug · Handlebars', x: 145, y: 222, tone: 'leaf' },

    // Nivel 5: culminación
    { id: 'crud', label: 'CRUD\nPOST · GET · PUT · DELETE', x: 95, y: 250, tone: 'root' },
  ],
  links: [
    { from: 'node', to: 'motor', label: 'se basa en' },

    { from: 'motor', to: 'modulos', label: 'expone', curve: 'left' },
    { from: 'motor', to: 'datos', label: 'procesa' },
    { from: 'motor', to: 'servers', label: 'ejecuta', curve: 'right' },

    // Módulos
    { from: 'modulos', to: 'require', label: 'usa', curve: 'left' },
    { from: 'modulos', to: 'esm', label: 'o bien', curve: 'right' },

    { from: 'require', to: 'npm', label: 'descarga con' },
    { from: 'esm', to: 'events', label: 'emiten' },

    // Datos
    { from: 'datos', to: 'fs', label: 'accede a', curve: 'left' },
    { from: 'datos', to: 'streams', label: 'fluye con', curve: 'right' },

    { from: 'fs', to: 'fs-ops', label: 'opera con' },
    { from: 'streams', to: 'streams-types', label: 'en tipos' },

    // Servers
    { from: 'servers', to: 'http', label: 'usa', curve: 'left' },
    { from: 'servers', to: 'express', label: 'se potencia con', curve: 'right' },

    { from: 'http', to: 'static', label: 'sirve' },
    { from: 'express', to: 'middleware', label: 'encadena' },

    { from: 'express', to: 'templates', label: 'renderiza con' },

    // Al CRUD
    { from: 'middleware', to: 'crud', label: 'implementan', curve: 'left' },
    { from: 'fs-ops', to: 'crud', label: 'persisten datos de', curve: 'right' },
  ],
};
