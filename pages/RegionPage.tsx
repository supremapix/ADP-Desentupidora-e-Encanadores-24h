
import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm';
import EnhancedSEO from '../components/EnhancedSEO';
import { CAIXA, PLUVIAL, LEVA7_BAIRROS, LEVA7_CIDADES } from '../data/leva7.js';
import { LEVA9_CIDADES, PIA } from '../data/leva9.js';
import { LEVA15_BAIRROS, LEVA15_HUBS } from '../data/leva15.js';
import { LEVA18_BAIRROS } from '../data/leva18.js';
import { LEVA20_BAIRROS, LEVA20_CIDADES } from '../data/leva20.js';
import { LEVA21_BAIRROS, LEVA21_CIDADES } from '../data/leva21.js';
import { LEVA23_BAIRROS, LEVA23_CIDADES } from '../data/leva23.js';
import { LEVA24_BAIRROS, LEVA24_CIDADES } from '../data/leva24.js';
import { BAIRROS, CIDADES_RMC, COMPANY_PHONE, COMPANY_WHATSAPP, COMPANY_SITE, slugify, getADPImage } from '../constants';


const BAIRRO_GUIA: Record<string, { titulo: string; paragrafos: string[]; faq: [string, string][] }> = {
  ...LEVA7_BAIRROS,
  ...(LEVA15_BAIRROS as unknown as Record<string, { titulo: string; paragrafos: string[]; faq: [string, string][] }>),
  ...(LEVA18_BAIRROS as unknown as Record<string, { titulo: string; paragrafos: string[]; faq: [string, string][] }>),
  ...(LEVA20_BAIRROS as unknown as Record<string, { titulo: string; paragrafos: string[]; faq: [string, string][] }>),
  ...(LEVA21_BAIRROS as unknown as Record<string, { titulo: string; paragrafos: string[]; faq: [string, string][] }>),
  ...(LEVA23_BAIRROS as unknown as Record<string, { titulo: string; paragrafos: string[]; faq: [string, string][] }>),
  ...(LEVA24_BAIRROS as unknown as Record<string, { titulo: string; paragrafos: string[]; faq: [string, string][] }>),
  portao: {
    titulo: 'Desentupidora no Portão: comércio, condomínios e casas',
    paragrafos: [
      'O Portão concentra comércio forte ao longo da Avenida República Argentina, o Terminal do Portão e muitos condomínios residenciais. Na prática, isso mistura dois tipos de chamado: cozinha e banheiro de loja ou restaurante que não podem parar, e coluna predial de condomínio com retorno em mais de um apartamento.',
      'Em comércio no Portão, informe no primeiro contato o horário de funcionamento e por onde a equipe entra com o equipamento. Em condomínio, diga se o retorno aparece em um único apartamento ou também na área comum e se o acesso à caixa de inspeção depende de liberação da administração — isso evita deslocamento sem acesso.',
      'Pia de cozinha lenta com mau cheiro costuma envolver gordura no ramal ou na caixa de gordura; já retorno em ralo e vaso ao mesmo tempo pede avaliação da rede. A ADP avalia no local e informa o orçamento antes da execução, sem preço fixo inventado.',
    ],
    faq: [
      ['A ADP atende desentupidora no Portão 24 horas?', 'Sim, atendimento 24 horas, todos os dias, no Portão e nos demais bairros de Curitiba. Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966.'],
      ['Meu restaurante no Portão está com a pia entupida. O que informo?', 'Informe o endereço, o horário de funcionamento, se só a pia está afetada ou se a água volta em outros pontos e onde fica a caixa de gordura, se souber.'],
    ],
  },
  boqueirao: {
    titulo: 'Desentupidora no Boqueirão: casas, comércio e rede de esgoto',
    paragrafos: [
      'O Boqueirão é um dos bairros mais populosos da zona sul de Curitiba, com o Terminal do Boqueirão, comércio ao longo da Avenida Marechal Floriano Peixoto e muitas casas e sobrados. Chamados frequentes aqui envolvem ralo de quintal e área de serviço, caixa de gordura de casa e retorno de esgoto em dias de chuva forte.',
      'Se a água volta pelo ralo do quintal mesmo sem usar a casa, informe isso no primeiro contato: pode ser obstrução na rede interna ou na caixa de passagem, e a equipe já leva o equipamento adequado. Não abra tampas pesadas de inspeção por conta própria.',
      'Em casas no Boqueirão com fossa ou caixa de gordura, diga quando foi a última limpeza, se lembrar. A ADP atende 24 horas, avalia no local e informa o orçamento antes da execução.',
    ],
    faq: [
      ['A ADP atende desentupidora no Boqueirão 24 horas?', 'Sim, atendimento 24 horas, todos os dias, no Boqueirão e em toda Curitiba e Região Metropolitana. Ligue (41) 3345-1194.'],
      ['O ralo do quintal no Boqueirão está voltando. É urgente?', 'Se o retorno acontece mesmo sem uso de água na casa, trate como prioridade e evite usar os pontos afetados até a avaliação da equipe.'],
    ],
  },
  'sitio-cercado': {
    titulo: 'Desentupidora no Sítio Cercado: conjuntos, casas e condomínios',
    paragrafos: [
      'O Sítio Cercado, na zona sul de Curitiba, reúne conjuntos habitacionais, casas e condomínios em torno do Terminal Sítio Cercado e da Avenida Izaac Ferreira da Cruz. Os chamados mais comuns são vaso sanitário entupido, ralo de banheiro retornando e caixa de gordura compartilhada em condomínio.',
      'Em conjunto ou condomínio no Sítio Cercado, avise se vizinhos perceberam o mesmo problema: retorno em várias unidades aponta para trecho compartilhado e muda o equipamento necessário. Informe também como a equipe acessa a caixa de inspeção ou de gordura.',
      'Evite produto químico forte e não force a obstrução com arame ou mangueira. A ADP atende 24 horas no Sítio Cercado, avalia no local e informa o orçamento antes da execução, sem preço fixo publicado.',
    ],
    faq: [
      ['A ADP atende desentupidora no Sítio Cercado 24 horas?', 'Sim, atendimento 24 horas, todos os dias, no Sítio Cercado e nos demais bairros de Curitiba. WhatsApp (41) 98517-1966.'],
      ['Vários apartamentos no Sítio Cercado estão com retorno. O que fazer?', 'Avise a administração do condomínio e informe à ADP quantas unidades foram afetadas e se há retorno na área comum, para avaliação do trecho compartilhado.'],
    ],
  },
  pinheirinho: {
    titulo: 'Desentupidora no Pinheirinho: casas, comércio e terminal',
    paragrafos: [
      'O Pinheirinho, na zona sul de Curitiba, reúne o Terminal do Pinheirinho, comércio movimentado e muitas casas e sobrados. Os chamados frequentes aqui são ralo de quintal e área de serviço retornando, vaso sanitário entupido e caixa de gordura de casa e de comércio de alimentação.',
      'Em casa no Pinheirinho, informe se a água volta só em um ponto ou também no ralo do quintal: retorno em vários pontos pede avaliação da rede interna e da caixa de passagem. Em comércio, diga o horário de funcionamento e onde fica a caixa de gordura, se souber, para a equipe entrar com o equipamento certo.',
      'Evite produto químico forte e não abra tampas pesadas de inspeção por conta própria. A ADP atende 24 horas no Pinheirinho, avalia no local e informa o orçamento antes da execução, sem preço fixo publicado.',
    ],
    faq: [
      ['A ADP atende desentupidora no Pinheirinho 24 horas?', 'Sim, atendimento 24 horas, todos os dias, no Pinheirinho e nos demais bairros de Curitiba. Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966.'],
      ['O ralo do quintal no Pinheirinho está voltando. O que informo?', 'Informe se o retorno acontece mesmo sem usar água na casa e se outros pontos, como vaso e pia, também foram afetados.'],
    ],
  },
  cajuru: {
    titulo: 'Desentupidora no Cajuru: condomínios, casas e comércio',
    paragrafos: [
      'O Cajuru, na zona leste de Curitiba, mistura condomínios residenciais, casas e comércio ao longo de vias movimentadas como a Avenida Presidente Affonso Camargo. Os chamados mais comuns são coluna predial com retorno em mais de um apartamento, vaso entupido e pia de cozinha lenta por gordura.',
      'Em condomínio no Cajuru, avise se vizinhos perceberam o mesmo problema e como a equipe acessa a caixa de inspeção: retorno em várias unidades aponta para trecho compartilhado e muda o equipamento necessário. Em casa, diga se só um ponto está afetado ou se ralo, vaso e pia retornam juntos.',
      'Não despeje soda cáustica nem force a obstrução com arame ou mangueira. A ADP atende 24 horas no Cajuru, avalia no local e informa o orçamento antes da execução, sem preço fixo inventado.',
    ],
    faq: [
      ['A ADP atende desentupidora no Cajuru 24 horas?', 'Sim, atendimento 24 horas, todos os dias, no Cajuru e em toda Curitiba e Região Metropolitana. WhatsApp (41) 98517-1966.'],
      ['Vários apartamentos no Cajuru estão com retorno. O que fazer?', 'Avise a administração do condomínio e informe à ADP quantas unidades foram afetadas e se há retorno na área comum.'],
    ],
  },
  'campo-comprido': {
    titulo: 'Desentupidora no Campo Comprido: condomínios e casas',
    paragrafos: [
      'O Campo Comprido, na zona oeste de Curitiba, próximo ao CIC, reúne condomínios, casas e comércio. Por ficar perto da sede da ADP, na Rua Luiz Maltaca, 36, no CIC, é uma das regiões atendidas a partir da base da empresa — sem que isso signifique promessa de tempo: a central confirma a disponibilidade no primeiro contato.',
      'Os chamados frequentes no Campo Comprido envolvem esgoto retornando em área comum de condomínio, caixa de gordura compartilhada e ralo de área de serviço transbordando com a máquina de lavar. Informe se o problema é só da sua unidade ou também de vizinhos e como a equipe acessa a caixa de inspeção ou de gordura.',
      'Evite produto químico forte e não abra tampas pesadas de inspeção. A ADP atende 24 horas no Campo Comprido, avalia no local e informa o orçamento antes da execução.',
    ],
    faq: [
      ['A ADP atende desentupidora no Campo Comprido 24 horas?', 'Sim, atendimento 24 horas, todos os dias, no Campo Comprido e nos demais bairros de Curitiba. Ligue (41) 3345-1194.'],
      ['A caixa de gordura do condomínio no Campo Comprido está cheia. O que informo?', 'Informe o endereço, se há retorno em alguma unidade e como a equipe acessa a caixa de gordura, com liberação da administração se necessário.'],
    ],
  },
  'agua-verde': {
    titulo: 'Desentupidora no Água Verde: prédios, casas e comércio',
    paragrafos: [
      'O Água Verde, próximo ao Centro de Curitiba, mistura prédios residenciais, casas e comércio movimentado. Os chamados frequentes aqui são coluna predial com retorno em mais de um apartamento, caixa de gordura de restaurantes e pia de cozinha lenta por gordura acumulada.',
      'Em prédio no Água Verde, avise se vizinhos perceberam o mesmo retorno e como a equipe acessa a caixa de inspeção: problema em várias unidades aponta para trecho compartilhado e muda o equipamento. Em comércio de alimentação, informe o horário de funcionamento e onde fica a caixa de gordura.',
      'Evite produto químico forte e não force a obstrução com arame ou mangueira. A ADP atende 24 horas no Água Verde, avalia no local e informa o orçamento antes da execução, sem preço fixo publicado.',
    ],
    faq: [
      ['A ADP atende desentupidora no Água Verde 24 horas?', 'Sim, atendimento 24 horas, todos os dias, no Água Verde e nos demais bairros de Curitiba. Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966.'],
      ['A caixa de gordura do restaurante no Água Verde está cheia. O que informo?', 'Informe o endereço, o horário de funcionamento, onde fica a caixa e se há retorno na pia ou no ralo, para a equipe avaliar o acesso.'],
    ],
  },
  batel: {
    titulo: 'Desentupidora no Batel: prédios, restaurantes e comércio',
    paragrafos: [
      'O Batel é um dos bairros mais movimentados de Curitiba, com prédios residenciais, restaurantes, bares e comércio. Os chamados típicos são caixa de gordura de cozinha comercial, coluna predial com retorno e vaso sanitário entupido em apartamento.',
      'Em condomínio no Batel, informe quantas unidades foram afetadas e como a equipe acessa a caixa de inspeção ou de gordura, com liberação da administração quando necessário. Em restaurante, diga o horário de menor movimento e onde fica a caixa, para planejar o atendimento sem atrapalhar a operação.',
      'Não despeje soda cáustica nem produto químico forte na rede. A ADP atende 24 horas no Batel, avalia no local e informa o orçamento antes da execução, sem preço fixo inventado.',
    ],
    faq: [
      ['A ADP atende desentupidora no Batel 24 horas?', 'Sim, atendimento 24 horas, todos os dias, no Batel e em toda Curitiba e Região Metropolitana. WhatsApp (41) 98517-1966.'],
      ['Vários apartamentos no Batel estão com retorno. O que fazer?', 'Avise a administração do condomínio e informe à ADP quantas unidades foram afetadas e se há retorno na área comum.'],
    ],
  },
  centro: {
    titulo: 'Desentupidora no Centro: prédios antigos, comércio e galerias',
    paragrafos: [
      'O Centro de Curitiba concentra prédios residenciais e comerciais, galerias, restaurantes e imóveis mais antigos, onde a tubulação já sofreu décadas de uso. Os chamados frequentes são esgoto retornando em loja ou subsolo, caixa de gordura de cozinha comercial e coluna predial obstruída.',
      'Em imóvel no Centro, informe o tipo de prédio, o andar, se há retorno em outras unidades ou lojas e como a equipe acessa a caixa de inspeção — em galeria ou condomínio comercial, a liberação da administração agiliza o atendimento. Conte também se o problema voltou depois de desentupimentos anteriores, sinal de causa na rede.',
      'Evite produto químico forte e não abra tampas pesadas de inspeção por conta própria. A ADP atende 24 horas no Centro, avalia no local e informa o orçamento antes da execução.',
    ],
    faq: [
      ['A ADP atende desentupidora no Centro 24 horas?', 'Sim, atendimento 24 horas, todos os dias, no Centro e nos demais bairros de Curitiba. Ligue (41) 3345-1194.'],
      ['O esgoto da loja no Centro está voltando. O que informo?', 'Informe o endereço, se outras lojas ou unidades foram afetadas e como a equipe acessa a caixa de inspeção do prédio ou da galeria.'],
    ],
  },
  'santa-felicidade': {
    titulo: 'Desentupidora no Santa Felicidade: restaurantes, casas e condomínios',
    paragrafos: [
      'O Santa Felicidade é conhecido pelos restaurantes e pelo comércio gastronômico de Curitiba, além de muitas casas e condomínios. Os chamados frequentes aqui são caixa de gordura de cozinha comercial cheia, pia lenta em restaurante e esgoto retornando em área comum de condomínio.',
      'Em restaurante no Santa Felicidade, informe o horário de funcionamento, o momento de menor movimento e onde fica a caixa de gordura, para a equipe planejar o acesso sem atrapalhar a operação. Em casa ou condomínio, diga se o retorno aparece em um ponto só ou também no ralo do quintal e na área comum.',
      'Não jogue água fervendo nem produto químico forte na pia para dissolver gordura: ela pode solidificar mais adiante. A ADP atende 24 horas no Santa Felicidade, avalia no local e informa o orçamento antes da execução, sem preço fixo publicado.',
    ],
    faq: [
      ['A ADP atende desentupidora no Santa Felicidade 24 horas?', 'Sim, atendimento 24 horas, todos os dias, no Santa Felicidade e nos demais bairros de Curitiba. Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966.'],
      ['A caixa de gordura do restaurante no Santa Felicidade está cheia. O que informo?', 'Informe o endereço, o horário de funcionamento e onde fica a caixa de gordura, além de se há retorno na pia ou no ralo.'],
    ],
  },
  'cidade-industrial-de-curitiba': {
    titulo: 'Desentupidora no CIC: sede da ADP, indústrias e condomínios',
    paragrafos: [
      'O CIC (Cidade Industrial de Curitiba) é onde fica a sede da ADP Desentupidora, na Rua Luiz Maltaca, 36 — e também reúne indústrias, galpões, condomínios e muitos bairros residenciais. Os chamados frequentes aqui são rede de esgoto retornando em galpão, caixa de gordura de refeitório e coluna predial de condomínio.',
      'Em galpão ou indústria no CIC, informe o endereço completo, o ponto de acesso para a equipe e o equipamento e se há caixa de inspeção acessível, sem abrir tampas pesadas por conta própria. Em condomínio, diga quantas unidades foram afetadas e se há retorno na área comum.',
      'Se a água volta em dois ou mais pontos, como ralo e vaso, conte isso no primeiro contato em vez de pedir só a desobstrução de uma peça. A ADP atende 24 horas no CIC, avalia no local e informa o orçamento antes da execução.',
    ],
    faq: [
      ['A ADP atende desentupidora no CIC 24 horas?', 'Sim, atendimento 24 horas, todos os dias, no CIC e em toda Curitiba e Região Metropolitana. A sede fica na Rua Luiz Maltaca, 36, no CIC. Ligue (41) 3345-1194.'],
      ['O esgoto do galpão no CIC está retornando. O que informo?', 'Informe o endereço, o ponto de acesso da equipe, se há caixa de inspeção acessível e se o retorno acontece em mais de um ponto.'],
    ],
  },
  'tatuquara': {
    titulo: 'Desentupidora no Tatuquara: casas, condomínios e fossa',
    paragrafos: [
      'O Tatuquara, na zona sul de Curitiba, reúne muitos condomínios residenciais, casas e comércio de bairro. Os chamados frequentes aqui são coluna predial com retorno em vários apartamentos, fossa cheia em casa e ralo de quintal voltando em dia de chuva forte.',
      'Em condomínio no Tatuquara, informe quantas unidades foram afetadas e como a equipe acessa a caixa de inspeção. Em casa com fossa, diga onde fica a tampa, se o caminhão auto vácuo chega perto e quando foi a última limpeza, se lembrar — sem abrir a tampa por conta própria.',
      'Se o retorno aparece em dois ou mais pontos, como ralo e vaso, conte isso no primeiro contato em vez de pedir só a desobstrução de uma peça. A ADP atende 24 horas no Tatuquara, avalia no local e informa o orçamento antes da execução, sem preço fixo publicado.',
    ],
    faq: [
      ['A ADP atende desentupidora no Tatuquara 24 horas?', 'Sim, atendimento 24 horas, todos os dias, no Tatuquara e nos demais bairros de Curitiba. Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966.'],
      ['A fossa da casa no Tatuquara está cheia. O que informo?', 'Informe o endereço, onde fica a tampa da fossa, se o caminhão consegue chegar perto e quando foi a última limpeza, se lembrar.'],
    ],
  },
  'uberaba': {
    titulo: 'Desentupidora no Uberaba: casas, condomínios e comércio',
    paragrafos: [
      'O Uberaba, na zona leste de Curitiba, mistura casas, condomínios e comércio ao longo de vias movimentadas. Os chamados frequentes aqui são esgoto retornando em casa, caixa de gordura de comércio cheia e coluna predial de condomínio com retorno nos andares baixos.',
      'Informe se o retorno aparece em um ponto só ou também no ralo do quintal e na área comum: retorno em vários pontos aponta para a rede ou para trecho compartilhado e muda o equipamento, de máquina rotativa a hidrojateamento. Em comércio, diga o horário de funcionamento e onde fica a caixa de gordura.',
      'Evite produto químico forte e não abra tampas pesadas de inspeção por conta própria. A ADP atende 24 horas no Uberaba, avalia no local e informa o orçamento antes da execução, sem preço fixo inventado.',
    ],
    faq: [
      ['A ADP atende desentupidora no Uberaba 24 horas?', 'Sim, atendimento 24 horas, todos os dias, no Uberaba e em toda Curitiba e Região Metropolitana. Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966.'],
      ['O esgoto da casa no Uberaba está retornando. O que informo?', 'Informe o endereço, em quais pontos o retorno aparece e se acontece mesmo sem usar água na casa.'],
    ],
  },
};

