export const LEVA9_DATE = '2026-12-18';
export const PIA = 'desentupidora-de-pia-em-curitiba';

/** @type {Array<{slug:string,title:string,description:string,h1:string,eyebrow:string,intro:string[],image:string,imageAlt:string,sinaisTitulo:string,sinais:[string,string][],passosTitulo:string,passos:string[],faq:[string,string][],source:[string,string]}>} */
export const LEVA9_HUBS = [{
  slug: PIA,
  title: 'Desentupidora de Pia em Curitiba | ADP',
  description: 'Pia da cozinha não escoa ou a água retorna pelo tanque? Saiba o que observar, quando interromper o uso e como pedir avaliação da ADP em Curitiba.',
  h1: 'Desentupidora de pia em Curitiba',
  eyebrow: 'Cozinha · pia lenta, parada ou com retorno',
  intro: [
    'Quando a água fica parada só na pia, informe se o escoamento piorou aos poucos, se o sifão está vazando ou se o problema começou de repente. Esses sinais ajudam a equipe a distinguir uma obstrução próxima da pia de um problema mais adiante no ramal.',
    'Se a água volta pelo tanque, pelo ralo ou pela pia quando se usa outro ponto, interrompa o uso dos pontos afetados e avise quais deles estão ligados ao problema. A avaliação do trecho e do acesso orienta o método e o orçamento antes da execução.',
  ],
  image: '/images/adp-local-atendimento-regional.webp',
  imageAlt: 'Imagem ilustrativa de atendimento regional da ADP Desentupidora',
  sinaisTitulo: 'O que observar antes de pedir atendimento',
  sinais: [
    ['Só a pia está lenta', 'Diga se a pia tem uma ou duas cubas e se ambas estão afetadas. Não presuma que o bloqueio esteja no sifão.'],
    ['Água retorna quando outro ponto é usado', 'Relate se o retorno aparece no tanque, no ralo ou em outro ponto. Se ocorrer em mais de uma unidade do prédio, avise a administração.'],
    ['O problema volta depois de limpar', 'Informe a frequência do retorno, se existe caixa de gordura compartilhada e quando aconteceu o último atendimento.'],
  ],
  passosTitulo: 'Como pedir avaliação da pia',
  passos: [
    'Informe bairro, tipo de imóvel, quais pontos estão afetados e se há água parada ou vazamento.',
    'Suspenda o uso da pia se houver risco de transbordar. Não misture produtos químicos e informe à equipe se já aplicou algum.',
    'Em comércio ou condomínio, indique quem pode liberar o acesso ao ramal ou à caixa. Confirme o valor e o escopo antes de autorizar.',
  ],
  faq: [
    ['Pia lenta significa caixa de gordura entupida?', 'Não necessariamente. O problema pode estar na saída da pia ou em outro trecho. Avise se o tanque ou outros ralos também estão afetados.'],
    ['O que fazer se alguém já usou produto na pia?', 'Não coloque outro produto. Evite contato com água parada e informe à equipe qual produto foi usado e quando.'],
    ['Como é calculado o orçamento de desentupimento de pia?', 'A equipe avalia o trecho afetado, os pontos de acesso e os equipamentos necessários antes de informar o valor.'],
  ],
  source: ['Sanepar: orientações sobre resíduos que não devem ir para a rede', 'https://www.sanepar.com.br/noticias/tecnico-da-sanepar-mostra-por-que-nao-se-deve-jogar-papel-higienico-no-vaso-sanitario'],
}];

/** @type {Record<string, {titulo:string,paragrafos:string[],faq:[string,string][]}>} */
export const LEVA9_CIDADES = {
  pinhais: {
    titulo: 'Em Pinhais: informe o acesso e os pontos com retorno',
    paragrafos: [
      'Para um chamado em Pinhais, envie bairro, endereço e complemento. Em prédio ou comércio, indique se o acesso é pela portaria, garagem ou entrada de serviço e quem pode liberar a passagem.',
      'Se somente a pia não escoa, diga se há água parada ou vazamento. Se mais de um ralo voltou ao mesmo tempo, ou se vizinhos também relatam retorno, informe isso antes da visita. Essa diferença ajuda a verificar se o trecho é individual ou compartilhado.',
      'A ADP atende a partir da sede no CIC, em Curitiba. Confirme cobertura e orçamento para o imóvel em Pinhais, sem abrir caixas de inspeção nem se aproximar de água contaminada.',
    ],
    faq: [
      ['A ADP tem uma unidade em Pinhais?', 'A sede anunciada pela ADP fica no CIC, em Curitiba. Envie o endereço em Pinhais para consultar atendimento e orçamento.'],
      ['O que informar se o esgoto volta em mais de um apartamento?', 'Avise a administração e informe os blocos ou unidades afetados, em quais pontos a água voltou e quem libera o acesso à área comum.'],
      ['O que fazer se o retorno acontece na rua e em mais de um imóvel?', 'Não abra tampas na via. Para ocorrência na rede pública, acione a concessionária ou o órgão responsável; para o trecho interno, consulte uma avaliação.'],
    ],
  },
};
