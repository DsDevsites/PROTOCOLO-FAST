import { useMemo, useState } from 'react'
import { ArrowLeft, ClipboardCheck, AlertTriangle, ListChecks, GraduationCap, HardHat, Plus, Trash2, CheckCircle2, Clock3, ShieldAlert } from 'lucide-react'
import './sst-dashboard.css'

type Task = { id: string; title: string; area: string; done: boolean; date: string }
type Finding = { id: string; title: string; area: string; risk: 'Baixo'|'Médio'|'Alto'; status: 'Aberto'|'Em andamento'|'Concluído'; createdAt: string }

const initialTasks: Omit<Task,'id'|'date'>[] = [
  { title:'Realizar inspeção de segurança nas áreas operacionais', area:'Área operacional', done:false },
  { title:'Verificar condições, validade e disponibilidade dos EPIs', area:'EPIs', done:false },
  { title:'Conferir atividades críticas e permissões de trabalho do turno', area:'Atividades críticas', done:false },
  { title:'Verificar isolamento, sinalização e organização das frentes', area:'Frentes de serviço', done:false },
  { title:'Registrar desvios, quase acidentes e condições inseguras', area:'Prevenção', done:false },
  { title:'Acompanhar ações corretivas pendentes', area:'Plano de ação', done:false },
  { title:'Realizar diálogo de segurança / orientação com as equipes', area:'DDS', done:false },
]
const today = () => new Date().toISOString().slice(0,10)
const read = <T,>(key:string, fallback:T):T => { try { const raw=localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback } catch { return fallback } }

