import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { CAIXA, PLUVIAL, LEVA7_DATE, LEVA7_HUBS, LEVA7_BAIRROS, LEVA7_CIDADES } from '../data/leva7.js';
import { PIA, LEVA9_DATE, LEVA9_HUBS, LEVA9_CIDADES } from '../data/leva9.js';
import { LEVA15_DATE, LEVA15_HUBS, LEVA15_BAIRROS } from '../data/leva15.js';
import { LEVA18_DATE, LEVA18_HUBS, LEVA18_BAIRROS } from '../data/leva18.js';
import { LEVA20_DATE, LEVA20_HUBS, LEVA20_BAIRROS, LEVA20_CIDADES } from '../data/leva20.js';
import { LEVA21_DATE, LEVA21_HUBS, LEVA21_BAIRROS, LEVA21_CIDADES } from '../data/leva21.js';
import { LEVA23_DATE, LEVA23_HUBS, LEVA23_BAIRROS, LEVA23_CIDADES } from '../data/leva23.js';
import { LEVA24_DATE, LEVA24_HUBS, LEVA24_BAIRROS, LEVA24_CIDADES } from '../data/leva24.js';

// Resolve directory paths
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const TEMPLATE_FILE = path.join(DIST_DIR, 'index.html');

console.log('🚀 Iniciando pré-renderização de páginas para máximo SEO...');

if (!fs.existsSync(TEMPLATE_FILE)) {
  console.error(`❌ Erro: O arquivo template em ${TEMPLATE_FILE} não existe. Execute o build do Vite primeiro!`);
  process.exit(1);
}

// Read index.html template from dist
const template = fs.readFileSync(TEMPLATE_FILE, 'utf-8');

// Configurações Globais
const COMPANY_PHONE = "(41) 3345-1194";
const COMPANY_MOBILE = "(41) 98517-1966";
const COMPANY_WHATSAPP = "5541985171966";
const COMPANY_EMAIL = "contato@desentopeadp.com.br";
const COMPANY_SITE = "https://www.desentopeadp.com.br";
const COMPANY_ADDRESS = "Rua Luiz Maltaca, 36 - CIC, Curitiba-PR";

// Utilitário para slugs
const slugify = (text) => 
  text.toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '');

const BAIRROS = [
  "Vila Parolin", "Vila Torres", "Jardim Schaffer", "Vila Sabará", "Boqueirão de Baixo", 
  "Boqueirão de Cima", "Tanguá", "Vila Zumbi", "Abranches de Baixo", "Abranches de Cima", 
  "Vila Nossa Senhora da Luz", "Vila Tecnológica", "Vila Oficinas", "Vila Fanny", "Vila Hauer", 
  "Batel Soho", "Alto da Rua XV", "CIC Norte", "CIC Central", "CIC Sul", "Vila Guaíra", 
  "Centro Histórico", "Ecoville", "Carmo Abranches", "Água Verde", "Ahú", "Alto Boqueirão", 
  "Alto da Glória", "Alto da XV", "Atuba", "Augusta", "Bacacheri", "Bairro Alto", "Barreirinha", 
  "Batel", "Bigorrilho", "Boa Vista", "Bom Retiro", "Boqueirão", "Butiatuvinha", "Cabral", 
  "Cachoeira", "Cajuru", "Campina do Siqueira", "Campo Comprido", "Campo de Santana", 
  "Capão da Imbuia", "Capão Raso", "Cascatinha", "Caximba", "Centro", "Centro Cívico", 
  "Cidade Industrial de Curitiba", "Cristo Rei", "Fanny", "Fazendinha", "Ganchinho", "Guabirotuba", 
  "Guaíra", "Hauer", "Hugo Lange", "Jardim Botânico", "Jardim das Américas", "Jardim Social", 
  "Juvevê", "Lamenha Pequena", "Lindóia", "Mercês", "Mossunguê", "Novo Mundo", "Orleans", 
  "Parolin", "Pilarzinho", "Pinheirinho", "Portão", "Prado Velho", "Rebouças", "Riviera", 
  "Santa Cândida", "Santa Felicidade", "Santa Quitéria", "Santo Inácio", "São Braz", 
  "São Francisco", "São João", "São Lourenço", "São Miguel", "Vila Pantanal", "Seminário", 
  "Sítio Cercado", "Taboão", "Tarumã", "Tatuquara", "Tingui", "Uberaba", "Umbará", 
  "Vila Izabel", "Vista Alegre", "Xaxim", "Santa Quitéria Velha", "Portão Velho", "Guaíra Velho", 
  "Uberaba de Cima", "Uberaba de Baixo", "São Braz Velho", "Cidade Industrial", "Vila Verde", 
  "Vila Barigui", "Caiuá", "Xaxim Velho", "Fazendinha-Portão", "Campo Comprido Velho", 
  "Bacacheri Velho", "Capão da Imbuia Velho", "Pinheirinho Velho", "Vila São Pedro", 
  "Vila Osternack", "Conjunto Caiuá", "Conjunto Parigot de Souza", "Vila Reno", "Vila Audi",
  "Vila Vitória Régia", "Vila Santa Helena", "Vila Conquista", "Vila Osvaldo Cruz", "Vila Itatiaia",
  "Vila Atenas", "Vila Sandra", "Jardim Gabineto", "Belo Ar", "Colina Verde", "Gralha Azul", "Barro Preto"
];

const CIDADES_RMC = [
  "Adrianópolis", "Agudos do Sul", "Almirante Tamandaré", "Araucária", "Balsa Nova", 
  "Bocaiúva do Sul", "Campina Grande do Sul", "Campo do Tenente", "Campo Largo", 
  "Campo Magro", "Cerro Azul", "Colombo", "Contenda", "Doutor Ulysses", "Fazenda Rio Grande", 
  "Itaperuçu", "Lapa", "Mandirituba", "Piên", "Pinhais", "Piraquara", "Quatro Barras", 
  "Quitandinha", "Rio Branco do Sul", "Rio Negro", "São José dos Pinhais", "Tijucas do Sul", 
  "Tunas do Paraná", "Curitiba"
];

const SERVICES_DETAILED = [
  { id: "desentupimento-de-pia", title: "Desentupimento de Pia", desc: "Remoção de gordura e restos de alimentos com máquinas rotativas elétricas de alta performance." },
  { id: "desentupimento-de-ralo", title: "Desentupimento de Ralo", desc: "Limpeza de ralos de banheiro e quintal obstruídos por cabelos, terra e resíduos sólidos." },
  { id: "desentupimento-de-vaso", title: "Desentupimento de Vaso Sanitário", desc: "Desobstrução sem quebrar a louça sanitária, utilizando sondas flexíveis de alta tecnologia." },
  { id: "desentupimento-de-esgoto", title: "Desentupimento de Esgoto", desc: "Soluções estratégicas completas para redes coletoras residenciais, comerciais e colunas prediais." },
  { id: "limpeza-de-caixa-de-gordura", title: "Limpeza de Caixa de Gordura", desc: "Manutenção essencial para evitar transbordamentos na cozinha, mau cheiro e pragas." },
  { id: "hidrojateamento", title: "Hidrojateamento", desc: "Uso de jato de água em altíssima pressão para limpeza pesada e desobstrução de tubulações complexas." },
  { id: "limpeza-de-fossa", title: "Limpeza de Fossa", desc: "Esgotamento técnico com caminhão auto vácuo e destinação de efluentes em estação licenciada Sanepar." },
  { id: "video-inspecao", title: "Vídeo Inspeção", desc: "Localização precisa de desníveis, rachaduras e obstruções ocultas com micro-câmeras de alta definição." }
];

// Helper to write static html files
const saveFile = (relativeDir, content) => {
  const targetDir = path.join(DIST_DIR, relativeDir);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  fs.writeFileSync(path.join(targetDir, 'index.html'), content, 'utf-8');
};

// Replace elements in Template Header and Body
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));

