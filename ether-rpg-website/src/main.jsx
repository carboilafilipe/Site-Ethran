import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, X, Compass, ScrollText, Shield, BookOpen, Image as ImageIcon, ArrowUpRight, ChevronRight, Crown, Map, Sword, Sparkles } from 'lucide-react';
import './style.css';

const regions = [
  { name: 'Eldoria', type: 'O Reino Principal', desc: 'O coração do reino. Cidades muradas, mercados movimentados e histórias que atravessam gerações.', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85', tag: 'REINO' },
  { name: 'Aether Forest', type: 'A Floresta Misteriosa', desc: 'Trilhos esquecidos, ruínas antigas e uma natureza que esconde mais do que revela.', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85', tag: 'FLORESTA' },
  { name: 'Drakmor Mountains', type: 'As Montanhas', desc: 'Picos imponentes, passagens perigosas e vestígios de antigas fortificações.', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85', tag: 'MONTANHAS' },
  { name: 'Lumen Valley', type: 'O Vale', desc: 'Campos abertos, rios e pequenas comunidades ligadas por velhas estradas.', image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85', tag: 'VALE' },
  { name: 'Grey Lands', type: 'As Terras Abandonadas', desc: 'Uma região marcada pelo silêncio, por ruínas e por um passado ainda por descobrir.', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85', tag: 'RUÍNAS' },
  { name: 'Eryndor Coast', type: 'A Costa', desc: 'Falésias, portos e aldeias piscatórias onde o reino encontra o mar.', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85', tag: 'COSTA' }
];

const entries = [
  { name: 'O Mundo de ETHER', category: 'Universo', text: 'Seis regiões distintas formam um mundo de fantasia medieval, cada uma com paisagens, locais e atmosferas próprias.' },
  { name: 'Exploração', category: 'Mecânicas', text: 'Descobre caminhos, povoações, ruínas e lugares escondidos ao longo da tua jornada.' },
  { name: 'A tua lenda', category: 'Progressão', text: 'O desenvolvimento do jogo prevê sistemas de evolução, habilidades e escolhas com consequências.' },
  { name: 'Criaturas e perigos', category: 'Conteúdo', text: 'O mundo será habitado por criaturas, inimigos e desafios que dão vida às diferentes regiões.' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeRegion, setActiveRegion] = useState(null);
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('Tudo');
  const [newsletter, setNewsletter] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const filtered = entries.filter(e => (tab === 'Tudo' || e.category === tab) && (e.name + e.text).toLowerCase().includes(query.toLowerCase()));

  const closeMenu = () => setMenuOpen(false);
  const scrollTo = id => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); closeMenu(); };

  return <div className="site-shell">
    <div className="topline"><span>✦</span> UM UNIVERSO EM CONSTRUÇÃO <span className="topline-right">FANTASIA MEDIEVAL · RPG 3D</span></div>
    <header className="header">
      <a className="brand" href="#inicio" onClick={closeMenu}>
        <span className="brand-mark"><Crown size={23}/></span>
        <span><b>ETHER</b><small>ROLEPLAYING GAME</small></span>
      </a>
      <button className="mobile-toggle" aria-label="Abrir menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#inicio" onClick={closeMenu}>Início</a>
        <a href="#mundo" onClick={closeMenu}>O Mundo</a>
        <a href="#jogo" onClick={closeMenu}>O Jogo</a>
        <a href="#arquivo" onClick={closeMenu}>Arquivo</a>
        <a href="#noticias" onClick={closeMenu}>Diário</a>
        <a className="nav-cta" href="#mundo" onClick={closeMenu}>Explorar <ArrowUpRight size={14}/></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="inicio">
        <div className="hero-image"></div>
        <div className="hero-shade"></div>
        <div className="hero-content">
          <div className="eyebrow"><span></span> CRÓNICAS DE UM MUNDO ESQUECIDO <span></span></div>
          <h1>O mundo espera<br/><em>pela tua lenda.</em></h1>
          <p>Para lá das muralhas de Eldoria, há um mundo por descobrir.<br className="desktop"/> Caminhos antigos. Reinos distantes. Histórias por escrever.</p>
          <div className="hero-actions">
            <button className="button-gold" onClick={() => scrollTo('mundo')}>Explorar o mundo <ChevronRight size={17}/></button>
            <button className="button-ghost" onClick={() => scrollTo('jogo')}><BookOpen size={16}/> Conhecer o jogo</button>
          </div>
        </div>
        <div className="hero-caption"><span>01 / 06</span><i></i><span>ELDORIA E AS TERRAS DO REINO</span></div>
        <div className="hero-seal"><Crown size={27}/><span>ETHER<br/>RPG</span></div>
      </section>

      <section className="intro section-wrap">
        <div className="section-kicker">✦ UMA NOVA JORNADA COMEÇA</div>
        <div className="intro-grid">
          <h2>Um reino.<br/><em>Mil destinos.</em></h2>
          <div className="intro-copy"><p className="lead">ETHER RPG é um projeto de fantasia medieval em 3D, construído em torno de um mundo aberto à exploração.</p><p>Das ruas movimentadas de Eldoria às regiões selvagens para lá das fronteiras, cada lugar está a ganhar forma e identidade. Esta é a crónica do mundo — e do jogo que estamos a construir.</p><a className="text-link" href="#mundo">Descobrir as regiões <ArrowUpRight size={15}/></a></div>
        </div>
      </section>

      <section className="world-section" id="mundo">
        <div className="section-wrap">
          <div className="section-heading">
            <div><div className="section-kicker">CARTOGRAFIA DO REINO</div><h2>Terras de <em>Ether</em></h2></div>
            <p>Seis regiões. Seis identidades.<br/>Um mundo à espera de ser explorado.</p>
          </div>
          <div className="region-grid">
            {regions.map((r, i) => <button className="region-card" key={r.name} onClick={() => setActiveRegion(r)}>
              <div className="region-image" style={{backgroundImage:`url("${r.image}")`}}><span className="region-number">0{i+1}</span><span className="region-tag">{r.tag}</span></div>
              <div className="region-info"><div><h3>{r.name}</h3><span>{r.type}</span></div><span className="round-arrow"><ArrowUpRight size={17}/></span></div>
              <p>{r.desc}</p>
            </button>)}
          </div>
        </div>
      </section>

      <section className="feature-section" id="jogo">
        <div className="feature-art"><div className="feature-art-inner"><span className="art-cross">✣</span><span className="art-label">A CRÓNICA DE ETHER</span></div></div>
        <div className="feature-copy">
          <div className="section-kicker">MAIS DO QUE UM MAPA</div>
          <h2>Uma aventura<br/>que ganha <em>vida.</em></h2>
          <p>O objetivo é criar um RPG em que o mundo, as suas povoações e os seus habitantes tenham profundidade. Exploração, progressão, combate e escolhas fazem parte da visão para ETHER.</p>
          <div className="feature-list">
            <div><Compass/><span><b>Exploração livre</b><small>Descobre regiões e lugares escondidos.</small></span></div>
            <div><Sword/><span><b>Combate e habilidades</b><small>Desenvolve o teu estilo de jogo.</small></span></div>
            <div><Shield/><span><b>Um mundo vivo</b><small>Guildas, personagens e histórias por descobrir.</small></span></div>
          </div>
          <span className="status-note"><span className="status-dot"></span> PROJETO EM DESENVOLVIMENTO</span>
        </div>
      </section>

      <section className="archive-section section-wrap" id="arquivo">
        <div className="section-heading">
          <div><div className="section-kicker">REGISTOS E CONHECIMENTO</div><h2>Arquivo <em>Real</em></h2></div>
          <p>Um registo do universo, dos seus sistemas<br/>e de tudo o que nele habita.</p>
        </div>
        <div className="archive-tools">
          <div className="searchbox"><Compass size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Pesquisar no arquivo..."/></div>
          <div className="tabs">{['Tudo','Universo','Mecânicas','Progressão','Conteúdo'].map(t => <button className={tab===t?'tab active':'tab'} onClick={() => setTab(t)} key={t}>{t}</button>)}</div>
        </div>
        <div className="archive-grid">{filtered.map((e,i)=><article className="archive-card" key={e.name}><span className="archive-index">REGISTO 00{i+1}</span><span className="archive-category">{e.category}</span><h3>{e.name}</h3><p>{e.text}</p><span className="archive-bottom">ENCICLOPÉDIA ETHER <ArrowUpRight size={14}/></span></article>)}</div>
        {filtered.length===0 && <p className="empty">Não foram encontrados registos.</p>}
        <p className="disclaimer">O arquivo será expandido à medida que os conteúdos oficiais do jogo forem definidos.</p>
      </section>

      <section className="journal" id="noticias">
        <div className="journal-inner">
          <div className="section-kicker">DIÁRIO DE DESENVOLVIMENTO</div>
          <h2>Cada reino tem<br/>uma <em>história.</em></h2>
          <p>Acompanha a construção de ETHER RPG. Este espaço será dedicado a novidades, decisões de desenvolvimento e marcos do projeto.</p>
          <div className="journal-status"><ScrollText size={20}/><span><b>Em breve</b><small>As primeiras crónicas serão publicadas aqui.</small></span></div>
        </div>
        <div className="journal-side"><div className="journal-ornament">✥</div><span>ACTA REGNI</span><b>ETHER</b><small>ANNO · MMXXVI</small></div>
      </section>

      <section className="newsletter section-wrap">
        <div><div className="section-kicker">MENSAGENS DO REINO</div><h2>Não percas a <em>próxima crónica.</em></h2><p>Este espaço poderá receber novidades do desenvolvimento quando existir um sistema de subscrição.</p></div>
        <form onSubmit={e=>{e.preventDefault();setSubscribed(true)}} className="newsletter-form"><label htmlFor="email">ENDEREÇO DE CORREIO</label><div><input id="email" type="email" value={newsletter} onChange={e=>setNewsletter(e.target.value)} placeholder="nome@exemplo.pt" required/><button type="submit" aria-label="Submeter"><ArrowUpRight/></button></div>{subscribed && <small className="form-note">Demonstração: formulário visual preparado. Ainda não existe serviço de subscrição ligado.</small>}</form>
      </section>
    </main>

    <footer className="footer">
      <div className="footer-top"><a className="brand" href="#inicio"><span className="brand-mark"><Crown size={23}/></span><span><b>ETHER</b><small>ROLEPLAYING GAME</small></span></a><p>Um mundo por descobrir.<br/>Uma lenda por escrever.</p><a href="#inicio" className="back-top">VOLTAR AO TOPO ↑</a></div>
      <div className="footer-bottom"><span>© 2026 ETHER RPG · PROJETO EM DESENVOLVIMENTO</span><span>FEITO COM AMBIÇÃO E IMAGINAÇÃO</span></div>
    </footer>

    {activeRegion && <div className="modal-backdrop" onClick={()=>setActiveRegion(null)}><div className="region-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setActiveRegion(null)}><X/></button><div className="modal-image" style={{backgroundImage:`url("${activeRegion.image}")`}}></div><div className="modal-content"><div className="section-kicker">{activeRegion.tag} · REGIÃO DE ETHER</div><h2>{activeRegion.name}</h2><h4>{activeRegion.type}</h4><p>{activeRegion.desc}</p><small>Descrição introdutória — os detalhes oficiais desta região serão acrescentados durante o desenvolvimento do jogo.</small></div></div></div>}
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
