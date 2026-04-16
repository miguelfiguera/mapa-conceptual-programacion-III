import type { ConceptMapData } from './types';

/**
 * Mapa conceptual de TypeScript.
 * Organiza los fundamentos del lenguaje en tres grandes ramas
 * que descienden desde el concepto raíz: Sistema de Tipos,
 * Estructuras de Programación y Modularidad.
 */
export const typescriptMap: ConceptMapData = {
  width: 190,
  height: 277,
  nodes: [
    // Nivel 0: raíz
    { id: 'ts', label: 'TypeScript', x: 95, y: 18, tone: 'typescript' },

    // Nivel 1: propiedad central
    { id: 'tipado', label: 'Tipado Estático\nOpcional y Gradual', x: 95, y: 52, tone: 'section' },

    // Nivel 2: tres pilares
    { id: 'tipos', label: 'Sistema de Tipos', x: 30, y: 92, tone: 'section' },
    { id: 'estructuras', label: 'Estructuras OO', x: 95, y: 92, tone: 'section' },
    { id: 'abstracciones', label: 'Abstracciones y\nModularidad', x: 160, y: 92, tone: 'section' },

    // Nivel 3: bajo "Sistema de Tipos"
    { id: 'primitivos', label: 'Primitivos', x: 10, y: 135, tone: 'leaf' },
    { id: 'especiales', label: 'Especiales', x: 35, y: 135, tone: 'leaf' },
    { id: 'compuestos', label: 'Compuestos', x: 60, y: 135, tone: 'leaf' },

    // Nivel 4: ejemplos concretos bajo tipos
    { id: 'ej-prim', label: 'string · number\nboolean', x: 10, y: 178, tone: 'leaf' },
    { id: 'ej-esp', label: 'any · unknown\nnever · void', x: 35, y: 178, tone: 'leaf' },
    { id: 'ej-comp', label: 'arrays · tuplas\nobjetos', x: 60, y: 178, tone: 'leaf' },

    // Nivel 3.5: combinaciones de tipos
    { id: 'uniones', label: 'Uniones e\nIntersecciones', x: 25, y: 225, tone: 'leaf' },
    { id: 'casteos', label: 'Casteos\nas · instanceof', x: 60, y: 225, tone: 'leaf' },

    // Nivel 3: bajo "Estructuras OO"
    { id: 'funciones', label: 'Funciones', x: 85, y: 135, tone: 'leaf' },
    { id: 'clases', label: 'Clases', x: 105, y: 135, tone: 'leaf' },

    // Nivel 4 bajo funciones/clases
    { id: 'params', label: 'Parámetros ?\nrest · default', x: 85, y: 178, tone: 'leaf' },
    { id: 'modif', label: 'public · private\nprotected · readonly', x: 115, y: 178, tone: 'leaf' },

    // Nivel 3.5: interfaces debajo
    { id: 'interfaces', label: 'Interfaces', x: 100, y: 225, tone: 'leaf' },

    // Nivel 3: bajo "Abstracciones y Modularidad"
    { id: 'genericos', label: 'Genéricos <T>', x: 145, y: 135, tone: 'leaf' },
    { id: 'modulos', label: 'Módulos ES', x: 175, y: 135, tone: 'leaf' },

    // Nivel 4
    { id: 'utility', label: 'Utility Types\nPartial · Pick · Omit', x: 145, y: 178, tone: 'leaf' },
    { id: 'imports', label: 'import · export\ntsconfig.json', x: 175, y: 178, tone: 'leaf' },

    // Nivel 3.5
    { id: 'enums', label: 'Enums y\nType Aliases', x: 160, y: 225, tone: 'leaf' },
  ],
  links: [
    { from: 'ts', to: 'tipado', label: 'provee' },

    { from: 'tipado', to: 'tipos', label: 'define', curve: 'left' },
    { from: 'tipado', to: 'estructuras', label: 'organiza' },
    { from: 'tipado', to: 'abstracciones', label: 'abstrae con', curve: 'right' },

    // Tipos → sub
    { from: 'tipos', to: 'primitivos', label: 'incluye', curve: 'left' },
    { from: 'tipos', to: 'especiales', label: 'define' },
    { from: 'tipos', to: 'compuestos', label: 'agrupa en', curve: 'right' },

    { from: 'primitivos', to: 'ej-prim', label: 'son' },
    { from: 'especiales', to: 'ej-esp', label: 'son' },
    { from: 'compuestos', to: 'ej-comp', label: 'son' },

    { from: 'tipos', to: 'uniones', label: 'combina con', curve: 'left' },
    { from: 'tipos', to: 'casteos', label: 'convierte con', curve: 'right' },

    // Estructuras → sub
    { from: 'estructuras', to: 'funciones', label: 'incluye', curve: 'left' },
    { from: 'estructuras', to: 'clases', label: 'soporta', curve: 'right' },

    { from: 'funciones', to: 'params', label: 'reciben' },
    { from: 'clases', to: 'modif', label: 'usan' },

    { from: 'clases', to: 'interfaces', label: 'implementan' },

    // Abstracciones → sub
    { from: 'abstracciones', to: 'genericos', label: 'usa', curve: 'left' },
    { from: 'abstracciones', to: 'modulos', label: 'expone con', curve: 'right' },

    { from: 'genericos', to: 'utility', label: 'derivan en' },
    { from: 'modulos', to: 'imports', label: 'se activan con' },

    { from: 'abstracciones', to: 'enums', label: 'aliasa con', curve: 'right' },
  ],
};