const CIDADE_GUIA: Record<string, { titulo: string; paragrafos: string[]; faq: [string, string][] }> = {
  ...LEVA7_CIDADES,
  ...LEVA9_CIDADES,
  ...(LEVA20_CIDADES as unknown as Record<string, { titulo: string; paragrafos: string[]; faq: [string, string][] }>),
  ...(LEVA21_CIDADES as unknown as Record<string, { titulo: string; paragrafos: string[]; faq: [string, string][] }>),
  ...(LEVA23_CIDADES as unknown as Record<string, { titulo: string; paragrafos: string[]; faq: [string, string][] }>),
  ...(LEVA24_CIDADES as unknown as Record<string, { titulo: string; paragrafos: string[]; faq: [string, string][] }>),
  'sao-jose-dos-pinhais': {
    titulo: 'Desentupidora em São José dos Pinhais: casas, condomínios e indústria',
    paragrafos: [
      'São José dos Pinhais, na Região Metropolitana de Curitiba, reúne bairros residenciais, condomínios, comércio e um grande polo industrial e logístico. Os chamados frequentes aqui são esgoto retornando em casa e condomínio, caixa de gordura de comércio e restaurante e ralo de quintal transbordando em dias de chuva forte.',
      'Informe o bairro de São José dos Pinhais, se o retorno aparece em um ponto só ou em vários e, em condomínio ou empresa, como a equipe acessa a caixa de inspeção ou de gordura. Isso orienta o equipamento levado ao local — máquina rotativa, hidrojateamento ou vídeo inspeção.',
      'Evite produto químico forte e não abra tampas pesadas de inspeção por conta própria. A ADP atende 24 horas em São José dos Pinhais, avalia no local e informa o orçamento antes da execução, sem preço fixo inventado.',
    ],
    faq: [
      ['A ADP atende desentupidora em São José dos Pinhais 24 horas?', 'Sim, atendimento 24 horas, todos os dias, em São José dos Pinhais e nas demais cidades da Região Metropolitana. Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966.'],
      ['O esgoto da empresa em São José dos Pinhais está retornando. O que informo?', 'Informe o endereço, o ponto de acesso da equipe e se há caixa de inspeção acessível, além de em quais pontos o retorno aparece.'],
    ],
  },
  'araucaria': {
    titulo: 'Desentupidora em Araucária: casas, condomínios e indústria',
    paragrafos: [
      'Araucária, na Região Metropolitana de Curitiba, reúne bairros residenciais, condomínios, comércio e um grande polo industrial. Os chamados frequentes aqui são esgoto retornando em casa e condomínio, fossa cheia, caixa de gordura de comércio e rede de galpão e indústria pedindo hidrojateamento.',
      'Informe o bairro de Araucária, se o retorno aparece em um ponto só ou em vários e, em empresa ou condomínio, como a equipe acessa a caixa de inspeção ou de gordura. Em casa com fossa, diga onde fica a tampa e se o caminhão auto vácuo consegue chegar perto.',
      'Evite produto químico forte e não abra tampas pesadas de inspeção por conta própria. A ADP atende 24 horas em Araucária, avalia no local e informa o orçamento antes da execução, sem preço fixo inventado.',
    ],
    faq: [
      ['A ADP atende desentupidora em Araucária 24 horas?', 'Sim, atendimento 24 horas, todos os dias, em Araucária e nas demais cidades da Região Metropolitana. Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966.'],
      ['A rede da empresa em Araucária está retornando. O que informo?', 'Informe o endereço, o ponto de acesso da equipe, se há caixa de inspeção acessível e em quais pontos o retorno aparece.'],
    ],
  },
};

