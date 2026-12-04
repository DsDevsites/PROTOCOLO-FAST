import { ArrowRight, FileImage, FileText, ScanLine, ShieldCheck, Zap, Files } from 'lucide-react'

export default function Home({ onSelect }: { onSelect: (module: 'protocol' | 'cards' | 'scanner' | 'pdf' | 'office') => void }) {
  return <main className="app-shell home-shell">
    <div className="ambient-grid" aria-hidden="true" />
    <header className="topbar">
      <a className="brand" href="#" aria-label="NEXO Operacional início"><span className="brand-mark"><Zap size={22} fill="currentColor"/></span><span><strong>NEXO<span> OPERACIONAL</span></strong><small>CENTRAL INTELIGENTE DE FERRAMENTAS</small></span></a>
      <div className="secure"><ShieldCheck size={15}/> AMBIENTE DE TRABALHO</div>
    </header>
    <section className="home-hero nexo-hero">
      <div className="hero-copy-block">
        <div className="eyebrow"><span className="pulse"/> CENTRAL DE FERRAMENTAS OPERACIONAIS</div>
        <h1>NEXO<br/><em>Operacional.</em></h1>
        <p>Inteligência, tecnologia e segurança conectadas em um só lugar. Escolha uma ferramenta para organizar, digitalizar e gerenciar suas operações.</p>
        <div className="hero-status"><span className="status-dot"/> PLATAFORMA OPERACIONAL <b>•</b> SISTEMAS INTEGRADOS</div>
      </div>
      <div className="nexo-visual" aria-label="Ilustração animada de um capacete de segurança">
        <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
        <div className="visual-crosshair crosshair-a"/><div className="visual-crosshair crosshair-b"/>
        <div className="visual-particle particle-a"/><div className="visual-particle particle-b"/><div className="visual-particle particle-c"/>
        <div className="helmet-glow"/>
        <svg className="helmet-art" viewBox="0 0 320 250" role="img" aria-label="Capacete de segurança amarelo">
          <defs>
            <linearGradient id="helmetShell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1a3"/><stop offset=".35" stopColor="#ffc52e"/><stop offset="1" stopColor="#d87909"/></linearGradient>
            <linearGradient id="helmetBrim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd85b"/><stop offset="1" stopColor="#b85d08"/></linearGradient>
            <linearGradient id="helmetShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff4bd" stopOpacity=".8"/><stop offset="1" stopColor="#fff4bd" stopOpacity="0"/></linearGradient>
          </defs>
          <ellipse cx="160" cy="207" rx="104" ry="15" fill="#000" opacity=".35"/>
          <path d="M62 157c4-58 42-105 98-105s94 47 98 105l-18 21H80z" fill="url(#helmetShell)" stroke="#ffdb69" strokeWidth="4"/>
          <path d="M160 53v124M104 78c-19 23-27 52-28 79M216 78c19 23 27 52 28 79" fill="none" stroke="#a95708" strokeOpacity=".6" strokeWidth="7"/>
          <path d="M160 54c-35 0-62 21-78 55 28-15 53-20 78-20s50 5 78 20c-16-34-43-55-78-55z" fill="url(#helmetShade)"/>
          <path d="M48 159c22-12 54-18 112-18s90 6 112 18c-3 24-26 38-112 38S51 183 48 159z" fill="url(#helmetBrim)" stroke="#ffcf48" strokeWidth="4"/>
          <path d="M70 165c31-8 59-11 90-11s59 3 90 11" fill="none" stroke="#fff0a4" strokeWidth="4" strokeLinecap="round" opacity=".8"/>
          <path d="M135 48c6-5 14-8 25-8s19 3 25 8" fill="none" stroke="#fff0a4" strokeWidth="5" strokeLinecap="round"/>
        </svg>
        <div className="visual-caption"><span>EPIs • PREVENÇÃO • CONTROLE</span><i>01 / 05</i></div>
      </div>
    </section>
    <section className="module-section">
      <div className="module-section-heading"><div><span className="eyebrow">● AMBIENTE DE TRABALHO</span><h2>Central de ferramentas</h2><p>Selecione um módulo para iniciar.</p></div><span className="module-count">05 MÓDULOS</span></div>
      <div className="module-grid">
        <button className="module-card module-fast" onClick={() => onSelect('protocol')}>
          <span className="module-icon"><Zap size={28}/></span><span className="module-kicker">01 / CONTROLE DE APR</span><strong>PROTOCOLO FAST</strong><p>Leia títulos de APR, agrupe atividades repetidas e gere seu protocolo consolidado.</p><span className="module-link">ABRIR SISTEMA <ArrowRight size={17}/></span>
        </button>
        <button className="module-card module-cards" onClick={() => onSelect('cards')}>
          <span className="module-icon"><FileImage size={28}/></span><span className="module-kicker">02 / DOCUMENTOS</span><strong>CARTEIRINHAS</strong><p>Organize carteirinhas, prepare folhas A4 e gere PDFs prontos para impressão.</p><span className="module-link">ABRIR SISTEMA <ArrowRight size={17}/></span>
        </button>
        <button className="module-card module-scanner" onClick={() => onSelect('scanner')}>
          <span className="module-icon"><ScanLine size={28}/></span><span className="module-kicker">03 / DIGITALIZAÇÃO</span><strong>SCANNER DE DOCUMENTOS</strong><p>Digitalize páginas, revise informações, organize documentos e gerencie PDFs.</p><span className="module-link">ABRIR SISTEMA <ArrowRight size={17}/></span>
        </button>
        <button className="module-card module-pdf" onClick={() => onSelect('pdf')}>
          <span className="module-icon"><FileText size={28}/></span><span className="module-kicker">04 / DOCUMENTOS</span><strong>ORGANIZADOR DE PDF</strong><p>Una, organize, anote, assine e adicione elementos aos seus documentos PDF.</p><span className="module-link">ABRIR SISTEMA <ArrowRight size={17}/></span>
        </button>
        <button className="module-card module-office" onClick={() => onSelect('office')}>
          <span className="module-icon"><Files size={28}/></span><span className="module-kicker">05 / CONVERSÃO</span><strong>WORD • EXCEL • POWERPOINT</strong><p>Visualize planilhas, extraia conteúdo e converta imagens e PDFs.</p><span className="module-link">ABRIR SISTEMA <ArrowRight size={17}/></span>
        </button>
      </div>
    </section>
    <footer><span>NEXO OPERACIONAL</span><span>CINCO FERRAMENTAS • UM ÚNICO ENDEREÇO</span></footer>
  </main>
}