export default function SSTDashboard({onBack}:{onBack:()=>void}) {
  const [tasks,setTasks] = useState<Task[]>(()=>read('nexo-sst-daily',initialTasks.map((t,i)=>({...t,id:String(i+1),date:today()}))))
  const [findings,setFindings] = useState<Finding[]>(()=>read('nexo-sst-findings',[]))
  const [newTitle,setNewTitle] = useState('')
  const [newArea,setNewArea] = useState('')
  const [newRisk,setNewRisk] = useState<Finding['risk']>('Médio')
  const [filter,setFilter] = useState<'Todos'|'Aberto'|'Em andamento'|'Concluído'>('Todos')
  const [tab,setTab] = useState<'rotina'|'desvios'>('rotina')
  const [notice,setNotice] = useState('')
  const done = tasks.filter(t=>t.done).length
  const visible = useMemo(()=>findings.filter(f=>filter==='Todos'||f.status===filter),[findings,filter])
  function saveTasks(next:Task[]){setTasks(next);localStorage.setItem('nexo-sst-daily',JSON.stringify(next))}
  function saveFindings(next:Finding[]){setFindings(next);localStorage.setItem('nexo-sst-findings',JSON.stringify(next))}
  function toggleTask(id:string){saveTasks(tasks.map(t=>t.id===id?{...t,done:!t.done}:t))}
  function addFinding(){
    if(!newTitle.trim()||!newArea.trim()){setNotice('Informe o desvio e a área para registrar.');return}
    saveFindings([{id:crypto.randomUUID(),title:newTitle.trim(),area:newArea.trim(),risk:newRisk,status:'Aberto',createdAt:new Date().toISOString()},...findings])
    setNewTitle('');setNewArea('');setNotice('Desvio registrado neste dispositivo.')
  }
  function updateFinding(id:string,status:Finding['status']){saveFindings(findings.map(f=>f.id===id?{...f,status}:f))}
  function removeFinding(id:string){if(confirm('Excluir este registro?'))saveFindings(findings.filter(f=>f.id!==id))}
  function resetDay(){if(!confirm('Reiniciar a lista para o dia de hoje? Os registros de desvios serão mantidos.'))return;saveTasks(initialTasks.map((t,i)=>({...t,id:String(i+1),date:today()})))}
  return <main className="app-shell sst-shell">
    <header className="topbar"><button className="back-button" onClick={onBack}><ArrowLeft size={15}/> VOLTAR AOS SISTEMAS</button><a className="brand" href="#" aria-label="NEXO Operacional"><span className="brand-mark"><HardHat size={22}/></span><span><strong>NEXO<span> SST</span></strong><small>GESTÃO DE SEGURANÇA DO TRABALHO</small></span></a><span className="secure">ROTINA OPERACIONAL</span></header>
    <section className="sst-hero"><div><span className="eyebrow"><span className="pulse"/> CENTRAL DE SST</span><h1>Gestão de <em>Segurança.</em></h1><p>Organize a rotina preventiva, acompanhe desvios e mantenha as ações de segurança visíveis durante o turno.</p></div><div className="sst-progress"><strong>{done}/{tasks.length}</strong><span>ITENS DA ROTINA</span><div><i style={{width:(tasks.length?done/tasks.length*100:0)+'%'}}/></div></div></section>
    <section className="sst-metrics"><article><ClipboardCheck/><strong>{done}</strong><span>Rotinas concluídas</span></article><article><ListChecks/><strong>{tasks.length-done}</strong><span>Pendentes no turno</span></article><article><ShieldAlert/><strong>{findings.filter(f=>f.status!=='Concluído').length}</strong><span>Desvios em aberto</span></article><article><AlertTriangle/><strong>{findings.filter(f=>f.risk==='Alto'&&f.status!=='Concluído').length}</strong><span>Risco alto pendente</span></article></section>
    <nav className="sst-tabs"><button className={tab==='rotina'?'active':''} onClick={()=>setTab('rotina')}>Rotina do TST</button><button className={tab==='desvios'?'active':''} onClick={()=>setTab('desvios')}>Inspeções e desvios</button></nav>
    {tab==='rotina'?<section className="sst-panel"><div className="sst-panel-head"><div><span className="eyebrow">CHECKLIST DIÁRIO</span><h2>Verificações do turno</h2><p>Marque cada atividade conforme for executada. Adapte a lista aos riscos e procedimentos da sua empresa.</p></div><button className="secondary-button" onClick={resetDay}>REINICIAR DIA</button></div><div className="sst-task-list">{tasks.map(t=><label key={t.id} className={'sst-task '+(t.done?'completed':'')}><input type="checkbox" checked={t.done} onChange={()=>toggleTask(t.id)}/><span className="sst-check"><CheckCircle2 size={17}/></span><span className="sst-task-copy"><strong>{t.title}</strong><small>{t.area}</small></span><span className="sst-task-state">{t.done?'CONCLUÍDO':'PENDENTE'}</span></label>)}</div><p className="sst-footnote"><Clock3 size={14}/> Checklist de apoio: não substitui inspeções técnicas, APR, PT, PGR ou procedimentos específicos.</p></section>
    :<section className="sst-panel"><div className="sst-panel-head"><div><span className="eyebrow">REGISTRO PREVENTIVO</span><h2>Inspeções e desvios</h2><p>Registre condições inseguras, atos inseguros, quase acidentes e oportunidades de melhoria.</p></div></div><div className="sst-form"><label>DESCRIÇÃO DO DESVIO<input value={newTitle} onChange={e=>setNewTitle(e.target.value)} placeholder="Ex.: proteção ausente em equipamento"/></label><label>ÁREA / LOCAL<input value={newArea} onChange={e=>setNewArea(e.target.value)} placeholder="Ex.: Oficina / Linha 2"/></label><label>RISCO<select value={newRisk} onChange={e=>setNewRisk(e.target.value as Finding['risk'])}><option>Baixo</option><option>Médio</option><option>Alto</option></select></label><button className="action-button" onClick={addFinding}><Plus size={16}/> REGISTRAR DESVIO</button></div>{notice&&<p className="sst-notice">{notice}</p>}<div className="sst-filter">{(['Todos','Aberto','Em andamento','Concluído'] as const).map(s=><button key={s} className={filter===s?'active':''} onClick={()=>setFilter(s)}>{s}</button>)}</div>{visible.length===0?<div className="empty-state"><span><ClipboardCheck/></span><strong>Nenhum registro encontrado</strong><p>Os novos desvios aparecerão aqui.</p></div>:<div className="sst-findings">{visible.map(f=><article key={f.id} className="sst-finding"><div className="sst-finding-main"><span className={'risk risk-'+f.risk.toLowerCase()}>{f.risk.toUpperCase()}</span><strong>{f.title}</strong><small>{f.area} • {new Date(f.createdAt).toLocaleString('pt-BR')}</small></div><select value={f.status} onChange={e=>updateFinding(f.id,e.target.value as Finding['status'])}><option>Aberto</option><option>Em andamento</option><option>Concluído</option></select><button className="delete-button" onClick={()=>removeFinding(f.id)} aria-label="Excluir"><Trash2 size={16}/></button></article>)}</div>}</section>}
    <footer><span>NEXO SST</span><span>FERRAMENTA DE APOIO À PREVENÇÃO • VERSÃO INICIAL</span></footer>
  </main>
}