const buildPage = (urlPath, seoData, bodyHtml) => {
  const title = escapeHtml(seoData.title);
  const description = escapeHtml(seoData.description);
  const canonicalUrl = `${COMPANY_SITE}${urlPath}`;
  const keywordsStr = seoData.keywords || 'desentupidora curitiba, desentupimento curitiba, desentupir vaso, desentupir pia, limpa fossa, hidrojateamento';
  
  // Create structured data JSON-LD scripts
  const jsonLdScripts = (seoData.structuredData || []).map(sd => 
    `<script type="application/ld+json">${JSON.stringify(sd)}</script>`
  ).join('\n    ');

  // Remove template-level metadata before inserting route-specific tags.
  // Social crawlers use the first tag, so duplicate home tags break deep-link previews.
  let html = template
    .replace(/<meta\b[^>]*(?:name|property)=["'](?:description|keywords|robots|og:[^"']*|twitter:[^"']*)["'][^>]*>/gi, '')
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, '')
    .replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '');

  // 1. Reemplazar Título
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`);

  // 2. Insertar Metas e JSON-LD no <head>
  const seoHeadTags = `
    <meta name="description" content="${description}">
    <meta name="keywords" content="${keywordsStr}">
    <link rel="canonical" href="${canonicalUrl}">
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
    
    <!-- Open Graph -->
    <meta property="og:type" content="website">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:site_name" content="ADP Desentupidora Curitiba">
    <meta property="og:image" content="${COMPANY_SITE}/og-adp.jpg">
    <meta property="og:image:secure_url" content="${COMPANY_SITE}/og-adp.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:alt" content="ADP Desentupidora — atendimento 24h em Curitiba e Região Metropolitana">
    <meta property="og:locale" content="pt_BR">
    
    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${COMPANY_SITE}/og-adp.jpg">
    <meta name="twitter:image:alt" content="ADP Desentupidora — atendimento 24h em Curitiba e Região Metropolitana">
    
    <!-- Resource Hints -->
    <link rel="dns-prefetch" href="https://img.desentopeadp.com.br">
    <link rel="dns-prefetch" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://img.desentopeadp.com.br" crossorigin="anonymous">
    
    <!-- Structured Data -->
    ${jsonLdScripts}
  `;

  if (/^\/(bairro|cidade)\//.test(urlPath)) {
    const locationName = seoData.structuredData?.[0]?.areaServed?.name || 'sua região';
    bodyHtml = bodyHtml.replace(/(<main[^>]*>)/, `$1<section class="adp-local-card site-container"><img src="/images/adp-contato.svg" width="250" height="250" alt="ADP Desentupidora: (41) 3345-1194 e (41) 98517-1966"><div><h2>Precisa de desentupimento em ${escapeHtml(locationName)}?</h2><p>Informe o endereço e o tipo de problema para consultar atendimento e orçamento com a equipe ADP.</p><a href="https://wa.me/${COMPANY_WHATSAPP}">Consultar atendimento pelo WhatsApp</a></div></section>`);
  }
  // Inject before </head>
  html = html.replace('</head>', `${seoHeadTags}\n</head>`);

  // 3. Inject pre-rendered layout HTML in <div id="root">
  const cleanBodyHtml = `
    <div id="root">
      ${bodyHtml}
    </div>
  `;
  
  // Reemplace division de montaje
  html = html.replace('<div id="root"></div>', cleanBodyHtml);
  html = html.replace('<div id="root" class="root"></div>', cleanBodyHtml);

  // Let Helmet replace these tags during client-side navigation instead of appending duplicates.
  html = html.replace(/<(meta|link|script)\b([^>]*(?:(?:name|property)="(?:description|keywords|robots|og:[^"]*|twitter:[^"]*)"|rel="canonical"|type="application\/ld\+json")[^>]*)>/gi, '<$1 data-rh="true"$2>');
  return html;
};

// Standarized UI Layout Snippets for perfect layout paint inside static html files
const getHeaderHtml = () => `
  <header class="fixed top-0 left-0 w-full z-[100] bg-white shadow-md py-4">
    <div class="container mx-auto px-4 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <span class="text-2xl font-black text-dark font-display">ADP <span class="text-primary">SANEAMENTO</span></span>
      </div>
      <nav class="hidden lg:flex items-center gap-8 font-black font-display text-xs uppercase tracking-widest text-gray-600">
        <a href="/" class="hover:text-primary transition-colors">Início</a>
        <a href="/servicos/hidrojateamento" class="hover:text-primary transition-colors">Hidrojateamento</a>
        <a href="/servicos/limpeza-de-fossa" class="hover:text-primary transition-colors">Limpeza de Fossa</a>
        <a href="/faq" class="hover:text-primary transition-colors">FAQ</a>
        <a href="/glossario" class="hover:text-primary transition-colors">Glossário</a>
      </nav>
      <div class="flex items-center gap-4">
        <a href="tel:${COMPANY_PHONE.replace(/\D/g, '')}" class="bg-red-600 hover:bg-red-700 text-white font-black px-5 py-2.5 rounded-xl uppercase text-xs flex items-center gap-2 shadow-lg transition-all">
          <i class="fa fa-phone-alt"></i> ${COMPANY_PHONE}
        </a>
      </div>
    </div>
  </header>
`;

const getFooterHtml = () => `
  <footer class="bg-dark text-white pt-20 pb-10 border-t border-white/5">
    <div class="container mx-auto px-4 max-w-6xl grid md:grid-cols-3 gap-12">
      <div>
        <h4 class="font-display font-black text-2xl tracking-tighter mb-4 uppercase">ADP <span class="text-primary">DESENTUPIDORA</span></h4>
        <p class="text-sm text-gray-400 mb-6 font-light leading-relaxed">Referência em desentupimento técnico, higienização, e sucção de efluentes em Curitiba e Região Metropolitana. Unidades de prontidão emergencial 24 horas.</p>
        <p class="text-xs text-primary font-bold">Ligue a qualquer hora: ${COMPANY_PHONE}</p>
      </div>
      <div>
        <h4 class="font-display font-bold text-sm tracking-widest uppercase mb-4 text-gray-300">Contatos Rápidos</h4>
        <ul class="space-y-3 text-sm text-gray-400">
          <li><strong>WhatsApp:</strong> <a href="https://wa.me/${COMPANY_WHATSAPP}" class="hover:text-white transition-colors">${COMPANY_MOBILE}</a></li>
          <li><strong>Central Telefônica:</strong> <a href="tel:${COMPANY_PHONE.replace(/\D/g, '')}" class="hover:text-white transition-colors">${COMPANY_PHONE}</a></li>
          <li><strong>E-mail:</strong> ${COMPANY_EMAIL}</li>
          <li><strong>Sede:</strong> ${COMPANY_ADDRESS}</li>
        </ul>
      </div>
      <div>
        <h4 class="font-display font-bold text-sm tracking-widest uppercase mb-4 text-gray-300">Selo de Qualidade</h4>
        <p class="text-xs text-gray-400 font-light leading-relaxed">Orçamentos com preço justo e fechado no local sem compromisso. Descarte de resíduos ecologicamente correto com guias de destinação final licenciados pelos órgãos de saneamento.</p>
      </div>
    </div>
    <div class="container mx-auto px-4 max-w-6xl mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
      <p>&copy; 2026 ADP Saneamento. Todos os direitos reservados. Licença Ambiental Sanepar e IAT-PR.</p>
      <div class="flex gap-6">
        <a href="/mapa-do-site" class="hover:text-white transition-colors">Mapa do Site</a>
        <a href="/faq" class="hover:text-white transition-colors">FAQ</a>
      </div>
    </div>
    <section class="adp-credit" aria-label="Criação do site"><p>Site desenvolvido com <span class="adp-credit-heart" aria-label="amor">♥</span> pela</p><a id="developer-suprema-link" href="https://supremasite.com.br" target="_blank" rel="noopener noreferrer"><img src="https://img.supremamidia.com/suprema-img.png" alt="Suprema Mídia" width="240" height="90" loading="lazy"><strong>Suprema Sites Express</strong><span>Conheça nosso site ↗</span></a></section>
  </footer>
`;

const getContactFormHtml = (locationName) => `
  <section class="py-20 bg-gray-50" id="contato">
    <div class="container mx-auto px-4 max-w-3xl text-center">
      <span class="text-primary font-black text-[10px] uppercase tracking-widest mb-4 inline-block">Orçamento Seguro em ${locationName}</span>
      <h2 class="font-display text-4xl font-extrabold text-dark mb-6">Fale Conosco em Tempo Real</h2>
      <p class="text-gray-500 text-sm max-w-lg mx-auto mb-10 leading-relaxed font-light">Solicite agora o seu orçamento rápido. Não cometa o erro de fechar com empresas clandestinas. Escolha segurança, preço justo e garantia ADP.</p>
      
      <form class="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100 text-left space-y-6">
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <label class="block text-xs font-bold text-gray-600 mb-2">Seu Nome completo</label>
            <input type="text" placeholder="Nome" class="w-full border border-gray-200 p-4 rounded-xl text-sm" required />
          </div>
          <div>
            <label class="block text-xs font-bold text-gray-600 mb-2">WhatsApp / Telefone</label>
            <input type="text" placeholder="(41) 99999-9999" class="w-full border border-gray-200 p-4 rounded-xl text-sm" required />
          </div>
        </div>
        <div>
          <label class="block text-xs font-bold text-gray-600 mb-2">Tipo de Serviço Necessário</label>
          <select class="w-full border border-gray-200 p-4 rounded-xl text-sm bg-gray-50">
            <option>Desentupimento de Pia ou Ralo</option>
            <option>Desentupimento de Vaso Sanitário</option>
            <option>Desentupimento de Rede de Esgoto</option>
            <option>Limpeza de Fossa Séptica ou Caixa de Gordura</option>
            <option>Hidrojateamento sob Pressão</option>
            <option>Vídeo Inspeção Hidráulica</option>
            <option>Outros serviços</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-gray-600 mb-2">Descrição da Ocorrência</label>
          <textarea rows="4" placeholder="Ex: Ralo transbordando no banheiro de casa no bairro ${locationName}..." class="w-full border border-gray-200 p-4 rounded-xl text-sm" required></textarea>
        </div>
        <button type="submit" class="w-full py-5 text-white bg-green-500 font-black rounded-xl hover:bg-green-600 shadow-xl tracking-widest text-sm uppercase transition-all flex items-center justify-center gap-2 pointer-events-none">
          <i class="fab fa-whatsapp"></i> Confirmar Orçamento Via WhatsApp
        </button>
      </form>
    </div>
  </section>
`;

// ==================== GENERATE HOMEPAGE (/) ====================
console.log(' - Renderizando Home (/)');
const homeSeo = {
  title: "ADP Desentupidora em Curitiba | Atendimento Residencial e Comercial 24h",
  description: "ADP Desentupidora em Curitiba. Serviços de desentupimento de esgoto, pia, ralo, vaso sanitário, hidrojateamento e limpeza de fossa. Ligue (41) 3345-1194.",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${COMPANY_SITE}/#organization`,
      "name": "ADP Desentupidora",
      "url": COMPANY_SITE,
      "telephone": [COMPANY_PHONE, COMPANY_MOBILE],
      "openingHours": "Mo-Su 00:00-23:59",
      "description": "Desentupidora em Curitiba com atendimento residencial, comercial e industrial em todos os bairros e RMC.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Rua Luiz Maltaca, 36 - CIC",
        "addressLocality": "Curitiba",
        "addressRegion": "PR",
        "postalCode": "81265-480",
        "addressCountry": "BR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": -25.4851,
        "longitude": -49.3382
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Preciso de desentupidora urgente em Curitiba: o que informo primeiro?", "acceptedAnswer": { "@type": "Answer", "text": "Informe o bairro, o que está entupido e se a água volta em mais de um ponto. Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966." } },
        { "@type": "Question", "name": "A ADP é desentupidora 24 horas em Curitiba?", "acceptedAnswer": { "@type": "Answer", "text": "Sim, atendimento 24 horas, todos os dias, em Curitiba e na Região Metropolitana." } },
        { "@type": "Question", "name": "Quanto custa uma desentupidora em Curitiba?", "acceptedAnswer": { "@type": "Answer", "text": "Não há preço fixo publicado: depende do ponto entupido, do acesso e do equipamento. A equipe avalia no local e informa o orçamento antes da execução." } }
      ]
    }
  ]
};

