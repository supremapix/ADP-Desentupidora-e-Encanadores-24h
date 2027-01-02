import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ArrowUpRight, Phone } from 'lucide-react';
import EnhancedSEO from '../components/EnhancedSEO';
import ContactForm from '../components/ContactForm';
import { LEVA7_HUBS } from '../data/leva7.js';
import { LEVA9_HUBS } from '../data/leva9.js';
import { LEVA15_HUBS } from '../data/leva15.js';
import { LEVA18_HUBS } from '../data/leva18.js';
import { LEVA20_HUBS } from '../data/leva20.js';
import { LEVA21_HUBS } from '../data/leva21.js';
import { LEVA23_HUBS } from '../data/leva23.js';
import { LEVA24_HUBS } from '../data/leva24.js';
import { COMPANY_PHONE, COMPANY_WHATSAPP, COMPANY_SITE } from '../constants';

type Hub = {
  slug: string; title: string; description: string; h1: string; eyebrow: string;
  intro: string[]; image: string; imageAlt: string;
  sinaisTitulo: string; sinais: [string, string][];
  passosTitulo: string; passos: string[];
  faq: [string, string][];
  source?: [string, string];
};

export const HUBS: Hub[] = [
  ...LEVA7_HUBS,
  ...LEVA9_HUBS,
  ...(LEVA15_HUBS as Hub[]),
  ...(LEVA18_HUBS as Hub[]),
  ...(LEVA20_HUBS as Hub[]),
  ...(LEVA21_HUBS as Hub[]),
  ...(LEVA23_HUBS as Hub[]),
  ...(LEVA24_HUBS as Hub[]),
  {
    slug: 'desentupidora-24-horas-em-curitiba',
    title: 'Desentupidora 24 Horas em Curitiba | ADP Desentupidora',
    description: 'Desentupidora 24 horas em Curitiba e Região Metropolitana: esgoto, pia, ralo, vaso sanitário e caixa de gordura. Ligue (41) 3345-1194 ou WhatsApp (41) 98517-1966.',
    h1: 'Desentupidora 24 horas em Curitiba',
    eyebrow: 'Plantão de desentupidora · todos os dias',
    intro: [
      'Entupimento não escolhe horário: o vaso transborda de madrugada, a pia da cozinha para no domingo e o ralo retorna justamente no feriado. Por isso a ADP Desentupidora mantém atendimento 24 horas em Curitiba e na Região Metropolitana, todos os dias, para residências, condomínios, comércios e indústrias.',
      'A sede fica na Rua Luiz Maltaca, 36, no CIC (Cidade Industrial de Curitiba). Ao ligar para (41) 3345-1194 ou chamar no WhatsApp (41) 98517-1966, informe o bairro, o que está entupido e se a água volta em mais de um ponto — é isso que orienta a equipe e o equipamento que vai ao local.',
    ],
    image: '/images/adp-local-caminhao-adp.webp',
    imageAlt: 'Equipe ADP Desentupidora 24 horas com caminhão de desentupimento e hidrojateamento em Curitiba',
    sinaisTitulo: 'Quando chamar a desentupidora 24 horas sem esperar',
    sinais: [
      ['Esgoto voltando', 'Água retornando no ralo, na caixa de inspeção ou em vários pontos ao mesmo tempo pede avaliação da rede, não só de uma peça.'],
      ['Vaso transbordando', 'Vaso sanitário entupido que ameaça transbordar deve ter o uso interrompido até a desobstrução, para não espalhar água contaminada.'],
      ['Comércio parado', 'Cozinha de restaurante, banheiro de loja ou área comum de condomínio fora de uso afeta clientes e moradores — o plantão existe para esses casos.'],
      ['Mau cheiro e retorno juntos', 'Cheiro forte de esgoto somado a retorno de água costuma indicar obstrução na rede ou caixa de gordura cheia, e não se resolve com produto químico.'],
    ],
    passosTitulo: 'Como funciona o atendimento de madrugada, domingo e feriado',
    passos: [
      'Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966 e informe bairro, ponto entupido e se há retorno em outros pontos.',
      'Se puder, envie uma foto do ponto afetado pelo WhatsApp: ajuda a diferenciar problema de ramal (só a pia, só o vaso) de problema de rede.',
      'A equipe avalia no local e informa o orçamento antes da execução. Não publicamos preço fixo porque o valor depende do ponto, do acesso e do equipamento.',
      'Com o orçamento aprovado, o serviço é feito com o equipamento adequado: máquina rotativa, hidrojateamento, caminhão auto vácuo ou vídeo inspeção.',
    ],
    faq: [
      ['A ADP é desentupidora 24 horas mesmo em feriado?', 'Sim. O atendimento funciona 24 horas, todos os dias, incluindo madrugada, domingo e feriado, em Curitiba e na Região Metropolitana.'],
      ['Desentupidora 24 horas atende quais bairros de Curitiba?', 'Todos os bairros de Curitiba e municípios da Região Metropolitana, como São José dos Pinhais, Araucária, Colombo, Pinhais e Fazenda Rio Grande. Informe seu bairro no primeiro contato.'],
      ['Quanto custa chamar desentupidora de madrugada?', 'Não há preço fixo publicado, nem de dia nem de madrugada: o orçamento é avaliado no local, antes da execução, conforme o ponto entupido, o acesso e o equipamento necessário.'],
    ],
  },
  {
    slug: 'desentupidora-urgente-em-curitiba',
    title: 'Desentupidora Urgente em Curitiba | ADP Desentupidora 24h',
    description: 'Desentupidora urgente em Curitiba: esgoto voltando, vaso transbordando, pia ou ralo entupido. Ligue (41) 3345-1194 ou WhatsApp (41) 98517-1966.',
    h1: 'Desentupidora urgente em Curitiba',
    eyebrow: 'Urgência de desentupidora · o que fazer agora',
    intro: [
      'Se o esgoto está voltando, o vaso ameaçando transbordar ou a água subindo pelo ralo, você precisa de desentupidora urgente em Curitiba — e das primeiras medidas certas enquanto a equipe não chega. A ADP atende 24 horas, todos os dias, pelo (41) 3345-1194 e pelo WhatsApp (41) 98517-1966.',
      'A informação mais importante no primeiro contato é simples: qual é o bairro, o que está entupido e se a água volta em mais de um ponto. Retorno em um único ponto costuma ser problema daquele ramal; retorno em ralo, vaso e pia ao mesmo tempo aponta para a rede de esgoto ou para um trecho compartilhado do condomínio.',
    ],
    image: '/images/adp-local-equipe-sabara.webp',
    imageAlt: 'Técnicos da ADP Desentupidora urgente em Curitiba com vídeo inspeção e máquina rotativa de desentupimento',
    sinaisTitulo: 'Sinais de que a urgência não pode esperar',
    sinais: [
      ['Água subindo pelo ralo', 'Retorno pelo ralo do banheiro ou da área de serviço, mesmo sem usar água, indica rede obstruída ou caixa cheia.'],
      ['Vaso que não desce', 'Descarga que sobe e demora a baixar, com borbulha no ralo ao lado, sugere obstrução além do vaso.'],
      ['Vários pontos ao mesmo tempo', 'Pia, ralo e vaso afetados juntos pedem avaliação da rede coletora ou da coluna predial, não desentupimento peça a peça.'],
      ['Extravasamento na área comum', 'Esgoto saindo por tampa de inspeção dentro do imóvel ou do condomínio deve ser contido e avaliado pela equipe; na rua, avise a concessionária.'],
    ],
    passosTitulo: 'O que fazer enquanto a desentupidora urgente não chega',
    passos: [
      'Pare de usar os pontos afetados e, se houver registro acessível, feche a água do banheiro ou da cozinha atingida.',
      'Não despeje soda cáustica nem produto químico forte: além do risco para quem aplica, pode danificar a tubulação e atrapalhar o trabalho da equipe.',
      'Não abra tampas pesadas de inspeção nem tente forçar a obstrução com arame ou mangueira, o que pode empurrar o bloqueio para um trecho pior.',
      'Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966 informando bairro, ponto entupido e se o retorno acontece em mais de um lugar.',
    ],
    faq: [
      ['Preciso de desentupidora urgente: o que informo primeiro?', 'O bairro, o que está entupido e se a água volta em mais de um ponto. Se for condomínio, informe também se outros apartamentos perceberam o mesmo problema.'],
      ['Posso usar produto químico antes da equipe chegar?', 'Não recomendamos: produto químico forte oferece risco de queimadura, pode danificar a tubulação e raramente resolve obstrução de rede ou de caixa de gordura.'],
      ['A desentupidora urgente cobra preço fixo?', 'Não publicamos preço fixo: a equipe avalia no local e informa o orçamento antes da execução, conforme o ponto, o acesso e o equipamento necessário.'],
    ],
  },
  {
    slug: 'desentupidora-perto-de-mim-em-curitiba',
    title: 'Desentupidora Perto de Mim em Curitiba | ADP Desentupidora',
    description: 'Procurando desentupidora perto de mim em Curitiba? A ADP, no CIC, atende todos os bairros e a Região Metropolitana 24h. Ligue (41) 3345-1194.',
    h1: 'Desentupidora perto de mim em Curitiba',
    eyebrow: 'Desentupidora no seu bairro · Curitiba e RMC',
    intro: [
      'Quem pesquisa "desentupidora perto de mim" quer, na prática, uma empresa com endereço conhecido, telefone que atende e cobertura no próprio bairro. A ADP Desentupidora tem sede na Rua Luiz Maltaca, 36, no CIC, e atende todos os bairros de Curitiba e os municípios da Região Metropolitana, 24 horas, todos os dias.',
      'Nesta página você encontra os atalhos por bairro e por cidade atendidos. Se o seu bairro não aparecer nos destaques, ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966 informando a localização: a central confirma o atendimento e orienta o próximo passo.',
    ],
    image: '/images/adp-local-atendimento-regional.webp',
    imageAlt: 'Equipe ADP Desentupidora perto de você em bairro de Curitiba desentupindo rede com máquina rotativa',
    sinaisTitulo: 'Desentupidora perto de você, por região de Curitiba',
    sinais: [
      ['Zona sul e sudeste', 'Desentupidora no Pinheirinho, no Boqueirão, no Sítio Cercado, no Xaxim, no Alto Boqueirão e no Tatuquara, entre outros bairros da região.'],
      ['Zona oeste e CIC', 'Desentupidora no CIC, no Campo Comprido, no Santa Felicidade, no Portão, no Água Verde e no Fazendinha, a partir da sede na Rua Luiz Maltaca, 36.'],
      ['Centro e zona norte', 'Desentupidora no Centro, no Batel, no Cabral, no Bacacheri, no Santa Cândida, no Cajuru e nos demais bairros da capital.'],
      ['Região Metropolitana', 'Desentupidora em São José dos Pinhais, em Araucária, em Colombo, em Pinhais, em Campo Largo e em Fazenda Rio Grande, entre outras cidades da RMC.'],
    ],
    passosTitulo: 'Como encontrar a desentupidora mais perto do seu endereço',
    passos: [
      'Escolha abaixo a página do seu bairro ou da sua cidade para ver os serviços e o contato direto da ADP naquela região.',
      'Informe o endereço completo e o que está entupido: pia, ralo, vaso sanitário, rede de esgoto ou caixa de gordura.',
      'Diga se a água volta em mais de um ponto e, em condomínio, se o acesso à caixa de inspeção depende de liberação da administração.',
      'A equipe avalia no local e informa o orçamento antes da execução — sem preço fixo inventado.',
    ],
    faq: [
      ['Onde fica a sede da ADP Desentupidora?', 'Na Rua Luiz Maltaca, 36, no CIC (Cidade Industrial de Curitiba), Curitiba-PR. Telefone 24h (41) 3345-1194 e WhatsApp (41) 98517-1966.'],
      ['A desentupidora perto de mim atende meu bairro?', 'A ADP atende todos os bairros de Curitiba e municípios da Região Metropolitana. Veja as páginas por bairro abaixo ou informe sua localização pelo telefone ou WhatsApp.'],
      ['Vocês atendem fora de Curitiba?', 'Sim, na Região Metropolitana de Curitiba, incluindo São José dos Pinhais, Araucária, Colombo, Pinhais, Campo Largo e Fazenda Rio Grande, entre outras cidades.'],
    ],
  },
  {
    slug: 'desentupidora-de-esgoto-em-curitiba',
    title: 'Desentupidora de Esgoto em Curitiba | ADP Desentupidora 24h',
    description: 'Desentupidora de esgoto em Curitiba e RMC: retorno no ralo, caixa de inspeção e rede coletora, 24 horas. Ligue (41) 3345-1194 ou WhatsApp (41) 98517-1966.',
    h1: 'Desentupidora de esgoto em Curitiba',
    eyebrow: 'Outras pessoas pesquisaram · esgoto voltando',
    intro: [
      'Esgoto voltando pelo ralo, borbulhando no vaso ou extravasando pela caixa de inspeção é o chamado mais urgente de desentupidora em Curitiba. A ADP Desentupidora atende 24 horas, todos os dias, em Curitiba e na Região Metropolitana, a partir da sede na Rua Luiz Maltaca, 36, no CIC.',
      'O primeiro diagnóstico é simples e você pode ajudar: o retorno acontece em um único ponto ou em vários ao mesmo tempo? Um ponto só costuma indicar o ramal daquele ambiente; ralo, vaso e pia afetados juntos apontam para a rede interna, a coluna predial ou o trecho compartilhado do condomínio — e isso muda o equipamento, de máquina rotativa a hidrojateamento e vídeo inspeção.',
    ],
    image: '/images/adp-local-rede-cic.webp',
    imageAlt: 'Equipe ADP Desentupidora de esgoto em Curitiba com hidrojateamento em caixa de inspeção da rede',
    sinaisTitulo: 'Sinais de esgoto entupido que pedem desentupidora',
    sinais: [
      ['Retorno mesmo sem usar água', 'Água subindo pelo ralo ou pela caixa de inspeção sem ninguém usar a casa indica obstrução na rede ou caixa cheia.'],
      ['Borbulha no vaso e no ralo', 'Ao dar descarga, o ralo do banheiro borbulha: sinal clássico de obstrução além do vaso, no ramal ou na coluna.'],
      ['Mau cheiro persistente', 'Cheiro forte de esgoto que não sai com limpeza comum costuma acompanhar retorno e acúmulo na rede.'],
      ['Vários imóveis afetados', 'Em condomínio, retorno em mais de uma unidade ou na área comum pede avaliação do trecho compartilhado com a administração.'],
    ],
    passosTitulo: 'O que fazer quando o esgoto está voltando',
    passos: [
      'Pare de usar os pontos afetados e não despeje produto químico forte na rede: pode danificar a tubulação e oferece risco a quem aplica.',
      'Não abra tampas pesadas de inspeção nem force a obstrução com arame ou mangueira, o que pode empurrar o bloqueio para um trecho pior.',
      'Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966 informando o bairro, onde o esgoto volta e se acontece em mais de um ponto.',
      'A equipe avalia no local e informa o orçamento antes da execução, sem preço fixo inventado: o valor depende do trecho, do acesso e do equipamento.',
    ],
    faq: [
      ['Esgoto voltando na rua é com a desentupidora ou com a concessionária?', 'Extravasamento na via pública, fora do imóvel, deve ser comunicado à concessionária de saneamento. Dentro do imóvel ou do condomínio, a avaliação é da desentupidora.'],
      ['Desentupidora de esgoto atende condomínio em Curitiba?', 'Sim. Informe se outras unidades foram afetadas e como a equipe acessa a caixa de inspeção, para avaliar o trecho compartilhado.'],
      ['Quanto custa desentupir esgoto em Curitiba?', 'Não publicamos preço fixo: depende do trecho obstruído, do acesso e do equipamento (máquina rotativa, hidrojateamento ou vídeo inspeção). O orçamento é informado no local, antes da execução.'],
    ],
  },
  {
    slug: 'desentupidora-de-vaso-sanitario-em-curitiba',
    title: 'Desentupidora de Vaso Sanitário em Curitiba | ADP 24h',
    description: 'Desentupidora de vaso sanitário em Curitiba: vaso entupido ou transbordando, desobstrução sem quebrar a louça, 24h. Ligue (41) 3345-1194.',
    h1: 'Desentupidora de vaso sanitário em Curitiba',
    eyebrow: 'Outras pessoas pesquisaram · vaso entupido',
    intro: [
      'Vaso sanitário entupido, com a água subindo a cada descarga, é emergência doméstica clássica em Curitiba — e a ADP Desentupidora atende 24 horas, todos os dias, em todos os bairros da capital e na Região Metropolitana, com desobstrução sem quebrar a louça.',
      'Nem todo vaso entupido é só o vaso: se o ralo do banheiro borbulha junto ou a pia também demora a descer, a obstrução pode estar no ramal ou na coluna predial. Conte isso no primeiro contato pelo (41) 3345-1194 ou pelo WhatsApp (41) 98517-1966, junto com o bairro, para a equipe levar o equipamento certo.',
    ],
    image: '/images/adp-local-vaso.webp',
    imageAlt: 'Técnico ADP Desentupidora de vaso sanitário em Curitiba desobstruindo vaso com máquina rotativa',
    sinaisTitulo: 'Quando o vaso sanitário pede desentupidora',
    sinais: [
      ['Água subindo na descarga', 'O nível sobe e demora a baixar, ou ameaça transbordar: interrompa o uso até a desobstrução.'],
      ['Borbulha no ralo ao lado', 'Descarga que faz o ralo borbulhar indica obstrução além do vaso, no ramal ou na coluna.'],
      ['Objeto caído no vaso', 'Brinquedo, escova ou outro objeto pode travar na saída do vaso; não force com arame, que pode riscar e trincar a louça.'],
      ['Entupimento que sempre volta', 'Vaso que entope toda semana pede investigação da causa, e não só desobstrução repetida.'],
    ],
    passosTitulo: 'O que fazer com o vaso entupido antes da equipe chegar',
    passos: [
      'Não dê novas descargas e, se houver registro do banheiro, feche a água para evitar transbordamento.',
      'Não despeje soda cáustica nem produto químico forte no vaso: risco de queimadura e de dano à tubulação.',
      'Se caiu algum objeto, informe o que foi: isso orienta a técnica de retirada sem quebrar a louça.',
      'Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966 com o bairro e se outros pontos do banheiro também estão afetados.',
    ],
    faq: [
      ['Desentupir vaso sanitário precisa quebrar a louça?', 'Na desobstrução comum, não: a equipe trabalha com equipamento próprio para desobstruir sem quebrar o vaso.'],
      ['A ADP atende vaso entupido de madrugada em Curitiba?', 'Sim, atendimento 24 horas, todos os dias, em Curitiba e na Região Metropolitana.'],
      ['Quanto custa desentupir um vaso sanitário?', 'Não há preço fixo publicado: o orçamento é avaliado no local, antes da execução, conforme a causa e o acesso.'],
    ],
  },
  {
    slug: 'desentupidora-de-ralo-em-curitiba',
    title: 'Desentupidora de Ralo em Curitiba | ADP Desentupidora 24h',
    description: 'Desentupidora de ralo em Curitiba: ralo de banheiro, área de serviço e quintal entupido ou retornando, 24 horas. Ligue (41) 3345-1194.',
    h1: 'Desentupidora de ralo em Curitiba',
    eyebrow: 'Outras pessoas pesquisaram · ralo entupido',
    intro: [
      'Ralo entupido no banheiro, na área de serviço ou no quintal transforma banho e lavanderia em alagamento. A ADP Desentupidora atende ralos em Curitiba e na Região Metropolitana 24 horas, todos os dias, a partir da sede na Rua Luiz Maltaca, 36, no CIC.',
      'A pergunta que separa os casos é: só esse ralo está lento, ou a água também volta em outros pontos? Ralo único lento costuma ser cabelo, sabão e sujeira no próprio ramal; retorno em ralo, vaso e pia ao mesmo tempo aponta para a rede de esgoto. Informe o bairro e esse detalhe pelo (41) 3345-1194 ou pelo WhatsApp (41) 98517-1966.',
    ],
    image: '/images/adp-local-ralo-sabara.webp',
    imageAlt: 'Máquina rotativa da ADP Desentupidora de ralo em Curitiba desentupindo ralo de quintal',
    sinaisTitulo: 'Sinais de ralo entupido ou retornando',
    sinais: [
      ['Água empoçada no box', 'Banho com água subindo no box indica ralo do banheiro obstruído por cabelo e resíduos de sabão.'],
      ['Máquina de lavar transbordando', 'Água da lavanderia voltando pelo ralo da área de serviço durante a centrifugação.'],
      ['Ralo do quintal retornando', 'Retorno no quintal mesmo sem usar a casa, principalmente em chuva forte, pede avaliação da rede e da caixa de passagem.'],
      ['Mau cheiro no ralo', 'Cheiro de esgoto vindo do ralo, somado a escoamento lento, acompanha acúmulo na tubulação.'],
    ],
    passosTitulo: 'Como chamar desentupidora de ralo em Curitiba',
    passos: [
      'Evite produto químico forte no ralo: pode danificar a tubulação e oferece risco a quem aplica.',
      'Não force arame ou mangueira ralo adentro, o que pode empurrar a obstrução para um trecho pior.',
      'Informe o bairro, qual ralo está afetado (banheiro, área de serviço ou quintal) e se há retorno em outros pontos.',
      'A equipe avalia no local e informa o orçamento antes da execução, sem preço fixo inventado.',
    ],
    faq: [
      ['Ralo do banheiro entupido toda semana: o que pode ser?', 'Acúmulo recorrente de cabelo e sabão no ramal ou trecho de tubulação com pouca queda. A equipe avalia a causa no local, em vez de só desobstruir.'],
      ['A ADP desentope ralo de quintal em Curitiba?', 'Sim, ralos de quintal, área de serviço e banheiro, em Curitiba e na Região Metropolitana, 24 horas.'],
      ['Quanto custa desentupir um ralo?', 'Não publicamos preço fixo: depende do ralo, do acesso e do equipamento. O orçamento é informado no local, antes da execução.'],
    ],
  },
  {
    slug: 'desentupidora-de-caixa-de-gordura-em-curitiba',
    title: 'Desentupidora de Caixa de Gordura em Curitiba | ADP 24h',
    description: 'Desentupidora de caixa de gordura em Curitiba: caixa cheia, mau cheiro e retorno na pia, em casa, restaurante e condomínio, 24h. Ligue (41) 3345-1194.',
    h1: 'Desentupidora de caixa de gordura em Curitiba',
    eyebrow: 'Outras pessoas pesquisaram · caixa de gordura cheia',
    intro: [
      'Caixa de gordura cheia é uma das causas mais comuns de pia lenta, mau cheiro na cozinha e retorno de água suja em Curitiba — em casa, em restaurante e em condomínio. A ADP Desentupidora atende 24 horas, todos os dias, em Curitiba e na Região Metropolitana, a partir da sede na Rua Luiz Maltaca, 36, no CIC.',
      'A caixa de gordura retém a gordura da pia antes que ela chegue à rede de esgoto. Quando enche, a gordura passa adiante, solidifica na tubulação e o entupimento aparece na pia, no ralo da área de serviço ou na caixa de inspeção. Por isso, desentupir só a pia sem olhar a caixa costuma fazer o problema voltar em poucas semanas.',
    ],
    image: '/images/adp-local-equipe-sabara.webp',
    imageAlt: 'Equipe ADP Desentupidora de caixa de gordura em Curitiba inspecionando caixa no quintal com vídeo inspeção e máquina rotativa',
    sinaisTitulo: 'Sinais de caixa de gordura cheia ou entupida',
    sinais: [
      ['Pia da cozinha lenta', 'Água da pia demorando a descer, mesmo com o sifão limpo, indica gordura acumulada na caixa ou no ramal.'],
      ['Mau cheiro na cozinha', 'Cheiro forte vindo do ralo ou da tampa da caixa, principalmente em dias quentes, acompanha caixa cheia.'],
      ['Retorno no ralo da área de serviço', 'Água suja voltando pelo ralo quando a pia ou a máquina de lavar é usada aponta para obstrução depois da caixa.'],
      ['Gordura visível na tampa', 'Ao abrir a tampa de inspeção, camada grossa de gordura ou transbordamento pede limpeza e avaliação do ramal.'],
    ],
    passosTitulo: 'O que fazer com a caixa de gordura cheia',
    passos: [
      'Não jogue água fervendo nem produto químico forte na pia para tentar dissolver a gordura: ela pode solidificar mais adiante e piorar a obstrução.',
      'Evite abrir tampas pesadas ou lacradas da caixa por conta própria, principalmente em condomínio, onde o acesso deve ser liberado pela administração.',
      'Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966 informando o bairro, se é casa, restaurante ou condomínio e se há retorno em outros pontos.',
      'A equipe avalia a caixa e o ramal no local e informa o orçamento antes da execução, sem preço fixo inventado: o valor depende do tamanho da caixa, do acesso e do equipamento.',
    ],
    faq: [
      ['Desentupidora de caixa de gordura atende restaurante em Curitiba?', 'Sim. Informe o horário de funcionamento e onde fica a caixa de gordura, para a equipe avaliar o acesso e o melhor momento do atendimento.'],
      ['Limpar a caixa de gordura resolve a pia entupida?', 'Quando a causa é a caixa cheia, sim. Se a gordura já obstruiu o ramal, a equipe avalia a tubulação no local e orienta o serviço completo.'],
      ['Quanto custa limpar caixa de gordura em Curitiba?', 'Não publicamos preço fixo: depende do tamanho da caixa, do acesso e de haver ou não obstrução no ramal. O orçamento é informado no local, antes da execução.'],
    ],
  },
  {
    slug: 'quanto-custa-desentupidora-em-curitiba',
    title: 'Quanto Custa Desentupidora em Curitiba? Orçamento ADP 24h',
    description: 'Quanto custa desentupidora em Curitiba: o que forma o orçamento, sem preço fixo inventado, avaliação no local antes da execução. Ligue (41) 3345-1194.',
    h1: 'Quanto custa desentupidora em Curitiba?',
    eyebrow: 'Outras pessoas pesquisaram · preço e orçamento',
    intro: [
      'Quem pesquisa preço de desentupidora em Curitiba quer uma resposta direta — e a resposta honesta é: não existe preço fixo sério sem ver o problema. A ADP Desentupidora não publica valor tabelado inventado; a equipe avalia no local e informa o orçamento antes da execução, para você aprovar sabendo o que será feito.',
      'O que muda o orçamento é o ponto entupido (pia, vaso, ralo, esgoto ou caixa de gordura), o acesso à tubulação, se o retorno acontece em um ponto só ou em vários, e o equipamento necessário — máquina rotativa, hidrojateamento ou vídeo inspeção. Informar esses detalhes no primeiro contato, pelo (41) 3345-1194 ou pelo WhatsApp (41) 98517-1966, ajuda a central a orientar o atendimento.',
    ],
    image: '/images/adp-local-atendimento-regional.webp',
    imageAlt: 'Equipe ADP Desentupidora em Curitiba avaliando obstrução em caixa de inspeção na calçada para orçamento no local',
    sinaisTitulo: 'O que forma o orçamento de desentupidora',
    sinais: [
      ['Ponto entupido', 'Pia, vaso sanitário, ralo, rede de esgoto e caixa de gordura têm técnicas e equipamentos diferentes.'],
      ['Um ponto ou vários', 'Retorno em ralo, vaso e pia ao mesmo tempo indica rede ou coluna predial, serviço maior que um ramal único.'],
      ['Acesso à tubulação', 'Caixa de inspeção acessível, altura do prédio e necessidade de liberar área comum de condomínio influenciam o trabalho.'],
      ['Equipamento necessário', 'Máquina rotativa, hidrojateamento de alta pressão e vídeo inspeção são indicados conforme a obstrução encontrada.'],
    ],
    passosTitulo: 'Como pedir orçamento de desentupidora em Curitiba',
    passos: [
      'Informe o bairro ou a cidade e o que está entupido: pia, vaso, ralo, esgoto ou caixa de gordura.',
      'Conte se a água volta em mais de um ponto e se vizinhos ou outras unidades do condomínio perceberam o mesmo problema.',
      'Descreva o acesso: onde fica a caixa de inspeção ou de gordura, se souber, e se é casa, apartamento, comércio ou condomínio.',
      'A equipe avalia no local e informa o orçamento antes da execução. Desconfie de preço fechado por telefone sem diagnóstico: o valor certo depende do que for encontrado.',
    ],
    faq: [
      ['A ADP passa preço de desentupidora por telefone?', 'A central orienta pelo telefone (41) 3345-1194 e pelo WhatsApp (41) 98517-1966, mas o orçamento é confirmado na avaliação no local, antes da execução, sem preço fixo inventado.'],
      ['Desentupidora de madrugada custa o mesmo?', 'O atendimento é 24 horas, todos os dias. O orçamento segue os mesmos critérios: ponto entupido, acesso e equipamento, informado no local antes de executar.'],
      ['O orçamento é informado antes do serviço?', 'Sim. A equipe avalia a situação no local e informa o orçamento antes da execução, para aprovação do cliente.'],
    ],
  },
  {
    slug: 'desentupidora-de-coluna-predial-em-curitiba',
    title: 'Desentupidora de Coluna Predial em Curitiba | ADP 24h',
    description: 'Desentupidora de coluna predial em Curitiba: retorno em vários apartamentos, ralo e vaso voltando juntos, prédio e condomínio 24h. Ligue (41) 3345-1194.',
    h1: 'Desentupidora de coluna predial em Curitiba',
    eyebrow: 'Outras pessoas pesquisaram · coluna predial entupida',
    intro: [
      'Quando o ralo do banheiro volta ao mesmo tempo em vários apartamentos, ou o vaso do térreo transborda quando os andares de cima usam água, o problema costuma estar na coluna predial — a tubulação vertical compartilhada do prédio. A ADP Desentupidora atende 24 horas, todos os dias, em Curitiba e na Região Metropolitana, a partir da sede na Rua Luiz Maltaca, 36, no CIC.',
      'Coluna predial não se resolve desentupindo um apartamento só: é preciso identificar em que trecho está a obstrução, com acesso pela caixa de inspeção, pela área comum ou por unidade liberada pela administração. Informe quantas unidades foram afetadas e em quais andares o retorno aparece — isso orienta o equipamento, máquina rotativa, hidrojateamento ou vídeo inspeção.',
    ],
    image: '/images/adp-local-equipe-sabara.webp',
    imageAlt: 'Equipe ADP Desentupidora de coluna predial em Curitiba inspecionando caixa de inspeção de prédio com vídeo inspeção e máquina rotativa',
    sinaisTitulo: 'Sinais de coluna predial entupida',
    sinais: [
      ['Retorno em vários apartamentos', 'Ralo ou vaso voltando em mais de uma unidade, principalmente nos andares baixos, indica trecho compartilhado.'],
      ['Borbulha no vaso e no ralo', 'Ar e água subindo pelo vaso ou pelo ralo quando outro ponto é usado acompanha obstrução na coluna.'],
      ['Mau cheiro na área comum', 'Cheiro de esgoto em garagem, hall ou caixa de inspeção pode indicar retorno ou vazamento no trecho predial.'],
      ['Problema que sempre volta', 'Desentupimento que resolve por poucos dias e retorna pede avaliação da coluna, não só do ramal do apartamento.'],
    ],
    passosTitulo: 'O que fazer com a coluna predial entupida',
    passos: [
      'Avise a administração ou o síndico e registre quais unidades e andares perceberam retorno, para a equipe entender o trecho afetado.',
      'Evite usar os pontos que retornam e não despeje produto químico forte na rede do prédio: ele pode danificar a tubulação e não resolve a coluna.',
      'Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966 informando o bairro, o número de unidades afetadas e como a equipe acessa a caixa de inspeção.',
      'A equipe avalia a coluna no local e informa o orçamento antes da execução, sem preço fixo inventado: depende do trecho, do acesso e do equipamento.',
    ],
    faq: [
      ['Desentupidora de coluna predial atende condomínio em Curitiba?', 'Sim. Informe quantas unidades foram afetadas e como a equipe acessa a caixa de inspeção, com liberação da administração quando necessário.'],
      ['Retorno só no térreo é coluna predial?', 'Pode ser: os andares baixos costumam sentir primeiro a obstrução da coluna. A avaliação no local confirma se é ramal da unidade ou trecho compartilhado.'],
      ['Quanto custa desentupir coluna predial em Curitiba?', 'Não publicamos preço fixo: depende do trecho obstruído, do acesso e do equipamento. O orçamento é informado no local, antes da execução.'],
    ],
  },
  {
    slug: 'desentupidora-para-condominio-em-curitiba',
    title: 'Desentupidora para Condomínio em Curitiba | ADP 24h',
    description: 'Desentupidora para condomínio em Curitiba: coluna predial, caixa de gordura compartilhada e esgoto da área comum, 24h. Ligue (41) 3345-1194.',
    h1: 'Desentupidora para condomínio em Curitiba',
    eyebrow: 'Outras pessoas pesquisaram · condomínio e área comum',
    intro: [
      'Em condomínio, entupimento raramente é problema de uma unidade só: coluna predial, caixa de gordura compartilhada, rede da área comum e caixa de inspeção atendem todo o prédio. A ADP Desentupidora atende condomínios residenciais e comerciais em Curitiba e na Região Metropolitana, 24 horas, todos os dias, a partir da sede na Rua Luiz Maltaca, 36, no CIC.',
      'Para o atendimento render, síndico ou administração informam no primeiro contato onde o retorno aparece, quantas unidades foram afetadas e como a equipe acessa caixa de inspeção e caixa de gordura. Com isso, a central orienta o equipamento — máquina rotativa, hidrojateamento ou vídeo inspeção — e a equipe avalia no local antes de informar o orçamento.',
    ],
    image: '/images/adp-local-atendimento-regional.webp',
    imageAlt: 'Equipe ADP Desentupidora para condomínio em Curitiba avaliando caixa de inspeção da área comum com equipamento de desentupimento',
    sinaisTitulo: 'Chamados frequentes de desentupidora em condomínio',
    sinais: [
      ['Coluna predial com retorno', 'Vários apartamentos com ralo ou vaso voltando, principalmente nos andares baixos.'],
      ['Caixa de gordura compartilhada cheia', 'Pia lenta e mau cheiro em várias unidades ou na área comum indicam caixa de gordura do condomínio.'],
      ['Esgoto retornando na garagem', 'Água suja em ralo de garagem ou área comum pede avaliação da rede e da caixa de inspeção.'],
      ['Ralo da área comum transbordando', 'Retorno em salão, academia ou área de serviço compartilhada pode indicar obstrução depois do ramal.'],
    ],
    passosTitulo: 'Como chamar desentupidora para o condomínio',
    passos: [
      'Registre quais unidades foram afetadas e se há retorno na área comum, para diferenciar ramal de unidade e rede compartilhada.',
      'Libere o acesso à caixa de inspeção e à caixa de gordura e, se possível, acompanhe a equipe na área comum durante a avaliação.',
      'Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966 informando o bairro, o tipo de condomínio e o ponto do retorno.',
      'A equipe avalia no local e informa o orçamento antes da execução, sem preço fixo inventado, para aprovação da administração.',
    ],
    faq: [
      ['A ADP atende desentupidora para condomínio 24 horas?', 'Sim, atendimento 24 horas, todos os dias, em Curitiba e na Região Metropolitana. Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966.'],
      ['Quem chama a desentupidora: morador ou síndico?', 'Quando o retorno atinge várias unidades ou a área comum, o ideal é a administração chamar, liberando o acesso às caixas. Se é só na sua unidade, informe isso no contato.'],
      ['Quanto custa desentupidora para condomínio em Curitiba?', 'Não publicamos preço fixo: depende do ponto entupido, do acesso e do equipamento. O orçamento é informado no local, antes da execução.'],
    ],
  },
  {
    slug: 'desentupidora-limpa-fossa-em-curitiba',
    title: 'Desentupidora Limpa Fossa em Curitiba | ADP 24h',
    description: 'Desentupidora limpa fossa em Curitiba: fossa cheia, mau cheiro e retorno de esgoto, caminhão auto vácuo 24h. Ligue (41) 3345-1194.',
    h1: 'Desentupidora limpa fossa em Curitiba',
    eyebrow: 'Outras pessoas pesquisaram · limpa fossa e fossa séptica',
    intro: [
      'Fossa cheia costuma avisar antes de transbordar: mau cheiro perto da tampa, vaso e ralo descendo devagar, área úmida no quintal e retorno de esgoto em dias de chuva forte. A ADP Desentupidora atende limpeza de fossa em Curitiba e na Região Metropolitana, 24 horas, todos os dias, com caminhão auto vácuo, a partir da sede na Rua Luiz Maltaca, 36, no CIC.',
      'Para o atendimento render, informe o bairro, onde fica a tampa da fossa, se o caminhão consegue chegar perto e quando foi a última limpeza, se lembrar. Não abra a tampa por conta própria nem despeje produto químico na fossa: a equipe avalia no local, informa o orçamento antes da execução e faz o esgotamento técnico com destinação adequada do efluente.',
    ],
    image: '/images/adp-local-caminhao-cic.webp',
    imageAlt: 'Caminhão auto vácuo da ADP Desentupidora limpa fossa em Curitiba para esgotamento de fossa séptica',
    sinaisTitulo: 'Sinais de fossa cheia pedindo limpa fossa',
    sinais: [
      ['Mau cheiro perto da tampa', 'Cheiro forte de esgoto no quintal ou perto da tampa da fossa indica nível alto ou vedação comprometida.'],
      ['Vaso e ralo lentos juntos', 'Quando vários pontos descem devagar ao mesmo tempo, a fossa pode estar no limite.'],
      ['Retorno em dia de chuva', 'Esgoto voltando pelo ralo do quintal em chuva forte acompanha fossa cheia ou rede saturada.'],
      ['Área úmida no quintal', 'Solo encharcado ou grama muito verde sobre a fossa pode indicar transbordamento subterrâneo.'],
    ],
    passosTitulo: 'Como chamar desentupidora limpa fossa',
    passos: [
      'Observe os sinais sem abrir a tampa: mau cheiro, pontos lentos e retorno contam mais que abrir a fossa.',
      'Confira se o caminhão auto vácuo consegue estacionar perto da tampa e libere o acesso pelo quintal ou pela garagem.',
      'Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966 informando o bairro, o tipo de imóvel e quando foi a última limpeza, se lembrar.',
      'A equipe avalia no local e informa o orçamento antes da execução, sem preço fixo inventado: depende do volume, do acesso e da distância do caminhão.',
    ],
    faq: [
      ['A ADP atende limpa fossa em Curitiba 24 horas?', 'Sim, atendimento 24 horas, todos os dias, em Curitiba e na Região Metropolitana. Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966.'],
      ['De quanto em quanto tempo limpar a fossa?', 'Depende do tamanho da fossa, do número de pessoas e do uso. Mau cheiro, pontos lentos e retorno são os sinais para chamar a avaliação, sem esperar transbordar.'],
      ['Quanto custa limpa fossa em Curitiba?', 'Não publicamos preço fixo: depende do volume, do acesso do caminhão e do tipo de imóvel. O orçamento é informado no local, antes da execução.'],
    ],
  },
  {
    slug: 'desentupidora-com-hidrojateamento-em-curitiba',
    title: 'Desentupidora com Hidrojateamento em Curitiba | ADP 24h',
    description: 'Desentupidora com hidrojateamento em Curitiba: obstrução pesada em rede de esgoto, galeria e coluna predial, 24h. Ligue (41) 3345-1194.',
    h1: 'Desentupidora com hidrojateamento em Curitiba',
    eyebrow: 'Outras pessoas pesquisaram · hidrojateamento de alta pressão',
    intro: [
      'Quando a máquina rotativa não vence a obstrução — gordura solidificada, raízes, areia e entulho na rede, galeria pluvial assoreada ou coluna predial com retorno recorrente — o hidrojateamento com jato de água de alta pressão limpa a tubulação por dentro. A ADP Desentupidora atende com hidrojateamento em Curitiba e na Região Metropolitana, 24 horas, todos os dias, a partir da sede na Rua Luiz Maltaca, 36, no CIC.',
      'Hidrojateamento não é o primeiro passo para todo entupimento: pia ou vaso isolado costuma se resolver com máquina rotativa. Ele entra quando o retorno atinge vários pontos, quando o problema sempre volta ou quando a rede é longa e pesada, como em condomínio, indústria, galpão e comércio. Informe o bairro, os pontos afetados e como a equipe acessa a caixa de inspeção.',
    ],
    image: '/images/adp-local-rede-cic.webp',
    imageAlt: 'Equipe ADP Desentupidora com hidrojateamento em Curitiba limpando rede de esgoto pela caixa de inspeção',
    sinaisTitulo: 'Quando o hidrojateamento é o caminho',
    sinais: [
      ['Entupimento que sempre volta', 'Desentupimento que resolve por poucos dias indica resíduo aderido na rede, que o jato remove.'],
      ['Retorno em vários pontos', 'Ralo, vaso e pia voltando juntos apontam para rede ou coluna, não para um ramal só.'],
      ['Galeria ou rede assoreada', 'Areia, terra e entulho em galeria pluvial ou rede de galpão pedem jato de alta pressão.'],
      ['Gordura solidificada na rede', 'Rede de restaurante ou condomínio tomada por gordura responde melhor ao hidrojateamento.'],
    ],
    passosTitulo: 'Como chamar desentupidora com hidrojateamento',
    passos: [
      'Registre quais pontos retornam e se o problema já foi desentupido antes e voltou, para a equipe avaliar a rede.',
      'Libere o acesso à caixa de inspeção e não abra tampas pesadas por conta própria.',
      'Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966 informando o bairro, o tipo de imóvel e o ponto do retorno.',
      'A equipe avalia no local se o caso pede máquina rotativa, hidrojateamento ou vídeo inspeção e informa o orçamento antes da execução, sem preço fixo inventado.',
    ],
    faq: [
      ['Hidrojateamento danifica a tubulação?', 'Aplicado com a pressão e o bico adequados ao tipo de rede, o hidrojateamento limpa sem quebrar a tubulação. A avaliação no local define o equipamento certo para cada caso.'],
      ['Todo entupimento precisa de hidrojateamento?', 'Não. Pia, vaso ou ralo isolado costuma se resolver com máquina rotativa. O hidrojateamento entra em rede pesada, retorno recorrente e galeria assoreada.'],
      ['Quanto custa hidrojateamento em Curitiba?', 'Não publicamos preço fixo: depende do trecho, do acesso e do equipamento. O orçamento é informado no local, antes da execução.'],
    ],
  },
];

