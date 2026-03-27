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
    {
    id: 2,
    tipo: "Manutenção de Ar-condicionado",
    valor: 100.0,
    bairro: "Pedreira, Belém, PA",
    distancia: "4km de você",
    horario: "Hoje às 9h",
    descricaoCurta: "Manutenção completa de ar-condicionado split",
    descricaoLonga: "Manutenção completa de ar-condicionado split, incluindo limpeza de filtros, verificação de refrigerante e lubrificação dos componentes.",
    usuario: "João",
    avaliacao: 4.8,
    imagem: "https://images.unsplash.com/photo-1581578731548-c64695ce6958?q=80&w=300&h=150&auto=format&fit=crop"
  },
  {
    id: 3,
    tipo: "Manutenção de Piscina",
    valor: 150.0,
    bairro: "Marco, Belém, PA",
    distancia: "1km de você",
    horario: "Hoje às 11h",
    descricaoCurta: "Limpeza de piscina residencial. Material não incluso ",
    descricaoLonga: "Limpeza geral de piscina, incluindo escovação e tratamento do water.",
    usuario: "Matheus",
    avaliacao: 5.0,
    imagem: "https://images.unsplash.com/photo-1581578731548-c64695ce6958?q=80&w=300&h=150&auto=format&fit=crop"
  },
  {
    id: 4,
    tipo: "recepcionista para evento",
    valor: 180.0,
    bairro: "Pedreira, Belém, PA",
    distancia: "4km de você",
    horario: "Hoje às 9h",
    descricaoCurta: "Recepcionista para evento",
    descricaoLonga: "Atendimento ao cliente durante eventos, incluindo check-in e check-out, orientação e suporte logístico.",
    usuario: "Joshua",
    avaliacao: 4.7,
    imagem: "https://images.unsplash.com/photo-1581578731548-c64695ce6958?q=80&w=300&h=150&auto=format&fit=crop"
  },
  {
    id: 5,
    tipo: "Bartender",
    valor: 150.0,
    bairro: "Marco, Belém, PA",
    distancia: "2km de você",
    horario: "Hoje às 21h",
    descricaoCurta: "Bartender para festa de aniversário. Material incluso.",
    descricaoLonga: "Serviço de bartender para festa de aniversário, incluindo preparação de coquetéis clássicos e atendimento personalizado aos convidados.",
    usuario: "Lucas",
    avaliacao: 5.0,
    imagem: "https://images.unsplash.com/photo-1581578731548-c64695ce6958?q=80&w=300&h=150&auto=format&fit=crop"
  },
  {
    id: 6,
    tipo: "Garçom",
    valor: 150.0,
    bairro: "Pedreira, Belém, PA",
    distancia: "4km de você",
    horario: "Hoje às 9h",
    descricaoCurta: "Responsável por servir alimentos e bebidas em Restaurante.",
    descricaoLonga: "Serviço de garçom em restaurante, incluindo atendimento aos clientes e entrega de refeições.",
    usuario: "João",
    avaliacao: 4.3,
    imagem: "https://images.unsplash.com/photo-1581578731548-c64695ce6958?q=80&w=300&h=150&auto=format&fit=crop"
  },
  {
    id: 7,
    tipo: "Segurança para evento",
    valor: 200.0,
    bairro: "Marco, Belém, PA",
    distancia: "1km de você",
    horario: "Hoje às 11h",
    descricaoCurta: "Segurança para evento",
    descricaoLonga: "Serviço de segurança para evento, incluindo monitoramento e controle de acesso.",
    usuario: "Matheus",
    avaliacao: 5.0,
    imagem: "https://images.unsplash.com/photo-1581578731548-c64695ce6958?q=80&w=300&h=150&auto=format&fit=crop"
  },
  {
    id: 8,
    tipo: "Professor de Reforço Escolar",
    valor: 100.0,
    bairro: "Pedreira, Belém, PA",
    distancia: "4km de você",
    horario: "Hoje às 14h",
    descricaoCurta: "Professor de Reforço Escolar",
    descricaoLonga: "Aulas de reforço escolar para meu filho do 6º ano.",
    usuario: "Carla",
    avaliacao: 5.0,
    imagem: "https://images.unsplash.com/photo-1581578731548-c64695ce6958?q=80&w=300&h=150&auto=format&fit=crop"
  },
  {
    "id": 9,
    "tipo": "Passeador de Cães",
    "valor": 60.0,
    "bairro": "Batista Campos, Belém, PA",
    "distancia": "3km de você",
    "horario": "Amanhã às 08h",
    "descricaoCurta": "Passeio de 1h para cães de médio porte.",
    "descricaoLonga": "Passeio recreativo focado em gasto de energia e socialização.",
    "usuario": "Beatriz",
    "avaliacao": 4.9,
    "imagem": "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=400&h=250&auto=format&fit=crop"
  },
  {
    "id": 10,
    "tipo": "Montagem de Móveis",
    "valor": 120.0,
    "bairro": "Umarizal, Belém, PA",
    "distancia": "5km de você",
    "horario": "Sábado às 10h",
    "descricaoCurta": "Montagem de guarda-roupa 4 portas e cômoda.",
    "descricaoLonga": "Serviço profissional de montagem, ajuste de portas e gavetas.",
    "usuario": "Ricardo",
    "avaliacao": 4.6,
    "imagem": "https://images.unsplash.com/photo-1581781894506-996963efbaa8?q=80&w=400&h=250&auto=format&fit=crop"
  },
  {
    "id": 11,
    "tipo": "Fotógrafo de Eventos",
    "valor": 350.0,
    "bairro": "Nazaré, Belém, PA",
    "distancia": "2.5km de você",
    "horario": "Hoje às 19h",
    "descricaoCurta": "Cobertura fotográfica para batizado ou aniversário.",
    "descricaoLonga": "Entrega de 50 fotos editadas em alta resolução. Equipamento profissional incluso.",
    "usuario": "Fernanda",
    "avaliacao": 5.0,
    "imagem": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=400&h=250&auto=format&fit=crop"
  },
  {
    "id": 12,
    "tipo": "Eletricista Residencial",
    "valor": 90.0,
    "bairro": "Cidade Velha, Belém, PA",
    "distancia": "6km de você",
    "horario": "Segunda às 14h",
    "descricaoCurta": "Instalação de ventiladores de teto e tomadas.",
    "descricaoLonga": "Reparos elétricos em geral, troca de fiação de chuveiro e instalação de luminárias modernas.",
    "usuario": "Marcos",
    "avaliacao": 4.7,
    "imagem": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=400&h=250&auto=format&fit=crop"
  },
  {
    "id": 13,
    "tipo": "Cozinheira Particular",
    "valor": 220.0,
    "bairro": "Canudos, Belém, PA",
    "distancia": "4.2km de você",
    "horario": "Domingo às 11h",
    "descricaoCurta": "Preparo de almoço regional (maniçoba/pato).",
    "descricaoLonga": "Cozinhar para grupos de até 10 pessoas. queremos alguem especialista em culinária paraense e organização da cozinha.",
    "usuario": "Dona Jô",
    "avaliacao": 5.0,
    "imagem": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=400&h=250&auto=format&fit=crop"
  },
  {
    "id": 14,
    "tipo": "Manicure e Pedicure",
    "valor": 75.0,
    "bairro": "Guamá, Belém, PA",
    "distancia": "7km de você",
    "horario": "Hoje às 16h",
    "descricaoCurta": "Pé e mão com cutilagem e esmaltação.",
    "descricaoLonga": "Serviço completo de manicure e pedicure, incluindo hidratação e esmaltação",
    "usuario": "Camila",
    "avaliacao": 4.8,
    "imagem": "https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=400&h=250&auto=format&fit=crop"
  }
];
