export interface PropostaItem {
  titulo: string
  texto: string
  icone?: string
}
export interface Servico {
  nome: string
  descricao: string
  preco?: string | null
  duracao?: string
  formato?: string
  destaque?: boolean
  mensagemWhatsapp?: string
}
export interface Depoimento {
  autor: string
  texto: string
  nota?: number | null
  fonte: string
}
export interface FaqItem {
  pergunta: string
  resposta: string
}
export interface Horario {
  dias: string
  /** Dias no formato schema.org (ex.: Mo-Fr). */
  codigo?: string
  abre: string
  fecha: string
}
export interface ItemTexto {
  titulo: string
  texto: string
}

export interface SiteContent {
  empresa: { nome: string; slogan: string; descricao: string; fundacao?: number | null }
  nicho: { id: string; subnicho?: string }
  schemaType: string
  hero: {
    eyebrow?: string
    titulo: string
    subtitulo: string
    cta: string
    ctaSecundario?: string
    imagem?: string
    imagemAlt?: string
  }
  proposta: { titulo: string; itens: PropostaItem[] }
  servicos: Servico[]
  servicosSecao?: { eyebrow: string; titulo: string }
  impacto?: { eyebrow?: string; titulo: string; e: string[]; naoE: string[] }
  passos?: { titulo: string; itens: ItemTexto[] }
  sobre: { titulo: string; texto: string; credenciais?: string[] }
  palestras?: {
    eyebrow?: string
    titulo: string
    texto: string
    temas: ItemTexto[]
    cta: string
    mensagemWhatsapp?: string
  }
  diferenciais: { texto: string }[]
  depoimentos: Depoimento[]
  faq: FaqItem[]
  localizacao: {
    endereco: string
    bairro?: string
    cidade: string
    uf?: string
    cep?: string
    mapsUrl?: string
  }
  horarios: Horario[]
  contato: {
    whatsapp: string
    mensagemWhatsapp?: string
    telefone?: string
    email?: string
    instagram?: string
  }
  ctaFinal?: { titulo: string; texto: string; cta: string }
  seo: { titulo: string; descricao: string; imagemOg?: string }
}
