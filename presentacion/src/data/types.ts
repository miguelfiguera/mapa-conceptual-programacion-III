/**
 * Un nodo representa un concepto dentro del mapa.
 * Las coordenadas están expresadas en milímetros desde la esquina
 * superior izquierda del área útil de la página (A4, márgenes 10mm).
 */
export interface MapNode {
  id: string;
  label: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  tone: NodeTone;
}

export type NodeTone = 'root' | 'typescript' | 'nodejs' | 'section' | 'leaf';

/**
 * Un enlace conecta dos nodos e incluye la palabra conectiva
 * que explica la relación entre ellos.
 */
export interface MapLink {
  from: string;
  to: string;
  label: string;
  curve?: 'straight' | 'left' | 'right';
}

export interface ConceptMapData {
  nodes: MapNode[];
  links: MapLink[];
  /** Dimensiones útiles de la página en mm. */
  width: number;
  height: number;
}
