import { useEffect, useRef } from 'react'
import { ArrowRight, FileImage, FileText, ScanLine, ShieldCheck, Zap, Files, ClipboardCheck } from 'lucide-react'
import './nexo-video.css'

const HELMET_VIDEO_URL = 'https://lgvtdmxnkdeibgeqtkjw.supabase.co/storage/v1/object/public/nexo-public-media/videos/nexo-helmet.mp4'

export default function Home({ onSelect }: { onSelect: (module: 'protocol' | 'cards' | 'scanner' | 'pdf' | 'office' | 'sst') => void }) {
  const helmetVideoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = helmetVideoRef.current
    if (!video) return

    video.muted = true
    video.defaultMuted = true
    video.loop = true
    video.playsInline = true

    const startPlayback = () => {
      const attempt = video.play()
      if (attempt) attempt.catch(() => {
        // Retry when the browser allows playback after the page becomes visible.
      })
    }

    startPlayback()
    video.addEventListener('canplay', startPlayback)
    document.addEventListener('visibilitychange', startPlayback)
    return () => {
      video.removeEventListener('canplay', startPlayback)
      document.removeEventListener('visibilitychange', startPlayback)
    }
  }, [])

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
      <div className="nexo-visual" aria-hidden="true">
        <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
        <div className="visual-crosshair crosshair-a"/><div className="visual-crosshair crosshair-b"/>
        <div className="visual-particle particle-a"/><div className="visual-particle particle-b"/><div className="visual-particle particle-c"/>
        <div className="helmet-glow"/>
        <video
          ref={helmetVideoRef}
          className="helmet-video"
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          controls={false}
          preload="auto"
          tabIndex={-1}
          aria-hidden="true"
        >
          <source src={HELMET_VIDEO_URL} type="video/mp4"/>
        </video>
        <div className="visual-caption"><span>EPIs • PREVENÇÃO • CONTROLE</span><i>01 / 05</i></div>
      </div>
    </section>
    <section className="module-section">
      <div className="module-section-heading"><div><span className="eyebrow">● AMBIENTE DE TRABALHO</span><h2>Central de ferramentas</h2><p>Selecione um módulo para iniciar.</p></div><span className="module-count">05 MÓDULOS</span></div>
      <div className="module-grid">
        <button className="module-card module-sst" onClick={() => onSelect('sst')}><span className="module-icon"><ClipboardCheck size={28}/></span><span className="module-kicker">06 / SEGURANÇA DO TRABALHO</span><strong>GESTÃO SST</strong><p>Rotina diária do TST, inspeções, registro de desvios e acompanhamento preventivo.</p><span className="module-link">ABRIR SISTEMA <ArrowRight size={17}/></span></button>
        <button className="module-card module-fast" onClick={() => onSelect('protocol')}><span className="module-icon"><Zap size={28}/></span><span className="module-kicker">01 / CONTROLE DE APR</span><strong>PROTOCOLO FAST</strong><p>Leia títulos de APR, agrupe atividades repetidas e gere seu protocolo consolidado.</p><span className="module-link">ABRIR SISTEMA <ArrowRight size={17}/></span></button>
        <button className="module-card module-cards" onClick={() => onSelect('cards')}><span className="module-icon"><FileImage size={28}/></span><span className="module-kicker">02 / DOCUMENTOS</span><strong>CARTEIRINHAS</strong><p>Organize carteirinhas, prepare folhas A4 e gere PDFs prontos para impressão.</p><span className="module-link">ABRIR SISTEMA <ArrowRight size={17}/></span></button>
        <button className="module-card module-scanner" onClick={() => onSelect('scanner')}><span className="module-icon"><ScanLine size={28}/></span><span className="module-kicker">03 / DIGITALIZAÇÃO</span><strong>SCANNER DE DOCUMENTOS</strong><p>Digitalize páginas, revise informações, organize documentos e gerencie PDFs.</p><span className="module-link">ABRIR SISTEMA <ArrowRight size={17}/></span></button>
        <button className="module-card module-pdf" onClick={() => onSelect('pdf')}><span className="module-icon"><FileText size={28}/></span><span className="module-kicker">04 / DOCUMENTOS</span><strong>ORGANIZADOR DE PDF</strong><p>Una, organize, anote, assine e adicione elementos aos seus documentos PDF.</p><span className="module-link">ABRIR SISTEMA <ArrowRight size={17}/></span></button>
        <button className="module-card module-office" onClick={() => onSelect('office')}><span className="module-icon"><Files size={28}/></span><span className="module-kicker">05 / CONVERSÃO</span><strong>WORD • EXCEL • POWERPOINT</strong><p>Visualize planilhas, extraia conteúdo e converta imagens e PDFs.</p><span className="module-link">ABRIR SISTEMA <ArrowRight size={17}/></span></button>
      </div>
    </section>
    <footer><span>NEXO OPERACIONAL</span><span>CINCO FERRAMENTAS • UM ÚNICO ENDEREÇO</span></footer>
  </main>
}