const homeBodyHtml = `
  ${getHeaderHtml()}
  <main class="overflow-x-hidden pt-24 bg-white">
    <!-- Hero Home -->
    <section class="bg-indigo-950 text-white py-24 text-center relative overflow-hidden">
      <div class="container mx-auto px-4 max-w-5xl relative z-10">
        <span class="bg-primary/20 text-primary border border-primary/30 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Atendimento 24 Horas em Curitiba</span>
        <h1 class="text-5xl md:text-7xl font-display font-black tracking-tighter mb-6 uppercase">Desentupidora <br/><span class="text-primary">Curitiba</span></h1>
        <p class="text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light font-sans">
          Resolvemos obstruções com preço pré-acordado e garantia. Atendemos residências, indústrias e comércio com equipamentos rotativos modernos de desobstrução, sucção e hidrojateamento de redes.
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <a href="tel:${COMPANY_PHONE.replace(/\D/g, '')}" class="bg-red-600 text-white font-black px-10 py-5 rounded-2xl shadow-xl uppercase text-sm">Ligar Agora</a>
          <a href="https://wa.me/${COMPANY_WHATSAPP}" class="bg-green-500 text-white font-black px-10 py-5 rounded-2xl shadow-xl uppercase text-sm">WhatsApp 24h</a>
        </div>
      </div>
    </section>
    
    <!-- Servicos Rápidos -->
    <section class="py-20 bg-gray-50">
      <div class="container mx-auto px-4 max-w-6xl text-center">
        <h2 class="font-display text-4xl font-black mb-12">Nossos Serviços Especializados</h2>
        <div class="grid md:grid-cols-3 gap-8">
          ${SERVICES_DETAILED.map(s => `
            <div class="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 text-left">
              <h3 class="font-display text-2xl font-bold mb-3">${s.title}</h3>
              <p class="text-sm text-gray-500 leading-relaxed font-light mb-6">${s.desc}</p>
              <a href="/servicos/${s.id}" class="text-xs text-primary font-black uppercase tracking-widest">Saber Mais &rarr;</a>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
    

    <section id="outras-pessoas-pesquisaram" class="py-20 bg-white" aria-labelledby="hub-desentupidora-titulo">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-primary font-black text-[10px] uppercase tracking-widest mb-4">Outras pessoas pesquisaram</p>
        <h2 id="hub-desentupidora-titulo" class="font-display text-4xl font-black mb-6">Desentupidora em Curitiba: por onde começar?</h2>
        <p class="text-gray-600 mb-8 font-light leading-relaxed">Quem procura desentupidora perto de mim, desentupidora 24 horas ou desentupidora urgente em Curitiba geralmente está com um destes problemas. O orçamento é avaliado no local, antes de executar — sem preço fixo inventado.</p>
        <figure class="mb-10"><img src="/images/adp-local-caminhao-adp.webp" alt="Equipe ADP Desentupidora com caminhão de desentupimento e hidrojateamento em Curitiba" width="1200" height="800" loading="lazy" style="width:100%;height:auto;border-radius:1rem"><figcaption class="text-sm text-gray-500 mt-2">ADP Desentupidora — Rua Luiz Maltaca, 36, no CIC, Curitiba-PR · Telefone 24h (41) 3345-1194 · WhatsApp (41) 98517-1966. Imagem ilustrativa.</figcaption></figure>
        <ul class="space-y-3 text-left">
          <li><a class="underline text-red-700" href="/desentupidora-24-horas-em-curitiba">Desentupidora 24 horas em Curitiba</a> — plantão todos os dias, incluindo madrugada, domingo e feriado.</li>
          <li><a class="underline text-red-700" href="/desentupidora-urgente-em-curitiba">Desentupidora urgente em Curitiba</a> — esgoto voltando ou vaso transbordando: o que fazer agora.</li>
          <li><a class="underline text-red-700" href="/desentupidora-perto-de-mim-em-curitiba">Desentupidora perto de mim</a> — sede no CIC e atendimento em todos os bairros e na RMC.</li>
          <li><a class="underline text-red-700" href="/desentupidora-de-esgoto-em-curitiba">Desentupidora de esgoto em Curitiba</a> — esgoto voltando no ralo, na caixa de inspeção ou em vários pontos.</li>
          <li><a class="underline text-red-700" href="/desentupidora-de-vaso-sanitario-em-curitiba">Desentupidora de vaso sanitário em Curitiba</a> — vaso entupido ou transbordando, sem quebrar a louça.</li>
          <li><a class="underline text-red-700" href="/servicos/desentupimento-de-pia">Desentupidora de pia</a> — pia lenta, mau cheiro ou água parada por gordura.</li>
          <li><a class="underline text-red-700" href="/desentupidora-de-ralo-em-curitiba">Desentupidora de ralo em Curitiba</a> — ralo do banheiro, da área de serviço ou do quintal.</li>
          <li><a class="underline text-red-700" href="/desentupidora-de-caixa-de-gordura-em-curitiba">Desentupidora de caixa de gordura em Curitiba</a> — casa, restaurante ou condomínio.</li>
          <li><a class="underline text-red-700" href="/quanto-custa-desentupidora-em-curitiba">Quanto custa desentupidora em Curitiba?</a> — o que forma o orçamento, sem preço fixo inventado.</li>
          <li><a class="underline text-red-700" href="/desentupidora-de-coluna-predial-em-curitiba">Desentupidora de coluna predial em Curitiba</a> — retorno em vários apartamentos do prédio.</li>
          <li><a class="underline text-red-700" href="/desentupidora-para-condominio-em-curitiba">Desentupidora para condomínio em Curitiba</a> — área comum, coluna e caixa de gordura compartilhada.</li>
          <li><a class="underline text-red-700" href="/desentupidora-limpa-fossa-em-curitiba">Desentupidora limpa fossa em Curitiba</a> — fossa cheia e retorno de esgoto com caminhão auto vácuo.</li>
          <li><a class="underline text-red-700" href="/desentupidora-com-hidrojateamento-em-curitiba">Desentupidora com hidrojateamento em Curitiba</a> — obstrução pesada em rede, galeria e coluna predial.</li>
          ${LEVA15_HUBS.map(h => `<li><a class="underline text-red-700" href="/${h.slug}">${escapeHtml(h.h1)}</a> — ${escapeHtml(h.description)}</li>`).join('')}
          ${LEVA18_HUBS.map(h => `<li><a class="underline text-red-700" href="/${h.slug}">${escapeHtml(h.h1)}</a> — ${escapeHtml(h.description)}</li>`).join('')}
          ${LEVA20_HUBS.map(h => `<li><a class="underline text-red-700" href="/${h.slug}">${escapeHtml(h.h1)}</a> — ${escapeHtml(h.description)}</li>`).join('')}
          ${LEVA21_HUBS.map(h => `<li><a class="underline text-red-700" href="/${h.slug}">${escapeHtml(h.h1)}</a> — ${escapeHtml(h.description)}</li>`).join('')}
          ${LEVA23_HUBS.map(h => `<li><a class="underline text-red-700" href="/${h.slug}">${escapeHtml(h.h1)}</a> — ${escapeHtml(h.description)}</li>`).join('')}
          ${LEVA24_HUBS.map(h => `<li><a class="underline text-red-700" href="/${h.slug}">${escapeHtml(h.h1)}</a> — ${escapeHtml(h.description)}</li>`).join('')}
          <li><a class="underline text-red-700" href="/servicos/hidrojateamento">Hidrojateamento em Curitiba</a> — obstrução pesada em rede, galeria ou coluna predial.</li>
          <li><a class="underline text-red-700" href="/bairro/cidade-industrial-de-curitiba">Desentupidora no CIC</a> — a partir da sede, na Rua Luiz Maltaca, 36.</li>
          <li><a class="underline text-red-700" href="/mapa-do-site">Todos os bairros e cidades atendidos</a> — mapa completo de Curitiba e Região Metropolitana.</li>
        </ul>
        <h3 class="font-display text-2xl font-bold mt-10 mb-4">Perguntas de quem procura desentupidora em Curitiba</h3>
        <p class="mb-3"><strong>Preciso de desentupidora urgente: o que informo primeiro?</strong> O bairro, o que está entupido e se a água volta em mais de um ponto. Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966.</p>
        <p class="mb-3"><strong>A ADP é desentupidora 24 horas em Curitiba?</strong> Sim, atendimento 24 horas, todos os dias, em Curitiba e na Região Metropolitana.</p>
        <p><strong>Quanto custa uma desentupidora em Curitiba?</strong> Não publicamos preço fixo: depende do ponto, do acesso e do equipamento. A equipe avalia no local e informa o orçamento antes da execução.</p>
      </div>
    </section>
    ${getContactFormHtml('Curitiba')}
  </main>
  ${getFooterHtml()}
