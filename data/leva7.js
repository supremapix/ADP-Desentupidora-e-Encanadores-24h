// Dados comuns às páginas React e ao HTML pré-renderizado.
export const LEVA7_DATE = '2026-12-16';
export const CAIXA = 'desentupidora-de-caixa-de-inspecao-em-curitiba';
export const PLUVIAL = 'desentupidora-de-rede-pluvial-em-curitiba';
/** @type {Array<{slug:string,title:string,description:string,h1:string,eyebrow:string,intro:string[],image:string,imageAlt:string,sinaisTitulo:string,sinais:[string,string][],passosTitulo:string,passos:string[],faq:[string,string][],source:[string,string]}>} */
export const LEVA7_HUBS = [
  {
    slug: CAIXA,
    title: 'Desentupimento de Caixa de Inspeção em Curitiba | ADP',
    description: 'Caixa de inspeção transbordando ou esgoto voltando em vários pontos? Veja o que relatar e como pedir avaliação da rede interna à ADP em Curitiba.',
    h1: 'Desentupimento de caixa de inspeção em Curitiba',
    eyebrow: 'Esgoto · caixa de inspeção',
    intro: [
      'Se a caixa de inspeção do imóvel está transbordando ou a água volta pelo vaso e pelo ralo ao mesmo tempo, pode haver uma obstrução na rede interna de esgoto. A ADP avalia o trecho afetado, o acesso para a equipe e se é possível desobstruir por um ponto existente. O orçamento é apresentado antes da execução.',
      'A caixa de inspeção dá acesso à tubulação de esgoto. Ela não é a caixa de gordura da cozinha nem o coletor de água da chuva. O ponto de interligação com a rede pública também tem regras próprias. Se houver extravasamento na rua ou vários imóveis afetados, informe a concessionária responsável.',
    ],
    image: '/images/adp-local-rede-cic.webp',
    imageAlt: 'Imagem ilustrativa da ADP em atendimento de rede no CIC, Curitiba',
    sinaisTitulo: 'O que ajuda a localizar o entupimento',
    sinais: [
      ['Retorno em mais de um ponto', 'Liste os pontos afetados e diga se o retorno aparece quando alguém usa água em outro cômodo. Isso ajuda a investigar os trechos que essas saídas têm em comum.'],
      ['Caixa transbordando na área comum', 'Avise a administração e informe quantas unidades relatam o problema. Combine o acesso à área, sem levantar tampas pesadas nem entrar na caixa.'],
      ['O problema some e volta', 'Diga quando o retorno começou e se já houve atendimento no mesmo trecho. A avaliação aponta se é preciso investigar a causa com inspeção, além de liberar a passagem.'],
    ],
    passosTitulo: 'O que informar no primeiro contato',
    passos: ['Passe o endereço, o tipo de imóvel e o ponto do retorno. Se possível, diga onde fica a caixa sem se aproximar do esgoto.', 'Reduza o uso de água nos pontos afetados, afaste pessoas da área e não despeje produtos químicos na tubulação.', 'Confirme o acesso com o responsável e peça o orçamento antes de autorizar a execução.'],
    faq: [
      ['Caixa de inspeção é a mesma coisa que caixa de gordura?', 'Não. A caixa de inspeção permite acessar a tubulação de esgoto; a caixa de gordura retém resíduos gordurosos antes de eles seguirem para a rede.'],
      ['A tampa da caixa está levantada. Posso abrir?', 'Não tente mover a tampa nem entrar na caixa. Isole a área sem encostar no esgoto e peça uma avaliação.'],
      ['Quanto custa desentupir a caixa de inspeção?', 'O orçamento depende do trecho, do acesso e do equipamento necessário. A ADP informa o valor antes da execução.'],
    ],
    source: ['Sanepar: orientação sobre ligações de esgoto', 'https://www.sanepar.com.br/vistorias-tecnico-operacionais'],
  },
  {
    slug: PLUVIAL,
    title: 'Desentupimento de Rede Pluvial em Curitiba | ADP',
    description: 'Ralo externo ou tubulação de chuva entupida? Saiba como diferenciar drenagem do imóvel e galeria pública e pedir avaliação de rede pluvial à ADP em Curitiba.',
    h1: 'Desentupimento de rede pluvial em Curitiba',
    eyebrow: 'Águas da chuva · drenagem do imóvel',
    intro: [
      'Para água da chuva represada em ralos de quintal, grelhas ou tubulações dentro do imóvel, a ADP pode avaliar a drenagem interna e indicar o atendimento conforme o acesso e o estado dos tubos. Descreva onde a água acumula e se ela baixa quando a chuva para.',
      'Rede pluvial conduz água de chuva; rede de esgoto recebe as águas usadas do imóvel. Elas não devem ser interligadas. Se o problema está num bueiro ou galeria pública de Curitiba, o chamado é feito à Prefeitura pelo 156, não na rede particular do imóvel.',
    ],
    image: '/images/adp-local-atendimento-regional.webp',
    imageAlt: 'Imagem ilustrativa de atendimento regional da ADP Desentupidora',
    sinaisTitulo: 'Quando avaliar a drenagem do imóvel',
    sinais: [
      ['Água parada no quintal depois da chuva', 'Marque o ponto em que a água empoça. Se apenas uma grelha do imóvel fica represada, relate isso à equipe antes da visita.'],
      ['Mais de um ralo externo afetado', 'Avise se os pontos escoam para o mesmo trecho. Acesso, quantidade de resíduos e condição dos tubos ajudam a definir o método de limpeza.'],
      ['A água sobe da rua para o terreno', 'O volume de chuva ou uma ocorrência na rede pública pode interferir no escoamento. Em Curitiba, registre a ocorrência no 156 se o bueiro da rua for o ponto afetado.'],
    ],
    passosTitulo: 'Como pedir avaliação da rede pluvial',
    passos: ['Informe se o problema acontece só durante a chuva ou se a água continua acumulada depois.', 'Diga se o ponto fica dentro do imóvel ou na via pública. Não mexa em tampas, bueiros ou áreas alagadas.', 'Para a rede particular, mande o endereço e descreva a entrada e os pontos de acesso. Confirme o método, o escopo e o valor antes de autorizar.'],
    faq: [
      ['Rede pluvial e esgoto são a mesma tubulação?', 'Não. A rede pluvial recebe água de chuva e a rede de esgoto conduz águas usadas. Fazer a ligação entre elas pode sobrecarregar a rede de esgoto e causar retorno.'],
      ['Quem limpa o bueiro da rua em Curitiba?', 'Para bueiro ou galeria pública em Curitiba, acione a Central 156 da Prefeitura. A ADP pode avaliar os trechos de drenagem particular do imóvel.'],
      ['Toda rede pluvial entupida precisa de hidrojateamento?', 'Não. O método depende da tubulação, da obstrução e dos pontos de acesso. A avaliação do trecho orienta a escolha.'],
    ],
    source: ['Prefeitura de Curitiba: limpeza de bueiros e galerias públicas', 'https://156.curitiba.pr.gov.br/Servico/Bueiro/34/Veja-todos-tipos-servicos-para-atender-cidadao-da-central-156-prefeitura-curitiba'],
  },
];