const SERVICOS: [string, string, string][] = [
  ['/servicos/desentupimento-de-esgoto', 'Desentupidora de esgoto', 'Esgoto voltando no ralo, na caixa de inspeção ou em vários pontos.'],
  ['/servicos/desentupimento-de-vaso', 'Desentupidora de vaso sanitário', 'Vaso entupido ou transbordando, sem quebrar a louça.'],
  ['/servicos/desentupimento-de-pia', 'Desentupidora de pia', 'Pia lenta, mau cheiro ou água parada por gordura.'],
  ['/servicos/desentupimento-de-ralo', 'Desentupidora de ralo', 'Ralo do banheiro, da área de serviço ou do quintal.'],
  ['/servicos/limpeza-de-caixa-de-gordura', 'Limpeza de caixa de gordura', 'Casa, restaurante ou condomínio em Curitiba e RMC.'],
  ['/servicos/video-inspecao', 'Vídeo inspeção', 'Avaliação da tubulação por câmera quando indicada.'],
  ['/servicos/hidrojateamento', 'Hidrojateamento', 'Obstrução pesada em rede, galeria ou coluna predial.'],
];

const BAIRROS_DESTAQUE: [string, string][] = [
  ['/bairro/cidade-industrial-de-curitiba', 'Desentupidora no CIC'],
  ['/bairro/portao', 'Desentupidora no Portão'],
  ['/bairro/boqueirao', 'Desentupidora no Boqueirão'],
  ['/bairro/sitio-cercado', 'Desentupidora no Sítio Cercado'],
  ['/bairro/pinheirinho', 'Desentupidora no Pinheirinho'],
  ['/bairro/agua-verde', 'Desentupidora no Água Verde'],
  ['/bairro/batel', 'Desentupidora no Batel'],
  ['/bairro/centro', 'Desentupidora no Centro'],
  ['/bairro/tatuquara', 'Desentupidora no Tatuquara'],
  ['/bairro/uberaba', 'Desentupidora no Uberaba'],
  ['/cidade/sao-jose-dos-pinhais', 'Desentupidora em São José dos Pinhais'],
  ['/cidade/araucaria', 'Desentupidora em Araucária'],
  ['/mapa-do-site', 'Todos os bairros e cidades atendidos'],
];