`;

const renderedHome = buildPage('/', homeSeo, homeBodyHtml);
fs.writeFileSync(path.join(DIST_DIR, 'index.html'), renderedHome, 'utf-8');


// ==================== GENERATE SERVICES ====================
console.log(' - Renderizando Serviços Individuais e Técnico...');
SERVICES_DETAILED.forEach(service => {
  const servicePath = `/servicos/${service.id}`;
  const serviceTitle = `${service.title} Curitiba | ADP Desentupidora 24h`;
  const serviceDesc = `Serviço tático de ${service.title.toLowerCase()} em Curitiba. Atendimento imediato 24h comercial, residencial e industrial. Preço fixado no local.`;
  
  const serviceSeo = {
    title: serviceTitle,
    description: serviceDesc,
    structuredData: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": service.title,
        "description": service.desc,
        "serviceType": service.title,
        "provider": {
          "@type": "LocalBusiness",
          "name": "ADP Desentupidora",
          "telephone": COMPANY_PHONE
        }
      }
    ]
  };

  const serviceBodyHtml = `
    ${getHeaderHtml()}
    <main class="overflow-x-hidden pt-24 bg-white">
      <section class="bg-dark text-white py-24 text-center">
        <div class="container mx-auto px-4 max-w-4xl">
          <span class="bg-primary/20 text-primary border border-primary/30 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Manutenção Profissional</span>
          <h1 class="text-5xl md:text-6xl font-display font-black tracking-tighter mb-6 uppercase">${service.title}</h1>
          <p class="text-xl text-gray-300 mb-8 font-light">${service.desc}</p>
          <a href="tel:${COMPANY_PHONE.replace(/\D/g, '')}" class="bg-red-600 text-white font-black px-10 py-5 rounded-2xl shadow-xl uppercase text-sm">Chamar Técnico 24h</a>
        </div>
      </section>
      
      <section class="py-20 bg-white">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-3xl font-display font-bold mb-6">Especificação Técnica do Serviço</h2>
          <p class="text-gray-700 leading-relaxed mb-6 font-light">Nossos serviços de <strong>${service.title}</strong> são pautados pelo compromisso ambiental e rigor operacional. Utilizamos as ferramentas mais seguras que preservam os canos sem quebrar o encanamento, removendo o lodo, gordura sólida acumulada e bloqueios com total rapidez.</p>
          <p class="text-gray-700 leading-relaxed font-light mb-6">As causas mais comuns para este entupimento são o acúmulo de gordura que solidifica nas paredes do encanamento, descarte de resíduos de higiene inadequados nos vasos, ou obstruções provocadas por raízes ou detritos de construções. Nossas máquinas rotativas executam raspagem em curvas severas sem causar rachaduras.</p>
        </div>
      </section>
      
      ${service.id === 'desentupimento-de-esgoto' ? `
      <div class="site-container py-8"><section id="esgoto-em-condominio" aria-labelledby="esgoto-em-condominio-titulo" class="scroll-mt-28 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7 space-y-3 text-slate-700 leading-relaxed">
                  <h2 id="esgoto-em-condominio-titulo" class="font-display font-extrabold text-xl text-slate-900 sm:text-2xl">Esgoto voltando no apartamento: o que informar ao síndico?</h2>
                  <p>Se a água volta em um único ralo ou vaso, diga qual ponto foi afetado. Se aparece em mais de um ponto, em outros apartamentos ou na área comum, avise a administração: pode haver um trecho compartilhado envolvido. Nenhum desses sinais confirma a causa sem avaliação.</p>
                  <ol class="list-decimal pl-5 space-y-2">
                    <li>Anote quando começou, em quais andares foi percebido e se acontece mesmo sem usar água na unidade.</li>
                    <li>Evite usar os pontos afetados, mantenha pessoas e animais longe da água contaminada e não abra tampas de inspeção.</li>
                    <li>Se o esgoto estiver extravasando de uma tampa na rua, avise a concessionária. Se a ocorrência estiver dentro do imóvel, informe o bairro e os pontos afetados no pedido de avaliação à equipe.</li>
                  </ol>
                </section></div>
      ` : ''}
      ${service.id === 'limpeza-de-caixa-de-gordura' ? `
      <div class="site-container py-8">
                <section id="pia-ou-caixa-de-gordura" aria-labelledby="triagem-caixa-titulo" class="scroll-mt-28 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7 space-y-3 text-slate-700 leading-relaxed">
                  <h2 id="triagem-caixa-titulo" class="font-display font-extrabold text-xl text-slate-900 sm:text-2xl">Pia lenta ou caixa de gordura cheia?</h2>
                  <p>Se só a pia da cozinha demora a escoar, o problema pode estar no sifão, no ramal da pia ou na caixa de gordura. Se a água também volta em outros pontos ou a cozinha vizinha percebe o mesmo problema, informe isso no primeiro contato: pode ser um trecho compartilhado. Mau cheiro sozinho não identifica a causa.</p>
                  <p>Se houver retorno de água, pause o uso dos pontos afetados. Não despeje óleo na pia nem tente abrir caixa compartilhada. Em restaurante ou condomínio de Curitiba, informe o bairro, por onde a equipe pode entrar e se o acesso à caixa depende de chave ou liberação da administração.</p>
                  <p>Veja também: <a href="/servicos/desentupimento-de-pia" class="text-red-700 underline">desentupimento de pia</a>, <a href="/servicos/desentupimento-de-esgoto" class="text-red-700 underline">avaliação da rede de esgoto</a> e <a href="https://www.sanepar.com.br/informacoes-e-orientacoes" class="text-red-700 underline">orientações da Sanepar</a>.</p>
                </section>
      </div>
      ` : ''}
      ${getContactFormHtml(service.title)}
    </main>
    ${getFooterHtml()}
  `;

  const renderedService = buildPage(servicePath, serviceSeo, serviceBodyHtml);
  saveFile(`servicos/${service.id}`, renderedService);
});


// ==================== GENERATE HIDROJATEAMENTO (/servicos/hidrojateamento) ====================
console.log(' - Renderizando Hidrojateamento...');
const hydroSeo = {
  title: "Hidrojateamento Curitiba 24h | Desentupimento de Alta Pressão",
  description: "Equipamentos industriais táticos de hidrojateamento para redes de esgoto, galerias pluviais e colunas prediais. Atendimento 24h em Curitiba e Região.",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": "Hidrojateamento de Alta Pressão",
      "name": "Serviço de Hidrojateamento Curitiba",
      "description": "Limpeza técnica profunda, desobstrução de encanamentos com hidrojateamento de alta pressão.",
      "provider": {
        "@type": "LocalBusiness",
        "name": "ADP Desentupidora",
        "telephone": COMPANY_PHONE
      }
    }
  ]
};

const hydroBodyHtml = `
  ${getHeaderHtml()}
  <main class="overflow-x-hidden pt-24 bg-white">
    <section class="bg-primary text-white py-24 text-center">
      <div class="container mx-auto px-4 max-w-4xl">
        <h1 class="text-5xl font-display font-black uppercase mb-4">Hidrojateamento profissional</h1>
        <p class="text-xl opacity-90 font-light">A solução definitiva para obstruções pesadas em redes industriais, prediais e comerciais.</p>
      </div>
    </section>
    <section class="py-20">
      <div class="container mx-auto px-4 max-w-4xl">
        <h2 class="text-3xl font-display font-bold mb-6">Tecnologia por Trás da Alta Pressão</h2>
        <p class="text-gray-700 font-light leading-relaxed mb-6">Utilizando bombas pressurizadas de 5.000 a 25.000 PSI, pulverizamos pedras de gordura e resíduos cimentícios com total eficiência, desobstruindo galerias completas sem quebras.</p>
      </div>
    </section>
    ${getContactFormHtml('Hidrojateamento')}
  </main>
  ${getFooterHtml()}
`;
saveFile('servicos/hidrojateamento', buildPage('/servicos/hidrojateamento', hydroSeo, hydroBodyHtml));


// ==================== GENERATE LIMPEZA DE FOSSA (/servicos/limpeza-de-fossa) ====================
console.log(' - Renderizando Limpeza de Fossa...');
const fossaSeo = {
  title: "Limpeza de Fossa Séptica 24h - ADP Desentupidora Curitiba",
  description: "Esgotamento e limpeza profissional de fossas sépticas com caminhão vácuo em Curitiba e Região Metropolitana. Descarte certificado na Sanepar.",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": "Limpeza de Fossa Séptica",
      "name": "Serviço de Limpa Fossa Curitiba",
      "provider": {
        "@type": "LocalBusiness",
        "name": "ADP Desentupidora",
        "telephone": COMPANY_PHONE
      }
    }
  ]
};

const fossaBodyHtml = `
  ${getHeaderHtml()}
  <main class="overflow-x-hidden pt-24 bg-white">
    <section class="bg-dark text-white py-24 text-center">
      <div class="container mx-auto px-4 max-w-4xl">
        <h1 class="text-5xl font-display font-black uppercase mb-4">Limpeza de Fossa Séptica</h1>
        <p class="text-xl opacity-80 font-light">Esgotamento completo de efluentes com caminhões táticos de auto vácuo e descarte em ETE certificadas.</p>
      </div>
    </section>
    ${getContactFormHtml('Limpeza de Fossa')}
  </main>
  ${getFooterHtml()}
`;
saveFile('servicos/limpeza-de-fossa', buildPage('/servicos/limpeza-de-fossa', fossaSeo, fossaBodyHtml));


// ==================== GENERATE FAQ (/faq) ====================
console.log(' - Renderizando FAQ (/faq)...');
const faqSeo = {
  title: "Perguntas Frequentes (FAQ) - Guia Completo ADP Desentupidora",
  description: "Tire suas dúvidas sobre serviços de desentupimento em Curitiba, preços, formas de pagamento, e responsabilidade civil em condomínios comerciais e residenciais.",
  structuredData: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage"
    }
  ]
};

const faqBodyHtml = `
  ${getHeaderHtml()}
  <main class="overflow-x-hidden pt-24 bg-white">
    <section class="bg-dark text-white py-20 text-center">
      <div class="container mx-auto px-4 max-w-4xl">
        <h1 class="text-4xl md:text-5xl font-display font-black uppercase mb-4">Dúvidas Técnicas e FAQ</h1>
        <p class="text-lg text-gray-300 font-light">Entenda o funcionamento de orçamentos, garantias, e especificações de saneamento da ADP</p>
      </div>
    </section>
    ${getContactFormHtml('Auxílio FAQ')}
  </main>
  ${getFooterHtml()}
