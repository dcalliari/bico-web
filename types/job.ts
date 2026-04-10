/**
 * Represents a job listing ("bico") in the platform.
 *
 * This interface defines the shape of job data used throughout the app.
 * Having a centralized type ensures consistency and enables TypeScript
 * to catch errors when accessing job properties.
 */
export interface Job {
  id: number;
  taxaplataforma: number; // Alterado de Any para Number
  tipo: string;
  valor: number;
  bairro: string;
  distancia: string;
  horario: string;
  descricaoCurta: string;
  descricaoLonga: string;
  usuario: string;
  avaliacao: number;
  transporte: number;
  valorservico: number;
}
