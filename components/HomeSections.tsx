import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Phone, MapPin } from 'lucide-react';
import { LEVA15_HUBS } from '../data/leva15.js';
import { COMPANY_PHONE, COMPANY_WHATSAPP, COMPANY_ADDRESS, SERVICES_DETAILED, BAIRROS, CIDADES_RMC, slugify } from '../constants';

export const HeroSection = () => (
  <section className="adp-hero">
    <div className="site-container adp-hero-grid">
      <div className="adp-hero-copy">
        <p className="adp-eyebrow"><span className="adp-status-dot" /> Curitiba e Região Metropolitana</p>
        <h1>Entupiu?<br /><span>Chame a ADP.</span></h1>
        <p className="adp-hero-description">Desentupidora em Curitiba. Da pia de casa à rede da sua empresa, atendimento técnico para colocar tudo em ordem.</p>
        <div className="adp-actions">
          <a className="adp-button" href={`https://wa.me/${COMPANY_WHATSAPP}?text=${encodeURIComponent('Olá! Preciso de atendimento para desentupimento.')}`} target="_blank" rel="noopener noreferrer">Pedir atendimento <ArrowUpRight size={20} /></a>
          <a className="adp-phone-link" href={`tel:${COMPANY_PHONE.replace(/\D/g, '')}`}><Phone size={17} /> {COMPANY_PHONE}</a>
        </div>
        <p className="adp-hero-note">Desentupimento · Hidrojateamento · Limpeza de fossa</p>
      </div>
      <div className="adp-hero-visual">
        <img src="/images/instalacao-hidraulica-adp.webp" alt="Detalhe de tubulação e válvulas em uma instalação hidráulica" width="875" height="1167" fetchPriority="high" />
        <div className="adp-duty"><span>Plantão</span><strong>24<span>h</span></strong><span>Todos os dias</span></div>
        <div className="adp-image-label"><span>ADP / Saneamento e limpeza técnica</span><ArrowUpRight size={18} /></div>
      </div>
    </div>
    <div className="site-container adp-hero-bottom"><span>De Curitiba. Para Curitiba e região.</span><a href="#servicos">Encontre o serviço de que precisa <ArrowRight size={16} /></a></div>
  </section>
);

export const ServiceGrid = () => (
  <section id="servicos" className="adp-section adp-services">
    <div className="site-container">
      <div className="adp-section-heading"><div><p className="adp-eyebrow">01 / O que a gente resolve</p><h2>O problema muda.<br />O cuidado, não.</h2></div><p>Serviços para casas, comércios, condomínios e indústrias. Escolha abaixo e veja como podemos ajudar.</p></div>
      <div className="adp-service-list">{SERVICES_DETAILED.map((service, i) => <Link className="adp-service-row" key={service.id} to={`/servicos/${service.id}`}><span className="adp-index">{String(i + 1).padStart(2, '0')}</span><h3>{service.title}</h3><p>{service.desc}</p><ArrowUpRight size={24} aria-hidden="true" /></Link>)}</div>
    </div>
  </section>
);