`;
saveFile('faq', buildPage('/faq', faqSeo, faqBodyHtml));


// ==================== GENERATE GLOSSARIO (/glossario) ====================
console.log(' - Renderizando Glossário (/glossario)...');
const glossSeo = {
  title: "Glossário e Termos Técnicos | ADP Desentupidora",
  description: "Entenda os principais termos de saneamento, desentupimento, hidrojateamento e esgotamento de fossas. Guia explicativo completo da ADP Curitiba."
};
const glossBodyHtml = `
  ${getHeaderHtml()}
  <main class="overflow-x-hidden pt-24 bg-lightGray">
    <section class="bg-dark text-white py-20 text-center">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-display font-black uppercase mb-4">Glossário de Saneamento</h1>
        <p class="text-gray-300">Entenda os termos técnicos aplicados pela equipe ADP no dia-a-dia</p>
      </div>
    </section>
    ${getContactFormHtml('Termos Técnicos')}
  </main>
  ${getFooterHtml()}
`;
saveFile('glossario', buildPage('/glossario', glossSeo, glossBodyHtml));


// ==================== GENERATE SITEMAP PAGE (/mapa-do-site) ====================
console.log(' - Renderizando Mapa do Site (/mapa-do-site)...');
const mapSeo = {
  title: "Mapa do Site | ADP Desentupidora Curitiba",
  description: "Navegue de forma clara pelas cidades, bairros e serviços integrados oferecidos pela ADP Saneamento no Paraná."
};
const mapBodyHtml = `
  ${getHeaderHtml()}
  <main class="overflow-x-hidden pt-24 bg-white">
    <section class="bg-dark text-white py-20 text-center">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-display font-black uppercase mb-4">Mapa de Páginas do Site</h1>
        <p class="text-gray-300">Encontre todas as localidades atendidas em Curitiba e Região Metropolitana</p>
      </div>
    </section>
    <section class="py-10"><div class="container mx-auto px-4 max-w-5xl"><h2 class="text-2xl font-bold mb-4">Guias de desentupimento</h2><ul class="space-y-3">${LEVA15_HUBS.map(h => `<li><a class="underline text-red-700" href="/${h.slug}">${escapeHtml(h.h1)}</a> — ${escapeHtml(h.description)}</li>`).join('')}${LEVA18_HUBS.map(h => `<li><a class="underline text-red-700" href="/${h.slug}">${escapeHtml(h.h1)}</a> — ${escapeHtml(h.description)}</li>`).join('')}${LEVA20_HUBS.map(h => `<li><a class="underline text-red-700" href="/${h.slug}">${escapeHtml(h.h1)}</a> — ${escapeHtml(h.description)}</li>`).join('')}${LEVA21_HUBS.map(h => `<li><a class="underline text-red-700" href="/${h.slug}">${escapeHtml(h.h1)}</a> — ${escapeHtml(h.description)}</li>`).join('')}${LEVA23_HUBS.map(h => `<li><a class="underline text-red-700" href="/${h.slug}">${escapeHtml(h.h1)}</a> — ${escapeHtml(h.description)}</li>`).join('')}${LEVA24_HUBS.map(h => `<li><a class="underline text-red-700" href="/${h.slug}">${escapeHtml(h.h1)}</a> — ${escapeHtml(h.description)}</li>`).join('')}</ul><a class="underline text-red-700" href="/bairro/capao-raso">Desentupidora no Capão Raso</a> · <a class="underline text-red-700" href="/bairro/hauer">Desentupidora no Hauer</a> · <a class="underline text-red-700" href="/bairro/novo-mundo">Desentupidora no Novo Mundo</a> · <a class="underline text-red-700" href="/bairro/fazendinha">Desentupidora no Fazendinha</a> · <a class="underline text-red-700" href="/cidade/campo-largo">Desentupidora em Campo Largo</a> · <a class="underline text-red-700" href="/bairro/santa-quiteria">Desentupidora no Santa Quitéria</a> · <a class="underline text-red-700" href="/cidade/fazenda-rio-grande">Desentupidora em Fazenda Rio Grande</a> · <a class="underline text-red-700" href="/bairro/orleans">Desentupidora no Orleans</a> · <a class="underline text-red-700" href="/cidade/quatro-barras">Desentupidora em Quatro Barras</a> · <a class="underline text-red-700" href="/bairro/vista-alegre">Desentupidora no Vista Alegre</a> · <a class="underline text-red-700" href="/cidade/campina-grande-do-sul">Desentupidora em Campina Grande do Sul</a></div></section>
  </main>
  ${getFooterHtml()}