const HubDesentupidora: React.FC = () => {
  const { pathname } = useLocation();
  const hub = HUBS.find(h => `/${h.slug}` === pathname.replace(/\/$/, ""));
  if (!hub) return <Navigate to="/" />;
  const path = `/${hub.slug}`;
  const isLeva15 = LEVA15_HUBS.some(item => item.slug === hub.slug) || LEVA18_HUBS.some(item => item.slug === hub.slug) || LEVA20_HUBS.some(item => item.slug === hub.slug) || LEVA21_HUBS.some(item => item.slug === hub.slug) || LEVA23_HUBS.some(item => item.slug === hub.slug) || LEVA24_HUBS.some(item => item.slug === hub.slug);
  const structuredData = [
    {
      '@context': 'https://schema.org', '@type': 'LocalBusiness',
      '@id': `${COMPANY_SITE}/#organization`, name: 'ADP Desentupidora',
      url: isLeva15 ? COMPANY_SITE : `${COMPANY_SITE}${path}`, telephone: COMPANY_PHONE,
      address: { '@type': 'PostalAddress', streetAddress: 'Rua Luiz Maltaca, 36 - CIC', addressLocality: 'Curitiba', addressRegion: 'PR', addressCountry: 'BR' },
      openingHours: 'Mo-Su 00:00-23:59',
    },
    ...(isLeva15 ? [{ '@context': 'https://schema.org', '@type': 'Service', '@id': `${COMPANY_SITE}${path}#service`, name: hub.h1, description: hub.description, url: `${COMPANY_SITE}${path}`, provider: { '@id': `${COMPANY_SITE}/#organization` }, areaServed: { '@type': 'City', name: 'Curitiba' } }] : []),
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: hub.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ];
  return (
    <main>
      <EnhancedSEO title={hub.title} description={hub.description} path={path} type="business" structuredData={structuredData} />
      <section className="adp-section">
        <div className="site-container">
          <p className="adp-eyebrow"><span className="adp-status-dot" /> {hub.eyebrow}</p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl uppercase leading-tight mb-6" style={{ color: 'var(--adp-ink, #242822)', fontFamily: "'Barlow Condensed', sans-serif" }}>{hub.h1}</h1>
          {hub.intro.map(p => <p key={p.slice(0, 40)} className="leading-relaxed mb-4 max-w-4xl" style={{ color: 'var(--adp-ink, #242822)' }}>{p}</p>)}
          <div className="flex flex-wrap gap-3 my-6">
            <a href={`https://wa.me/${COMPANY_WHATSAPP}?text=${encodeURIComponent(`Olá! Preciso de ${hub.h1.toLowerCase()}.`)}`} target="_blank" rel="noopener noreferrer" className="adp-button">Pedir atendimento pelo WhatsApp (41) 98517-1966</a>
            <a href={`tel:${COMPANY_PHONE.replace(/\D/g, '')}`} className="adp-button inline-flex items-center gap-2" style={{ background: 'var(--adp-ink, #111)' }}><Phone size={15} /> Ligar {COMPANY_PHONE}</a>
          </div>
          <figure className="mb-4">
            <img src={hub.image} alt={hub.imageAlt} width={1200} height={800} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: '1rem' }} />
            <figcaption className="text-sm text-slate-500 mt-2">ADP Desentupidora — Rua Luiz Maltaca, 36, no CIC, Curitiba-PR · Telefone 24h (41) 3345-1194 · WhatsApp (41) 98517-1966. Imagem ilustrativa.</figcaption>
          </figure>
          <h2 className="font-display font-extrabold text-3xl mt-14 mb-6" style={{ color: 'var(--adp-ink, #242822)', fontFamily: "'Barlow Condensed', sans-serif" }}>{hub.sinaisTitulo}</h2>
          <div className="adp-service-list">
            {hub.sinais.map(([t, d]) => (
              <div className="adp-service-row" key={t}><span className="adp-index">→</span><h3>{t}</h3><p>{d}</p><span /></div>
            ))}
          </div>
          <h2 className="font-display font-extrabold text-3xl mt-14 mb-6" style={{ color: 'var(--adp-ink, #242822)', fontFamily: "'Barlow Condensed', sans-serif" }}>{hub.passosTitulo}</h2>
          <ol className="list-decimal pl-6 space-y-3 leading-relaxed max-w-4xl" style={{ color: 'var(--adp-ink, #242822)' }}>
            {hub.passos.map(p => <li key={p.slice(0, 40)}>{p}</li>)}
          </ol>
          <h2 className="font-display font-extrabold text-3xl mt-14 mb-6" style={{ color: 'var(--adp-ink, #242822)', fontFamily: "'Barlow Condensed', sans-serif" }}>Serviços de desentupidora em Curitiba</h2>
          <div className="adp-service-list">
            {SERVICOS.map(([to, t, d]) => (
              <Link className="adp-service-row" key={to} to={to}><span className="adp-index">→</span><h3>{t}</h3><p>{d}</p><ArrowUpRight size={24} aria-hidden="true" /></Link>
            ))}
          </div>
          <h2 className="font-display font-extrabold text-3xl mt-14 mb-6" style={{ color: 'var(--adp-ink, #242822)', fontFamily: "'Barlow Condensed', sans-serif" }}>Outras pessoas pesquisaram</h2>
          <div className="adp-service-list">
            {HUBS.filter(h => h.slug !== hub.slug).map(h => (
              <Link className="adp-service-row" key={h.slug} to={`/${h.slug}`}><span className="adp-index">→</span><h3>{h.h1}</h3><p>{h.description}</p><ArrowUpRight size={24} aria-hidden="true" /></Link>
            ))}
            {BAIRROS_DESTAQUE.map(([to, t]) => (
              <Link className="adp-service-row" key={to} to={to}><span className="adp-index">→</span><h3>{t}</h3><p>Atendimento 24 horas pela ADP Desentupidora.</p><ArrowUpRight size={24} aria-hidden="true" /></Link>
            ))}
          </div>
          <h2 className="font-display font-extrabold text-3xl mt-14 mb-6" style={{ color: 'var(--adp-ink, #242822)', fontFamily: "'Barlow Condensed', sans-serif" }}>Perguntas frequentes</h2>
          {hub.source && <p className="mb-6 text-slate-700">Referência: <a className="underline text-red-700" href={hub.source[1]}>{hub.source[0]}</a>.</p>}
          <div className="adp-faq">{hub.faq.map(([q, a]) => (
            <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>
          ))}</div>
        </div>
      </section>
      <ContactForm />
    </main>
  );
};

export default HubDesentupidora;