const RegionPage: React.FC<{ type: 'bairro' | 'cidade' }> = ({ type }) => {
  const { slug } = useParams<{ slug: string }>();

  const list = type === 'bairro' ? BAIRROS : CIDADES_RMC;
  const originalItem = list.find(item => slugify(item) === slug);
  const name = originalItem || '';

  useEffect(() => {
    if (originalItem) {
      window.scrollTo(0, 0);
    }
  }, [slug, name, originalItem]);

  if (!originalItem) return <Navigate to="/" />;

  const pagePath = `/${type}/${slug}`;
  const prep = type === 'bairro' ? 'no' : 'em';
  const pageTitle = `Desentupidora ${prep} ${name} | ADP Desentupidora 24h`;
  const pageDescription = `Serviços de desentupimento de esgoto, pia, ralo, vaso sanitário, hidrojateamento e limpeza de fossa ${prep} ${name}. Atendimento técnico 24h pela ADP.`;

  const localImage = getADPImage(name);

  const localStructuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${COMPANY_SITE}${pagePath}#localbusiness`,
    "name": `ADP Desentupidora - ${name}`,
    "url": `${COMPANY_SITE}${pagePath}`,
    "telephone": COMPANY_PHONE,
    "image": localImage,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Rua Luiz Maltaca, 36 - CIC",
      "addressLocality": "Curitiba",
      "addressRegion": "PR",
      "addressCountry": "BR"
    },
    "description": `Serviços de desentupimento e saneamento em ${name}. Atendimento residencial, comercial e industrial.`,
    "areaServed": {
      "@type": type === 'bairro' ? "Neighborhood" : "City",
      "name": name
    }
  };

  return (
    <main className="bg-white">
      <EnhancedSEO
        title={pageTitle}
        description={pageDescription}
        path={pagePath}
        type="business"
        image={localImage}
        structuredData={type === 'bairro' && slug === 'capao-raso' ? [
          { '@context': 'https://schema.org', '@type': 'Service', '@id': `${COMPANY_SITE}${pagePath}#service`, name: 'Desentupidora no Capão Raso', url: `${COMPANY_SITE}${pagePath}`, provider: { '@type': 'LocalBusiness', '@id': `${COMPANY_SITE}/#organization`, name: 'ADP Desentupidora', url: COMPANY_SITE, telephone: COMPANY_PHONE, address: localStructuredData.address }, areaServed: { '@type': 'Place', name: 'Capão Raso, Curitiba' } },
          { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: LEVA15_BAIRROS['capao-raso'].faq.map(([q,a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
        ] : type === 'cidade' && slug && LEVA9_CIDADES[slug] ? [localStructuredData, {
          '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: LEVA9_CIDADES[slug].faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        }] : localStructuredData}
      />

      <section className="adp-local-card site-container" aria-label={`Contato ADP em ${name}`}><img src="/images/adp-contato.svg" width={250} height={250} alt="ADP Desentupidora: (41) 3345-1194 e (41) 98517-1966" /><div><h2>Precisa de desentupidora {prep} {name}?</h2><p>Informe o endereço e o tipo de problema para consultar atendimento e orçamento com a equipe ADP.</p><a href={`https://wa.me/${COMPANY_WHATSAPP}?text=${encodeURIComponent(`Olá! Preciso de atendimento em ${name}.`)}`} target="_blank" rel="noopener noreferrer">Consultar atendimento pelo WhatsApp</a></div></section>
      {/* Hero Header */}
      <section className="bg-slate-50 border-b border-slate-200 py-10 lg:py-14">
        <div className="site-container">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <nav className="text-xs text-slate-500 flex items-center gap-2">
                <Link to="/" className="hover:text-red-700">Início</Link>
                <span>/</span>
                <span className="text-slate-800 font-bold">{type === 'bairro' ? 'Bairro' : 'Cidade'}: {name}</span>
              </nav>

              <span className="text-xs font-extrabold text-red-700 uppercase tracking-widest block">
                Atendimento Regional
              </span>

              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 uppercase leading-tight">
                Desentupidora {prep} {name}
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Atendimento técnico especializado em <strong>{name}</strong> para desentupimento de esgoto, pia, ralo, vaso sanitário, limpeza de caixa de gordura, hidrojateamento e limpeza de fossa.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`https://wa.me/${COMPANY_WHATSAPP}?text=${encodeURIComponent(`Olá! Preciso de atendimento para desentupimento em ${name}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs uppercase px-6 py-3.5 rounded-xl shadow transition-all flex items-center gap-2"
                >
                  <i className="fab fa-whatsapp text-base"></i>
                  <span>WhatsApp {name}</span>
                </a>

                <a
                  href={`tel:${COMPANY_PHONE.replace(/\D/g, '')}`}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs uppercase px-6 py-3.5 rounded-xl shadow transition-all flex items-center gap-2"
                >
                  <i className="fa fa-phone-alt text-red-500 text-sm"></i>
                  <span>Ligar {COMPANY_PHONE}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm">
                <img
                  src={localImage}
                  alt={`Atendimento ADP em ${name}`}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {type === 'bairro' && slug && BAIRRO_GUIA[slug] && (
        <section className="site-container py-10" aria-label={BAIRRO_GUIA[slug].titulo}>
          <h2 className="font-display font-extrabold text-2xl text-slate-900 mb-3">{BAIRRO_GUIA[slug].titulo}</h2>
          {BAIRRO_GUIA[slug].paragrafos.map(p => <p key={p.slice(0, 40)} className="text-slate-700 leading-relaxed mb-3">{p}</p>)}
          <figure className="my-6">
            <img src={localImage} alt={`Foto de desentupidora ADP atendendo no ${name}, Curitiba`} width={1200} height={800} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: '1rem' }} />
            <figcaption className="text-sm text-slate-500 mt-2">ADP Desentupidora — Rua Luiz Maltaca, 36, no CIC, Curitiba-PR · Telefone 24h (41) 3345-1194 · WhatsApp (41) 98517-1966. Imagem ilustrativa.</figcaption>
          </figure>
          <p className="text-slate-700 leading-relaxed mb-3">Veja também: <Link className="underline text-red-700" to="/desentupidora-24-horas-em-curitiba">desentupidora 24 horas em Curitiba</Link>, <Link className="underline text-red-700" to="/desentupidora-urgente-em-curitiba">desentupidora urgente</Link> e <Link className="underline text-red-700" to="/desentupidora-perto-de-mim-em-curitiba">desentupidora perto de mim</Link>.</p>
          {slug === 'capao-raso' && <><p>Guias: {LEVA15_HUBS.map(h => <React.Fragment key={h.slug}><Link className="underline text-red-700" to={`/${h.slug}`}>{h.h1}</Link>{' · '}</React.Fragment>)}</p><p>Referências: <a className="underline" href={LEVA15_BAIRROS['capao-raso'].source[1]}>{LEVA15_BAIRROS['capao-raso'].source[0]}</a> · <a className="underline" href={LEVA15_BAIRROS['capao-raso'].terminalSource[1]}>{LEVA15_BAIRROS['capao-raso'].terminalSource[0]}</a>.</p></>}
          {LEVA7_BAIRROS[slug] && <p className="mb-4">Guias: <Link className="underline text-red-700" to={`/${CAIXA}`}>caixa de inspeção</Link> e <Link className="underline text-red-700" to={`/${PLUVIAL}`}>rede pluvial</Link>.</p>}
          <div className="adp-faq">{BAIRRO_GUIA[slug].faq.map(([q, a]) => (
            <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>
          ))}</div>
        </section>
      )}

      {type === 'cidade' && slug && CIDADE_GUIA[slug] && (
        <section className="site-container py-10" aria-label={CIDADE_GUIA[slug].titulo}>
          <h2 className="font-display font-extrabold text-2xl text-slate-900 mb-3">{CIDADE_GUIA[slug].titulo}</h2>
          {CIDADE_GUIA[slug].paragrafos.map(p => <p key={p.slice(0, 40)} className="text-slate-700 leading-relaxed mb-3">{p}</p>)}
          <figure className="my-6">
            <img src={localImage} alt={`Foto de desentupidora ADP atendendo em ${name}`} width={1200} height={800} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: '1rem' }} />
            <figcaption className="text-sm text-slate-500 mt-2">ADP Desentupidora — Rua Luiz Maltaca, 36, no CIC, Curitiba-PR · Telefone 24h (41) 3345-1194 · WhatsApp (41) 98517-1966. Imagem ilustrativa.</figcaption>
          </figure>
          <p className="text-slate-700 leading-relaxed mb-3">Veja também: <Link className="underline text-red-700" to="/desentupidora-24-horas-em-curitiba">desentupidora 24 horas em Curitiba</Link>, <Link className="underline text-red-700" to="/desentupidora-de-coluna-predial-em-curitiba">desentupidora de coluna predial</Link> e <Link className="underline text-red-700" to="/desentupidora-para-condominio-em-curitiba">desentupidora para condomínio</Link>.</p>
          {LEVA9_CIDADES[slug] && <p className="mb-4">Veja também: <Link className="underline text-red-700" to={`/${PIA}`}>guia para pia entupida</Link>.</p>}
          {LEVA7_CIDADES[slug] && <p className="mb-4">Guias: <Link className="underline text-red-700" to={`/${CAIXA}`}>caixa de inspeção</Link> e <Link className="underline text-red-700" to={`/${PLUVIAL}`}>rede pluvial</Link>.</p>}
          <div className="adp-faq">{CIDADE_GUIA[slug].faq.map(([q, a]) => (
            <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>
          ))}</div>
        </section>
      )}

      {type === 'bairro' && slug === 'cidade-industrial-de-curitiba' && (
        <section id="orientacao-cic" className="site-container py-10" aria-labelledby="orientacao-cic-title">
          <h2 id="orientacao-cic-title" className="font-display font-extrabold text-2xl text-slate-900 mb-3">Antes de pedir atendimento no CIC</h2>
          <p className="text-slate-700 leading-relaxed mb-3">Se o retorno de água aparece em dois ou mais pontos, como ralo e vaso, informe isso à equipe em vez de pedir apenas a desobstrução de uma peça. Em galpões e condomínios da Cidade Industrial de Curitiba (CIC), mande o endereço completo, o ponto de acesso para a equipe e diga se há caixa de inspeção acessível, sem abrir tampas pesadas.</p>
          <p><Link className="underline text-red-700" to="/servicos/desentupimento-de-esgoto">Consulte o serviço de desentupimento de esgoto</Link>.</p>
        </section>
      )}

      {/* Conteúdo Informativo Local */}
      <section className="py-12 lg:py-16">
        <div className="site-container">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4 text-slate-700 text-sm leading-relaxed">
              <h2 className="font-display font-extrabold text-2xl text-slate-900 uppercase">
                Serviços prestados pela ADP em {name}
              </h2>

              <p>
                A equipe técnica da <strong>ADP Desentupidora</strong> atende em <strong>{name}</strong> com veículos e equipamentos preparados para atender chamados em residências, condomínios e estabelecimentos comerciais.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <h3 className="font-display font-extrabold text-slate-900 uppercase text-xs">
                    Desentupimento Residencial
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Desobstrução de pias de cozinha, ralos de banheiros, tanques e vasos sanitários em casas e apartamentos em {name}.
                  </p>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <h3 className="font-display font-extrabold text-slate-900 uppercase text-xs">
                    Desentupimento de Esgoto e Caixas
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Limpeza técnica de caixas de gordura, caixas de passagem e redes coletoras de esgoto.
                  </p>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <h3 className="font-display font-extrabold text-slate-900 uppercase text-xs">
                    Hidrojateamento em Alta Pressão
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Raspagem e desobstrução de tubulações extensas em comércios, condomínios e indústrias.
                  </p>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <h3 className="font-display font-extrabold text-slate-900 uppercase text-xs">
                    Limpeza de Fossa Séptica
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Esgotamento técnico com caminhão auto-vácuo e descarte em estação certificada.
                  </p>
                </div>
              </div>

              <h2 className="font-display font-extrabold text-xl text-slate-900 uppercase pt-6">
                Como solicitar atendimento em {name}
              </h2>

              <p>
                Para solicitar atendimento em {name}, entre em contato via telefone ou WhatsApp. Nossa central agendará a visita do técnico para realização do orçamento diretamente no local.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
    </main>
  );
};

export default RegionPage;