`;
saveFile('mapa-do-site', buildPage('/mapa-do-site', mapSeo, mapBodyHtml));


// ==================== GENERATE LEGACY FILE (/desentupidora.html) ====================
console.log(' - Renderizando Arquivo Legado (/desentupidora.html)...');
const legacySeo = {
  title: "Desentupidora em Curitiba de Plantão | ADP",
  description: "Atendimento imediato e emergencial de desentupimento com preços imbatíveis táticos. Ligue agora mesmo 24 horas por dia."
};
saveFile('desentupidora', buildPage('/desentupidora.html', legacySeo, fossaBodyHtml));
fs.writeFileSync(path.join(DIST_DIR, 'desentupidora.html'), buildPage('/desentupidora.html', legacySeo, fossaBodyHtml), 'utf-8');

// Preserve social metadata for this existing application route too.
saveFile('galeria-ia', buildPage('/galeria-ia', { title: 'Galeria ADP | ADP Desentupidora Curitiba', description: 'Galeria da ADP Desentupidora Curitiba. Atendimento 24h em Curitiba e Região Metropolitana.' }, `${getHeaderHtml()}<main class="py-24 site-container"><h1>Galeria ADP</h1><p>ADP Desentupidora Curitiba e Região Metropolitana.</p></main>${getFooterHtml()}`));



// Guias únicos por bairro (rotação: Portão, Boqueirão, Sítio Cercado 11/12; Pinheirinho, Cajuru, Campo Comprido 12/12)
const BAIRRO_GUIA = {
  ...LEVA7_BAIRROS,
  ...LEVA15_BAIRROS,
  ...LEVA18_BAIRROS,
  ...LEVA20_BAIRROS,
  ...LEVA21_BAIRROS,
  ...LEVA23_BAIRROS,
  ...LEVA24_BAIRROS,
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
const CIDADE_GUIA = {
  ...LEVA7_CIDADES,
  ...LEVA9_CIDADES,
  ...LEVA20_CIDADES,
  ...LEVA21_CIDADES,
  ...LEVA23_CIDADES,
  ...LEVA24_CIDADES,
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

const linksLeva7 = `<p class="mb-4">Guias: <a class="underline text-red-700" href="/${CAIXA}">caixa de inspeção</a> e <a class="underline text-red-700" href="/${PLUVIAL}">rede pluvial</a>.</p>`;
const bairroGuiaHtml = (slug, bairroName, img) => {
  const g = BAIRRO_GUIA[slug];
  if (!g) return '';
  return `<section class="py-10 bg-white"><div class="container mx-auto px-4 max-w-5xl"><h2 class="font-bold text-2xl mb-3">${g.titulo}</h2>${g.paragrafos.map(p => `<p class="mb-3 text-gray-700 leading-relaxed">${p}</p>`).join('')}<figure class="my-6"><img src="${img}" alt="Foto de desentupidora ADP atendendo no ${bairroName}, Curitiba" width="1200" height="800" loading="lazy" style="width:100%;height:auto;border-radius:1rem"><figcaption class="text-sm text-gray-500 mt-2">ADP Desentupidora — Rua Luiz Maltaca, 36, no CIC, Curitiba-PR · Telefone 24h (41) 3345-1194 · WhatsApp (41) 98517-1966. Imagem ilustrativa.</figcaption></figure><p class="mb-3">Veja também: <a class="underline text-red-700" href="/desentupidora-24-horas-em-curitiba">desentupidora 24 horas em Curitiba</a>, <a class="underline text-red-700" href="/desentupidora-urgente-em-curitiba">desentupidora urgente</a> e <a class="underline text-red-700" href="/desentupidora-perto-de-mim-em-curitiba">desentupidora perto de mim</a>, <a class="underline text-red-700" href="/desentupidora-de-esgoto-em-curitiba">desentupidora de esgoto</a>, <a class="underline text-red-700" href="/desentupidora-de-vaso-sanitario-em-curitiba">desentupidora de vaso sanitário</a> e <a class="underline text-red-700" href="/desentupidora-de-ralo-em-curitiba">desentupidora de ralo</a>.</p>${LEVA7_BAIRROS[slug] ? linksLeva7 : ''}${slug === 'capao-raso' ? `<p>Guias: ${LEVA15_HUBS.map(h => `<a class="underline" href="/${h.slug}">${escapeHtml(h.h1)}</a>`).join(' · ')}.</p><p>Referências: <a class="underline" href="${g.source[1]}">${escapeHtml(g.source[0])}</a> · <a class="underline" href="${g.terminalSource[1]}">${escapeHtml(g.terminalSource[0])}</a>.</p>` : ''}${g.faq.map(([q, a]) => `<p class="mb-3"><strong>${q}</strong> ${a}</p>`).join('')}</div></section>`;
};

// ==================== GENERATE ALL BAIRROS (/bairro/:slug) ====================
console.log(` - Cooperando com ${BAIRROS.length} bairros para geração de páginas de SEO Local...`);
BAIRROS.forEach(bairroName => {
  const slug = slugify(bairroName);
  const path = `/bairro/${slug}`;
  const title = `Desentupidora no ${bairroName} | ADP Desentupidora Curitiba 24h`;
  const desc = `Desentupidora no ${bairroName}, Curitiba: desentupimento Serviços de esgoto, pia, ralo, vaso sanitário e limpeza de fossa. Ligue (41) 3345-1194.`;

  const structuredLocal = slug === "capao-raso" ? { "@context": "https://schema.org", "@type": "Service", "@id": `${COMPANY_SITE}${path}#service`, "name": "Desentupidora no Capão Raso", "url": `${COMPANY_SITE}${path}`, "provider": { "@type": "LocalBusiness", "@id": `${COMPANY_SITE}/#organization`, "name": "ADP Desentupidora", "url": COMPANY_SITE, "telephone": COMPANY_PHONE, "address": { "@type": "PostalAddress", "streetAddress": "Rua Luiz Maltaca, 36 - CIC", "addressLocality": "Curitiba", "addressRegion": "PR", "addressCountry": "BR" } }, "areaServed": { "@type": "Place", "name": "Capão Raso, Curitiba" } } : {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${COMPANY_SITE}${path}#localbusiness`,
    "name": `ADP Desentupidora ${bairroName}`,
    "url": `${COMPANY_SITE}${path}`,
    "telephone": COMPANY_PHONE,
    "logo": "https://img.desentopeadp.com.br/adp-desentupidora.webp",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Curitiba",
      "addressRegion": "PR",
      "addressCountry": "BR"
    },
    "description": `Serviços profissionais e emergenciais de desentupimento 24 horas no bairro ${bairroName}, Curitiba.`,
    "areaServed": {
      "@type": "Neighborhood",
      "name": bairroName
    }
  };

  const bodyHtml = `
    ${getHeaderHtml()}
    <main class="bg-lightGray min-h-screen pt-24">
      <!-- Hero Bairro -->
      <section class="bg-indigo-950 text-white py-24 relative overflow-hidden">
        <div class="container mx-auto px-4 relative z-10 text-center lg:text-left max-w-5xl flex flex-col lg:flex-row items-center gap-10">
          <div>
            <span class="bg-primary/20 text-primary border border-primary/30 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-4">Saneamento Técnico em Curitiba</span>
            <h1 class="text-4xl md:text-6xl font-display font-black tracking-tighter mb-4 uppercase">Desentupidora no <br/><span class="text-primary">${bairroName}</span> 24h</h1>
            <p class="text-lg text-gray-300 mb-8 max-w-xl font-light">Informe o endereço no <strong>${bairroName}</strong> e os pontos afetados para consultar disponibilidade e orçamento com a ADP.</p>
            <div class="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a href="tel:${COMPANY_PHONE.replace(/\D/g, '')}" class="bg-red-600 text-white font-black px-8 py-4 rounded-xl text-xs uppercase shadow-lg">Ligar Agora</a>
              <a href="#contato" class="bg-white/10 text-white border border-white/20 font-black px-8 py-4 rounded-xl text-xs uppercase hover:bg-white/20 transition-all">Consultar orçamento</a>
            </div>
          </div>
          <figure class="w-full max-w-md"><img src="${['/images/adp-local-caminhao-adp.webp','/images/adp-local-vaso.webp','/images/adp-local-atendimento-regional.webp','/images/adp-local-equipe-sabara.webp','/images/adp-local-ralo-sabara.webp','/images/adp-local-rede-cic.webp'][slug.length % 6]}" alt="Desentupidora ADP atendendo no ${bairroName}, Curitiba" width="1200" height="800" loading="lazy" class="w-full h-auto object-cover rounded-2xl shadow-xl" /><figcaption class="text-xs text-gray-300 mt-2">ADP Desentupidora — Rua Luiz Maltaca, 36, no CIC, Curitiba-PR · (41) 3345-1194 · WhatsApp (41) 98517-1966. Imagem ilustrativa.</figcaption></figure>
        </div>
      </section>

      <!-- Grid Bairro -->
      <section class="py-20 bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="grid md:grid-cols-3 gap-8">
            <div class="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <h3 class="font-bold text-xl mb-4">Emergência 24h em ${bairroName}</h3>
              <p class="text-sm text-gray-500 font-light leading-relaxed">Informe o endereço e a urgência para a central confirmar a disponibilidade e a previsão de atendimento.</p>
            </div>
            <div class="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <h3 class="font-bold text-xl mb-4">Tecnologia Especializada</h3>
              <p class="text-sm text-gray-500 font-light leading-relaxed font-sans">Aplicamos máquinas com cabos rotatitvos de aço flexível e hidrojato de alta pressão, removendo a sujeira sem romper a parede do tubo.</p>
            </div>
            <div class="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <h3 class="font-bold text-xl mb-4">Condições do serviço</h3>
              <p class="text-sm text-gray-500 font-light leading-relaxed">Antes de autorizar, confirme por escrito o que está incluído no orçamento e as condições do serviço.</p>
            </div>
          </div>
        </div>
      </section>

      ${bairroGuiaHtml(slug, bairroName, ['/images/adp-local-caminhao-adp.webp','/images/adp-local-vaso.webp','/images/adp-local-atendimento-regional.webp','/images/adp-local-equipe-sabara.webp','/images/adp-local-ralo-sabara.webp','/images/adp-local-rede-cic.webp'][slug.length % 6])}
      ${slug === "cidade-industrial-de-curitiba" ? `
      <section id="orientacao-cic" class="py-10 bg-white"><div class="container mx-auto px-4 max-w-5xl"><h2 class="font-bold text-2xl mb-3">Antes de pedir atendimento no CIC</h2><p class="mb-3">Se o retorno de água aparece em dois ou mais pontos, como ralo e vaso, informe isso à equipe em vez de pedir apenas a desobstrução de uma peça. Em galpões e condomínios da Cidade Industrial de Curitiba (CIC), mande o endereço completo, o ponto de acesso para a equipe e diga se há caixa de inspeção acessível, sem abrir tampas pesadas.</p><p><a class="underline" href="/servicos/desentupimento-de-esgoto">Consulte o serviço de desentupimento de esgoto</a>.</p></div></section>
      ` : ""}
      ${getContactFormHtml(bairroName)}
    </main>
    ${getFooterHtml()}
  `;

  saveFile(`bairro/${slug}`, buildPage(path, { title, description: desc, structuredData: BAIRRO_GUIA[slug] ? [structuredLocal, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: BAIRRO_GUIA[slug].faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : [structuredLocal] }, bodyHtml));
});