/** @type {Record<string, {titulo:string,paragrafos:string[],faq:[string,string][]}>} */
export const LEVA7_BAIRROS = {
  xaxim: {
    titulo: 'No Xaxim: informe onde e quando a água retorna',
    paragrafos: [
      'Se o chamado for no Xaxim, em Curitiba, informe o número do imóvel e diga se o acesso à caixa fica no portão, no quintal ou numa área compartilhada. Se for um comércio, diga se existe uma entrada que não passe pela área de atendimento.',
      'Água no ralo do quintal só durante o temporal e retorno no banheiro quando alguém usa a descarga são ocorrências diferentes. Conte o que estava acontecendo no momento, se a água baixou depois e se o ponto fica dentro da propriedade. Não tente abrir tampas nem despejar produto no ralo.',
      'A ADP atende a partir da sede no CIC. Para confirmar disponibilidade no Xaxim e pedir uma avaliação, use o contato da página e envie o endereço completo.',
    ],
    faq: [['No Xaxim, o ralo externo encheu durante a chuva. O que informo?', 'Diga se a água baixou depois, se veio da rua e se o ralo fica dentro do imóvel. Se a ocorrência for num bueiro público de Curitiba, acione o 156.']],
  },
  'alto-boqueirao': {
    titulo: 'No Alto Boqueirão: diferencie ramal individual e rede compartilhada',
    paragrafos: [
      'Em condomínio no Alto Boqueirão, informe se o retorno está restrito a uma unidade ou aparece também em apartamentos vizinhos ou no ralo da garagem. Diga em qual bloco ou entrada a equipe deve se apresentar e quem libera a área comum.',
      'Se apenas o vaso de uma casa não escoa, relate se o ralo do banheiro borbulha quando a descarga é acionada. Se o ponto afetado estiver fora, diga se recebe água de chuva. Isso ajuda a separar a investigação do ramal, da rede de esgoto e da drenagem.',
      'A ADP avalia os pontos acessíveis e informa o orçamento antes da execução. Deixe tampas pesadas fechadas e suspenda o uso de água nos pontos afetados até receber orientação.',
    ],
    faq: [['O retorno aparece em dois apartamentos no Alto Boqueirão. Quem eu chamo?', 'Avise a administração e informe à equipe as unidades atingidas, se a área comum também foi afetada e quem pode liberar o acesso à caixa.']],
  },
};

/** @type {Record<string, {titulo:string,paragrafos:string[],faq:[string,string][]}>} */
export const LEVA7_CIDADES = {
  colombo: {
    titulo: 'Em Colombo: informe o bairro e confirme o trecho afetado',
    paragrafos: [
      'Para atendimento em Colombo, informe bairro, rua e número, além de um ponto de referência se houver dois acessos ao imóvel. Em comércio ou condomínio, combine com a pessoa que pode liberar a entrada e a passagem do equipamento. A ADP atende a partir da sede no CIC, em Curitiba; não há unidade anunciada em Colombo.',
      'Se houver retorno numa caixa dentro do terreno, diga se outros pontos do imóvel também foram afetados. Se o alagamento começou na rua ou se vários imóveis da quadra têm o mesmo problema, acione o órgão ou a concessionária responsável pela rede pública em Colombo.',
      'Nos trechos particulares, a equipe avalia o acesso e a origem do problema antes de indicar desobstrução, inspeção ou limpeza. Não abra a caixa por conta própria; fotos de longe, quando for seguro, já ajudam no primeiro contato.',
    ],
    faq: [['A ADP tem sede em Colombo?', 'A sede divulgada pela ADP é no CIC, em Curitiba. Informe o endereço em Colombo para consultar atendimento e orçamento.']],
  },
};
