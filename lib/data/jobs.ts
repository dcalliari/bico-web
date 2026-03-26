import type { Job } from '@/types';

/**
 * Mock job data for development.
 *
 * In a real application, this would come from an API.
 * Keeping mock data separate from components makes it easier to:
 * - Swap with real API calls later
 * - Share data across multiple components
 * - Test components with different data sets
 */
export const JOB_DATA: Job[] = [
  {
    id: 1,
    tipo: "Faxina Residencial",
    valor: 150.0,
    bairro: "Marco, Belém, PA",
    distancia: "2km de você",
    horario: "Hoje às 14h",
    descricaoCurta: "Limpeza de apartamento 2 quartos. Material incluso.",
    descricaoLonga: "Limpeza geral de apartamento de 2 quartos, sala, cozinha e banheiro. Requer organização básica e limpeza de pisos e móveis.",
    usuario: "Maria",
    avaliacao: 4.8,
    imagem: "https://images.unsplash.com/photo-1581578731548-c64695ce6958?q=80&w=300&h=150&auto=format&fit=crop"
  },
];