// ==================== GENERATE ALL CIDADES (/cidade/:slug) ====================
console.log(` - Cooperando com ${CIDADES_RMC.length} cidades de RMC para geração de páginas de SEO Local...`);
CIDADES_RMC.forEach(cidadeName => {
  const slug = slugify(cidadeName);
  const path = `/cidade/${slug}`;
  const title = `Desentupidora em ${cidadeName} 24h | Atendimento Emergencial em ${cidadeName}`;
  const desc = `Serviços profissionais e emergenciais de desentupimento, hidrojateamento e limpeza de fossa em ${cidadeName}-PR. Unidade tática de plantão 24h. Ligue (41) 3345-1194.`;

  const structuredLocal = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${COMPANY_SITE}${path}#localbusiness`,
    "name": `ADP Desentupidora ${cidadeName}`,
    "url": `${COMPANY_SITE}${path}`,
    "telephone": COMPANY_PHONE,
    "logo": "https://img.desentopeadp.com.br/adp-desentupidora.webp",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Rua Luiz Maltaca, 36 - CIC",
      "addressLocality": "Curitiba",
      "addressRegion": "PR",
      "addressCountry": "BR"
    },
    "description": `Serviços profissionais e emergenciais de desentupimento e limpa fossa em ${cidadeName}, Paraná.`,
    "areaServed": {
      "@type": "City",
      "name": cidadeName
    }
  };

  const bodyHtml = `
    ${getHeaderHtml()}
    <main class="bg-lightGray min-h-screen pt-24">
      <!-- Hero Cidade -->
      <section class="bg-indigo-950 text-white py-24 relative overflow-hidden">
        <div class="container mx-auto px-4 relative z-10 text-center lg:text-left max-w-5xl flex flex-col lg:flex-row items-center gap-10">
          <div>
            <span class="bg-primary/20 text-primary border border-primary/30 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-4">Saneamento em Curitiba e RMC</span>
            <h1 class="text-4xl md:text-6xl font-display font-black tracking-tighter mb-4 uppercase">Desentupidora em <br/><span class="text-primary">${cidadeName}</span> 24h</h1>
            <p class="text-lg text-gray-300 mb-8 max-w-xl font-light">Dispomos de unidades móveis de efluentes estrategicamente localizadas prontas para atender residências e indústrias em <strong>${cidadeName}</strong>.</p>
            <div class="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a href="tel:${COMPANY_PHONE.replace(/\D/g, '')}" class="bg-red-600 text-white font-black px-8 py-4 rounded-xl text-xs uppercase shadow-lg">Ligar Agora</a>
              <a href="#contato" class="bg-white/10 text-white border border-white/20 font-black px-8 py-4 rounded-xl text-xs uppercase hover:bg-white/20 transition-all">Orçamento Sem Taxas</a>
            </div>
          </div>
          <figure class="w-full max-w-md"><img src="${['/images/adp-local-caminhao-adp.webp','/images/adp-local-vaso.webp','/images/adp-local-atendimento-regional.webp','/images/adp-local-equipe-sabara.webp','/images/adp-local-ralo-sabara.webp','/images/adp-local-rede-cic.webp'][slug.length % 6]}" alt="Desentupidora ADP atendendo em ${cidadeName}" width="1200" height="800" loading="lazy" class="w-full h-auto object-cover rounded-2xl shadow-xl" /><figcaption class="text-xs text-gray-300 mt-2">ADP Desentupidora — Rua Luiz Maltaca, 36, no CIC, Curitiba-PR · (41) 3345-1194 · WhatsApp (41) 98517-1966. Imagem ilustrativa.</figcaption></figure>
        </div>
      </section>

      <!-- Grid Cidade -->
      <section class="py-20 bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="grid md:grid-cols-3 gap-8">
            <div class="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <h3 class="font-bold text-xl mb-4">Esgotamento Completo</h3>
              <p class="text-sm text-gray-500 font-light leading-relaxed">Caminhões auto vácuo de grande porte para limpeza de fossas e caixas de gordura de condomínios residenciais e comerciais em ${cidadeName}.</p>
            </div>
            <div class="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <h3 class="font-bold text-xl mb-4">Tecnologia Avançada</h3>
              <p class="text-sm text-gray-500 font-light leading-relaxed font-sans">Nossos bicos técnicos e maquinários eletrônicos removem incrustações históricas no encanamento, sem necessitar quebrar calçadas em ${cidadeName}.</p>
            </div>
            <div class="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <h3 class="font-bold text-xl mb-4">Certificação Sanepar</h3>
              <p class="text-sm text-gray-500 font-light leading-relaxed">Atuamos em total conformidade socioambiental, gerando manifestos de descarte fidedignos em ETE registradas da Sanepar.</p>
            </div>
          </div>
        </div>
      </section>

      ${CIDADE_GUIA[slug] ? `<section class="py-10 bg-white"><div class="container mx-auto px-4 max-w-5xl"><h2 class="font-bold text-2xl mb-3">${CIDADE_GUIA[slug].titulo}</h2>${CIDADE_GUIA[slug].paragrafos.map(p => `<p class="mb-3 text-gray-700 leading-relaxed">${p}</p>`).join('')}<figure class="my-6"><img src="${['/images/adp-local-caminhao-adp.webp','/images/adp-local-vaso.webp','/images/adp-local-atendimento-regional.webp','/images/adp-local-equipe-sabara.webp','/images/adp-local-ralo-sabara.webp','/images/adp-local-rede-cic.webp'][slug.length % 6]}" alt="Foto de desentupidora ADP atendendo em ${cidadeName}" width="1200" height="800" loading="lazy" style="width:100%;height:auto;border-radius:1rem"><figcaption class="text-sm text-gray-500 mt-2">ADP Desentupidora — Rua Luiz Maltaca, 36, no CIC, Curitiba-PR · Telefone 24h (41) 3345-1194 · WhatsApp (41) 98517-1966. Imagem ilustrativa.</figcaption></figure><p class="mb-3">Veja também: <a class="underline text-red-700" href="/desentupidora-24-horas-em-curitiba">desentupidora 24 horas em Curitiba</a>, <a class="underline text-red-700" href="/desentupidora-de-coluna-predial-em-curitiba">desentupidora de coluna predial</a> e <a class="underline text-red-700" href="/desentupidora-para-condominio-em-curitiba">desentupidora para condomínio</a>.</p>${LEVA7_CIDADES[slug] ? linksLeva7 : ''}${LEVA9_CIDADES[slug] ? `<p class="mb-3">Veja também: <a class="underline text-red-700" href="/${PIA}">guia para pia entupida</a>.</p>` : ''}${CIDADE_GUIA[slug].faq.map(([q, a]) => `<p class="mb-3"><strong>${q}</strong> ${a}</p>`).join('')}</div></section>` : ''}
      ${getContactFormHtml(cidadeName)}
    </main>
    ${getFooterHtml()}
  `;

  saveFile(`cidade/${slug}`, buildPage(path, { title, description: desc, structuredData: CIDADE_GUIA[slug] ? [structuredLocal, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: CIDADE_GUIA[slug].faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : [structuredLocal] }, bodyHtml));
});