export const InstitutionalSection = () => (
  <section id="empresa" className="adp-section adp-company"><div className="site-container adp-company-grid">
    <div><p className="adp-eyebrow">02 / Aqui em Curitiba</p><h2>Tem endereço.<br />Tem quem atenda.</h2><p className="adp-company-intro">A ADP tem sede no CIC e atende Curitiba e Região Metropolitana. Uma conversa direta para entender o problema e orientar o próximo passo.</p><address><MapPin size={19} />{COMPANY_ADDRESS}</address></div>
    <div className="adp-process"><p className="adp-eyebrow">Do primeiro contato ao serviço</p>{[
      ['Conte o que aconteceu', 'Informe o bairro e o que está entupido. Se puder, envie uma foto pelo WhatsApp.'],
      ['Entenda o orçamento', 'A equipe avalia a situação no local e informa o valor antes da execução.'],
      ['Autorize o atendimento', 'Com o orçamento aprovado, o serviço é realizado com o equipamento adequado.']
    ].map(([title, text], i) => <div className="adp-process-step" key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
  </div></section>
);

export const AreasServedSection = () => (
  <section id="areas-atendidas" className="adp-section"><div className="site-container adp-areas-grid">
    <div><p className="adp-eyebrow">03 / Perto de você</p><h2>Curitiba.<br />E além.</h2><p>Atendimento nos bairros da capital e nos municípios da Região Metropolitana.</p><Link className="adp-text-link" to="/mapa-do-site">Ver todas as regiões <ArrowUpRight size={18} /></Link></div>
    <div className="adp-region-lists"><div><h3>Em Curitiba</h3><div>{['Cidade Industrial de Curitiba', 'Batel', 'Água Verde', 'Portão', 'Boqueirão', 'Santa Felicidade', 'Pinheirinho', 'Tatuquara', 'Centro'].filter(b => BAIRROS.includes(b)).map(b => <Link key={b} to={`/bairro/${slugify(b)}`}>{b}<ArrowUpRight size={14} /></Link>)}</div></div><div><h3>Na Região Metropolitana</h3><div>{['São José dos Pinhais', 'Araucária', 'Colombo', 'Pinhais', 'Campo Largo', 'Fazenda Rio Grande'].filter(c => CIDADES_RMC.includes(c)).map(c => <Link key={c} to={`/cidade/${slugify(c)}`}>{c}<ArrowUpRight size={14} /></Link>)}</div></div></div>
  </div></section>
);

export const FAQSection = () => (
  <section className="adp-section adp-faq"><div className="site-container adp-faq-grid"><div><p className="adp-eyebrow">04 / Sem complicar</p><h2>Antes de chamar,<br />vale saber.</h2><Link className="adp-text-link" to="/faq">Todas as perguntas <ArrowUpRight size={18} /></Link></div><div>{[
    ['Como é feito o orçamento do desentupimento na ADP?', 'A equipe realiza uma avaliação técnica no local e informa o orçamento antes da execução do serviço, sem custos de visita.'],
    ['A ADP Desentupidora atende 24 horas?', 'Sim. O atendimento funciona 24 horas, incluindo finais de semana e feriados. Ligue para a central ou fale pelo WhatsApp.'],
    ['Quais regiões a ADP atende?', 'Atendemos os bairros de Curitiba e municípios da Região Metropolitana. Informe sua localização ao falar com a central.'],
    ['Onde fica a sede da ADP Desentupidora?', 'Na Rua Luiz Maltaca, 36, no CIC (Cidade Industrial de Curitiba), Paraná.']
  ].map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>
);

export const HubSection = () => (
  <section id="outras-pessoas-pesquisaram" className="adp-section" aria-labelledby="hub-desentupidora-titulo">
    <div className="site-container">
      <div className="adp-section-heading"><div><p className="adp-eyebrow">Outras pessoas pesquisaram</p><h2 id="hub-desentupidora-titulo">Desentupidora em Curitiba:<br />por onde começar?</h2></div><p>Quem procura desentupidora perto de mim, desentupidora 24 horas ou desentupidora urgente em Curitiba geralmente está com um destes problemas. Escolha o seu e veja como a ADP atende — sem inventar preço: o orçamento é avaliado no local, antes de executar.</p></div>
      <figure>
        <img src="/images/adp-local-caminhao-adp.webp" alt="Equipe ADP Desentupidora com caminhão de desentupimento e hidrojateamento em Curitiba" width="1200" height="800" loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: '1rem' }} />
        <figcaption>ADP Desentupidora — Rua Luiz Maltaca, 36, no CIC, Curitiba-PR · Telefone 24h (41) 3345-1194 · WhatsApp (41) 98517-1966. Imagem ilustrativa.</figcaption>
      </figure>
      <div className="adp-service-list">{[
        ['/desentupidora-24-horas-em-curitiba', 'Desentupidora 24 horas em Curitiba', 'Plantão todos os dias, incluindo madrugada, domingo e feriado.'],
        ['/desentupidora-urgente-em-curitiba', 'Desentupidora urgente em Curitiba', 'Esgoto voltando ou vaso transbordando: o que fazer agora e como chamar.'],
        ['/desentupidora-perto-de-mim-em-curitiba', 'Desentupidora perto de mim', 'Sede no CIC e atendimento em todos os bairros de Curitiba e na RMC.'],
        ['/desentupidora-de-esgoto-em-curitiba', 'Desentupidora de esgoto em Curitiba', 'Esgoto voltando no ralo, na caixa de inspeção ou em vários pontos da casa ou do condomínio.'],
        ['/desentupidora-de-vaso-sanitario-em-curitiba', 'Desentupidora de vaso sanitário em Curitiba', 'Vaso entupido ou transbordando, com desobstrução sem quebrar a louça.'],
        ['/servicos/desentupimento-de-pia', 'Desentupidora de pia', 'Pia da cozinha lenta, com mau cheiro ou água parada por gordura acumulada.'],
        ['/desentupidora-de-ralo-em-curitiba', 'Desentupidora de ralo em Curitiba', 'Ralo do banheiro, da área de serviço ou do quintal entupido ou retornando.'],
        ['/desentupidora-de-caixa-de-gordura-em-curitiba', 'Desentupidora de caixa de gordura em Curitiba', 'Caixa de gordura cheia, mau cheiro e retorno na pia, em casa, restaurante ou condomínio.'],
        ['/quanto-custa-desentupidora-em-curitiba', 'Quanto custa desentupidora em Curitiba?', 'O que forma o orçamento, sem preço fixo inventado: avaliação no local antes da execução.'],
        ['/desentupidora-de-coluna-predial-em-curitiba', 'Desentupidora de coluna predial em Curitiba', 'Retorno em vários apartamentos, ralo e vaso voltando juntos no prédio.'],
        ['/desentupidora-para-condominio-em-curitiba', 'Desentupidora para condomínio em Curitiba', 'Coluna predial, caixa de gordura compartilhada e esgoto da área comum.'],
        ['/desentupidora-limpa-fossa-em-curitiba', 'Desentupidora limpa fossa em Curitiba', 'Fossa cheia, mau cheiro e retorno de esgoto com caminhão auto vácuo.'],
        ['/desentupidora-com-hidrojateamento-em-curitiba', 'Desentupidora com hidrojateamento em Curitiba', 'Obstrução pesada em rede de esgoto, galeria e coluna predial.'],
        ...LEVA15_HUBS.map(h => [`/${h.slug}`, h.h1, h.description]),
        ['/servicos/hidrojateamento', 'Hidrojateamento em Curitiba', 'Obstrução pesada em rede, galeria ou coluna predial, com jato de alta pressão.'],
        ['/bairro/cidade-industrial-de-curitiba', 'Desentupidora no CIC', 'Atendimento a partir da sede da ADP, na Rua Luiz Maltaca, 36, no CIC.'],
        ['/mapa-do-site', 'Todos os bairros e cidades atendidos', 'Veja todas as localidades de Curitiba e da Região Metropolitana atendidas.'],
      ].map(([to, title, text]) => <Link className="adp-service-row" key={to + title} to={to}><span className="adp-index">→</span><h3>{title}</h3><p>{text}</p><ArrowUpRight size={24} aria-hidden="true" /></Link>)}</div>
      <h3>Perguntas de quem procura desentupidora em Curitiba</h3>
      {[
        ['Preciso de desentupidora urgente: o que informo primeiro?', 'Informe o bairro, o que está entupido e se a água volta em mais de um ponto. Isso ajuda a central a orientar o atendimento e o equipamento. Ligue (41) 3345-1194 ou chame no WhatsApp (41) 98517-1966.'],
        ['A ADP é desentupidora 24 horas em Curitiba?', 'Sim, o atendimento funciona 24 horas, todos os dias, em Curitiba e na Região Metropolitana.'],
        ['Quanto custa uma desentupidora em Curitiba?', 'Não publicamos preço fixo porque o valor depende do ponto entupido, do acesso e do equipamento. A equipe avalia no local e informa o orçamento antes da execução.'],
      ].map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}
    </div>
  </section>
);