// ==================== GENERATE HUBS DESENTUPIDORA ====================
console.log(' - Renderizando hubs de desentupidora (24h, urgente, perto de mim, esgoto, vaso sanitário, ralo, caixa de gordura, preço/orçamento, coluna predial, condomínio)...');
const HUBS_DESENTUPIDORA = [
  ...LEVA7_HUBS,
  ...LEVA9_HUBS,
  ...LEVA15_HUBS,
  ...LEVA18_HUBS,
  ...LEVA20_HUBS,
  ...LEVA21_HUBS,
  ...LEVA23_HUBS,
  ...LEVA24_HUBS,
  {
    slug: 'desentupidora-24-horas-em-curitiba',
    title: 'Desentupidora 24 Horas em Curitiba | ADP Desentupidora',
    description: 'Desentupidora 24 horas em Curitiba e Região Metropolitana: esgoto, pia, ralo, vaso sanitário e caixa de gordura. Ligue (41) 3345-1194 ou WhatsApp (41) 98517-1966.',
    h1: 'Desentupidora 24 horas em Curitiba',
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

HUBS_DESENTUPIDORA.forEach(hub => {
  const hubPath = `/${hub.slug}`;
  const bodyHtml = `
    ${getHeaderHtml()}
    <main class="overflow-x-hidden pt-24 bg-white">
      <section class="py-20 bg-white"><div class="container mx-auto px-4 max-w-5xl">
        <p class="text-primary font-black text-[10px] uppercase tracking-widest mb-4">Outras pessoas pesquisaram</p>
        <h1 class="font-display text-4xl md:text-6xl font-black tracking-tighter mb-6" style="color:var(--adp-ink,#242822);font-family:'Barlow Condensed',sans-serif">${hub.h1}</h1>
        ${hub.intro.map(p => `<p class="text-gray-700 leading-relaxed mb-4 font-light">${p}</p>`).join('')}
        <div class="flex flex-wrap gap-4 my-8">
          <a href="tel:${COMPANY_PHONE.replace(/\D/g, '')}" class="bg-red-600 text-white font-black px-8 py-4 rounded-xl uppercase text-sm">Ligar ${COMPANY_PHONE}</a>
          <a href="https://wa.me/${COMPANY_WHATSAPP}" class="bg-green-500 text-white font-black px-8 py-4 rounded-xl uppercase text-sm">WhatsApp 24h</a>
        </div>
        <figure class="mb-10"><img src="${hub.image}" alt="${hub.imageAlt}" width="1200" height="800" loading="lazy" style="width:100%;height:auto;border-radius:1rem"><figcaption class="text-sm text-gray-500 mt-2">ADP Desentupidora — Rua Luiz Maltaca, 36, no CIC, Curitiba-PR · Telefone 24h (41) 3345-1194 · WhatsApp (41) 98517-1966. Imagem ilustrativa.</figcaption></figure>
        <h2 class="font-display text-3xl font-black mt-14 mb-6" style="color:var(--adp-ink,#242822);font-family:'Barlow Condensed',sans-serif">${hub.sinaisTitulo}</h2>
        ${hub.sinais.map(([t2, d]) => `<h3 class="font-display text-xl font-bold mt-6 mb-2" style="color:var(--adp-ink,#242822);font-family:'Barlow Condensed',sans-serif">${t2}</h3><p class="text-gray-700 leading-relaxed font-light">${d}</p>`).join('')}
        <h2 class="font-display text-3xl font-black mt-14 mb-6" style="color:var(--adp-ink,#242822);font-family:'Barlow Condensed',sans-serif">${hub.passosTitulo}</h2>
        <ol class="list-decimal pl-6 space-y-3 text-gray-700 leading-relaxed font-light">${hub.passos.map(p => `<li>${p}</li>`).join('')}</ol>
        <h2 class="font-display text-3xl font-black mt-14 mb-6" style="color:var(--adp-ink,#242822);font-family:'Barlow Condensed',sans-serif">Serviços de desentupidora em Curitiba</h2>
        <ul class="space-y-3">
          <li><a class="underline text-red-700" href="/servicos/desentupimento-de-esgoto">Desentupidora de esgoto</a> — retorno no ralo, na caixa de inspeção ou em vários pontos.</li>
          <li><a class="underline text-red-700" href="/servicos/desentupimento-de-vaso">Desentupidora de vaso sanitário</a> — sem quebrar a louça.</li>
          <li><a class="underline text-red-700" href="/servicos/desentupimento-de-pia">Desentupidora de pia</a> — gordura e restos de alimentos.</li>
          <li><a class="underline text-red-700" href="/servicos/desentupimento-de-ralo">Desentupidora de ralo</a> — banheiro, área de serviço ou quintal.</li>
          <li><a class="underline text-red-700" href="/servicos/limpeza-de-caixa-de-gordura">Limpeza de caixa de gordura</a> — casa, restaurante ou condomínio.</li>
          <li><a class="underline text-red-700" href="/servicos/video-inspecao">Vídeo inspeção</a> — avaliação da tubulação por câmera quando indicada.</li>
          <li><a class="underline text-red-700" href="/servicos/hidrojateamento">Hidrojateamento</a> — obstrução pesada em rede ou coluna predial.</li>
        </ul>
        <h2 class="font-display text-3xl font-black mt-14 mb-6" style="color:var(--adp-ink,#242822);font-family:'Barlow Condensed',sans-serif">Outras pessoas pesquisaram</h2>
        <ul class="space-y-3">
          ${HUBS_DESENTUPIDORA.filter(h => h.slug !== hub.slug).map(h => `<li><a class="underline text-red-700" href="/${h.slug}">${h.h1}</a></li>`).join('')}
          <li><a class="underline text-red-700" href="/bairro/cidade-industrial-de-curitiba">Desentupidora no CIC</a></li>
          <li><a class="underline text-red-700" href="/bairro/portao">Desentupidora no Portão</a></li>
          <li><a class="underline text-red-700" href="/bairro/boqueirao">Desentupidora no Boqueirão</a></li>
          <li><a class="underline text-red-700" href="/bairro/sitio-cercado">Desentupidora no Sítio Cercado</a></li>
          <li><a class="underline text-red-700" href="/bairro/pinheirinho">Desentupidora no Pinheirinho</a></li>
          <li><a class="underline text-red-700" href="/bairro/cajuru">Desentupidora no Cajuru</a></li>
          <li><a class="underline text-red-700" href="/bairro/campo-comprido">Desentupidora no Campo Comprido</a></li>
          <li><a class="underline text-red-700" href="/bairro/agua-verde">Desentupidora no Água Verde</a></li>
          <li><a class="underline text-red-700" href="/bairro/batel">Desentupidora no Batel</a></li>
          <li><a class="underline text-red-700" href="/bairro/centro">Desentupidora no Centro</a></li>
          <li><a class="underline text-red-700" href="/bairro/santa-felicidade">Desentupidora no Santa Felicidade</a></li>
          <li><a class="underline text-red-700" href="/bairro/cidade-industrial-de-curitiba">Desentupidora no CIC</a></li>
          <li><a class="underline text-red-700" href="/bairro/tatuquara">Desentupidora no Tatuquara</a></li>
          <li><a class="underline text-red-700" href="/bairro/uberaba">Desentupidora no Uberaba</a></li>
          <li><a class="underline text-red-700" href="/cidade/sao-jose-dos-pinhais">Desentupidora em São José dos Pinhais</a></li>
          <li><a class="underline text-red-700" href="/cidade/araucaria">Desentupidora em Araucária</a></li>
          <li><a class="underline text-red-700" href="/cidade/sao-jose-dos-pinhais">Desentupidora em São José dos Pinhais</a></li>
          <li><a class="underline text-red-700" href="/mapa-do-site">Todos os bairros e cidades atendidos</a></li>
        </ul>
        <h2 class="font-display text-3xl font-black mt-14 mb-6">Perguntas frequentes</h2>
        ${hub.source ? `<p class="my-6">Referência: <a class="underline text-red-700" href="${hub.source[1]}">${escapeHtml(hub.source[0])}</a>.</p>` : ""}
        ${hub.faq.map(([q, a]) => `<p class="mb-4"><strong>${q}</strong> ${a}</p>`).join('')}
      </div></section>
      ${getContactFormHtml('Curitiba')}
    </main>
    ${getFooterHtml()}
  `;
  saveFile(hub.slug, buildPage(hubPath, {
    title: hub.title, description: hub.description,
    structuredData: [
      { '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': `${COMPANY_SITE}/#organization`, name: 'ADP Desentupidora', url: (LEVA15_HUBS.some(h => h.slug === hub.slug) || LEVA18_HUBS.some(h => h.slug === hub.slug) || LEVA20_HUBS.some(h => h.slug === hub.slug) || LEVA21_HUBS.some(h => h.slug === hub.slug) || LEVA23_HUBS.some(h => h.slug === hub.slug) || LEVA24_HUBS.some(h => h.slug === hub.slug)) ? COMPANY_SITE : `${COMPANY_SITE}${hubPath}`, telephone: COMPANY_PHONE, address: { '@type': 'PostalAddress', streetAddress: 'Rua Luiz Maltaca, 36 - CIC', addressLocality: 'Curitiba', addressRegion: 'PR', addressCountry: 'BR' }, openingHours: 'Mo-Su 00:00-23:59' },
      ...((LEVA15_HUBS.some(h => h.slug === hub.slug) || LEVA18_HUBS.some(h => h.slug === hub.slug) || LEVA20_HUBS.some(h => h.slug === hub.slug) || LEVA21_HUBS.some(h => h.slug === hub.slug) || LEVA23_HUBS.some(h => h.slug === hub.slug) || LEVA24_HUBS.some(h => h.slug === hub.slug)) ? [{ '@context': 'https://schema.org', '@type': 'Service', '@id': `${COMPANY_SITE}${hubPath}#service`, name: hub.h1, description: hub.description, url: `${COMPANY_SITE}${hubPath}`, provider: { '@id': `${COMPANY_SITE}/#organization` }, areaServed: { '@type': 'City', name: 'Curitiba' } }] : []),
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: hub.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  }, bodyHtml));
});

// ==================== GENERATE SITEMAP.XML ====================
console.log(' - Gerando sitemap.xml automatizado com TODAS as URLs...');
let sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Paginas Estaticas -->
  <url><loc>${COMPANY_SITE}/</loc><priority>1.0</priority><lastmod>${LEVA24_DATE}</lastmod><changefreq>daily</changefreq></url>
  <url><loc>${COMPANY_SITE}/faq</loc><priority>0.8</priority><lastmod>2026-12-10</lastmod></url>
  <url><loc>${COMPANY_SITE}/glossario</loc><priority>0.8</priority><lastmod>2026-12-10</lastmod></url>
  <url><loc>${COMPANY_SITE}/mapa-do-site</loc><priority>0.7</priority><lastmod>${LEVA24_DATE}</lastmod></url>
  <url><loc>${COMPANY_SITE}/galeria-ia</loc><priority>0.7</priority><lastmod>2026-12-10</lastmod></url>

  <!-- Paginas de Servicos -->
`;

SERVICES_DETAILED.forEach(s => {
  sitemapXml += `  <url><loc>${COMPANY_SITE}/servicos/${s.id}</loc><priority>0.8</priority><lastmod>2026-12-10</lastmod></url>\n`;
});

sitemapXml += `\n  <!-- Hubs de desentupidora -->\n`;
HUBS_DESENTUPIDORA.forEach(h => {
  const hlm = LEVA24_HUBS.some(hub => hub.slug === h.slug) ? LEVA24_DATE : LEVA23_HUBS.some(hub => hub.slug === h.slug) ? LEVA23_DATE : LEVA21_HUBS.some(hub => hub.slug === h.slug) ? LEVA21_DATE : LEVA20_HUBS.some(hub => hub.slug === h.slug) ? LEVA20_DATE : LEVA18_HUBS.some(hub => hub.slug === h.slug) ? LEVA18_DATE : LEVA15_HUBS.some(hub => hub.slug === h.slug) ? LEVA15_DATE : h.slug === PIA ? LEVA9_DATE : LEVA7_HUBS.some(hub => hub.slug === h.slug) ? LEVA7_DATE : ['desentupidora-limpa-fossa-em-curitiba','desentupidora-com-hidrojateamento-em-curitiba'].includes(h.slug) ? '2026-12-15' : (['desentupidora-de-coluna-predial-em-curitiba','desentupidora-para-condominio-em-curitiba'].includes(h.slug) ? '2026-12-14' : (['desentupidora-de-caixa-de-gordura-em-curitiba','quanto-custa-desentupidora-em-curitiba'].includes(h.slug) ? '2026-12-13' : (['desentupidora-de-esgoto-em-curitiba','desentupidora-de-vaso-sanitario-em-curitiba','desentupidora-de-ralo-em-curitiba'].includes(h.slug) ? '2026-12-12' : '2026-12-11')));
  sitemapXml += `  <url><loc>${COMPANY_SITE}/${h.slug}</loc><priority>0.9</priority><lastmod>${hlm}</lastmod></url>\n`;
});

sitemapXml += `\n  <!-- Bairros de Curitiba -->\n`;
BAIRROS.forEach(b => {
  const lm = LEVA24_BAIRROS[slugify(b)] ? LEVA24_DATE : LEVA23_BAIRROS[slugify(b)] ? LEVA23_DATE : LEVA21_BAIRROS[slugify(b)] ? LEVA21_DATE : LEVA20_BAIRROS[slugify(b)] ? LEVA20_DATE : LEVA18_BAIRROS[slugify(b)] ? LEVA18_DATE : LEVA15_BAIRROS[slugify(b)] ? LEVA15_DATE : LEVA7_BAIRROS[slugify(b)] ? LEVA7_DATE : ['tatuquara','uberaba'].includes(slugify(b)) ? '2026-12-15' : (['santa-felicidade','cidade-industrial-de-curitiba'].includes(slugify(b)) ? '2026-12-14' : (['agua-verde','batel','centro'].includes(slugify(b)) ? '2026-12-13' : (['pinheirinho','cajuru','campo-comprido'].includes(slugify(b)) ? '2026-12-12' : (BAIRRO_GUIA[slugify(b)] ? '2026-12-11' : '2026-12-10'))));
  sitemapXml += `  <url><loc>${COMPANY_SITE}/bairro/${slugify(b)}</loc><priority>0.6</priority><lastmod>${lm}</lastmod></url>\n`;
});

sitemapXml += `\n  <!-- Cidades Regiao Metropolitana -->\n`;
CIDADES_RMC.forEach(c => {
  sitemapXml += `  <url><loc>${COMPANY_SITE}/cidade/${slugify(c)}</loc><priority>0.7</priority><lastmod>${LEVA24_CIDADES[slugify(c)] ? LEVA24_DATE : LEVA23_CIDADES[slugify(c)] ? LEVA23_DATE : LEVA21_CIDADES[slugify(c)] ? LEVA21_DATE : LEVA20_CIDADES[slugify(c)] ? LEVA20_DATE : LEVA9_CIDADES[slugify(c)] ? LEVA9_DATE : LEVA7_CIDADES[slugify(c)] ? LEVA7_DATE : slugify(c) === 'araucaria' ? '2026-12-15' : (CIDADE_GUIA[slugify(c)] ? '2026-12-14' : '2026-12-10')}</lastmod></url>\n`;
});

sitemapXml += `</urlset>\n`;

fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(path.join(ROOT_DIR, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');
console.log(` ✅ sitemap.xml gerado com sucesso contendo ${BAIRROS.length + CIDADES_RMC.length + SERVICES_DETAILED.length + HUBS_DESENTUPIDORA.length + 5} URLs!`);

console.log('✅ Pré-renderização e geração de páginas concluídas com absoluto sucesso!');
