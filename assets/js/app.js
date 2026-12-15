const brl = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const todayISO = () => new Date().toISOString().slice(0,10);
const addDays = n => { const d=new Date(); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10); };
const pastDays = n => { const d=new Date(); d.setDate(d.getDate()-n); return d.toISOString().slice(0,10); };
const uid = () => Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4);
// Expostos para planning-calendar.js (const/let não viram window.*)
Object.assign(window, { todayISO, addDays, pastDays, uid, brl });

const seed = {
  clinics:[
    {id:'allon',name:'Allon Roter',type:'Prestação de serviço',rule:'Honorário por procedimento',color:'AR',billing:{version:1,shareMode:'procedure',professionalPercent:50,fixedAmount:0,cardFeeEnabled:false,cardFeePercent:0,cardFeeOn:'share',materialsPaidBy:'doctor',reimburseComponents:false,reimburseMaterials:false,reimburseLab:false,notes:'Valor fechado ou % definidos em cada procedimento.',aiSummary:'Por procedimento · sem taxa cartão · você paga material',examplePracticed:1500,exampleComponents:0,exampleMaterials:0,exampleLab:0}},
    {id:'daniele',name:'Daniele Belmiro',type:'Prestação de serviço',rule:'Honorário informado por caso',color:'DB',billing:{version:1,shareMode:'procedure',professionalPercent:50,fixedAmount:0,cardFeeEnabled:false,cardFeePercent:0,cardFeeOn:'share',materialsPaidBy:'doctor',reimburseComponents:false,reimburseMaterials:false,reimburseLab:false,notes:'Honorário informado por caso / ficha do procedimento.',aiSummary:'Por procedimento · sem taxa cartão',examplePracticed:1500,exampleComponents:0,exampleMaterials:0,exampleLab:0}},
    {id:'gerlucia',name:'Gerlúcia',type:'Prestação de serviço',rule:'50% profissional − 10% cartão + reembolso de componentes',color:'GE',billing:{version:1,shareMode:'percent',professionalPercent:50,fixedAmount:0,cardFeeEnabled:true,cardFeePercent:10,cardFeeOn:'share',materialsPaidBy:'clinic',reimburseComponents:true,reimburseMaterials:false,reimburseLab:false,notes:'Implante exemplo R$ 3.000: 50% pra mim, desconta 10% cartão dessa parte; clínica reembolsa componentes.',aiSummary:'50% − 10% cartão + reembolso de componentes',examplePracticed:3000,exampleComponents:200,exampleMaterials:0,exampleLab:0}},
    {id:'particular',name:'Particular',type:'Próprio',rule:'Receita integral do paciente',color:'PT',billing:{version:1,shareMode:'percent',professionalPercent:100,fixedAmount:0,cardFeeEnabled:false,cardFeePercent:0,cardFeeOn:'share',materialsPaidBy:'doctor',reimburseComponents:false,reimburseMaterials:false,reimburseLab:false,notes:'Consultório próprio — receita integral.',aiSummary:'100% · sem taxa cartão · você arca com materiais',examplePracticed:2400,exampleComponents:75,exampleMaterials:225,exampleLab:450}}
  ],
  materials:[
    {id:'m1',name:'Implante CM 3.5',brand:'Dérig',type:'Implante — Fixação',supplier:'Dental fornecedor',pack:'1 un',price:158,unitCost:158,stock:0,min:3,barcode:'7891000000001',updated:todayISO()},
    {id:'m2',name:'Mini pilar CM',brand:'Neodent',type:'Implante — Componente',supplier:'Dental fornecedor',pack:'1 un',price:92,unitCost:92,stock:0,min:3,barcode:'7891000000002',updated:todayISO()},
    {id:'m3',name:'Biomaterial 0,5 g',brand:'Lumina Bone',type:'Implante — Biomaterial',supplier:'Dental fornecedor',pack:'1 un',price:198,unitCost:198,stock:0,min:2,barcode:'7891000000003',updated:todayISO()},
    {id:'m4',name:'Anestésico com vasoconstritor',brand:'DFL',type:'Comum — Anestésico',supplier:'Dental fornecedor',pack:'50 tubetes',price:200,unitCost:4,stock:0,min:10,barcode:'7891000000004',updated:todayISO()},
    {id:'m5',name:'Campo cirúrgico estéril',brand:'Genérico',type:'Cirurgia — Descartáveis',supplier:'Distribuidora',pack:'1 kit',price:35,unitCost:35,stock:0,min:3,barcode:'7891000000005',updated:todayISO()},
    {id:'m6',name:'Soro fisiológico 500 ml',brand:'Equiplex',type:'Cirurgia — Antisepsia',supplier:'Distribuidora',pack:'20 bolsas',price:279.90,unitCost:13.995,stock:0,min:5,barcode:'7891000000006',updated:todayISO()},
    {id:'m7',name:'Transfer HE 4.1',brand:'Implacil',type:'Implante — Transfer / análogo',supplier:'Dental fornecedor',pack:'1 un',price:30,unitCost:30,stock:0,min:2,barcode:'7891000000007',updated:todayISO()},
    {id:'m8',name:'Análogo de implante',brand:'Implacil',type:'Implante — Transfer / análogo',supplier:'Dental fornecedor',pack:'1 un',price:45,unitCost:45,stock:0,min:2,barcode:'7891000000008',updated:todayISO()}
  ],
  procedures:[
    {id:'p1',name:'Implante unitário (plantio)',specialty:'implante',kind:'cirurgico',price:1500,items:[{materialId:'m1',qty:1},{materialId:'m4',qty:4},{materialId:'m5',qty:1},{materialId:'m6',qty:1}],extra:44,clinicPrices:[
      {clinicId:'allon',practicedValue:1500,receiveMode:'fixed',receiveAmount:490,receivePercent:100},
      {clinicId:'daniele',practicedValue:1500,receiveMode:'fixed',receiveAmount:700,receivePercent:100},
      {clinicId:'gerlucia',practicedValue:1500,receiveMode:'percent',receiveAmount:0,receivePercent:40},
      {clinicId:'particular',practicedValue:1500,receiveMode:'fixed',receiveAmount:1500,receivePercent:100}
    ]},
    {id:'p2',name:'Implante + enxerto (pacote)',specialty:'implante',kind:'cirurgico',price:1700,items:[{materialId:'m1',qty:1},{materialId:'m3',qty:1},{materialId:'m4',qty:4},{materialId:'m5',qty:1},{materialId:'m6',qty:1}],extra:44,clinicPrices:[
      {clinicId:'allon',practicedValue:1700,receiveMode:'fixed',receiveAmount:490,receivePercent:100},
      {clinicId:'daniele',practicedValue:1700,receiveMode:'fixed',receiveAmount:750,receivePercent:100},
      {clinicId:'gerlucia',practicedValue:1700,receiveMode:'percent',receiveAmount:0,receivePercent:40},
      {clinicId:'particular',practicedValue:1700,receiveMode:'fixed',receiveAmount:1700,receivePercent:100}
    ]},
    {id:'p3',name:'Coroa sobre implante',specialty:'protese',kind:'clinico',price:1500,items:[{materialId:'m7',qty:1},{materialId:'m8',qty:1}],extra:450,clinicPrices:[
      {clinicId:'allon',practicedValue:1500,receiveMode:'fixed',receiveAmount:850,receivePercent:100},
      {clinicId:'daniele',practicedValue:1500,receiveMode:'fixed',receiveAmount:850,receivePercent:100},
      {clinicId:'gerlucia',practicedValue:1500,receiveMode:'fixed',receiveAmount:850,receivePercent:100},
      {clinicId:'particular',practicedValue:1500,receiveMode:'fixed',receiveAmount:1500,receivePercent:100}
    ]},
    {id:'p4',name:'Implante + coroa (pacote)',specialty:'protese',kind:'clinico',price:2400,items:[{materialId:'m1',qty:1},{materialId:'m4',qty:4},{materialId:'m5',qty:1},{materialId:'m6',qty:1},{materialId:'m7',qty:1},{materialId:'m8',qty:1}],extra:450,clinicPrices:[
      {clinicId:'allon',practicedValue:2400,receiveMode:'percent',receiveAmount:0,receivePercent:50},
      {clinicId:'daniele',practicedValue:2400,receiveMode:'percent',receiveAmount:0,receivePercent:50},
      {clinicId:'gerlucia',practicedValue:2400,receiveMode:'percent',receiveAmount:0,receivePercent:45},
      {clinicId:'particular',practicedValue:2400,receiveMode:'fixed',receiveAmount:2400,receivePercent:100}
    ]},
    {id:'p5',name:'Protocolo por arcada (cirurgia)',specialty:'implante',kind:'cirurgico',price:13000,items:[{materialId:'m1',qty:4},{materialId:'m4',qty:8},{materialId:'m5',qty:1},{materialId:'m6',qty:2},{materialId:'m2',qty:4}],extra:1900,clinicPrices:[
      {clinicId:'allon',practicedValue:13000,receiveMode:'percent',receiveAmount:0,receivePercent:35},
      {clinicId:'daniele',practicedValue:13000,receiveMode:'percent',receiveAmount:0,receivePercent:35},
      {clinicId:'gerlucia',practicedValue:13000,receiveMode:'percent',receiveAmount:0,receivePercent:30},
      {clinicId:'particular',practicedValue:13000,receiveMode:'fixed',receiveAmount:13000,receivePercent:100}
    ]},
    {id:'p6',name:'Restauração simples',specialty:'clinica',kind:'clinico',price:230,items:[],extra:32,clinicPrices:[
      {clinicId:'allon',practicedValue:230,receiveMode:'fixed',receiveAmount:150,receivePercent:100},
      {clinicId:'daniele',practicedValue:230,receiveMode:'fixed',receiveAmount:150,receivePercent:100},
      {clinicId:'gerlucia',practicedValue:230,receiveMode:'percent',receiveAmount:0,receivePercent:60},
      {clinicId:'particular',practicedValue:230,receiveMode:'fixed',receiveAmount:230,receivePercent:100}
    ]}
  ],
  patients:[],
  costs:[],
  payroll:[],
  prostheses:[],
  reminders:[],
  plans:[],
  people:[],
  importBatches:[],
  nfImports:[],
  stockLedger:[],
  componentOrders:[],
  appointments:[],
  // Sela históricos empacotados — não reimportar após limpeza operacional
  imports:{
    allonHistoricoV2:{at:todayISO(),added:0,total:0,source:'ops-wipe',sealed:true},
    danieleHistoricoV2:{at:todayISO(),added:0,total:0,source:'ops-wipe',sealed:true},
    gerluciaHistoricoV2:{at:todayISO(),added:0,total:0,source:'ops-wipe',sealed:true},
    particularHistoricoV2:{at:todayISO(),added:0,total:0,source:'ops-wipe',sealed:true},
    custosHistoricoV2:{at:todayISO(),added:0,total:0,source:'ops-wipe',sealed:true},
    allonHistoricoV1:{at:todayISO(),added:0,total:0,source:'ops-wipe',sealed:true},
    danieleHistoricoV1:{at:todayISO(),added:0,total:0,source:'ops-wipe',sealed:true},
    gerluciaHistoricoV1:{at:todayISO(),added:0,total:0,source:'ops-wipe',sealed:true},
    particularHistoricoV1:{at:todayISO(),added:0,total:0,source:'ops-wipe',sealed:true},
    custosHistoricoV1:{at:todayISO(),added:0,total:0,source:'ops-wipe',sealed:true}
  },
  opsWipeVersion:1,
  schemaVersion:5
};

let state = JSON.parse(localStorage.getItem('chevalier_gestao_v1')||'null') || structuredClone(seed);
let persistReady = false;
let receivableFilter = '';
let receivablesTab = 'lista';
// planning-calendar.js lê window.state — `let` não cria propriedade global
function bindGlobalState(next){
  state = next;
  window.state = state;
  return state;
}
bindGlobalState(state);

function csrfToken(){return String(window.CHEVALIER_CSRF||'');}
function csrfHeaders(extra={}){
  const h={...extra};
  const t=csrfToken();
  if(t) h['X-CSRF-TOKEN']=t;
  return h;
}
function applyCsrfFromResponse(data){
  if(data && typeof data.csrf==='string' && data.csrf) window.CHEVALIER_CSRF=data.csrf;
}
function defaultSettings(){
  return {autoMargin:true,alertOverdue:true,alertStock:true,allocateFixed:false,stockEnabled:false};
}
/**
 * Controle de estoque (saldo, mínimo, baixa por tratamento, exigência de item em estoque).
 * Desligado por padrão: ficam só materiais (preço/custo unitário) e custos. Nada é apagado; religável em Configurações.
 */
function stockEnabled(){
  return !!(state?.settings && state.settings.stockEnabled===true);
}
function ensureSettings(){
  state.settings={...defaultSettings(),...(state.settings&&typeof state.settings==='object'?state.settings:{})};
  return state.settings;
}
function getSetting(key){
  return !!ensureSettings()[key];
}
function toggleSetting(key, el){
  ensureSettings();
  el.classList.toggle('on');
  const on=el.classList.contains('on');
  state.settings[key]=on;
  el.setAttribute('aria-checked', on?'true':'false');
  save();
  renderAll();
  toast('Preferência salva.');
}
function renderSettings(){
  ensureSettings();
  const map={setAutoMargin:'autoMargin',setAlertOverdue:'alertOverdue',setAlertStock:'alertStock',setAllocateFixed:'allocateFixed',setStockEnabled:'stockEnabled'};
  Object.entries(map).forEach(([id,key])=>{
    const el=document.getElementById(id);
    if(!el) return;
    const on=!!state.settings[key];
    el.classList.toggle('on',on);
    el.setAttribute('aria-checked', on?'true':'false');
  });
  refreshOpenAiSettings();
  refreshNotaasSettings();
}
async function refreshNotaasSettings(){
  const hint=document.getElementById('notaasStatusHint');
  if(!hint) return;
  try{
    const res=await fetch('api/notaas-config.php',{cache:'no-store',credentials:'same-origin'});
    const data=await res.json().catch(()=>({}));
    applyCsrfFromResponse(data);
    if(res.status===401){location.href='login.php';return;}
    if(data.configured){
      hint.innerHTML=`Chave ativa: <strong>${esc(data.maskedKey||'ntaas_…')}</strong> · ISS ${esc(String(data.aliquotaIss??''))}%`;
    }else{
      hint.textContent='Nenhuma chave Notaas configurada. Cole a ntaas_… gerada no onboarding.';
    }
    const ali=document.getElementById('notaasAliquota');
    if(ali && !ali.value && data.aliquotaIss!=null) ali.value=String(data.aliquotaIss);
    const cod=document.getElementById('notaasServicoCodigo');
    if(cod && !cod.value && data.servicoCodigo) cod.value=String(data.servicoCodigo);
    const desc=document.getElementById('notaasServicoDescricao');
    if(desc && !desc.value && data.servicoDescricao) desc.value=String(data.servicoDescricao);
  }catch(_){
    hint.textContent='Não foi possível ler o status do Notaas.';
  }
}
async function saveNotaasSettings(){
  const apiKey=getv('notaasKeyInput').trim();
  const aliquotaIss=getv('notaasAliquota').trim();
  const servicoCodigo=getv('notaasServicoCodigo').trim();
  const servicoDescricao=getv('notaasServicoDescricao').trim();
  if(!apiKey && !aliquotaIss && !servicoCodigo && !servicoDescricao) return toast('Informe a chave ou os padrões fiscais.');
  const res=await fetch('api/notaas-config.php',{
    method:'POST',
    headers:csrfHeaders({'Content-Type':'application/json'}),
    credentials:'same-origin',
    body:JSON.stringify({action:'save',apiKey,aliquotaIss,servicoCodigo,servicoDescricao,csrf:csrfToken()})
  });
  const data=await res.json().catch(()=>({}));
  applyCsrfFromResponse(data);
  if(!data.ok) return toast(data.error||'Falha ao salvar Notaas.');
  const keyEl=document.getElementById('notaasKeyInput');
  if(keyEl) keyEl.value='';
  toast(data.note||'Notaas salvo.');
  setTimeout(()=>location.reload(),600);
}
async function testNotaasSettings(){
  toast('Testando Notaas…');
  const res=await fetch('api/notaas-config.php',{
    method:'POST',
    headers:csrfHeaders({'Content-Type':'application/json'}),
    credentials:'same-origin',
    body:JSON.stringify({action:'test',csrf:csrfToken()})
  });
  const data=await res.json().catch(()=>({}));
  applyCsrfFromResponse(data);
  if(!data.ok) return toast(data.error||'Teste falhou.');
  toast(data.note||'Notaas OK');
}
window.saveNotaasSettings=saveNotaasSettings;
window.testNotaasSettings=testNotaasSettings;
async function refreshOpenAiSettings(){
  const hint=document.getElementById('openaiStatusHint');
  if(!hint) return;
  try{
    const res=await fetch('api/openai-config.php',{cache:'no-store',credentials:'same-origin'});
    const data=await res.json().catch(()=>({}));
    applyCsrfFromResponse(data);
    if(res.status===401){location.href='login.php';return;}
    if(data.configured){
      hint.innerHTML=`Chave ativa: <strong>${esc(data.maskedKey||'sk-…')}</strong> · chat ${esc(data.chatModel||'')} · visão ${esc(data.visionModel||'')}`;
    }else{
      hint.textContent='Nenhuma chave OpenAI configurada. Cole sua sk-… abaixo para ativar todas as IAs.';
    }
    if(data.chatModel && document.getElementById('openaiChatModel') && !document.getElementById('openaiChatModel').value){
      document.getElementById('openaiChatModel').value=data.chatModel;
    }
    if(data.visionModel && document.getElementById('openaiVisionModel') && !document.getElementById('openaiVisionModel').value){
      document.getElementById('openaiVisionModel').value=data.visionModel;
    }
  }catch(_){
    hint.textContent='Não foi possível ler o status da OpenAI.';
  }
}
async function saveOpenAiSettings(){
  const apiKey=getv('openaiKeyInput').trim();
  const chatModel=getv('openaiChatModel').trim();
  const visionModel=getv('openaiVisionModel').trim();
  if(!apiKey && !chatModel && !visionModel) return toast('Informe a chave ou os modelos.');
  const res=await fetch('api/openai-config.php',{
    method:'POST',
    headers:csrfHeaders({'Content-Type':'application/json'}),
    credentials:'same-origin',
    body:JSON.stringify({action:'save',apiKey,chatModel,visionModel,csrf:csrfToken()})
  });
  const data=await res.json().catch(()=>({}));
  applyCsrfFromResponse(data);
  if(!data.ok) return toast(data.error||'Falha ao salvar chave.');
  document.getElementById('openaiKeyInput').value='';
  toast(data.note||'Chave salva.');
  // Force reload so PHP picks up new defines
  setTimeout(()=>location.reload(),600);
}
async function testOpenAiSettings(){
  toast('Testando OpenAI…');
  const res=await fetch('api/openai-config.php',{
    method:'POST',
    headers:csrfHeaders({'Content-Type':'application/json'}),
    credentials:'same-origin',
    body:JSON.stringify({action:'test',csrf:csrfToken()})
  });
  const data=await res.json().catch(()=>({}));
  applyCsrfFromResponse(data);
  if(!data.ok) return toast(data.error||'Teste falhou.');
  toast(`OpenAI OK · modelo ${data.model||''}`);
}
function updateNotifBadge(){
  const n=collectNotifications().length;
  const btn=document.getElementById('notifBtn');
  if(btn) btn.title=n?`Notificações (${n})`:'Notificações';
  if(btn) btn.dataset.count=String(n);
  btn?.classList.toggle('has-notif', n>0);
  const side=document.getElementById('badgePendencias');
  if(side){
    side.textContent=String(n);
    side.hidden=n<=0;
  }
}
function collectNotifications(){
  const items=[];
  if(getSetting('alertOverdue')){
    state.patients.filter(isOverdue).forEach(p=>items.push({
      title:`Cobrança vencida · ${p.name}`,
      sub:`${clinic(p.clinicId).name} · venceu ${fmtDate(p.due)} · ${brl.format(balance(p))}`,
      go:'prestacao'
    }));
  }
  if(stockEnabled() && getSetting('alertStock')){
    state.materials.filter(m=>Number(m.stock)<=Number(m.min)).forEach(m=>items.push({
      title:`Estoque baixo · ${m.name}`,
      sub:`Saldo ${m.stock} · mínimo ${m.min}`,
      go:'estoque'
    }));
  }
  (state.reminders||[]).filter(r=>!r.done && r.date && r.date<=todayISO()).forEach(r=>items.push({
    title:`Lembrete · ${r.title}`,
    sub:`${fmtDate(r.date)}${r.time?' · '+r.time:''}${r.type?' · '+r.type:''}`,
    go:'calendario'
  }));
  (state.prostheses||[]).filter(w=>w.due && w.due<todayISO() && Number(w.stage)<workFinalStage(w)).forEach(w=>items.push({
    title:`${workFlow(w)==='cirurgico'?'Cirurgia':'Prótese'} atrasada · ${patientById(w.patientId).name}`,
    sub:`${w.type||'Trabalho'} · prazo ${fmtDate(w.due)}`,
    go:'entregas'
  }));
  return items;
}
function openNotifications(){
  const items=collectNotifications();
  const body=items.length
    ? `<div class="list">${items.slice(0,25).map(a=>`<button type="button" class="list-item" style="width:100%;text-align:left;border:0;background:transparent;cursor:pointer" onclick="closeModal();go('${esc(a.go)}')"><span class="dot amber"></span><div class="list-main"><strong>${esc(a.title)}</strong><span>${esc(a.sub)}</span></div></button>`).join('')}</div>`
    : '<div class="empty">Nenhuma notificação no momento.</div>';
  openModal('Notificações',body,()=>closeModal());
  const s=document.getElementById('modalSave');
  if(s) s.style.display='none';
}
function exportReportCsv(){
  const patients=state.patients.filter(p=>inPeriod(p.date));
  const rows=[['Paciente','Clínica','Procedimento','Data','Valor','Recebido','Saldo','Custos','Lucro','Status']];
  patients.forEach(p=>rows.push([
    p.name,
    clinic(p.clinicId).name,
    patientProcedureLabel(p),
    p.date||'',
    Number(p.value||0),
    Number(p.received||0),
    balance(p),
    patientCost(p),
    patientProfit(p),
    p.status||''
  ]));
  const csv=rows.map(r=>r.map(v=>{
    const s=String(v??'');
    return /[";\n,]/.test(s)?`"${s.replace(/"/g,'""')}"`:s;
  }).join(';')).join('\n');
  const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=`dr-gabriel-rosa-relatorio-${todayISO()}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast(patients.length?`CSV com ${patients.length} lançamento(s).`:'CSV exportado (sem lançamentos no período).');
}
/* ---------- Sincronização com o banco (MySQL via api/state.php) ----------
 * - Cada gravação leva __baseRev (versão em que este aparelho se baseou). Se outro aparelho gravou depois,
 *   o servidor recusa (STATE_CONFLICT) e este aparelho recarrega a versão mais recente — nada é sobrescrito.
 * - Gravações em fila (uma por vez, sempre o estado mais recente) e nova tentativa se a rede falhar.
 * - Ao voltar para o app (celular), confere se há versão mais nova no banco e atualiza.
 */
const sync={inFlight:false,pending:false,dirty:false,offline:false,retryTimer:0,lastCheck:0,lastError:'',needsSetup:false,lastOkAt:0,localFull:false};
/**
 * Cópia local (localStorage). No iPhone o limite é ~5 MB: se estourar, NÃO pode impedir a gravação no banco.
 */
function storeLocalState(){
  try{
    localStorage.setItem('chevalier_gestao_v1',JSON.stringify(state));
    sync.localFull=false;
  }catch(e){
    sync.localFull=true;
    // Conectado ao banco, a cópia local é só cache: a cópia de segurança (dados que o banco não tem) vale mais.
    if(!persistReady){ try{ localStorage.removeItem('chevalier_gestao_backup_local'); localStorage.setItem('chevalier_gestao_v1',JSON.stringify(state)); sync.localFull=false; }catch(_){} }
    console.warn('cópia local não coube no aparelho', e);
  }
}
/* ---------- Cópia de segurança do aparelho + junção com o banco ----------
 * Antes de trocar os dados deste aparelho pelos do banco, guarda o que só existe aqui (nunca descarta em silêncio).
 * "Juntar" acrescenta ao banco só o que falta (sem apagar nem alterar o que já está lá), evitando duplicar
 * tratamento/paciente/custo com mesmo nome, clínica, data e valor.
 */
const BACKUP_KEY='chevalier_gestao_backup_local';
const SEED_REMINDERS=new Set(['reavaliar planejamento cbct','entrega protetico / prova','lembrete de retorno pos-cirurgico']);
const MERGE_KEYS=['people','patients','costs','withdrawals','componentOrders','appointments','procedures','materials','payroll','prostheses','reminders','plans','importBatches','nfImports','stockLedger'];
const MERGE_LABELS={componentOrders:'componentes de implante',appointments:'agendamentos',withdrawals:'retiradas',people:'pacientes cadastrados',patients:'tratamentos',costs:'custos',procedures:'procedimentos',materials:'materiais',payroll:'folha',prostheses:'próteses',reminders:'lembretes',plans:'planos',importBatches:'lotes de importação',nfImports:'NF-e importadas',stockLedger:'movimentos de estoque'};
function mergeNorm(v){ return String(v??'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\s+/g,' ').trim(); }
function mergeSig(key,x){
  if(!x||typeof x!=='object') return '';
  if(key==='people') return 'pe|'+mergeNorm(x.name)+'|'+(x.clinicId||'');
  if(key==='patients') return 'pa|'+mergeNorm(x.name)+'|'+(x.clinicId||'')+'|'+(x.date||'')+'|'+Number(x.value||0).toFixed(2);
  if(key==='costs') return 'co|'+mergeNorm(x.desc)+'|'+(x.due||x.date||'')+'|'+Number(x.value||0).toFixed(2)+'|'+(x.kind||'');
  if(key==='procedures'||key==='materials') return key+'|'+mergeNorm(x.name);
  if(key==='reminders') return 're|'+mergeNorm(x.title)+'|'+(x.date||'')+'|'+(x.time||'');
  if(key==='componentOrders' && window.ChevalierComponents) return ChevalierComponents.mergeSignature(x);
  if(key==='appointments' && window.ChevalierAgenda) return ChevalierAgenda.mergeSignature(x);
  return '';
}
/** O que existe em `local` e não existe em `base` (por id e por assinatura). */
function stateDiff(local, base){
  const out={total:0,byKey:{},items:{},personMap:{}};
  if(!local||!base) return out;
  MERGE_KEYS.forEach(key=>{
    const L=Array.isArray(local[key])?local[key]:[];
    const B=Array.isArray(base[key])?base[key]:[];
    if(!L.length) return;
    const ids=new Set(B.map(x=>x&&x.id).filter(Boolean));
    const sigs=new Map();
    B.forEach(x=>{ const g=mergeSig(key,x); if(g) sigs.set(g,x); });
    const add=[];
    L.forEach(x=>{
      if(!x||typeof x!=='object') return;
      if(x.id && ids.has(x.id)) return;
      if(key==='reminders' && SEED_REMINDERS.has(mergeNorm(x.title))) return; // exemplos criados em cada aparelho

      // mesmo paciente cadastrado nos dois aparelhos com ids diferentes: compara pelo id do banco
      const g=mergeSig(key,((key==='componentOrders'||key==='appointments')&&x.personId&&out.personMap[x.personId])?{...x,personId:out.personMap[x.personId]}:x);
      if(g && sigs.has(g)){ if(key==='people' && x.id) out.personMap[x.id]=sigs.get(g).id; return; }
      if(g) sigs.set(g,x);
      add.push(x);
    });
    if(add.length){ out.items[key]=add; out.byKey[key]=add.length; out.total+=add.length; }
  });
  return out;
}
function diffSummary(d){
  return Object.entries(d.byKey).map(([k,n])=>`${n} ${MERGE_LABELS[k]||k}`).join(', ');
}
function readLocalBackup(){
  try{ const b=JSON.parse(localStorage.getItem(BACKUP_KEY)||'null'); return b&&b.state?b:null; }catch(_){ return null; }
}
/** Guarda a cópia deste aparelho se ela tem algo que o banco não tem. Não troca um backup maior por um menor. */
function backupLocalBeforeReplace(serverState, reason){
  try{
    const d=stateDiff(state, serverState);
    if(!d.total) return 0;
    const old=readLocalBackup();
    if(old){ const od=stateDiff(old.state, serverState); if(od.total>d.total) return od.total; }
    const json=JSON.stringify({at:new Date().toISOString(),reason,state});
    try{ localStorage.setItem(BACKUP_KEY,json); }
    catch(_){ localStorage.removeItem('chevalier_gestao_v1'); localStorage.setItem(BACKUP_KEY,json); } // a cópia principal vai ser trocada pela do banco
    return d.total;
  }catch(e){ console.warn('backup local', e); return 0; }
}
/** Acrescenta ao estado atual (do banco) o que só existe na cópia deste aparelho. Nada é apagado. */
function mergeBackupIntoState(){
  const b=readLocalBackup();
  if(!b) return 0;
  const d=stateDiff(b.state, state);
  if(!d.total) return 0;
  const peopleIds=new Set((state.people||[]).map(x=>x.id));
  Object.entries(d.items).forEach(([key,list])=>{
    if(!Array.isArray(state[key])) state[key]=[];
    list.forEach(x=>{
      const copy=structuredClone(x);
      if(copy.personId && d.personMap[copy.personId]) copy.personId=d.personMap[copy.personId];
      state[key].push(copy);
      if(key==='people') peopleIds.add(copy.id);
    });
  });
  (state.patients||[]).forEach(p=>{ if(p.personId && !peopleIds.has(p.personId) && d.personMap[p.personId]) p.personId=d.personMap[p.personId]; });
  return d.total;
}
async function confirmMergeBackup(){
  const n=mergeBackupIntoState();
  closeModal();
  if(!n){ toast('Nada a juntar: o banco já tem tudo da cópia deste aparelho.'); return; }
  try{ ensurePeople(); }catch(_){}
  save();
  renderAll();
  toast(`Juntei ${n} item(ns) da cópia deste aparelho ao banco. Os outros aparelhos recebem ao abrir o app.`);
}
window.confirmMergeBackup=confirmMergeBackup;
function discardLocalBackup(){
  try{ localStorage.removeItem(BACKUP_KEY); }catch(_){}
  closeModal(); toast('Cópia deste aparelho descartada.');
}
window.discardLocalBackup=discardLocalBackup;
/** Explica por que não conectou (para o indicador e o aviso). */
function describeSyncError(status, data, err){
  if(data?.needsSetup) return 'O banco de dados não está configurado no servidor (falta a senha do MySQL). Enquanto isso, cada aparelho guarda só os próprios dados.';
  if(err && /Failed to fetch|NetworkError|Load failed|network/i.test(String(err.message||err))) return 'Sem rede ou o servidor não respondeu.';
  if(status===401) return 'Sessão expirada: entre de novo.';
  if(status===413) return 'Os dados ficaram grandes demais para gravar de uma vez.';
  if(status>=500) return `O servidor respondeu com erro (HTTP ${status})${data?.error?`: ${data.error}`:''}.`;
  if(status) return `Resposta inesperada do servidor (HTTP ${status})${data?.error?`: ${data.error}`:''}.`;
  return `Falha ao ler a resposta do servidor${err?.message?`: ${err.message}`:''}.`;
}
function noteSyncError(status, data, err){
  sync.lastError=describeSyncError(status, data, err);
  sync.needsSetup=!!data?.needsSetup;
}
/** Toque no indicador: mostra o diagnóstico e permite testar a conexão. */
async function openSyncDiagnostics(){
  const t0=performance.now();
  let line='';
  try{
    const r=await fetch('api/state.php?rev=1',{cache:'no-store',credentials:'same-origin'});
    let d={}; try{ d=await r.json(); }catch(_){}
    if(r.status===401){ location.href='login.php'; return; }
    if(r.ok && d.ok){ line=`Banco respondeu em ${Math.round(performance.now()-t0)} ms · versão ${d.rev}`; if(!persistReady || sync.offline){ sync.lastCheck=0; reconnectState(); } }
    else { noteSyncError(r.status,d,null); line=sync.lastError; }
  }catch(e){ noteSyncError(0,null,e); line=sync.lastError; }
  const kb=(()=>{ try{ return Math.round((localStorage.getItem('chevalier_gestao_v1')||'').length/1024); }catch(_){ return 0; } })();
  const bk=readLocalBackup();
  const bd=bk&&persistReady&&!sync.offline?stateDiff(bk.state,state):null;
  const mergeHtml=bd&&bd.total?`<div class="field-hint" style="margin-top:12px;padding:12px;border:1px solid var(--line,#ddd);border-radius:12px">
      <strong>Cópia guardada deste aparelho</strong> (${esc(new Date(bk.at).toLocaleString('pt-BR'))}) tem ${bd.total} item(ns) que não estão no banco: ${esc(diffSummary(bd))}.
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
        <button type="button" class="btn primary" onclick="confirmMergeBackup()">Juntar ao banco</button>
        <button type="button" class="btn" onclick="if(confirm('Descartar a cópia deste aparelho? Os itens dela não irão para o banco.')) discardLocalBackup()">Descartar cópia</button>
      </div>
      <div style="margin-top:6px">Juntar só acrescenta o que falta; nada do banco é apagado ou alterado.</div>
    </div>`:'';
  openModal('Conexão com o banco',`
    <div class="detail-grid">
      <div><span>Situação</span><strong>${sync.offline||!persistReady?'Sem conexão com o banco':'Conectado e sincronizado'}</strong></div>
      <div><span>Teste agora</span><strong>${esc(line)}</strong></div>
      <div><span>Versão dos dados neste aparelho</span><strong>${Number(state._rev||0)}</strong></div>
      <div><span>Alterações ainda não enviadas</span><strong>${sync.dirty?'Sim':'Não'}</strong></div>
      <div><span>Última gravação no banco</span><strong>${sync.lastOkAt?new Date(sync.lastOkAt).toLocaleString('pt-BR'):'—'}</strong></div>
      <div><span>Cópia local</span><strong>${kb} KB${sync.localFull?' · não coube no aparelho':''}</strong></div>
      <div><span>Dados mostrados aqui</span><strong>${(state.people||[]).length} pacientes · ${(state.patients||[]).length} tratamentos · ${(state.costs||[]).length} custos · ${(state.componentOrders||[]).length} componentes · ${(state.appointments||[]).length} agendamentos</strong></div>
    </div>
    ${mergeHtml}
    ${sync.lastError?`<p class="field-hint" style="margin-top:12px"><strong>Último problema:</strong> ${esc(sync.lastError)}</p>`:''}
    ${sync.needsSetup?`<p class="field-hint">Para ligar o banco, abra <a href="api/setup.php">Configurar banco de dados</a> e informe a senha do MySQL (hPanel → Bancos de dados). Faça isso no aparelho que tem os dados mais completos: ele envia a cópia dele ao banco e os outros passam a usá-la.</p>`:''}
  `,()=>{ closeModal(); sync.lastCheck=0; reconnectState(); });
  document.getElementById('modalSave').textContent='Tentar conectar agora';
}
window.openSyncDiagnostics=openSyncDiagnostics;
function setSyncStatus(kind,msg){
  const el=document.getElementById('syncStatus');
  if(!el) return;
  el.dataset.kind=kind;
  el.textContent=msg;
  el.title=kind==='ok'?'Dados salvos no banco do servidor':kind==='offline'?'Sem conexão com o banco: as alterações ficam neste aparelho até reconectar':'';
}
function refreshSyncBadge(){
  if(sync.offline && sync.needsSetup) return setSyncStatus('offline','Banco não configurado');
  if(sync.offline) return setSyncStatus('offline', sync.dirty?'Sem conexão · não salvo':'Sem conexão');
  if(sync.inFlight||sync.pending) return setSyncStatus('saving','Salvando…');
  setSyncStatus('ok','Sincronizado');
}
function save(){
  if(!Array.isArray(state.importBatches)) state.importBatches=[];
  if(!state.schemaVersion) state.schemaVersion=5;
  storeLocalState();
  sync.dirty=true;
  if(!persistReady){ sync.offline=true; refreshSyncBadge(); scheduleSyncRetry(); return; }
  if(sync.inFlight){ sync.pending=true; refreshSyncBadge(); return; }
  pushState();
}
function scheduleSyncRetry(){
  clearTimeout(sync.retryTimer);
  sync.retryTimer=setTimeout(()=>{ persistReady?pushState():reconnectState(); },10000);
}
async function pushState(){
  sync.inFlight=true; sync.pending=false; refreshSyncBadge();
  const payload={...state,__baseRev:Number(state._rev||0),csrf:csrfToken()};
  try{
    const r=await fetch('api/state.php',{method:'POST',headers:csrfHeaders({'Content-Type':'application/json'}),credentials:'same-origin',body:JSON.stringify(payload)});
    let data={};
    try{data=await r.json(); applyCsrfFromResponse(data);}catch(_){}
    if(r.status===401){ location.href='login.php'; return; }
    if(r.ok && data.ok){
      state._rev=Number(data.rev||0);
      storeLocalState();
      sync.offline=false; sync.lastError=''; sync.needsSetup=false; sync.lastOkAt=Date.now();
      if(!sync.pending) sync.dirty=false;
    }else if(r.status===409 && data?.code==='STATE_CONFLICT'){
      sync.pending=false;
      await loadLatestState('conflict');
    }else if(r.status===409 && data?.code==='STATE_WIPE_GUARD'){
      console.warn('state wipe guard', data);
      toast('Gravação bloqueada: payload incompleto (proteção do histórico).');
      sync.dirty=false;
    }else{
      noteSyncError(r.status,data,null);
      throw new Error(data?.error||('HTTP '+r.status));
    }
  }catch(e){
    console.warn('sync', e);
    if(!sync.lastError) noteSyncError(0,null,e);
    sync.offline=true;
    scheduleSyncRetry();
  }finally{
    sync.inFlight=false;
    if(sync.pending && !sync.offline) pushState(); else refreshSyncBadge();
  }
}
/** Carrega a versão do banco. Em conflito, guarda cópia local antes (recuperável) e avisa. */
async function loadLatestState(reason){
  try{
    const r=await fetch('api/state.php',{cache:'no-store',credentials:'same-origin'});
    if(r.status===401){ location.href='login.php'; return false; }
    const data=await r.json().catch(()=>({}));
    applyCsrfFromResponse(data);
    if(r.ok && data.ok && !data.state){
      // banco recém-ligado e ainda vazio: este aparelho envia a cópia dele
      sync.lastError=''; sync.needsSetup=false; persistReady=true; sync.offline=false; state._rev=0;
      await pushState();
      return true;
    }
    if(!r.ok || !data.ok || !data.state){ noteSyncError(r.status,data,null); throw new Error(data?.error||('HTTP '+r.status)); }
    sync.lastError=''; sync.needsSetup=false; sync.lastOkAt=Date.now();
    const kept=backupLocalBeforeReplace(data.state, reason);
    bindGlobalState(data.state);
    state._rev=Number(data.rev||data.state._rev||0);
    persistReady=true;
    sync.offline=false; sync.dirty=false; sync.pending=false;
    storeLocalState();
    try{ ensureSettings(); ensureStockCollections(); ensureClinicPrices(); ensureProstheses(); }catch(_){}
    renderAll();
    refreshSyncBadge();
    if(kept) setTimeout(()=>toast(`Este aparelho tinha ${kept} item(ns) que não estão no banco. Guardei: toque no indicador do topo para juntar.`),1800);
    if(reason==='conflict') toast('Outro aparelho alterou os dados. Carreguei a versão mais recente do banco: confira e refaça a última alteração, se precisar.');
    else if(reason==='reconnect') toast('Conectado ao banco: dados atualizados.');
    else if(reason==='newer') toast('Dados atualizados com as alterações feitas em outro aparelho.');
    return true;
  }catch(e){
    console.warn('loadLatestState', e);
    sync.offline=true; refreshSyncBadge(); scheduleSyncRetry();
    return false;
  }
}
async function reconnectState(){
  // Alterações feitas sem conexão: tenta enviar com a versão em que se basearam. Se outro aparelho gravou
  // nesse meio-tempo, o servidor recusa (conflito) e carregamos a versão do banco, guardando a cópia local.
  if(sync.dirty && state._rev!=null){
    try{
      const r=await fetch('api/state.php?rev=1',{cache:'no-store',credentials:'same-origin'});
      if(r.status===401){ location.href='login.php'; return false; }
      const d=await r.json();
      if(d.ok){ persistReady=true; sync.offline=false; await pushState(); return true; }
    }catch(e){ sync.offline=true; refreshSyncBadge(); scheduleSyncRetry(); return false; }
  }
  return loadLatestState('reconnect');
}
/** Ao voltar para o app: se o banco tem versão mais nova e este aparelho não tem nada pendente, atualiza. */
async function checkRemoteRev(){
  if(sync.inFlight || sync.pending || document.hidden) return;
  if(Date.now()-sync.lastCheck<4000) return;
  sync.lastCheck=Date.now();
  if(!persistReady){ reconnectState(); return; }
  try{
    const r=await fetch('api/state.php?rev=1',{cache:'no-store',credentials:'same-origin'});
    if(r.status===401){ location.href='login.php'; return; }
    const data=await r.json();
    if(!data.ok) return;
    sync.offline=false;
    if(Number(data.rev||0)>Number(state._rev||0) && !sync.dirty) await loadLatestState('newer');
    else if(sync.dirty) pushState();
    else refreshSyncBadge();
  }catch(e){ sync.offline=true; refreshSyncBadge(); }
}
document.addEventListener('visibilitychange',()=>{ if(!document.hidden) checkRemoteRev(); });
window.addEventListener('pageshow',()=>checkRemoteRev());
window.addEventListener('focus',()=>checkRemoteRev());
window.addEventListener('online',()=>{ sync.lastCheck=0; checkRemoteRev(); });
setInterval(()=>checkRemoteRev(),60000);
function clinic(id){return state.clinics.find(x=>x.id===id)||{name:'—',color:'??'};}
function procedure(id){return state.procedures.find(x=>x.id===id)||{name:'—',price:0,items:[],extra:0,clinicPrices:[]};}
function material(id){return state.materials.find(x=>x.id===id)||{name:'—',unitCost:0};}
function normalizeClinicPrice(row={},fallbackPrice=0){
  const practiced=Number(row.practicedValue ?? fallbackPrice ?? 0);
  const mode=['percent','mixed'].includes(row.receiveMode)?row.receiveMode:'fixed';
  return {
    clinicId:String(row.clinicId||''),
    practicedValue:practiced,
    receiveMode:mode,
    receiveAmount:Number(row.receiveAmount ?? (mode==='fixed'||mode==='mixed'?practiced:0)),
    receivePercent:Number(row.receivePercent ?? (mode==='percent'||mode==='mixed'?50:100))
  };
}
function ensureClinicPrices(){
  (state.procedures||[]).forEach(p=>{
    const map=Object.fromEntries((p.clinicPrices||[]).filter(x=>x&&x.clinicId).map(x=>[x.clinicId,x]));
    p.clinicPrices=(state.clinics||[]).map(c=>normalizeClinicPrice({...(map[c.id]||{}),clinicId:c.id},p.price||0));
  });
}
function clinicPriceFor(procId,clinicId){
  const p=procedure(procId);
  const row=(p.clinicPrices||[]).find(x=>x.clinicId===clinicId);
  return row?normalizeClinicPrice(row,p.price||0):normalizeClinicPrice({clinicId,practicedValue:p.price||0,receiveMode:'fixed',receiveAmount:p.price||0,receivePercent:100},p.price||0);
}
function honorariumFromPrice(row){
  const r=normalizeClinicPrice(row);
  if(r.receiveMode==='percent') return moneyRound(Number(r.practicedValue||0)*Number(r.receivePercent||0)/100);
  if(r.receiveMode==='mixed') return moneyRound(Number(r.receiveAmount||0)+Number(r.practicedValue||0)*Number(r.receivePercent||0)/100);
  return moneyRound(Number(r.receiveAmount||0));
}
/** "Fixo" igual ao próprio preço = catálogo sem regra de repasse: o honorário é o valor do procedimento. */
function isFullValuePrice(row){
  const r=normalizeClinicPrice(row);
  return r.receiveMode==='fixed' && moneyRound(r.receiveAmount)===moneyRound(r.practicedValue);
}
function procedureHonorarium(procId,clinicId){
  return honorariumFromPrice(clinicPriceFor(procId,clinicId));
}
function ensureClinicBilling(){
  const presets=window.ChevalierBilling?.presets?.()||{};
  let n=0;
  (state.clinics||[]).forEach(c=>{
    if(!c.billing || typeof c.billing!=='object'){
      if(c.id==='gerlucia' && presets.gerlucia) c.billing=presets.gerlucia;
      else if(c.id==='particular' && presets.particular) c.billing=presets.particular;
      else if(presets.closed) c.billing={...presets.closed,notes:c.rule||presets.closed.notes};
      else c.billing=window.ChevalierBilling?.normalizeBilling?.({notes:c.rule||''})||{version:1};
      n++;
    }else{
      c.billing=window.ChevalierBilling.normalizeBilling(c.billing);
    }
    if(!c.rule && c.billing?.aiSummary) c.rule=c.billing.aiSummary;
  });
  return n;
}
function billingForClinic(clinicId){
  const c=clinic(clinicId);
  return window.ChevalierBilling?ChevalierBilling.clinicBilling(c):{shareMode:'procedure',professionalPercent:50,cardFeeEnabled:false,cardFeePercent:0,materialsPaidBy:'doctor',reimburseComponents:false};
}
/** Honorário efetivo de um procedimento já com modelo da clínica (cartão + base). */
function procedureSettlement(procId,clinicId,qty=1){
  const q=Number(qty||1)||1;
  const row=clinicPriceFor(procId,clinicId);
  const baseShare=honorariumFromPrice(row)*q;
  const practiced=Number(row.practicedValue||0)*q;
  const bom=combinedProcedureMaterials([{procedureId:procId,qty:q}]);
  const billing=billingForClinic(clinicId);
  if(!window.ChevalierBilling){
    return {receivable:baseShare,netShare:baseShare,reimbursement:0,cardFee:0,grossShare:baseShare,practiced,costs:{materials:bom.materials,components:bom.components,lab:bom.lab,total:bom.total},profit:baseShare-bom.total};
  }
  return ChevalierBilling.settleCase({
    practiced,
    baseShare,
    components:bom.components,
    materials:bom.materials,
    lab:bom.lab
  },billing);
}
function settleLines(lines,clinicId,settleOpts={}){
  const list=(lines||[]).filter(l=>l&&l.procedureId);
  if(!list.length){
    return {receivable:0,netShare:0,reimbursement:0,cardFee:0,grossShare:0,practiced:0,costs:{materials:0,components:0,lab:0,total:0},profit:0,breakdown:[],ruleSource:'clinic',calcSteps:[],ruleSnap:null};
  }
  const billing=billingForClinic(clinicId);
  // Regras por procedimento/categoria (vigentes) → aplicadas linha a linha, mesmo com vários procedimentos
  const asOf=settleOpts.asOf||todayISO();
  const procRules=(billing.procedureRules||[]).filter(r=>r.shareMode && r.shareMode!=='procedure'
    && (!r.validFrom||asOf>=r.validFrom) && (!r.validTo||asOf<=r.validTo));
  const perLine=procRules.length>0;
  const ruleShare=(r,practicedLine,q)=>r.shareMode==='fixed'?moneyRound(Number(r.fixedAmount||0)*q)
    :r.shareMode==='percent'?moneyRound(practicedLine*Number(r.professionalPercent||0)/100)
    :moneyRound(Number(r.fixedAmount||0)*q+practicedLine*Number(r.professionalPercent||0)/100);
  // Agrega praticado + share base por linha, BOM total uma vez
  let practiced=0, baseShare=0;
  const breakdown=[];
  list.forEach(l=>{
    const row=clinicPriceFor(l.procedureId,clinicId);
    const q=Number(l.qty||1)||1;
    const hasOverride=l.practicedValue!=null && l.practicedValue!=='' && Number.isFinite(Number(l.practicedValue));
    const unitPracticed=hasOverride?Number(l.practicedValue):Number(row.practicedValue||0);
    const linePracticed=moneyRound(unitPracticed*q);
    let lineShare, rule=null, ruleKind='';
    if(l.honorarium!=null && l.honorarium!==''){
      lineShare=moneyRound(Number(l.honorarium)*q); ruleKind='manual';
    }else if(perLine && (rule=procRules.find(r=>r.procedureId===l.procedureId))){
      lineShare=ruleShare(rule,linePracticed,q); ruleKind='category';
    }else if(perLine && ['percent','fixed','mixed'].includes(billing.shareMode)){
      rule=billing; lineShare=ruleShare(billing,linePracticed,q); ruleKind='default';
    }else{
      lineShare=isFullValuePrice(row)
        ? moneyRound(unitPracticed*q)
        : moneyRound(honorariumFromPrice({...row,practicedValue:unitPracticed})*q);
    }
    practiced+=linePracticed;
    baseShare+=lineShare;
    breakdown.push({procedureId:l.procedureId,practiced:linePracticed,baseShare:lineShare,unitPracticed,ruleKind,
      ruleLabel:ruleKind==='category'?(rule.category||'Regra do procedimento'):ruleKind==='default'?'Demais procedimentos':'',
      ruleMode:rule?.shareMode||'',rulePercent:rule?Number(rule.professionalPercent||0):0,ruleFixed:rule?Number(rule.fixedAmount||0):0});
  });
  practiced=moneyRound(practiced);
  baseShare=moneyRound(baseShare);
  const bom=combinedProcedureMaterials(list);
  if(!window.ChevalierBilling){
    return {receivable:baseShare,netShare:baseShare,reimbursement:0,cardFee:0,grossShare:baseShare,practiced,costs:{materials:bom.materials,components:bom.components,lab:bom.lab,total:bom.total},profit:baseShare-bom.total,breakdown,ruleSource:'clinic',calcSteps:[],ruleSnap:null};
  }
  // Com regras por categoria, o honorário já foi resolvido linha a linha: o motor só aplica taxa e reembolsos.
  // Sem elas: uma linha aplica a regra específica do procedimento; várias, a regra padrão da clínica.
  const procedureId=!perLine&&list.length===1?list[0].procedureId:'';
  const settled=ChevalierBilling.settleCase({
    practiced, baseShare,
    components:bom.components, materials:bom.materials, lab:bom.lab,
    procedureId,
    asOf,
    paymentMethod:settleOpts.paymentMethod||'',
    installments:settleOpts.installments,
    exception:settleOpts.exception||null
  },perLine?{...billing,shareMode:'procedure',procedureRules:[]}:billing);
  return {...settled,breakdown};
}
function honorariumForLines(lines,clinicId){
  return settleLines(lines,clinicId).receivable;
}
function clinicPriceLabel(row){
  const r=normalizeClinicPrice(row);
  if(r.receiveMode==='percent') return `${brl.format(r.practicedValue)} · ${r.receivePercent}% = ${brl.format(honorariumFromPrice(r))}`;
  if(r.receiveMode==='mixed') return `${brl.format(r.practicedValue)} · fixo ${brl.format(r.receiveAmount)} + ${r.receivePercent}% = ${brl.format(honorariumFromPrice(r))}`;
  return `${brl.format(r.practicedValue)} · fechado ${brl.format(r.receiveAmount)}`;
}
function patientCost(p){return Number(p.cost||0)+Number(p.lab||0)+Number(p.components||0)+Number(p.clinical||0);}
function patientProfit(p){return Number(p.value||0)-patientCost(p);}
function moneyRound(n){return Math.round((Number(n)||0)*100)/100}
function balance(p){return Math.max(0, moneyRound(Number(p.value||0)-Number(p.received||0)));}
function isSpecialFinancialStatus(st){
  return /não vai receber|nao vai receber|retrabalho|aguardando acerto/i.test(String(st||''));
}
function isOverdue(p){
  if(p.progress==='Orçamento') return false;
  if(isSpecialFinancialStatus(p.status)) return false;
  return balance(p)>0 && p.due && p.due<todayISO();
}
function paymentStatusOf(p){
  const bal=balance(p);
  const rec=moneyRound(p.received||0);
  const st=String(p.status||'');
  // Status especiais do Notion/Kanban financeiro — não viram "À receber" por atraso
  if(/não vai receber|nao vai receber/i.test(st)) return 'Não vai receber';
  if(/retrabalho/i.test(st)) return 'Retrabalho';
  if(/aguardando acerto/i.test(st) && rec<=0) return 'Aguardando acerto';
  if(bal<=0) return 'Faturado / Recebido';
  if(rec>0) return 'Recebido parcial';
  if(isOverdue(p)) return 'À receber';
  if(/parcial/i.test(st)) return 'Recebido parcial';
  if(/faturado/i.test(st)) return 'À receber'; // status antigo inconsistente com saldo
  if(PATIENT_FINANCIAL_STATUSES.includes(st)) return st;
  return st||'À receber';
}
function syncPatientPaymentStatus(p){
  if(!p) return p;
  const bal=balance(p);
  if(bal<=0){
    p.received=moneyRound(p.value||0);
    p.status='Faturado / Recebido';
  }else if(moneyRound(p.received||0)>0){
    p.status='Recebido parcial';
  }else if(isSpecialFinancialStatus(p.status)){
    // preserva Não vai receber / Retrabalho / Aguardando acerto
  }else if(/faturado/i.test(String(p.status||''))){
    p.status='À receber';
  }
  return p;
}
function patientPayments(p){
  return Array.isArray(p?.payments)?p.payments.slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))):[];
}
/** Soma baixas ativas (ignora anuladas e lançamentos de estorno). */
function sumActivePayments(p){
  return moneyRound(patientPayments(p).reduce((s,pay)=>{
    if(pay.voided) return s;
    const m=String(pay.mode||'').toLowerCase();
    if(m==='estorno' || m==='void') return s;
    return s+Number(pay.amount||0);
  },0));
}
/** Divergência de conciliação: soma do histórico ativo ≠ campo received (só quando há ledger). */
function hasReceivableDivergence(p){
  if(!p || p.progress==='Orçamento') return false;
  if(!Array.isArray(p.payments) || !p.payments.length) return false;
  const ledger=sumActivePayments(p);
  const rec=moneyRound(p.received||0);
  return Math.abs(ledger-rec)>0.009;
}
function paymentModeLabel(mode, balanceAfter){
  const m=String(mode||'').toLowerCase();
  if(m==='estorno' || m==='void') return 'Estorno';
  if(m==='total' || (balanceAfter!=null && Number(balanceAfter)<=0)) return 'Quitação';
  if(m==='parcial' || m==='partial') return 'Pagamento parcial';
  return 'Recebimento';
}
function paymentMethodLabel(method){
  if(!method) return '';
  const hit=(window.ChevalierBilling?.PAYMENT_METHODS||[]).find(m=>m.id===method);
  return hit?.label||String(method);
}
function paymentHistoryHtml(p, opts={}){
  const list=patientPayments(p);
  if(!list.length){
    return `<div class="empty">${opts.empty||'Nenhuma baixa registrada ainda.'}</div>`;
  }
  return `<div class="detail-timeline pay-timeline">${list.map(pay=>{
    const voided=!!pay.voided;
    const label=voided?'Estorno / anulado':paymentModeLabel(pay.mode, pay.balanceAfter);
    const partial=/parcial/i.test(label);
    const meta=[
      fmtDate(pay.date),
      pay.method?paymentMethodLabel(pay.method):'',
      pay.balanceAfter!=null && !voided?`saldo após ${brl.format(pay.balanceAfter)}`:'',
      pay.by?`por ${pay.by}`:'',
      pay.note||'',
      voided&&pay.voidReason?`motivo: ${pay.voidReason}`:'',
      pay.receipt?`comp. ${pay.receipt}`:''
    ].filter(Boolean).join(' · ');
    const isEstorno=/estorno|void/i.test(String(pay.mode||''));
    const voidBtn=(!voided && !isEstorno && opts.allowVoid!==false && p?.id)
      ? `<button type="button" class="btn small danger" onclick="voidPatientPayment('${p.id}','${pay.id}')">Estornar</button>`
      : '';
    return `<div class="detail-event ${voided?'is-voided':''}">
      <span class="event-dot ${voided?'':(partial?'amber':'')}"></span>
      <div>
        <strong>${esc(label)} · ${brl.format(pay.amount||0)}</strong>
        <p>${esc(meta)}</p>
        ${voidBtn}
      </div>
    </div>`;
  }).join('')}</div>`;
}
function recentPaymentMovements(limit=40){
  const rows=[];
  (state.patients||[]).forEach(p=>{
    patientPayments(p).forEach(pay=>{
      rows.push({
        patientId:p.id,
        paymentId:pay.id,
        patientName:p.name,
        clinicId:p.clinicId,
        origin:p.origin,
        date:pay.date||'',
        amount:Number(pay.amount||0),
        mode:pay.mode,
        method:pay.method||'',
        note:pay.note||'',
        by:pay.by||'',
        voided:!!pay.voided,
        balanceAfter:pay.balanceAfter,
        label:pay.voided?'Estorno / anulado':paymentModeLabel(pay.mode, pay.balanceAfter)
      });
    });
  });
  return rows.sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0, limit);
}
function nfseHistoryHtml(p){
  const list=Array.isArray(p?.nfse)?p.nfse.slice().reverse():[];
  if(!list.length) return `<div class="empty">Nenhuma NFS-e emitida nesta cobrança.</div>`;
  return `<div class="detail-timeline pay-timeline">${list.map(n=>{
    const st=String(n.status||'');
    const ok=/issued/i.test(st);
    const err=/error|cancel/i.test(st);
    const label=ok?'NFS-e emitida':(err?`NFS-e · ${st}`:`NFS-e · ${st||'pendente'}`);
    return `<div class="detail-event">
      <span class="event-dot ${err?'amber':''}"></span>
      <div>
        <strong>${esc(label)}${n.nNFSe?` nº ${esc(String(n.nNFSe))}`:''}${n.amount!=null?` · ${brl.format(n.amount)}`:''}</strong>
        <p>${n.issuedAt?esc(String(n.issuedAt).slice(0,19).replace('T',' ')):(n.queuedAt?fmtDate(String(n.queuedAt).slice(0,10)):'—')}${n.invoiceId?` · ${esc(n.invoiceId)}`:''}${n.errorMessage?` · ${esc(n.errorMessage)}`:''}</p>
      </div>
    </div>`;
  }).join('')}</div>`;
}
function openChargeSheet(id){
  const p=state.patients.find(x=>x.id===id);
  if(!p) return toast('Cobrança não encontrada.');
  syncPatientPaymentStatus(p);
  const st=paymentStatusOf(p);
  const bal=balance(p);
  openModal('Ficha da cobrança', `
    <div class="detail-top">
      <div>
        <h3 style="margin:0 0 4px">${esc(p.name)}</h3>
        <span class="cell-sub">${esc(clinic(p.clinicId).name)} · ${esc(p.origin||'—')}</span>
        ${badge(st)}
      </div>
    </div>
    <div class="detail-grid">
      <div><span>Tratamento</span><strong>${esc(patientProcedureLabel(p))}</strong></div>
      <div><span>Data do lançamento</span><strong>${fmtDate(p.date)}</strong></div>
      <div><span>Honorário</span><strong>${brl.format(p.value||0)}</strong></div>
      <div><span>Já recebido</span><strong>${brl.format(p.received||0)}</strong></div>
      <div><span>Saldo em aberto</span><strong class="${bal>0?'warn':''}">${brl.format(bal)}</strong></div>
      <div><span>Vencimento</span><strong>${fmtDate(p.due)}</strong></div>
      <div><span>Última baixa</span><strong>${p.lastPaymentDate?fmtDate(p.lastPaymentDate):'—'}</strong></div>
      <div><span>Progresso clínico</span><strong>${esc(p.progress||'—')}</strong></div>
    </div>
    <h3 class="section-title">Histórico de baixas</h3>
    ${paymentHistoryHtml(p)}
    <h3 class="section-title">NFS-e</h3>
    ${nfseHistoryHtml(p)}
    <div class="form-actions" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">
      ${bal>0?`<button class="btn primary" type="button" onclick="closeModal();markReceived('${p.id}')">Baixar recebimento</button>`:''}
      <button class="btn" type="button" onclick="closeModal();openNfseEmitModal('${p.id}')">Emitir NFS-e</button>
      <button class="btn" type="button" onclick="closeModal();editPatient('${p.id}')">Editar lançamento</button>
      <button class="btn" type="button" onclick="closeModal()">Fechar</button>
    </div>
  `, ()=>closeModal());
  const saveBtn=document.getElementById('modalSave');
  if(saveBtn) saveBtn.style.display='none';
}
window.openChargeSheet=openChargeSheet;

async function openNfseEmitModal(id){
  const p=state.patients.find(x=>x.id===id);
  if(!p) return toast('Cobrança não encontrada.');
  let defaults={aliquotaIss:5,servicoCodigo:'',servicoDescricao:'Serviços odontológicos / honorários profissionais',configured:false};
  try{
    const res=await fetch('api/notaas-config.php',{cache:'no-store',credentials:'same-origin'});
    const data=await res.json().catch(()=>({}));
    applyCsrfFromResponse(data);
    if(res.status===401){location.href='login.php';return;}
    defaults={...defaults,...data};
  }catch(_){}
  if(!defaults.configured){
    toast('Configure a chave Notaas em Configurações primeiro.');
    go('config');
    return;
  }
  const cl=clinic(p.clinicId);
  const valorPadrao=moneyRound(Number(p.received||0)>0?p.received:p.value||0);
  const descPadrao=`${defaults.servicoDescricao||'Serviços odontológicos'} — ${patientProcedureLabel(p)} — paciente ${p.name}`;
  openModal('Emitir NFS-e', `
    <div class="form-grid">
      <div class="field full"><label>Tomador (nome)</label><input id="nfseTomadorNome" class="input" value="${esc(cl.name||'')}" placeholder="Clínica ou paciente"></div>
      <div class="field"><label>CPF ou CNPJ do tomador</label><input id="nfseTomadorDoc" class="input" inputmode="numeric" placeholder="Somente números"></div>
      <div class="field"><label>E-mail do tomador</label><input id="nfseTomadorEmail" class="input" type="email" placeholder="opcional"></div>
      <div class="field"><label>Valor da nota (R$)</label><input id="nfseTotal" type="number" class="input" min="0.01" step="0.01" value="${valorPadrao}"></div>
      <div class="field"><label>Alíquota ISS (%)</label><input id="nfseAliquota" type="number" class="input" min="0" max="100" step="0.01" value="${Number(defaults.aliquotaIss||5)}"></div>
      <div class="field"><label>Código LC 116</label><input id="nfseCodigo" class="input" value="${esc(defaults.servicoCodigo||'')}" placeholder="opcional / padrão do projeto"></div>
      <div class="field full"><label>Descrição do serviço</label><textarea id="nfseDescricao" class="textarea" rows="3">${esc(descPadrao)}</textarea></div>
      <p class="field-hint full">Em prestação, o tomador costuma ser a clínica. Deixe CPF/CNPJ e nome vazios só se o município aceitar consumidor final.</p>
    </div>
  `, ()=>commitNfseEmit(p.id));
  document.getElementById('modalSave').textContent='Emitir NFS-e';
}
async function commitNfseEmit(patientId){
  const p=state.patients.find(x=>x.id===patientId); if(!p) return;
  const tomadorNome=getv('nfseTomadorNome').trim();
  const tomadorDoc=getv('nfseTomadorDoc').replace(/\D+/g,'');
  const tomadorEmail=getv('nfseTomadorEmail').trim();
  const total=parseMoneyInput(document.getElementById('nfseTotal')?.value);
  const aliquotaIss=parseMoneyInput(document.getElementById('nfseAliquota')?.value);
  const codigo=getv('nfseCodigo').replace(/\D+/g,'');
  const descricao=getv('nfseDescricao').trim();
  if(total<=0) return toast('Informe o valor da nota.');
  toast('Enfileirando NFS-e…');
  const res=await fetch('api/notaas-nfse.php',{
    method:'POST',
    headers:csrfHeaders({'Content-Type':'application/json'}),
    credentials:'same-origin',
    body:JSON.stringify({
      action:'emit',
      patientId,
      tomadorNome,
      tomadorDoc,
      tomadorEmail,
      total,
      aliquotaIss,
      codigo,
      descricao,
      csrf:csrfToken()
    })
  });
  const data=await res.json().catch(()=>({}));
  applyCsrfFromResponse(data);
  if(!data.ok) return toast(data.error||'Falha ao emitir NFS-e.');
  if(!Array.isArray(p.nfse)) p.nfse=[];
  const entry={
    id:uid(),
    invoiceId:data.invoiceId||'',
    status:data.status||'queued',
    amount:total,
    queuedAt:todayISO(),
    tomadorNome,
    tomadorDoc
  };
  p.nfse.push(entry);
  save();
  closeModal();
  toast(`NFS-e enfileirada${data.invoiceId?' · '+data.invoiceId:''}. Consultando status…`);
  if(data.invoiceId) await pollNfseStatus(patientId, data.invoiceId);
  else openChargeSheet(patientId);
}
async function pollNfseStatus(patientId, invoiceId, attempt=0){
  const p=state.patients.find(x=>x.id===patientId);
  if(!p || !invoiceId) return;
  if(attempt>24){
    toast('NFS-e ainda processando — confira depois na ficha.');
    openChargeSheet(patientId);
    return;
  }
  try{
    const res=await fetch('api/notaas-nfse.php',{
      method:'POST',
      headers:csrfHeaders({'Content-Type':'application/json'}),
      credentials:'same-origin',
      body:JSON.stringify({action:'status',invoiceId,csrf:csrfToken()})
    });
    const data=await res.json().catch(()=>({}));
    applyCsrfFromResponse(data);
    if(data.ok){
      const entry=(p.nfse||[]).find(n=>n.invoiceId===invoiceId);
      if(entry){
        entry.status=data.status||entry.status;
        if(data.nNFSe) entry.nNFSe=data.nNFSe;
        if(data.chNFSe) entry.chNFSe=data.chNFSe;
        if(data.issuedAt) entry.issuedAt=data.issuedAt;
        if(data.errorMessage) entry.errorMessage=data.errorMessage;
        save();
      }
      if(/issued/i.test(String(data.status||''))){
        toast(`NFS-e emitida${data.nNFSe?' nº '+data.nNFSe:''}.`);
        openChargeSheet(patientId);
        return;
      }
      if(/error|cancel/i.test(String(data.status||''))){
        toast(data.errorMessage||`NFS-e com status ${data.status}`);
        openChargeSheet(patientId);
        return;
      }
    }
  }catch(_){}
  setTimeout(()=>pollNfseStatus(patientId, invoiceId, attempt+1), 3500);
}
window.openNfseEmitModal=openNfseEmitModal;
function pct(a,b){return b?Math.round((a/b)*100):0}
function badge(status){
  const s=(status||'').toLowerCase();
  let cls='b-gray';
  if(s.includes('faturado')||s==='pago'||s.includes('alta')||s.includes('cimentado')) cls='b-green';
  else if(s.includes('recebido parcial')||s.includes('prova')) cls='b-amber';
  else if(s.includes('cobrar')||s.includes('à receber')||s.includes('atras')||s.includes('não vai')) cls='b-red';
  else if(s.includes('aguardando')||s.includes('moldagem')||s.includes('tratamento')) cls='b-blue';
  else if(s.includes('retrabalho')||s.includes('re-moldagem')) cls='b-purple';
  return `<span class="badge ${cls}">${esc(status||'—')}</span>`;
}
function fmtDate(v){if(!v)return'—'; const [y,m,d]=v.split('-'); return `${d}/${m}/${y}`;}
function esc(v){return String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
function td(label,html){return `<td data-label="${esc(label)}">${html}</td>`}
function acts(edit,del){return `<div class="row-actions"><button class="btn small" onclick="${edit}">Editar</button><button class="btn small danger" onclick="${del}">Excluir</button></div>`}
let bancoTab='materiais';
const CATALOG_VERSION=Number(window.CHEVALIER_CATALOG_VERSION||2);
const DENTAL_CATALOG=Array.isArray(window.DENTAL_CATALOG)?window.DENTAL_CATALOG:[];
const DENTAL_SPECIALTIES=Array.isArray(window.DENTAL_SPECIALTIES)?window.DENTAL_SPECIALTIES:[];
const PROC_CATALOG_VERSION=Number(window.CHEVALIER_PROCEDURE_CATALOG_VERSION||1);
const DENTAL_PROCEDURE_CATALOG=Array.isArray(window.DENTAL_PROCEDURE_CATALOG)?window.DENTAL_PROCEDURE_CATALOG:[];
const DENTAL_PROCEDURE_SPECIALTIES=Array.isArray(window.DENTAL_PROCEDURE_SPECIALTIES)?window.DENTAL_PROCEDURE_SPECIALTIES:[];
let serviceClinicFilter='';
let servicePeriodDays=30;
let serviceStatusFilter='';
const SERVICE_PERIODS=[7,15,30,60,90];
const SERVICE_STATUS_FILTERS=[
  {id:'',label:'Todos'},
  {id:'paid',label:'Pagos'},
  {id:'open',label:'A receber'},
  {id:'partial',label:'Parcial'},
  {id:'overdue',label:'Vencidos'},
  {id:'due_soon',label:'A vencer'}
];
function specialtyName(id){
  return (DENTAL_PROCEDURE_SPECIALTIES.find(s=>s.id===id)||DENTAL_SPECIALTIES.find(s=>s.id===id)||{name:id||'—'}).name;
}
function catalogTypeOptions(selected=''){
  const fromSpec=DENTAL_SPECIALTIES.flatMap(s=>s.categories||[]);
  const fromMats=[...new Set((state.materials||[]).map(m=>m.type).filter(Boolean))];
  const types=[...new Set([...fromSpec,...fromMats])].sort((a,b)=>a.localeCompare(b,'pt-BR'));
  return types.map(t=>`<option value="${esc(t)}" ${t===selected?'selected':''}>${esc(t)}</option>`).join('');
}
function ensureCatalog(force=false){
  if(!Array.isArray(state.materials)) state.materials=[];
  const versionOk=Number(state.catalogVersion||0)===CATALOG_VERSION;
  if(state.catalogReady && versionOk && !force) return 0;
  const byId=Object.fromEntries(state.materials.map(m=>[m.id,m]));
  let added=0;
  DENTAL_CATALOG.forEach(([id,name,brand,type,pack,price,unitCost])=>{
    const existing=byId[id];
    if(existing){
      existing.type=type;
      if(!existing.name) existing.name=name;
      if(!existing.brand) existing.brand=brand;
      if(!existing.pack) existing.pack=pack;
      // Atualiza embalagens genéricas "1 kit" quando o catálogo traz medida (g/ml)
      const vague=/^(1\s+)?(kit|kits|frasco|seringas?)$/i.test(String(existing.pack||'').trim());
      const catalogMeasured=/\d/.test(pack) && /(g|ml|un|tubete|par)\b/i.test(pack);
      if((force || !versionOk) && (vague || Number(existing.unitCost)===Number(existing.price)) && catalogMeasured){
        existing.pack=pack;
        if(Number(price)>0) existing.price=price;
        existing.unitCost=unitCost;
        existing.updated=todayISO();
      }
      ensureMaterialFraction(existing);
      return;
    }
    const barcode='789'+String(String(id).replace(/\D/g,'')||'0').padStart(10,'0').slice(-10);
    const row={id,name,brand,type,supplier:'Catálogo odontológico',pack,price,unitCost,stock:0,min:1,barcode,updated:todayISO()};
    ensureMaterialFraction(row);
    state.materials.push(row);
    byId[id]=row;
    added++;
  });
  state.materials.forEach(m=>{
    if(!m.barcode){
      m.barcode='789'+String(String(m.id).replace(/\D/g,'')||'0').padStart(10,'0').slice(-10);
    }
  });
  state.catalogVersion=CATALOG_VERSION;
  state.catalogReady=true;
  return added;
}

function ensureProcedureCatalog(force=false){
  if(!Array.isArray(state.procedures)) state.procedures=[];
  const versionOk=Number(state.procedureCatalogVersion||0)===PROC_CATALOG_VERSION;
  if(state.procedureCatalogReady && versionOk && !force) return 0;
  const byId=Object.fromEntries(state.procedures.map(p=>[p.id,p]));
  let added=0;
  DENTAL_PROCEDURE_CATALOG.forEach(([id,specialty,name,kind,price,extra,matIds])=>{
    const items=(matIds||[]).filter(mid=>state.materials.some(m=>m.id===mid)||DENTAL_CATALOG.some(t=>t[0]===mid)).map(mid=>({materialId:mid,qty:1}));
    const existing=byId[id];
    if(existing){
      existing.specialty=existing.specialty||specialty;
      existing.kind=existing.kind||kind;
      if(!existing.name) existing.name=name;
      // Não sobrescreve preços já definidos pelo usuário
      if(Number(existing.price||0)===0 && Number(price||0)>0) existing.price=price;
      if((!existing.items||!existing.items.length) && items.length) existing.items=items;
      if(Number(existing.extra||0)===0 && Number(extra||0)>0) existing.extra=extra;
      return;
    }
    const row={
      id,name,specialty,kind,
      price:Number(price||0),
      extra:Number(extra||0),
      items,
      clinicPrices:[]
    };
    state.procedures.push(row);
    byId[id]=row;
    added++;
  });
  state.procedureCatalogVersion=PROC_CATALOG_VERSION;
  state.procedureCatalogReady=true;
  ensureClinicPrices();
  return added;
}

function patientLines(p){
  if(!p) return [];
  if(Array.isArray(p.lines) && p.lines.length){
    return p.lines.filter(l=>l&&l.procedureId).map(l=>({
      procedureId:l.procedureId,
      qty:Number(l.qty||1)||1,
      tooth:l.tooth||'',
      honorarium:l.honorarium!=null?Number(l.honorarium):undefined,
      practicedValue:l.practicedValue!=null?Number(l.practicedValue):undefined
    }));
  }
  if(p.procedureId) return [{procedureId:p.procedureId,qty:1,tooth:''}];
  return [];
}
function patientProcedureLabel(p){
  if(p?.observation) return p.observation;
  if(p?.notes && String(p.importSource||'').includes('historico')) return String(p.notes).split(' [')[0];
  const lines=patientLines(p);
  if(!lines.length) return procedure(p?.procedureId).name;
  const names=lines.map(l=>procedure(l.procedureId).name);
  return names.length<=2?names.join(' + '):`${names[0]} + ${names.length-1} outros`;
}
function patientProcedureSearchText(p){
  return [patientProcedureLabel(p), p?.notes, p?.observation, p?.monthRef].filter(Boolean).join(' ');
}
function isProstheticProcedure(p){
  if(!p) return false;
  if(p.specialty==='protese') return true;
  const n=String(p.name||'').toLowerCase();
  return /coroa|faceta|pr[oó]tese|protocolo prot[eé]tico|overdenture|provis[oó]rio|moldagem|cimenta[cç]|onlay|inlay|overlay|pilar personalizado|n[uú]cleo fundido|ponte fixa|laminado/.test(n);
}
function isSurgicalProcedure(p){
  if(!p) return false;
  // "Coroa sobre implante", provisório, etc. ficam no fluxo protético
  if(isProstheticProcedure(p)) return false;
  if(p.kind==='cirurgico') return true;
  if(p.specialty==='implante'||p.specialty==='cirurgia') return true;
  const n=String(p.name||'').toLowerCase();
  return /\b(implante|enxerto|exodont|cirurg|levantamento de seio|explante|bi[oó]psia|alveolo)\b/.test(n);
}
function combinedProcedureMaterials(lines){
  const map={};
  let lab=0;
  (lines||[]).forEach(l=>{
    const p=procedure(l.procedureId);
    // Custo de laboratório só entra no fluxo protético — extras cirúrgicos não viram lab.
    if(isProstheticProcedure(p)) lab+=Number(p.extra||0)*Number(l.qty||1);
    (p.items||[]).forEach(it=>{
      const key=it.materialId;
      if(!key) return;
      map[key]=(map[key]||0)+Number(it.qty||0)*Number(l.qty||1);
    });
  });
  const items=Object.entries(map).map(([materialId,qty])=>({materialId,qty}));
  let materials=0, components=0;
  items.forEach(it=>{
    const m=material(it.materialId);
    const total=Number(m.unitCost||0)*Number(it.qty||0);
    const t=`${m.name||''} ${m.type||''}`.toLowerCase();
    if(/componente|pilar|transfer|análogo|analogo|cicatrizador|multi-unit|parafuso/.test(t)) components+=total;
    else materials+=total;
  });
  return {items,materials,components,lab,total:materials+components+lab};
}
/** Clínica do formulário aberto (tratamento ou recebível rápido). */
function treatFormClinicId(){
  return getv('fClinic')||getv('rClinic')||'';
}
/** Recalcula o formulário aberto (tratamento ou recebível rápido). */
function recalcTreatForm(){
  if(document.getElementById('rValue')){ recalcReceivableTotals(); try{ syncReceivableConsume(); }catch(_){} }
  else recalcTreatmentTotals();
}
function treatmentLineRow(line={}, clinicId){
  const id=line.procedureId||'';
  const p=procedure(id);
  const kind=p.kind==='cirurgico'?'Cirúrgico':'Clínico';
  const cid=typeof clinicId==='string'?clinicId:treatFormClinicId();
  const hasOwn=line.practicedValue!=null && line.practicedValue!=='' && Number.isFinite(Number(line.practicedValue));
  const practiced=hasOwn?Number(line.practicedValue):(cid?Number(clinicPriceFor(id,cid).practicedValue||0):Number(p.price||0));
  return `<div class="treat-line" data-proc="${esc(id)}"${hasOwn?' data-touched="1"':''}>
    <div class="treat-line-main">
      <strong>${esc(p.name)}</strong>
      <span class="cell-sub">${esc(specialtyName(p.specialty))} · ${kind}</span>
      <span class="cell-sub tl-rule"></span>
    </div>
    <input class="input tl-tooth" placeholder="Dente / região" value="${esc(line.tooth||'')}" aria-label="Dente / região">
    <label class="tl-practiced-wrap"><span>Valor do procedimento</span><input class="input tl-practiced" type="number" step="0.01" min="0" value="${moneyRound(practiced)}" aria-label="Valor do procedimento" oninput="this.closest('.treat-line').dataset.touched='1';recalcTreatForm()"></label>
    <button type="button" class="btn small icon-x" onclick="this.closest('.treat-line').remove();recalcTreatForm()" title="Remover">×</button>
  </div>`;
}
function collectTreatmentLines(){
  return [...document.querySelectorAll('.treat-line')].map(row=>{
    const raw=row.querySelector('.tl-practiced')?.value;
    const line={
      procedureId:row.dataset.proc,
      qty:1,
      tooth:row.querySelector('.tl-tooth')?.value||''
    };
    if(raw!=null && raw!=='' && Number.isFinite(Number(raw))) line.practicedValue=moneyRound(Number(raw));
    return line;
  }).filter(x=>x.procedureId);
}
/** Valores não digitados à mão acompanham a tabela da clínica selecionada. */
function syncTreatLineDefaults(clinicId){
  if(!clinicId) return;
  document.querySelectorAll('.treat-line').forEach(row=>{
    if(row.dataset.touched) return;
    const el=row.querySelector('.tl-practiced');
    if(el) el.value=String(moneyRound(clinicPriceFor(row.dataset.proc,clinicId).practicedValue||0));
  });
}
/** Texto da regra de cada procedimento: percentual, valor fixo ou fixo + %. */
function treatLineRuleText(procId,clinicId,practiced,share){
  const billing=billingForClinic(clinicId);
  const mode=billing?.shareMode||'procedure';
  const pct=Number(billing?.professionalPercent||0);
  if(mode==='percent') return `Regra da clínica: ${pct}% de ${brl.format(practiced)} = você recebe ${brl.format(moneyRound(practiced*pct/100))}`;
  if(mode==='fixed') return `Regra da clínica: valor fixo ${brl.format(billing.fixedAmount||0)} por atendimento`;
  if(mode==='mixed') return `Regra da clínica: fixo ${brl.format(billing.fixedAmount||0)} + ${pct}% de ${brl.format(practiced)}`;
  const raw=clinicPriceFor(procId,clinicId);
  const row=normalizeClinicPrice(raw);
  if(row.receiveMode==='percent') return `${row.receivePercent}% de ${brl.format(practiced)} = você recebe ${brl.format(share)}`;
  if(row.receiveMode==='mixed') return `Fixo ${brl.format(row.receiveAmount)} + ${row.receivePercent}% de ${brl.format(practiced)} = você recebe ${brl.format(share)}`;
  if(isFullValuePrice(raw)) return `Sem regra de repasse nesta clínica: você recebe o valor do procedimento (${brl.format(share)})`;
  return `Valor fixo por procedimento: você recebe ${brl.format(share)}, independente do valor`;
}
function updateTreatLineHints(settled,clinicId){
  const rows=[...document.querySelectorAll('.treat-line')];
  rows.forEach((row,i)=>{
    const el=row.querySelector('.tl-rule');
    const b=settled?.breakdown?.[i];
    if(!el) return;
    if(!clinicId||!b){ el.textContent=''; return; }
    if(b.ruleKind==='category'||b.ruleKind==='default'){
      const how=b.ruleMode==='fixed'?`valor fechado: você recebe ${brl.format(b.baseShare)}`
        :b.ruleMode==='percent'?`${b.rulePercent}% de ${brl.format(b.practiced)} = você recebe ${brl.format(b.baseShare)}`
        :`fixo ${brl.format(b.ruleFixed)} + ${b.rulePercent}% de ${brl.format(b.practiced)} = você recebe ${brl.format(b.baseShare)}`;
      el.textContent=`${b.ruleLabel}: ${how}`;
      return;
    }
    el.textContent=treatLineRuleText(row.dataset.proc,clinicId,b.practiced,b.baseShare);
  });
}
/** Status acompanha o recebido (preserva Retrabalho / Não vai receber / Aguardando acerto). */
function autoTreatStatus(prefix){
  const st=document.getElementById(prefix+'Status');
  if(!st || isSpecialFinancialStatus(st.value)) return;
  const value=num(prefix+'Value'), rec=num(prefix+'Received');
  const next=value>0&&rec>=value-0.009?'Faturado / Recebido':rec>0?'Recebido parcial':'À receber';
  if([...st.options].some(o=>o.value===next||o.text===next)) st.value=next;
}
window.recalcTreatForm=recalcTreatForm;
window.autoTreatStatus=autoTreatStatus;
function addTreatmentLine(){
  const sel=document.getElementById('fAddProc');
  const id=sel?.value||'';
  if(!id) return toast('Escolha um procedimento para adicionar.');
  const box=document.getElementById('fTreatLines');
  if(!box) return;
  // Permite repetir o mesmo procedimento (ex.: plantio em dentes diferentes)
  box.insertAdjacentHTML('beforeend', treatmentLineRow({procedureId:id}, treatFormClinicId()));
  if(document.getElementById('rValue')) recalcReceivableTotals(); else recalcTreatmentTotals();
}
function migratePatientLines(){
  let n=0;
  (state.patients||[]).forEach(p=>{
    if(!Array.isArray(p.lines) || !p.lines.length){
      if(p.procedureId){
        p.lines=[{procedureId:p.procedureId,qty:1,tooth:''}];
        n++;
      }
    }else if(!p.procedureId && p.lines[0]?.procedureId){
      p.procedureId=p.lines[0].procedureId;
      n++;
    }
  });
  return n;
}

/** Pessoa (cadastro) ≠ caso/tratamento (lançamento financeiro/clínico). Nunca mescla por nome. */
function emptyPerson(partial={}){
  return {
    id:partial.id||uid(),
    name:String(partial.name||'').trim(),
    phone:String(partial.phone||'').trim(),
    clinicId:partial.clinicId||'',
    vinculo:partial.vinculo==='Particular'?'Particular':'Parceira',
    cpf:String(partial.cpf||'').trim(),
    birthDate:partial.birthDate||'',
    email:String(partial.email||'').trim(),
    address:String(partial.address||'').trim(),
    anamnese:String(partial.anamnese||'').trim(),
    notes:String(partial.notes||'').trim(),
    docs:Array.isArray(partial.docs)?partial.docs:[],
    createdAt:partial.createdAt||todayISO()
  };
}
function personById(id){
  return (state.people||[]).find(x=>x.id===id)||null;
}
function casesForPerson(personId){
  if(!personId) return [];
  return (state.patients||[]).filter(p=>p.personId===personId);
}
function personVinculoFromOrigin(origin){
  return origin==='Particular'?'Particular':'Parceira';
}
function originFromVinculo(vinculo){
  return vinculo==='Particular'?'Particular':'Prestação';
}
function personOptionsHtml(selected=''){
  const list=(state.people||[]).slice().sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),'pt-BR'));
  return `<option value="">— selecionar cadastro —</option>`+list.map(pe=>`<option value="${esc(pe.id)}" ${pe.id===selected?'selected':''}>${esc(pe.name)}${pe.phone?` · ${esc(pe.phone)}`:''}</option>`).join('')+`<option value="__new__">＋ Novo cadastro rápido…</option>`;
}
/** Migração idempotente: 1 caso → 1 pessoa (não agrupa homônimos). */
function ensurePeople(){
  if(!Array.isArray(state.people)) state.people=[];
  let n=0;
  const byId=Object.fromEntries(state.people.map(p=>[p.id,p]));
  (state.patients||[]).forEach(p=>{
    if(p.personId && byId[p.personId]) return;
    const pe=emptyPerson({
      name:p.name||'Sem nome',
      phone:p.phone||'',
      clinicId:p.clinicId||'',
      vinculo:personVinculoFromOrigin(p.origin),
      notes:p.notes||p.observation||'',
      createdAt:p.date||todayISO()
    });
    state.people.push(pe);
    byId[pe.id]=pe;
    p.personId=pe.id;
    n++;
  });
  return n;
}
function createPersonFromForm(){
  const name=getv('peName').trim();
  if(!name){ toast('Informe o nome completo.'); return null; }
  const phone=getv('pePhone').trim();
  if(!phone){ toast('Informe telefone ou WhatsApp.'); return null; }
  const clinicId=getv('peClinic');
  if(!clinicId){ toast('Selecione a clínica de origem.'); return null; }
  const vinculo=getv('peVinculo')==='Particular'?'Particular':'Parceira';
  return emptyPerson({
    name, phone, clinicId, vinculo,
    cpf:getv('peCpf'),
    birthDate:getv('peBirth'),
    email:getv('peEmail'),
    address:getv('peAddress'),
    anamnese:getv('peAnamnese'),
    notes:getv('peNotes')
  });
}
function personFormHtml(pe={}, opts={}){
  const clinicId=pe.clinicId||(pe.vinculo==='Particular'?'particular':(state.clinics[0]?.id||''));
  return `<div class="form-grid person-form">
    <div class="field full form-section-label"><span>Essenciais</span><small>Obrigatórios para o cadastro rápido</small></div>
    <div class="field full"><label>Nome completo</label><input id="peName" class="input" value="${esc(pe.name||'')}" placeholder="Nome do paciente" autocomplete="name"></div>
    <div class="field"><label>Telefone / WhatsApp</label><input id="pePhone" class="input" value="${esc(pe.phone||'')}" placeholder="(11) 90000-0000" inputmode="tel"></div>
    <div class="field"><label>Vínculo</label>
      <select id="peVinculo" class="select" onchange="onPersonVinculoChange()">
        <option value="Parceira" ${(pe.vinculo||'Parceira')!=='Particular'?'selected':''}>Clínica parceira</option>
        <option value="Particular" ${pe.vinculo==='Particular'?'selected':''}>Particular</option>
      </select>
    </div>
    <div class="field full"><label>Clínica de origem</label><select id="peClinic" class="select">${clinicOptions(clinicId)}</select></div>
    <details class="field full progressive-block" ${opts.openOptional?'open':''}>
      <summary>Dados opcionais <span class="cell-sub">não bloqueiam o cadastro</span></summary>
      <div class="form-grid" style="margin-top:12px">
        <div class="field"><label>CPF</label><input id="peCpf" class="input" value="${esc(pe.cpf||'')}" placeholder="000.000.000-00" inputmode="numeric"></div>
        <div class="field"><label>Nascimento</label><input id="peBirth" type="date" class="input" value="${esc(pe.birthDate||'')}"></div>
        <div class="field"><label>E-mail</label><input id="peEmail" class="input" type="email" value="${esc(pe.email||'')}" placeholder="opcional"></div>
        <div class="field full"><label>Endereço</label><input id="peAddress" class="input" value="${esc(pe.address||'')}" placeholder="opcional"></div>
        <div class="field full"><label>Anamnese / alertas clínicos</label><textarea id="peAnamnese" class="textarea" rows="3" placeholder="Alergias, comorbidades, alertas…">${esc(pe.anamnese||'')}</textarea></div>
        <div class="field full"><label>Observações</label><textarea id="peNotes" class="textarea" rows="2" placeholder="Notas gerais">${esc(pe.notes||'')}</textarea></div>
        <div class="field full"><label>Documentos / exames (referências)</label>
          <textarea id="peDocs" class="textarea" rows="2" placeholder="Uma referência por linha (link, pasta, laudo… )">${esc((pe.docs||[]).map(d=>typeof d==='string'?d:(d?.label||d?.url||'')).join('\n'))}</textarea>
          <p class="field-hint">Texto livre por enquanto — armazenamento de arquivos fica para evolução posterior.</p>
        </div>
      </div>
    </details>
  </div>`;
}
function onPersonVinculoChange(){
  const v=getv('peVinculo');
  const sel=document.getElementById('peClinic');
  if(!sel) return;
  if(v==='Particular' && [...sel.options].some(o=>o.value==='particular')) sel.value='particular';
}
window.onPersonVinculoChange=onPersonVinculoChange;

function openPersonModal(editId='', opts={}){
  ensurePeople();
  const pe=editId?personById(editId):null;
  const startTreatment=!!opts.startTreatment;
  openModal(editId?'Editar cadastro do paciente':'Novo paciente', personFormHtml(pe||{},{openOptional:!!editId && !!(pe?.cpf||pe?.email||pe?.anamnese)}), ()=>{
    const next=createPersonFromForm();
    if(!next) return;
    next.docs=getv('peDocs').split('\n').map(s=>s.trim()).filter(Boolean).map(label=>({id:uid(),label,at:todayISO()}));
    if(editId){
      const prev=personById(editId);
      if(!prev) return toast('Cadastro não encontrado.');
      next.id=editId;
      next.createdAt=prev.createdAt||next.createdAt;
      next.docs=next.docs.length?next.docs:(prev.docs||[]);
      state.people=state.people.map(x=>x.id===editId?next:x);
      // Espelha nome/origem nos casos vinculados (sem fundir IDs)
      casesForPerson(editId).forEach(c=>{
        c.name=next.name;
        c.origin=originFromVinculo(next.vinculo);
        if(next.clinicId) c.clinicId=next.clinicId;
      });
      save();closeModal();renderAll();
      toast('Cadastro atualizado.');
      if(opts.reopenSheet) openPatientSheet(editId);
    }else{
      state.people.unshift(next);
      save();closeModal();renderAll();
      toast('Paciente cadastrado.');
      if(startTreatment) openPatientModal(originFromVinculo(next.vinculo),'',next.id);
      else openPatientSheet(next.id);
    }
  });
  const saveBtn=document.getElementById('modalSave');
  if(saveBtn && !editId){
    saveBtn.textContent='Salvar cadastro';
  }
}
window.openPersonModal=openPersonModal;

function openPatientSheet(personId){
  ensurePeople();
  const pe=personById(personId);
  if(!pe) return toast('Cadastro não encontrado.');
  const cases=casesForPerson(personId);
  const treatments=cases.filter(p=>p.progress!=='Orçamento');
  const budgets=cases.filter(p=>p.progress==='Orçamento');
  const caseIds=new Set(cases.map(c=>c.id));
  const works=(state.prostheses||[]).filter(w=>caseIds.has(w.patientId));
  const previsto=treatments.reduce((s,p)=>s+Number(p.value||0),0);
  const recebido=treatments.reduce((s,p)=>s+Number(p.received||0),0);
  const aberto=treatments.reduce((s,p)=>s+balance(p),0);
  const tab=window.__patientSheetTab||'geral';
  const tabs=[
    ['geral','Visão geral'],['cadastro','Cadastro'],['tratamentos','Tratamentos'],
    ['orcamentos','Orçamentos'],['financeiro','Financeiro'],['proteses','Próteses / lab'],['componentes','Componentes'],
    ['prontuario','Prontuário'],['docs','Documentos'],['historico','Histórico']
  ];
  const tabBar=`<div class="bill-tabs sheet-tabs" role="tablist">${tabs.map(([id,label])=>`
    <button type="button" class="bill-tab ${tab===id?'active':''}" data-sheet-tab="${id}" onclick="setPatientSheetTab('${personId}','${id}')">${label}</button>`).join('')}</div>`;

  let body='';
  if(tab==='geral'){
    body=`
      <div class="detail-grid">
        <div><span>Telefone</span><strong>${esc(pe.phone||'—')}</strong></div>
        <div><span>Vínculo</span><strong>${esc(pe.vinculo||'—')}</strong></div>
        <div><span>Clínica</span><strong>${esc(clinic(pe.clinicId).name)}</strong></div>
        <div><span>Tratamentos</span><strong>${treatments.length}</strong></div>
        <div><span>Orçamentos</span><strong>${budgets.length}</strong></div>
        <div><span>Trabalhos</span><strong>${works.length}</strong></div>
        <div><span>Honorários</span><strong>${brl.format(previsto)}</strong></div>
        <div><span>Em aberto</span><strong class="${aberto>0?'warn':''}">${brl.format(aberto)}</strong></div>
      </div>
      <div class="form-actions" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
        <button type="button" class="btn primary" onclick="closeModal();openPatientModal('${esc(originFromVinculo(pe.vinculo))}','','${pe.id}')">＋ Novo tratamento</button>
        <button type="button" class="btn" onclick="closeModal();openPersonModal('${pe.id}',{reopenSheet:true})">Editar cadastro</button>
        ${aberto>0&&treatments[0]?`<button type="button" class="btn" onclick="closeModal();markReceived('${treatments.find(t=>balance(t)>0)?.id||''}')">Baixar recebimento</button>`:''}
      </div>`;
  }else if(tab==='cadastro'){
    body=`<div class="detail-grid">
      <div><span>Nome</span><strong>${esc(pe.name)}</strong></div>
      <div><span>Telefone</span><strong>${esc(pe.phone||'—')}</strong></div>
      <div><span>CPF</span><strong>${esc(pe.cpf||'—')}</strong></div>
      <div><span>Nascimento</span><strong>${pe.birthDate?fmtDate(pe.birthDate):'—'}</strong></div>
      <div><span>E-mail</span><strong>${esc(pe.email||'—')}</strong></div>
      <div><span>Endereço</span><strong>${esc(pe.address||'—')}</strong></div>
      <div class="full"><span>Observações</span><strong>${esc(pe.notes||'—')}</strong></div>
    </div>
    <div class="form-actions" style="margin-top:14px"><button type="button" class="btn" onclick="closeModal();openPersonModal('${pe.id}',{reopenSheet:true})">Editar cadastro</button></div>`;
  }else if(tab==='tratamentos'){
    body=treatments.length?`<div class="table-wrap"><table><thead><tr><th>Data</th><th>Tratamento</th><th>Valor</th><th>Saldo</th><th>Progresso</th><th></th></tr></thead><tbody>
      ${treatments.map(p=>`<tr>
        ${td('Data',fmtDate(p.date))}${td('Tratamento',esc(patientProcedureLabel(p)))}
        ${td('Valor',brl.format(p.value))}${td('Saldo',brl.format(balance(p)))}
        ${td('Progresso',badge(p.progress||'—'))}
        <td class="actions-cell"><div class="row-actions">
          <button type="button" class="btn small" onclick="closeModal();editPatient('${p.id}')">Editar</button>
          <button type="button" class="btn small" onclick="closeModal();openChargeSheet('${p.id}')">Cobrança</button>
        </div></td></tr>`).join('')}
    </tbody></table></div>`:`<div class="empty">Nenhum tratamento ainda.</div>
      <div class="form-actions" style="margin-top:12px"><button type="button" class="btn primary" onclick="closeModal();openPatientModal('${esc(originFromVinculo(pe.vinculo))}','','${pe.id}')">Iniciar tratamento</button></div>`;
  }else if(tab==='orcamentos'){
    body=budgets.length?`<div class="table-wrap"><table><thead><tr><th>Data</th><th>Plano</th><th>Valor</th><th></th></tr></thead><tbody>
      ${budgets.map(p=>`<tr>
        ${td('Data',fmtDate(p.date))}${td('Plano',esc(patientProcedureLabel(p)))}${td('Valor',brl.format(p.value))}
        <td class="actions-cell"><div class="row-actions"><button type="button" class="btn small" onclick="closeModal();editPatient('${p.id}')">Abrir</button></div></td>
      </tr>`).join('')}
    </tbody></table></div>`:`<div class="empty">Nenhum orçamento vinculado.</div>`;
  }else if(tab==='financeiro'){
    body=`
      <div class="detail-grid">
        <div><span>Previsto</span><strong>${brl.format(previsto)}</strong></div>
        <div><span>Recebido</span><strong>${brl.format(recebido)}</strong></div>
        <div><span>Em aberto</span><strong>${brl.format(aberto)}</strong></div>
      </div>
      ${treatments.length?`<div class="table-wrap" style="margin-top:12px"><table><thead><tr><th>Caso</th><th>Status</th><th>Saldo</th><th></th></tr></thead><tbody>
        ${treatments.map(p=>`<tr>
          ${td('Caso',esc(patientProcedureLabel(p)))}${td('Status',badge(paymentStatusOf(p)))}${td('Saldo',brl.format(balance(p)))}
          <td class="actions-cell"><div class="row-actions">
            <button type="button" class="btn small" onclick="closeModal();openChargeSheet('${p.id}')">Ficha</button>
            ${balance(p)>0?`<button type="button" class="btn small" onclick="closeModal();markReceived('${p.id}')">Baixar</button>`:''}
          </div></td></tr>`).join('')}
      </tbody></table></div>`:'<div class="empty">Sem lançamentos financeiros.</div>'}`;
  }else if(tab==='proteses'){
    body=works.length?`<div class="table-wrap"><table><thead><tr><th>Código</th><th>Tipo</th><th>Status</th><th></th></tr></thead><tbody>
      ${works.map(w=>`<tr>
        ${td('Código',`<span class="code">${esc(w.code)}</span>`)}${td('Tipo',esc(w.type))}
        ${td('Status',esc(w.labStatus||workStageLabel(w)))}
        <td class="actions-cell"><div class="row-actions"><button type="button" class="btn small" onclick="closeModal();openProsthesisDetail('${w.id}')">Abrir</button></div></td>
      </tr>`).join('')}
    </tbody></table></div>`:`<div class="empty">Nenhum trabalho protético/cirúrgico vinculado.</div>`;
  }else if(tab==='componentes'){
    body=typeof personComponentsHtml==='function'?personComponentsHtml(personId):'<div class="empty">Módulo de componentes não carregou.</div>';
  }else if(tab==='prontuario'){
    body=`<div class="note-text" style="white-space:pre-wrap">${esc(pe.anamnese||'Sem anamnese registrada.')}</div>
      <div class="form-actions" style="margin-top:12px"><button type="button" class="btn" onclick="closeModal();openPersonModal('${pe.id}',{reopenSheet:true})">Atualizar prontuário</button></div>`;
  }else if(tab==='docs'){
    const docs=pe.docs||[];
    body=docs.length?`<ul class="sheet-doc-list">${docs.map(d=>`<li>${esc(typeof d==='string'?d:(d.label||d.url||'—'))}</li>`).join('')}</ul>`
      :`<div class="empty">Nenhuma referência de documento.</div>`;
  }else{
    // histórico cronológico: baixas + eventos de prótese
    const events=[];
    treatments.forEach(p=>{
      patientPayments(p).forEach(pay=>{
        events.push({date:pay.date||'', label:`${paymentModeLabel(pay.mode,pay.balanceAfter)} · ${brl.format(pay.amount||0)}`, sub:`${patientProcedureLabel(p)}${pay.note?' · '+pay.note:''}`});
      });
      if(p.date) events.push({date:p.date, label:'Tratamento lançado', sub:patientProcedureLabel(p)});
    });
    works.forEach(w=>{
      (w.events||[]).forEach(e=>{
        events.push({date:e.date||'', label:workStageLabel(w,e.stage)||'Movimentação', sub:`${w.code} · ${w.type}${e.note?' · '+e.note:''}`});
      });
    });
    events.sort((a,b)=>String(b.date).localeCompare(String(a.date)));
    body=events.length?`<div class="detail-timeline">${events.slice(0,40).map(ev=>`
      <div class="detail-event"><span class="event-dot"></span><div><strong>${esc(ev.label)}</strong><p>${fmtDate(ev.date)}${ev.sub?' · '+esc(ev.sub):''}</p></div></div>`).join('')}</div>`
      :`<div class="empty">Sem histórico ainda.</div>`;
  }

  openModal('Ficha do paciente', `
    <div class="detail-top">
      <div>
        <h3 style="margin:0 0 4px">${esc(pe.name)}</h3>
        <span class="cell-sub">${esc(clinic(pe.clinicId).name)} · ${esc(pe.vinculo||'—')}${pe.phone?' · '+esc(pe.phone):''}</span>
      </div>
    </div>
    ${tabBar}
    <div class="sheet-pane">${body}</div>
  `, ()=>closeModal());
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  const saveBtn=document.getElementById('modalSave');
  if(saveBtn) saveBtn.style.display='none';
}
function setPatientSheetTab(personId, tab){
  window.__patientSheetTab=tab;
  openPatientSheet(personId);
}
window.openPatientSheet=openPatientSheet;
window.setPatientSheetTab=setPatientSheetTab;
function openPatientSheetForCase(caseId){
  ensurePeople();
  const p=state.patients.find(x=>x.id===caseId);
  if(!p) return toast('Caso não encontrado.');
  if(!p.personId || !personById(p.personId)){
    ensurePeople();
  }
  if(p.personId) openPatientSheet(p.personId);
  else editPatient(caseId);
}
window.openPatientSheetForCase=openPatientSheetForCase;

/** Saúde dos vínculos entre módulos + conciliação (Fase 5). */
function moduleLinkHealth(){
  ensurePeople();
  if(!Array.isArray(state.importBatches)) state.importBatches=[];
  const cases=state.patients||[];
  const people=state.people||[];
  const works=state.prostheses||[];
  const peopleIds=new Set(people.map(p=>p.id));
  const caseIds=new Set(cases.map(c=>c.id));
  const orphanCases=cases.filter(c=>!c.personId || !peopleIds.has(c.personId));
  const orphanWorks=works.filter(w=>w.patientId && !caseIds.has(w.patientId));
  const diverg=cases.filter(hasReceivableDivergence);
  const noSnap=cases.filter(c=>c.progress!=='Orçamento' && !(c.billingSnap&&typeof c.billingSnap==='object'));
  return {
    people:people.length,
    cases:cases.length,
    works:works.length,
    orphanCases:orphanCases.length,
    orphanWorks:orphanWorks.length,
    divergences:diverg.length,
    withoutSnap:noSnap.length,
    batches:(state.importBatches||[]).length,
    schemaVersion:Number(state.schemaVersion||0)
  };
}
function repairModuleLinks(){
  const before=moduleLinkHealth();
  const linked=ensurePeople()||0;
  // Remove personId quebrado → recreate
  let fixed=0;
  (state.patients||[]).forEach(p=>{
    if(p.personId && !personById(p.personId)){
      p.personId='';
      fixed++;
    }
  });
  const linked2=ensurePeople()||0;
  // Próteses órfãs: só reporta (não apaga)
  state.schemaVersion=Math.max(5, Number(state.schemaVersion||0));
  if(!Array.isArray(state.importBatches)) state.importBatches=[];
  save();
  renderAll();
  const after=moduleLinkHealth();
  toast(`Vínculos: +${linked+linked2} pessoas · ${fixed} personId reparado(s) · divergências ${after.divergences} · órfãos prótese ${after.orphanWorks}.`);
  return {before, after, linked:linked+linked2, fixed};
}
function openModuleHealthModal(){
  const h=moduleLinkHealth();
  const batchesHtml=window.ChevalierImport?.recentBatchesHtml?.()||'<div class="empty">—</div>';
  openModal('Conciliação e vínculos', `
    <p class="field-hint">Relacionamentos estáveis entre cadastro, tratamentos, financeiro e produção. Sem mesclar homônimos e sem sobrescrever importações.</p>
    <div class="grid kpi-grid" style="grid-template-columns:repeat(4,minmax(100px,1fr));margin-bottom:14px">
      <div class="kpi"><div class="label">Cadastros</div><div class="value">${h.people}</div></div>
      <div class="kpi"><div class="label">Casos</div><div class="value">${h.cases}</div></div>
      <div class="kpi"><div class="label">Divergências</div><div class="value">${h.divergences}</div></div>
      <div class="kpi"><div class="label">Schema</div><div class="value">v${h.schemaVersion||5}</div></div>
    </div>
    <div class="detail-grid">
      <div><span>Casos sem pessoa</span><strong>${h.orphanCases}</strong></div>
      <div><span>Trabalhos órfãos</span><strong>${h.orphanWorks}</strong></div>
      <div><span>Casos sem billingSnap</span><strong>${h.withoutSnap}</strong></div>
      <div><span>Lotes de importação</span><strong>${h.batches}</strong></div>
    </div>
    <h3 class="section-title">Lotes recentes</h3>
    ${batchesHtml}
    <div class="form-actions" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
      <button type="button" class="btn primary" onclick="repairModuleLinks();closeModal();openModuleHealthModal()">Reparar vínculos</button>
      <button type="button" class="btn" onclick="closeModal();showReceivableDivergences()">Ver divergências</button>
      <button type="button" class="btn" onclick="ChevalierImport?.downloadLastReport?.()">Baixar último relatório</button>
      <button type="button" class="btn" onclick="closeModal()">Fechar</button>
    </div>
  `, ()=>closeModal());
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  const saveBtn=document.getElementById('modalSave');
  if(saveBtn) saveBtn.style.display='none';
}
function showReceivableDivergences(){
  go('recebiveis');
  setReceivablesTab('lista');
  receivableFilter='';
  document.querySelectorAll('#page-recebiveis .filter-chip').forEach(b=>b.classList.toggle('active',(b.dataset.recvStatus||'')===''));
  const due=document.getElementById('recvDueFilter');
  if(due) due.value='diverg';
  renderReceivables();
  toast('Filtro: só divergências de conciliação.');
}
window.showReceivableDivergences=showReceivableDivergences;
window.moduleLinkHealth=moduleLinkHealth;
window.repairModuleLinks=repairModuleLinks;
window.openModuleHealthModal=openModuleHealthModal;
function treatHonorHintText(lines,settled){
  if(!lines.length) return 'Adicione procedimentos para montar o tratamento.';
  return `Procedimentos ${brl.format(settled.practiced||0)} → você recebe ${brl.format(settled.receivable)}`+(settled.cardFee?` (cartão −${brl.format(settled.cardFee)})`:'')+(settled.reimbursement?` · reembolso ${brl.format(settled.reimbursement)}`:'')+'. Calculado pela regra de cada procedimento na clínica; pode ajustar.';
}
function recalcTreatmentTotals(opts={}){
  const clinicId=getv('fClinic')||getv('rClinic')||'';
  syncTreatLineDefaults(clinicId);
  const lines=collectTreatmentLines();
  const settled=settleLines(lines,clinicId);
  const valueEl=document.getElementById('fValue')||document.getElementById('rValue');
  if(valueEl && clinicId && !opts.hintsOnly){
    valueEl.value=String(settled.receivable);
    autoTreatStatus(valueEl.id==='rValue'?'r':'f');
  }
  updateTreatLineHints(settled,clinicId);
  const hint=document.getElementById('fHonorHint')||document.getElementById('rHonorHint');
  if(hint) hint.textContent=treatHonorHintText(lines,settled);
  if(opts.hintsOnly) return;
  if(document.getElementById('fConsumeList')){
    fillConsumeFromLines(lines,clinicId);
  }
}
function fillConsumeFromLines(lines,clinicId){
  const bom=combinedProcedureMaterials(lines);
  const settled=clinicId?settleLines(lines,clinicId):null;
  const list=document.getElementById('fConsumeList');
  if(list){
    list.innerHTML=(bom.items.length?bom.items:[{}]).map(consumeRow).join('');
    refreshConsumeTotals();
  }
  const gate=treatmentNeedsStockGate(lines);
  const hint=document.getElementById('fConsumeGateHint');
  if(hint){
    hint.textContent=!stockEnabled()
      ? 'Materiais da ficha do procedimento: entram no custo do tratamento. Ajuste ou acrescente itens se precisar.'
      : gate
        ? 'Selecione implante, enxerto e/ou componente com saldo em estoque. O sistema bloqueia quantidade acima do saldo.'
        : 'Itens da ficha do procedimento. Implante, enxerto e componente exigem saldo.';
  }
  if(gate){
    const block=list?.closest('details.progressive-block');
    if(block) block.open=true;
  }
  const costEl=document.getElementById('fCost');
  const labEl=document.getElementById('fLab');
  const compEl=document.getElementById('fCompFromOrders')?.checked?null:document.getElementById('fComponents');
  if(settled){
    if(costEl) costEl.value=String(settled.costs.materials);
    if(labEl) labEl.value=String(settled.costs.lab);
    if(compEl) compEl.value=String(settled.costs.components);
  }else{
    if(costEl) costEl.value=String(Math.round(bom.materials*100)/100);
    if(labEl) labEl.value=String(Math.round(bom.lab*100)/100);
    if(compEl) compEl.value=String(Math.round(bom.components*100)/100);
  }
}
function procOptionsGrouped(selected=''){
  const groups={};
  state.procedures.slice().sort((a,b)=>a.name.localeCompare(b.name,'pt-BR')).forEach(p=>{
    const g=specialtyName(p.specialty||'clinica');
    if(!groups[g]) groups[g]=[];
    groups[g].push(p);
  });
  return Object.entries(groups).map(([g,arr])=>`<optgroup label="${esc(g)}">${arr.map(p=>`<option value="${p.id}" ${p.id===selected?'selected':''}>${esc(p.name)}${p.kind==='cirurgico'?' · cirúrgico':''}</option>`).join('')}</optgroup>`).join('');
}

function parsePackMeta(pack, materialName=''){
  const s=String(pack||'').toLowerCase().trim();
  const name=String(materialName||'').toLowerCase();
  // Prefer measure units (g, ml, kg) over vague "1 kit"
  const measured=s.match(/(\d+[.,]?\d*)\s*(kg|g|ml|l|cm|m)\b/);
  if(measured){
    let n=Number(String(measured[1]).replace(',','.'));
    let u=measured[2];
    if(u==='kg'){n*=1000;u='g';}
    if(u==='l'){n*=1000;u='ml';}
    return {content:n>0?n:1, unit:u, label:`${n} ${u}`};
  }
  const counted=s.match(/(\d+[.,]?\d*)\s*(un|unid|unidade|unidades|tubete|tubetes|par|pares|pct|pcts|envelope|envelopes|bolsa|bolsas|comp|doses?)?\b/);
  if(counted && !/^(1\s+)?(kit|kits|frasco|seringas?|cartucho|pote|cx|caixa)\b/.test(s)){
    const n=Number(String(counted[1]).replace(',','.'));
    let u=(counted[2]||'un').replace(/unid(?:ade|ades)?/,'un').replace(/tubetes?/,'tubete').replace(/pares?/,'par');
    if(u==='tubete') u='tubete';
    return {content:n>0?n:1, unit:u||'un', label:`${n} ${u||'un'}`};
  }
  // Heurísticas para kits/frascos sem medida (cimentos, adesivos…)
  if(/cimento\s+resinoso|relyx|u200|dual/.test(name)) return {content:8.5, unit:'g', label:'8.5 g'};
  if(/cimento\s+provis|tempbond/.test(name)) return {content:25, unit:'g', label:'25 g'};
  if(/ion[oô]mero/.test(name)) return {content:15, unit:'g', label:'15 g'};
  if(/fosfato\s+de\s+zinco/.test(name)) return {content:32, unit:'g', label:'32 g'};
  if(/[aá]cido\s+fosf[oó]rico|fluor[ií]drico/.test(name)) return {content:2.5, unit:'ml', label:'2.5 ml'};
  if(/adesivo|primer|silano/.test(name)) return {content:5, unit:'ml', label:'5 ml'};
  if(/microbrush|aplicador/.test(name)) return {content:100, unit:'un', label:'100 un'};
  if(/luva/.test(name)) return {content:100, unit:'par', label:'100 par'};
  if(/m[aá]scara/.test(name)) return {content:50, unit:'un', label:'50 un'};
  if(/anest[eé]sico|tubete/.test(name)) return {content:50, unit:'tubete', label:'50 tubete'};
  if(/fio\s+retrator/.test(name)) return {content:1, unit:'un', label:'1 un'};
  // Fallback: 1 unidade = embalagem inteira (evitar se possível)
  return {content:1, unit:'un', label:s||'1 un'};
}
function parsePackUnits(pack){
  return parsePackMeta(pack).content;
}
function unitCostFromPack(price,pack,materialName=''){
  const meta=parsePackMeta(pack,materialName);
  const units=meta.content>0?meta.content:1;
  return Math.round((Number(price||0)/units)*1000)/1000;
}
function ensureMaterialFraction(m){
  if(!m) return m;
  const meta=parsePackMeta(m.pack, m.name);
  m.packContent=meta.content;
  m.packUnit=meta.unit;
  // Se pack genérico "1 kit", reescreve com medida inferida
  if(/^(1\s+)?(kit|kits|frasco|seringas?)$/i.test(String(m.pack||'').trim()) && meta.content>1){
    m.pack=meta.label;
  }
  const next=unitCostFromPack(m.price, m.pack, m.name);
  if(next>0) m.unitCost=next;
  return m;
}
function ensureAllMaterialFractions(){
  let n=0;
  (state.materials||[]).forEach(m=>{
    const before=`${m.pack}|${m.unitCost}|${m.packContent||''}`;
    ensureMaterialFraction(m);
    const after=`${m.pack}|${m.unitCost}|${m.packContent||''}`;
    if(before!==after){ m.updated=todayISO(); n++; }
  });
  return n;
}
function lineCost(materialId, qty){
  const m=ensureMaterialFraction(material(materialId));
  return Math.round(Number(m.unitCost||0)*Number(qty||0)*1000)/1000;
}
function yieldLabel(m, qty){
  const content=Number(m.packContent||parsePackMeta(m.pack,m.name).content||0);
  const q=Number(qty||0);
  if(content>0 && q>0) return Math.max(1, Math.round(content/q));
  return null;
}
function recalcAllUnitCosts(){
  const n=ensureAllMaterialFractions();
  save();renderAll();toast(n?`${n} materiais fracionados (g/ml/un).`:'Custos unitários já estavam atualizados.');
}
function procedureMaterialsCost(procId){
  const p=procedure(procId);
  const materials=(p.items||[]).reduce((s,i)=>s+lineCost(i.materialId,i.qty),0);
  return {materials:Math.round(materials*100)/100, lab:Number(p.extra||0), items:(p.items||[]).map(i=>({materialId:i.materialId,qty:Number(i.qty||0)}))};
}
function materialCatalogForProcedure(p, limit=55){
  const used=new Set((p.items||[]).map(i=>i.materialId));
  const keys=(`${p.name||''} ${p.specialty||''} ${p.kind||''}`).toLowerCase();
  const scored=state.materials.map(m=>{
    let score=used.has(m.id)?100:0;
    const blob=`${m.name||''} ${m.type||''} ${m.brand||''}`.toLowerCase();
    if(/ciment|coroa|pr[oó]tese|resinoso|adesivo|fosf[oó]rico/.test(keys) && /ciment|adesivo|fosf|silano|retrator|luva|m[aá]scara|anest/.test(blob)) score+=20;
    if(/implante|enxerto|cirurg/.test(keys) && /implante|cirurg|enxerto|anest|campo|sutura/.test(blob)) score+=15;
    if(/endo/.test(keys) && /endo|limas|hipoclorito/.test(blob)) score+=15;
    return {m,score};
  }).sort((a,b)=>b.score-a.score||a.m.name.localeCompare(b.m.name,'pt-BR'));
  return scored.slice(0,limit).map(({m})=>{
    ensureMaterialFraction(m);
    return {id:m.id,name:m.name,brand:m.brand,type:m.type,pack:m.pack,packContent:Number(m.packContent||0),packUnit:m.packUnit||'',price:Number(m.price||0),unitCost:Number(m.unitCost||0)};
  });
}

let __aiBusy=false;
let __aiAbort=null;
function setAiBusy(on, label=''){
  __aiBusy=!!on;
  document.querySelectorAll('[data-ai-busy]').forEach(btn=>{
    btn.disabled=!!on;
    if(on && btn.dataset.aiBusy==='primary') btn.dataset._label=btn.textContent, btn.textContent=label||'Aguarde…';
    if(!on && btn.dataset._label){ btn.textContent=btn.dataset._label; delete btn.dataset._label; }
  });
}
async function callProcedureCostAi(payload){
  if(__aiBusy){
    toast('Já há uma consulta OpenAI em andamento. Aguarde.');
    return null;
  }
  if(__aiAbort){ try{__aiAbort.abort();}catch(_){} }
  __aiAbort=typeof AbortController!=='undefined'?new AbortController():null;
  setAiBusy(true, 'OpenAI…');
  const timer=__aiAbort?setTimeout(()=>__aiAbort.abort(),58000):null;
  try{
    const res=await fetch('api/procedure-cost-ai.php',{
      method:'POST',
      headers:csrfHeaders({'Content-Type':'application/json'}),
      credentials:'same-origin',
      signal:__aiAbort?.signal,
      body:JSON.stringify({...payload,csrf:csrfToken()})
    });
    const data=await res.json().catch(()=>({}));
    applyCsrfFromResponse(data);
    if(res.status===401){location.href='login.php';return null;}
    if(data.needsOpenAI){
      toast(data.error||'Configure a chave OpenAI em Configurações.');
      go('config'); refreshOpenAiSettings();
      return null;
    }
    if(!data.ok){
      toast(data.error||'Falha na IA de custos.');
      return null;
    }
    return data;
  }catch(e){
    if(e?.name==='AbortError') toast('Consulta cancelada ou demorou demais. Tente de novo.');
    else toast('Falha de rede com a OpenAI.');
    return null;
  }finally{
    if(timer) clearTimeout(timer);
    setAiBusy(false);
    __aiAbort=null;
  }
}
/** Atualiza só a tabela (sem IA): fraciona embalagens e recalcula unitários. */
function atualizarCustosDaTabela(procId){
  const n=ensureAllMaterialFractions();
  // Corrige fichas que ainda usam qty=1 em kits (custo cheio)
  let fixed=0;
  (state.procedures||[]).forEach(p=>{
    (p.items||[]).forEach(it=>{
      const m=material(it.materialId);
      const meta=parsePackMeta(m.pack,m.name);
      if(Number(it.qty)===1 && meta.content>1 && /cimento|adesivo|ácido|acido|silano|primer/i.test(m.name||'')){
        // uso típico fracionado padrão até a IA ajustar
        if(/cimento/.test((m.name||'').toLowerCase())) it.qty=0.3;
        else if(/ml/.test(meta.unit)) it.qty=0.1;
        else it.qty=1;
        fixed++;
      }
    });
  });
  save();renderAll();
  if(procId) showCostSheet(procId);
  toast(`Tabela atualizada · ${n} embalagens · ${fixed} consumos ajustados.`);
}
/** Uma única chamada OpenAI: materiais + fracionamento + análise. */
async function recalcularFichaComIa(procId, opts={}){
  const p=procedure(procId);
  if(!p||p.name==='—') return toast('Selecione um procedimento na ficha.');
  toast('OpenAI recalculando ficha (consumo fracionado)…');
  const data=await callProcedureCostAi({
    name:p.name,
    specialty:p.specialty||'',
    kind:p.kind||'clinico',
    items:p.items||[],
    materials:materialCatalogForProcedure(p),
    price:Number(p.price||0),
    extra:Number(p.extra||0)
  });
  if(!data) return;
  // 1) Atualiza embalagens no banco de materiais
  (data.materials||[]).forEach(row=>{
    const m=state.materials.find(x=>x.id===row.id);
    if(!m) return;
    if(row.pack) m.pack=row.pack;
    if(row.packContent>0){ m.packContent=row.packContent; m.packUnit=row.packUnit||m.packUnit; }
    ensureMaterialFraction(m);
    m.updated=todayISO();
  });
  ensureAllMaterialFractions();
  // 2) Atualiza ficha do procedimento
  const target=state.procedures.find(x=>x.id===procId);
  if(target && data.items?.length){
    target.items=data.items.map(i=>({materialId:i.materialId,qty:Number(i.qty||0),useUnit:i.useUnit||'',yield:i.yield||null,note:i.rationale||''}));
  }
  if(target && data.extra!=null) target.extra=Number(data.extra)||0;
  if(target && data.suggestedPrice!=null && (opts.applyPrice || Number(target.price||0)===0)){
    target.price=Number(data.suggestedPrice)||0;
  }
  ensureClinicPrices();
  save();renderAll();showCostSheet(procId);
  const notes=(data.packNotes||[]).slice(0,2).join(' · ');
  toast(`Ficha atualizada · ${data.items?.length||0} itens · ${notes||data.analysis||'OK'}`);
  if(opts.showAnalysis && (data.analysis||data.findings?.length)){
    openModal(`Análise · ${p.name}`,`
      <p class="field-hint">${esc(data.model||'OpenAI')} · consumo fracionado</p>
      <p style="font-size:13px;line-height:1.5">${esc(data.analysis||'')}</p>
      <div class="summary-bar" style="margin:12px 0">
        <div><small>Custo estimado</small><strong>${brl.format(data.estimatedCost||procedureCost(target||p))}</strong></div>
        <div><small>Preço sugerido</small><strong>${brl.format(data.suggestedPrice||0)}</strong></div>
        <div><small>Margem</small><strong>${data.marginPct!=null?data.marginPct+'%':'—'}</strong></div>
      </div>
      ${(data.packNotes||[]).length?`<h4 class="sheet-subtitle">Fracionamento</h4><ul>${data.packNotes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
      ${(data.findings||[]).length?`<h4 class="sheet-subtitle">Achados</h4><ul>${data.findings.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
      <div class="row-actions"><button type="button" class="btn primary" onclick="closeModal();const t=state.procedures.find(x=>x.id==='${procId}');if(t&&${Number(data.suggestedPrice||0)}){t.price=${Number(data.suggestedPrice||0)};ensureClinicPrices();save();renderAll();showCostSheet('${procId}');toast('Preço aplicado.');}">Aplicar preço sugerido</button></div>
    `,()=>closeModal());
    document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
    const saveBtn=document.getElementById('modalSave');
    if(saveBtn) saveBtn.textContent='Fechar';
  }
}
// Compat: botões antigos apontam para o fluxo unificado
async function syncProcedureMaterials(procId){ return recalcularFichaComIa(procId); }
async function syncProcedureCosts(procId){ return atualizarCustosDaTabela(procId); }
async function analyzeProcedureCostsAi(procId){ return recalcularFichaComIa(procId,{showAnalysis:true,applyPrice:false}); }
async function applySuggestedMaterialsToProcedureForm(){
  const name=getv('pName');
  if(!name) return toast('Informe o nome do procedimento.');
  const fake={name,specialty:getv('pSpecialty')||'',kind:getv('pKind')||'clinico',items:collectProcItems(),price:num('pPrice'),extra:num('pExtra')};
  toast('OpenAI sugerindo consumo fracionado…');
  const data=await callProcedureCostAi({
    name:fake.name,specialty:fake.specialty,kind:fake.kind,items:fake.items,
    materials:materialCatalogForProcedure(fake),price:fake.price,extra:fake.extra
  });
  if(!data) return;
  (data.materials||[]).forEach(row=>{
    const m=state.materials.find(x=>x.id===row.id);
    if(!m) return;
    if(row.pack) m.pack=row.pack;
    if(row.packContent>0){ m.packContent=row.packContent; m.packUnit=row.packUnit||''; }
    ensureMaterialFraction(m);
  });
  if(!data.items?.length) return toast('A IA não encontrou materiais no catálogo.');
  const box=document.getElementById('procItems');
  if(!box) return;
  box.innerHTML=data.items.map(i=>procItemRow({materialId:i.materialId,qty:i.qty})).join('');
  if(data.extra!=null && document.getElementById('pExtra') && !num('pExtra')) document.getElementById('pExtra').value=data.extra;
  if(data.suggestedPrice!=null && document.getElementById('pPrice') && !num('pPrice')) document.getElementById('pPrice').value=data.suggestedPrice;
  toast(`${data.items.length} itens com fracionamento.`);
}
const PROC_AI_RULES=[];
function suggestMaterialsForProcedureName(){return []}
function ensureStockCollections(){
  if(!Array.isArray(state.nfImports)) state.nfImports=[];
  if(!Array.isArray(state.stockLedger)) state.stockLedger=[];
}
function isGatedStockMaterial(m){
  return !!(window.ChevalierNfe?.isGatedMaterial?.(m));
}
function treatmentNeedsStockGate(lines){
  if(!stockEnabled()) return false;
  if(window.ChevalierNfe?.treatmentNeedsStockGate){
    return ChevalierNfe.treatmentNeedsStockGate(lines, procedure);
  }
  return (lines||[]).some(l=>ChevalierNfe?.procedureNeedsStockGate?.(procedure(l.procedureId)));
}
function creditMapFromItems(items){
  const map={};
  (items||[]).forEach(it=>{
    if(!it?.materialId) return;
    map[it.materialId]=(map[it.materialId]||0)+Number(it.qty||0);
  });
  return map;
}
function validateStockForSave(items, opts={}){
  if(!stockEnabled()) return {ok:true};
  ensureStockCollections();
  if(!window.ChevalierNfe?.validateConsumption){
    return {ok:true};
  }
  return ChevalierNfe.validateConsumption(state, items, opts);
}
function materialSelect(selected='', {stockAware=false}={}){
  return state.materials.slice().sort((a,b)=>a.name.localeCompare(b.name,'pt-BR')).map(m=>{
    const gate=stockEnabled()&&isGatedStockMaterial(m);
    const tag=gate?` · estoque ${Number(m.stock||0)}`:'';
    const label=`${m.name} · ${brl.format(m.unitCost)}${(stockAware&&stockEnabled())||gate?(tag||` · estoque ${Number(m.stock||0)}`):''}`;
    return `<option value="${m.id}" ${m.id===selected?'selected':''}>${esc(label)}</option>`;
  }).join('');
}
function consumeRow(item={}){
  const m=material(item.materialId||'');
  const stockHint=item.materialId&&stockEnabled()?` · saldo ${Number(m.stock||0)}`:'';
  return `<div class="consume-row"><select class="select ci-mat" onchange="refreshConsumeTotals()">${materialSelect(item.materialId||'',{stockAware:true})}</select><input class="input ci-qty" type="number" min="0" step="0.01" value="${item.qty??1}" oninput="refreshConsumeTotals()" title="Quantidade${stockHint}"><input class="input ci-total" disabled value=""><button type="button" class="btn small icon-x" onclick="this.parentElement.remove();refreshConsumeTotals()">×</button></div>`;
}
function collectConsumeItems(){
  return [...document.querySelectorAll('.consume-row')].map(row=>({materialId:row.querySelector('.ci-mat')?.value,qty:Number(row.querySelector('.ci-qty')?.value||0)})).filter(x=>x.materialId&&x.qty>0);
}
function refreshConsumeTotals(){
  let materials=0, components=0;
  document.querySelectorAll('.consume-row').forEach(row=>{
    const id=row.querySelector('.ci-mat')?.value;
    const qty=Number(row.querySelector('.ci-qty')?.value||0);
    const m=material(id);
    const line=Number(m.unitCost||0)*qty;
    const totalEl=row.querySelector('.ci-total');
    if(totalEl) totalEl.value=brl.format(line);
    materials+=line;
    if(/componente|pilar|transfer|análogo|parafuso/i.test(String(m.type||'')+' '+String(m.name||''))) components+=line;
  });
  materials=Math.round(materials*100)/100;
  components=Math.round(components*100)/100;
  const pureMats=Math.round((materials-components)*100)/100;
  const costEl=document.getElementById('fCost');
  const compEl=document.getElementById('fCompFromOrders')?.checked?null:document.getElementById('fComponents');
  if(costEl) costEl.value=pureMats;
  if(compEl && components>0) compEl.value=components;
  const tip=document.getElementById('fConsumeTotal');
  if(tip) tip.innerHTML=`Consumo calculado: <strong>${brl.format(materials)}</strong> (materiais ${brl.format(pureMats)} · componentes ${brl.format(components)})`;
}
function fillConsumeFromProcedure(procId){
  const box=document.getElementById('fConsumeList');
  if(!box) return;
  const data=procedureMaterialsCost(procId);
  const items=data.items.length?data.items:[{}];
  box.innerHTML=items.map(consumeRow).join('');
  const lab=document.getElementById('fLab');
  if(lab && !document.getElementById('fLab')?.dataset.locked) lab.value=data.lab;
  refreshConsumeTotals();
}
function applyStockConsumption(items, reverse=false){
  if(!stockEnabled()) return; // estoque desligado: materiais só entram no custo, sem baixar saldo
  (items||[]).forEach(it=>{
    const m=state.materials.find(x=>x.id===it.materialId);
    if(!m) return;
    const q=Number(it.qty||0);
    m.stock=Math.max(0,Number(m.stock||0)+(reverse?q:-q));
  });
}
async function openPriceSyncModal(){
  const list=state.materials.slice().sort((a,b)=>a.name.localeCompare(b.name,'pt-BR')).slice(0,12);
  openModal('Assistente de preços',`<div class="empty">Consultando Dental Cremer, Dental Speed e Surya Dental…<br><small class="field-hint">Até ${list.length} materiais nesta rodada.</small></div>`,()=>closeModal());
  document.getElementById('modalSave').textContent='Fechar';
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  const ctrl=typeof AbortController!=='undefined'?new AbortController():null;
  const timer=ctrl?setTimeout(()=>ctrl.abort(),90000):null;
  try{
    const res=await fetch('api/price-sync.php',{method:'POST',headers:csrfHeaders({'Content-Type':'application/json','Accept':'application/json'}),credentials:'same-origin',signal:ctrl?.signal,body:JSON.stringify({materials:list.map(m=>({id:m.id,name:m.name,brand:m.brand,pack:m.pack,price:m.price})),csrf:csrfToken()})});
    const data=await res.json();
    applyCsrfFromResponse(data);
    if(!data.ok) throw new Error(data.error||'Falha na sincronização');
    const body=document.getElementById('modalBody');
    body.innerHTML=`<p class="field-hint">Selecione os preços sugeridos. O custo unitário é calculado pelo fracionamento da embalagem (ex.: 50 tubetes).</p>
      <div id="syncResults">${(data.results||[]).map(r=>{
        const units=parsePackUnits(r.pack);
        const best=r.bestPrice;
        const unit=best!=null?unitCostFromPack(best,r.pack):null;
        const offers=(r.offers||[]).map(o=>{
          let status;
          if(o.suggested!=null){
            status=brl.format(o.suggested)+(o.matchTitle?` · ${esc(o.matchTitle)}`:'');
          }else if(o.ok){
            status='sem resultado na busca';
          }else{
            status='indisponível'+(o.error?` (${esc(o.error)})`:'');
          }
          return `<div>${esc(o.supplier)}: ${status} · <a href="${esc(o.url||o.searchUrl||'#')}" target="_blank" rel="noopener">abrir busca</a></div>`;
        }).join('');
        return `<div class="sync-row" data-id="${esc(r.id)}">
          <div class="sync-row-head">
            <div><strong>${esc(r.name)}</strong><div class="cell-sub">${esc(r.brand||'—')} · embalagem ${esc(r.pack||'—')} (${units} un.) · atual ${brl.format(r.currentPrice||0)}</div></div>
            <label style="display:flex;gap:8px;align-items:center;font-size:12px"><input type="checkbox" class="sync-check" ${best!=null?'checked':''} ${best==null?'disabled':''}> aplicar</label>
          </div>
          <div class="form-grid" style="margin-top:8px">
            <div class="field"><label>Preço embalagem sugerido</label><input class="input sync-price" type="number" step="0.01" value="${best??''}"></div>
            <div class="field"><label>Custo unitário fracionado</label><input class="input sync-unit" type="number" step="0.001" value="${unit??''}"></div>
          </div>
          <div class="sync-offers">${offers||'<div>Sem ofertas retornadas — use os links para conferir.</div>'}</div>
        </div>`;
      }).join('')}</div>`;
    body.querySelectorAll('.sync-row').forEach(row=>{
      const price=row.querySelector('.sync-price');
      const unit=row.querySelector('.sync-unit');
      const pack=state.materials.find(m=>m.id===row.dataset.id)?.pack||'';
      price?.addEventListener('input',()=>{if(unit) unit.value=unitCostFromPack(Number(price.value||0),pack);});
    });
    document.getElementById('modalSave').textContent='Aplicar selecionados';
    document.getElementById('modalSave').onclick=()=>{
      let n=0;
      body.querySelectorAll('.sync-row').forEach(row=>{
        if(!row.querySelector('.sync-check')?.checked) return;
        const id=row.dataset.id;
        const m=state.materials.find(x=>x.id===id);
        if(!m) return;
        m.price=Number(row.querySelector('.sync-price')?.value||m.price||0);
        m.unitCost=Number(row.querySelector('.sync-unit')?.value||unitCostFromPack(m.price,m.pack));
        m.supplier=m.supplier||'Sincronizado';
        m.updated=todayISO();
        n++;
      });
      save();closeModal();renderAll();toast(n?`${n} materiais atualizados.`:'Nenhum item selecionado.');
    };
  }catch(err){
    const msg=err?.name==='AbortError'?'A consulta demorou demais — tente com menos materiais ou abra as buscas manuais.':(err.message||'Não foi possível sincronizar agora.');
    document.getElementById('modalBody').innerHTML=`<div class="empty">${esc(msg)}<br><br>Você ainda pode abrir as buscas manualmente e recalcular o fracionamento.</div>
      <div class="row-actions" style="margin-top:12px">
        <a class="btn" target="_blank" rel="noopener" href="https://www.dentalcremer.com.br/">Dental Cremer</a>
        <a class="btn" target="_blank" rel="noopener" href="https://www.dentalspeed.com/">Dental Speed</a>
        <a class="btn" target="_blank" rel="noopener" href="https://www.suryadental.com.br/">Surya Dental</a>
        <button class="btn primary" onclick="recalcAllUnitCosts();closeModal()">Recalcular fracionados</button>
      </div>`;
    document.getElementById('modalSave').textContent='Fechar';
    document.getElementById('modalSave').onclick=()=>closeModal();
  }finally{
    if(timer) clearTimeout(timer);
  }
}


function monthKey(iso){return String(iso||'').slice(0,7)}
function monthLabel(key){
  const [y,m]=String(key).split('-');
  const names=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  return `${names[Number(m)-1]||m}/${String(y).slice(2)}`;
}
function periodDays(){return Number(document.getElementById('periodSelect')?.value||90)}
function inPeriod(iso){
  if(!iso) return false;
  const d=new Date(iso+'T12:00:00');
  const cut=new Date(); cut.setDate(cut.getDate()-periodDays());
  return d>=cut;
}
function monthlySeries(count=6){
  const keys=[]; const now=new Date();
  for(let i=count-1;i>=0;i--){
    const d=new Date(now.getFullYear(), now.getMonth()-i, 1);
    keys.push(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`);
  }
  const linkIdx=costsLinkIndex();
  return keys.map(k=>{
    const pts=state.patients.filter(p=>monthKey(p.date)===k);
    const revenue=pts.reduce((s,p)=>s+Number(p.received||0),0);
    const billed=pts.reduce((s,p)=>s+Number(p.value||0),0);
    const cost=pts.reduce((s,p)=>s+patientCost(p),0);
    const overhead=state.costs.filter(c=>monthKey(c.date)===k).reduce((s,c)=>s+costEffectiveValue(c,linkIdx),0);
    return {key:k,label:monthLabel(k),revenue,billed,cost,overhead,profit:revenue-cost,cases:pts.length};
  });
}
function dashTimeGreeting(){
  const hour=Number(new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',hour:'numeric',hour12:false}).format(new Date()));
  if(hour<12) return 'Bom dia';
  if(hour<18) return 'Boa tarde';
  return 'Boa noite';
}
/** Valor curto para o eixo: R$ 1,2 mil · R$ 15 mil · R$ 800. */
function brlShort(v){
  const a=Math.abs(v), sig=v<0?'−':'';
  if(a>=1e6) return `${sig}R$ ${(a/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1})} mi`;
  if(a>=1e3) return `${sig}R$ ${(a/1e3).toLocaleString('pt-BR',{maximumFractionDigits:a>=1e4?0:1})} mil`;
  return `${sig}R$ ${Math.round(a)}`;
}
function niceStep(range,count){
  const raw=range/Math.max(1,count), mag=Math.pow(10,Math.floor(Math.log10(raw||1))), n=raw/mag;
  return (n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*mag;
}
const MONTHLY_SERIES=[
  {key:'profit',label:'Lucro',color:'#dd9f4c'},
  {key:'gross',label:'Bruto',color:'#2b7448'},
  {key:'cost',label:'Custos',color:'#4a7fd0'}
];
const MONTHLY_SERIES_KEY='chevalier_dash_series';
function monthlySeriesSelected(){
  try{ const v=JSON.parse(localStorage.getItem(MONTHLY_SERIES_KEY)||'null'); if(Array.isArray(v)) return v.filter(k=>MONTHLY_SERIES.some(s=>s.key===k)); }catch(_){}
  return MONTHLY_SERIES.map(s=>s.key);
}
/** Caixinhas acima do gráfico = legenda + filtro (mesmas cores das linhas). */
function bindMonthlyToggles(){
  const box=document.getElementById('chartMonthlyToggles'); if(!box) return;
  const sel=monthlySeriesSelected();
  box.querySelectorAll('input[type=checkbox]').forEach(cb=>{
    cb.checked=sel.includes(cb.value);
    if(cb.dataset.bound) return;
    cb.dataset.bound='1';
    cb.addEventListener('change',()=>{
      const keys=[...box.querySelectorAll('input:checked')].map(x=>x.value);
      try{ localStorage.setItem(MONTHLY_SERIES_KEY,JSON.stringify(keys)); }catch(_){}
      const el=document.getElementById('chartMonthly');
      if(el && el.__months) renderMonthlyLineChart(el, el.__months);
    });
  });
}
/**
 * Lucro, bruto e custos em linhas (SVG): séries escolhidas nas caixinhas, um eixo só, grade discreta,
 * rótulo direto no último ponto, hover com linha-guia + tooltip e tabela oculta para leitor de tela.
 * Bruto = recebido no mês · Custos = custos dos tratamentos + despesas · Lucro = Bruto − Custos.
 */
function renderMonthlyLineChart(el, months){
  el.__months=months;
  bindMonthlyToggles();
  const sel=monthlySeriesSelected();
  const valuesOf=key=>months.map(m=>{
    const gross=moneyRound(m.revenue), cost=moneyRound(m.cost+m.overhead);
    return key==='gross'?gross:key==='cost'?cost:moneyRound(gross-cost);
  });
  const series=MONTHLY_SERIES.filter(s=>sel.includes(s.key)).map(s=>({...s,values:valuesOf(s.key)}));
  el.classList.add('chart-line');
  if(!series.length){ el.innerHTML='<div class="empty">Marque Lucro, Bruto ou Custos para ver o gráfico.</div>'; return; }
  const all=series.flatMap(s=>s.values);
  let lo=Math.min(0,...all), hi=Math.max(1,...all);
  const step=niceStep(hi-lo,4);
  lo=Math.floor(lo/step)*step; hi=Math.ceil(hi/step)*step; if(hi===lo) hi=lo+step;
  const W=640,H=230,L=58,R=76,T=14,B=30, iw=W-L-R, ih=H-T-B;
  const x=i=>L+(months.length<=1?iw/2:(i*iw)/(months.length-1));
  const y=v=>T+ih-((v-lo)/(hi-lo))*ih;
  const ticks=[]; for(let v=lo; v<=hi+step/2; v+=step) ticks.push(v);
  const grid=ticks.map(v=>`<line x1="${L}" x2="${L+iw}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" stroke="${Math.abs(v)<1e-9?'#cfc6b4':'#ece6da'}" stroke-width="1"/>
    <text x="${L-8}" y="${(y(v)+3.5).toFixed(1)}" text-anchor="end" class="lc-axis">${esc(brlShort(v))}</text>`).join('');
  const xl=months.map((m,i)=>`<text x="${x(i).toFixed(1)}" y="${H-10}" text-anchor="middle" class="lc-axis">${esc(m.label)}</text>`).join('');
  // rótulos no fim das linhas, afastados no mínimo 14px entre si
  const labelY=series.map((s,i)=>({i,y:y(s.values[s.values.length-1]||0)})).sort((a,b)=>a.y-b.y);
  for(let k=1;k<labelY.length;k++) if(labelY[k].y-labelY[k-1].y<14) labelY[k].y=labelY[k-1].y+14;
  const ly={}; labelY.forEach(o=>{ ly[o.i]=Math.min(o.y,T+ih); });
  const lines=series.map((s,si)=>{
    const pts=s.values.map((v,i)=>`${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    const dots=s.values.map((v,i)=>`<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" fill="${s.color}" stroke="#fffdf9" stroke-width="2"/>`).join('');
    const lx=x(s.values.length-1)+10;
    return `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>${dots}
      <text x="${lx.toFixed(1)}" y="${(ly[si]+3.5).toFixed(1)}" class="lc-label">${esc(s.label)}</text>`;
  }).join('');
  const half=months.length<=1?iw/2:iw/(months.length-1)/2;
  const hits=months.map((m,i)=>`<rect class="lc-hit" data-i="${i}" x="${(x(i)-half).toFixed(1)}" y="${T}" width="${(half*2).toFixed(1)}" height="${ih}" fill="transparent"/>`).join('');
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(series.map(s=>s.label).join(', '))} por mês" preserveAspectRatio="xMidYMid meet">
      ${grid}${xl}<line class="lc-guide" x1="0" x2="0" y1="${T}" y2="${T+ih}" stroke="#b9ae97" stroke-width="1" stroke-dasharray="3 3" visibility="hidden"/>
      ${lines}${hits}
    </svg>
    <div class="lc-tip" hidden></div>
    <table class="sr-only"><caption>${esc(series.map(s=>s.label).join(', '))} por mês</caption><thead><tr><th>Mês</th>${series.map(s=>`<th>${esc(s.label)}</th>`).join('')}</tr></thead>
      <tbody>${months.map((m,i)=>`<tr><td>${esc(m.label)}</td>${series.map(s=>`<td>${brl.format(s.values[i])}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const svg=el.querySelector('svg'), guide=el.querySelector('.lc-guide'), tip=el.querySelector('.lc-tip');
  const show=i=>{
    const gx=x(i);
    guide.setAttribute('x1',gx); guide.setAttribute('x2',gx); guide.setAttribute('visibility','visible');
    tip.innerHTML=`<strong>${esc(months[i].label)}</strong>${series.map(s=>`<div><i style="background:${s.color}"></i>${esc(s.label)}<b>${brl.format(s.values[i])}</b></div>`).join('')}`;
    tip.hidden=false;
    const box=svg.getBoundingClientRect(), host=el.getBoundingClientRect();
    const px=(gx/W)*box.width+(box.left-host.left);
    tip.style.left=`${px+12+tip.offsetWidth>host.width-8?Math.max(8,px-12-tip.offsetWidth):px+12}px`;
    tip.style.top='8px';
  };
  const hide=()=>{ guide.setAttribute('visibility','hidden'); tip.hidden=true; };
  el.querySelectorAll('.lc-hit').forEach(r=>{
    r.addEventListener('mouseenter',()=>show(Number(r.dataset.i)));
    r.addEventListener('click',()=>show(Number(r.dataset.i)));
  });
  svg.addEventListener('mouseleave',hide);
}
function renderDashboard(){
  try{ renderWeeklyDrawCard(); }catch(e){ console.warn('retirada semanal', e); }
  const patients=state.patients.filter(p=>inPeriod(p.date));
  const costsPeriod=state.costs.filter(c=>inPeriod(c.date));
  const fat=patients.reduce((s,p)=>s+Number(p.value||0),0);
  const rec=patients.reduce((s,p)=>s+Number(p.received||0),0);
  const receber=patients.reduce((s,p)=>s+balance(p),0);
  const linkIdx=costsLinkIndex();
  const custos=patients.reduce((s,p)=>s+patientCost(p),0)+costsPeriod.reduce((s,c)=>s+costEffectiveValue(c,linkIdx),0);
  const lucro=rec-custos;
  const margem=pct(lucro,rec);
  const overdue=state.patients.filter(isOverdue);
  const greetEl=document.getElementById('dashGreeting');
  const guideEl=document.getElementById('dashGuide');
  if(greetEl) greetEl.textContent=`${dashTimeGreeting()}, Gabriel`;
  if(guideEl) guideEl.textContent='O que precisa da sua atenção — depois o panorama financeiro do período.';

  document.getElementById('kpiFaturamento').textContent=brl.format(fat);
  document.getElementById('kpiRecebido').textContent=brl.format(rec);
  document.getElementById('kpiReceber').textContent=brl.format(receber);
  document.getElementById('kpiCustos').textContent=brl.format(custos);
  document.getElementById('kpiLucro').textContent=brl.format(lucro);
  document.getElementById('kpiMargem').textContent=margem+'%';
  document.getElementById('heroResult').textContent=brl.format(lucro);
  document.getElementById('heroMargin').textContent='Margem '+margem+'% · período selecionado';
  document.getElementById('kpiVencidos').textContent=`${overdue.length} vencido${overdue.length===1?'':'s'}`;
  document.getElementById('badgeReceber').textContent=overdue.length;

  const months=monthlySeries(periodDays()>=300?12:periodDays()>=150?8:6);
  const maxY=Math.max(1,...months.flatMap(m=>[m.profit,m.cost,m.overhead+m.cost]));
  const chart=document.getElementById('chartMonthly');
  if(chart) renderMonthlyLineChart(chart, months);
  const cash=document.getElementById('chartCash');
  if(cash){
    const open=receber, done=rec, total=Math.max(1,done+open);
    cash.innerHTML=`<div class="cash-meter">
      <div class="cash-row"><div><span>Recebido</span><strong>${brl.format(done)}</strong></div><div class="progress"><span style="width:${(done/total)*100}%"></span></div></div>
      <div class="cash-row"><div><span>A receber</span><strong>${brl.format(open)}</strong></div><div class="progress"><span style="width:${(open/total)*100}%;background:#b34c48"></span></div></div>
      <div class="cash-row"><div><span>Custos no período</span><strong>${brl.format(custos)}</strong></div><div class="progress"><span style="width:${Math.min(100,(custos/Math.max(total,1))*100)}%;background:#5c6662"></span></div></div>
    </div>`;
  }
  const top=document.getElementById('chartTopProcs');
  if(top){
    const map={};
    patients.forEach(p=>{
      const lines=patientLines(p);
      const share=lines.length?patientProfit(p)/lines.length:patientProfit(p);
      (lines.length?lines:[{procedureId:p.procedureId}]).forEach(l=>{
        const name=procedure(l.procedureId).name;
        if(!map[name]) map[name]={name,profit:0,cases:0};
        map[name].profit+=share; map[name].cases+=1;
      });
    });
    const rows=Object.values(map).sort((a,b)=>b.profit-a.profit).slice(0,5);
    const maxP=Math.max(1,...rows.map(r=>Math.abs(r.profit)));
    top.innerHTML=rows.length?rows.map(r=>`
      <div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:10px;margin-bottom:6px"><span>${esc(r.name)} · ${r.cases} caso(s)</span><strong>${brl.format(r.profit)}</strong></div><div class="progress"><span style="width:${Math.max(6,Math.abs(r.profit)/maxP*100)}%"></span></div></div>`).join(''):'<div class="empty">Sem lançamentos no período.</div>';
  }

  const attention=[];
  if(getSetting('alertOverdue') && overdue.length){
    const openSum=overdue.reduce((s,p)=>s+balance(p),0);
    attention.push({
      kind:'red',
      title:`${overdue.length} cobrança${overdue.length===1?'':'s'} vencida${overdue.length===1?'':'s'}`,
      sub:`${brl.format(openSum)} em aberto`,
      action:'Recebíveis',
      go:'recebiveis',
      primary:true
    });
  }
  const lateWorks=(state.prostheses||[]).filter(w=>w.due && w.due<todayISO() && Number(w.stage)<workFinalStage(w));
  if(lateWorks.length){
    attention.push({
      kind:'amber',
      title:`${lateWorks.length} trabalho${lateWorks.length===1?'':'s'} atrasado${lateWorks.length===1?'':'s'}`,
      sub:'Prazo de lab / produção ultrapassado',
      action:'Produção',
      go:'trabalhos'
    });
  }
  const lowStock=stockEnabled()&&getSetting('alertStock')?state.materials.filter(m=>Number(m.stock)<=Number(m.min)):[];
  if(lowStock.length){
    attention.push({
      kind:'amber',
      title:`${lowStock.length} materia${lowStock.length===1?'l':'is'} no mínimo`,
      sub:lowStock.slice(0,2).map(m=>m.name).join(' · ')+(lowStock.length>2?'…':''),
      action:'Estoque',
      go:'estoque'
    });
  }
  const dueReminders=(state.reminders||[]).filter(r=>!r.done && r.date && r.date<=todayISO());
  if(dueReminders.length){
    attention.push({
      kind:'blue',
      title:`${dueReminders.length} lembrete${dueReminders.length===1?'':'s'} pendente${dueReminders.length===1?'':'s'}`,
      sub:dueReminders[0].title+(dueReminders.length>1?` · +${dueReminders.length-1}`:''),
      action:'Agenda',
      go:'calendario'
    });
  }
  document.getElementById('attentionCount').textContent=`${attention.length} ite${attention.length===1?'m':'ns'}`;
  document.getElementById('attentionList').innerHTML=attention.length?attention.map(a=>`
    <div class="attn-row">
      <span class="dot ${a.kind}"></span>
      <div class="list-main"><strong>${esc(a.title)}</strong><span>${esc(a.sub)}</span></div>
      <button type="button" class="btn small ${a.primary?'primary':''} attn-action" onclick="go('${esc(a.go)}')">${esc(a.action)}</button>
    </div>`).join(''):'<div class="empty">Nenhuma pendência crítica — bom sinal.</div>';

  const clinicSummary=state.clinics.map(c=>{
    const arr=patients.filter(p=>p.clinicId===c.id);
    const revenue=arr.reduce((s,p)=>s+Number(p.value||0),0);
    const costs=arr.reduce((s,p)=>s+patientCost(p),0);
    const profit=revenue-costs;
    const margin=pct(profit,revenue);
    return `<div class="card clinic-card">
      <div class="clinic-top"><div class="clinic-logo">${esc(c.color)}</div><div><div class="clinic-name">${esc(c.name)}</div><div class="clinic-sub">${esc(c.type)}</div></div></div>
      <div class="clinic-stats"><div class="clinic-stat"><small>Receita</small><strong>${brl.format(revenue)}</strong></div><div class="clinic-stat"><small>Custos</small><strong>${brl.format(costs)}</strong></div><div class="clinic-stat"><small>Margem</small><strong>${margin}%</strong></div></div>
      <div style="margin-top:13px"><div class="progress"><span style="width:${Math.max(0,Math.min(100,margin))}%"></span></div></div>
    </div>`;
  }).join('');
  document.getElementById('clinicSummary').innerHTML=clinicSummary;

  document.getElementById('dashboardPatients').innerHTML=[...patients].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,6).map(p=>`
    <tr>${td('Paciente',`<strong>${esc(p.name)}</strong><span class="cell-sub">${fmtDate(p.date)}</span>`)}${td('Origem',esc(clinic(p.clinicId).name))}${td('Tratamento',esc(patientProcedureLabel(p)))}${td('Financeiro',badge(p.status))}${td('Resultado',`<strong>${brl.format(patientProfit(p))}</strong>`)}</tr>
  `).join('')||'<tr><td colspan="5"><div class="empty">Sem lançamentos no período.</div></td></tr>';

  const costCats={};
  costsPeriod.forEach(c=>costCats[c.type]=(costCats[c.type]||0)+Number(c.value||0));
  patients.forEach(p=>{
    costCats['Materiais casos']=(costCats['Materiais casos']||0)+Number(p.cost||0);
    costCats['Laboratório casos']=(costCats['Laboratório casos']||0)+Number(p.lab||0);
  });
  const max=Math.max(1,...Object.values(costCats));
  document.getElementById('costDistribution').innerHTML=Object.entries(costCats).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k,v])=>`
    <div style="margin-bottom:13px"><div style="display:flex;justify-content:space-between;font-size:10px;margin-bottom:6px"><span>${esc(k)}</span><strong>${brl.format(v)}</strong></div><div class="progress"><span style="width:${(v/max)*100}%"></span></div></div>`).join('')||'<div class="empty">Sem custos no período.</div>';
}


const PATIENT_PROGRESS_STAGES=['Orçamento','Em tratamento','Planejar caso','Solicitar material','Em fila / agendado','Aguardo pós Cirúrgico','Aguardando cicatrização','Aguardando moldagem','Moldagem','Enviado para Laboratório','Aguardando Prova','Aguardando Cimentação','Alta'];
/** Faturado / Recebido fica por último no Kanban financeiro. */
const PATIENT_FINANCIAL_STATUSES=['À receber','Recebido parcial','Aguardando acerto','Retrabalho','Não vai receber','Faturado / Recebido'];
const PATIENT_FATURADO_ARCHIVE_DAYS=15;
let patientViewMode=(typeof localStorage!=='undefined' && localStorage.getItem('chevalier_patient_view'))||'lista';
let patientAxisMode=(typeof localStorage!=='undefined' && localStorage.getItem('chevalier_patient_axis'))||'financeiro';
let __patientKanbanDrag=null;
let __patientKanbanSuppressClick=false;

function patientAxisColumns(axis=patientAxisMode){
  return axis==='tratamento'?PATIENT_PROGRESS_STAGES.slice():PATIENT_FINANCIAL_STATUSES.slice();
}
function patientAxisValue(p, axis=patientAxisMode){
  if(axis==='tratamento') return String(p.progress||'Em tratamento')||'Em tratamento';
  return paymentStatusOf(p);
}
function patientAxisLabel(axis=patientAxisMode){
  return axis==='tratamento'?'Status de tratamento':'Status financeiro';
}
/** Data de referência da quitação (última baixa → pagamentos → vencimento → data do caso). */
function patientSettledDate(p){
  if(p?.lastPaymentDate) return String(p.lastPaymentDate);
  const pays=patientPayments(p);
  if(pays[0]?.date) return String(pays[0].date);
  return String(p?.due||p?.date||'');
}
/** Quitados há mais de 15 dias saem do Kanban/lista padrão para não acumular. */
function isFaturadoArchived(p){
  if(paymentStatusOf(p)!=='Faturado / Recebido') return false;
  const settled=patientSettledDate(p);
  if(!settled) return false;
  return settled<pastDays(PATIENT_FATURADO_ARCHIVE_DAYS);
}
function filteredPatients(){
  const q=(document.getElementById('patientSearch')?.value||'').toLowerCase();
  const cf=document.getElementById('patientClinicFilter')?.value||'';
  const sf=document.getElementById('patientStatusFilter')?.value||'';
  return state.patients.filter(p=>{
    if(q && !(p.name.toLowerCase().includes(q)||patientProcedureSearchText(p).toLowerCase().includes(q))) return false;
    if(cf && p.clinicId!==cf) return false;
    if(sf && patientAxisValue(p)!==sf) return false;
    // Arquivo automático: Faturado >15d sai da lista/Kanban (exceto filtro explícito nessa coluna ou busca por nome)
    if(isFaturadoArchived(p) && sf!=='Faturado / Recebido' && !q) return false;
    return true;
  });
}
function refreshPatientStatusFilterOptions(){
  const sel=document.getElementById('patientStatusFilter');
  if(!sel) return;
  const prev=sel.value;
  const cols=patientAxisColumns();
  sel.innerHTML=`<option value="">Todos os status</option>`+cols.map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join('');
  if(prev && cols.includes(prev)) sel.value=prev;
  else sel.value='';
}
function setPatientView(mode,btn){
  patientViewMode=['lista','kanban','grafico','cadastros'].includes(mode)?mode:'lista';
  try{localStorage.setItem('chevalier_patient_view',patientViewMode)}catch(e){}
  document.querySelectorAll('#page-pacientes .view-tab').forEach(b=>b.classList.toggle('active',b.dataset.view===patientViewMode));
  if(btn) btn.classList.add('active');
  renderPatients();
}
function setPatientAxis(axis){
  patientAxisMode=axis==='tratamento'?'tratamento':'financeiro';
  try{localStorage.setItem('chevalier_patient_axis',patientAxisMode)}catch(e){}
  const sel=document.getElementById('patientAxisFilter');
  if(sel) sel.value=patientAxisMode;
  refreshPatientStatusFilterOptions();
  renderPatients();
}
window.setPatientView=setPatientView;
window.setPatientAxis=setPatientAxis;

function patientKanbanCard(p){
  const fin=paymentStatusOf(p);
  const prog=p.progress||'—';
  const secondary=patientAxisMode==='tratamento'?fin:prog;
  return `<button type="button" class="list-item kanban-item" draggable="true"
    data-patient-id="${esc(p.id)}"
    ondragstart="patientKanbanDragStart(event,'${p.id}')"
    ondragend="patientKanbanDragEnd(event)"
    onclick="patientKanbanCardClick(event,'${p.id}')">
    <div class="avatar">${esc(initials(p.name))}</div>
    <div class="list-main">
      <div class="kanban-card-top">
        <strong>${esc(p.name)}</strong>
        <span class="list-value">${brl.format(patientProfit(p))}</span>
      </div>
      <span>${esc(clinic(p.clinicId).name)} · ${esc(patientProcedureLabel(p))}</span>
      <span class="cell-sub">${badge(secondary)} · honorário ${brl.format(p.value||0)}</span>
    </div>
  </button>`;
}
function renderPatientsKanban(rows){
  const box=document.getElementById('patientsKanbanView');
  if(!box) return;
  const cols=patientAxisColumns();
  const extras=[...new Set(rows.map(p=>patientAxisValue(p)).filter(v=>v && !cols.includes(v)))];
  // Sempre mostra todas as colunas (drop targets vazios inclusos)
  const show=cols.concat(extras);
  const boardCols=show.length||1;
  const archivedHint=patientAxisMode==='financeiro'
    ? `<p class="field-hint patients-kanban-hint">Arraste cartões entre colunas. Faturado / Recebido sai automaticamente após ${PATIENT_FATURADO_ARCHIVE_DAYS} dias da quitação.</p>`
    : `<p class="field-hint patients-kanban-hint">Arraste cartões para atualizar o progresso clínico. Clique para abrir a ficha.</p>`;
  box.innerHTML=`${archivedHint}<div class="lab-board patients-kanban ${boardCols>5?'cols-6':''}">
    ${show.map(col=>{
      const arr=rows.filter(p=>patientAxisValue(p)===col);
      return `<div class="card kanban-col" data-kanban-col="${esc(col)}"
        ondragover="patientKanbanDragOver(event)"
        ondragleave="patientKanbanDragLeave(event)"
        ondrop="patientKanbanDrop(event)">
        <div class="card-head"><h3>${esc(col)}</h3><div class="right"><span class="badge b-gray">${arr.length}</span></div></div>
        <div class="card-body list">${arr.length?arr.map(patientKanbanCard).join(''):'<div class="empty">Solte aqui</div>'}</div>
      </div>`;
    }).join('')}
  </div>`;
}

function patientKanbanCardClick(e,id){
  if(__patientKanbanSuppressClick){
    __patientKanbanSuppressClick=false;
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  openPatientSheetForCase(id);
}
function patientKanbanDragStart(e,id){
  __patientKanbanDrag={id, from:patientAxisValue(state.patients.find(x=>x.id===id)||{})};
  __patientKanbanSuppressClick=false;
  try{
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed='move';
  }catch(_){}
  e.currentTarget?.classList.add('is-dragging');
}
function patientKanbanDragEnd(e){
  e.currentTarget?.classList.remove('is-dragging');
  document.querySelectorAll('.patients-kanban .kanban-col.is-drop-target').forEach(el=>el.classList.remove('is-drop-target'));
  // Se houve drop bem-sucedido, o click seguinte é engolido
  if(__patientKanbanDrag?.dropped) __patientKanbanSuppressClick=true;
  __patientKanbanDrag=null;
}
function patientKanbanDragOver(e){
  e.preventDefault();
  try{e.dataTransfer.dropEffect='move'}catch(_){}
  const col=e.currentTarget;
  if(col) col.classList.add('is-drop-target');
}
function patientKanbanDragLeave(e){
  const col=e.currentTarget;
  if(!col) return;
  if(e.relatedTarget && col.contains(e.relatedTarget)) return;
  col.classList.remove('is-drop-target');
}
function patientKanbanDrop(e){
  e.preventDefault();
  e.stopPropagation();
  const colEl=e.currentTarget;
  colEl?.classList.remove('is-drop-target');
  const targetCol=colEl?.getAttribute('data-kanban-col')||'';
  const id=(__patientKanbanDrag?.id)||(e.dataTransfer?.getData('text/plain')||'');
  if(!id || !targetCol) return;
  if(__patientKanbanDrag) __patientKanbanDrag.dropped=true;
  __patientKanbanSuppressClick=true;
  applyPatientKanbanMove(id, targetCol);
}
/**
 * Move no Kanban: eixo tratamento atualiza progresso;
 * eixo financeiro abre baixa/ficha quando o destino implica movimento de caixa.
 */
function applyPatientKanbanMove(patientId, targetCol){
  const p=state.patients.find(x=>x.id===patientId);
  if(!p) return toast('Paciente não encontrado.');
  const from=patientAxisValue(p);
  if(from===targetCol) return;

  if(patientAxisMode==='tratamento'){
    if(!PATIENT_PROGRESS_STAGES.includes(targetCol) && targetCol!==from){
      // coluna extra legado — ainda permite
    }
    p.progress=targetCol;
    try{syncProductionFromPatient(p)}catch(_){}
    // Alinha etapa dos trabalhos existentes ao novo progresso
    syncWorkStagesFromPatientProgress(p);
    save();
    renderAll();
    toast(`Progresso → ${targetCol}`);
    return;
  }

  // —— Eixo financeiro ——
  const bal=balance(p);
  const rec=moneyRound(p.received||0);

  if(targetCol==='Faturado / Recebido' || targetCol==='Recebido parcial'){
    if(bal<=0){
      toast('Já está quitado.');
      openChargeSheet(patientId);
      return;
    }
    // Abre baixa para lançar o movimento (total ou parcial)
    if(targetCol==='Faturado / Recebido'){
      markReceived(patientId);
      // Prefere modo quitar após o modal montar
      setTimeout(()=>{ try{setReceiveMode('total')}catch(_){} }, 0);
    }else{
      markReceived(patientId);
      setTimeout(()=>{ try{setReceiveMode('partial')}catch(_){} }, 0);
    }
    return;
  }

  if(targetCol==='À receber'){
    // Movimento contrário: de quitado/parcial → em aberto exige ajuste na ficha
    if(bal<=0 || rec>0){
      toast('Ajuste o recebimento na ficha para voltar a “À receber”.');
      openChargeSheet(patientId);
      return;
    }
    p.status='À receber';
    save(); renderAll();
    toast('Status → À receber');
    return;
  }

  // Aguardando acerto / Retrabalho / Não vai receber (e extras)
  if(bal<=0){
    toast('Caso quitado: abra a ficha para ajustar antes de mudar o status.');
    openChargeSheet(patientId);
    return;
  }
  p.status=targetCol;
  save();
  renderAll();
  toast(`Status → ${targetCol}`);
}
/** Atualiza stage dos trabalhos de produção quando o progresso clínico muda no Kanban. */
function syncWorkStagesFromPatientProgress(patient){
  if(!patient?.id || !Array.isArray(state.prostheses)) return;
  state.prostheses.filter(w=>w.patientId===patient.id).forEach(w=>{
    const flow=workFlow(w);
    const mapped=flow==='cirurgico'?surgProgressStage(patient.progress):prosthProgressStage(patient.progress);
    if(mapped==null) return;
    const prev=Number(w.stage)||0;
    if(prev===mapped) return;
    w.stage=mapped;
    const statuses=flow==='cirurgico'?SURG_STATUS:LAB_STATUS;
    w.labStatus=statuses[Math.min(mapped, statuses.length-1)];
    w.events=w.events||[];
    w.events.push({date:todayISO(),stage:mapped,note:`Etapa sincronizada pelo Kanban de pacientes (${patient.progress})`});
  });
}
window.patientKanbanCardClick=patientKanbanCardClick;
window.patientKanbanDragStart=patientKanbanDragStart;
window.patientKanbanDragEnd=patientKanbanDragEnd;
window.patientKanbanDragOver=patientKanbanDragOver;
window.patientKanbanDragLeave=patientKanbanDragLeave;
window.patientKanbanDrop=patientKanbanDrop;
function renderPatientsChart(rows){
  const body=document.getElementById('patientsChartBody');
  const title=document.getElementById('patientsChartTitle');
  const countEl=document.getElementById('patientsChartCount');
  if(!body) return;
  if(title) title.textContent=`Distribuição por ${patientAxisLabel().toLowerCase()}`;
  if(countEl) countEl.textContent=String(rows.length);
  const cols=patientAxisColumns();
  const extras=[...new Set(rows.map(p=>patientAxisValue(p)).filter(v=>v && !cols.includes(v)))];
  const labels=cols.concat(extras);
  const data=labels.map(label=>{
    const arr=rows.filter(p=>patientAxisValue(p)===label);
    return {
      label,
      count:arr.length,
      value:arr.reduce((s,p)=>s+Number(p.value||0),0),
      profit:arr.reduce((s,p)=>s+patientProfit(p),0)
    };
  }).filter(d=>d.count>0);
  if(!data.length){
    body.innerHTML='<div class="empty">Nenhum paciente encontrado.</div>';
    return;
  }
  const max=Math.max(1,...data.map(d=>d.count));
  body.innerHTML=`<div class="patients-chart">
    ${data.map(d=>`
      <div class="patients-chart-row">
        <div class="patients-chart-label"><strong>${esc(d.label)}</strong><span>${d.count} caso(s) · ${brl.format(d.value)} · lucro ${brl.format(d.profit)}</span></div>
        <div class="progress patients-chart-bar"><span style="width:${Math.max(6,(d.count/max)*100)}%"></span></div>
      </div>`).join('')}
  </div>`;
}

function fillFilters(){
  const sel=document.getElementById('patientClinicFilter');
  const current=sel.value;
  sel.innerHTML='<option value="">Todas as clínicas</option>'+state.clinics.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('');
  sel.value=current;
}
/** Visão Cadastros: pessoas (com ou sem tratamento), com busca e filtro de clínica da própria aba. */
function renderPeopleList(){
  const q=normTxt(getv('patientSearch'));
  const cl=getv('patientClinicFilter');
  const counts={};
  (state.patients||[]).forEach(p=>{ if(p.personId) counts[p.personId]=(counts[p.personId]||0)+1; });
  const list=(state.people||[])
    .filter(pe=>(!cl||pe.clinicId===cl) && (!q||normTxt(`${pe.name} ${pe.phone||''}`).includes(q)))
    .sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),'pt-BR'));
  const cnt=document.getElementById('patientsPeopleCount');
  if(cnt) cnt.textContent=`${list.length} cadastro(s)${cl?` em ${clinic(cl).name}`:''}. Cadastro = pessoa; os tratamentos ficam na Lista.`;
  const tb=document.getElementById('patientsPeopleTable');
  if(!tb) return;
  tb.innerHTML=list.slice(0,1000).map(pe=>`<tr>
    ${td('Paciente',`<strong>${esc(pe.name)}</strong>`)}${td('Clínica',esc(pe.clinicId?clinic(pe.clinicId).name:'—'))}${td('Telefone',esc(pe.phone||'—'))}${td('Tratamentos',String(counts[pe.id]||0))}${td('Cadastrado em',fmtDate(pe.createdAt))}
    <td class="actions-cell"><div class="row-actions">
      <button class="btn small" onclick="openPatientModal('','','${pe.id}')">＋ Tratamento</button>
      <button class="btn small" onclick="openPersonModal('${pe.id}')">Editar</button>
    </div></td></tr>`).join('')||'<tr><td colspan="6"><div class="empty">Nenhum cadastro encontrado.</div></td></tr>';
}
window.renderPeopleList=renderPeopleList;

/* ---------- Cadastro de pacientes em lote (só nome + clínica) ---------- */
const NAME_PARTICLES=new Set(['da','de','do','das','dos','e']);
function personNameKey(name){
  return normTxt(name).replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).filter(w=>w&&!NAME_PARTICLES.has(w)).join(' ');
}
function editDistance(a,b){
  if(Math.abs(a.length-b.length)>2) return 9;
  const prev=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
    let diag=prev[0]; prev[0]=i;
    for(let j=1;j<=b.length;j++){
      const tmp=prev[j];
      prev[j]=Math.min(prev[j]+1, prev[j-1]+1, diag+(a[i-1]===b[j-1]?0:1));
      diag=tmp;
    }
  }
  return prev[b.length];
}
function namesLookAlike(k1,k2){
  if(!k1||!k2||k1===k2) return k1===k2;
  if(k1.slice(0,3)!==k2.slice(0,3) || Math.min(k1.length,k2.length)<8) return false;
  return editDistance(k1,k2)<=2;
}
const PEOPLE_NAME_COLS=['propriedade','nome','paciente','name','patient','cliente'];
/** Lista única de nomes (mais frequente vence como grafia), marcando já cadastrados e parecidos. */
function buildPeopleBatch(names,clinicId){
  const groups=new Map();
  names.forEach(raw=>{
    const name=String(raw||'').replace(/\s+/g,' ').trim();
    const key=personNameKey(name);
    if(!key) return;
    if(!groups.has(key)) groups.set(key,{key,spellings:{},count:0});
    const g=groups.get(key); g.count++; g.spellings[name]=(g.spellings[name]||0)+1;
  });
  const existing=(state.people||[]).map(pe=>({pe,key:personNameKey(pe.name)}));
  const items=[...groups.values()].map(g=>{
    const name=Object.entries(g.spellings).sort((a,b)=>b[1]-a[1])[0][0];
    const same=existing.filter(x=>x.key===g.key);
    const sameClinic=same.find(x=>x.pe.clinicId===clinicId);
    const item={key:g.key,name,count:g.count,variants:Object.keys(g.spellings).filter(n=>n!==name),include:true,status:'novo',note:''};
    if(sameClinic){ item.include=false; item.status='existe'; item.note='Já cadastrado nesta clínica'; }
    else if(same.length){ item.note=`Mesmo nome em ${clinic(same[0].pe.clinicId).name||'outra clínica'} (pessoa diferente?)`; item.status='outra'; }
    else{
      const near=existing.find(x=>namesLookAlike(x.key,g.key));
      if(near){ item.include=false; item.status='parecido'; item.note=`Parece já cadastrado: ${near.pe.name}`; }
    }
    return item;
  }).sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
  // parecidos dentro do próprio arquivo: a grafia menos frequente fica desmarcada
  items.forEach((a,i)=>{
    if(a.status!=='novo'&&a.status!=='outra') return;
    items.forEach((b,j)=>{
      if(i===j||b.status==='parecido'||!namesLookAlike(a.key,b.key)) return;
      const loser=(a.count<b.count||(a.count===b.count&&i>j))?a:b;
      const winner=loser===a?b:a;
      if(loser.status==='parecido') return;
      loser.include=false; loser.status='parecido'; loser.note=`Parece ser: ${winner.name}`;
    });
  });
  return items;
}
async function readPeopleNamesFromFile(file){
  const lower=String(file.name||'').toLowerCase();
  let headers=[], rows=[];
  if(/\.xlsx?$/.test(lower)){
    const x=await window.ChevalierImport.parseXlsxArrayBuffer(await file.arrayBuffer());
    headers=x.headers; rows=x.rows;
  }else{
    const text=await file.text();
    if(/\.txt$/.test(lower)) return {headers:['Nome'],rows:text.split(/\r?\n/).map(n=>({Nome:n})),col:'Nome'};
    const parsed=parseImportFileContent(text,file.name);
    headers=parsed.headers; rows=parsed.rows;
  }
  const clean=h=>normTxt(String(h||'').replace(/^\ufeff/,'')).trim();
  const col=headers.find(h=>PEOPLE_NAME_COLS.includes(clean(h)))||headers.find(h=>PEOPLE_NAME_COLS.some(c=>clean(h).includes(c)))||headers[0]||'';
  return {headers,rows,col};
}
function openPeopleBatchModal(){
  const defClinic=state.clinics.find(c=>c.id==='allon')?.id||state.clinics[0]?.id||'';
  const ctx={headers:[],rows:[],col:'',items:[],filename:''};
  window.__peopleBatch=ctx;
  openModal('Cadastrar lista de pacientes',`
    <p class="field-hint" style="margin-top:0">Cria só o <strong>cadastro</strong> (nome + clínica), sem tratamentos nem valores. Quem já está cadastrado nesta clínica é ignorado; nomes parecidos vêm desmarcados para você decidir.</p>
    <div class="form-grid">
      <div class="field full"><label>Arquivo (CSV, XLSX ou TXT com um nome por linha)</label>
        <input id="pbFile" type="file" class="input" accept=".csv,.xlsx,.xls,.txt,text/csv,text/plain"></div>
      <div class="field full"><label>ou cole os nomes (um por linha)</label>
        <textarea id="pbPaste" class="textarea" rows="3" placeholder="Maria Silva&#10;João Souza"></textarea></div>
      <div class="field"><label>Clínica</label><select id="pbClinic" class="select">${clinicOptions(defClinic)}</select></div>
      <div class="field"><label>Coluna com o nome</label><select id="pbCol" class="select" disabled><option>—</option></select></div>
    </div>
    <div id="pbReview" style="margin-top:12px"></div>
  `,()=>commitPeopleBatch());
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  document.getElementById('modalSave').textContent='Cadastrar marcados';
  const rebuild=()=>{
    const clinicId=getv('pbClinic');
    const pasted=getv('pbPaste').split(/\r?\n/);
    const fromFile=ctx.col?ctx.rows.map(r=>r[ctx.col]):[];
    ctx.items=buildPeopleBatch([...fromFile,...pasted],clinicId);
    renderPeopleBatchReview();
  };
  document.getElementById('pbFile')?.addEventListener('change',async ev=>{
    const f=ev.target.files?.[0]; if(!f) return;
    try{
      const r=await readPeopleNamesFromFile(f);
      Object.assign(ctx,r,{filename:f.name});
      const sel=document.getElementById('pbCol');
      if(sel){ sel.disabled=false; sel.innerHTML=r.headers.map(h=>`<option value="${esc(h)}" ${h===r.col?'selected':''}>${esc(String(h).replace(/^\ufeff/,''))}</option>`).join(''); }
      rebuild();
    }catch(e){ toast('Não consegui ler o arquivo: '+(e.message||e)); }
  });
  document.getElementById('pbCol')?.addEventListener('change',()=>{ ctx.col=getv('pbCol'); rebuild(); });
  document.getElementById('pbClinic')?.addEventListener('change',rebuild);
  document.getElementById('pbPaste')?.addEventListener('input',rebuild);
}
function renderPeopleBatchReview(){
  const ctx=window.__peopleBatch; const box=document.getElementById('pbReview');
  if(!ctx||!box) return;
  const items=ctx.items;
  if(!items.length){ box.innerHTML=''; return; }
  const n=k=>items.filter(i=>i.status===k).length;
  const badgeFor=i=>i.status==='existe'?'<span class="badge b-gray">Já cadastrado</span>':i.status==='parecido'?'<span class="badge b-amber">Parecido</span>':i.status==='outra'?'<span class="badge b-blue">Outra clínica</span>':'<span class="badge b-green">Novo</span>';
  box.innerHTML=`<div class="detail-grid" style="margin-bottom:10px">
      <div><span>Nomes únicos</span><strong>${items.length}</strong></div>
      <div><span>Novos</span><strong>${n('novo')+n('outra')}</strong></div>
      <div><span>Já cadastrados</span><strong>${n('existe')}</strong></div>
      <div><span>Parecidos (revisar)</span><strong>${n('parecido')}</strong></div>
      <div><span>Marcados</span><strong id="pbSelCount">${items.filter(i=>i.include).length}</strong></div>
    </div>
    <div class="row-actions" style="margin-bottom:8px">
      <button type="button" class="btn small" onclick="peopleBatchFilter('parecido')">Ver só parecidos</button>
      <button type="button" class="btn small" onclick="peopleBatchFilter('')">Ver todos</button>
    </div>
    <div class="table-wrap" style="max-height:380px;overflow:auto"><table>
      <thead><tr><th></th><th>Nome (pode corrigir)</th><th>Vezes no arquivo</th><th>Situação</th></tr></thead>
      <tbody>${items.map((i,idx)=>`<tr class="pb-row" data-status="${i.status}">
        <td><input type="checkbox" class="pb-sel" data-idx="${idx}" ${i.include?'checked':''} ${i.status==='existe'?'disabled':''}></td>
        <td><input class="input pb-name" data-idx="${idx}" value="${esc(i.name)}" style="height:34px">${i.variants.length?`<span class="cell-sub">também escrito: ${esc(i.variants.join(', '))}</span>`:''}</td>
        <td>${i.count}</td>
        <td>${badgeFor(i)}${i.note?`<span class="cell-sub">${esc(i.note)}</span>`:''}</td>
      </tr>`).join('')}</tbody></table></div>`;
  box.querySelectorAll('.pb-sel').forEach(el=>el.addEventListener('change',()=>{
    items[Number(el.dataset.idx)].include=el.checked;
    const c=document.getElementById('pbSelCount'); if(c) c.textContent=String(items.filter(i=>i.include).length);
  }));
  box.querySelectorAll('.pb-name').forEach(el=>el.addEventListener('input',()=>{ items[Number(el.dataset.idx)].name=el.value; }));
}
function peopleBatchFilter(status){
  document.querySelectorAll('#pbReview .pb-row').forEach(tr=>{ tr.hidden=!!status && tr.dataset.status!==status; });
}
function commitPeopleBatch(){
  const ctx=window.__peopleBatch;
  const clinicId=getv('pbClinic');
  if(!clinicId) return toast('Escolha a clínica.');
  const chosen=(ctx?.items||[]).filter(i=>i.include && i.status!=='existe' && String(i.name).trim());
  if(!chosen.length) return toast('Nenhum nome marcado para cadastrar.');
  if(!Array.isArray(state.people)) state.people=[];
  // segurança extra: não duplica nome já cadastrado na mesma clínica (mesmo após editar a grafia)
  const taken=new Set(state.people.filter(pe=>pe.clinicId===clinicId).map(pe=>personNameKey(pe.name)));
  let added=0;
  chosen.forEach(i=>{
    const name=String(i.name).replace(/\s+/g,' ').trim();
    const key=personNameKey(name);
    if(!key||taken.has(key)) return;
    taken.add(key);
    state.people.push(emptyPerson({name,clinicId,vinculo:clinic(clinicId).id==='particular'?'Particular':'Parceira'}));
    added++;
  });
  save();closeModal();
  patientViewMode='cadastros';
  try{localStorage.setItem('chevalier_patient_view','cadastros')}catch(e){}
  const f=document.getElementById('patientClinicFilter'); if(f) f.value=clinicId;
  go('pacientes'); renderAll();
  toast(`${added} paciente(s) cadastrado(s) em ${clinic(clinicId).name}. Só o cadastro: nenhum tratamento foi criado.`);
}
window.openPeopleBatchModal=openPeopleBatchModal;
window.peopleBatchFilter=peopleBatchFilter;

function renderPatients(){
  fillFilters();
  const axisSel=document.getElementById('patientAxisFilter');
  if(axisSel && axisSel.value!==patientAxisMode) axisSel.value=patientAxisMode;
  document.querySelectorAll('#page-pacientes .view-tab').forEach(b=>b.classList.toggle('active',b.dataset.view===patientViewMode));
  refreshPatientStatusFilterOptions();
  const rows=filteredPatients();
  const listView=document.getElementById('patientsListView');
  const kanbanView=document.getElementById('patientsKanbanView');
  const chartView=document.getElementById('patientsChartView');
  const peopleView=document.getElementById('patientsPeopleView');
  if(listView) listView.hidden=patientViewMode!=='lista';
  if(kanbanView) kanbanView.hidden=patientViewMode!=='kanban';
  if(chartView) chartView.hidden=patientViewMode!=='grafico';
  if(peopleView) peopleView.hidden=patientViewMode!=='cadastros';
  if(patientViewMode==='cadastros'){
    renderPeopleList();
    return;
  }

  if(patientViewMode==='kanban'){
    renderPatientsKanban(rows);
    return;
  }
  if(patientViewMode==='grafico'){
    renderPatientsChart(rows);
    return;
  }

  const statusCol=patientAxisMode==='tratamento'?'Tratamento':'Status';
  document.getElementById('patientsTable').innerHTML=rows.map(p=>{
    const axisVal=patientAxisValue(p);
    const secondary=patientAxisMode==='tratamento'?paymentStatusOf(p):(p.progress||'—');
    const pePhone=p.personId?personById(p.personId)?.phone:'';
    return `<tr>
      ${td('Paciente',`<strong>${esc(p.name)}</strong><span class="cell-sub">${esc(p.origin)}${p.progress==='Orçamento'?' · Orçamento':''}${pePhone?' · '+esc(pePhone):''}</span>`)}
      ${td('Clínica',esc(clinic(p.clinicId).name))}${td('Tratamento',`<strong>${esc(patientProcedureLabel(p))}</strong><span class="cell-sub">${patientLines(p).length} item(ns) · ${esc(secondary)}</span>`)}${td('Data',fmtDate(p.date))}
      ${td('Valor',brl.format(p.value))}${td('Custos',brl.format(patientCost(p)))}${td('Lucro',`<strong>${brl.format(patientProfit(p))}</strong>`)}
      ${td(statusCol,badge(axisVal))}<td class="actions-cell"><div class="row-actions">
        <button class="btn small" onclick="openPatientSheetForCase('${p.id}')">Ficha</button>
        <button class="btn small" onclick="editPatient('${p.id}')">Editar</button>
        <button class="btn small danger" onclick="deletePatient('${p.id}')">Excluir</button>
      </div></td>
    </tr>`;
  }).join('')||'<tr><td colspan="9"><div class="empty">Nenhum paciente encontrado.</div></td></tr>';
}
function renderClinics(){
  document.getElementById('clinicsGrid').innerHTML=state.clinics.map(c=>{
    const arr=state.patients.filter(p=>p.clinicId===c.id), revenue=arr.reduce((s,p)=>s+Number(p.value||0),0), costs=arr.reduce((s,p)=>s+patientCost(p),0);
    const billing=billingForClinic(c.id);
    const chips=(window.ChevalierBilling?ChevalierBilling.chipLabels(billing):[]).map(t=>`<span class="bill-chip">${esc(t)}</span>`).join('');
    const summary=window.ChevalierBilling?ChevalierBilling.humanSummary(billing,c.name):null;
    return `<div class="card clinic-card">
      <div class="clinic-top"><div class="clinic-logo">${esc(c.color)}</div><div><div class="clinic-name">${esc(c.name)}</div><div class="clinic-sub">${esc(c.type)}</div></div><div style="margin-left:auto">${badge(pct(revenue-costs,revenue)+'% margem')}</div></div>
      <div class="clinic-stats"><div class="clinic-stat"><small>Casos</small><strong>${arr.length}</strong></div><div class="clinic-stat"><small>Receita</small><strong>${brl.format(revenue)}</strong></div><div class="clinic-stat"><small>Resultado</small><strong>${brl.format(revenue-costs)}</strong></div></div>
      <div class="bill-chips">${chips||'<span class="bill-chip">Sem modelo</span>'}</div>
      <div class="bill-formula">${(summary?.bullets||[c.rule||'Regra não definida']).map(x=>`<div>${esc(x)}</div>`).join('')}</div>
      ${summary?.example?`<p class="bill-example">${esc(summary.example)}</p>`:''}
      <div class="row-actions">
        <button class="btn small primary" onclick="openClinicBillingModal('${c.id}')">Modelo de cobrança</button>
        <button class="btn small" onclick="openClinicModal('${c.id}')">Dados</button>
        <button class="btn small danger" onclick="deleteClinic('${c.id}')">Excluir</button>
      </div>
    </div>`;
  }).join('');
}
function procedureCost(p){return (p.items||[]).reduce((s,i)=>s+lineCost(i.materialId,i.qty),0)+Number(p.extra||0)}
function renderProcedures(){
  const specSel=document.getElementById('procSpecialtyFilter');
  if(specSel && specSel.options.length<=1){
    specSel.innerHTML='<option value="">Todas as especialidades</option>'+DENTAL_PROCEDURE_SPECIALTIES.map(s=>`<option value="${esc(s.id)}">${esc(s.name)}</option>`).join('');
  }
  const q=(document.getElementById('procSearch')?.value||'').toLowerCase();
  const sf=document.getElementById('procSpecialtyFilter')?.value||'';
  const kf=document.getElementById('procKindFilter')?.value||'';
  const rows=state.procedures.filter(p=>{
    if(q && !`${p.name} ${specialtyName(p.specialty)}`.toLowerCase().includes(q)) return false;
    if(sf && p.specialty!==sf) return false;
    if(kf && (p.kind||'clinico')!==kf) return false;
    return true;
  }).slice().sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
  document.getElementById('proceduresTable').innerHTML=rows.map(p=>{
    const cost=procedureCost(p), m=pct(p.price-cost,p.price);
    const kind=p.kind==='cirurgico'?'Cirúrgico':'Clínico';
    return `<tr>${td('Procedimento',`<strong>${esc(p.name)}</strong><span class="cell-sub">${esc(specialtyName(p.specialty))} · ${kind}</span>`)}${td('Preço',brl.format(p.price))}${td('Custo',brl.format(cost))}${td('Margem',badge(m+'%'))}<td class="actions-cell"><div class="row-actions"><button class="btn small" onclick="showCostSheet('${p.id}')">Ficha</button><button class="btn small" onclick="openProcedureModal('${p.id}')">Editar</button><button class="btn small danger" onclick="deleteProcedure('${p.id}')">Excluir</button></div></td></tr>`;
  }).join('')||'<tr><td colspan="5"><div class="empty">Nenhum procedimento neste filtro.</div></td></tr>';
}
function showCostSheet(id){
  window.__costSheetId=id;
  const p=procedure(id);
  document.getElementById('costSheetTitle').textContent=p.name;
  const cost=procedureCost(p);
  const clinicRows=(p.clinicPrices||[]).map(row=>{
    const r=normalizeClinicPrice(row,p.price||0);
    const mode=r.receiveMode==='percent'?`Porcentagem · ${r.receivePercent}%`:'Valor fechado';
    return `<div class="cost-row"><div>${esc(clinic(r.clinicId).name)}</div><div>${brl.format(r.practicedValue)}</div><div>${esc(mode)}</div><div><strong>${brl.format(honorariumFromPrice(r))}</strong></div></div>`;
  }).join('')||'<div class="empty">Nenhuma clínica configurada. Edite o procedimento para definir valores.</div>';
  const fracNotes=(p.items||[]).map(i=>{
    const m=ensureMaterialFraction(material(i.materialId));
    const meta=parsePackMeta(m.pack,m.name);
    const y=yieldLabel(m,i.qty);
    const total=lineCost(i.materialId,i.qty);
    const unitLbl=m.packUnit||meta.unit||'un';
    return `<div class="cost-row"><div>${esc(m.name)}<span class="cell-sub">Embalagem ${esc(m.pack||meta.label)} · ${brl.format(m.price||0)} → ${brl.format(m.unitCost)}/${esc(unitLbl)}${y?` · rende ~${y}×`:''}${i.note?` · ${esc(i.note)}`:''}</span></div><div>${i.qty} ${esc(unitLbl)}</div><div>${brl.format(m.unitCost)}</div><div><strong>${brl.format(total)}</strong></div></div>`;
  }).join('');
  document.getElementById('costSheet').innerHTML=`
    <div class="row-actions" style="margin-bottom:12px;flex-wrap:wrap">
      <button class="btn small" data-ai-busy onclick="atualizarCustosDaTabela('${id}')">↻ Atualizar tabela</button>
      <button class="btn small primary" data-ai-busy="primary" onclick="recalcularFichaComIa('${id}',{showAnalysis:true})">✦ Recalcular com IA</button>
      <button class="btn small" onclick="openProcedureModal('${id}')">Editar</button>
    </div>
    <p class="field-hint">Custo = (preço da embalagem ÷ conteúdo) × uso no procedimento. Ex.: cimento 8,5 g → uso 0,3 g por coroa.</p>
    <div class="cost-sheet">
      <div class="cost-row header"><div>Item / fracionamento</div><div>Uso</div><div>Unitário</div><div>Total</div></div>
      ${p.items?.length?fracNotes:'<div class="empty">Sem materiais. Use “Recalcular com IA” ou edite o procedimento.</div>'}
      <div class="cost-row"><div>Laboratório / custos adicionais</div><div>1</div><div>${brl.format(p.extra)}</div><div><strong>${brl.format(p.extra)}</strong></div></div>
    </div>
    <div class="summary-bar"><div><small>Preço base</small><strong>${brl.format(p.price)}</strong></div><div><small>Custo previsto</small><strong>${brl.format(cost)}</strong></div><div><small>Lucro projetado</small><strong>${brl.format(p.price-cost)}</strong></div><div><small>Margem</small><strong>${pct(p.price-cost,p.price)}%</strong></div></div>
    <h4 class="sheet-subtitle">Valores por clínica</h4>
    <div class="cost-sheet">
      <div class="cost-row header"><div>Clínica</div><div>Praticado</div><div>Recebimento</div><div>Você recebe</div></div>
      ${clinicRows}
    </div>`;
}
function serviceRefDate(p){
  return String(p?.date||p?.due||'').slice(0,10);
}
function inServicePeriod(p, days){
  const d=Number(days);
  if(!d) return true;
  const ref=serviceRefDate(p);
  if(!ref) return false;
  const cutoff=new Date();
  cutoff.setHours(0,0,0,0);
  cutoff.setDate(cutoff.getDate()-d);
  return ref>=cutoff.toISOString().slice(0,10);
}
function daysUntilDue(p){
  const due=String(p?.due||'').slice(0,10);
  if(!due) return null;
  const a=new Date(due+'T12:00:00');
  const b=new Date(todayISO()+'T12:00:00');
  return Math.round((a-b)/86400000);
}
function isServicePaid(p){
  return balance(p)<=0;
}
function matchServiceStatus(p, filter){
  if(!filter) return true;
  const bal=balance(p);
  const st=paymentStatusOf(p);
  if(filter==='paid') return bal<=0;
  if(filter==='open') return bal>0;
  if(filter==='partial') return st==='Recebido parcial';
  if(filter==='overdue') return isOverdue(p);
  if(filter==='due_soon'){
    const n=daysUntilDue(p);
    return bal>0 && !isOverdue(p) && n!=null && n>=0 && n<=14;
  }
  return true;
}

/* ===== Orçamento de pacientes ===== */
function defaultPracticedFor(procId, clinicId){
  return moneyRound(clinicPriceFor(procId, clinicId).practicedValue||0);
}
function orcamentoLineRow(line={}, clinicId=''){
  const id=line.procedureId||'';
  const p=procedure(id);
  const kind=p.kind==='cirurgico'?'Cirúrgico':'Clínico';
  const qty=Math.max(1, Number(line.qty||1)||1);
  const cid=clinicId||document.getElementById('oClinic')?.value||'';
  const practiced=line.practicedValue!=null && line.practicedValue!==''
    ? moneyRound(Number(line.practicedValue)||0)
    : defaultPracticedFor(id, cid);
  return `<div class="orc-line" data-proc="${esc(id)}">
    <div class="orc-line-top">
      <div class="orc-line-title">
        <strong>${esc(p.name)}</strong>
        <span class="cell-sub">${esc(specialtyName(p.specialty))} · ${kind}</span>
      </div>
      <button type="button" class="btn small icon-x" onclick="this.closest('.orc-line').remove();recalcOrcamento()" title="Remover">×</button>
    </div>
    <div class="orc-line-fields">
      <label class="orc-field"><span>Qtd</span>
        <input class="input tl-qty" type="number" min="1" step="1" value="${qty}" oninput="recalcOrcamento()">
      </label>
      <label class="orc-field"><span>Praticado (R$)</span>
        <input class="input tl-practiced" type="number" min="0" step="0.01" value="${practiced.toFixed(2)}" oninput="recalcOrcamento()">
      </label>
      <label class="orc-field orc-field-tooth"><span>Dente / região</span>
        <input class="input tl-tooth" placeholder="Opcional" value="${esc(line.tooth||'')}" oninput="recalcOrcamento()">
      </label>
    </div>
  </div>`;
}
function collectOrcamentoLines(){
  return [...document.querySelectorAll('#oTreatLines .orc-line')].map(row=>{
    const practicedRaw=row.querySelector('.tl-practiced')?.value;
    const practicedValue=practicedRaw===''||practicedRaw==null?undefined:Number(practicedRaw);
    return {
      procedureId:row.dataset.proc,
      qty:Math.max(1, Number(row.querySelector('.tl-qty')?.value||1)||1),
      tooth:row.querySelector('.tl-tooth')?.value||'',
      practicedValue:Number.isFinite(practicedValue)?practicedValue:undefined
    };
  }).filter(x=>x.procedureId);
}
function addOrcamentoLine(){
  const sel=document.getElementById('oAddProc');
  const id=sel?.value||'';
  if(!id) return toast('Escolha um procedimento para adicionar.');
  const qty=Math.max(1, Number(document.getElementById('oAddQty')?.value||1)||1);
  const box=document.getElementById('oTreatLines');
  if(!box) return;
  const clinicId=document.getElementById('oClinic')?.value||'';
  box.insertAdjacentHTML('beforeend', orcamentoLineRow({
    procedureId:id,
    qty,
    practicedValue:defaultPracticedFor(id, clinicId)
  }, clinicId));
  if(document.getElementById('oAddQty')) document.getElementById('oAddQty').value='1';
  recalcOrcamento();
}
function onOrcamentoOriginChange(){
  const origin=document.getElementById('oOrigin')?.value||'Prestação';
  const clinicEl=document.getElementById('oClinic');
  if(clinicEl && origin==='Particular'){
    const part=state.clinics.find(c=>c.id==='particular'||c.type==='Próprio');
    if(part) clinicEl.value=part.id;
  }
  onOrcamentoClinicChange();
}
function onOrcamentoClinicChange(){
  const clinicId=document.getElementById('oClinic')?.value||'';
  document.querySelectorAll('#oTreatLines .orc-line').forEach(row=>{
    const id=row.dataset.proc;
    const input=row.querySelector('.tl-practiced');
    if(!input||!id) return;
    input.value=defaultPracticedFor(id, clinicId).toFixed(2);
  });
  recalcOrcamento();
}
function setText(id, text){
  const el=document.getElementById(id);
  if(el) el.textContent=text;
}
function recalcOrcamento(){
  const clinicId=document.getElementById('oClinic')?.value||'';
  const lines=collectOrcamentoLines();
  const settled=settleLines(lines, clinicId);
  const bom=combinedProcedureMaterials(lines);
  setText('oPracticed', brl.format(settled.practiced||0));
  setText('oReceivable', brl.format(settled.receivable||0));
  setText('oMatCost', brl.format(settled.costs?.materials||0));
  setText('oCompCost', brl.format(settled.costs?.components||0));
  setText('oLabCost', brl.format(settled.costs?.lab||0));
  setText('oCostTotal', brl.format(settled.costs?.total||0));
  setText('oProfit', brl.format(settled.profit||0));
  setText('oCardFee', brl.format(settled.cardFee||0));
  const profitEl=document.getElementById('oProfit');
  if(profitEl) profitEl.classList.toggle('is-neg', Number(settled.profit||0)<0);
  const chipsEl=document.getElementById('oBillingChips');
  if(chipsEl){
    if(!clinicId){
      chipsEl.textContent='Selecione a clínica para aplicar o modelo de cobrança.';
    }else{
      const chips=window.ChevalierBilling?ChevalierBilling.chipLabels(billingForClinic(clinicId)):[];
      const cname=clinic(clinicId).name||clinicId;
      chipsEl.textContent=chips.length
        ? `${cname}: ${chips.join(' · ')}`
        : `${cname} — modelo padrão por procedimento.`;
    }
  }
  const brEl=document.getElementById('oBreakdown');
  if(brEl){
    if(!lines.length){
      brEl.innerHTML=`<p class="orc-empty">Adicione procedimentos para ver o detalhamento.</p>`;
    }else{
      brEl.innerHTML=`<table><thead><tr><th>Procedimento</th><th>Qtd</th><th>Praticado</th><th>Seu honorário</th></tr></thead><tbody>${
        (settled.breakdown||[]).map((b,i)=>{
          const l=lines[i]||{};
          const q=Number(l.qty||1)||1;
          return `<tr><td><strong>${esc(procedure(b.procedureId).name)}</strong>${l.tooth?`<span class="cell-sub">${esc(l.tooth)}</span>`:''}</td><td>${q}</td><td>${brl.format(b.practiced||0)}</td><td>${brl.format(b.baseShare||0)}</td></tr>`;
        }).join('')
      }</tbody></table>`;
    }
  }
  const bomEl=document.getElementById('oBom');
  if(bomEl){
    if(!bom.items.length && !bom.lab){
      bomEl.innerHTML='';
    }else{
      const rows=bom.items.slice(0,8).map(it=>{
        const m=material(it.materialId);
        const tot=Number(m.unitCost||0)*Number(it.qty||0);
        return `<tr><td>${esc(m.name)}</td><td>${it.qty}</td><td>${brl.format(tot)}</td></tr>`;
      }).join('');
      const more=bom.items.length>8?`<tr><td colspan="3"><span class="cell-sub">+ ${bom.items.length-8} itens</span></td></tr>`:'';
      const labRow=bom.lab?`<tr><td>Laboratório / extra protético</td><td>—</td><td>${brl.format(bom.lab)}</td></tr>`:'';
      bomEl.innerHTML=`<details class="orc-bom-details"><summary>Materiais / lab (BOM)</summary><table><thead><tr><th>Item</th><th>Qtd</th><th>Custo</th></tr></thead><tbody>${rows}${more}${labRow}</tbody></table></details>`;
    }
  }
  return settled;
}
function clearOrcamento(){
  const edit=document.getElementById('oEditId');
  if(edit) edit.value='';
  const name=document.getElementById('oName');
  if(name) name.value='';
  const notes=document.getElementById('oNotes');
  if(notes) notes.value='';
  const lines=document.getElementById('oTreatLines');
  if(lines) lines.innerHTML='';
  const qty=document.getElementById('oAddQty');
  if(qty) qty.value='1';
  recalcOrcamento();
}
function loadOrcamento(id){
  const p=state.patients.find(x=>x.id===id);
  if(!p) return toast('Orçamento não encontrado.');
  go('orcamento');
  const edit=document.getElementById('oEditId');
  if(edit) edit.value=p.id;
  const name=document.getElementById('oName');
  if(name) name.value=p.name||'';
  const clinicEl=document.getElementById('oClinic');
  if(clinicEl && p.clinicId) clinicEl.value=p.clinicId;
  const origin=document.getElementById('oOrigin');
  if(origin) origin.value=p.origin==='Particular'?'Particular':'Prestação';
  const notes=document.getElementById('oNotes');
  if(notes) notes.value=p.notes||p.observation||'';
  const box=document.getElementById('oTreatLines');
  if(box) box.innerHTML=patientLines(p).map(l=>orcamentoLineRow(l, p.clinicId)).join('');
  recalcOrcamento();
  toast('Orçamento carregado para edição.');
}
function saveOrcamentoAsPatient(){
  ensurePeople();
  const name=(document.getElementById('oName')?.value||'').trim();
  if(!name) return toast('Informe o nome do paciente.');
  const clinicId=document.getElementById('oClinic')?.value||'';
  if(!clinicId) return toast('Selecione a clínica.');
  const lines=collectOrcamentoLines();
  if(!lines.length) return toast('Adicione ao menos um procedimento.');
  const settled=recalcOrcamento();
  const bom=combinedProcedureMaterials(lines);
  const origin=document.getElementById('oOrigin')?.value||'Prestação';
  const notes=(document.getElementById('oNotes')?.value||'').trim();
  const editId=document.getElementById('oEditId')?.value||'';
  const prev=editId?state.patients.find(x=>x.id===editId):null;
  let personId=prev?.personId||'';
  if(!personId || !personById(personId)){
    const pe=emptyPerson({name, clinicId, vinculo:personVinculoFromOrigin(origin), notes});
    state.people.unshift(pe);
    personId=pe.id;
  }
  const obj={
    id:editId||uid(),
    personId,
    name,
    origin,
    clinicId,
    procedureId:lines[0].procedureId,
    lines,
    date:prev?.date||todayISO(),
    value:moneyRound(settled.receivable||0),
    received:prev?.received||0,
    due:prev?.due||addDays(15),
    status:prev?.status && prev.status!=='Orçamento'?prev.status:'À receber',
    cost:moneyRound(settled.costs?.materials||0),
    lab:moneyRound(settled.costs?.lab||0),
    components:moneyRound(settled.costs?.components||0),
    clinical:prev?.clinical||0,
    progress:'Orçamento',
    notes,
    observation:notes,
    practicedValue:moneyRound(settled.practiced||0),
    billingSnap:window.ChevalierBilling?.snapshotSettlement
      ? ChevalierBilling.snapshotSettlement(settled)
      : {rule:billingForClinic(clinicId),receivable:settled.receivable,netShare:settled.netShare},
    consumedItems:bom.items
  };
  if(editId) state.patients=state.patients.map(x=>x.id===editId?{...x,...obj}:x);
  else state.patients.unshift(obj);
  save();
  clearOrcamento();
  renderAll();
  toast(editId?'Orçamento atualizado.':'Orçamento salvo.');
}
function promoteOrcamento(id){
  const p=state.patients.find(x=>x.id===id);
  if(!p) return;
  p.progress='Em tratamento';
  if(!p.status || p.status==='Orçamento') p.status='À receber';
  syncPatientPaymentStatus(p);
  save();
  renderAll();
  toast('Orçamento convertido em tratamento.');
  if(p.origin==='Particular') go('particular');
  else go('prestacao');
}
function deleteOrcamento(id){
  if(!confirm('Excluir este orçamento?')) return;
  state.patients=state.patients.filter(x=>x.id!==id);
  if(document.getElementById('oEditId')?.value===id) clearOrcamento();
  save();
  renderAll();
  toast('Orçamento excluído.');
}
/** Dados do orçamento atual (formulário) ou de um registro salvo. */
function orcamentoPrintPayload(id=''){
  if(id){
    const p=state.patients.find(x=>x.id===id);
    if(!p) return null;
    const lines=patientLines(p);
    const settled=settleLines(lines, p.clinicId);
    return {
      name:p.name||'',
      clinicId:p.clinicId||'',
      origin:p.origin||'Prestação',
      notes:(p.notes||p.observation||'').trim(),
      date:p.date||todayISO(),
      lines,
      settled
    };
  }
  const name=(document.getElementById('oName')?.value||'').trim();
  const clinicId=document.getElementById('oClinic')?.value||'';
  const lines=collectOrcamentoLines();
  if(!name){ toast('Informe o nome do paciente.'); return null; }
  if(!clinicId){ toast('Selecione a clínica.'); return null; }
  if(!lines.length){ toast('Adicione ao menos um procedimento.'); return null; }
  return {
    name,
    clinicId,
    origin:document.getElementById('oOrigin')?.value||'Prestação',
    notes:(document.getElementById('oNotes')?.value||'').trim(),
    date:todayISO(),
    lines,
    settled:settleLines(lines, clinicId)
  };
}
function buildOrcamentoPrintHtml(payload){
  const c=clinic(payload.clinicId);
  const settled=payload.settled||{};
  const lines=payload.lines||[];
  const breakdown=settled.breakdown||[];
  const total=moneyRound(settled.practiced||0);
  const issued=fmtDate(payload.date||todayISO());
  const validUntil=fmtDate(addDays(30));
  const rows=lines.map((l,i)=>{
    const b=breakdown[i]||{};
    const q=Number(l.qty||1)||1;
    const unit=Number(b.unitPracticed!=null?b.unitPracticed:(q>0?(b.practiced||0)/q:0));
    const tooth=l.tooth?`<div class="op-sub">Dente / região: ${esc(l.tooth)}</div>`:'';
    return `<tr>
      <td><strong>${esc(procedure(l.procedureId).name)}</strong>${tooth}</td>
      <td class="num">${q}</td>
      <td class="num">${brl.format(unit)}</td>
      <td class="num">${brl.format(b.practiced||0)}</td>
    </tr>`;
  }).join('');
  const notesBlock=payload.notes
    ? `<section class="op-notes"><h2>Observações</h2><p>${esc(payload.notes).replace(/\n/g,'<br>')}</p></section>`
    : '';
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>Orçamento — ${esc(payload.name)}</title>
<style>
  @page{size:A4;margin:16mm 14mm}
  *{box-sizing:border-box}
  body{
    margin:0;font-family:Georgia,"Times New Roman",serif;color:#1a1a18;
    background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact
  }
  .sheet{max-width:720px;margin:0 auto}
  .head{
    display:flex;justify-content:space-between;gap:24px;align-items:flex-start;
    border-bottom:2px solid #171816;padding-bottom:16px;margin-bottom:22px
  }
  .brand strong{display:block;font-size:22px;letter-spacing:.02em}
  .brand small{display:block;margin-top:4px;font-size:12px;color:#5c5c56;font-family:system-ui,sans-serif}
  .meta{text-align:right;font-family:system-ui,sans-serif;font-size:12px;color:#444;line-height:1.55}
  .meta .doc-title{font-size:15px;font-weight:700;color:#171816;margin-bottom:6px;letter-spacing:.04em;text-transform:uppercase}
  h2{font-size:12px;letter-spacing:.08em;text-transform:uppercase;margin:0 0 8px;color:#5c5c56;font-family:system-ui,sans-serif}
  .info{display:grid;grid-template-columns:1fr 1fr;gap:12px 24px;margin-bottom:22px;font-family:system-ui,sans-serif;font-size:13px}
  .info div{padding:10px 12px;background:#f7f5ef;border:1px solid #e5e1d6;border-radius:8px}
  .info span{display:block;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:#7a7a72;margin-bottom:3px}
  .info strong{font-size:14px;font-weight:650}
  table{width:100%;border-collapse:collapse;font-family:system-ui,sans-serif;font-size:13px;margin-bottom:8px}
  th{text-align:left;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:#7a7a72;padding:8px 6px;border-bottom:1px solid #cfcabe}
  td{padding:10px 6px;border-bottom:1px solid #ebe7dc;vertical-align:top}
  td.num,th.num{text-align:right;white-space:nowrap}
  .op-sub{font-size:11px;color:#6b6b64;margin-top:3px}
  .total{
    display:flex;justify-content:flex-end;margin:16px 0 24px;font-family:system-ui,sans-serif
  }
  .total-box{
    min-width:240px;padding:14px 16px;background:#171816;color:#f3efe6;border-radius:10px
  }
  .total-box span{display:block;font-size:10px;letter-spacing:.08em;text-transform:uppercase;opacity:.7;margin-bottom:4px}
  .total-box strong{font-size:22px;font-weight:700}
  .op-notes{margin:0 0 24px;font-family:system-ui,sans-serif;font-size:13px;line-height:1.5}
  .op-notes p{margin:0;white-space:pre-wrap}
  .validity{font-family:system-ui,sans-serif;font-size:12px;color:#5c5c56;margin-bottom:28px}
  .signs{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:36px;font-family:system-ui,sans-serif;font-size:12px;color:#5c5c56}
  .signs div{border-top:1px solid #171816;padding-top:8px;text-align:center}
  .foot{margin-top:36px;padding-top:12px;border-top:1px solid #e5e1d6;font-family:system-ui,sans-serif;font-size:11px;color:#7a7a72;line-height:1.5}
  .no-print{margin:16px auto;max-width:720px;text-align:right;font-family:system-ui,sans-serif}
  .no-print button{appearance:none;border:1px solid #171816;background:#171816;color:#fff;padding:10px 16px;border-radius:10px;font-size:13px;cursor:pointer}
  @media print{
    .no-print{display:none!important}
    body{background:#fff}
  }
</style>
</head>
<body>
  <div class="no-print"><button type="button" onclick="window.print()">Imprimir / salvar PDF</button></div>
  <div class="sheet">
    <header class="head">
      <div class="brand">
        <strong>Dr Gabriel Rosa</strong>
        <small>Reabilitação oral &amp; estética</small>
        <small>CRO-RJ 52957</small>
      </div>
      <div class="meta">
        <div class="doc-title">Orçamento</div>
        <div>Emitido em ${issued}</div>
        <div>Validade até ${validUntil}</div>
      </div>
    </header>
    <div class="info">
      <div><span>Paciente</span><strong>${esc(payload.name)}</strong></div>
      <div><span>Local / clínica</span><strong>${esc(c.name||'—')}</strong></div>
    </div>
    <h2>Procedimentos propostos</h2>
    <table>
      <thead><tr><th>Procedimento</th><th class="num">Qtd</th><th class="num">Unitário</th><th class="num">Total</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="total"><div class="total-box"><span>Valor total do orçamento</span><strong>${brl.format(total)}</strong></div></div>
    ${notesBlock}
    <p class="validity">Valores sujeitos a alteração após ${validUntil}. Este documento é uma estimativa do tratamento proposto e não substitui o plano clínico definitivo.</p>
    <div class="signs">
      <div>Paciente / responsável</div>
      <div>Dr Gabriel Rosa — CRO-RJ 52957</div>
    </div>
    <footer class="foot">
      WhatsApp (21) 96732-9133 · Instagram @dr_gabrielrosa<br>
      Documento gerado pelo sistema Dr Gabriel Rosa — Gestão.
    </footer>
  </div>
  <script>/* print triggered by host */</script>
</body>
</html>`;
}
function printOrcamento(id=''){
  const payload=orcamentoPrintPayload(id||'');
  if(!payload) return;
  const html=buildOrcamentoPrintHtml(payload);
  // iframe evita bloqueio de pop-up (causa frequente de “não imprime”)
  let frame=document.getElementById('orcamentoPrintFrame');
  if(!frame){
    frame=document.createElement('iframe');
    frame.id='orcamentoPrintFrame';
    frame.title='Impressão de orçamento';
    frame.setAttribute('aria-hidden','true');
    frame.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0;pointer-events:none';
    document.body.appendChild(frame);
  }
  const win=frame.contentWindow;
  const doc=win?.document;
  if(!doc){
    toast('Não foi possível preparar a impressão.');
    return;
  }
  doc.open();
  doc.write(html);
  doc.close();
  let printed=false;
  const run=()=>{
    if(printed) return;
    printed=true;
    try{
      win.focus();
      win.print();
    }catch(err){
      const blob=new Blob([html],{type:'text/html;charset=utf-8'});
      const url=URL.createObjectURL(blob);
      const tab=window.open(url,'_blank');
      if(!tab) toast('Não foi possível imprimir. Permita pop-ups neste site.');
      else setTimeout(()=>URL.revokeObjectURL(url), 120000);
    }
  };
  setTimeout(run, 350);
}

function renderOrcamento(){
  const clinicEl=document.getElementById('oClinic');
  const addProc=document.getElementById('oAddProc');
  const keepClinic=clinicEl?.value||'';
  if(clinicEl){
    clinicEl.innerHTML=clinicOptions(keepClinic || state.clinics[0]?.id || '');
  }
  if(addProc){
    addProc.innerHTML=procOptionsGrouped(addProc.value||'');
  }
  const q=(document.getElementById('oSearch')?.value||'').toLowerCase().trim();
  const rows=state.patients.filter(p=>{
    if(p.progress!=='Orçamento') return false;
    if(!q) return true;
    return `${p.name} ${clinic(p.clinicId).name} ${patientProcedureLabel(p)}`.toLowerCase().includes(q);
  });
  const tbody=document.getElementById('orcamentoTable');
  if(tbody){
    tbody.innerHTML=rows.map(p=>{
      const settled=settleLines(patientLines(p), p.clinicId);
      const value=Number(p.value!=null?p.value:settled.receivable||0);
      const cost=patientCost(p);
      const practiced=Number(p.practicedValue!=null?p.practicedValue:settled.practiced||0);
      return `<tr>
        ${td('Paciente',`<strong>${esc(p.name)}</strong><div class="cell-sub">${esc(p.origin)}</div>`)}
        ${td('Clínica',esc(clinic(p.clinicId).name))}
        ${td('Tratamento',`<strong>${esc(patientProcedureLabel(p))}</strong><div class="cell-sub">${patientLines(p).length} item(ns)</div>`)}
        ${td('Praticado',brl.format(practiced))}
        ${td('Você recebe',`<strong>${brl.format(value)}</strong>`)}
        ${td('Custos',brl.format(cost))}
        ${td('Margem',brl.format(value-cost))}
        ${td('Data',fmtDate(p.date))}
        <td class="actions-cell"><div class="row-actions">
          <button class="btn small" onclick="loadOrcamento('${p.id}')">Abrir</button>
          <button class="btn small" onclick="printOrcamento('${p.id}')">Imprimir</button>
          <button class="btn small primary" onclick="promoteOrcamento('${p.id}')">Converter</button>
          <button class="btn small danger" onclick="deleteOrcamento('${p.id}')">Excluir</button>
        </div></td>
      </tr>`;
    }).join('')||'<tr><td colspan="9"><div class="empty">Nenhum orçamento salvo. Monte acima e clique em Salvar orçamento.</div></td></tr>';
  }
  // Só recalcula o painel se a página existir (evita zerar ao renderAll fora dela)
  if(document.getElementById('oTreatLines')) recalcOrcamento();
}

function serviceBaseRows(){
  return state.patients.filter(p=>p.origin==='Prestação' && p.progress!=='Orçamento' && (!serviceClinicFilter || p.clinicId===serviceClinicFilter));
}
function renderService(){
  const tabs=document.getElementById('serviceClinicTabs');
  if(tabs){
    const partnerClinics=state.clinics.filter(c=>c.id!=='particular' && c.type!=='Próprio');
    const list=[{id:'',name:'Todas'},...partnerClinics.map(c=>({id:c.id,name:c.name}))];
    tabs.innerHTML=list.map(c=>`<button type="button" class="subtab ${serviceClinicFilter===c.id?'active':''}" data-clinic="${esc(c.id)}" onclick="setServiceClinicFilter('${c.id}')">${esc(c.name)}</button>`).join('');
  }
  const periodTabs=document.getElementById('servicePeriodTabs');
  if(periodTabs){
    periodTabs.innerHTML=SERVICE_PERIODS.map(d=>`<button type="button" class="subtab ${servicePeriodDays===d?'active':''}" onclick="setServicePeriodDays(${d})">${d}d</button>`).join('');
  }
  const statusTabs=document.getElementById('serviceStatusTabs');
  if(statusTabs){
    statusTabs.innerHTML=SERVICE_STATUS_FILTERS.map(f=>`<button type="button" class="subtab ${serviceStatusFilter===f.id?'active':''}" onclick="setServiceStatusFilter('${f.id}')">${esc(f.label)}</button>`).join('');
  }
  const base=serviceBaseRows();
  let healed=false;
  base.forEach(p=>{
    const before=String(p.status||'');
    syncPatientPaymentStatus(p);
    if(String(p.status||'')!==before) healed=true;
  });
  if(healed) save();
  const periodRows=base.filter(p=>inServicePeriod(p, servicePeriodDays));
  const tableRows=base.filter(p=>matchServiceStatus(p, serviceStatusFilter));
  const total=periodRows.reduce((s,p)=>s+Number(p.value||0),0);
  const rec=periodRows.reduce((s,p)=>s+Number(p.received||0),0);
  const open=periodRows.reduce((s,p)=>s+balance(p),0);
  const od=periodRows.filter(isOverdue).reduce((s,p)=>s+balance(p),0);
  const hint=document.getElementById('svcPeriodHint');
  if(hint) hint.textContent=`${servicePeriodDays}d`;
  document.getElementById('svcTotal').textContent=brl.format(total);
  document.getElementById('svcReceived').textContent=brl.format(rec);
  document.getElementById('svcOpen').textContent=brl.format(open);
  document.getElementById('svcOverdue').textContent=brl.format(od);
  const emptyMsg=serviceStatusFilter?'Nenhum lançamento com este status.':'Nenhum lançamento nesta clínica.';
  document.getElementById('serviceTable').innerHTML=tableRows.map(p=>`<tr>${td('Paciente',`<strong>${esc(p.name)}</strong><span class="cell-sub">${p.progress==='Orçamento'?'Orçamento':esc(p.progress||'')}</span>`)}${td('Clínica',esc(clinic(p.clinicId).name))}${td('Tratamento',`<strong>${esc(patientProcedureLabel(p))}</strong><span class="cell-sub">${patientLines(p).length} procedimento(s)</span>`)}${td('Honorário',brl.format(p.value))}${td('Recebido',brl.format(p.received))}${td('Vencimento',fmtDate(p.due))}${td('Status',badge(paymentStatusOf(p)))}<td class="actions-cell"><div class="row-actions"><button class="btn small" onclick="openChargeSheet('${p.id}')">Abrir</button><button class="btn small" onclick="markReceived('${p.id}')">Receber</button><button class="btn small" onclick="editPatient('${p.id}')">Editar</button><button class="btn small danger" onclick="deletePatient('${p.id}')">Excluir</button></div></td></tr>`).join('')||`<tr><td colspan="8"><div class="empty">${emptyMsg}</div></td></tr>`;
  renderPaymentExtrato('servicePaymentExtrato', {origin:'Prestação', clinicId:serviceClinicFilter});
}
function setServiceClinicFilter(id){
  serviceClinicFilter=id||'';
  renderService();
}
function setServicePeriodDays(days){
  const n=Number(days);
  servicePeriodDays=SERVICE_PERIODS.includes(n)?n:30;
  renderService();
}
function setServiceStatusFilter(id){
  serviceStatusFilter=String(id||'');
  renderService();
}
window.setServicePeriodDays=setServicePeriodDays;
window.setServiceStatusFilter=setServiceStatusFilter;
function renderPrivate(){
  const arr=state.patients.filter(p=>(p.clinicId==='particular'||p.origin==='Particular') && p.progress!=='Orçamento');
  document.getElementById('privateTable').innerHTML=arr.map(p=>`<tr>${td('Paciente',`<strong>${esc(p.name)}</strong>`)}${td('Tratamento',`<strong>${esc(patientProcedureLabel(p))}</strong><span class="cell-sub">${patientLines(p).length} item(ns)</span>`)}${td('Contratado',brl.format(p.value))}${td('Recebido',brl.format(p.received))}${td('Lab',brl.format(p.lab||0))}${td('Componentes',brl.format(p.components||0))}${td('Clínica',brl.format(p.clinical||0))}${td('Lucro',`<strong>${brl.format(patientProfit(p))}</strong>`)}${td('Progresso',badge(p.progress))}<td class="actions-cell">${acts(`editPatient('${p.id}')`,`deletePatient('${p.id}')`)}</td></tr>`).join('')||'<tr><td colspan="10"><div class="empty">Sem casos particulares.</div></td></tr>';
}
const PROSTH_STAGES=['Entrada','Laboratório','Prova','Pronto / entrega','Instalado'];
const SURG_STAGES=['Planejar caso','Solicitar material','Em fila / agendado','Pós-cirúrgico','Aguardando cicatrização','Aguardando moldagem'];
const LAB_STATUS=['Aguardando envio','Enviado ao laboratório','Em produção','Recebido — aguardando agendamento','Prova / ajustes','Retornado ao laboratório','Entregue / instalado'];
const SURG_STATUS=['Planejamento','Material solicitado','Agendado / em fila','Operado','Em cicatrização','Liberado para moldagem'];
let productionFlowFilter=(typeof localStorage!=='undefined' && localStorage.getItem('chevalier_flow_filter'))||'protetico';

function workFlow(w){return w?.flow==='cirurgico'?'cirurgico':'protetico'}
function workStages(w){return workFlow(w)==='cirurgico'?SURG_STAGES:PROSTH_STAGES}
function workStatuses(w){return workFlow(w)==='cirurgico'?SURG_STATUS:LAB_STATUS}
function workFinalStage(w){return workStages(w).length-1}
function workStageLabel(w,stage=w?.stage){return workStages(w)[Number(stage)]||'Etapa'}
function patientHasProstheticLines(p){return patientLines(p).some(l=>isProstheticProcedure(procedure(l.procedureId)))}
function patientHasSurgicalLines(p){return patientLines(p).some(l=>isSurgicalProcedure(procedure(l.procedureId)))}
function primaryProcOfFlow(patient,flow){
  const line=patientLines(patient).find(l=>flow==='cirurgico'?isSurgicalProcedure(procedure(l.procedureId)):isProstheticProcedure(procedure(l.procedureId)));
  return line?{proc:procedure(line.procedureId),tooth:line.tooth||''}:{proc:null,tooth:''};
}
function prosthProgressStage(progress){
  const map={'Moldagem':0,'Enviado para Laboratório':1,'Aguardando Prova':2,'Aguardando Cimentação':3,'Alta':4};
  return map[progress];
}
function surgProgressStage(progress){
  const map={
    'Orçamento':0,'Em tratamento':0,'Planejar caso':0,
    'Solicitar material':1,
    'Em fila / agendado':2,'Agendado para cirurgia':2,
    'Aguardo pós Cirúrgico':3,'Pós-cirúrgico':3,
    'Aguardando cicatrização':4,
    'Aguardando moldagem':5
  };
  return map[progress];
}

function patientById(id){return state.patients.find(x=>x.id===id)||{name:'Paciente não encontrado',id:''}}
function initials(name){return String(name||'?').split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase()}
function prosthLate(w){return Number(w.stage)<workFinalStage(w) && w.due && w.due<todayISO()}
function prosthDeadlineBadge(w){
  if(Number(w.stage)>=workFinalStage(w)) return '<span class="badge b-green">Concluído</span>';
  return prosthLate(w)?'<span class="badge b-red">Atrasado</span>':'<span class="badge b-green">No prazo</span>';
}
function prosthStageBadge(w){return badge(workStageLabel(w))}
function flowPill(w){
  return workFlow(w)==='cirurgico'
    ?'<span class="flow-pill surg">Cirúrgico</span>'
    :'<span class="flow-pill">Protético</span>';
}
function nextProsthCode(){
  const n=state.prostheses.map(w=>Number(String(w.code||'').replace(/\D/g,''))||0);
  return 'GR'+String(Math.max(0,...n)+1).padStart(4,'0');
}
function inferWorkFlow(w){
  if(w.flow==='cirurgico'||w.flow==='protetico') return w.flow;
  const pat=patientById(w.patientId);
  const hasP=patientHasProstheticLines(pat);
  const hasS=patientHasSurgicalLines(pat);
  const typeSurg=isSurgicalProcedure({name:w.type,kind:'',specialty:''}) && !isProstheticProcedure({name:w.type,specialty:'',kind:''});
  if(hasS && !hasP) return 'cirurgico';
  if(hasP && !hasS) return 'protetico';
  if(typeSurg) return 'cirurgico';
  if(/lab|coroa|faceta|pr[oó]tese|zirc|protocolo/i.test(String(w.lab||'')+' '+String(w.type||'')) && !typeSurg) return 'protetico';
  return 'protetico';
}
function normalizeProductionWorks(){
  if(!Array.isArray(state.prostheses)) state.prostheses=[];
  state.prostheses.forEach(w=>{
    if(!w.flow) w.flow=inferWorkFlow(w);
    const pat=patientById(w.patientId);
    const hasP=patientHasProstheticLines(pat);
    const hasS=patientHasSurgicalLines(pat);
    // Repara cartões de laboratório criados por engano a partir de implante/cirurgia pura
    const typeLooksSurg=isSurgicalProcedure({name:w.type,kind:'cirurgico',specialty:''}) && !isProstheticProcedure({name:w.type,specialty:'',kind:''});
    if(w.flow==='protetico' && !hasP && (hasS || typeLooksSurg)){
      w.flow='cirurgico';
      const mapped=surgProgressStage(pat.progress);
      w.stage=mapped!=null?mapped:Math.min(2,Number(w.stage)||0);
      w.labStatus=SURG_STATUS[Math.min(Number(w.stage)||0,SURG_STATUS.length-1)];
      if(!w.lab || w.lab==='Laboratório') w.lab='';
      w.cost=0;
    }
    if(w.flow==='cirurgico'){
      w.stage=Math.min(Number(w.stage)||0, SURG_STAGES.length-1);
      if(!w.labStatus || LAB_STATUS.includes(w.labStatus)){
        w.labStatus=SURG_STATUS[Math.min(Number(w.stage)||0,SURG_STATUS.length-1)];
      }
    }else{
      w.flow='protetico';
      w.stage=Math.min(Number(w.stage)||0, PROSTH_STAGES.length-1);
    }
  });
}
function makeProductionWork(patient, flow){
  const {proc,tooth}=primaryProcOfFlow(patient,flow);
  const isSurg=flow==='cirurgico';
  const stage=isSurg?(surgProgressStage(patient.progress)??0):(prosthProgressStage(patient.progress)??0);
  const statuses=isSurg?SURG_STATUS:LAB_STATUS;
  return {
    id:uid(),
    code:nextProsthCode(),
    flow,
    patientId:patient.id,
    type:proc?.name||(isSurg?'Caso cirúrgico':'Trabalho protético'),
    tooth:tooth||'',
    lab:isSurg?'':'Laboratório',
    cost:isSurg?0:Number(patient.lab||0),
    stage,
    labStatus:statuses[Math.min(stage,statuses.length-1)],
    entry:patient.date||todayISO(),
    due:patient.due||addDays(isSurg?21:14),
    urgent:false,
    shade:'',
    notes:'',
    events:[{date:patient.date||todayISO(),stage,note:isSurg?'Caso cirúrgico criado a partir do tratamento':'Trabalho protético criado a partir do tratamento'}]
  };
}
/** Cria automaticamente: protético só se houver procedimento de prótese; cirúrgico se houver cirurgia/implante. */
function syncProductionFromPatient(patient){
  if(!patient?.id) return;
  if(!Array.isArray(state.prostheses)) state.prostheses=[];
  const progP=prosthProgressStage(patient.progress);
  const progS=surgProgressStage(patient.progress);
  // Alta sozinha não abre cartão de lab (casos históricos quitados)
  const wantsP=patientHasProstheticLines(patient) || (progP!=null && patient.progress!=='Alta');
  const wantsS=patientHasSurgicalLines(patient) || (progS!=null && progP==null && patient.progress!=='Alta');
  const existing=(state.prostheses||[]).filter(w=>w.patientId===patient.id);
  if(wantsP && !existing.some(w=>workFlow(w)==='protetico')){
    state.prostheses.unshift(makeProductionWork(patient,'protetico'));
  }
  if(wantsS && !existing.some(w=>workFlow(w)==='cirurgico')){
    state.prostheses.unshift(makeProductionWork(patient,'cirurgico'));
  }
  (state.prostheses||[]).filter(w=>w.patientId===patient.id).forEach(w=>{
    const mapped=workFlow(w)==='cirurgico'?progS:progP;
    if(mapped==null) return;
    w.stage=mapped;
    const statuses=workStatuses(w);
    w.labStatus=statuses[Math.min(mapped, statuses.length-1)];
    if(workFlow(w)==='protetico' && Number(patient.lab||0)>0) w.cost=Number(patient.lab||0);
  });
}
function ensureProstheses(){
  if(!Array.isArray(state.prostheses)) state.prostheses=[];
  normalizeProductionWorks();
  if(state.prostheses.length) return;
  // Seed inicial: só pacientes com linha de prótese entram no lab; cirúrgicos vão ao fluxo cirúrgico.
  state.patients.forEach(p=>{
    if(patientHasProstheticLines(p) || prosthProgressStage(p.progress)!=null){
      // progresso protético sem linha de prótese (legado) — só se não for caso puramente cirúrgico
      if(patientHasProstheticLines(p) || (!patientHasSurgicalLines(p) && Number(p.lab)>0)){
        state.prostheses.push(makeProductionWork(p,'protetico'));
      }
    }
    if(patientHasSurgicalLines(p)){
      state.prostheses.push(makeProductionWork(p,'cirurgico'));
    }
  });
}
function filteredProstheses(){
  const q=(document.getElementById('prosthSearch')?.value||'').toLowerCase();
  const f=document.getElementById('prosthFilter')?.value||'all';
  return state.prostheses.filter(w=>{
    const pat=patientById(w.patientId);
    const hay=[pat.name,w.code,w.type,w.lab,w.tooth,w.shade,workFlow(w)].some(v=>String(v||'').toLowerCase().includes(q));
    const done=workFinalStage(w);
    const ok=f==='all'||f==='active'&&w.stage<done||f==='late'&&prosthLate(w)||f==='urgent'&&w.urgent||f==='protetico'&&workFlow(w)==='protetico'||f==='cirurgico'&&workFlow(w)==='cirurgico'||String(w.stage)===f;
    return hay&&ok;
  }).sort((a,b)=>(Number(b.urgent)-Number(a.urgent))||(Number(prosthLate(b))-Number(prosthLate(a)))||String(a.due).localeCompare(String(b.due)));
}
function renderTrabalhos(){
  const list=state.prostheses;
  const active=list.filter(w=>Number(w.stage)<workFinalStage(w));
  document.getElementById('prosthActive').textContent=active.length;
  document.getElementById('prosthLab').textContent=list.filter(w=>workFlow(w)==='protetico'&&Number(w.stage)===1).length;
  document.getElementById('prosthLate').textContent=active.filter(prosthLate).length;
  document.getElementById('prosthUrgent').textContent=active.filter(w=>w.urgent).length;
  const badgeEl=document.getElementById('badgeProtese');
  if(badgeEl) badgeEl.textContent=active.length;
  const rows=filteredProstheses();
  document.getElementById('prosthTable').innerHTML=rows.map(w=>{
    const pat=patientById(w.patientId);
    return `<tr class="${w.urgent?'urgent-row':''}">
      ${td('Paciente',`<button class="row-link" onclick="openProsthesisDetail('${w.id}')"><strong>${esc(pat.name)}</strong><span>${esc(w.code)} · ${esc(w.type)}${w.tooth?' · '+esc(w.tooth):''}</span></button>${flowPill(w)}${w.urgent?' <span class="badge b-red">Urgente</span>':''}`)}
      ${td('Laboratório',workFlow(w)==='cirurgico'?`<span class="cell-sub">Fluxo cirúrgico</span>`:`${esc(w.lab||'—')}<div class="cell-sub">${Number(w.cost)>0?brl.format(w.cost):'Custo não informado'}</div>`)}
      ${td('Previsão',fmtDate(w.due))}
      ${td('Prazo',prosthDeadlineBadge(w))}
      ${td('Etapa',`${prosthStageBadge(w)}<div class="cell-sub">${esc(w.labStatus||'')}</div>`)}
      <td class="actions-cell"><div class="row-actions"><button class="btn small" onclick="openProsthesisDetail('${w.id}')">Abrir</button><button class="btn small" onclick="openProsthesisModal('${w.id}')">Editar</button><button class="btn small danger" onclick="deleteProsthesis('${w.id}')">Excluir</button></div></td>
    </tr>`;
  }).join('')||'<tr><td colspan="6"><div class="empty">Nenhum trabalho encontrado.</div></td></tr>';
}
function setProductionFlow(mode,btn){
  productionFlowFilter=mode||'protetico';
  try{localStorage.setItem('chevalier_flow_filter',productionFlowFilter)}catch(e){}
  document.querySelectorAll('.flow-tab').forEach(b=>b.classList.toggle('active',b.dataset.flow===productionFlowFilter));
  if(btn) btn.classList.add('active');
  renderLab();
}
let __labKanbanDrag=null;
let __labKanbanSuppressClick=false;
function kanbanCard(w){
  const pat=patientById(w.patientId);
  const sub=workFlow(w)==='cirurgico'
    ? `${esc(w.type)} · ${esc(w.labStatus||'Cirurgia')}`
    : `${esc(w.type)} · ${esc(w.lab||'Lab')}`;
  return `<button type="button" class="list-item kanban-item" draggable="true"
    data-work-id="${esc(w.id)}"
    ondragstart="labKanbanDragStart(event,'${w.id}')"
    ondragend="labKanbanDragEnd(event)"
    onclick="labKanbanCardClick(event,'${w.id}')"><div class="avatar">${esc(initials(pat.name))}</div><div class="list-main"><strong>${esc(pat.name)}</strong><span>${sub}</span></div><div class="list-value">${prosthLate(w)?'<span class="badge b-red">Atraso</span>':fmtDate(w.due)}</div></button>`;
}
function renderFlowBoard(flow,stages){
  const cols=stages.length;
  return `<div class="lab-board lab-kanban ${cols>5?'cols-6':''}">${stages.map((stage,i)=>{
    const arr=state.prostheses.filter(w=>workFlow(w)===flow && Number(w.stage)===i);
    return `<div class="card kanban-col" data-lab-flow="${esc(flow)}" data-lab-stage="${i}"
      ondragover="labKanbanDragOver(event)"
      ondragleave="labKanbanDragLeave(event)"
      ondrop="labKanbanDrop(event)">
      <div class="card-head"><h3>${esc(stage)}</h3><div class="right"><span class="badge b-gray">${arr.length}</span></div></div>
      <div class="card-body list">${arr.length?arr.map(kanbanCard).join(''):'<div class="empty">Solte aqui</div>'}</div>
    </div>`;
  }).join('')}</div>`;
}
function labKanbanCardClick(e,id){
  if(__labKanbanSuppressClick){
    __labKanbanSuppressClick=false;
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  openProsthesisDetail(id);
}
function labKanbanDragStart(e,id){
  __labKanbanDrag={id};
  __labKanbanSuppressClick=false;
  try{e.dataTransfer.setData('text/plain',id);e.dataTransfer.effectAllowed='move'}catch(_){}
  e.currentTarget?.classList.add('is-dragging');
}
function labKanbanDragEnd(e){
  e.currentTarget?.classList.remove('is-dragging');
  document.querySelectorAll('.lab-kanban .kanban-col.is-drop-target').forEach(el=>el.classList.remove('is-drop-target'));
  if(__labKanbanDrag?.dropped) __labKanbanSuppressClick=true;
  __labKanbanDrag=null;
}
function labKanbanDragOver(e){
  e.preventDefault();
  try{e.dataTransfer.dropEffect='move'}catch(_){}
  e.currentTarget?.classList.add('is-drop-target');
}
function labKanbanDragLeave(e){
  const col=e.currentTarget;
  if(!col) return;
  if(e.relatedTarget && col.contains(e.relatedTarget)) return;
  col.classList.remove('is-drop-target');
}
function labKanbanDrop(e){
  e.preventDefault();
  e.stopPropagation();
  const colEl=e.currentTarget;
  colEl?.classList.remove('is-drop-target');
  const id=(__labKanbanDrag?.id)||(e.dataTransfer?.getData('text/plain')||'');
  const targetStage=Number(colEl?.getAttribute('data-lab-stage'));
  const targetFlow=colEl?.getAttribute('data-lab-flow')||'';
  if(!id || !Number.isFinite(targetStage)) return;
  const w=state.prostheses.find(x=>x.id===id);
  if(!w) return;
  if(workFlow(w)!==targetFlow){
    toast('Mantenha o cartão no mesmo fluxo (protético ou cirúrgico).');
    return;
  }
  if(Number(w.stage)===targetStage) return;
  if(__labKanbanDrag) __labKanbanDrag.dropped=true;
  __labKanbanSuppressClick=true;
  // Abre ficha de evolução com a etapa de destino pré-selecionada
  openAdvanceProsthesis(id, targetStage);
}
window.labKanbanCardClick=labKanbanCardClick;
window.labKanbanDragStart=labKanbanDragStart;
window.labKanbanDragEnd=labKanbanDragEnd;
window.labKanbanDragOver=labKanbanDragOver;
window.labKanbanDragLeave=labKanbanDragLeave;
window.labKanbanDrop=labKanbanDrop;
function renderLab(){
  const mode=productionFlowFilter||'protetico';
  const sub=document.getElementById('flowSubtitle');
  document.querySelectorAll('.flow-tab').forEach(b=>b.classList.toggle('active',b.dataset.flow===mode));
  if(mode==='protetico'){
    if(sub) sub.textContent='Do cadastro à instalação: entrada, laboratório, prova, entrega e alta.';
    document.getElementById('labColumns').innerHTML=renderFlowBoard('protetico',PROSTH_STAGES);
  }else if(mode==='cirurgico'){
    if(sub) sub.textContent='Do planejamento à moldagem: material, fila cirúrgica, pós-op e cicatrização.';
    document.getElementById('labColumns').innerHTML=renderFlowBoard('cirurgico',SURG_STAGES);
  }else{
    if(sub) sub.textContent='Visão unificada dos fluxos protético e cirúrgico.';
    document.getElementById('labColumns').innerHTML=`
      <div class="flow-board-block"><div class="flow-board-title"><h3>Fluxo protético</h3><p>Laboratório e instalação</p></div>${renderFlowBoard('protetico',PROSTH_STAGES)}</div>
      <div class="flow-board-block"><div class="flow-board-title"><h3>Fluxo cirúrgico</h3><p>Planejamento até moldagem</p></div>${renderFlowBoard('cirurgico',SURG_STAGES)}</div>`;
  }
}
function renderEntregas(){
  const limit=addDays(14);
  const rows=state.prostheses.filter(w=>Number(w.stage)<workFinalStage(w) && w.due && w.due<=limit).sort((a,b)=>String(a.due).localeCompare(String(b.due)));
  document.getElementById('entregasTable').innerHTML=rows.map(w=>{
    const pat=patientById(w.patientId);
    return `<tr>${td('Quando',fmtDate(w.due))}${td('Paciente',`<strong>${esc(pat.name)}</strong>${flowPill(w)}`)}${td('Trabalho',`${esc(w.type)}<div class="cell-sub">${esc(w.code)}</div>`)}${td('Laboratório',workFlow(w)==='cirurgico'?'—':esc(w.lab||'—'))}${td('Etapa',prosthStageBadge(w))}${td('Prazo',prosthDeadlineBadge(w))}<td class="actions-cell"><div class="row-actions"><button class="btn small" onclick="openProsthesisDetail('${w.id}')">Abrir</button><button class="btn small danger" onclick="deleteProsthesis('${w.id}')">Excluir</button></div></td></tr>`;
  }).join('')||'<tr><td colspan="7"><div class="empty">Nenhuma entrega, prova ou cirurgia nos próximos 14 dias.</div></td></tr>';
}
function renderTimeline(){
  const events=state.prostheses.flatMap(w=>(w.events||[]).map(e=>({...e,w}))).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  document.getElementById('prosthTimeline').innerHTML=events.length?`<div class="timeline">${events.map(e=>{
    const pat=patientById(e.w.patientId);
    return `<div class="timeline-item"><span class="timeline-dot"></span><div><strong>${esc(pat.name)} · ${esc(e.w.type)}</strong><span>${fmtDate(e.date)} · ${esc(workStageLabel(e.w,e.stage)||'Movimentação')} · ${esc(e.w.code)} · ${workFlow(e.w)==='cirurgico'?'Cirúrgico':'Protético'}</span><p>${esc(e.note||'Etapa atualizada')}</p></div></div>`;
  }).join('')}</div>`:'<div class="empty">Ainda não há movimentações registradas.</div>';
}
function lookupProsthesis(){
  const raw=(document.getElementById('lookupCode')?.value||'').trim().toUpperCase();
  const box=document.getElementById('lookupResult');
  if(!raw){box.innerHTML='<div class="empty">Informe um código.</div>';return;}
  const w=state.prostheses.find(x=>String(x.code).toUpperCase()===raw||x.id===raw);
  if(!w){box.innerHTML='<div class="empty">Código não encontrado.</div>';return;}
  const pat=patientById(w.patientId);
  box.innerHTML=`<div class="lookup-card"><strong>${esc(pat.name)}</strong><span class="code">${esc(w.code)}</span><p>${esc(w.type)} · ${esc(workFlow(w)==='cirurgico'?(w.labStatus||'Cirúrgico'):(w.lab||'Lab'))} · ${esc(workStageLabel(w))}</p><p>Previsão ${fmtDate(w.due)} · ${esc(w.labStatus||'')}</p><button class="btn primary" onclick="openProsthesisDetail('${w.id}')">Abrir ficha</button></div>`;
}
function openProsthesisModal(editId=''){
  const w=state.prostheses.find(x=>x.id===editId)||{};
  const flow0=w.flow||(productionFlowFilter==='cirurgico'?'cirurgico':'protetico');
  const stages0=flow0==='cirurgico'?SURG_STAGES:PROSTH_STAGES;
  const status0=flow0==='cirurgico'?SURG_STATUS:LAB_STATUS;
  const preferNew=!editId && !state.patients.length;
  const patientOpts=[
    ...state.patients.map(p=>`<option value="${p.id}" ${!preferNew && p.id===(w.patientId||'')?'selected':''}>${esc(p.name)}</option>`),
    `<option value="__new__" ${preferNew?'selected':''}>＋ Cadastrar novo paciente…</option>`
  ].join('');
  openModal(editId?'Editar trabalho':'Novo trabalho',`
    <div class="form-grid">
      <div class="field full"><label>Fluxo</label><select id="wFlow" class="select" onchange="onWorkFlowChange()">
        <option value="protetico" ${flow0!=='cirurgico'?'selected':''}>Protético (laboratório)</option>
        <option value="cirurgico" ${flow0==='cirurgico'?'selected':''}>Cirúrgico</option>
      </select></div>
      <div class="field full"><label>Paciente</label>
        <div class="patient-pick">
          <select id="wPatient" class="select" onchange="onWorkPatientChange()">${patientOpts}</select>
          <button type="button" class="btn small" id="wNewPatientBtn" onclick="selectNewWorkPatient()">＋ Novo</button>
        </div>
        <small class="field-hint">Escolha um paciente existente ou cadastre na hora.</small>
      </div>
      <div id="wNewPatientBox" class="new-patient-box" style="display:none;grid-column:1/-1">
        <div class="form-grid" style="margin:0">
          <div class="field full"><label>Nome do paciente</label><input id="wNewName" class="input" placeholder="Nome completo" autocomplete="name"></div>
          <div class="field"><label>Origem</label><select id="wNewOrigin" class="select"><option>Prestação</option><option>Particular</option></select></div>
          <div class="field"><label>Clínica</label><select id="wNewClinic" class="select">${clinicOptions(state.clinics[0]?.id||'')}</select></div>
        </div>
      </div>
      <div class="field"><label>Tipo de trabalho</label><input id="wType" class="input" value="${esc(w.type||'')}" placeholder="Ex.: Coroa sobre implante ou Implante unitário"></div>
      <div class="field"><label>Dente / região</label><input id="wTooth" class="input" value="${esc(w.tooth||'')}" placeholder="Ex.: 16 ou arcada superior"></div>
      <div class="field" id="wLabWrap"><label>Laboratório</label><input id="wLab" class="input" value="${esc(w.lab||'')}" placeholder="Nome do laboratório"></div>
      <div class="field" id="wCostWrap"><label>Custo do laboratório (R$)</label><input id="wCost" type="number" step="0.01" class="input" value="${w.cost??''}"></div>
      <div class="field" id="wShadeWrap"><label>Cor / escala</label><input id="wShade" class="input" value="${esc(w.shade||'')}" placeholder="Ex.: A2"></div>
      <div class="field"><label>Etapa atual</label><select id="wStage" class="select">${stages0.map((s,i)=>`<option value="${i}" ${Number(w.stage)===i?'selected':''}>${s}</option>`).join('')}</select></div>
      <div class="field"><label id="wStatusLabel">Status</label><select id="wLabStatus" class="select">${status0.map(s=>`<option ${s===(w.labStatus||status0[0])?'selected':''}>${s}</option>`).join('')}</select></div>
      <div class="field"><label>Início</label><input id="wEntry" type="date" class="input" value="${w.entry||todayISO()}"></div>
      <div class="field"><label>Previsão</label><input id="wDue" type="date" class="input" value="${w.due||addDays(14)}"></div>
      <div class="field full"><label class="check-row"><input type="checkbox" id="wUrgent" ${w.urgent?'checked':''}> <strong>URGENTE</strong> — prioriza este trabalho</label></div>
      <div class="field full"><label>Observações</label><textarea id="wNotes" class="textarea" rows="3">${esc(w.notes||'')}</textarea></div>
    </div>`,()=>{
      if(!getv('wType')) return toast('Informe o tipo de trabalho.');
      const flow=getv('wFlow')||'protetico';
      if(flow==='protetico' && !getv('wLab')) return toast('Informe o laboratório.');
      const patientId=resolveWorkPatientId();
      if(!patientId) return;
      const stage=Number(getv('wStage')||0);
      const payload={
        patientId,type:getv('wType'),tooth:getv('wTooth'),flow,
        lab:flow==='cirurgico'?(getv('wLab')||''):getv('wLab'),
        cost:num('wCost'),
        shade:getv('wShade'),stage,labStatus:getv('wLabStatus'),
        entry:getv('wEntry'),due:getv('wDue'),
        urgent:document.getElementById('wUrgent').checked,notes:getv('wNotes')
      };
      if(editId){
        const found=state.prostheses.find(x=>x.id===editId); if(!found)return;
        Object.assign(found,payload);
      }else{
        state.prostheses.unshift({id:uid(),code:nextProsthCode(),...payload,events:[{date:getv('wEntry')||todayISO(),stage,note:'Trabalho cadastrado'}]});
      }
      save();closeModal();renderAll();toast('Trabalho salvo.');
    });
  onWorkFlowChange();
  onWorkPatientChange();
  if(preferNew){
    const nameEl=document.getElementById('wNewName');
    if(nameEl) setTimeout(()=>nameEl.focus(),50);
  }
}
function selectNewWorkPatient(){
  const sel=document.getElementById('wPatient');
  if(!sel) return;
  sel.value='__new__';
  onWorkPatientChange();
  document.getElementById('wNewName')?.focus();
}
function onWorkPatientChange(){
  const isNew=getv('wPatient')==='__new__';
  const box=document.getElementById('wNewPatientBox');
  const btn=document.getElementById('wNewPatientBtn');
  if(box) box.style.display=isNew?'':'none';
  if(btn) btn.style.display=isNew?'none':'';
}
function resolveWorkPatientId(){
  ensurePeople();
  const selected=getv('wPatient');
  if(selected && selected!=='__new__') return selected;
  const name=getv('wNewName').trim();
  if(!name){ toast('Informe o nome do novo paciente.'); return ''; }
  const origin=getv('wNewOrigin')||'Prestação';
  const clinicId=getv('wNewClinic')||(origin==='Particular'?'particular':(state.clinics[0]?.id||''));
  const flow=getv('wFlow')||'protetico';
  const progress=flow==='cirurgico'?'Planejar caso':'Em tratamento';
  const pe=emptyPerson({
    name,
    phone:getv('wNewPhone')||'',
    clinicId,
    vinculo:personVinculoFromOrigin(origin)
  });
  state.people.unshift(pe);
  const patient={
    id:uid(),
    personId:pe.id,
    name,
    origin,
    clinicId,
    procedureId:'',
    lines:[],
    date:getv('wEntry')||todayISO(),
    value:0,
    received:0,
    due:getv('wDue')||addDays(14),
    status:'À receber',
    cost:0,
    lab:flow==='protetico'?num('wCost'):0,
    components:0,
    clinical:0,
    progress,
    consumedItems:[]
  };
  state.patients.unshift(patient);
  return patient.id;
}
function onWorkFlowChange(){
  const flow=getv('wFlow')||'protetico';
  const surg=flow==='cirurgico';
  const stages=surg?SURG_STAGES:PROSTH_STAGES;
  const statuses=surg?SURG_STATUS:LAB_STATUS;
  const stageEl=document.getElementById('wStage');
  const statusEl=document.getElementById('wLabStatus');
  const curStage=stageEl?stageEl.value:'0';
  const curStatus=statusEl?statusEl.value:'';
  if(stageEl) stageEl.innerHTML=stages.map((s,i)=>`<option value="${i}" ${String(i)===String(curStage)?'selected':''}>${s}</option>`).join('');
  if(statusEl) statusEl.innerHTML=statuses.map(s=>`<option ${s===curStatus||(!statuses.includes(curStatus)&&s===statuses[0])?'selected':''}>${s}</option>`).join('');
  const labWrap=document.getElementById('wLabWrap');
  const costWrap=document.getElementById('wCostWrap');
  const shadeWrap=document.getElementById('wShadeWrap');
  const statusLabel=document.getElementById('wStatusLabel');
  if(labWrap) labWrap.style.display=surg?'none':'';
  if(costWrap) costWrap.style.display=surg?'none':'';
  if(shadeWrap) shadeWrap.style.display=surg?'none':'';
  if(statusLabel) statusLabel.textContent=surg?'Status cirúrgico':'Status laboratorial';
}
function openProsthesisDetail(id){
  const w=state.prostheses.find(x=>x.id===id); if(!w)return;
  const pat=patientById(w.patientId);
  const stages=workStages(w);
  const flow=stages.map((s,i)=>`<div class="workflow-step ${Number(w.stage)===i?'current':''} ${i<Number(w.stage)?'done':''}"><span>${i+1}</span><div><strong>${s}</strong></div></div>`).join('');
  const hist=(w.events||[]).slice().reverse().map(e=>`<div class="detail-event"><span class="event-dot"></span><div><strong>${esc(workStageLabel(w,e.stage)||'Movimentação')}</strong><p>${fmtDate(e.date)}${e.note?' · '+esc(e.note):''}</p></div></div>`).join('');
  const meta=workFlow(w)==='cirurgico'
    ?[['Tipo',w.type],['Dente / região',w.tooth||'—'],['Fluxo','Cirúrgico'],['Status',w.labStatus||'—'],['Etapa',workStageLabel(w)],['Previsão',fmtDate(w.due)]]
    :[['Tipo',w.type],['Dente / região',w.tooth||'—'],['Laboratório',w.lab||'—'],['Cor',w.shade||'—'],['Custo',Number(w.cost)?brl.format(w.cost):'—'],['Etapa',workStageLabel(w)],['Status lab',w.labStatus||'—'],['Previsão',fmtDate(w.due)]];
  openModal('Ficha do trabalho',`
    <div class="detail-top"><div><h3 style="margin:0 0 4px">${esc(pat.name)}</h3><span class="code">${esc(w.code)}</span> ${flowPill(w)} ${w.urgent?'<span class="badge b-red">Urgente</span>':''} ${prosthDeadlineBadge(w)}</div></div>
    <div class="detail-grid">${meta.map(([k,v])=>`<div><span>${k}</span><strong>${esc(v)}</strong></div>`).join('')}</div>
    ${prosthLate(w)?'<div class="warning-banner">Este trabalho está atrasado. A previsão foi ultrapassada.</div>':''}
    <h3 class="section-title">${workFlow(w)==='cirurgico'?'Fluxo cirúrgico':'Fluxo protético'}</h3><div class="workflow-stepper">${flow}</div>
    ${w.notes?`<h3 class="section-title">Observações</h3><p class="note-text">${esc(w.notes)}</p>`:''}
    <h3 class="section-title">Histórico</h3><div class="detail-timeline">${hist||'<div class="empty">Sem movimentações.</div>'}</div>
    <div class="form-actions" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">
      <button class="btn" onclick="closeModal();openProsthesisModal('${w.id}')">Editar</button>
      <button class="btn primary" onclick="closeModal();openAdvanceProsthesis('${w.id}')">Registrar evolução</button>
      <button class="btn danger" onclick="closeModal();deleteProsthesis('${w.id}')">Excluir</button>
    </div>`,()=>closeModal());
  document.getElementById('modalSave').style.display='none';
}
function openAdvanceProsthesis(id, preferStage){
  const w=state.prostheses.find(x=>x.id===id); if(!w)return;
  const stages=workStages(w);
  const statuses=workStatuses(w);
  const max=workFinalStage(w);
  const next=preferStage!=null && Number.isFinite(Number(preferStage))
    ? Math.max(0, Math.min(max, Number(preferStage)))
    : Math.min(max, Number(w.stage)+1);
  const statusGuess=statuses[Math.min(next, statuses.length-1)]||w.labStatus;
  openModal('Registrar evolução',`
    <div class="form-grid">
      <div class="field full"><label>Próxima etapa</label><select id="aStage" class="select" onchange="onAdvanceStageChange()">${stages.map((s,i)=>`<option value="${i}" ${i===next?'selected':''}>${i===Number(w.stage)?'Manter em · ':''}${s}</option>`).join('')}</select></div>
      <div class="field full"><label>${workFlow(w)==='cirurgico'?'Status cirúrgico':'Status laboratorial'}</label><select id="aLabStatus" class="select">${statuses.map(s=>`<option ${s===statusGuess?'selected':''}>${s}</option>`).join('')}</select></div>
      <div class="field"><label>Data</label><input id="aDate" type="date" class="input" value="${todayISO()}"></div>
      <div class="field full"><label>Observação</label><textarea id="aNote" class="textarea" rows="3" placeholder="Ex.: material solicitado, prova insatisfatória, retornar ao laboratório..."></textarea></div>
    </div>`,()=>{
      const stage=Number(getv('aStage')||0);
      w.stage=stage; w.labStatus=getv('aLabStatus');
      if(stage>=workFinalStage(w)){
        w.labStatus=workFlow(w)==='cirurgico'?'Liberado para moldagem':'Entregue / instalado';
      }
      w.events=w.events||[]; w.events.push({date:getv('aDate')||todayISO(),stage,note:getv('aNote')||'Etapa atualizada'});
      save();closeModal();renderAll();openProsthesisDetail(id);toast('Movimentação registrada.');
    });
  window.__advanceWorkId=id;
}
function onAdvanceStageChange(){
  const id=window.__advanceWorkId;
  const w=state.prostheses.find(x=>x.id===id); if(!w) return;
  const statuses=workStatuses(w);
  const stage=Number(getv('aStage')||0);
  const statusEl=document.getElementById('aLabStatus');
  if(statusEl && statuses[stage]!=null){
    statusEl.value=statuses[Math.min(stage, statuses.length-1)];
  }
}
window.onAdvanceStageChange=onAdvanceStageChange;
function setReceivableFilter(v,btn){
  receivableFilter=v;
  document.querySelectorAll('#page-recebiveis .filter-chip').forEach(b=>{
    b.classList.toggle('active', (b.dataset.recvStatus||'')===String(v||''));
  });
  if(btn) btn.classList.add('active');
  renderReceivables();
}
function setReceivablesTab(tab){
  receivablesTab=tab==='fechamento'?'fechamento':'lista';
  document.querySelectorAll('.recv-tabs .bill-tab').forEach(b=>b.classList.toggle('active',b.dataset.recvTab===receivablesTab));
  const lista=document.getElementById('recvPaneLista');
  const fech=document.getElementById('recvPaneFechamento');
  if(lista) lista.hidden=receivablesTab!=='lista';
  if(fech) fech.hidden=receivablesTab!=='fechamento';
  if(receivablesTab==='fechamento'){
    fillClosingClinicOptions();
    renderClinicClosing();
  }else renderReceivables();
}
window.setReceivablesTab=setReceivablesTab;

function filteredReceivables(){
  const q=(document.getElementById('recvSearch')?.value||'').toLowerCase().trim();
  const clinicId=document.getElementById('recvClinicFilter')?.value||'';
  const procId=document.getElementById('recvProcFilter')?.value||'';
  const from=document.getElementById('recvFrom')?.value||'';
  const to=document.getElementById('recvTo')?.value||'';
  const dueF=document.getElementById('recvDueFilter')?.value||'';
  const method=document.getElementById('recvMethodFilter')?.value||'';
  const minV=parseMoneyInput(document.getElementById('recvMinValue')?.value);
  const maxV=parseMoneyInput(document.getElementById('recvMaxValue')?.value);
  const hasMin=String(document.getElementById('recvMinValue')?.value||'').trim()!=='';
  const hasMax=String(document.getElementById('recvMaxValue')?.value||'').trim()!=='';
  return (state.patients||[]).filter(p=>{
    if(p.progress==='Orçamento') return false;
    if(receivableFilter && paymentStatusOf(p)!==receivableFilter) return false;
    if(clinicId && p.clinicId!==clinicId) return false;
    if(procId){
      const lines=patientLines(p);
      const hit=lines.some(l=>l.procedureId===procId) || p.procedureId===procId;
      if(!hit) return false;
    }
    if(q && !(String(p.name||'').toLowerCase().includes(q)||patientProcedureSearchText(p).toLowerCase().includes(q))) return false;
    if(from && String(p.date||'')<from) return false;
    if(to && String(p.date||'')>to) return false;
    const val=Number(p.value||0);
    if(hasMin && val<minV) return false;
    if(hasMax && val>maxV) return false;
    if(method){
      const pays=patientPayments(p).filter(pay=>!pay.voided && String(pay.method||'')===method);
      if(!pays.length) return false;
    }
    const bal=balance(p);
    if(dueF==='overdue' && !isOverdue(p)) return false;
    if(dueF==='open' && bal<=0) return false;
    if(dueF==='due7'){
      if(bal<=0 || !p.due) return false;
      if(p.due<todayISO() || p.due>addDays(7)) return false;
    }
    if(dueF==='diverg' && !hasReceivableDivergence(p)) return false;
    return true;
  });
}
function fillReceivableClinicOptions(){
  const sel=document.getElementById('recvClinicFilter');
  if(!sel) return;
  const cur=sel.value;
  sel.innerHTML='<option value="">Todas as clínicas</option>'+(state.clinics||[]).map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
  if(cur) sel.value=cur;
}
function fillReceivableProcOptions(){
  const sel=document.getElementById('recvProcFilter');
  if(!sel) return;
  const cur=sel.value;
  sel.innerHTML='<option value="">Todos os procedimentos</option>'+(state.procedures||[]).map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');
  if(cur) sel.value=cur;
}
function fillReceivableMethodOptions(){
  const sel=document.getElementById('recvMethodFilter');
  if(!sel) return;
  const cur=sel.value;
  const methods=window.ChevalierBilling?.PAYMENT_METHODS||[
    {id:'pix',label:'Pix'},{id:'cash',label:'Dinheiro'},{id:'transfer',label:'Transferência'},
    {id:'debit',label:'Débito'},{id:'credit',label:'Crédito à vista'},{id:'credit_installments',label:'Crédito parcelado'},
    {id:'boleto',label:'Boleto'},{id:'other',label:'Outras'}
  ];
  sel.innerHTML='<option value="">Forma de pgto: todas</option>'+methods.map(m=>`<option value="${esc(m.id)}">${esc(m.label)}</option>`).join('');
  if(cur) sel.value=cur;
}
function renderReceivables(){
  fillReceivableClinicOptions();
  fillReceivableProcOptions();
  fillReceivableMethodOptions();
  const arr=filteredReceivables();
  const previsto=arr.reduce((s,p)=>s+Number(p.value||0),0);
  const recebido=arr.reduce((s,p)=>s+Number(p.received||0),0);
  const aberto=arr.reduce((s,p)=>s+balance(p),0);
  const parcial=arr.filter(p=>paymentStatusOf(p)==='Recebido parcial').length;
  const vencido=arr.filter(isOverdue).length;
  const quitado=arr.filter(p=>paymentStatusOf(p)==='Faturado / Recebido').length;
  const diverg=arr.filter(hasReceivableDivergence).length;
  const set=(id,v)=>{const el=document.getElementById(id); if(el) el.textContent=v;};
  set('recvKpiPrevisto', brl.format(previsto));
  set('recvKpiRecebido', brl.format(recebido));
  set('recvKpiAberto', brl.format(aberto));
  set('recvKpiParcial', String(parcial));
  set('recvKpiVencido', String(vencido));
  set('recvKpiQuitado', String(quitado));
  set('recvKpiDiverg', String(diverg));

  const tbody=document.getElementById('receivablesTable');
  if(tbody){
    tbody.innerHTML=arr.map(p=>`<tr>
      ${td('Paciente',`<strong>${esc(p.name)}</strong>`)}
      ${td('Clínica',esc(clinic(p.clinicId).name))}
      ${td('Tratamento',`<span class="cell-sub">${esc(patientProcedureLabel(p))}</span>`)}
      ${td('Valor',brl.format(p.value))}
      ${td('Recebido',brl.format(p.received))}
      ${td('Saldo',`<strong>${brl.format(balance(p))}</strong>`)}
      ${td('Vencimento',fmtDate(p.due))}
      ${td('Status',badge(paymentStatusOf(p)))}
      <td class="actions-cell"><div class="row-actions">
        <button class="btn small" onclick="openChargeSheet('${p.id}')">Abrir</button>
        <button class="btn small" onclick="markReceived('${p.id}')">Baixar</button>
        <button class="btn small" onclick="editPatient('${p.id}')">Editar</button>
        <button class="btn small danger" onclick="deletePatient('${p.id}')">Excluir</button>
      </div></td>
    </tr>`).join('')||`<tr><td colspan="9"><div class="empty">Nenhum recebível neste filtro.</div></td></tr>`;
  }
  renderPaymentExtrato('receivablesPaymentExtrato', {
    clinicId:document.getElementById('recvClinicFilter')?.value||''
  });
}
function renderPaymentExtrato(elId, opts={}){
  const box=document.getElementById(elId);
  if(!box) return;
  let rows=recentPaymentMovements(80);
  if(opts.origin) rows=rows.filter(r=>{
    const p=state.patients.find(x=>x.id===r.patientId);
    return p && String(p.origin||'')===opts.origin;
  });
  if(opts.clinicId) rows=rows.filter(r=>r.clinicId===opts.clinicId);
  if(!rows.length){
    box.innerHTML=`<div class="empty">Nenhuma baixa registrada ainda.</div>`;
    return;
  }
  box.innerHTML=`<div class="table-wrap"><table>
    <thead><tr><th>Data</th><th>Paciente</th><th>Clínica</th><th>Tipo</th><th>Forma</th><th>Valor</th><th>Saldo após</th><th></th></tr></thead>
    <tbody>${rows.map(r=>{
      const partial=/parcial/i.test(r.label);
      const voided=!!r.voided;
      return `<tr class="${voided?'row-voided':''}">
        ${td('Data',fmtDate(r.date))}
        ${td('Paciente',`<strong>${esc(r.patientName)}</strong>${r.by?`<span class="cell-sub">${esc(r.by)}</span>`:''}`)}
        ${td('Clínica',esc(clinic(r.clinicId).name))}
        ${td('Tipo',voided?`<span class="badge b-gray">${esc(r.label)}</span>`:(partial?`<span class="badge b-amber">${esc(r.label)}</span>`:`<span class="badge b-green">${esc(r.label)}</span>`))}
        ${td('Forma',esc(paymentMethodLabel(r.method)||'—'))}
        ${td('Valor',brl.format(r.amount))}
        ${td('Saldo após',r.balanceAfter!=null && !voided?brl.format(r.balanceAfter):'—')}
        <td class="actions-cell"><div class="row-actions"><button class="btn small" onclick="openChargeSheet('${r.patientId}')">Ficha</button></div></td>
      </tr>`;
    }).join('')}</tbody>
  </table></div>`;
}

function fillClosingClinicOptions(){
  const sel=document.getElementById('closeClinic');
  if(!sel) return;
  const cur=sel.value;
  sel.innerHTML='<option value="">Selecione a clínica</option>'+(state.clinics||[]).map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
  if(cur) sel.value=cur;
}
function isoLocal(d){
  const y=d.getFullYear();
  const m=String(d.getMonth()+1).padStart(2,'0');
  const day=String(d.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}
/** Sugere período de fechamento conforme periodicidade do contrato da clínica. */
function suggestClosingPeriod(){
  const clinicId=document.getElementById('closeClinic')?.value||'';
  const billing=clinicId?billingForClinic(clinicId):null;
  const mode=billing?.payout?.mode||'monthly';
  const fixedDay=Math.min(28, Math.max(1, Number(billing?.payout?.fixedDay)||10));
  const now=new Date();
  const y=now.getFullYear();
  const mo=now.getMonth();
  let fromD, toD;
  if(mode==='weekly'){
    const day=(now.getDay()+6)%7; // segunda=0
    fromD=new Date(y, mo, now.getDate()-day);
    toD=new Date(fromD.getFullYear(), fromD.getMonth(), fromD.getDate()+6);
  }else if(mode==='biweekly'){
    if(now.getDate()<=15){
      fromD=new Date(y, mo, 1);
      toD=new Date(y, mo, 15);
    }else{
      fromD=new Date(y, mo, 16);
      toD=new Date(y, mo+1, 0);
    }
  }else if(mode==='fixed_day'){
    // Janela do último dia fixo até o próximo (exclusive end = dia fixo atual ou anterior)
    const thisFixed=new Date(y, mo, Math.min(fixedDay, new Date(y, mo+1, 0).getDate()));
    if(now.getDate()>=fixedDay){
      fromD=new Date(y, mo-1, Math.min(fixedDay, new Date(y, mo, 0).getDate()));
      toD=new Date(thisFixed.getFullYear(), thisFixed.getMonth(), thisFixed.getDate()-1);
    }else{
      fromD=new Date(y, mo-2, Math.min(fixedDay, new Date(y, mo-1, 0).getDate()));
      toD=new Date(y, mo-1, Math.min(fixedDay, new Date(y, mo, 0).getDate())-1);
    }
  }else{
    // monthly | after_days | custom → mês calendário
    fromD=new Date(y, mo, 1);
    toD=new Date(y, mo+1, 0);
  }
  const fromEl=document.getElementById('closeFrom');
  const toEl=document.getElementById('closeTo');
  if(fromEl) fromEl.value=isoLocal(fromD);
  if(toEl) toEl.value=isoLocal(toD);
  const btn=document.getElementById('closeSuggestBtn');
  if(btn){
    const label=window.ChevalierBilling?.payoutLabel?.(billing)||'Período sugerido';
    btn.textContent=`Usar: ${label}`;
  }
  renderClinicClosing();
}
function onClosingClinicChange(){
  fillClosingClinicOptions();
  const clinicId=document.getElementById('closeClinic')?.value||'';
  const btn=document.getElementById('closeSuggestBtn');
  if(btn){
    if(!clinicId) btn.textContent='Usar período do contrato';
    else{
      const billing=billingForClinic(clinicId);
      btn.textContent=`Usar: ${window.ChevalierBilling?.payoutLabel?.(billing)||'período'}`;
    }
  }
  if(clinicId) suggestClosingPeriod();
  else renderClinicClosing();
}
window.suggestClosingPeriod=suggestClosingPeriod;
window.onClosingClinicChange=onClosingClinicChange;

/** Demonstrativo: usa billingSnap quando existir (imutável); senão valores lançados sem recalcular contrato. */
function buildClinicClosing(clinicId, from, to){
  const rows=[];
  (state.patients||[]).forEach(p=>{
    if(p.clinicId!==clinicId) return;
    if(p.progress==='Orçamento') return;
    const d=String(p.date||'');
    if(from && d<from) return;
    if(to && d>to) return;
    const snap=p.billingSnap&&typeof p.billingSnap==='object'?p.billingSnap:null;
    const honor=snap?.netShare!=null?Number(snap.netShare):Number(p.value||0);
    const fee=snap?.cardFee!=null?Number(snap.cardFee):0;
    const reimb=snap?.reimbursement!=null?Number(snap.reimbursement):0;
    const gross=snap?.grossShare!=null?Number(snap.grossShare):(honor+fee);
    const receivable=snap?.receivable!=null?Number(snap.receivable):Number(p.value||0);
    rows.push({
      id:p.id,
      name:p.name,
      date:d,
      treatment:patientProcedureLabel(p),
      practiced:snap?.practiced!=null?Number(snap.practiced):Number(p.practicedValue||p.value||0),
      grossShare:moneyRound(gross),
      cardFee:moneyRound(fee),
      reimbursement:moneyRound(reimb),
      receivable:moneyRound(receivable),
      received:moneyRound(p.received||0),
      open:balance(p),
      status:paymentStatusOf(p),
      hasSnap:!!snap,
      ruleSource:snap?.ruleSource||snap?.ruleSnap?.ruleSource||''
    });
  });
  const totals=rows.reduce((acc,r)=>({
    practiced:acc.practiced+r.practiced,
    grossShare:acc.grossShare+r.grossShare,
    cardFee:acc.cardFee+r.cardFee,
    reimbursement:acc.reimbursement+r.reimbursement,
    receivable:acc.receivable+r.receivable,
    received:acc.received+r.received,
    open:acc.open+r.open
  }),{practiced:0,grossShare:0,cardFee:0,reimbursement:0,receivable:0,received:0,open:0});
  Object.keys(totals).forEach(k=>totals[k]=moneyRound(totals[k]));
  const billing=billingForClinic(clinicId);
  return {rows, totals, payoutLabel:window.ChevalierBilling?.payoutLabel?.(billing)||''};
}
function renderClinicClosing(){
  fillClosingClinicOptions();
  const clinicId=document.getElementById('closeClinic')?.value||'';
  const from=document.getElementById('closeFrom')?.value||'';
  const to=document.getElementById('closeTo')?.value||'';
  const box=document.getElementById('clinicClosingBox');
  const set=(id,v)=>{const el=document.getElementById(id); if(el) el.textContent=v;};
  if(!clinicId){
    set('closeKpiHonor','R$ 0'); set('closeKpiTaxa','R$ 0'); set('closeKpiReemb','R$ 0'); set('closeKpiRec','R$ 0'); set('closeKpiSaldo','R$ 0');
    if(box) box.innerHTML='<div class="empty">Selecione a clínica.</div>';
    return;
  }
  const report=buildClinicClosing(clinicId, from, to);
  set('closeKpiHonor', brl.format(report.totals.grossShare));
  set('closeKpiTaxa', brl.format(report.totals.cardFee));
  set('closeKpiReemb', brl.format(report.totals.reimbursement));
  set('closeKpiRec', brl.format(report.totals.received));
  set('closeKpiSaldo', brl.format(report.totals.open));
  if(!box) return;
  if(!report.rows.length){
    box.innerHTML='<div class="empty">Nenhum lançamento no período.</div>';
    return;
  }
  box.innerHTML=`
    <div class="card-head"><h3>${esc(clinic(clinicId).name)}</h3><div class="right"><small>${esc(report.payoutLabel||'Repasse conforme contrato')}</small></div></div>
    <div class="table-wrap"><table>
      <thead><tr><th>Data</th><th>Paciente</th><th>Tratamento</th><th>Bruto</th><th>Taxa</th><th>Reemb.</th><th>A receber</th><th>Recebido</th><th>Saldo</th><th>Status</th></tr></thead>
      <tbody>${report.rows.map(r=>`<tr>
        ${td('Data',fmtDate(r.date))}
        ${td('Paciente',`<strong>${esc(r.name)}</strong>${r.hasSnap?'':'<span class="cell-sub">sem snapshot</span>'}`)}
        ${td('Tratamento',esc(r.treatment))}
        ${td('Bruto',brl.format(r.grossShare))}
        ${td('Taxa',brl.format(r.cardFee))}
        ${td('Reemb.',brl.format(r.reimbursement))}
        ${td('A receber',brl.format(r.receivable))}
        ${td('Recebido',brl.format(r.received))}
        ${td('Saldo',brl.format(r.open))}
        ${td('Status',badge(r.status))}
      </tr>`).join('')}</tbody>
      <tfoot><tr>
        <td colspan="3"><strong>Totais</strong></td>
        <td><strong>${brl.format(report.totals.grossShare)}</strong></td>
        <td><strong>${brl.format(report.totals.cardFee)}</strong></td>
        <td><strong>${brl.format(report.totals.reimbursement)}</strong></td>
        <td><strong>${brl.format(report.totals.receivable)}</strong></td>
        <td><strong>${brl.format(report.totals.received)}</strong></td>
        <td><strong>${brl.format(report.totals.open)}</strong></td>
        <td></td>
      </tr></tfoot>
    </table></div>
    <p class="field-hint" style="padding:12px 16px">Linhas com snapshot preservam a memória de cálculo da época do lançamento. Alterar o contrato da clínica não recalcula estes valores.</p>`;
}
window.renderClinicClosing=renderClinicClosing;
/** Valor do custo nos totais: NF-e coberta por boletos conta só o saldo (evita duplicidade). */
function costEffectiveValue(c, idx){
  const L=window.ChevalierCostLink;
  if(!L) return Number(c?.value||0);
  return L.effectiveValue(c, idx||L.linkIndex(state.costs||[]));
}
function costsLinkIndex(){
  return window.ChevalierCostLink?window.ChevalierCostLink.linkIndex(state.costs||[]):new Map();
}
const COSTS_VIEW_KEY='chevalier_costs_view';
let costsOpenGroups=new Set();
function costsView(){
  try{ const v=localStorage.getItem(COSTS_VIEW_KEY); if(['compra','boletos','status'].includes(v)) return v; }catch(_){}
  return 'compra';
}
function setCostsView(v){
  try{ localStorage.setItem(COSTS_VIEW_KEY, ['compra','boletos','status'].includes(v)?v:'compra'); }catch(_){}
  renderCosts();
}
function toggleCostGroup(id){
  if(costsOpenGroups.has(id)) costsOpenGroups.delete(id); else costsOpenGroups.add(id);
  renderCosts();
}
window.setCostsView=setCostsView;
window.toggleCostGroup=toggleCostGroup;
function costActionsHtml(c,extra='',opts={}){
  const pay=opts.noPay?'':`<button class="btn small" onclick="toggleCost('${c.id}')">${c.status==='PAGO'?'Reabrir':'Pagar'}</button>`;
  return `<td class="actions-cell"><div class="row-actions">${extra}${pay}<button class="btn small" onclick="openCostModal('${c.id}')">Editar</button><button class="btn small danger" onclick="deleteCost('${c.id}')">Excluir</button></div></td>`;
}
/** Linha de um boleto/custo comum (sem NF ou dentro do grupo da NF). */
function costRowHtml(c,opts={}){
  const L=window.ChevalierCostLink;
  const isBol=L?.isBoletoCost(c);
  const subParts=[c.installment?`Parcela ${c.installment}`:'',c.boletoLine?'Boleto escaneado':''];
  if(opts.showNf && c.nfeCostId){
    const nf=state.costs.find(x=>x.id===c.nfeCostId);
    subParts.push(`Compra: ${(nf?nf.desc:(c.nfeLabel||'NF-e'))}`);
  }
  const linkBtn=isBol&&!opts.child?`<button class="btn small" onclick="openBoletoLinkModal('${c.id}')">${c.nfeCostId?'NF-e':'Vincular NF'}</button>`:'';
  const sub=subParts.filter(Boolean).join(' · ');
  return `<tr class="${opts.child?'cost-child':''}">${td('Descrição',`<strong>${esc(c.desc)}</strong>${sub?`<span class="cell-sub">${esc(sub)}</span>`:''}`)}${td('Tipo',esc(c.type))}${td('Centro',esc(c.center))}${td('Data',fmtDate(c.date))}${td('Vencimento',fmtDate(c.due))}${td('Forma pg.',esc(c.method))}${td('Valor',brl.format(c.value))}${td('Status',badge(c.status))}${costActionsHtml(c,linkBtn)}</tr>`;
}
/** Cabeçalho da compra (NF): total, parcelas lançadas, pago e em aberto. */
function costNfGroupHtml(nf,idx){
  const L=window.ChevalierCostLink;
  const boletos=L.linkedBoletos(nf,state.costs).slice().sort((a,b)=>String(a.due||'').localeCompare(String(b.due||'')));
  const covered=boletos.reduce((s,b)=>s+Number(b.value||0),0);
  const paid=boletos.filter(b=>b.status==='PAGO').reduce((s,b)=>s+Number(b.value||0),0);
  const rem=L.remainingOf(nf,idx);
  const ofN=boletos.map(b=>L.parseInstallment(b.installment)?.of||0).reduce((m,x)=>Math.max(m,x),0);
  const open=costsOpenGroups.has(nf.id);
  const pctPaid=Number(nf.value||0)>0?Math.min(100,Math.round(paid/Number(nf.value)*100)):0;
  let status, sub;
  if(!boletos.length){
    status='<span class="badge b-amber">Sem boletos</span>';
    sub='Nenhum boleto vinculado ainda · a NF não entra nos custos';
  }else{
    const parcelas=ofN?`${boletos.length} de ${ofN} parcelas`:`${boletos.length} boleto(s)`;
    sub=`${parcelas} · pago ${brl.format(paid)} · em aberto ${brl.format(covered-paid)}${rem>0.01?` · sem boleto ${brl.format(rem)}`:''}`;
    status=paid>=Number(nf.value||0)-0.01?'<span class="badge b-green">Quitada</span>':(rem>0.01?'<span class="badge b-amber">Boletos parciais</span>':'<span class="badge b-blue">Em boletos</span>');
  }
  const nextDue=boletos.find(b=>b.status!=='PAGO')?.due||'';
  const title=boletos.length
    ?`<button type="button" class="cost-toggle" onclick="toggleCostGroup('${nf.id}')" aria-expanded="${open}"><span class="cost-caret" aria-hidden="true">▸</span><strong>${esc(nf.desc)}</strong></button>`
    :`<strong>${esc(nf.desc)}</strong>`;
  const head=`<tr class="cost-group-head${open?' is-open':''}">${td('Compra',`${title}<span class="cell-sub">${esc(sub)}${boletos.length?`<span class="cost-progress" title="${pctPaid}% pago"><i style="width:${pctPaid}%"></i></span>`:''}</span>`)}${td('Tipo',esc(nf.type))}${td('Centro',esc(nf.center))}${td('Emissão',fmtDate(nf.date))}${td('Próx. venc.',nextDue?fmtDate(nextDue):'—')}${td('Forma pg.','—')}${td('Total',brl.format(nf.value))}${td('Status',status)}${costActionsHtml(nf,`<button class="btn small" onclick="openNfeLinkModal('${nf.id}')">${boletos.length?'Boletos':'Vincular boletos'}</button>`,{noPay:true})}</tr>`;
  const kids=open?boletos.map(b=>costRowHtml(b,{child:true})).join(''):'';
  return head+kids;
}
function renderCosts(){
  const L=window.ChevalierCostLink;
  const idx=costsLinkIndex();
  const ev=c=>costEffectiveValue(c,idx);
  const total=state.costs.reduce((s,c)=>s+ev(c),0), paid=state.costs.filter(c=>c.status==='PAGO').reduce((s,c)=>s+ev(c),0);
  const cats={};state.costs.forEach(c=>cats[c.type]=(cats[c.type]||0)+ev(c));const largest=Object.entries(cats).sort((a,b)=>b[1]-a[1])[0]?.[0]||'—';
  document.getElementById('costTotal').textContent=brl.format(total);document.getElementById('costPaid').textContent=brl.format(paid);document.getElementById('costOpen').textContent=brl.format(total-paid);document.getElementById('costLargest').textContent=largest;
  const pending=L?L.reconcileAll(state).length:0;
  const recBtn=document.getElementById('costReconcileBtn');
  if(recBtn) recBtn.textContent=pending?`⇄ Conciliar NF × boletos (${pending})`:'⇄ Conciliar NF × boletos';
  const view=costsView();
  document.querySelectorAll('[data-cview]').forEach(b=>{ const on=b.dataset.cview===view; b.classList.toggle('active',on); b.setAttribute('aria-selected',String(on)); });
  const hint=document.getElementById('costsViewHint');
  const tbody=document.getElementById('costsTable');
  if(!L){ tbody.innerHTML=state.costs.map(c=>costRowHtml(c)).join(''); return; }
  const section=t=>`<tr class="cost-section"><td colspan="9">${esc(t)}</td></tr>`;
  const payables=state.costs.filter(c=>!L.isNfeCost(c));
  const byDue=(x,y)=>String(x.due||'').localeCompare(String(y.due||''));
  if(view==='boletos'){
    // só o que se paga, por vencimento (em aberto primeiro). A NF não aparece: ela só agrupa.
    const rows=payables.slice().sort((x,y)=>((x.status==='PAGO')-(y.status==='PAGO'))||byDue(x,y));
    if(hint) hint.textContent='Pagamentos em ordem de vencimento. A NF-e não aparece aqui: ela só agrupa os boletos.';
    tbody.innerHTML=rows.length?rows.map(c=>costRowHtml(c,{showNf:true})).join(''):`<tr><td colspan="9"><div class="empty">Nenhum boleto ou custo lançado.</div></td></tr>`;
    return;
  }
  if(view==='status'){
    const today=todayISO();
    const in7=addDays(7);
    const groups=[
      {key:'late',title:'Atrasados',test:c=>c.status!=='PAGO'&&c.due&&c.due<today},
      {key:'week',title:'Vencem em até 7 dias',test:c=>c.status!=='PAGO'&&c.due&&c.due>=today&&c.due<=in7},
      {key:'open',title:'A pagar',test:c=>c.status!=='PAGO'},
      {key:'paid',title:'Pagos',test:c=>c.status==='PAGO'},
    ];
    const used=new Set();
    let html='';
    groups.forEach(g=>{
      const list=payables.filter(c=>!used.has(c.id)&&g.test(c)).sort(g.key==='paid'?(x,y)=>byDue(y,x):byDue);
      list.forEach(c=>used.add(c.id));
      if(!list.length) return;
      const sum=list.reduce((t,c)=>t+Number(c.value||0),0);
      html+=`<tr class="cost-section cost-status-${g.key}"><td colspan="9">${esc(g.title)} · ${list.length} · ${brl.format(sum)}</td></tr>`+list.map(c=>costRowHtml(c,{showNf:true})).join('');
    });
    if(hint) hint.textContent='Agrupado por situação do pagamento. A NF-e não entra: ela só agrupa os boletos.';
    tbody.innerHTML=html||`<tr><td colspan="9"><div class="empty">Nenhum boleto ou custo lançado.</div></td></tr>`;
    return;
  }
  // Por compra: NF como grupo (boletos dentro), depois boletos e custos sem NF
  const nfs=state.costs.filter(c=>L.isNfeCost(c)).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
  const loose=state.costs.filter(c=>!L.isNfeCost(c) && !(c.nfeCostId && nfs.some(n=>n.id===c.nfeCostId)));
  const looseBol=loose.filter(c=>L.isBoletoCost(c)).sort((a,b)=>String(a.due||'').localeCompare(String(b.due||'')));
  const others=loose.filter(c=>!L.isBoletoCost(c));
  if(hint) hint.textContent=nfs.length?'Clique na compra para ver as parcelas. A NF-e só agrupa: o custo são os boletos.':'';
  let html='';
  if(nfs.length) html+=section(`Compras com NF-e (${nfs.length})`)+nfs.map(nf=>costNfGroupHtml(nf,idx)).join('');
  if(looseBol.length) html+=section(`Boletos sem NF-e (${looseBol.length})`)+looseBol.map(c=>costRowHtml(c)).join('');
  if(others.length) html+=section(`Outros custos (${others.length})`)+others.map(c=>costRowHtml(c)).join('');
  tbody.innerHTML=html||`<tr><td colspan="9"><div class="empty">Nenhum custo lançado.</div></td></tr>`;
}
function linkReasonHtml(x){
  return x?.reasons?.length?`<span class="cell-sub">${esc(x.reasons.join(' · '))}</span>`:'';
}
/** NF-e → marcar os boletos que a pagam (sugestão pré-marcada). */
function openNfeLinkModal(nfId){
  const L=window.ChevalierCostLink; if(!L) return toast('Módulo de vínculo indisponível. Recarregue a página.');
  const nf=state.costs.find(c=>c.id===nfId); if(!nf) return;
  const sug=L.suggestBoletosForNfe(nf,state);
  const linked=L.linkedBoletos(nf,state.costs);
  const ctxScores=new Map(sug.candidates.map(x=>[x.b.id,x]));
  const others=state.costs.filter(c=>L.isBoletoCost(c) && !c.nfeCostId && !ctxScores.has(c.id));
  const rows=[...linked.map(b=>({b,checked:true,info:L.scorePair(b,nf,{costs:state.costs,nfImports:state.nfImports,aliases:state.settings?.supplierAliases})})),
    ...sug.candidates.map(x=>({b:x.b,checked:sug.ids.includes(x.b.id),info:x})),
    ...others.map(b=>({b,checked:false,info:null}))];
  const supplier=L.nfeSupplierOf(nf,state.nfImports);
  openModal('Boletos desta NF-e',`
    <div class="card" style="padding:12px;margin-bottom:12px"><strong>${esc(nf.desc)}</strong>
      <div class="cell-sub">${esc(supplier||'')} · emissão ${fmtDate(nf.date)} · total ${brl.format(nf.value||0)}</div>
      <p class="field-hint" style="margin:8px 0 0">Marque os boletos que pagam esta nota. A NF só agrupa; o custo são os boletos, com os vencimentos reais.${sug.exact?' <strong>Sugestão: os boletos marcados fecham o total.</strong>':''}</p>
    </div>
    ${rows.length?`<div class="table-wrap"><table>
      <thead><tr><th></th><th>Boleto</th><th>Vencimento</th><th>Parcela</th><th>Valor</th></tr></thead>
      <tbody>${rows.map(r=>`<tr>
        <td><input type="checkbox" class="nfl-sel" value="${r.b.id}" data-v="${Number(r.b.value||0)}" ${r.checked?'checked':''}></td>
        <td><strong>${esc(r.b.desc)}</strong>${linkReasonHtml(r.info)}</td>
        <td>${fmtDate(r.b.due)}</td><td>${esc(r.b.installment||'—')}</td><td>${brl.format(r.b.value||0)}</td>
      </tr>`).join('')}</tbody></table></div>`:`<div class="empty">Nenhum boleto sem vínculo em Custos. Escaneie os boletos desta nota e vincule ao lançar.</div>`}
    <div class="receive-preview" id="nflSum" style="margin-top:12px"></div>
  `,()=>{
    const chosen=new Set([...document.querySelectorAll('.nfl-sel:checked')].map(x=>x.value));
    linked.forEach(b=>{ if(!chosen.has(b.id)) L.setLink(state,b.id,''); });
    chosen.forEach(id=>L.setLink(state,id,nf.id));
    if(chosen.size) nf.awaitingBoletos=false;
    save();closeModal();renderAll();
    const rem=L.remainingOf(nf,L.linkIndex(state.costs));
    toast(chosen.size?(rem<=0.01?'Todos os boletos da compra vinculados.':`Boletos vinculados. Faltam ${brl.format(rem)} desta compra sem boleto.`):'Vínculos removidos.');
  });
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  document.getElementById('modalSave').textContent='Salvar vínculo';
  const refresh=()=>{
    const sum=[...document.querySelectorAll('.nfl-sel:checked')].reduce((s,x)=>s+Number(x.dataset.v||0),0);
    const diff=moneyRound(Number(nf.value||0)-sum);
    const box=document.getElementById('nflSum'); if(!box) return;
    box.innerHTML=`<div class="receive-preview-grid">
      <div><small>Boletos marcados</small><strong>${brl.format(sum)}</strong></div>
      <div><small>Total da NF</small><strong>${brl.format(nf.value||0)}</strong></div>
      <div><small>${diff>=0?'Falta':'Passou'}</small><strong class="${Math.abs(diff)<=0.05?'ok':'warn'}">${Math.abs(diff)<=0.05?'Fechado':brl.format(Math.abs(diff))}</strong></div>
    </div>`;
  };
  document.querySelectorAll('.nfl-sel').forEach(x=>x.addEventListener('change',refresh));
  refresh();
}
/** Boleto → escolher a NF-e que ele paga. */
function openBoletoLinkModal(boletoId){
  const L=window.ChevalierCostLink; if(!L) return toast('Módulo de vínculo indisponível. Recarregue a página.');
  const b=state.costs.find(c=>c.id===boletoId); if(!b) return;
  const sug=L.suggestNfeForBoleto(b,state);
  const best=b.nfeCostId||(sug[0]&&sug[0].score>=45?sug[0].nf.id:'');
  openModal('NF-e deste boleto',`
    <div class="card" style="padding:12px;margin-bottom:12px"><strong>${esc(b.desc)}</strong>
      <div class="cell-sub">${brl.format(b.value||0)} · venc. ${fmtDate(b.due)}${b.installment?` · parcela ${esc(b.installment)}`:''}</div></div>
    <div class="field full"><label>Esta compra é da NF-e</label>
      <select id="blNf" class="select"><option value="">— Sem NF-e (custo independente) —</option>${nfeOptionsHtml(sug,best)}</select>
      <p class="field-hint" id="blWhy"></p></div>
  `,()=>{
    const nfId=getv('blNf');
    L.setLink(state,b.id,nfId);
    const nf=state.costs.find(c=>c.id===nfId); if(nf) nf.awaitingBoletos=false;
    save();closeModal();renderAll();
    toast(nfId?'Boleto vinculado à NF-e: sem duplicidade em Custos.':'Boleto sem vínculo de NF-e.');
  });
  const why=()=>{ const x=sug.find(s=>s.nf.id===getv('blNf')); const el=document.getElementById('blWhy'); if(el) el.textContent=x?.reasons?.length?('Correlação: '+x.reasons.join(' · ')):''; };
  document.getElementById('blNf')?.addEventListener('change',why); why();
}
function nfeOptionsHtml(sug,selectedId){
  const L=window.ChevalierCostLink;
  const idx=costsLinkIndex();
  const seen=new Set(sug.map(x=>x.nf.id));
  const rest=state.costs.filter(c=>L.isNfeCost(c)&&!seen.has(c.id)&&c.id===selectedId);
  return [...sug.map(x=>x.nf),...rest].map(nf=>{
    const rem=L.remainingOf(nf,idx);
    return `<option value="${nf.id}" ${nf.id===selectedId?'selected':''}>${esc(nf.desc)} · ${fmtDate(nf.date)} · falta ${brl.format(rem)} de ${brl.format(nf.value||0)}</option>`;
  }).join('');
}
/** Proposta automática para todas as NFs em aberto. */
function openCostReconcileModal(){
  const L=window.ChevalierCostLink; if(!L) return toast('Módulo de vínculo indisponível. Recarregue a página.');
  const plan=L.reconcileAll(state);
  const nfsOpen=state.costs.filter(c=>L.isNfeCost(c)&&L.remainingOf(c,costsLinkIndex())>0.01);
  const byId=id=>state.costs.find(c=>c.id===id)||{};
  openModal('Conciliar NF-e × boletos',`
    <p class="field-hint" style="margin-top:0">A NF-e agrupa os boletos da compra (ela não entra nos custos). Vincule cada boleto à sua NF para ver a compra completa. A correlação usa fornecedor (e apelidos aprendidos), valor das parcelas, parcela informada no boleto e datas. Confira antes de aplicar.</p>
    ${plan.length?plan.map((p,i)=>{const nf=byId(p.nfId);return `<div class="card" style="padding:12px;margin:10px 0">
      <label style="display:flex;gap:10px;align-items:flex-start;cursor:pointer"><input type="checkbox" class="rc-sel" value="${i}" checked style="margin-top:3px">
      <span><strong>${esc(nf.desc)}</strong> · ${brl.format(nf.value||0)}<span class="cell-sub">${p.exact?'Fecha o total':'Parcial'}: ${p.boletoIds.length} boleto(s) somando ${brl.format(p.sum)}${p.exact?'':` (falta ${brl.format(Math.max(0,p.remaining-p.sum))})`}</span>
      <span class="cell-sub">${p.boletoIds.map(id=>{const b=byId(id);return `${esc(b.desc)} ${brl.format(b.value||0)} venc. ${fmtDate(b.due)}`;}).join(' · ')}</span></span></label></div>`;}).join(''):`<div class="empty">Nenhuma correlação automática encontrada.${nfsOpen.length?` Há ${nfsOpen.length} NF-e em aberto: use “Vincular boletos” na linha da nota para escolher manualmente.`:''}</div>`}
  `,()=>{
    const sel=[...document.querySelectorAll('.rc-sel:checked')].map(x=>plan[Number(x.value)]).filter(Boolean);
    if(!sel.length){ closeModal(); return; }
    sel.forEach(p=>{ p.boletoIds.forEach(id=>L.setLink(state,id,p.nfId)); const nf=byId(p.nfId); if(nf) nf.awaitingBoletos=false; });
    save();closeModal();renderAll();
    toast(`${sel.length} NF-e conciliada(s) com os boletos.`);
  });
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  document.getElementById('modalSave').textContent=plan.length?'Aplicar vínculos':'Fechar';
}
window.openNfeLinkModal=openNfeLinkModal;
/** Ficha da compra (NF-e): não é custo; agrupa os boletos e registra a entrada no estoque. */
function openNfeRecordModal(nfId){
  const L=window.ChevalierCostLink; if(!L) return;
  const nf=state.costs.find(c=>c.id===nfId); if(!nf) return;
  const pays=L.linkedBoletos(nf,state.costs).slice().sort((a,b)=>String(a.due||'').localeCompare(String(b.due||'')));
  const rem=L.remainingOf(nf,costsLinkIndex());
  const supplier=L.nfeSupplierOf(nf,state.nfImports);
  const imp=(state.nfImports||[]).find(n=>(nf.nfeKey&&n.key===nf.nfeKey)||(L.nfeNumberOf(nf)&&String(n.number)===L.nfeNumberOf(nf)));
  openModal('Compra — NF-e',`
    <p class="field-hint" style="margin-top:0">A NF-e não é um custo: ela agrupa os boletos desta compra e registra a entrada dos itens no estoque. Os valores a pagar ficam nos boletos.</p>
    <div class="form-grid">
      <div class="field full"><label>Descrição</label><input id="nfrDesc" class="input" value="${esc(nf.desc||'')}"></div>
      <div class="field"><label>Fornecedor</label><input id="nfrSupplier" class="input" value="${esc(supplier||'')}"></div>
      <div class="field"><label>Emissão</label><input id="nfrDate" type="date" class="input" value="${esc(nf.date||'')}"></div>
      <div class="field"><label>Valor total da nota</label><input id="nfrValue" type="number" step="0.01" class="input" value="${nf.value??''}"></div>
      <div class="field"><label>Itens no estoque</label><input class="input" value="${imp?`${imp.items||0} item(ns)`:'—'}" disabled></div>
      ${nf.nfeKey?`<div class="field full"><label>Chave de acesso</label><input class="input" value="${esc(nf.nfeKey)}" disabled></div>`:''}
    </div>
    <h3 class="section-title" style="margin-top:14px">Boletos / pagamentos desta compra</h3>
    ${pays.length?`<div class="table-wrap"><table><thead><tr><th>Pagamento</th><th>Vencimento</th><th>Parcela</th><th>Valor</th><th>Status</th></tr></thead><tbody>${pays.map(b=>`<tr>${td('Pagamento',esc(b.desc))}${td('Vencimento',fmtDate(b.due))}${td('Parcela',esc(b.installment||'—'))}${td('Valor',brl.format(b.value||0))}${td('Status',badge(b.status))}</tr>`).join('')}</tbody></table></div>`:`<div class="empty">Nenhum boleto vinculado ainda.</div>`}
    <p class="field-hint">${rem>0.01?`Sem boleto: ${brl.format(rem)} de ${brl.format(nf.value||0)}.`:'Toda a compra está em boletos/pagamentos.'}</p>
    <div class="row-actions" style="margin-top:8px">
      <button type="button" class="btn small" onclick="closeModal();openNfeLinkModal('${nf.id}')">Vincular boletos</button>
      ${rem>0.01?`<button type="button" class="btn small" onclick="addNfeCashPayment('${nf.id}')">Lançar pagamento à vista (${brl.format(rem)})</button>`:''}
    </div>
  `,()=>{
    nf.desc=getv('nfrDesc').trim()||nf.desc;
    nf.nfeSupplier=getv('nfrSupplier').trim();
    nf.date=getv('nfrDate')||nf.date;
    nf.due=nf.date;
    const v=num('nfrValue'); if(v>0) nf.value=v;
    nf.kind='nfe';
    save();closeModal();renderAll();toast('Compra (NF-e) atualizada.');
  });
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
}
/** Compra paga à vista: lança o pagamento (custo PAGO) ligado à NF. */
function addNfeCashPayment(nfId){
  const L=window.ChevalierCostLink;
  const nf=state.costs.find(c=>c.id===nfId); if(!nf||!L) return;
  const rem=L.remainingOf(nf,costsLinkIndex()); if(rem<=0.01) return toast('A compra já está toda em pagamentos.');
  state.costs.unshift({id:uid(),desc:`Pagamento ${nf.desc}`,type:nf.type||'INSUMOS',center:'Geral',date:todayISO(),due:todayISO(),method:'PIX',value:rem,status:'PAGO',installment:'',boletoLine:'',nfeCostId:nf.id,nfeLabel:nf.desc});
  nf.awaitingBoletos=false;
  save();closeModal();renderAll();toast(`Pagamento à vista de ${brl.format(rem)} lançado em Custos.`);
}
window.openNfeRecordModal=openNfeRecordModal;
window.addNfeCashPayment=addNfeCashPayment;
window.openBoletoLinkModal=openBoletoLinkModal;
window.openCostReconcileModal=openCostReconcileModal;
function renderPayroll(){
  document.getElementById('payrollTable').innerHTML=state.payroll.map(f=>`<tr>${td('Profissional',`<strong>${esc(f.name)}</strong>`)}${td('Tipo',esc(f.type))}${td('Competência',esc(f.period))}${td('Centro',esc(f.center))}${td('Valor',brl.format(f.value))}${td('Status',badge(f.status))}<td class="actions-cell">${acts(`openPayrollModal('${f.id}')`,`deletePayroll('${f.id}')`)}</td></tr>`).join('');
  const total=state.payroll.reduce((s,f)=>s+Number(f.value||0),0), paid=state.payroll.filter(f=>f.status==='Pago').reduce((s,f)=>s+Number(f.value||0),0);
  document.getElementById('payrollSummary').innerHTML=`<div class="report-grid" style="grid-template-columns:1fr 1fr"><div class="report-tile"><small>Total da competência</small><strong>${brl.format(total)}</strong></div><div class="report-tile"><small>Em aberto</small><strong>${brl.format(total-paid)}</strong></div></div><div style="margin-top:18px;font-size:11px;color:var(--muted);line-height:1.6">A etapa seguinte poderá ratear folha por centro de custo e relacionar remuneração variável diretamente à produção de cada profissional.</div>`;
}
function renderReports(){
  const clinics=state.clinics.map(c=>{const a=state.patients.filter(p=>p.clinicId===c.id),r=a.reduce((s,p)=>s+p.value,0),co=a.reduce((s,p)=>s+patientCost(p),0);return {name:c.name,revenue:r,cost:co,profit:r-co,margin:pct(r-co,r)}}).sort((a,b)=>b.margin-a.margin);
  const procMap={};
  state.patients.forEach(p=>{
    const lines=patientLines(p);
    const list=lines.length?lines:[{procedureId:p.procedureId,qty:1}];
    const shareV=Number(p.value||0)/list.length;
    const shareC=patientCost(p)/list.length;
    list.forEach(l=>{
      const id=l.procedureId; if(!id) return;
      if(!procMap[id]) procMap[id]={id,name:procedure(id).name,revenue:0,cost:0,cases:0};
      procMap[id].revenue+=shareV; procMap[id].cost+=shareC; procMap[id].cases+=1;
    });
  });
  const procs=Object.values(procMap).map(x=>({...x,profit:x.revenue-x.cost,margin:pct(x.revenue-x.cost,x.revenue)})).sort((a,b)=>b.profit-a.profit);
  const total=state.patients.reduce((s,p)=>s+p.value,0), costs=state.patients.reduce((s,p)=>s+patientCost(p),0);
  document.getElementById('reportBestClinic').textContent=clinics[0]?.name||'—';document.getElementById('reportBestProcedure').textContent=procs[0]?.name||'—';document.getElementById('reportTicket').textContent=brl.format(state.patients.length?total/state.patients.length:0);document.getElementById('reportAvgCost').textContent=brl.format(state.patients.length?costs/state.patients.length:0);
  document.getElementById('reportClinics').innerHTML=clinics.map(x=>`<div style="margin-bottom:15px"><div style="display:flex;justify-content:space-between;font-size:10px;margin-bottom:6px"><span>${esc(x.name)}</span><strong>${x.margin}% · ${brl.format(x.profit)}</strong></div><div class="progress"><span style="width:${Math.max(0,Math.min(100,x.margin))}%"></span></div></div>`).join('');
  const max=Math.max(1,...procs.map(x=>x.profit));document.getElementById('reportProcedures').innerHTML=procs.map(x=>`<div style="margin-bottom:15px"><div style="display:flex;justify-content:space-between;font-size:10px;margin-bottom:6px"><span>${esc(x.name)}</span><strong>${brl.format(x.profit)}</strong></div><div class="progress"><span style="width:${Math.max(0,x.profit/max*100)}%"></span></div></div>`).join('');
}
function renderMaterials(){
  document.getElementById('materialsTable').innerHTML=state.materials.map(m=>`<tr>${td('Material',`<strong>${esc(m.name)}</strong>`)}${td('Código de barras',esc(m.barcode||'—'))}${td('Marca',esc(m.brand))}${td('Tipo',esc(m.type))}${td('Fornecedor',esc(m.supplier))}${td('Embalagem',esc(m.pack))}${td('Preço',brl.format(m.price))}${td('Custo unit.',`<strong>${brl.format(m.unitCost)}</strong>`)}${td('Atualizado',fmtDate(m.updated))}<td class="actions-cell">${acts(`openMaterialModal('${m.id}')`,`deleteMaterial('${m.id}')`)}</td></tr>`).join('');
}
function renderStock(){
  ensureStockCollections();
  const val=state.materials.reduce((s,m)=>s+m.stock*m.unitCost,0), low=state.materials.filter(m=>m.stock<=m.min);
  document.getElementById('stockValue').textContent=brl.format(val);document.getElementById('stockLow').textContent=low.length;document.getElementById('stockItems').textContent=state.materials.length;
  const nfeCountEl=document.getElementById('stockNfeCount');
  if(nfeCountEl) nfeCountEl.textContent=String((state.nfImports||[]).length);
  const nfeBody=document.getElementById('nfeImportsTable');
  if(nfeBody){
    const rows=(state.nfImports||[]).slice(0,12);
    nfeBody.innerHTML=rows.map(n=>`<tr>
      ${td('Data',esc((n.date||String(n.at||'')).slice(0,10)))}
      ${td('NF',esc(n.number||n.key||'—'))}
      ${td('Fornecedor',esc(n.supplier||'—'))}
      ${td('Itens',String(n.items||0))}
      ${td('Total NF',brl.format(n.total||0))}
    </tr>`).join('')||'<tr><td colspan="5"><div class="empty">Nenhuma NF-e importada ainda. Use “Importar NF-e” para dar entrada no estoque.</div></td></tr>';
  }
  document.getElementById('stockTable').innerHTML=state.materials.map(m=>{
    const gate=isGatedStockMaterial(m);
    const gateBadge=gate?` <span class="badge b-amber">${esc((window.ChevalierNfe&&ChevalierNfe.classifyMaterial(m))||'estoque')}</span>`:'';
    return `<tr>${td('Item',`<strong>${esc(m.name)}</strong>${gateBadge}`)}${td('Marca',esc(m.brand))}${td('Tipo',esc(m.type))}${td('Atual',String(m.stock))}${td('Mínimo',String(m.min))}${td('Custo unit.',brl.format(m.unitCost))}${td('Valor',brl.format(m.stock*m.unitCost))}${td('Status',m.stock<=m.min?'<span class="badge b-red">Reposição</span>':'<span class="badge b-green">OK</span>')}<td class="actions-cell">${acts(`openMaterialModal('${m.id}')`,`deleteMaterial('${m.id}')`)}</td></tr>`;
  }).join('');
}
function renderAll(){
  ensureSettings();
  document.body.classList.toggle('stock-off', !stockEnabled());
  ensureProstheses();
  try{
    if(window.ChevalierPlan){ChevalierPlan.ensureCollections();ChevalierPlan.seedDefaults();ChevalierPlan.bindUi();}
  }catch(e){ console.warn('ChevalierPlan init', e); }
  renderDashboard();renderPatients();renderClinics();renderProcedures();renderOrcamento();renderService();renderPrivate();renderTrabalhos();renderLab();renderEntregas();renderTimeline();renderReceivables();renderCosts();renderProvisions();if(typeof renderComponents==='function'){try{renderComponents();}catch(e){console.warn('componentes',e);}}if(typeof renderAgenda==='function'){try{renderAgenda();}catch(e){console.warn('agenda',e);}}renderPayroll();renderReports();renderMaterials();renderStock();renderBanco();renderSettings();
  try{
    if(window.ChevalierPlan){ChevalierPlan.renderCalendario();ChevalierPlan.renderPlanejamento();}
  }catch(e){ console.warn('ChevalierPlan render', e); }
  updateNotifBadge();
  syncMobileNav();
}

function syncMobileNav(page){
  const cur=page||document.querySelector('.page.active')?.id?.replace(/^page-/,'')||'dashboard';
  document.querySelectorAll('.mb-nav-btn[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===cur));
}

/** Módulos do sidebar (Fase 1). Só páginas/ações já existentes — sem botões ornamentais. */
const NAV_GROUP_PAGES={
  inicio:['dashboard'],
  pacientes:['pacientes'],
  agenda:['agenda','calendario','planejamento'],
  tratamentos:['orcamento','planejamento','particular','prestacao'],
  protese:['trabalhos','protese','componentes','entregas','timeline','consulta'],
  financeiro:['relatorios','recebiveis','custos','provisoes','prestacao','folha'],
  materiais:['estoque','materiais','banco','procedimentos'],
  gestao:['clinicas','relatorios','config']
};
const PAGE_META={
  dashboard:{module:'Início',title:'Dashboard'},
  pacientes:{module:'Pacientes',title:'Todos os pacientes'},
  agenda:{module:'Agenda',title:'Agenda clínica'},
  calendario:{module:'Agenda',title:'Calendário de lembretes'},
  planejamento:{module:'Agenda',title:'Lembretes e planejamento'},
  orcamento:{module:'Tratamentos',title:'Orçamentos'},
  particular:{module:'Tratamentos',title:'Atendimentos particulares'},
  prestacao:{module:'Tratamentos',title:'Prestação de serviços'},
  trabalhos:{module:'Prótese',title:'Trabalhos'},
  protese:{module:'Prótese',title:'Fluxo de produção'},
  componentes:{module:'Prótese',title:'Componentes de implante'},
  entregas:{module:'Prótese',title:'Entregas'},
  timeline:{module:'Prótese',title:'Timeline'},
  consulta:{module:'Prótese',title:'Consulta por código'},
  recebiveis:{module:'Financeiro',title:'Recebíveis e baixas'},
  custos:{module:'Financeiro',title:'Contas a pagar'},
  provisoes:{module:'Financeiro',title:'Provisões e fluxo de caixa'},
  folha:{module:'Financeiro',title:'Folha de pagamento'},
  relatorios:{module:'Financeiro',title:'Visão financeira'},
  materiais:{module:'Materiais',title:'Catálogo de materiais'},
  estoque:{module:'Materiais',title:'Estoque'},
  banco:{module:'Materiais',title:'Banco de custos'},
  procedimentos:{module:'Materiais',title:'Procedimentos'},
  clinicas:{module:'Gestão',title:'Clínicas parceiras'},
  config:{module:'Gestão',title:'Configurações'}
};
const NAV_GROUP_LABELS={
  inicio:'Início',pacientes:'Pacientes',agenda:'Agenda',tratamentos:'Tratamentos',
  protese:'Prótese',financeiro:'Financeiro',materiais:'Materiais',gestao:'Gestão'
};
function loadNavGroupState(){
  try{return JSON.parse(localStorage.getItem('chevalier_nav_groups_v2')||'{}')||{}}catch(e){return {}}
}
function saveNavGroupState(map){
  try{localStorage.setItem('chevalier_nav_groups_v2',JSON.stringify(map))}catch(e){}
}
function isSidebarCompact(){
  return document.documentElement.classList.contains('sidebar-compact');
}
function setSidebarCompact(on){
  document.documentElement.classList.toggle('sidebar-compact', !!on);
  const btn=document.getElementById('sidebarCompactBtn');
  if(btn){
    btn.setAttribute('aria-pressed', on?'true':'false');
    btn.title=on?'Expandir menu':'Recolher menu';
    btn.setAttribute('aria-label', on?'Expandir menu':'Recolher menu');
    const mark=btn.querySelector('span');
    if(mark) mark.textContent=on?'›':'‹';
  }
  try{localStorage.setItem('chevalier_sidebar_compact', on?'1':'0')}catch(e){}
  if(!on) closeNavFlyout();
}
function toggleSidebarCompact(){
  setSidebarCompact(!isSidebarCompact());
}
window.toggleSidebarCompact=toggleSidebarCompact;

function setNavGroupCollapsed(groupEl, collapsed){
  if(!groupEl) return;
  groupEl.classList.toggle('is-collapsed', !!collapsed);
  const btn=groupEl.querySelector('.nav-label');
  if(btn) btn.setAttribute('aria-expanded', collapsed?'false':'true');
}
function persistAllNavGroups(){
  const map={};
  document.querySelectorAll('.nav-group[data-nav-group]').forEach(g=>{
    map[g.dataset.navGroup]=g.classList.contains('is-collapsed');
  });
  saveNavGroupState(map);
}
function collapseOtherNavGroups(exceptEl){
  document.querySelectorAll('.nav-group[data-nav-group]').forEach(g=>{
    if(g!==exceptEl) setNavGroupCollapsed(g, true);
  });
}
function closeNavFlyout(){
  document.querySelectorAll('.nav-group.is-flyout-open').forEach(g=>g.classList.remove('is-flyout-open'));
}
function toggleNavGroup(btn){
  const group=btn?.closest('.nav-group');
  if(!group) return;
  const compact=isSidebarCompact();
  if(compact){
    const open=!group.classList.contains('is-flyout-open');
    closeNavFlyout();
    if(open){
      group.classList.add('is-flyout-open');
      setNavGroupCollapsed(group, false);
    }
    return;
  }
  const willCollapse=!group.classList.contains('is-collapsed');
  if(!willCollapse){
    // Abrir este e recolher os demais (accordion)
    collapseOtherNavGroups(group);
    setNavGroupCollapsed(group, false);
  }else{
    setNavGroupCollapsed(group, true);
  }
  persistAllNavGroups();
}
function expandNavGroupForPage(page, preferGroupKey){
  let key=preferGroupKey;
  if(!key || !NAV_GROUP_PAGES[key]){
    const entry=Object.entries(NAV_GROUP_PAGES).find(([,pages])=>pages.includes(page));
    key=entry?.[0];
  }
  if(!key) return;
  const group=document.querySelector(`.nav-group[data-nav-group="${key}"]`);
  if(!group) return;
  if(!isSidebarCompact()){
    collapseOtherNavGroups(group);
    setNavGroupCollapsed(group, false);
    persistAllNavGroups();
  }else{
    setNavGroupCollapsed(group, false);
  }
}
function updateBreadcrumb(page){
  const box=document.getElementById('pageBreadcrumb');
  if(!box) return;
  const meta=PAGE_META[page]||{module:'Início',title:page};
  const moduleKey=Object.entries(NAV_GROUP_PAGES).find(([,pages])=>pages.includes(page))?.[0];
  const moduleLabel=meta.module||NAV_GROUP_LABELS[moduleKey]||'Início';
  box.innerHTML=`<ol class="breadcrumb-list">
    <li><button type="button" class="breadcrumb-link" onclick="go('dashboard')">Workspace</button></li>
    ${page==='dashboard'?'':`<li><span class="breadcrumb-sep" aria-hidden="true">/</span><span class="breadcrumb-module">${esc(moduleLabel)}</span></li>`}
    <li aria-current="page"><span class="breadcrumb-sep" aria-hidden="true">/</span><span class="breadcrumb-current">${esc(page==='dashboard'?'Visão geral':meta.title)}</span></li>
  </ol>`;
}
function initNavGroups(){
  const saved=loadNavGroupState();
  const compactSaved=(()=>{try{return localStorage.getItem('chevalier_sidebar_compact')==='1'}catch(e){return false}})();
  setSidebarCompact(compactSaved);
  document.querySelectorAll('.nav-group[data-nav-group]').forEach(group=>{
    const key=group.dataset.navGroup;
    const label=group.querySelector('.nav-label');
    const defaultCollapsed=label?.getAttribute('aria-expanded')==='false';
    const collapsed=saved[key]!=null?!!saved[key]:defaultCollapsed;
    setNavGroupCollapsed(group, collapsed);
  });
  const active=document.querySelector('.nav-btn.active')?.dataset.page||'dashboard';
  expandNavGroupForPage(active);
  updateBreadcrumb(active);
  // Fecha flyout ao clicar fora
  document.addEventListener('click',e=>{
    if(!isSidebarCompact()) return;
    if(e.target.closest('.nav-group')||e.target.closest('#sidebarCompactBtn')) return;
    closeNavFlyout();
  });
}
window.toggleNavGroup=toggleNavGroup;

function runNavAction(action){
  switch(action){
    case 'pendencias':
      openNotifications();
      return;
    case 'novo-paciente':
      openPersonModal();
      return;
    case 'novo-lembrete':
      go('planejamento');
      try{ window.ChevalierPlan?.openReminderModal?.(); }catch(_){}
      return;
    case 'importar':
      if(typeof openImportSpreadsheetModal==='function') openImportSpreadsheetModal();
      else { go('config'); toast('Abra Importar planilha em Configurações.'); }
      return;
    default:
      toast('Ação indisponível.');
  }
}

function go(page, preferGroupKey){
  if(!page) return;
  if(page==='estoque' && !stockEnabled()) page='materiais';
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+page)?.classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b=>{
    if(b.dataset.navAction){ b.classList.remove('active'); return; }
    const on=b.dataset.page===page && (!b.dataset.tab || b.dataset.tab===bancoTab);
    b.classList.toggle('active',on);
  });
  expandNavGroupForPage(page, preferGroupKey);
  updateBreadcrumb(page);
  closeNavFlyout();
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('overlay')?.classList.remove('open');
  document.body.classList.remove('nav-open');
  syncMobileNav(page);
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('.nav-btn').forEach(b=>{
  b.addEventListener('click',()=>{
    if(b.dataset.navAction){
      runNavAction(b.dataset.navAction);
      return;
    }
    if(b.dataset.tab) bancoTab=b.dataset.tab;
    const groupKey=b.closest('.nav-group')?.dataset.navGroup;
    go(b.dataset.page, groupKey);
    if(b.dataset.page==='banco') setBancoTab(bancoTab);
  });
});
initNavGroups();
function openMobileNav(){
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('overlay').classList.add('open');
  document.body.classList.add('nav-open');
}
function closeMobileNav(){
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
  document.body.classList.remove('nav-open');
}
document.getElementById('mobileMenu').onclick=()=>openMobileNav();
document.getElementById('overlay').onclick=()=>closeMobileNav();
document.getElementById('mbMenuBtn')?.addEventListener('click',()=>openMobileNav());
document.querySelectorAll('.mb-nav-btn[data-page]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(document.getElementById('modalRoot')?.classList.contains('open')) closeModal();
    else closeMobileNav();
  }
});

function openModal(title,body,onSave){
  const s=document.getElementById('modalSave');
  s.style.display='';s.textContent='Salvar';s.classList.remove('danger');s.disabled=false;
  document.getElementById('modalTitle').textContent=title;document.getElementById('modalBody').innerHTML=body;document.getElementById('modalRoot').classList.add('open');
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.remove('modal-wide');
  document.body.classList.add('modal-open');
  s.onclick=onSave;
}
function closeModal(){
  if(window.ChevalierScan) ChevalierScan.stopCamera();
  document.getElementById('bEditAgain')?.remove();
  document.getElementById('modalRoot').classList.remove('open');
  document.body.classList.remove('modal-open');
  const s=document.getElementById('modalSave');
  s.style.display='';s.textContent='Salvar';s.classList.remove('danger');s.disabled=false;
}
function confirmDelete(msg,fn){
  openModal('Excluir registro',`<p>${esc(msg)}</p><p class="cell-sub">Esta ação não pode ser desfeita.</p>`,()=>{fn();save();closeModal();renderAll();toast('Registro excluído.');});
  const s=document.getElementById('modalSave');s.textContent='Excluir';s.classList.add('danger');
}
function deletePatient(id){
  const linked=(state.prostheses||[]).filter(w=>w.patientId===id).length;
  confirmDelete(`Excluir este tratamento/caso${linked?` e ${linked} trabalho(s) protético(s) vinculado(s)`:''}? O cadastro da pessoa é preservado.`,()=>{
    state.patients=state.patients.filter(x=>x.id!==id);
    state.prostheses=(state.prostheses||[]).filter(w=>w.patientId!==id);
  });
}
function deleteClinic(id){
  const n=state.patients.filter(p=>p.clinicId===id).length;
  if(n){toast('Há lançamentos nesta clínica. Transfira ou exclua os pacientes antes.');return;}
  confirmDelete('Excluir esta clínica?',()=>{
    state.clinics=state.clinics.filter(x=>x.id!==id);
    ensureClinicPrices();
  });
}
function deleteProcedure(id){
  const n=state.patients.filter(p=>p.procedureId===id).length;
  if(n){toast('Há pacientes usando este procedimento. Altere-os antes de excluir.');return;}
  confirmDelete('Excluir este procedimento e sua ficha de custo?',()=>{state.procedures=state.procedures.filter(x=>x.id!==id);});
}
function deleteCost(id){
  const c=state.costs.find(x=>x.id===id);
  const nLinked=c&&window.ChevalierCostLink?.isNfeCost(c)?window.ChevalierCostLink.linkedBoletos(c,state.costs).length:0;
  confirmDelete(nLinked?`Excluir este custo? Os ${nLinked} boleto(s) vinculados continuam em Custos, sem vínculo.`:'Excluir este custo?',()=>{
    window.ChevalierCostLink?.unlinkAllFrom(state,id);
    state.costs=state.costs.filter(x=>x.id!==id);
  });
}
function deletePayroll(id){confirmDelete('Excluir este lançamento de folha?',()=>{state.payroll=state.payroll.filter(x=>x.id!==id);});}
function deleteMaterial(id){
  const used=state.procedures.some(p=>(p.items||[]).some(i=>i.materialId===id));
  if(used){toast('Este material está na ficha de um procedimento. Remova-o de lá antes.');return;}
  confirmDelete('Excluir este material do banco de custos?',()=>{state.materials=state.materials.filter(x=>x.id!==id);});
}
function deleteProsthesis(id){confirmDelete('Excluir este trabalho e o histórico?',()=>{state.prostheses=state.prostheses.filter(x=>x.id!==id);});}

function procItemRow(item={}){
  const m=material(item.materialId||'');
  const meta=parsePackMeta(m.pack,m.name);
  const unit=item.useUnit||m.packUnit||meta.unit||'un';
  return `<div class="proc-item"><select class="select pi-mat" onchange="this.parentElement.querySelector('.pi-unit').textContent=parsePackMeta(material(this.value).pack,material(this.value).name).unit">${materialSelect(item.materialId||'',{stockAware:true})}</select><input class="input pi-qty" type="number" min="0" step="0.01" value="${item.qty??1}" title="Uso no procedimento"><span class="pi-unit cell-sub">${esc(unit)}</span><button type="button" class="btn small icon-x" onclick="this.parentElement.remove()">×</button></div>`;
}
function collectProcItems(){
  return [...document.querySelectorAll('.proc-item')].map(row=>({materialId:row.querySelector('.pi-mat').value,qty:Number(row.querySelector('.pi-qty').value||0)})).filter(x=>x.materialId&&x.qty>0);
}
function setBancoTab(tab){
  bancoTab=tab||'materiais';
  document.querySelectorAll('.subtab').forEach(b=>b.classList.toggle('active',b.dataset.tab===bancoTab));
  const mat=document.getElementById('bancoMateriais'), proc=document.getElementById('bancoProcedimentos');
  if(mat) mat.hidden=bancoTab!=='materiais';
  if(proc) proc.hidden=bancoTab!=='procedimentos';
  const actions=document.getElementById('bancoActions');
  if(actions){
    actions.innerHTML=bancoTab==='materiais'
      ? `<button class="btn" onclick="openPriceSyncModal()">↻ Sincronizar preços</button><button class="btn" onclick="importDentalCatalog()">Importar catálogo</button><button class="btn primary" onclick="openMaterialModal()">＋ Material</button>`
      : `<button class="btn primary" onclick="openProcedureModal()">＋ Procedimento</button>`;
  }
  document.querySelectorAll('.nav-btn').forEach(b=>{
    const on=b.dataset.page==='banco' && b.dataset.tab===bancoTab;
    if(b.dataset.page==='banco') b.classList.toggle('active',on);
  });
  if(PAGE_META.banco){
    PAGE_META.banco.title=bancoTab==='procedimentos'?'Banco de procedimentos':'Banco de custos';
    if(document.getElementById('page-banco')?.classList.contains('active')) updateBreadcrumb('banco');
  }
  renderBanco();
}
function importDentalCatalog(){
  const before=state.materials.length;
  const added=ensureCatalog(true)||Math.max(0,state.materials.length-before);
  save();renderAll();
  const specs=DENTAL_SPECIALTIES.map(s=>s.name).filter(Boolean).join(', ');
  toast(added?`${added} materiais adicionados (${DENTAL_CATALOG.length} no catálogo${specs?` · ${specs}`:''}).`:'O catálogo já estava completo.');
}
function renderBanco(){
  if(!document.getElementById('bancoMaterialsTable')) return;
  const types=[...new Set([
    ...DENTAL_SPECIALTIES.flatMap(s=>s.categories||[]),
    ...state.materials.map(m=>m.type).filter(Boolean)
  ])].sort((a,b)=>a.localeCompare(b,'pt-BR'));
  const typeSel=document.getElementById('matDbType');
  if(typeSel){
    const cur=typeSel.value;
    typeSel.innerHTML='<option value="">Todas as categorias</option>'+types.map(t=>`<option value="${esc(t)}" ${t===cur?'selected':''}>${esc(t)}</option>`).join('');
    typeSel.value=cur;
  }
  const q=(document.getElementById('matDbSearch')?.value||'').toLowerCase();
  const tf=document.getElementById('matDbType')?.value||'';
  const mats=state.materials.filter(m=>(!tf||m.type===tf)&&(!q||[m.name,m.brand,m.type,m.supplier].some(v=>String(v||'').toLowerCase().includes(q)))).sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
  document.getElementById('bancoMaterialsTable').innerHTML=mats.map(m=>`<tr>${td('Material',`<strong>${esc(m.name)}</strong>`)}${td('Marca',esc(m.brand||'—'))}${td('Tipo',esc(m.type||'—'))}${td('Embalagem',esc(m.pack||'—'))}${td('Preço embalagem',brl.format(m.price||0))}${td('Custo unitário',`<strong>${brl.format(m.unitCost||0)}</strong>`)}${td('Estoque',String(m.stock??0))}<td class="actions-cell">${acts(`openMaterialModal('${m.id}')`,`deleteMaterial('${m.id}')`)}</td></tr>`).join('')||'<tr><td colspan="8"><div class="empty">Nenhum material no banco.</div></td></tr>';
  const pq=(document.getElementById('procDbSearch')?.value||'').toLowerCase();
  const procs=state.procedures.filter(p=>!pq||p.name.toLowerCase().includes(pq));
  document.getElementById('bancoProcTable').innerHTML=procs.map(p=>{
    const cost=procedureCost(p), mats=(p.items||[]).length;
    const priced=(p.clinicPrices||[]).filter(x=>Number(x.practicedValue||0)>0).length;
    return `<tr>${td('Procedimento',`<strong>${esc(p.name)}</strong><span class="cell-sub">${priced} clínica(s) com valor</span>`)}${td('Preço',brl.format(p.price))}${td('Materiais',`${mats} item(ns)`)}${td('Lab / extra',brl.format(p.extra||0))}${td('Custo total',`<strong>${brl.format(cost)}</strong>`)}${td('Margem',badge(pct(p.price-cost,p.price)+'%'))}<td class="actions-cell"><div class="row-actions"><button class="btn small" onclick="showCostSheet('${p.id}');go('procedimentos')">Ficha</button><button class="btn small" onclick="openProcedureModal('${p.id}')">Editar</button><button class="btn small danger" onclick="deleteProcedure('${p.id}')">Excluir</button></div></td></tr>`;
  }).join('')||'<tr><td colspan="7"><div class="empty">Nenhum procedimento cadastrado.</div></td></tr>';
}
document.getElementById('modalRoot').addEventListener('click',e=>{if(e.target.id==='modalRoot')closeModal()});
function getv(id){return document.getElementById(id)?.value||''}
function num(id){return Number(getv(id)||0)}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(window.__toast);window.__toast=setTimeout(()=>t.classList.remove('show'),2200)}

function clinicOptions(selected=''){return state.clinics.map(c=>`<option value="${c.id}" ${c.id===selected?'selected':''}>${esc(c.name)}</option>`).join('')}
function procOptions(selected=''){return state.procedures.map(p=>`<option value="${p.id}" ${p.id===selected?'selected':''}>${esc(p.name)}</option>`).join('')}
function statusOptions(selected='À receber'){return PATIENT_FINANCIAL_STATUSES.map(s=>`<option ${s===selected?'selected':''}>${s}</option>`).join('')}
function openPatientModal(origin='',editId='',personId=''){
  ensurePeople();
  const p=state.patients.find(x=>x.id===editId)||{};
  const linkedPersonId=editId?(p.personId||''):(personId||'');
  const pe=linkedPersonId?personById(linkedPersonId):null;
  const initialOrigin=p.origin||origin||(pe?originFromVinculo(pe.vinculo):'Prestação');
  const initialClinic=p.clinicId||pe?.clinicId||(initialOrigin==='Particular'?'particular':'allon');
  const lines=patientLines(p);
  const seedLines=lines.length?lines:[{procedureId:state.procedures[0]?.id||'p1',qty:1}];
  const bom=combinedProcedureMaterials(seedLines);
  const settled=settleLines(seedLines,initialClinic);
  const suggested=editId?null:settled.receivable;
  const seedConsume=editId?(p.consumedItems||bom.items):bom.items;
  const seedCost=editId?(p.cost??0):settled.costs.materials;
  const seedLab=editId?(p.lab??0):settled.costs.lab;
  const seedComp=editId?(p.components??0):settled.costs.components;
  const nameLocked=!!pe && !editId;
  const needsGate=treatmentNeedsStockGate(seedLines);
  openModal(editId?'Editar tratamento':'Novo tratamento',`
    <div class="form-grid">
      ${editId?`<input type="hidden" id="fPersonId" value="${esc(p.personId||'')}">`
        :`<div class="field full"><label>Paciente (cadastro)</label>
            <select id="fPersonId" class="select" onchange="onTreatmentPersonChange()">${personOptionsHtml(linkedPersonId)}</select>
            <p class="field-hint">Vincule a um cadastro existente. Homônimos não são mesclados automaticamente.</p>
          </div>
          <div class="field full" id="fNewPersonMini" hidden>
            <p class="field-hint">Cadastro rápido inline — ou use “Novo paciente” na lista.</p>
            <div class="form-grid">
              <div class="field"><label>Telefone</label><input id="fNewPhone" class="input" placeholder="WhatsApp"></div>
              <div class="field"><label>Vínculo</label><select id="fNewVinculo" class="select"><option>Parceira</option><option>Particular</option></select></div>
            </div>
          </div>`}
      <div class="field full"><label>Nome do paciente</label><input id="fName" class="input" value="${esc(p.name||pe?.name||'')}" placeholder="Nome completo" ${nameLocked?'readonly':''}></div>
      <div class="field"><label>Origem</label><select id="fOrigin" class="select"><option ${initialOrigin!=='Particular'?'selected':''}>Prestação</option><option ${initialOrigin==='Particular'?'selected':''}>Particular</option></select></div>
      <div class="field"><label>Clínica / centro de resultado</label><select id="fClinic" class="select" onchange="recalcTreatmentTotals()">${clinicOptions(initialClinic)}</select></div>
      <div class="field full form-section-label"><span>Tratamento</span><small>Essencial para o lançamento</small></div>
      <div class="field full"><label>Composição do tratamento</label>
        <p class="field-hint">Monte o caso somando procedimentos (ex.: plantio + enxerto + coroa). Os custos e o honorário são recalculados.</p>
        <div id="fTreatLines" class="treat-list">${seedLines.map(l=>treatmentLineRow(l,initialClinic)).join('')}</div>
        <div class="treat-add">
          <select id="fAddProc" class="select">${procOptionsGrouped('')}</select>
          <button type="button" class="btn small" onclick="addTreatmentLine()">＋ Adicionar procedimento</button>
        </div>
      </div>
      <div class="field"><label>Data</label><input id="fDate" type="date" class="input" value="${p.date||todayISO()}"></div>
      <div class="field"><label>Honorário a receber</label><input id="fValue" type="number" step="0.01" class="input" value="${p.value??suggested??''}" oninput="autoTreatStatus('f')"><small id="fHonorHint" class="field-hint">Calculado pela regra de cada procedimento na clínica selecionada.</small></div>
      <div class="field"><label>Recebido</label><input id="fReceived" type="number" step="0.01" class="input" value="${p.received??0}" oninput="autoTreatStatus('f')"></div>
      <div class="field"><label>Vencimento</label><input id="fDue" type="date" class="input" value="${p.due||addDays(10)}"></div>
      <div class="field"><label>Status financeiro</label><select id="fStatus" class="select">${statusOptions(p.status)}</select></div>
      <div class="field"><label class="check-inline"><input type="checkbox" id="fInvoice" ${p.invoice?'checked':''}> Emitir nota fiscal</label><small class="field-hint">Marque só se o paciente pedir nota: o imposto (${(window.ChevalierDraw?financeSettings().taxRate:6)}%) é reservado na retirada da semana e entra na previsão do DAS.</small></div>
      <div class="field full"><label>Progresso clínico</label><select id="fProgress" class="select">${['Orçamento','Em tratamento','Planejar caso','Solicitar material','Em fila / agendado','Aguardo pós Cirúrgico','Aguardando cicatrização','Aguardando moldagem','Moldagem','Enviado para Laboratório','Aguardando Prova','Aguardando Cimentação','Alta'].map(s=>`<option ${s===(p.progress||'Em tratamento')?'selected':''}>${s}</option>`).join('')}</select></div>
      <details class="field full progressive-block" ${(editId||needsGate)?'open':''}>
        <summary>${stockEnabled()?'Materiais do estoque':'Materiais e custos'} <span class="cell-sub">${needsGate?'obrigatório para implante / enxerto / componente':stockEnabled()?'da composição — baixa o saldo':'da composição — entram no custo do tratamento'}</span></summary>
        <div class="form-grid" style="margin-top:12px">
          <div class="field full"><label>Consumo de materiais</label>
            <p class="field-hint" id="fConsumeGateHint">${needsGate?'Selecione implante, enxerto e/ou componente com saldo em estoque. O sistema bloqueia quantidade acima do saldo.':stockEnabled()?'Itens da ficha do procedimento. Implante, enxerto e componente exigem saldo.':'Materiais da ficha do procedimento: entram no custo do tratamento. Ajuste ou acrescente itens se precisar.'}</p>
            <div id="fConsumeList" class="consume-list">${(seedConsume.length?seedConsume:[{}]).map(consumeRow).join('')}</div>
            <div class="row-actions" style="margin-top:8px"><button type="button" class="btn small" onclick="document.getElementById('fConsumeList').insertAdjacentHTML('beforeend', consumeRow())">＋ Item</button><button type="button" class="btn small" onclick="recalcTreatmentTotals()">Recalcular da composição</button></div>
            <div class="consume-total" id="fConsumeTotal"></div>
          </div>
          <div class="field"><label>Custo materiais</label><input id="fCost" type="number" step="0.01" class="input" value="${seedCost}"></div>
          <div class="field"><label>Laboratório</label><input id="fLab" type="number" step="0.01" class="input" value="${seedLab}"></div>
          <div class="field"><label>Componentes</label><input id="fComponents" type="number" step="0.01" class="input" value="${seedComp}"></div>
          ${editId&&typeof treatmentComponentsField==='function'?treatmentComponentsField(p):''}
          <div class="field"><label>Custo clínico / sala</label><input id="fClinical" type="number" step="0.01" class="input" value="${p.clinical??0}"></div>
        </div>
      </details>
    </div>`,()=>{
      if(!getv('fName')) return toast('Informe o nome do paciente.');
      const lines=collectTreatmentLines();
      if(!lines.length) return toast('Adicione ao menos um procedimento à composição.');
      refreshConsumeTotals();
      const consumed=collectConsumeItems();
      const prev=editId?state.patients.find(x=>x.id===editId):null;
      const gate=treatmentNeedsStockGate(lines);
      const stockCheck=validateStockForSave(consumed,{
        requireGated:gate,
        credit:creditMapFromItems(prev?.consumedItems)
      });
      if(!stockCheck.ok) return toast(stockCheck.error);
      let personRef=getv('fPersonId');
      if(!editId && personRef==='__new__'){
        const phone=getv('fNewPhone').trim();
        if(!phone) return toast('Informe o telefone do novo cadastro.');
        const peNew=emptyPerson({
          name:getv('fName').trim(),
          phone,
          clinicId:getv('fClinic'),
          vinculo:getv('fNewVinculo')==='Particular'?'Particular':'Parceira'
        });
        state.people.unshift(peNew);
        personRef=peNew.id;
      }else if(!editId && !personRef){
        // cria pessoa 1:1 sem fundir por nome
        const peNew=emptyPerson({
          name:getv('fName').trim(),
          phone:'',
          clinicId:getv('fClinic'),
          vinculo:personVinculoFromOrigin(getv('fOrigin'))
        });
        state.people.unshift(peNew);
        personRef=peNew.id;
      }
      const obj={
        id:editId||uid(),
        personId:personRef||prev?.personId||'',
        name:getv('fName'),
        origin:getv('fOrigin'),
        clinicId:getv('fClinic'),
        procedureId:lines[0].procedureId,
        lines,
        practicedValue:moneyRound(lines.reduce((t,l)=>t+Number(l.practicedValue||0)*(Number(l.qty)||1),0)),
        date:getv('fDate'),
        value:num('fValue'),
        received:num('fReceived'),
        due:getv('fDue'),
        status:getv('fStatus'),
        cost:num('fCost'),
        lab:num('fLab'),
        components:document.getElementById('fCompFromOrders')?.checked&&typeof componentsSumFor==='function'?componentsSumFor(editId):num('fComponents'),
        componentsFromOrders:!!document.getElementById('fCompFromOrders')?.checked,
        clinical:num('fClinical'),
        progress:getv('fProgress'),
        invoice:!!document.getElementById('fInvoice')?.checked,
        consumedItems:consumed,
        payments:Array.isArray(prev?.payments)?prev.payments:[],
        lastPaymentDate:prev?.lastPaymentDate||'',
        nfse:Array.isArray(prev?.nfse)?prev.nfse:[],
        billingSnap:prev?.billingSnap
      };
      if(editId){
        if(prev?.consumedItems?.length) applyStockConsumption(prev.consumedItems,true);
        state.patients=state.patients.map(x=>x.id===editId?obj:x);
      }else state.patients.unshift(obj);
      applyStockConsumption(consumed,false);
      syncProductionFromPatient(obj);
      save();closeModal();renderAll();toast('Tratamento salvo.');
    });
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  document.getElementById('fConsumeList')?.addEventListener('change',e=>{if(e.target.classList.contains('ci-mat')) refreshConsumeTotals();});
  refreshConsumeTotals();
  if(!editId){
    onTreatmentPersonChange();
    recalcTreatmentTotals();
  }else{
    // edição: mostra a regra de cada procedimento sem mexer no honorário já lançado
    recalcTreatmentTotals({hintsOnly:true});
    if(typeof applyComponentsFieldLock==='function') applyComponentsFieldLock();
  }
}
function onTreatmentPersonChange(){
  const id=getv('fPersonId');
  const mini=document.getElementById('fNewPersonMini');
  if(mini) mini.hidden=id!=='__new__';
  if(!id || id==='__new__'){
    const nameEl=document.getElementById('fName');
    if(nameEl && id==='__new__') nameEl.readOnly=false;
    return;
  }
  const pe=personById(id);
  if(!pe) return;
  const nameEl=document.getElementById('fName');
  const originEl=document.getElementById('fOrigin');
  const clinicEl=document.getElementById('fClinic');
  if(nameEl){ nameEl.value=pe.name; nameEl.readOnly=true; }
  if(originEl) originEl.value=originFromVinculo(pe.vinculo);
  if(clinicEl && pe.clinicId){ clinicEl.value=pe.clinicId; recalcTreatmentTotals(); }
}
window.onTreatmentPersonChange=onTreatmentPersonChange;
function editPatient(id){openPatientModal('',id)}
function openClinicModal(editId=''){
  const c=state.clinics.find(x=>x.id===editId)||{};
  openModal(editId?'Editar clínica':'Nova clínica',`<div class="form-grid">
    <div class="field full"><label>Nome</label><input id="cName" class="input" value="${esc(c.name||'')}"></div>
    <div class="field"><label>Tipo</label><select id="cType" class="select"><option ${c.type!=='Próprio'?'selected':''}>Prestação de serviço</option><option ${c.type==='Próprio'?'selected':''}>Próprio</option></select></div>
    <div class="field"><label>Sigla</label><input id="cColor" class="input" maxlength="3" value="${esc(c.color||'')}"></div>
    <div class="field full"><label>Resumo (texto livre)</label><textarea id="cRule" class="textarea" rows="2" placeholder="Aparece no card da clínica">${esc(c.rule||'')}</textarea>
      <small class="field-hint">O algoritmo fica em “Modelo de cobrança”. Aqui é só o texto de referência.</small></div>
  </div>`,()=>{
    if(!getv('cName'))return toast('Informe o nome da clínica.');
    const prev=editId?state.clinics.find(x=>x.id===editId):null;
    const obj={
      id:editId||uid(),
      name:getv('cName'),
      type:getv('cType'),
      rule:getv('cRule')||'Regra não definida',
      color:(getv('cColor')||getv('cName').slice(0,2)).toUpperCase(),
      billing:prev?.billing||window.ChevalierBilling?.normalizeBilling?.({notes:getv('cRule')})||undefined
    };
    if(editId) state.clinics=state.clinics.map(x=>x.id===editId?{...x,...obj,billing:x.billing||obj.billing}:x);
    else state.clinics.push(obj);
    ensureClinicPrices();
    ensureClinicBilling();
    save();closeModal();renderAll();
    if(!editId) openClinicBillingModal(obj.id);
    else toast('Clínica salva.');
  });
}
function collectClinicBillingFromForm(){
  const shareMode=getv('bShareMode')||'procedure';
  const feeSchedule=[...document.querySelectorAll('.b-fee-row')].map(row=>({
    method:row.dataset.method,
    feePercent:Number(row.querySelector('.b-fee-pct')?.value||0),
    feeFixed:Number(row.querySelector('.b-fee-fixed')?.value||0),
    feeBase:row.querySelector('.b-fee-base')?.value||'share',
    paidBy:row.querySelector('.b-fee-who')?.value||'doctor',
    installmentsMin:Number(row.querySelector('.b-fee-imin')?.value||1),
    installmentsMax:Number(row.querySelector('.b-fee-imax')?.value||12)
  }));
  const procedureRules=[...document.querySelectorAll('.b-proc-rule')].map(row=>({
    id:row.dataset.ruleId||uid(),
    procedureId:row.querySelector('.b-proc-id')?.value||'',
    shareMode:row.querySelector('.b-proc-mode')?.value||'',
    professionalPercent:Number(row.querySelector('.b-proc-pct')?.value||0),
    fixedAmount:Number(row.querySelector('.b-proc-fixed')?.value||0),
    validFrom:row.querySelector('.b-proc-from')?.value||'',
    validTo:row.querySelector('.b-proc-to')?.value||'',
    notes:row.querySelector('.b-proc-notes')?.value||'',
    category:row.querySelector('.b-proc-cat')?.value||''
  })).filter(r=>r.procedureId);
  return window.ChevalierBilling.normalizeBilling({
    shareMode,
    professionalPercent:num('bProPercent'),
    fixedAmount:num('bFixed'),
    cardFeeEnabled:document.getElementById('bCardOn')?.checked||false,
    cardFeePercent:num('bCardPct'),
    cardFeeOn:getv('bCardOnWhat')||'share',
    cardFeePaidBy:getv('bCardWho')||'doctor',
    materialsPaidBy:getv('bMatWho')||'doctor',
    reimburseComponents:document.getElementById('bReimbComp')?.checked||false,
    reimburseMaterials:document.getElementById('bReimbMat')?.checked||false,
    reimburseLab:document.getElementById('bReimbLab')?.checked||false,
    notes:getv('bNotes'),
    aiSummary:getv('bAiSummary'),
    examplePracticed:num('bExPracticed')||3000,
    exampleComponents:num('bExComp')||0,
    exampleMaterials:num('bExMat')||0,
    exampleLab:num('bExLab')||0,
    feeSchedule,
    procedureRules,
    payout:{
      mode:getv('bPayoutMode')||'after_days',
      daysAfter:num('bPayoutDays'),
      fixedDay:num('bPayoutDay')||10,
      notes:getv('bPayoutNotes')
    }
  });
}
function setClinicBillingTab(tab){
  const t=['padrao','procedimentos','taxas','simulador','repasse'].includes(tab)?tab:'padrao';
  document.querySelectorAll('.bill-tab').forEach(b=>b.classList.toggle('active',b.dataset.billTab===t));
  document.querySelectorAll('.bill-pane').forEach(p=>p.hidden=p.dataset.billPane!==t);
  if(t==='simulador') refreshClinicBillingSimulator();
  else refreshClinicBillingPreview();
}
window.setClinicBillingTab=setClinicBillingTab;

function feeScheduleRowsHtml(billing){
  const methods=window.ChevalierBilling?.PAYMENT_METHODS||[];
  const schedule=billing.feeSchedule||[];
  return methods.map(m=>{
    const row=schedule.find(f=>f.method===m.id)||{feePercent:0,feeFixed:0,feeBase:'share',paidBy:'doctor',installmentsMin:2,installmentsMax:12};
    const isInst=m.id==='credit_installments';
    return `<div class="b-fee-row" data-method="${esc(m.id)}">
      <div class="b-fee-name"><strong>${esc(m.label)}</strong></div>
      <div class="field"><label>%</label><input class="input b-fee-pct" type="number" min="0" max="100" step="0.01" value="${row.feePercent||0}" oninput="refreshClinicBillingPreview()"></div>
      <div class="field"><label>Fixo R$</label><input class="input b-fee-fixed" type="number" min="0" step="0.01" value="${row.feeFixed||0}" oninput="refreshClinicBillingPreview()"></div>
      <div class="field"><label>Base</label>
        <select class="select b-fee-base" onchange="refreshClinicBillingPreview()">
          <option value="share" ${row.feeBase!=='practiced'?'selected':''}>Honorário</option>
          <option value="practiced" ${row.feeBase==='practiced'?'selected':''}>Praticado</option>
        </select>
      </div>
      <div class="field"><label>Quem paga</label>
        <select class="select b-fee-who" onchange="refreshClinicBillingPreview()">
          <option value="doctor" ${row.paidBy!=='clinic'&&row.paidBy!=='split'?'selected':''}>Profissional</option>
          <option value="clinic" ${row.paidBy==='clinic'?'selected':''}>Clínica</option>
          <option value="split" ${row.paidBy==='split'?'selected':''}>Rateado 50/50</option>
        </select>
      </div>
      ${isInst?`<div class="field"><label>Parcelas de</label><input class="input b-fee-imin" type="number" min="1" value="${row.installmentsMin||2}" oninput="refreshClinicBillingPreview()"></div>
      <div class="field"><label>até</label><input class="input b-fee-imax" type="number" min="1" value="${row.installmentsMax||12}" oninput="refreshClinicBillingPreview()"></div>`:
      `<input type="hidden" class="b-fee-imin" value="1"><input type="hidden" class="b-fee-imax" value="1">`}
    </div>`;
  }).join('');
}
function procedureRuleRowHtml(rule={},procs){
  const r=window.ChevalierBilling.normalizeProcedureRule(rule);
  const opts=(procs||state.procedures||[]).map(p=>`<option value="${esc(p.id)}" ${p.id===r.procedureId?'selected':''}>${esc(p.name)}</option>`).join('');
  return `<div class="b-proc-rule" data-rule-id="${esc(r.id||uid())}">
    <div class="form-grid">
      <div class="field"><label>Procedimento</label><select class="select b-proc-id" onchange="refreshClinicBillingPreview()"><option value="">Selecione…</option>${opts}</select></div>
      <div class="field"><label>Categoria</label><input class="input b-proc-cat" value="${esc(r.category||'')}" placeholder="Ex.: Cirurgia de implante" oninput="refreshClinicBillingPreview()"></div>
      <div class="field"><label>Modelo</label>
        <select class="select b-proc-mode" onchange="refreshClinicBillingPreview()">
          <option value="percent" ${r.shareMode==='percent'?'selected':''}>Percentual</option>
          <option value="fixed" ${r.shareMode==='fixed'?'selected':''}>Fixo</option>
          <option value="mixed" ${r.shareMode==='mixed'?'selected':''}>Fixo + %</option>
          <option value="procedure" ${!r.shareMode||r.shareMode==='procedure'?'selected':''}>Herdar / ficha</option>
        </select>
      </div>
      <div class="field"><label>% </label><input class="input b-proc-pct" type="number" min="0" max="100" step="0.01" value="${r.professionalPercent??50}" oninput="refreshClinicBillingPreview()"></div>
      <div class="field"><label>Fixo R$</label><input class="input b-proc-fixed" type="number" min="0" step="0.01" value="${r.fixedAmount??0}" oninput="refreshClinicBillingPreview()"></div>
      <div class="field"><label>Vigência de</label><input class="input b-proc-from" type="date" value="${esc(r.validFrom||'')}" onchange="refreshClinicBillingPreview()"></div>
      <div class="field"><label>até</label><input class="input b-proc-to" type="date" value="${esc(r.validTo||'')}" onchange="refreshClinicBillingPreview()"></div>
      <div class="field full"><label>Observação</label><input class="input b-proc-notes" value="${esc(r.notes||'')}" placeholder="Opcional"></div>
    </div>
    <div class="row-actions"><button type="button" class="btn small danger" onclick="this.closest('.b-proc-rule').remove();refreshClinicBillingPreview()">Remover regra</button></div>
  </div>`;
}
function addClinicProcedureRule(){
  const box=document.getElementById('bProcRules');
  if(!box) return;
  if(box.querySelector('.empty')) box.innerHTML='';
  box.insertAdjacentHTML('beforeend', procedureRuleRowHtml({}, state.procedures));
}
window.addClinicProcedureRule=addClinicProcedureRule;

function billingRuleText(r){
  if(r.shareMode==='fixed') return `Valor fechado ${brl.format(r.fixedAmount||0)} por procedimento`;
  if(r.shareMode==='percent') return `${r.professionalPercent}% do valor do procedimento`;
  if(r.shareMode==='mixed') return `Fixo ${brl.format(r.fixedAmount||0)} + ${r.professionalPercent}%`;
  return 'Conforme a ficha de cada procedimento';
}
/** Regras por procedimento agrupadas pela categoria (mesma categoria + mesma regra). */
function billingCategoryGroups(billing){
  const groups=new Map();
  (billing.procedureRules||[]).forEach(r=>{
    if(!r.shareMode || r.shareMode==='procedure') return;
    const label=r.category||'Sem categoria';
    const key=`${label}|${r.shareMode}|${r.professionalPercent}|${r.fixedAmount}`;
    if(!groups.has(key)) groups.set(key,{label,rule:r,procs:[]});
    groups.get(key).procs.push(procedure(r.procedureId).name);
  });
  return [...groups.values()];
}
function renderBillingCategorySummary(billing){
  const box=document.getElementById('bCategorySummary');
  const groups=billingCategoryGroups(billing);
  const lbl=document.getElementById('bShareModeLabel');
  if(lbl) lbl.textContent=groups.length?'Demais procedimentos (sem categoria)':'Base do honorário';
  if(!box) return;
  if(!groups.length){ box.innerHTML=''; return; }
  box.innerHTML=`<div class="table-wrap bill-cat-table"><table>
    <thead><tr><th>Categoria</th><th>Como você recebe</th><th>Procedimentos</th></tr></thead>
    <tbody>${groups.map(g=>`<tr>${td('Categoria',`<strong>${esc(g.label)}</strong>`)}${td('Como você recebe',esc(billingRuleText(g.rule)))}${td('Procedimentos',`<span title="${esc(g.procs.join(', '))}">${g.procs.length} · ${esc(g.procs.slice(0,3).join(', '))}${g.procs.length>3?'…':''}</span>`)}</tr>`).join('')}
      <tr>${td('Categoria','<strong>Demais procedimentos</strong>')}${td('Como você recebe',esc(billingRuleText(billing)))}${td('Procedimentos','todos os outros')}</tr>
    </tbody></table></div>
    <p class="field-hint">Cada procedimento do tratamento usa a regra da sua categoria; os demais seguem a regra abaixo. Ajuste uma categoria na aba <a href="#" onclick="setClinicBillingTab('procedimentos');return false">Por procedimento</a>.</p>`;
}
const BILLING_CAT_STOP=new Set(['cirurgia','cirurgias','procedimento','procedimentos','demais','outros','para','com','sobre','pacote','de','da','do','das','dos','e']);
function normTxt(v){return String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
/** Plano B quando a IA não listou os procedimentos de uma categoria: procura pelo nome. */
function matchProceduresForCategory(cat,used){
  const words=[...(cat.keywords||[]), ...String(cat.label||'').split(/[^\p{L}0-9]+/u)]
    .map(normTxt).filter(w=>w.length>3 && !BILLING_CAT_STOP.has(w));
  if(!words.length) return [];
  // radical: "endodontia" acha "endodôntico"; também olha a especialidade do procedimento
  const stems=words.map(w=>w.length>6?w.slice(0,w.length-3):w);
  return state.procedures.filter(p=>{
    if(used.has(p.id)) return false;
    const hay=normTxt(`${p.name} ${specialtyName(p.specialty||'')}`);
    return stems.some(w=>hay.includes(w));
  }).map(p=>p.id);
}
/** Categorias da IA → regras por procedimento (category = rótulo). */
function categoriesToProcedureRules(categories){
  const used=new Set();
  const rules=[];
  (categories||[]).forEach(cat=>{
    let ids=(cat.procedureIds||[]).filter(id=>state.procedures.some(p=>p.id===id) && !used.has(id));
    if(!ids.length) ids=matchProceduresForCategory(cat,used);
    ids.forEach(id=>{
      used.add(id);
      rules.push({id:uid(),procedureId:id,shareMode:cat.shareMode,professionalPercent:Number(cat.professionalPercent||0),fixedAmount:Number(cat.fixedAmount||0),category:cat.label||'',notes:''});
    });
  });
  return rules;
}
function refreshClinicBillingPreview(){
  if(!window.ChevalierBilling) return;
  toggleClinicBillingFields();
  const billing=collectClinicBillingFromForm();
  renderBillingCategorySummary(billing);
  const catGroups=billingCategoryGroups(billing);
  const name=getv('cNamePreview')||'Clínica';
  const summary=ChevalierBilling.humanSummary(billing,name);
  const box=document.getElementById('bPreview');
  if(box){
    const steps=(summary.settlement.calcSteps||[]).map(s=>`<li><span>${esc(s.label)}</span><strong>${brl.format(s.amount)}</strong></li>`).join('');
    box.innerHTML=`
      <div class="bill-preview-head">Como o algoritmo entende</div>
      ${catGroups.length?`<ul class="bill-preview-list">${catGroups.map(g=>`<li><strong>${esc(g.label)}</strong>: ${esc(billingRuleText(g.rule))} (${g.procs.length} proc.)</li>`).join('')}<li><strong>Demais procedimentos</strong>: ${esc(billingRuleText(billing))}</li></ul>`:''}
      <ul class="bill-preview-list">${summary.bullets.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
      <p class="bill-example">${esc(summary.example)}</p>
      <p class="field-hint">Repasse: ${esc(ChevalierBilling.payoutLabel(billing))}</p>
      <div class="bill-preview-math">
        <div><small>Honorário bruto</small><strong>${brl.format(summary.settlement.grossShare)}</strong></div>
        <div><small>Taxa</small><strong>− ${brl.format(summary.settlement.cardFee)}</strong></div>
        <div><small>Reembolso</small><strong>+ ${brl.format(summary.settlement.reimbursement)}</strong></div>
        <div><small>Total a receber</small><strong>${brl.format(summary.settlement.receivable)}</strong></div>
      </div>
      <div class="bill-section-title">Memória de cálculo</div>
      <ul class="bill-calc-steps">${steps}</ul>`;
  }
  const sumEl=document.getElementById('bAiSummary');
  if(sumEl && !sumEl.dataset.locked) sumEl.value=billing.aiSummary||(catGroups.length?[...catGroups.map(g=>`${g.label}: ${billingRuleText(g.rule)}`),`Demais: ${billingRuleText(billing)}`].join(' · '):ChevalierBilling.formulaLines(billing).join(' · '));
  const pane=document.querySelector('.bill-pane:not([hidden])')?.dataset.billPane;
  if(pane==='simulador') refreshClinicBillingSimulator();
}
function refreshClinicBillingSimulator(){
  if(!window.ChevalierBilling) return;
  toggleClinicBillingFields();
  const billing=collectClinicBillingFromForm();
  const clinicId=window.__billingClinicId||'';
  const procId=getv('bSimProc');
  const qty=Math.max(1, num('bSimQty')||1);
  const unitInput=num('bSimPracticed');
  const row=procId?clinicPriceFor(procId, clinicId):null;
  const unitPracticed=unitInput>0?unitInput:Number(row?.practicedValue||billing.examplePracticed||0);
  const practicedFinal=moneyRound(unitPracticed*qty);
  let baseShare;
  if(procId && row){
    baseShare=moneyRound(honorariumFromPrice({...row, practicedValue:unitPracticed})*qty);
  }else if(billing.shareMode==='procedure'){
    baseShare=moneyRound(practicedFinal*((billing.professionalPercent||50)/100));
  }
  const settled=ChevalierBilling.settleCase({
    practiced:practicedFinal,
    baseShare,
    components:num('bSimComp'),
    materials:num('bSimMat'),
    lab:num('bSimLab'),
    procedureId:procId,
    paymentMethod:getv('bSimPay')||'',
    installments:num('bSimInst')||1,
    asOf:todayISO()
  }, billing);
  const box=document.getElementById('bSimResult');
  if(!box) return;
  box.innerHTML=`
    <div class="bill-preview-math">
      <div><small>Praticado</small><strong>${brl.format(settled.practiced)}</strong></div>
      <div><small>Honorário bruto</small><strong>${brl.format(settled.honorariumGross)}</strong></div>
      <div><small>Honorário líquido</small><strong>${brl.format(settled.honorariumNet)}</strong></div>
      <div><small>Reembolso</small><strong>${brl.format(settled.reimbursement)}</strong></div>
      <div><small>Total a receber</small><strong>${brl.format(settled.receivable)}</strong></div>
      <div><small>Resultado operacional</small><strong>${brl.format(settled.profit)}</strong></div>
    </div>
    <p class="field-hint">Fonte da regra: ${esc(settled.ruleSource)} · simulação não altera lançamentos reais.</p>
    <ul class="bill-calc-steps">${(settled.calcSteps||[]).map(s=>`<li><span>${esc(s.label)}</span><strong>${brl.format(s.amount)}</strong></li>`).join('')}</ul>`;
}
window.refreshClinicBillingSimulator=refreshClinicBillingSimulator;

function toggleClinicBillingFields(){
  const mode=getv('bShareMode');
  const pct=document.getElementById('bWrapPercent');
  const fix=document.getElementById('bWrapFixed');
  if(pct) pct.hidden=!(mode==='percent'||mode==='mixed');
  if(fix) fix.hidden=!(mode==='fixed'||mode==='mixed');
  const cardOn=document.getElementById('bCardOn')?.checked;
  const cardFields=document.getElementById('bCardFields');
  if(cardFields) cardFields.hidden=!cardOn;
  const payoutMode=getv('bPayoutMode');
  const days=document.getElementById('bWrapPayoutDays');
  const day=document.getElementById('bWrapPayoutDay');
  if(days) days.hidden=payoutMode!=='after_days';
  if(day) day.hidden=payoutMode!=='fixed_day';
  const pay=getv('bSimPay');
  const inst=document.getElementById('bWrapSimInst');
  if(inst) inst.hidden=pay!=='credit_installments';
}
function applyBillingToForm(billing){
  const b=window.ChevalierBilling.normalizeBilling(billing);
  const set=(id,v)=>{const el=document.getElementById(id); if(el) el.value=v;}
  const check=(id,v)=>{const el=document.getElementById(id); if(el) el.checked=!!v;}
  set('bShareMode',b.shareMode);
  set('bProPercent',b.professionalPercent);
  set('bFixed',b.fixedAmount);
  check('bCardOn',b.cardFeeEnabled);
  set('bCardPct',b.cardFeePercent);
  set('bCardOnWhat',b.cardFeeOn);
  set('bCardWho',b.cardFeePaidBy||'doctor');
  set('bMatWho',b.materialsPaidBy);
  check('bReimbComp',b.reimburseComponents);
  check('bReimbMat',b.reimburseMaterials);
  check('bReimbLab',b.reimburseLab);
  set('bNotes',b.notes);
  set('bAiSummary',b.aiSummary);
  set('bExPracticed',b.examplePracticed);
  set('bExComp',b.exampleComponents);
  set('bExMat',b.exampleMaterials);
  set('bExLab',b.exampleLab);
  set('bPayoutMode',b.payout?.mode||'after_days');
  set('bPayoutDays',b.payout?.daysAfter??30);
  set('bPayoutDay',b.payout?.fixedDay??10);
  set('bPayoutNotes',b.payout?.notes||'');
  const feeBox=document.getElementById('bFeeSchedule');
  if(feeBox) feeBox.innerHTML=feeScheduleRowsHtml(b);
  const procBox=document.getElementById('bProcRules');
  if(procBox){
    procBox.innerHTML=(b.procedureRules||[]).length
      ? b.procedureRules.map(r=>procedureRuleRowHtml(r, state.procedures)).join('')
      : '<div class="empty">Nenhuma regra específica. O padrão da clínica vale para todos.</div>';
  }
  refreshClinicBillingPreview();
}
function openClinicBillingModal(clinicId){
  const c=state.clinics.find(x=>x.id===clinicId);
  if(!c) return toast('Clínica não encontrada.');
  ensureClinicBilling();
  const billing=billingForClinic(clinicId);
  window.__billingClinicId=clinicId;
  const procOpts=state.procedures.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');
  const payOpts=(window.ChevalierBilling?.PAYMENT_METHODS||[]).map(m=>`<option value="${esc(m.id)}">${esc(m.label)}</option>`).join('');
  openModal(`Configurações financeiras · ${c.name}`,`
    <input type="hidden" id="cNamePreview" value="${esc(c.name)}">
    <div class="bill-tabs" role="tablist" aria-label="Configuração financeira">
      <button type="button" class="bill-tab active" data-bill-tab="padrao" onclick="setClinicBillingTab('padrao')">Padrão</button>
      <button type="button" class="bill-tab" data-bill-tab="procedimentos" onclick="setClinicBillingTab('procedimentos')">Por procedimento</button>
      <button type="button" class="bill-tab" data-bill-tab="taxas" onclick="setClinicBillingTab('taxas')">Formas de pagamento</button>
      <button type="button" class="bill-tab" data-bill-tab="simulador" onclick="setClinicBillingTab('simulador')">Simulador</button>
      <button type="button" class="bill-tab" data-bill-tab="repasse" onclick="setClinicBillingTab('repasse')">Repasse</button>
    </div>
    <div class="bill-layout">
      <div class="bill-config">
        <p class="field-hint" id="bClinicTitle">Gestão → Clínicas → configurações financeiras. Precedência: exceção do atendimento → regra do procedimento → padrão da clínica.</p>

        <div class="bill-pane" data-bill-pane="padrao">
          <div class="field full"><label>Descreva a regra (texto livre)</label>
            <textarea id="bNotes" class="textarea" rows="3" placeholder="Ex.: 50% pra mim, desconta 10% de cartão dessa parte; a clínica me reembolsa os componentes.">${esc(billing.notes||'')}</textarea>
            <div class="row-actions" style="margin-top:8px">
              <button type="button" class="btn small primary" onclick="interpretClinicBillingAi()">✦ Interpretar com IA</button>
              <button type="button" class="btn small" onclick="applyClinicBillingPreset('gerlucia')">Preset Gerlúcia</button>
              <button type="button" class="btn small" onclick="applyClinicBillingPreset('closed')">Por procedimento</button>
              <button type="button" class="btn small" onclick="applyClinicBillingPreset('particular')">Particular 100%</button>
              <button type="button" class="btn small" onclick="applyClinicBillingPreset('mixed')">Fixo + %</button>
            </div>
          </div>
          <div class="bill-section-title">Como você divide o valor</div>
          <div id="bCategorySummary"></div>
          <div class="form-grid">
            <div class="field full"><label id="bShareModeLabel">Base do honorário</label>
              <select id="bShareMode" class="select" onchange="refreshClinicBillingPreview()">
                <option value="procedure" ${billing.shareMode==='procedure'?'selected':''}>Conforme cada procedimento (ficha)</option>
                <option value="percent" ${billing.shareMode==='percent'?'selected':''}>Porcentagem do valor praticado</option>
                <option value="fixed" ${billing.shareMode==='fixed'?'selected':''}>Valor fechado</option>
                <option value="mixed" ${billing.shareMode==='mixed'?'selected':''}>Fixo + percentual</option>
              </select>
            </div>
            <div class="field" id="bWrapPercent" ${billing.shareMode!=='percent'&&billing.shareMode!=='mixed'?'hidden':''}><label>% que você recebe</label><input id="bProPercent" type="number" min="0" max="100" step="0.01" class="input" value="${billing.professionalPercent}" oninput="refreshClinicBillingPreview()"></div>
            <div class="field" id="bWrapFixed" ${billing.shareMode!=='fixed'&&billing.shareMode!=='mixed'?'hidden':''}><label>Valor fixo (R$)</label><input id="bFixed" type="number" min="0" step="0.01" class="input" value="${billing.fixedAmount}" oninput="refreshClinicBillingPreview()"></div>
          </div>
          <div class="bill-section-title">Taxa de cartão (legado / fallback)</div>
          <label class="check-row"><input type="checkbox" id="bCardOn" ${billing.cardFeeEnabled?'checked':''} onchange="refreshClinicBillingPreview()"> Usar taxa legado quando a forma de pagamento for cartão</label>
          <div class="form-grid" id="bCardFields" ${billing.cardFeeEnabled?'':'hidden'}>
            <div class="field"><label>% da taxa</label><input id="bCardPct" type="number" min="0" max="100" step="0.01" class="input" value="${billing.cardFeePercent}" oninput="refreshClinicBillingPreview()"></div>
            <div class="field"><label>Incide sobre</label>
              <select id="bCardOnWhat" class="select" onchange="refreshClinicBillingPreview()">
                <option value="share" ${billing.cardFeeOn!=='practiced'?'selected':''}>Sua parte</option>
                <option value="practiced" ${billing.cardFeeOn==='practiced'?'selected':''}>Valor praticado</option>
              </select>
            </div>
            <div class="field"><label>Quem suporta</label>
              <select id="bCardWho" class="select" onchange="refreshClinicBillingPreview()">
                <option value="doctor" ${(billing.cardFeePaidBy||'doctor')==='doctor'?'selected':''}>Profissional</option>
                <option value="clinic" ${billing.cardFeePaidBy==='clinic'?'selected':''}>Clínica</option>
                <option value="split" ${billing.cardFeePaidBy==='split'?'selected':''}>Rateado</option>
              </select>
            </div>
          </div>
          <div class="bill-section-title">Materiais e reembolsos</div>
          <div class="form-grid">
            <div class="field full"><label>Quem arca com o material</label>
              <select id="bMatWho" class="select" onchange="refreshClinicBillingPreview()">
                <option value="doctor" ${billing.materialsPaidBy!=='clinic'?'selected':''}>Você (profissional)</option>
                <option value="clinic" ${billing.materialsPaidBy==='clinic'?'selected':''}>A clínica</option>
              </select>
            </div>
          </div>
          <label class="check-row"><input type="checkbox" id="bReimbComp" ${billing.reimburseComponents?'checked':''} onchange="refreshClinicBillingPreview()"> Reembolso de componentes</label>
          <label class="check-row"><input type="checkbox" id="bReimbMat" ${billing.reimburseMaterials?'checked':''} onchange="refreshClinicBillingPreview()"> Reembolso de materiais</label>
          <label class="check-row"><input type="checkbox" id="bReimbLab" ${billing.reimburseLab?'checked':''} onchange="refreshClinicBillingPreview()"> Reembolso de laboratório</label>
          <div class="field full" style="margin-top:12px"><label>Resumo curto (card da clínica)</label><input id="bAiSummary" class="input" value="${esc(billing.aiSummary||'')}"></div>
        </div>

        <div class="bill-pane" data-bill-pane="procedimentos" hidden>
          <p class="field-hint">Regras específicas por procedimento, com vigência opcional. Não alteram lançamentos já gravados.</p>
          <div id="bProcRules">${(billing.procedureRules||[]).length?billing.procedureRules.map(r=>procedureRuleRowHtml(r,state.procedures)).join(''):'<div class="empty">Nenhuma regra específica.</div>'}</div>
          <div class="row-actions" style="margin-top:10px"><button type="button" class="btn small" onclick="addClinicProcedureRule()">＋ Regra por procedimento</button></div>
        </div>

        <div class="bill-pane" data-bill-pane="taxas" hidden>
          <p class="field-hint">Pix, dinheiro e transferência não herdam taxa de cartão. Configure % / fixo por método.</p>
          <div id="bFeeSchedule" class="b-fee-list">${feeScheduleRowsHtml(billing)}</div>
        </div>

        <div class="bill-pane" data-bill-pane="simulador" hidden>
          <p class="field-hint">Teste a configuração sem gravar dados financeiros.</p>
          <div class="form-grid">
            <div class="field full"><label>Procedimento (opcional)</label><select id="bSimProc" class="select" onchange="refreshClinicBillingSimulator()"><option value="">— genérico —</option>${procOpts}</select></div>
            <div class="field"><label>Valor praticado (un.)</label><input id="bSimPracticed" type="number" class="input" value="${billing.examplePracticed||3000}" oninput="refreshClinicBillingSimulator()"></div>
            <div class="field"><label>Quantidade</label><input id="bSimQty" type="number" min="1" class="input" value="1" oninput="refreshClinicBillingSimulator()"></div>
            <div class="field"><label>Forma de pagamento</label><select id="bSimPay" class="select" onchange="refreshClinicBillingSimulator()"><option value="">(legado / sem método)</option>${payOpts}</select></div>
            <div class="field" id="bWrapSimInst" hidden><label>Parcelas</label><input id="bSimInst" type="number" min="1" class="input" value="2" oninput="refreshClinicBillingSimulator()"></div>
            <div class="field"><label>Componentes</label><input id="bSimComp" type="number" class="input" value="${billing.exampleComponents||0}" oninput="refreshClinicBillingSimulator()"></div>
            <div class="field"><label>Materiais</label><input id="bSimMat" type="number" class="input" value="${billing.exampleMaterials||0}" oninput="refreshClinicBillingSimulator()"></div>
            <div class="field"><label>Laboratório</label><input id="bSimLab" type="number" class="input" value="${billing.exampleLab||0}" oninput="refreshClinicBillingSimulator()"></div>
          </div>
          <!-- campos de exemplo legado (usados no preview padrão) -->
          <input type="hidden" id="bExPracticed" value="${billing.examplePracticed||3000}">
          <input type="hidden" id="bExComp" value="${billing.exampleComponents||0}">
          <input type="hidden" id="bExMat" value="${billing.exampleMaterials||0}">
          <input type="hidden" id="bExLab" value="${billing.exampleLab||0}">
          <div id="bSimResult" class="bill-sim-result"></div>
        </div>

        <div class="bill-pane" data-bill-pane="repasse" hidden>
          <p class="field-hint">Prazo de fechamento desta clínica. O demonstrativo em Recebíveis → Fechamento usa esta periodicidade.</p>
          <div class="form-grid">
            <div class="field full"><label>Periodicidade</label>
              <select id="bPayoutMode" class="select" onchange="refreshClinicBillingPreview()">
                <option value="after_days" ${(billing.payout?.mode||'after_days')==='after_days'?'selected':''}>Dias após o procedimento</option>
                <option value="weekly" ${billing.payout?.mode==='weekly'?'selected':''}>Semanal</option>
                <option value="biweekly" ${billing.payout?.mode==='biweekly'?'selected':''}>Quinzenal</option>
                <option value="monthly" ${billing.payout?.mode==='monthly'?'selected':''}>Mensal</option>
                <option value="fixed_day" ${billing.payout?.mode==='fixed_day'?'selected':''}>Dia fixo do mês</option>
                <option value="custom" ${billing.payout?.mode==='custom'?'selected':''}>Personalizado</option>
              </select>
            </div>
            <div class="field" id="bWrapPayoutDays"><label>Dias após</label><input id="bPayoutDays" type="number" min="0" class="input" value="${billing.payout?.daysAfter??30}" oninput="refreshClinicBillingPreview()"></div>
            <div class="field" id="bWrapPayoutDay" hidden><label>Dia fixo</label><input id="bPayoutDay" type="number" min="1" max="28" class="input" value="${billing.payout?.fixedDay??10}" oninput="refreshClinicBillingPreview()"></div>
            <div class="field full"><label>Observações do repasse</label><textarea id="bPayoutNotes" class="textarea" rows="2">${esc(billing.payout?.notes||'')}</textarea></div>
          </div>
        </div>
      </div>
      <aside class="bill-preview" id="bPreview"></aside>
    </div>
  `,()=>{
    const next=collectClinicBillingFromForm();
    // sincroniza exemplos do simulador se preenchidos
    if(num('bSimPracticed')>0) next.examplePracticed=num('bSimPracticed');
    next.exampleComponents=num('bSimComp');
    next.exampleMaterials=num('bSimMat');
    next.exampleLab=num('bSimLab');
    next.aiSummary=getv('bAiSummary')||next.aiSummary;
    state.clinics=state.clinics.map(x=>{
      if(x.id!==clinicId) return x;
      return {...x, billing:next, rule:next.aiSummary||next.notes||x.rule};
    });
    save();closeModal();renderAll();toast('Configurações financeiras salvas.');
  });
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  // sync example hidden fields when editing default tab numbers — keep bEx* for humanSummary
  const syncEx=()=>{
    const map=[['bExPracticed','bSimPracticed'],['bExComp','bSimComp'],['bExMat','bSimMat'],['bExLab','bSimLab']];
    map.forEach(([a,b])=>{
      const from=document.getElementById(b), to=document.getElementById(a);
      if(from&&to&&from.value) to.value=from.value;
    });
  };
  ['bSimPracticed','bSimComp','bSimMat','bSimLab'].forEach(id=>{
    document.getElementById(id)?.addEventListener('input',()=>{syncEx();});
  });
  refreshClinicBillingPreview();
}
function applyClinicBillingPreset(key){
  const p=window.ChevalierBilling?.presets?.()?.[key];
  if(!p) return;
  applyBillingToForm(p);
  toast('Preset aplicado — revise e salve.');
}
async function interpretClinicBillingAi(){
  const text=getv('bNotes');
  if(!text.trim()) return toast('Descreva a regra antes de interpretar.');
  const btn=[...document.querySelectorAll('.modal .btn')].find(b=>b.textContent.includes('Interpretar'));
  if(btn){btn.disabled=true;btn.textContent='Consultando OpenAI…';}
  try{
    const res=await fetch('api/billing-rule-ai.php',{
      method:'POST',
      headers:csrfHeaders({'Content-Type':'application/json'}),
      credentials:'same-origin',
      body:JSON.stringify({text,clinicName:getv('cNamePreview'),procedures:state.procedures.map(p=>({id:p.id,name:p.name,specialty:specialtyName(p.specialty||'')})),csrf:csrfToken()})
    });
    const data=await res.json().catch(()=>({}));
    applyCsrfFromResponse(data);
    if(res.status===401){location.href='login.php';return;}
    if(data.needsOpenAI){
      toast(data.error||'Configure a OpenAI em Configurações.');
      closeModal();go('config');refreshOpenAiSettings();
      return;
    }
    if(!data.ok || !data.billing){
      toast(data.error||'Falha na OpenAI.');
      return;
    }
    const cats=Array.isArray(data.billing.categories)?data.billing.categories:[];
    const procedureRules=cats.length?categoriesToProcedureRules(cats):collectClinicBillingFromForm().procedureRules;
    applyBillingToForm({...data.billing, notes:text, procedureRules});
    const nCats=billingCategoryGroups({procedureRules}).length;
    toast(nCats
      ? `IA separou ${nCats} categoria(s) com ${procedureRules.length} procedimento(s) + regra dos demais. Revise e salve.`
      : `OpenAI interpretou a regra${data.model?' · '+data.model:''}. Revise e salve.`);
  }catch(e){
    toast('Falha de rede ao chamar a OpenAI.');
  }finally{
    if(btn){btn.disabled=false;btn.textContent='✦ Interpretar com IA';}
  }
}
function clinicPriceRow(row={},fallbackPrice=0){
  const r=normalizeClinicPrice(row,fallbackPrice);
  const c=clinic(r.clinicId);
  const mode=r.receiveMode;
  const receive=honorariumFromPrice(r);
  return `<div class="clinic-price-row" data-clinic-id="${esc(r.clinicId)}">
    <div class="clinic-price-head"><span class="clinic-logo mini">${esc(c.color||'??')}</span><div><strong>${esc(c.name)}</strong><small>${esc(c.type||'')}</small></div></div>
    <div class="clinic-price-grid">
      <div class="field"><label>Valor praticado na clínica</label><input class="input cp-practiced" type="number" step="0.01" min="0" value="${r.practicedValue||''}" oninput="refreshClinicPriceRow(this)"></div>
      <div class="field"><label>Como eu recebo</label><select class="select cp-mode" onchange="toggleClinicPriceMode(this)">
        <option value="fixed" ${mode==='fixed'?'selected':''}>Valor fechado</option>
        <option value="percent" ${mode==='percent'?'selected':''}>Porcentagem</option>
        <option value="mixed" ${mode==='mixed'?'selected':''}>Fixo + %</option>
      </select></div>
      <div class="field cp-fixed-wrap" ${mode==='percent'?'hidden':''}><label>Valor fixo que eu recebo</label><input class="input cp-amount" type="number" step="0.01" min="0" value="${r.receiveAmount||''}" oninput="refreshClinicPriceRow(this)"></div>
      <div class="field cp-percent-wrap" ${mode==='fixed'?'hidden':''}><label>% que eu recebo</label><input class="input cp-percent" type="number" step="0.01" min="0" max="100" value="${r.receivePercent||''}" oninput="refreshClinicPriceRow(this)"></div>
    </div>
    <small class="cp-preview">Você recebe: <strong>${brl.format(receive)}</strong></small>
  </div>`;
}
function toggleClinicPriceMode(sel){
  const row=sel.closest('.clinic-price-row');
  if(!row)return;
  const mode=sel.value;
  row.querySelector('.cp-fixed-wrap').hidden=mode==='percent';
  row.querySelector('.cp-percent-wrap').hidden=mode==='fixed';
  refreshClinicPriceRow(sel);
}
function refreshClinicPriceRow(el){
  const row=el.closest?.('.clinic-price-row')||el;
  if(!row||!row.classList.contains('clinic-price-row'))return;
  const preview=row.querySelector('.cp-preview');
  if(!preview)return;
  const data={
    clinicId:row.dataset.clinicId,
    practicedValue:Number(row.querySelector('.cp-practiced')?.value||0),
    receiveMode:row.querySelector('.cp-mode')?.value||'fixed',
    receiveAmount:Number(row.querySelector('.cp-amount')?.value||0),
    receivePercent:Number(row.querySelector('.cp-percent')?.value||0)
  };
  preview.innerHTML=`Você recebe: <strong>${brl.format(honorariumFromPrice(data))}</strong>`;
}
function collectClinicPrices(){
  return [...document.querySelectorAll('.clinic-price-row')].map(row=>{
    const mode=row.querySelector('.cp-mode')?.value||'fixed';
    return {
      clinicId:row.dataset.clinicId,
      practicedValue:Number(row.querySelector('.cp-practiced')?.value||0),
      receiveMode:['percent','mixed'].includes(mode)?mode:'fixed',
      receiveAmount:Number(row.querySelector('.cp-amount')?.value||0),
      receivePercent:Number(row.querySelector('.cp-percent')?.value||0)
    };
  }).filter(x=>x.clinicId);
}
function openProcedureModal(editId=''){
  const p=state.procedures.find(x=>x.id===editId)||{items:[],extra:0,price:0,clinicPrices:[],specialty:'clinica',kind:'clinico'};
  const map=Object.fromEntries((p.clinicPrices||[]).map(x=>[x.clinicId,x]));
  const clinicRows=state.clinics.map(c=>clinicPriceRow(map[c.id]?{...map[c.id],clinicId:c.id}:{clinicId:c.id,practicedValue:p.price||0,receiveMode:'fixed',receiveAmount:p.price||0,receivePercent:100},p.price||0)).join('')
    ||'<div class="empty">Cadastre clínicas para definir valores por unidade.</div>';
  const rows=(p.items&&p.items.length?p.items:[{}]).map(procItemRow).join('');
  const specOpts=DENTAL_PROCEDURE_SPECIALTIES.map(s=>`<option value="${esc(s.id)}" ${s.id===(p.specialty||'clinica')?'selected':''}>${esc(s.name)}</option>`).join('');
  openModal(editId?'Editar procedimento':'Novo procedimento',`<div class="form-grid">
    <div class="field full"><label>Procedimento</label><input id="pName" class="input" value="${esc(p.name||'')}"></div>
    <div class="field"><label>Especialidade</label><select id="pSpecialty" class="select">${specOpts}</select></div>
    <div class="field"><label>Tipo</label><select id="pKind" class="select"><option value="clinico" ${(p.kind||'clinico')!=='cirurgico'?'selected':''}>Clínico</option><option value="cirurgico" ${p.kind==='cirurgico'?'selected':''}>Cirúrgico</option></select></div>
    <div class="field"><label>Preço base de referência</label><input id="pPrice" type="number" step="0.01" class="input" value="${p.price??''}"><small class="field-hint">Pode deixar 0 e precificar depois.</small></div>
    <div class="field"><label>Laboratório / extra</label><input id="pExtra" type="number" step="0.01" class="input" value="${p.extra??0}"></div>
    <div class="field full"><label>Valor praticado e recebimento por clínica</label>
      <p class="field-hint">Em cada clínica, informe o valor praticado e se você recebe valor fechado (integral) ou porcentagem desse valor.</p>
      <div id="clinicPrices" class="clinic-price-list">${clinicRows}</div>
    </div>
    <div class="field full"><label>Materiais utilizados (uso fracionado × custo unitário)</label><p class="field-hint">Informe o uso real (ex.: 0,3 g de cimento). “Sugerir com OpenAI” preenche consumo clínico fracionado.</p><div id="procItems">${rows}</div><div class="row-actions"><button type="button" class="btn small" onclick="document.getElementById('procItems').insertAdjacentHTML('beforeend', procItemRow())">＋ Material</button><button type="button" class="btn small primary" data-ai-busy="primary" onclick="applySuggestedMaterialsToProcedureForm()">✦ Sugerir com OpenAI</button></div></div>
  </div>`,()=>{
    if(!getv('pName'))return toast('Informe o nome do procedimento.');
    const items=collectProcItems();
    const obj={id:editId||uid(),name:getv('pName'),specialty:getv('pSpecialty')||'clinica',kind:getv('pKind')||'clinico',price:num('pPrice'),extra:num('pExtra'),items,clinicPrices:collectClinicPrices()};
    if(stockEnabled() && window.ChevalierNfe?.procedureNeedsStockGate?.(obj)){
      const gated=items.filter(it=>isGatedStockMaterial(material(it.materialId)));
      if(!gated.length){
        return toast('Procedimento de implante/enxerto/componente precisa listar os materiais do estoque utilizados.');
      }
    }
    if(editId) state.procedures=state.procedures.map(x=>x.id===editId?obj:x); else state.procedures.push(obj);
    save();closeModal();renderAll();if(editId) showCostSheet(editId);toast('Procedimento salvo. Custo recalculado com os preços atuais do estoque.');
  });
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
}
function syncPatientHonorarium(){
  const clinicEl=document.getElementById('fClinic')||document.getElementById('rClinic');
  const procEl=document.getElementById('fProc')||document.getElementById('rProc');
  const valueEl=document.getElementById('fValue')||document.getElementById('rValue');
  const hint=document.getElementById('fHonorHint')||document.getElementById('rHonorHint');
  if(!clinicEl||!procEl||!valueEl)return;
  const row=clinicPriceFor(procEl.value,clinicEl.value);
  const honor=honorariumFromPrice(row);
  valueEl.value=honor;
  if(hint){
    hint.textContent=row.receiveMode==='percent'
      ? `Sugerido: ${row.receivePercent}% de ${brl.format(row.practicedValue)} = ${brl.format(honor)}`
      : `Sugerido: valor fechado ${brl.format(honor)} (praticado ${brl.format(row.practicedValue)})`;
  }
}
function wireHonorariumAutosuggest(clinicId,procId){
  const clinicEl=document.getElementById(clinicId);
  const procEl=document.getElementById(procId);
  if(!clinicEl||!procEl)return;
  clinicEl.addEventListener('change',syncPatientHonorarium);
  procEl.addEventListener('change',syncPatientHonorarium);
}
function openCostModal(editId=''){
  const cur=state.costs.find(x=>x.id===editId);
  if(cur && window.ChevalierCostLink?.isNfeCost(cur)) return openNfeRecordModal(editId);
  const types=['IMPLANTE','LAB','BIOMATERIAL','INSUMOS','COMPONENTES','EQUIPAMENTO','ALUGUEL','Transporte','Alimentação','IMPOSTO E CRO','Consultoria','BOLETO'];
  const c=state.costs.find(x=>x.id===editId)||{};
  openModal(editId?'Editar custo':'Novo custo',`<div class="form-grid"><div class="field full"><label>Descrição / beneficiário</label><input id="xDesc" class="input" value="${esc(c.desc||'')}"></div><div class="field"><label>Tipo</label><select id="xType" class="select">${types.map(x=>`<option ${x===c.type?'selected':''}>${x}</option>`).join('')}</select></div><div class="field"><label>Centro de custo</label><select id="xCenter" class="select"><option>Geral</option>${state.clinics.map(cl=>`<option ${cl.name===(c.center||'')?'selected':''}>${esc(cl.name)}</option>`).join('')}</select></div><div class="field"><label>Data</label><input id="xDate" type="date" class="input" value="${c.date||todayISO()}"></div><div class="field"><label>Vencimento</label><input id="xDue" type="date" class="input" value="${c.due||addDays(7)}"></div><div class="field"><label>Forma de pagamento</label><select id="xMethod" class="select">${['PIX','BOLETO À VISTA','BOLETO PARCELADO','CRÉDITO','DÉBITO','DINHEIRO'].map(x=>`<option ${x===c.method?'selected':''}>${x}</option>`).join('')}</select></div><div class="field"><label>Valor</label><input id="xValue" type="number" step="0.01" class="input" value="${c.value??''}"></div><div class="field"><label>Parcela</label><input id="xInstallment" class="input" value="${esc(c.installment||'')}" placeholder="Ex.: 2/6"></div><div class="field"><label>Status</label><select id="xStatus" class="select">${['À PAGAR','PAGO','PARCELADO','ATRASADO'].map(x=>`<option ${x===c.status?'selected':''}>${x}</option>`).join('')}</select></div>${c.boletoLine?`<div class="field full"><label>Linha digitável</label><input class="input" value="${esc(c.boletoLine)}" disabled></div>`:''}</div>`,()=>{
    if(!getv('xDesc'))return toast('Informe a descrição.');
    const obj={...c,id:editId||uid(),desc:getv('xDesc'),type:getv('xType'),center:getv('xCenter'),date:getv('xDate'),due:getv('xDue'),method:getv('xMethod'),value:num('xValue'),status:getv('xStatus'),installment:getv('xInstallment'),boletoLine:c.boletoLine||''};
    if(editId) state.costs=state.costs.map(x=>x.id===editId?obj:x); else state.costs.unshift(obj);
    save();closeModal();renderAll();toast('Custo salvo.');
  })
}
function openMaterialModal(editId=''){
  const m=state.materials.find(x=>x.id===editId)||{};
  const typeOpts=catalogTypeOptions(m.type||'');
  openModal(editId?'Editar material':'Novo material',`<div class="form-grid"><div class="field full"><label>Material</label><input id="mName" class="input" value="${esc(m.name||'')}"></div><div class="field"><label>Marca</label><input id="mBrand" class="input" value="${esc(m.brand||'')}"></div><div class="field"><label>Categoria</label><select id="mType" class="select"><option value="">Selecione…</option>${typeOpts}</select><small class="field-hint">Cirurgia, implante, prótese, endodontia e uso comum.</small></div><div class="field"><label>Fornecedor</label><input id="mSupplier" class="input" value="${esc(m.supplier||'')}"></div><div class="field full"><label>Código de barras (EAN / interno)</label><input id="mBarcode" class="input" value="${esc(m.barcode||'')}" placeholder="Escaneie ou digite o código"><small class="field-hint">Usado pelo leitor para localizar o material.</small></div><div class="field"><label>Embalagem</label><input id="mPack" class="input" value="${esc(m.pack||'')}" placeholder="Ex.: 50 tubetes" oninput="document.getElementById('mUnit').value=unitCostFromPack(Number(document.getElementById('mPrice').value||0),this.value)"></div><div class="field"><label>Preço total da embalagem</label><input id="mPrice" type="number" step="0.01" class="input" value="${m.price??''}" oninput="document.getElementById('mUnit').value=unitCostFromPack(Number(this.value||0),document.getElementById('mPack').value)"></div><div class="field"><label>Custo unitário fracionado</label><input id="mUnit" type="number" step="0.001" class="input" value="${m.unitCost??''}"><small class="field-hint">Calculado automaticamente: preço ÷ unidades da embalagem.</small></div><div class="field" ${stockEnabled()?'':'hidden'}><label>Quantidade atual</label><input id="mStock" type="number" class="input" value="${m.stock??0}"></div><div class="field" ${stockEnabled()?'':'hidden'}><label>Estoque mínimo</label><input id="mMin" type="number" class="input" value="${m.min??1}"></div></div>`,()=>{
    if(!getv('mName'))return toast('Informe o material.');
    const pack=getv('mPack'); const price=num('mPrice');
    const obj={id:editId||uid(),name:getv('mName'),brand:getv('mBrand'),type:getv('mType'),supplier:getv('mSupplier'),barcode:getv('mBarcode').trim(),pack,price,unitCost:num('mUnit')||unitCostFromPack(price,pack)||price,stock:num('mStock'),min:num('mMin'),updated:todayISO()};
    if(editId) state.materials=state.materials.map(x=>x.id===editId?obj:x); else state.materials.push(obj);
    save();closeModal();renderAll();toast('Material salvo.');
  })
}
function openPayrollModal(editId=''){
  const f=state.payroll.find(x=>x.id===editId)||{};
  openModal(editId?'Editar folha':'Novo lançamento de folha',`<div class="form-grid"><div class="field full"><label>Profissional</label><input id="fPayName" class="input" value="${esc(f.name||'')}"></div><div class="field"><label>Tipo</label><select id="fPayType" class="select">${['Fixo','Diária','Comissão','Produção'].map(x=>`<option ${x===f.type?'selected':''}>${x}</option>`).join('')}</select></div><div class="field"><label>Competência</label><input id="fPayPeriod" class="input" value="${esc(f.period||'09/2026')}"></div><div class="field"><label>Centro</label><select id="fPayCenter" class="select"><option>Geral</option>${state.clinics.map(c=>`<option ${c.name===f.center?'selected':''}>${esc(c.name)}</option>`).join('')}</select></div><div class="field"><label>Valor</label><input id="fPayValue" type="number" class="input" value="${f.value??''}"></div><div class="field"><label>Status</label><select id="fPayStatus" class="select"><option ${f.status!=='Pago'?'selected':''}>A pagar</option><option ${f.status==='Pago'?'selected':''}>Pago</option></select></div></div>`,()=>{
    if(!getv('fPayName'))return toast('Informe o profissional.');
    const obj={id:editId||uid(),name:getv('fPayName'),type:getv('fPayType'),period:getv('fPayPeriod'),center:getv('fPayCenter'),value:num('fPayValue'),status:getv('fPayStatus')};
    if(editId) state.payroll=state.payroll.map(x=>x.id===editId?obj:x); else state.payroll.push(obj);
    save();closeModal();renderAll();toast('Folha salva.');
  })
}
function openReceivableModal(type=''){
  ensurePeople();
  const initialClinic=type==='prestacao'?(serviceClinicFilter||'allon'):'particular';
  const seedProc=state.procedures.find(p=>p.id==='p1')?.id||state.procedures[0]?.id||'';
  const seedLines=seedProc?[{procedureId:seedProc,qty:1}]:[];
  const bom=combinedProcedureMaterials(seedLines);
  const needsGate=treatmentNeedsStockGate(seedLines);
  openModal(type==='prestacao'?'Lançar honorário (prestação)':'Novo recebível',`<div class="form-grid">
    <div class="field full"><label>Paciente (cadastro)</label>
      <select id="rPerson" class="select" onchange="onReceivablePersonChange()">${personOptionsHtml('')}</select>
    </div>
    <div class="field full"><label>Nome no lançamento</label><input id="rName" class="input" placeholder="Preenchido pelo cadastro ou digitado"></div>
    <div class="field full"><label>Clínica</label><select id="rClinic" class="select" onchange="recalcReceivableTotals()">${clinicOptions(initialClinic)}</select></div>
    <div class="field full"><label>Composição do tratamento</label>
      <p class="field-hint">Ex.: plantio + enxerto. Adicione quantos procedimentos precisar.</p>
      <div id="fTreatLines" class="treat-list">${seedProc?treatmentLineRow({procedureId:seedProc},initialClinic):''}</div>
      <div class="treat-add">
        <select id="fAddProc" class="select">${procOptionsGrouped('')}</select>
        <button type="button" class="btn small" onclick="addTreatmentLine();recalcReceivableTotals();syncReceivableConsume()">＋ Adicionar</button>
      </div>
    </div>
    <div class="field full"><label>${stockEnabled()?'Materiais do estoque':'Materiais e custos'}</label>
      <p class="field-hint">${needsGate?'Obrigatório: informe implante / enxerto / componente com saldo.':stockEnabled()?'Baixa automática do estoque conforme o consumo.':'Materiais usados: entram no custo do tratamento.'}</p>
      <div id="fConsumeList" class="consume-list">${(bom.items.length?bom.items:[{}]).map(consumeRow).join('')}</div>
      <div class="row-actions" style="margin-top:8px"><button type="button" class="btn small" onclick="document.getElementById('fConsumeList').insertAdjacentHTML('beforeend', consumeRow());refreshConsumeTotals()">＋ Item</button></div>
      <div class="consume-total" id="fConsumeTotal"></div>
    </div>
    <div class="field"><label>Honorário a receber</label><input id="rValue" type="number" step="0.01" class="input" oninput="autoTreatStatus('r')"><small id="rHonorHint" class="field-hint">Calculado pela regra de cada procedimento na clínica.</small></div>
    <div class="field"><label>Recebido</label><input id="rReceived" type="number" step="0.01" class="input" value="0" oninput="autoTreatStatus('r')"></div>
    <div class="field"><label>Vencimento</label><input id="rDue" type="date" class="input" value="${addDays(7)}"></div>
    <div class="field"><label>Status</label><select id="rStatus" class="select">${statusOptions()}</select></div>
    <div class="field full"><label>Progresso</label><select id="rProgress" class="select"><option>Orçamento</option><option selected>Em tratamento</option><option>Planejar caso</option><option>Em fila / agendado</option><option>Aguardo pós Cirúrgico</option><option>Aguardando cicatrização</option><option>Aguardando moldagem</option><option>Moldagem</option><option>Enviado para Laboratório</option><option>Alta</option></select></div>
  </div>`,()=>{
    if(!getv('rName'))return toast('Informe o paciente.');
    const lines=collectTreatmentLines();
    if(!lines.length) return toast('Adicione ao menos um procedimento.');
    const cl=getv('rClinic');
    refreshConsumeTotals();
    const consumed=collectConsumeItems();
    const gate=treatmentNeedsStockGate(lines);
    const stockCheck=validateStockForSave(consumed,{requireGated:gate});
    if(!stockCheck.ok) return toast(stockCheck.error);
    const settled=settleLines(lines,cl);
    let personRef=getv('rPerson');
    if(personRef==='__new__' || !personRef){
      const pe=emptyPerson({
        name:getv('rName').trim(),
        phone:'',
        clinicId:cl,
        vinculo:cl==='particular'?'Particular':'Parceira'
      });
      state.people.unshift(pe);
      personRef=pe.id;
    }
    const matCost=consumed.reduce((s,it)=>s+Number(material(it.materialId).unitCost||0)*Number(it.qty||0),0);
    const compCost=consumed.reduce((s,it)=>{
      const m=material(it.materialId);
      return s+(isGatedStockMaterial(m)&&/componente|pilar|transfer|an[aá]logo/i.test(`${m.type} ${m.name}`)?Number(m.unitCost||0)*Number(it.qty||0):0);
    },0);
    state.patients.unshift({
      id:uid(),personId:personRef,name:getv('rName'),origin:cl==='particular'?'Particular':'Prestação',clinicId:cl,
      procedureId:lines[0].procedureId,lines,date:todayISO(),value:num('rValue'),received:num('rReceived'),due:getv('rDue'),status:getv('rStatus'),
      cost:Math.round((matCost-compCost)*100)/100,lab:settled.costs.lab,components:Math.round(compCost*100)/100,clinical:0,progress:getv('rProgress')||'Em tratamento',consumedItems:consumed,
      billingSnap:window.ChevalierBilling?.snapshotSettlement
        ? ChevalierBilling.snapshotSettlement(settled)
        : {cardFee:settled.cardFee,reimbursement:settled.reimbursement,netShare:settled.netShare,grossShare:settled.grossShare,receivable:settled.receivable,ruleSource:settled.ruleSource||'clinic'}
    });
    applyStockConsumption(consumed,false);
    syncProductionFromPatient(state.patients[0]);
    save();closeModal();renderAll();toast('Lançamento salvo com baixa de estoque.');
  });
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  document.getElementById('fConsumeList')?.addEventListener('change',e=>{if(e.target.classList.contains('ci-mat')) refreshConsumeTotals();});
  refreshConsumeTotals();
  recalcReceivableTotals();
}
function syncReceivableConsume(){
  const box=document.getElementById('fConsumeList');
  if(!box) return;
  const bom=combinedProcedureMaterials(collectTreatmentLines());
  if(bom.items.length) box.innerHTML=bom.items.map(consumeRow).join('');
  refreshConsumeTotals();
}
window.syncReceivableConsume=syncReceivableConsume;
function onReceivablePersonChange(){
  const id=getv('rPerson');
  if(!id || id==='__new__') return;
  const pe=personById(id);
  if(!pe) return;
  const nameEl=document.getElementById('rName');
  const clinicEl=document.getElementById('rClinic');
  if(nameEl) nameEl.value=pe.name;
  if(clinicEl && pe.clinicId){ clinicEl.value=pe.clinicId; recalcReceivableTotals(); }
}
window.onReceivablePersonChange=onReceivablePersonChange;
function recalcReceivableTotals(){
  const clinicId=getv('rClinic')||'';
  syncTreatLineDefaults(clinicId);
  const lines=collectTreatmentLines();
  const settled=settleLines(lines,clinicId);
  const valueEl=document.getElementById('rValue');
  const hint=document.getElementById('rHonorHint');
  if(valueEl && clinicId){ valueEl.value=String(settled.receivable); autoTreatStatus('r'); }
  updateTreatLineHints(settled,clinicId);
  if(hint) hint.textContent=treatHonorHintText(lines,settled);
}
function openStockModal(prefillId=''){
  // estoque desligado: o código de barras abre o cadastro do material (preço/custo)
  if(!stockEnabled()) return prefillId?openMaterialModal(prefillId):toast('Controle de estoque desligado (Configurações). Os materiais seguem só com preço e custo.');
  const selected=prefillId||(state.materials[0]?.id||'');
  openModal('Movimentar estoque',`<div class="form-grid"><div class="field full"><label>Material</label><select id="sMaterial" class="select">${state.materials.map(m=>`<option value="${m.id}" ${m.id===selected?'selected':''}>${esc(m.name)} · saldo ${m.stock}${m.barcode?' · '+esc(m.barcode):''}</option>`).join('')}</select></div><div class="field"><label>Movimento</label><select id="sType" class="select"><option value="in">Entrada</option><option value="out">Saída / consumo</option></select></div><div class="field"><label>Quantidade</label><input id="sQty" type="number" class="input" value="1"></div><div class="field"><label>Custo unitário (entrada)</label><input id="sUnitCost" type="number" step="0.001" class="input" placeholder="Opcional — recalcula custo médio"></div></div>`,()=>{
    const m=state.materials.find(x=>x.id===getv('sMaterial'));if(!m)return;
    const q=num('sQty');
    if(q<=0) return toast('Informe a quantidade.');
    if(getv('sType')==='in'){
      const uc=num('sUnitCost')||Number(m.unitCost||0);
      if(window.ChevalierNfe?.receiveStock) ChevalierNfe.receiveStock(m,q,uc,{});
      else m.stock=Number(m.stock||0)+q;
    }else{
      if(isGatedStockMaterial(m) && q>Number(m.stock||0)){
        return toast(`Estoque insuficiente para “${m.name}” (saldo ${m.stock}).`);
      }
      m.stock=Math.max(0,Number(m.stock)-q);
    }
    ensureStockCollections();
    state.stockLedger.unshift({id:uid(),at:new Date().toISOString(),type:getv('sType')==='in'?'manual_in':'manual_out',materialId:m.id,qty:q,unitCost:Number(m.unitCost||0),name:m.name});
    save();closeModal();renderAll();toast('Estoque atualizado.');
  })
}
function openNfeImportModal(){
  if(!window.ChevalierNfe?.parseNfeXml){
    return toast('Módulo de NF-e não carregou. Recarregue a página.');
  }
  ensureStockCollections();
  let draft=null;
  openModal('Importar NF-e (XML ou PDF)',`
    <div class="form-grid">
      <div class="field full">
        <label>Arquivo da NF-e (XML ou PDF/DANFE)</label>
        <input id="nfeFile" type="file" class="input" accept=".xml,text/xml,application/xml,.pdf,application/pdf">
        <p class="field-hint">O XML é lido direto e é o mais preciso. O PDF (DANFE) é lido pela IA. Nesse caso, confira quantidades e valores antes de aplicar. Cada item será associado a um material cadastrado ou cadastrado como novo; o custo unitário do material é atualizado.</p>
      </div>
      <div class="field full">
        <label>Pagamento da nota</label>
        <select id="nfePayment" class="select">
          <option value="boleto" selected>Boleto / parcelado: vou vincular os boletos desta NF</option>
          <option value="paid">Já paga à vista (Pix, cartão, dinheiro): lança o pagamento como pago</option>
        </select>
        <p class="field-hint">A NF não é custo: ela agrupa os boletos desta compra e dá entrada no estoque. O custo são os boletos (ou o pagamento à vista).</p>
      </div>
      <div class="field full" id="nfeMeta" hidden></div>
      <div class="field full" id="nfeItemsWrap" hidden>
        <label>Itens da nota</label>
        <div class="table-wrap"><table>
          <thead><tr><th></th><th>Produto</th><th>Qtd</th><th>R$ un.</th><th>${stockEnabled()?'Material no estoque':'Material'}</th></tr></thead>
          <tbody id="nfeItemsBody"></tbody>
        </table></div>
      </div>
    </div>
  `,()=>{
    if(!draft?.items?.length) return toast('Selecione o XML ou o PDF da NF-e.');
    // sync UI → draft
    draft.items.forEach((it,i)=>{
      const row=document.querySelector(`.nfe-row[data-idx="${i}"]`);
      if(!row) return;
      it.selected=!!row.querySelector('.nfe-sel')?.checked;
      const qtyEl=row.querySelector('.nfe-qty');
      const costEl=row.querySelector('.nfe-cost');
      if(qtyEl) it.qty=Math.max(0, parseMoneyInput(qtyEl.value));
      if(costEl) it.unitCost=Math.max(0, parseMoneyInput(costEl.value));
      const mode=row.querySelector('.nfe-mode')?.value||'';
      if(mode==='__new__'){
        it.createNew=true;
        it.materialId='';
      }else{
        it.createNew=false;
        it.materialId=mode;
      }
    });
    const selected=draft.items.filter(it=>it.selected);
    if(!selected.length) return toast('Marque ao menos um item.');
    if(selected.some(it=>!(it.qty>0))) return toast('Informe a quantidade de cada item marcado.');
    const missing=selected.filter(it=>!it.createNew && !it.materialId);
    if(missing.length) return toast('Associe cada item a um material ou escolha “Cadastrar novo”.');
    const payment=getv('nfePayment')||'boleto';
    const result=ChevalierNfe.applyImport(state, draft, {uid, payment});
    if(!result.count) return toast('Nenhum item aplicado.');
    save();closeModal();renderAll();
    toast(stockEnabled()
      ? `NF-e importada: ${result.count} item(ns) entraram no estoque. Custos de procedimento atualizados.`
      : `NF-e importada: ${result.count} item(ns) · custos dos materiais atualizados. A compra está em Custos.`);
    // boletos desta compra já lançados antes? oferece o vínculo na hora
    const L=window.ChevalierCostLink;
    const nfCost=result.costId&&state.costs.find(c=>c.id===result.costId);
    if(payment==='boleto' && L && nfCost && L.suggestBoletosForNfe(nfCost,state).ids.length){
      setTimeout(()=>openNfeLinkModal(nfCost.id),350);
    }
  });
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  document.getElementById('modalSave').textContent=stockEnabled()?'Aplicar no estoque':'Importar NF-e';
  const renderDraft=()=>{
    const meta=document.getElementById('nfeMeta');
    const wrap=document.getElementById('nfeItemsWrap');
    const body=document.getElementById('nfeItemsBody');
    const fromPdf=draft.source==='pdf';
    const dup=ChevalierNfe.findDuplicateImport?.(state, draft.meta);
    if(meta){
      meta.hidden=false;
      meta.innerHTML=`<div class="card" style="padding:12px"><strong>NF ${esc(draft.meta.number||'—')}</strong> · série ${esc(draft.meta.series||'—')} · ${esc(draft.meta.date||'—')}<div class="cell-sub">${esc(draft.meta.supplier||'')} · total ${brl.format(draft.meta.total||0)}${fromPdf?' · lida do PDF pela IA':''}</div>`
        +(fromPdf?`<p class="field-hint" style="margin:8px 0 0">Confira produto, quantidade e valor de cada linha com o DANFE. Você pode corrigir aqui antes de aplicar.</p>`:'')
        +(dup?`<p class="field-hint" style="margin:8px 0 0;color:var(--red)">Atenção: esta nota parece já ter sido importada em ${esc(fmtDate(String(dup.at||'').slice(0,10)))}. Aplicar de novo soma o estoque outra vez.</p>`:'')
        +`</div>`;
    }
    if(wrap) wrap.hidden=false;
    if(body){
      body.innerHTML=draft.items.map((it,i)=>{
        const selected=it.materialId||(it.createNew?'__new__':'');
        const opts=[`<option value="__new__" ${selected==='__new__'?'selected':''}>＋ Cadastrar novo material</option>`]
          .concat(state.materials.slice().sort((a,b)=>a.name.localeCompare(b.name,'pt-BR')).map(m=>`<option value="${m.id}" ${m.id===selected?'selected':''}>${esc(m.name)}${stockEnabled()?` · saldo ${m.stock}`:` · ${brl.format(m.unitCost||0)}`}</option>`))
          .join('');
        const qtyCell=fromPdf?`<input type="number" class="input nfe-qty" min="0" step="any" value="${it.qty}" style="width:84px" aria-label="Quantidade">`:`${it.qty}`;
        const costCell=fromPdf?`<input type="number" class="input nfe-cost" min="0" step="any" value="${Math.round((Number(it.unitCost)||0)*10000)/10000}" style="width:104px" aria-label="Valor unitário">`:`${brl.format(it.unitCost||0)}`;
        return `<tr class="nfe-row" data-idx="${i}">
          <td><input type="checkbox" class="nfe-sel" ${it.selected!==false?'checked':''}></td>
          <td><strong>${esc(it.name)}</strong><div class="cell-sub">${it.barcode?`EAN ${esc(it.barcode)} · `:''}${esc(it.unit||'UN')}</div></td>
          <td>${qtyCell}</td>
          <td>${costCell}</td>
          <td><select class="select nfe-mode">${opts}</select></td>
        </tr>`;
      }).join('');
    }
  };
  const readPdfDraft=async(file)=>{
    const meta=document.getElementById('nfeMeta');
    if(meta){ meta.hidden=false; meta.innerHTML=`<div class="card" style="padding:12px"><strong>Lendo o PDF…</strong><div class="cell-sub">A IA está extraindo os itens da nota. Pode levar alguns segundos.</div></div>`; }
    const pdf=await ChevalierNfe.readPdfForAi(file);
    const r=await fetch('api/nfe-pdf-ai.php',{
      method:'POST',
      headers:csrfHeaders({'Content-Type':'application/json'}),
      credentials:'same-origin',
      body:JSON.stringify({text:pdf.text, images:pdf.images, fileName:file.name, csrf:csrfToken()})
    });
    let data={};
    try{ data=await r.json(); applyCsrfFromResponse(data); }catch(_){}
    if(r.status===401){ location.href='login.php'; throw new Error('Sessão expirada.'); }
    if(!r.ok || !data.ok) throw new Error(data.error||'Não consegui ler o PDF. Tente o XML da NF-e.');
    return ChevalierNfe.draftFromAi(data, pdf.text);
  };
  document.getElementById('nfeFile')?.addEventListener('change', async (ev)=>{
    const file=ev.target.files?.[0];
    if(!file) return;
    const saveBtn=document.getElementById('modalSave');
    draft=null;
    document.getElementById('nfeItemsWrap')?.setAttribute('hidden','');
    try{
      if(saveBtn) saveBtn.disabled=true;
      const parsed=ChevalierNfe.isPdfFile?.(file)
        ? await readPdfDraft(file)
        : ChevalierNfe.parseNfeXml(await file.text());
      draft=ChevalierNfe.autoMatchDraft(parsed, state.materials);
      renderDraft();
    }catch(err){
      draft=null;
      const meta=document.getElementById('nfeMeta');
      if(meta){ meta.hidden=true; meta.innerHTML=''; }
      toast(err.message||'Falha ao ler a NF-e');
    }finally{
      if(saveBtn) saveBtn.disabled=false;
    }
  });
}
window.openNfeImportModal=openNfeImportModal;

function boletoDraftFromFields(){
  if(!window.ChevalierScan) return null;
  const linha=ChevalierScan.onlyDigits(getv('bLinha'));
  const parsed=linha?ChevalierScan.parseBoletoDigits(linha):null;
  return {
    desc:getv('bBeneficiary')||parsed?.beneficiary||'Boleto',
    beneficiary:getv('bBeneficiary')||parsed?.beneficiary||'',
    value:num('bValue')||parsed?.value||0,
    due:getv('bDue')||parsed?.due||'',
    installment:getv('bInstallment'),
    boletoLine:parsed?.linha||linha,
    type:getv('bType')||'BOLETO',
    center:getv('bCenter')||'Geral',
    method:getv('bMethod')||'BOLETO À VISTA',
    status:getv('bStatus')||'À PAGAR',
    date:todayISO()
  };
}
function renderBoletoConflictBox(draft){
  const box=document.getElementById('bConflict');
  if(!box||!window.ChevalierScan) return [];
  const conflicts=ChevalierScan.findCostConflicts(draft,state.costs);
  if(!conflicts.length){
    box.hidden=true; box.innerHTML='';
    return [];
  }
  box.hidden=false;
  box.innerHTML=`<strong>Possível duplicata encontrada</strong>
    Já existe ${conflicts.length} lançamento(s) parecido(s) em Custos:
    <ul>${conflicts.slice(0,4).map(c=>`<li>${esc(c.desc)} · ${brl.format(c.value)} · venc. ${fmtDate(c.due)} · ${esc(c.status)}</li>`).join('')}</ul>
    Revise antes de continuar.`;
  return conflicts;
}
function fillBoletoForm(data){
  if(!data) return;
  if(data.linha||data.barcode){
    const line=data.linha||data.barcode;
    const el=document.getElementById('bLinha');
    if(el) el.value=ChevalierScan.formatLinha(line);
  }
  if(data.beneficiary!=null && document.getElementById('bBeneficiary')) document.getElementById('bBeneficiary').value=data.beneficiary;
  if(data.bankName && !data.beneficiary && document.getElementById('bBeneficiary')) document.getElementById('bBeneficiary').value=data.bankName;
  if(data.value!=null && document.getElementById('bValue')) document.getElementById('bValue').value=data.value;
  if(data.due && document.getElementById('bDue')) document.getElementById('bDue').value=data.due;
  if(data.installment && document.getElementById('bInstallment')) document.getElementById('bInstallment').value=data.installment;
  if(Number(data.value)>0 && data.installment){
    const method=document.getElementById('bMethod');
    if(method) method.value='BOLETO PARCELADO';
  }
  const st=document.getElementById('bScanStatus');
  if(st) st.textContent=`Lido: ${data.bankName||data.beneficiary||'boleto'} · ${brl.format(data.value||0)} · venc. ${data.due?fmtDate(data.due):'—'}`;
  renderBoletoConflictBox(boletoDraftFromFields());
}
async function applyBoletoDigits(raw){
  const parsed=ChevalierScan.parseBoletoDigits(raw);
  if(!parsed){ toast('Linha digitável inválida.'); return null; }
  fillBoletoForm(parsed);
  return parsed;
}
async function processBoletoDocument(file){
  const st=document.getElementById('bScanStatus');
  if(st) st.textContent='Lendo o documento e identificando o tipo…';
  try{
    const wrap=document.querySelector('#boletoScan .scan-video-wrap');
    const guide=document.querySelector('#boletoScan .scan-frame');
    const result=await ChevalierScan.readDocumentFromFile(file,{wrapEl:wrap,guideEl:guide});
    if(result.guide){ askTaxGuideProceed(result.guide); return; }
    if(result.docType==='nfe'){ offerNfeFromScan(); return; }
    if(result.parsed && (result.parsed.value!=null || result.parsed.linha || result.parsed.barcode)){
      fillBoletoForm(result.parsed);
      if(st) st.textContent='Dados identificados — confirme para lançar.';
      askBoletoProceed(result.parsed);
      return;
    }
    if(st) st.textContent='Não identifiquei o documento automaticamente. Cole a linha digitável ou tente outra foto/PDF.';
    toast('Não foi possível ler o documento automaticamente.');
  }catch(err){
    if(st) st.textContent=err.message||'Falha na leitura.';
    toast(err.message||'Falha ao analisar o boleto.');
  }
}
function askBoletoProceed(parsed){
  if(!parsed) return;
  const draft=boletoDraftFromFields()||{
    desc:parsed.beneficiary||parsed.bankName||'Boleto',
    beneficiary:parsed.beneficiary||parsed.bankName||'',
    value:parsed.value||0,
    due:parsed.due||'',
    installment:parsed.installment||'',
    boletoLine:parsed.linha||parsed.barcode||'',
    type:'BOLETO',
    center:'Geral',
    method:parsed.installment?'BOLETO PARCELADO':'BOLETO À VISTA',
    status:parsed.installment?'PARCELADO':'À PAGAR',
    date:todayISO()
  };
  const conflicts=ChevalierScan.findCostConflicts(draft,state.costs);
  __boletoPendingDraft=draft;
  if(window.ChevalierScan) ChevalierScan.stopCamera();
  openModal('Boleto identificado — prosseguir?',`
    <div class="boleto-result">
      <h4>Dados lidos automaticamente</h4>
      <dl>
        <dt>Beneficiário</dt><dd>${esc(draft.desc||'—')}</dd>
        <dt>Valor</dt><dd>${brl.format(draft.value||0)}</dd>
        <dt>Vencimento</dt><dd>${draft.due?fmtDate(draft.due):'—'}</dd>
        <dt>Parcela</dt><dd>${esc(draft.installment||'—')}</dd>
        <dt>Linha</dt><dd style="font-weight:400;word-break:break-all">${esc(ChevalierScan.formatLinha(draft.boletoLine||'')||'—')}</dd>
      </dl>
    </div>
    ${conflicts.length?`<div class="conflict-box"><strong>Possível duplicata</strong><ul>${conflicts.slice(0,4).map(c=>`<li>${esc(c.desc)} · ${brl.format(c.value)} · venc. ${fmtDate(c.due)}</li>`).join('')}</ul></div>`:''}
    ${boletoNfeFieldHtml(draft)}
    <p class="field-hint" style="margin-top:12px">Deseja lançar este boleto em Custos?</p>
  `,()=>saveBoletoAsCost(true));
  document.getElementById('modalSave').textContent=conflicts.length?'Prosseguir mesmo assim':'Prosseguir e lançar';
  const foot=document.querySelector('#modalRoot .modal-foot');
  if(foot && !document.getElementById('bEditAgain')){
    const edit=document.createElement('button');
    edit.id='bEditAgain';
    edit.className='btn';
    edit.type='button';
    edit.textContent='Revisar dados';
    edit.onclick=()=>{
      closeModal();
      openBoletoScanModal(draft);
    };
    foot.insertBefore(edit, foot.firstChild);
  }
}
let __boletoPendingDraft=null;
/** Seletor "Este boleto paga a NF-e…" com a melhor correlação pré-selecionada. */
function boletoNfeFieldHtml(draft){
  const L=window.ChevalierCostLink; if(!L) return '';
  const sug=L.suggestNfeForBoleto({id:'__draft',...draft},state);
  if(!sug.length) return '';
  const best=sug[0].score>=45?sug[0].nf.id:'';
  return `<div class="field full" style="margin-top:12px"><label>Este boleto paga a NF-e</label>
    <select id="bNfeLink" class="select"><option value="">— Sem NF-e (custo independente) —</option>${nfeOptionsHtml(sug,best)}</select>
    <p class="field-hint">${best?`Sugestão: ${esc(sug[0].reasons.join(' · '))}. Vincular evita contar a compra duas vezes.`:'Se for de uma nota já importada no estoque, escolha a NF-e para não contar a compra duas vezes.'}</p></div>`;
}
function saveBoletoAsCost(force=false){
  const nfeLinkId=getv('bNfeLink');
  const draft=force && __boletoPendingDraft ? __boletoPendingDraft : boletoDraftFromFields();
  if(!draft) return toast('Ferramenta de leitura indisponível.');
  if(!draft.desc) return toast('Informe o beneficiário / descrição.');
  if(!(draft.value>0)) return toast('Informe o valor do boleto.');
  const conflicts=ChevalierScan.findCostConflicts(draft,state.costs);
  if(conflicts.length && !force){
    askBoletoProceed({
      beneficiary:draft.desc,
      bankName:draft.desc,
      value:draft.value,
      due:draft.due,
      installment:draft.installment,
      linha:draft.boletoLine
    });
    return;
  }
  const method=draft.installment?'BOLETO PARCELADO':(draft.method||'BOLETO À VISTA');
  const status=draft.installment?'PARCELADO':(draft.status||'À PAGAR');
  state.costs.unshift({
    id:uid(),
    desc:draft.desc,
    type:draft.type||'BOLETO',
    center:draft.center||'Geral',
    date:draft.date||todayISO(),
    due:draft.due||addDays(7),
    method,
    value:draft.value,
    status,
    installment:draft.installment||'',
    boletoLine:draft.boletoLine||''
  });
  if(nfeLinkId && window.ChevalierCostLink){
    window.ChevalierCostLink.setLink(state,state.costs[0].id,nfeLinkId);
    const nf=state.costs.find(c=>c.id===nfeLinkId); if(nf) nf.awaitingBoletos=false;
  }
  __boletoPendingDraft=null;
  save();closeModal();renderAll();go('custos');
  toast(nfeLinkId?'Boleto lançado e vinculado à NF-e (sem duplicidade).':'Boleto lançado em Custos.');
}
/* ---------- Guias de tributo (DAS, DARF, GPS, FGTS) → Contas a pagar ---------- */
let __taxGuidePending=null;
/** Código de arrecadação lido pela câmera (8 + segmento 5 = órgão público) → guia de tributo. */
function taxGuideFromArrecadacao(parsed){
  const TG=window.ChevalierTaxGuide;
  const d=ChevalierScan.onlyDigits(parsed?.linha||'');
  if(!TG || parsed?.kind!=='arrecadacao' || d.length!==48 || d[1]!=='5') return null;
  const g=TG.parseTaxGuide(d.replace(/(\d{12})/g,'$1 '),'tributo');
  if(!g.ok) return null;
  return {...g, due:'', notes:'Lido pelo código de barras — importe o PDF para trazer apuração e vencimento.'};
}
function askTaxGuideProceed(g){
  if(!g) return;
  if(window.ChevalierScan) ChevalierScan.stopCamera();
  __taxGuidePending=g;
  const conflicts=ChevalierScan.findCostConflicts({desc:g.desc,value:g.value,due:g.due,boletoLine:g.linha},state.costs)
    .concat((state.costs||[]).filter(c=>g.docNumber && c.docNumber===g.docNumber))
    .filter((c,i,a)=>a.indexOf(c)===i);
  const fees=(g.multa||0)+(g.juros||0);
  openModal(`${g.label} identificado — lançar em Contas a pagar?`,`
    <div class="boleto-result">
      <h4>Dados lidos do documento</h4>
      <dl>
        <dt>Documento</dt><dd>${esc(g.label)}${g.docNumber?` · nº ${esc(g.docNumber)}`:''}</dd>
        ${g.periodLabel?`<dt>Apuração</dt><dd>${esc(g.periodLabel)}</dd>`:''}
        <dt>Valor</dt><dd>${brl.format(g.value||0)}${fees>0?` <span class="cell-sub">principal ${brl.format(g.principal)} + multa ${brl.format(g.multa)} + juros ${brl.format(g.juros)}</span>`:''}</dd>
        ${g.originalDue&&g.originalDue!==g.due?`<dt>Vencimento original</dt><dd>${fmtDate(g.originalDue)}</dd>`:''}
        ${g.items?.length>1?`<dt>Composição</dt><dd style="font-weight:400">${g.items.map(i=>`${esc(i.code)} ${esc(i.name.replace(/\s*-\s*SIMPLES NACIONAL/i,''))} ${brl.format(i.total)}`).join('<br>')}</dd>`:''}
      </dl>
    </div>
    ${conflicts.length?`<div class="conflict-box"><strong>Possível duplicata</strong><ul>${conflicts.slice(0,4).map(c=>`<li>${esc(c.desc)} · ${brl.format(c.value)} · venc. ${fmtDate(c.due)} · ${esc(c.status)}</li>`).join('')}</ul></div>`:''}
    <div class="form-grid" style="margin-top:12px">
      <div class="field full"><label>Descrição</label><input id="tgDesc" class="input" value="${esc(g.desc)}"></div>
      <div class="field"><label>Valor</label><input id="tgValue" type="number" step="0.01" class="input" value="${g.value??''}"></div>
      <div class="field"><label>Pagar até</label><input id="tgDue" type="date" class="input" value="${g.due||''}"></div>
      <div class="field"><label>Status</label><select id="tgStatus" class="select"><option>À PAGAR</option><option>PAGO</option></select></div>
      <div class="field"><label>Forma</label><select id="tgMethod" class="select"><option>BOLETO À VISTA</option><option>PIX</option><option>DÉBITO</option></select></div>
    </div>
    ${g.notes?`<p class="field-hint">${esc(g.notes)}</p>`:''}
  `,saveTaxGuideAsCost);
  document.getElementById('modalSave').textContent=conflicts.length?'Lançar mesmo assim':'Lançar em Contas a pagar';
}
function saveTaxGuideAsCost(){
  const g=__taxGuidePending; if(!g) return closeModal();
  const value=num('tgValue');
  if(!(value>0)) return toast('Informe o valor.');
  const status=getv('tgStatus')||'À PAGAR';
  state.costs.unshift({
    id:uid(),
    desc:getv('tgDesc')||g.desc,
    type:'IMPOSTO E CRO',
    center:'Geral',
    date:todayISO(),
    due:getv('tgDue')||g.due||todayISO(),
    method:getv('tgMethod')||'BOLETO À VISTA',
    value,
    status,
    installment:'',
    boletoLine:g.linha||'',
    docType:g.docType,
    docNumber:g.docNumber||'',
    period:g.period||'',
    notes:g.notes||'',
    ...(status==='PAGO'?{paidAt:todayISO()}:{})
  });
  __taxGuidePending=null;
  save();closeModal();renderAll();go('custos');
  toast(`${g.label} lançado em Contas a pagar.`);
}
function offerNfeFromScan(){
  if(window.ChevalierScan) ChevalierScan.stopCamera();
  openModal('Este documento é uma NF-e',`<p>Identifiquei uma <strong>nota fiscal (DANFE)</strong>. NF-e entra por <strong>Importar NF-e</strong>: ela agrupa os boletos da compra e atualiza materiais, sem contar a compra duas vezes.</p>`,()=>{ closeModal(); openNfeImportModal(); });
  document.getElementById('modalSave').textContent='Abrir Importar NF-e';
}
window.askTaxGuideProceed=askTaxGuideProceed;
/** Atualiza o aviso do leitor só se a janela ainda estiver aberta. */
function setBoletoScanStatus(msg){ const el=document.getElementById('bScanStatus'); if(el) el.textContent=msg; }
function openBoletoScanModal(prefill=null){
  if(!window.ChevalierScan) return toast('Ferramenta de leitura indisponível.');
  const types=['BOLETO','IMPLANTE','LAB','BIOMATERIAL','INSUMOS','COMPONENTES','EQUIPAMENTO','ALUGUEL','IMPOSTO E CRO','Consultoria'];
  openModal('Escanear documento',`
    <div class="scan-stage" id="boletoScan">
      <div class="scan-video-wrap boleto-cam">
        <video id="bVideo" playsinline muted></video>
        <img id="bPreview" alt="Documento" hidden>
        <div class="scan-frame" id="bGuide"></div>
        <div class="scan-guide-label">Alinhe o código de barras (boleto, DAS, DARF…)</div>
      </div>
      <div class="row-actions">
        <button type="button" class="btn primary" id="bStartCam">Abrir câmera</button>
        <label class="btn" style="cursor:pointer">Importar foto / PDF<input type="file" id="bFile" accept="image/*,application/pdf,.pdf" capture="environment" hidden></label>
        <button type="button" class="btn" id="bStopCam">Parar</button>
      </div>
      <p class="scan-status" id="bScanStatus">Boleto, DAS, DARF, GPS ou FGTS: aponte a faixa para o código de barras ou importe o PDF/foto — o tipo e os dados são identificados automaticamente.</p>
      <div id="bResultPreview" class="boleto-result" hidden></div>
      <div class="form-grid">
        <div class="field full"><label>Linha digitável</label><input id="bLinha" class="input" placeholder="00000.00000 00000.000000 ..."><div class="row-actions" style="margin-top:8px"><button type="button" class="btn small" id="bParseLinha">Ler linha</button></div></div>
        <div class="field full"><label>Beneficiário / entidade</label><input id="bBeneficiary" class="input" placeholder="Quem vai receber"></div>
        <div class="field"><label>Valor</label><input id="bValue" type="number" step="0.01" class="input"></div>
        <div class="field"><label>Vencimento</label><input id="bDue" type="date" class="input"></div>
        <div class="field"><label>Parcela</label><input id="bInstallment" class="input" placeholder="Ex.: 1/3"></div>
        <div class="field"><label>Tipo</label><select id="bType" class="select">${types.map(t=>`<option>${t}</option>`).join('')}</select></div>
        <div class="field"><label>Centro</label><select id="bCenter" class="select"><option>Geral</option>${state.clinics.map(c=>`<option>${esc(c.name)}</option>`).join('')}</select></div>
        <div class="field"><label>Forma</label><select id="bMethod" class="select"><option>BOLETO À VISTA</option><option>BOLETO PARCELADO</option><option>PIX</option></select></div>
        <div class="field"><label>Status</label><select id="bStatus" class="select"><option>À PAGAR</option><option>PARCELADO</option><option>PAGO</option></select></div>
      </div>
      <div class="conflict-box" id="bConflict" hidden></div>
    </div>
  `,()=>{
    const draft=boletoDraftFromFields();
    if(!draft?.value) return toast('Escaneie o boleto ou preencha o valor.');
    askBoletoProceed(draft);
  });
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  document.getElementById('modalSave').textContent='Confirmar leitura';

  if(prefill){
    fillBoletoForm({
      beneficiary:prefill.desc||prefill.beneficiary,
      bankName:prefill.desc||prefill.beneficiary,
      value:prefill.value,
      due:prefill.due,
      installment:prefill.installment,
      linha:prefill.boletoLine||prefill.linha
    });
  }

  let scanning=false;
  let busy=false;
  const scanOpts=()=>({
    wrapEl:document.querySelector('#boletoScan .scan-video-wrap'),
    guideEl:document.getElementById('bGuide')
  });

  const onCodeFound=(parsed)=>{
    if(!parsed) return;
    scanning=false;
    ChevalierScan.stopCamera();
    const tg=taxGuideFromArrecadacao(parsed);
    if(tg){ setBoletoScanStatus('Guia de tributo identificada.'); askTaxGuideProceed(tg); return; }
    fillBoletoForm(parsed);
    const preview=document.getElementById('bResultPreview');
    if(preview){
      preview.hidden=false;
      preview.innerHTML=`<h4>Código lido</h4><dl>
        <dt>Beneficiário</dt><dd>${esc(parsed.beneficiary||parsed.bankName||'—')}</dd>
        <dt>Valor</dt><dd>${brl.format(parsed.value||0)}</dd>
        <dt>Vencimento</dt><dd>${parsed.due?fmtDate(parsed.due):'—'}</dd>
      </dl>`;
    }
    setBoletoScanStatus('Código de barras identificado.');
    askBoletoProceed(parsed);
  };

  const loop=async()=>{
    if(!scanning) return;
    const video=document.getElementById('bVideo');
    if(video && video.readyState>=2 && !busy){
      busy=true;
      try{
        const codes=await ChevalierScan.detectBarcodeFromVideo(video,scanOpts());
        if(codes?.length){
          for(const c of codes){
            const parsed=ChevalierScan.parseBoletoDigits(c.raw);
            if(parsed){ onCodeFound(parsed); busy=false; return; }
          }
        }
      }catch(_){}
      busy=false;
    }
    setTimeout(loop, 280);
  };

  const startCam=async()=>{
    try{
      const video=document.getElementById('bVideo');
      const preview=document.getElementById('bPreview');
      if(preview) preview.hidden=true;
      if(video) video.hidden=false;
      await ChevalierScan.startCamera(video,{wide:true});
      scanning=true;
      setBoletoScanStatus('Câmera ativa — encaixe o código de barras na faixa, preenchendo a largura, com boa luz e sem reflexo. Se não ler em alguns segundos, use “Importar foto / PDF” → Tirar foto.');
      loop();
    }catch(err){
      setBoletoScanStatus('Sem acesso à câmera. Importe foto/PDF ou cole a linha digitável.');
      toast('Permita a câmera ou importe um documento.');
    }
  };

  document.getElementById('bStartCam')?.addEventListener('click',startCam);
  document.getElementById('bStopCam')?.addEventListener('click',()=>{
    scanning=false; ChevalierScan.stopCamera();
    setBoletoScanStatus('Câmera parada.');
  });
  document.getElementById('bFile')?.addEventListener('change',async e=>{
    const file=e.target.files?.[0]; if(!file) return;
    scanning=false; ChevalierScan.stopCamera();
    const isPdf=/pdf$/i.test(file.type)||/\.pdf$/i.test(file.name);
    const wrap=document.querySelector('#boletoScan .scan-video-wrap');
    const video=document.getElementById('bVideo');
    const preview=document.getElementById('bPreview');
    if(!isPdf && wrap && video && preview){
      preview.src=URL.createObjectURL(file);
      preview.hidden=false;
      video.hidden=true;
    }else if(preview){
      preview.hidden=true;
    }
    await processBoletoDocument(file);
  });
  document.getElementById('bParseLinha')?.addEventListener('click',async()=>{
    const parsed=await applyBoletoDigits(getv('bLinha'));
    if(parsed) askBoletoProceed(parsed);
  });
  document.getElementById('bLinha')?.addEventListener('change',async()=>{
    const parsed=await applyBoletoDigits(getv('bLinha'));
    if(parsed) askBoletoProceed(parsed);
  });
  ['bBeneficiary','bValue','bDue'].forEach(id=>{
    document.getElementById(id)?.addEventListener('input',()=>renderBoletoConflictBox(boletoDraftFromFields()));
  });

  // Auto-start camera for immediate rectangular barcode reading
  setTimeout(startCam, 200);
}

function handleBarcodeLookup(code){
  const raw=String(code||'').trim();
  if(!raw) return;
  const hit=ChevalierScan.findMaterialByBarcode(raw,state.materials);
  const box=document.getElementById('bcHit');
  const st=document.getElementById('bcStatus');
  if(hit){
    if(st) st.textContent=`Encontrado: ${hit.name}`;
    if(box){
      box.hidden=false;
      box.innerHTML=`<div><strong>${esc(hit.name)}</strong><div class="cell-sub">${esc(hit.brand||'')} · estoque ${hit.stock} · ${esc(hit.barcode||'')}</div></div>
        <div class="row-actions">
          <button type="button" class="btn small" onclick="closeModal();openMaterialModal('${hit.id}')">Editar</button>
          <button type="button" class="btn small primary" onclick="closeModal();openStockModal('${hit.id}')">${stockEnabled()?'Movimentar':'Abrir material'}</button>
        </div>`;
    }
    document.getElementById('bcCode').value=raw;
    toast(`Material: ${hit.name}`);
  }else{
    if(st) st.textContent='Código não cadastrado.';
    if(box){
      box.hidden=false;
      box.innerHTML=`<div><strong>Nenhum material com este código</strong><div class="cell-sub">${esc(raw)}</div></div>
        <div class="row-actions">
          <button type="button" class="btn small primary" id="bcCreate">Cadastrar material</button>
        </div>`;
      document.getElementById('bcCreate')?.addEventListener('click',()=>{
        closeModal();
        openMaterialModal();
        setTimeout(()=>{ const el=document.getElementById('mBarcode'); if(el) el.value=raw; },0);
      });
    }
  }
}
function openBarcodeScanModal(){
  if(!window.ChevalierScan) return toast('Ferramenta de leitura indisponível.');
  openModal('Código de barras — estoque',`
    <div class="scan-stage">
      <div class="scan-video-wrap"><video id="bcVideo" playsinline muted></video><div class="scan-frame"></div></div>
      <div class="row-actions">
        <button type="button" class="btn" id="bcStartCam">Abrir câmera</button>
        <button type="button" class="btn" id="bcStopCam">Parar</button>
      </div>
      <p class="scan-status" id="bcStatus">Aponte para o EAN do produto ou use um leitor USB no campo abaixo.</p>
      <div class="field full"><label>Código</label><input id="bcCode" class="input" placeholder="Escaneie ou digite e pressione Enter" autofocus></div>
      <div class="barcode-hit" id="bcHit" hidden></div>
      <p class="field-hint">Dica: leitores USB funcionam como teclado — foque o campo e escaneie.</p>
    </div>
  `,()=>{
    const code=getv('bcCode');
    if(!code) return toast('Informe um código.');
    const hit=ChevalierScan.findMaterialByBarcode(code,state.materials);
    if(hit){ closeModal(); openStockModal(hit.id); }
    else handleBarcodeLookup(code);
  });
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  document.getElementById('modalSave').textContent='Abrir estoque';

  let scanning=false;
  const loop=async()=>{
    if(!scanning) return;
    const video=document.getElementById('bcVideo');
    if(video && video.readyState>=2){
      try{
        const codes=await ChevalierScan.detectBarcodeFromVideo(video);
        if(codes?.length){
          const code=codes[0].raw;
          document.getElementById('bcCode').value=code;
          handleBarcodeLookup(code);
          scanning=false;
          ChevalierScan.stopCamera();
        }
      }catch(_){}
    }
    requestAnimationFrame(loop);
  };
  document.getElementById('bcStartCam')?.addEventListener('click',async()=>{
    try{
      await ChevalierScan.startCamera(document.getElementById('bcVideo'));
      scanning=true;
      document.getElementById('bcStatus').textContent='Câmera ativa — alinhe o código de barras.';
      loop();
    }catch{
      document.getElementById('bcStatus').textContent='Sem câmera. Use leitor USB ou digite o código.';
      toast('Permita a câmera ou digite o código.');
    }
  });
  document.getElementById('bcStopCam')?.addEventListener('click',()=>{
    scanning=false; ChevalierScan.stopCamera();
    document.getElementById('bcStatus').textContent='Câmera parada.';
  });
  document.getElementById('bcCode')?.addEventListener('keydown',e=>{
    if(e.key==='Enter'){ e.preventDefault(); handleBarcodeLookup(getv('bcCode')); }
  });
  setTimeout(()=>document.getElementById('bcCode')?.focus(),50);
}

function currentAppPage(){
  return document.querySelector('.page.active')?.id?.replace(/^page-/,'')||'';
}
function openQuickReceivePicker(){
  ensurePeople();
  const open=(state.patients||[]).filter(p=>p.progress!=='Orçamento' && balance(p)>0)
    .sort((a,b)=>String(a.name).localeCompare(String(b.name),'pt-BR'));
  if(!open.length) return toast('Nenhum saldo em aberto para baixar.');
  openModal('Baixar recebimento',`<div class="form-grid">
    <div class="field full"><label>Lançamento em aberto</label>
      <select id="qRecvPick" class="select">${open.map(p=>`<option value="${esc(p.id)}">${esc(p.name)} · ${esc(patientProcedureLabel(p))} · saldo ${brl.format(balance(p))}</option>`).join('')}</select>
    </div>
    <p class="field-hint">Abre a baixa parcial/quitação sem navegar por várias telas.</p>
  </div>`,()=>{
    const id=getv('qRecvPick');
    if(!id) return toast('Selecione um lançamento.');
    closeModal();
    markReceived(id);
  });
}
function openQuickModal(){
  const page=currentAppPage();
  const ctx=[];
  if(page==='pacientes'){
    ctx.push(`<button type="button" class="btn primary" style="height:80px;justify-content:center" onclick="closeModal();openPersonModal()">Novo paciente</button>`);
    ctx.push(`<button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();openPatientModal()">Novo tratamento</button>`);
  }else if(page==='custos'){
    ctx.push(`<button type="button" class="btn primary" style="height:80px;justify-content:center" onclick="closeModal();openCostModal()">Nova despesa</button>`);
    ctx.push(`<button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();openBoletoScanModal()">Escanear documento</button>`);
  }else if(page==='recebiveis' || page==='prestacao' || page==='particulares'){
    ctx.push(`<button type="button" class="btn primary" style="height:80px;justify-content:center" onclick="closeModal();openQuickReceivePicker()">Baixar recebimento</button>`);
    ctx.push(`<button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();openReceivableModal(${page==='prestacao'?"'prestacao'":''})">Novo recebível</button>`);
  }else if(page==='trabalhos' || page==='lab' || page==='entregas'){
    ctx.push(`<button type="button" class="btn primary" style="height:80px;justify-content:center" onclick="closeModal();openProsthesisModal()">Trabalho protético</button>`);
  }else if(page==='estoque' || page==='materiais'){
    ctx.push(`<button type="button" class="btn primary" style="height:80px;justify-content:center" onclick="closeModal();openNfeImportModal()">Importar NF-e</button>`);
    ctx.push(`<button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();openMaterialModal()">Material</button>`);
    if(stockEnabled()) ctx.push(`<button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();openStockModal()">Movimentar estoque</button>`);
  }
  const rest=`
    <button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();openPersonModal()">Paciente</button>
    <button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();openPatientModal()">Tratamento</button>
    <button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();go('calendario');ChevalierPlan.openReminderModal()">Lembrete</button>
    <button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();go('planejamento')">Planejamento</button>
    <button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();openProsthesisModal()">Trabalho protético</button>
    <button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();openReceivableModal()">Recebível</button>
    <button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();openQuickReceivePicker()">Baixa</button>
    <button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();openCostModal()">Custo / despesa</button>
    <button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();openBoletoScanModal()">Escanear documento</button>
    <button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();openBarcodeScanModal()">Código de barras</button>
    <button type="button" class="btn" style="height:80px;justify-content:center" onclick="closeModal();openMaterialModal()">Material</button>`;
  openModal('Novo lançamento',`
    ${ctx.length?`<p class="field-hint" style="margin:0 0 10px">Atalhos desta tela</p><div class="grid layout-3" style="margin-bottom:14px">${ctx.join('')}</div><p class="field-hint" style="margin:0 0 10px">Todos os atalhos</p>`:''}
    <div class="grid layout-3">${rest}</div>
  `,()=>closeModal());
  const s=document.getElementById('modalSave');
  if(s) s.style.display='none';
}
window.openQuickReceivePicker=openQuickReceivePicker;
function parseMoneyInput(raw){
  if(typeof raw==='number') return Number.isFinite(raw)?raw:0;
  let s=String(raw??'').trim();
  if(!s) return 0;
  s=s.replace(/R\$\s?/gi,'').replace(/\s/g,'');
  if(/\d,\d{1,2}$/.test(s)) s=s.replace(/\./g,'').replace(',','.');
  else s=s.replace(/,/g,'');
  const n=Number(s);
  return Number.isFinite(n)?n:0;
}
function markReceived(id){
  const p=state.patients.find(x=>x.id===id);if(!p)return;
  syncPatientPaymentStatus(p);
  const saldo=balance(p);
  if(saldo<=0){
    toast('Este lançamento já está quitado.');
    openChargeSheet(id);
    return;
  }
  const valor=moneyRound(p.value||0);
  const jaRecebido=moneyRound(p.received||0);
  const hist=patientPayments(p);
  const methodOpts=(window.ChevalierBilling?.PAYMENT_METHODS||[
    {id:'pix',label:'Pix'},{id:'cash',label:'Dinheiro'},{id:'transfer',label:'Transferência'},
    {id:'debit',label:'Débito'},{id:'credit',label:'Crédito à vista'},{id:'credit_installments',label:'Crédito parcelado'},
    {id:'boleto',label:'Boleto'},{id:'other',label:'Outras'}
  ]).map(m=>`<option value="${esc(m.id)}">${esc(m.label)}</option>`).join('');
  openModal('Baixar recebimento', `
    <div class="form-grid">
      <div class="field full"><label>Paciente</label><input class="input" value="${esc(p.name)}" disabled></div>
      <div class="field"><label>Honorário (original)</label><input class="input" value="${brl.format(valor)}" disabled></div>
      <div class="field"><label>Já recebido</label><input class="input" value="${brl.format(jaRecebido)}" disabled></div>
      <div class="field"><label>Saldo atual</label><input class="input" id="receiveSaldoAtual" value="${brl.format(saldo)}" disabled></div>
      <div class="field"><label>Data da baixa</label><input id="receiveDate" type="date" class="input" value="${todayISO()}"></div>
      <div class="field"><label>Forma de pagamento</label>
        <select id="receiveMethod" class="select"><option value="">— opcional —</option>${methodOpts}</select>
      </div>
      <div class="field full">
        <label>Tipo de baixa</label>
        <div class="receive-mode-tabs" role="tablist" aria-label="Tipo de baixa">
          <button type="button" class="subtab" id="receiveModeTotal" onclick="setReceiveMode('total')">Quitar saldo</button>
          <button type="button" class="subtab active" id="receiveModePartial" onclick="setReceiveMode('partial')">Baixa parcial</button>
        </div>
        <span class="field-hint">Saldo em aberto: ${brl.format(saldo)}. O valor original do recebível não é alterado. Não é permitido receber acima do saldo.</span>
      </div>
      <div class="field full"><label>Valor recebido agora</label>
        <input id="receiveAmount" type="number" class="input" min="0.01" step="0.01" max="${saldo}" value="" placeholder="0,00" oninput="refreshReceivePreview()">
      </div>
      <div class="field"><label>Responsável</label><input id="receiveBy" class="input" placeholder="Quem lançou (opcional)" value="${esc(document.getElementById('sidebarUser')?.textContent||'')}"></div>
      <div class="field"><label>Comprovante / ref.</label><input id="receiveReceipt" class="input" placeholder="Nº, chave Pix, etc."></div>
      <div class="field full"><label>Observações</label><textarea id="receiveNote" class="textarea" rows="2" placeholder="Opcional"></textarea></div>
      <div class="field full">
        <div class="receive-preview" id="receivePreview"></div>
      </div>
      ${hist.length?`<div class="field full">
        <h3 class="section-title" style="margin-top:4px">Histórico de baixas</h3>
        ${paymentHistoryHtml(p,{allowVoid:false})}
      </div>`:''}
    </div>
  `, ()=>commitReceivePayment(p.id));
  window.__receiveModal={patientId:p.id, saldo, mode:'partial', originalValue:valor};
  refreshReceivePreview();
}
function setReceiveMode(mode){
  const ctx=window.__receiveModal; if(!ctx) return;
  ctx.mode=mode==='total'?'total':'partial';
  const amountEl=document.getElementById('receiveAmount');
  const btnTotal=document.getElementById('receiveModeTotal');
  const btnPartial=document.getElementById('receiveModePartial');
  btnTotal?.classList.toggle('active', ctx.mode==='total');
  btnPartial?.classList.toggle('active', ctx.mode==='partial');
  if(amountEl){
    if(ctx.mode==='total'){
      amountEl.value=moneyRound(ctx.saldo||0).toFixed(2);
      amountEl.readOnly=true;
    }else{
      amountEl.readOnly=false;
      if(!amountEl.value) amountEl.value='';
      amountEl.focus();
    }
  }
  refreshReceivePreview();
}
function refreshReceivePreview(){
  const ctx=window.__receiveModal; if(!ctx) return;
  const p=state.patients.find(x=>x.id===ctx.patientId); if(!p) return;
  const saldo=balance(p);
  ctx.saldo=saldo;
  let raw=parseMoneyInput(document.getElementById('receiveAmount')?.value);
  if(raw<0) raw=0;
  let amt=raw;
  if(ctx.mode==='total') amt=saldo;
  const over=ctx.mode!=='total' && raw>saldo+0.0001;
  amt=Math.min(saldo, moneyRound(amt));
  const newReceived=moneyRound(Math.min(Number(p.value||0), Number(p.received||0)+amt));
  const newBal=moneyRound(Math.max(0, Number(p.value||0)-newReceived));
  const ficaraQuitado=newBal<=0;
  const box=document.getElementById('receivePreview');
  if(box){
    if(over){
      box.innerHTML=`<p class="field-hint" style="margin:0;color:var(--red)">Valor acima do saldo (${brl.format(saldo)}). Reduza o valor — o recebível original permanece ${brl.format(p.value||0)}.</p>`;
    }else if(amt<=0){
      box.innerHTML=`<p class="field-hint" style="margin:0">Informe o valor desta baixa para ver o saldo previsto.</p>`;
    }else{
      box.innerHTML=`
        <div class="receive-preview-grid">
          <div><small>Se salvar agora</small><strong>${brl.format(newReceived)} no total</strong></div>
          <div><small>Saldo que restará</small><strong class="${ficaraQuitado?'ok':'warn'}">${brl.format(newBal)}</strong></div>
          <div><small>Situação prevista</small><strong class="${ficaraQuitado?'ok':'warn'}">${ficaraQuitado?'Ficará quitado':'Continuará em aberto'}</strong></div>
        </div>
      `;
    }
  }
  const amountEl=document.getElementById('receiveAmount');
  if(amountEl && ctx.mode==='total'){
    amountEl.value=moneyRound(amt).toFixed(2);
  }
}
function commitReceivePayment(patientId){
  const p=state.patients.find(x=>x.id===patientId); if(!p) return;
  syncPatientPaymentStatus(p);
  const saldo=balance(p);
  if(saldo<=0){ toast('Já estava quitado.'); closeModal(); renderAll(); return; }
  const ctx=window.__receiveModal||{mode:'partial'};
  let amt=parseMoneyInput(document.getElementById('receiveAmount')?.value);
  if(ctx.mode==='total') amt=saldo;
  amt=moneyRound(amt);
  if(amt<=0){ toast('Informe um valor maior que zero.'); return; }
  if(amt>saldo+0.0001){
    toast('Valor acima do saldo em aberto. Ajuste o valor — crédito/ajuste exige lançamento explícito.');
    return;
  }
  amt=Math.min(saldo, Math.max(0, amt));
  // Nunca altera o valor original do recebível
  const original=moneyRound(p.value||0);
  const date=getv('receiveDate')||todayISO();
  const method=getv('receiveMethod')||'';
  const note=getv('receiveNote').trim();
  const by=getv('receiveBy').trim();
  const receipt=getv('receiveReceipt').trim();
  const before=moneyRound(p.received||0);
  p.received=moneyRound(Math.min(original, before+amt));
  syncPatientPaymentStatus(p);
  const open=balance(p);
  p.lastPaymentDate=date;
  if(!Array.isArray(p.payments)) p.payments=[];
  p.payments.push({
    id:uid(),
    date,
    amount:amt,
    mode:open<=0?'total':'parcial',
    balanceAfter:open,
    method,
    note,
    by,
    receipt,
    voided:false
  });
  save();
  closeModal();
  window.__receiveModal=null;
  renderAll();
  toast(open<=0
    ? `Quitado em ${fmtDate(date)} — saldo zerado.`
    : `Baixa parcial de ${brl.format(amt)} · saldo ${brl.format(open)}.`);
  openChargeSheet(p.id);
}
/**
 * Baixa programática (mesmas regras de commitReceivePayment): valor original intocado, nunca acima
 * do saldo, histórico em payments[] e status sincronizado. Devolve o valor efetivamente baixado.
 */
function applyReceivablePayment(p, opts={}){
  if(!p) return 0;
  syncPatientPaymentStatus(p);
  const saldo=balance(p);
  if(saldo<=0) return 0;
  const amt=moneyRound(Math.min(saldo, Math.max(0, Number(opts.amount||0))));
  if(amt<=0) return 0;
  const original=moneyRound(p.value||0);
  const before=moneyRound(p.received||0);
  const date=opts.date||todayISO();
  p.received=moneyRound(Math.min(original, before+amt));
  syncPatientPaymentStatus(p);
  const open=balance(p);
  p.lastPaymentDate=date;
  if(!Array.isArray(p.payments)) p.payments=[];
  p.payments.push({
    id:uid(),
    date,
    amount:amt,
    mode:open<=0?'total':'parcial',
    balanceAfter:open,
    method:opts.method||'',
    note:opts.note||'',
    by:opts.by||'',
    receipt:opts.receipt||'',
    voided:false
  });
  return amt;
}
/**
 * Conciliação: o tratamento já consta como recebido (ex.: importado como "Faturado / Recebido") mas sem
 * baixas no histórico. Registra a baixa no histórico SEM alterar p.received nem p.value; nunca passa do
 * valor que ainda não estava documentado. Saldo após = honorário − baixas registradas.
 */
function recordReconciledPayment(p, opts={}){
  if(!p) return 0;
  const ledger=sumActivePayments(p);
  const undoc=moneyRound(Math.max(0, Math.min(Number(p.value||0),Number(p.received||0)) - ledger));
  const amt=moneyRound(Math.min(undoc, Math.max(0, Number(opts.amount||0))));
  if(amt<=0) return 0;
  const after=moneyRound(Math.max(0, Number(p.value||0)-(ledger+amt)));
  const date=opts.date||todayISO();
  if(!Array.isArray(p.payments)) p.payments=[];
  p.payments.push({
    id:uid(),
    date,
    amount:amt,
    mode:after<=0?'total':'parcial',
    balanceAfter:after,
    method:opts.method||'',
    note:opts.note||'',
    by:opts.by||'',
    receipt:opts.receipt||'',
    voided:false,
    reconciled:true
  });
  if(!p.lastPaymentDate || date>p.lastPaymentDate) p.lastPaymentDate=date;
  return amt;
}
/* ---------- Baixa em lote (repasse da clínica) ---------- */
function batchReceiveCases(clinicId){
  const active=pay=>!pay.voided && !/estorno|void/i.test(String(pay.mode||''));
  return (state.patients||[])
    .filter(p=>!/n[aã]o vai receber/i.test(String(p.status||'')) && (!clinicId||p.clinicId===clinicId))
    .map(p=>({p, undocumented:moneyRound(Math.max(0, Math.min(Number(p.value||0),Number(p.received||0)) - sumActivePayments(p)))}))
    .filter(({p,undocumented})=>balance(p)>0.009 || undocumented>0.009 || (Array.isArray(p.payments)&&p.payments.some(active)))
    .map(({p,undocumented})=>({
      id:p.id,
      personKey:p.personId||('n:'+personNameKey(p.name)),
      name:(p.personId&&personById(p.personId)?.name)||p.name,
      date:p.date||'',
      value:Number(p.value||0),
      balance:balance(p),
      undocumented,
      label:`${patientProcedureLabel(p)} · ${fmtDate(p.date)}`,
      // baixas já existentes: evita lançar duas vezes a mesma data + valor
      payments:(p.payments||[]).filter(active).map(x=>({date:String(x.date||'').slice(0,10),amount:Number(x.amount||0)}))
    }));
}
function openBatchReceiveModal(){
  window.__batchReceive={overrides:{},plan:null};
  const methodOpts=(window.ChevalierBilling?.PAYMENT_METHODS||[{id:'transfer',label:'Transferência'},{id:'pix',label:'Pix'}])
    .map(m=>`<option value="${esc(m.id)}" ${m.id==='transfer'?'selected':''}>${esc(m.label)}</option>`).join('');
  openModal('Baixa em lote',`
    <p class="field-hint" style="margin-top:0">Cole a lista de valores abatidos (data, paciente, valor), por exemplo o repasse da clínica. O sistema cruza cada linha com os honorários a receber do paciente, do mais antigo para o mais novo, sem passar do saldo. Nada é lançado antes de você confirmar.</p>
    <div class="form-grid">
      <div class="field full"><label>Lista (tabela copiada, uma linha por baixa)</label>
        <textarea id="brText" class="textarea" rows="6" placeholder="| 03/11 | Nome do paciente | R$ 138,87 |&#10;05/11	Outro paciente	277,00"></textarea></div>
      <div class="field"><label>Clínica (procurar só nela)</label><select id="brClinic" class="select"><option value="">Todas</option>${clinicOptions('')}</select></div>
      <div class="field"><label>Forma de pagamento</label><select id="brMethod" class="select">${methodOpts}</select></div>
      <div class="field full"><label>Observação das baixas</label><input id="brNote" class="input" value="Baixa em lote (repasse)"></div>
    </div>
    <div id="brReview" style="margin-top:12px"></div>
  `,()=>commitBatchReceive());
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  document.getElementById('modalSave').textContent='Lançar baixas';
  ['brText','brClinic'].forEach(id=>document.getElementById(id)?.addEventListener(id==='brText'?'input':'change',()=>{ window.__batchReceive.overrides={}; refreshBatchReceive(); }));
}
function refreshBatchReceive(){
  const ctx=window.__batchReceive; const box=document.getElementById('brReview');
  if(!ctx||!box||!window.ChevalierBatchReceive) return;
  const B=window.ChevalierBatchReceive;
  const rows=B.parseRows(getv('brText'),todayISO());
  if(!rows.length){ box.innerHTML=getv('brText').trim()?'<div class="empty">Não reconheci linhas com data, paciente e valor. Cada linha precisa ter a data (ex.: 03/11), o nome e o valor (ex.: R$ 138,87).</div>':''; ctx.plan=null; return; }
  const cases=batchReceiveCases(getv('brClinic'));
  const plan=B.planBatch(rows,cases,ctx.overrides);
  ctx.plan=plan;
  const persons=[...new Map(cases.map(c=>[c.personKey,c.name])).entries()].sort((a,b)=>a[1].localeCompare(b[1],'pt-BR'));
  const badgeFor=r=>({ok:'<span class="badge b-green">OK</span>',excess:'<span class="badge b-amber">Excede saldo</span>',ambiguous:'<span class="badge b-amber">Escolha o paciente</span>',unmatched:'<span class="badge b-red">Não encontrado</span>',nobalance:'<span class="badge b-red">Sem saldo (já quitado?)</span>',skip:'<span class="badge b-gray">Ignorada</span>',already:'<span class="badge b-blue">Já lançado</span>'})[r.status]||'';
  const count=k=>plan.rows.filter(r=>r.status===k).length;
  box.innerHTML=`<div class="detail-grid" style="margin-bottom:10px">
      <div><span>Linhas</span><strong>${plan.rows.length}</strong></div>
      <div><span>Total da lista</span><strong>${brl.format(plan.total)}</strong></div>
      <div><span>Será baixado</span><strong>${brl.format(plan.applied)}</strong></div>
      <div><span>Fica pendente</span><strong>${brl.format(plan.pending)}</strong></div>
      <div><span>Para resolver</span><strong>${count('ambiguous')+count('unmatched')+count('excess')+count('nobalance')}</strong></div>
      ${count('already')?`<div><span>Já lançadas</span><strong>${count('already')}</strong></div>`:''}
    </div>
    <div class="table-wrap" style="max-height:420px;overflow:auto"><table>
      <thead><tr><th>Data</th><th>Na lista</th><th>Paciente no sistema</th><th>Baixa em</th><th>Valor</th><th>Situação</th></tr></thead>
      <tbody>${plan.rows.map((r,i)=>{
        const sel=r.status==='skip'?'__skip':(r.personKey||'');
        const cand=r.candidates.map(c=>`<option value="${esc(c.key)}" ${c.key===sel?'selected':''}>${esc(c.name)} · em aberto ${brl.format(c.open)}</option>`).join('');
        const others=persons.filter(([k])=>!r.candidates.some(c=>c.key===k)).map(([k,n])=>`<option value="${esc(k)}" ${k===sel?'selected':''}>${esc(n)}</option>`).join('');
        const allocLine=a=>a.kind==='reconcile'
          ?`<div>${brl.format(a.amount)} → ${esc(a.label)}<span class="cell-sub">já constava como recebido: registra no histórico (saldo após ${brl.format(a.after)})</span></div>`
          :`<div>${brl.format(a.amount)} → ${esc(a.label)}<span class="cell-sub">saldo ${brl.format(a.before)} → ${brl.format(a.after)}</span></div>`;
        const alloc=r.status==='already'?`<span class="cell-sub">Baixa igual já existe (mesma data e valor)${r.alreadyIn?` · ${esc(r.alreadyIn)}`:''}: não será repetida</span>`:r.allocations.length?r.allocations.map(allocLine).join('')+(r.leftover>0.009?`<span class="cell-sub" style="color:var(--red)">${brl.format(r.leftover)} sem saldo para baixar</span>`:''):'<span class="cell-sub">—</span>';
        return `<tr>${td('Data',fmtDate(r.date))}${td('Na lista',`<strong>${esc(r.name)}</strong>`)}
          ${td('Paciente no sistema',`<select class="select br-person" data-row="${i}" style="min-width:200px"><option value="">— escolher —</option>${cand}${others?`<optgroup label="Outros com saldo em aberto">${others}</optgroup>`:''}<option value="__skip" ${sel==='__skip'?'selected':''}>Ignorar esta linha</option></select>`)}
          ${td('Baixa em',alloc)}${td('Valor',brl.format(r.amount))}${td('Situação',badgeFor(r))}</tr>`;
      }).join('')}</tbody></table></div>
    <p class="field-hint">Quando o paciente tem mais de um tratamento em aberto, a baixa vai para o mais antigo e o que sobrar passa para o próximo. Tratamento que já constava como recebido sem histórico (ex.: importado como Faturado / Recebido) recebe as baixas só no histórico, sem mudar o total. O que exceder o saldo não é lançado.</p>`;
  box.querySelectorAll('.br-person').forEach(el=>el.addEventListener('change',()=>{
    const i=Number(el.dataset.row);
    if(el.value) ctx.overrides[i]=el.value; else delete ctx.overrides[i];
    // a escolha vale para as outras linhas com o mesmo nome que ainda não foram resolvidas
    const B=window.ChevalierBatchReceive, rowsNow=ctx.plan?.rows||[], nm=B.norm(rowsNow[i]?.name);
    if(el.value && el.value!=='__skip') rowsNow.forEach((r,j)=>{
      if(j!==i && ctx.overrides[j]==null && B.norm(r.name)===nm && (r.status==='ambiguous'||r.status==='unmatched')) ctx.overrides[j]=el.value;
    });
    refreshBatchReceive();
  }));
}
function commitBatchReceive(){
  const ctx=window.__batchReceive;
  refreshBatchReceive();
  const plan=ctx?.plan;
  if(!plan) return toast('Cole a lista de baixas.');
  const pending=plan.rows.filter(r=>r.status==='ambiguous'||r.status==='unmatched');
  if(pending.length && !confirm(`${pending.length} linha(s) sem paciente definido não serão lançadas. Continuar com as demais?`)) return;
  const method=getv('brMethod'), note=getv('brNote').trim()||'Baixa em lote';
  const by=document.getElementById('sidebarUser')?.textContent||'';
  let n=0, total=0;
  plan.rows.slice().sort((a,b)=>String(a.date).localeCompare(String(b.date))||a.line-b.line).forEach(r=>{
    r.allocations.forEach(a=>{
      const p=state.patients.find(x=>x.id===a.caseId);
      const done=a.kind==='reconcile'
        ? recordReconciledPayment(p,{amount:a.amount,date:r.date||todayISO(),method,note:`${note} · ${r.name} · já constava como recebido`,by})
        : applyReceivablePayment(p,{amount:a.amount,date:r.date||todayISO(),method,note:`${note} · ${r.name}`,by});
      if(done>0){ n++; total+=done; }
    });
  });
  if(!n) return toast(plan.rows.some(r=>r.status==='already')?'Nada novo: as baixas da lista já estavam lançadas.':'Nenhuma baixa lançada. Confira os pacientes marcados na revisão.');
  save();closeModal();renderAll();
  try{ go('recebiveis'); }catch(_){}
  toast(`${n} baixa(s) lançada(s) · ${brl.format(moneyRound(total))}${plan.pending>0.009?` · ${brl.format(plan.pending)} ficou pendente`:''}. Veja no Extrato de baixas.`);
}
window.openBatchReceiveModal=openBatchReceiveModal;
window.applyReceivablePayment=applyReceivablePayment;
window.recordReconciledPayment=recordReconciledPayment;
/** Estorno autorizado: mantém o registro histórico e reabre o saldo. */
function voidPatientPayment(patientId, paymentId){
  const p=state.patients.find(x=>x.id===patientId); if(!p) return;
  if(!Array.isArray(p.payments)) return;
  const pay=p.payments.find(x=>x.id===paymentId);
  if(!pay) return toast('Baixa não encontrada.');
  if(pay.voided) return toast('Esta baixa já foi estornada.');
  if(/estorno|void/i.test(String(pay.mode||''))) return toast('Não é possível estornar um lançamento de estorno.');
  const reason=window.prompt('Motivo do estorno autorizado:','Estorno autorizado');
  if(reason==null) return;
  if(!String(reason).trim()) return toast('Informe o motivo do estorno.');
  pay.voided=true;
  pay.voidedAt=todayISO();
  pay.voidReason=String(reason).trim();
  pay.voidedBy=document.getElementById('sidebarUser')?.textContent||'';
  const original=moneyRound(p.value||0);
  // Preferir reconciliação pelo ledger ativo; fallback no received atual
  const ledger=sumActivePayments(p);
  p.received=moneyRound(Math.max(0, Math.min(original, ledger)));
  syncPatientPaymentStatus(p);
  p.payments.push({
    id:uid(),
    date:todayISO(),
    amount:Number(pay.amount||0),
    mode:'estorno',
    balanceAfter:balance(p),
    method:pay.method||'',
    note:`Estorno da baixa ${pay.id}`,
    by:pay.voidedBy,
    receipt:'',
    voided:false,
    reverses:pay.id
  });
  save();
  renderAll();
  toast('Estorno registrado. Histórico preservado.');
  openChargeSheet(p.id);
}
window.setReceiveMode=setReceiveMode;
window.refreshReceivePreview=refreshReceivePreview;
window.voidPatientPayment=voidPatientPayment;
/** Custos → Baixa em lote: marca como PAGO os custos em aberto com vencimento até uma data (filtro opcional por texto). */
function costBatchCandidates(until, text){
  const L=window.ChevalierCostLink;
  const q=String(text||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
  return (state.costs||[]).filter(c=>{
    if(c.kind==='nfe' || (L&&L.isNfeCost&&L.isNfeCost(c))) return false;
    if(String(c.status||'').toUpperCase()==='PAGO') return false;
    if(!c.due || c.due>until) return false;
    if(q){ const hay=`${c.desc||''} ${c.type||''} ${c.notes||''}`.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase(); if(!hay.includes(q)) return false; }
    return true;
  }).sort((a,b)=>String(a.due).localeCompare(String(b.due)));
}
function renderCostBatchList(){
  const until=getv('cbUntil')||todayISO();
  const list=costBatchCandidates(until,getv('cbText'));
  const box=document.getElementById('cbList'); if(!box) return;
  box.innerHTML=list.length?`<div class="table-wrap"><table><thead><tr><th><input type="checkbox" id="cbAll" checked></th><th>Vencimento</th><th>Descrição</th><th>Valor</th></tr></thead><tbody>${list.map(c=>`<tr><td><input type="checkbox" class="cb-item" value="${esc(c.id)}" checked></td><td>${fmtDate(c.due)}</td><td>${esc(c.desc)}${c.installment?` <span class="cell-sub">Parcela ${esc(c.installment)}</span>`:''}</td><td>${brl.format(Number(c.value)||0)}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">Nenhum custo em aberto com vencimento até essa data.</div>';
  const sum=()=>{ const ids=[...document.querySelectorAll('.cb-item:checked')].map(i=>i.value); const t=list.filter(c=>ids.includes(c.id)).reduce((s,c)=>s+(Number(c.value)||0),0); const el=document.getElementById('cbTotal'); if(el) el.textContent=`${ids.length} de ${list.length} selecionado(s) · ${brl.format(t)}`; };
  document.getElementById('cbAll')?.addEventListener('change',e=>{ document.querySelectorAll('.cb-item').forEach(i=>i.checked=e.target.checked); sum(); });
  document.querySelectorAll('.cb-item').forEach(i=>i.addEventListener('change',sum));
  sum();
}
function openCostBatchPayModal(){
  openModal('Baixa em lote de custos',`
    <p class="field-hint">Marca como <strong>PAGO</strong> os custos em aberto com vencimento até a data escolhida. Confira a lista e desmarque o que ainda não foi pago.</p>
    <div class="form-grid">
      <div class="field"><label>Vencimento até</label><input id="cbUntil" type="date" class="input" value="${todayISO()}"></div>
      <div class="field"><label>Filtrar (opcional)</label><input id="cbText" class="input" placeholder="Ex.: Dental Cremer"></div>
      <div class="field full"><label>Data do pagamento</label><select id="cbPaidAt" class="select"><option value="due">A data de vencimento de cada um</option><option value="today">Hoje</option></select></div>
    </div>
    <p class="field-hint" id="cbTotal" style="margin-top:8px"></p>
    <div id="cbList"></div>
  `,()=>{
    const ids=new Set([...document.querySelectorAll('.cb-item:checked')].map(i=>i.value));
    if(!ids.size) return toast('Nenhum custo selecionado.');
    const mode=getv('cbPaidAt');
    let n=0,t=0;
    state.costs.forEach(c=>{ if(ids.has(c.id)){ c.status='PAGO'; c.paidAt=mode==='today'?todayISO():(c.due||todayISO()); n++; t+=Number(c.value)||0; } });
    save();closeModal();renderAll();
    toast(`${n} custo(s) marcados como pagos · ${brl.format(t)}.`);
  });
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  document.getElementById('modalSave').textContent='Marcar como pagos';
  ['cbUntil','cbText'].forEach(id=>document.getElementById(id)?.addEventListener('input',renderCostBatchList));
  renderCostBatchList();
}
window.openCostBatchPayModal=openCostBatchPayModal;
/* ---------- Retirada semanal (pró-labore × custos × impostos × reserva) — lógica em weekly-draw.js ---------- */
let weeklyDrawOffset=0;
function financeSettings(){
  const st=ensureSettings();
  const D=window.ChevalierDraw;
  if(!st.finance||typeof st.finance!=='object') st.finance={};
  if(D){
    if(!st.finance.v){ st.finance.taxRate=D.DEFAULTS.taxRate; st.finance.since=D.DEFAULTS.since; st.finance.v=2; } // 2.32.1: 6% (Anexo III), início 23/11
    Object.entries(D.DEFAULTS).forEach(([k,v])=>{ if(st.finance[k]===undefined||st.finance[k]==='') st.finance[k]=v; });
  }
  if(!Array.isArray(state.withdrawals)) state.withdrawals=[];
  return st.finance;
}
function weeklyDrawData(offset=0){
  const D=window.ChevalierDraw; if(!D) return null;
  const linkIdx=costsLinkIndex();
  return D.compute({today:todayISO(),weekOffset:offset,settings:financeSettings(),patients:state.patients||[],costs:state.costs||[],withdrawals:state.withdrawals||[],effectiveValue:c=>costEffectiveValue(c,linkIdx)});
}
function renderWeeklyDrawCard(){
  const el=document.getElementById('weeklyDrawCard'); if(!el) return;
  const r=weeklyDrawData(0); if(!r){ el.innerHTML=''; return; }
  const t=r.totals;
  el.innerHTML=`
    <div class="hero-note draw-hero">
      <div>
        <h3>Disponível para retirada · ${fmtDate(r.week.start)} a ${fmtDate(r.week.end)}</h3>
        <p>Resultado da semana (recebido menos impostos das notas, reposição de custos, reserva de ${r.settings.reservePct}% e provisão das contas das próximas 4 semanas) mais a sobra acumulada das semanas anteriores.</p>
      </div>
      <div class="hero-kpi"><strong>${brl.format(r.available)}</strong><small>${r.shortfall>0?`faltam ${brl.format(r.shortfall)} para cobrir contas`:`semana ${brl.format(r.weekResult)} · acumulado ${brl.format(r.carryIn)}`}${r.withdrawn>0?` · retirado ${brl.format(r.withdrawn)}`:''}</small></div>
    </div>
    <div class="grid kpi-grid draw-kpis">
      <div class="kpi"><div class="label">Recebido na semana</div><div class="value">${brl.format(t.received)}</div><div class="meta">${r.receipts.length} baixa(s)</div></div>
      <div class="kpi"><div class="label">Impostos a guardar</div><div class="value">${brl.format(t.tax+r.inssWeekly)}</div><div class="meta">notas ${r.settings.taxRate}% + INSS</div></div>
      <div class="kpi"><div class="label">Repor custos</div><div class="value">${brl.format(t.costReserve)}</div><div class="meta">materiais, lab, componentes</div></div>
      <div class="kpi"><div class="label">Reserva</div><div class="value">${brl.format(t.reserve)}</div><div class="meta">${r.settings.reservePct}% do que sobra</div></div>
      <div class="kpi ${r.contribOps+r.contribTax>0?'kpi-warn':''}"><div class="label">Contas (próx. 4 semanas)</div><div class="value">${brl.format(r.billsOps+r.billsTax)}</div><div class="meta">${r.bills.length} conta(s)${r.contribOps+r.contribTax>0?` · provisão da semana ${brl.format(r.contribOps+r.contribTax)}`:' · cobertas pelos fundos'}</div></div>
      <div class="kpi" style="cursor:pointer" onclick="go('provisoes')"><div class="label">Índice de cobertura de provisões</div><div class="value">${r.coverage.pct}%</div><div class="meta">${provisionStatus(r.coverage).label} · ${brl.format(r.coverage.saved)} de ${brl.format(r.coverage.required)}</div></div>
    </div>
    <div class="row-actions" style="margin-top:12px"><button class="btn primary" type="button" onclick="openWithdrawalModal()">＋ Registrar retirada</button><button class="btn" type="button" onclick="openWeeklyDrawModal(0)">Ver detalhes da semana</button></div>`;
}
function openWeeklyDrawModal(offset){
  weeklyDrawOffset=Number(offset)||0;
  const r=weeklyDrawData(weeklyDrawOffset); if(!r) return toast('Módulo de retirada não carregou. Recarregue a página.');
  const t=r.totals, s=r.settings;
  const line=(label,val,cls='')=>`<tr class="${cls}"><td>${label}</td><td style="text-align:right;white-space:nowrap">${val}</td></tr>`;
  const rec=r.receipts.length?`<div class="table-wrap"><table><thead><tr><th>Data</th><th>Paciente</th><th>Recebido</th><th>Imposto</th><th>Repor custo</th><th>Reserva</th><th>Livre</th></tr></thead><tbody>${r.receipts.map(x=>`<tr><td>${fmtDate(x.date)}</td><td>${esc(x.name)}${x.invoice?' <span class="badge b-amber">NF</span>':''}</td><td>${brl.format(x.amount)}</td><td>${brl.format(x.tax)}</td><td>${brl.format(x.costReserve)}</td><td>${brl.format(x.reserve)}</td><td><strong>${brl.format(x.free)}</strong></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">Nenhuma baixa nesta semana.</div>';
  const bills=r.bills.length?`<div class="table-wrap"><table><thead><tr><th>Vencimento</th><th>Conta</th><th>Valor</th><th></th></tr></thead><tbody>${r.bills.map(b=>`<tr><td>${fmtDate(b.due)}${b.overdue?' <span class="badge b-red">atrasada</span>':b.thisWeek?' <span class="badge b-amber">esta semana</span>':''}</td><td>${esc(b.desc)}${b.estimated?' <span class="badge b-gray">prevista</span>':''}</td><td>${brl.format(b.value)}</td><td>${b.tax?'imposto':'giro'}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">Nenhuma conta vencendo até domingo.</div>';
  const guides=r.guides.length?`<ul class="field-hint" style="margin:6px 0 0 18px">${r.guides.map(g=>`<li>${esc(g.label)}: ${brl.format(g.value)}${g.kind==='das'?` (${s.taxRate}% de ${brl.format(g.base)} em notas)`:''} · vence ${fmtDate(g.due)}${g.real?' · <strong>guia já lançada</strong>':''}</li>`).join('')}</ul>`:'<p class="field-hint">Nenhuma guia prevista.</p>';
  const wd=r.withdrawals.length?r.withdrawals.map(w=>`<li>${fmtDate(w.date)} · ${brl.format(w.value)}${w.note?` · ${esc(w.note)}`:''} <button type="button" class="btn small danger" onclick="deleteWithdrawal('${esc(w.id)}')">Excluir</button></li>`).join(''):'<li>Nenhuma retirada nesta semana.</li>';
  openModal(`Retirada da semana · ${fmtDate(r.week.start)} a ${fmtDate(r.week.end)}`,`
    <div class="row-actions" style="margin-bottom:12px"><button type="button" class="btn small" onclick="openWeeklyDrawModal(${weeklyDrawOffset-1})">◀ Semana anterior</button>${weeklyDrawOffset<0?`<button type="button" class="btn small" onclick="openWeeklyDrawModal(${weeklyDrawOffset+1})">Próxima ▶</button><button type="button" class="btn small" onclick="openWeeklyDrawModal(0)">Esta semana</button>`:''}</div>
    <div class="table-wrap"><table><tbody>
      ${line('Recebido na semana',brl.format(t.received))}
      ${line(`− Impostos das notas (${s.taxRate}%)`,brl.format(t.tax))}
      ${line('− Repor custos dos casos (materiais, lab, componentes)',brl.format(t.costReserve))}
      ${line(`− Reserva (${s.reservePct}% do que sobra)`,brl.format(t.reserve))}
      ${line(`− Provisão do INSS do pró-labore (${brl.format(s.proLabore)} × ${s.inssRate}% por mês)`,brl.format(r.inssWeekly))}
      ${line('− Provisão para contas das próximas 4 semanas (o que o capital de giro não cobre)',brl.format(r.contribOps))}
      ${line('− Provisão para guias/impostos (o que o fundo de impostos não cobre)',brl.format(r.contribTax))}
      ${line('<strong>= Resultado da semana</strong>',`<strong>${brl.format(r.weekResult)}</strong>`)}
      ${line('+ Sobra acumulada das semanas anteriores',brl.format(r.carryIn))}
      ${line('− Já retirado nesta semana',brl.format(r.withdrawn))}
      ${line('<strong>= Disponível para retirada</strong>',`<strong>${brl.format(r.available)}</strong>`)}
    </tbody></table></div>
    ${r.beforeSince?`<p class="field-hint">Semana anterior ao início do controle (${fmtDate(r.since)}).</p>`:''}
    ${r.shortfall>0?`<div class="conflict-box"><strong>No vermelho:</strong> faltam ${brl.format(r.shortfall)} para cobrir as contas. Não há retirada disponível; a falta é descontada das próximas semanas.</div>`:''}
    <h4 style="margin:16px 0 6px">Fundos acumulados desde ${fmtDate(r.since)}</h4>
    <p class="field-hint">Capital de giro <strong>${brl.format(r.funds.giro)}</strong> (custos reservados − custos pagos) · Impostos <strong>${brl.format(r.funds.impostos)}</strong> (reservado − guias pagas) · Reserva <strong>${brl.format(r.funds.reserva)}</strong></p>
    <h4 style="margin:16px 0 6px">Recebimentos da semana</h4>${rec}
    <h4 style="margin:16px 0 6px">Contas das próximas 4 semanas (inclui atrasadas)</h4><p class="field-hint">Cada conta é guardada aos poucos até o vencimento: as que vencem nesta semana (ou atrasadas) entram inteiras.</p>${bills}
    <h4 style="margin:16px 0 6px">Guias de recolhimento previstas</h4>${guides}
    <h4 style="margin:16px 0 6px">Retiradas da semana</h4><ul class="field-hint" style="margin:0 0 0 18px">${wd}</ul>
    <details style="margin-top:16px"><summary><strong>Ajustes do cálculo</strong></summary>
      <div class="form-grid" style="margin-top:10px">
        <div class="field"><label>Alíquota do Simples (%)</label><input id="fnTax" type="number" step="0.01" class="input" value="${s.taxRate}"><small class="field-hint">Aplicada só nos lançamentos com nota fiscal. Hoje: 6% (Anexo III).</small></div>
        <div class="field"><label>Reserva (% do que sobra)</label><input id="fnReserve" type="number" step="0.5" class="input" value="${s.reservePct}"></div>
        <div class="field"><label>Pró-labore declarado (R$/mês)</label><input id="fnPro" type="number" step="0.01" class="input" value="${s.proLabore}"><small class="field-hint">Base do DARF de INSS (11%).</small></div>
        <div class="field"><label>INSS do pró-labore (%)</label><input id="fnInss" type="number" step="0.5" class="input" value="${s.inssRate}"></div>
        <div class="field"><label>Meta da reserva de contingência (R$)</label><input id="fnGoal" type="number" step="0.01" class="input" value="${Number(s.reserveGoal)||''}" placeholder="automática"><small class="field-hint">Vazio = 3 meses de desembolsos.</small></div>
        <div class="field"><label>Controle desde</label><input id="fnSince" type="date" class="input" value="${r.since}"><small class="field-hint">Fundos e sobra acumulam a partir desta data.</small></div>
      </div>
      <div class="row-actions" style="margin-top:8px"><button type="button" class="btn small primary" onclick="saveFinanceSettings()">Salvar ajustes</button></div>
    </details>
  `,()=>{ closeModal(); openWithdrawalModal(); });
  document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
  document.getElementById('modalSave').textContent='＋ Registrar retirada';
}
/* ---------- Provisões e fluxo de caixa (página) ---------- */
function provisionStatus(c){
  if(!c || c.required<=0 || c.pct>=100) return {key:'ok',label:'Coberto',color:'#077a19',icon:'<path d="m4 12 5 5L20 6"/>',stroke:'#0aac23'};
  if(c.pct>=80) return {key:'warn',label:'Atenção',color:'#5c4300',icon:'<path d="M12 3 2 21h20L12 3z"/><path d="M12 10v5M12 18v.5"/>',stroke:'#b07800'};
  return {key:'crit',label:'Descoberto',color:'#b42318',icon:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>',stroke:'#dc3c3d'};
}
function provBar(saved,required){
  const pct=required>0?Math.min(100,100*saved/required):100;
  return `<div class="pv-bar"><div class="f" style="width:${pct}%"></div><div class="t"></div></div>`;
}
/** Passo "redondo" do eixo para ~4–5 linhas de grade. */
function niceTick(mx){ const step=Math.pow(10,Math.floor(Math.log10(Math.max(1,mx)))); return [0.1,0.2,0.25,0.5,1,2,2.5,5,10].map(k=>k*step).find(t=>mx/t<=5)||step*10; }
function svgEl(tag,attrs,text){ const a=Object.entries(attrs).map(([k,v])=>`${k}="${v}"`).join(' '); return text==null?`<${tag} ${a}/>`:`<${tag} ${a}>${esc(String(text))}</${tag}>`; }
function shortDate(iso){ const [y,m,d]=String(iso).split('-'); return `${d}/${m}`; }
function provLineChart(r){
  const pts=[...r.history.map(h=>({week:h.week,req:h.required,saved:h.saved,past:true})), ...r.forecast.slice(1).map(f=>({week:f.week,req:f.required,saved:null,past:false}))];
  if(!pts.length) return '<div class="empty">Sem dados ainda.</div>';
  const W=1000,H=300,L=78,R=970,T=24,B=258;
  const mx=Math.max(100,...pts.map(p=>Math.max(p.req,p.saved||0)))*1.12;
  const tick=niceTick(mx);
  const n=pts.length,x=i=>n===1?(L+R)/2:L+(R-L)*i/(n-1),y=v=>B-(B-T)*v/mx;
  let g='';
  const ti=r.history.length-1;
  if(ti>=0){ const cw=n>1?(R-L)/(n-1):80; const x0=Math.max(L,x(ti)-cw/2), x1=Math.min(R,x(ti)+cw/2); g+=svgEl('rect',{x:x0,y:T,width:x1-x0,height:B-T,fill:'var(--pv-today)'}); g+=svgEl('text',{x:(x0+x1)/2,y:T+14,'text-anchor':'middle','font-size':12,fill:'#8a6d2f','font-weight':600},'hoje'); }
  for(let v=0;v<=mx;v+=tick){ g+=svgEl('line',{x1:L,x2:R,y1:y(v),y2:y(v),stroke:'var(--pv-grid)','stroke-width':1}); g+=svgEl('text',{x:L-10,y:y(v)+4,'text-anchor':'end','font-size':12,fill:'var(--pv-ink2)'},brl.format(v).replace(/,00$/,'')); }
  pts.forEach((p,i)=>{ if(n<=12||i%2===0) g+=svgEl('text',{x:x(i),y:B+22,'text-anchor':'middle','font-size':12,fill:'var(--pv-ink2)'},shortDate(p.week)); });
  g+=svgEl('polyline',{points:pts.map((p,i)=>`${x(i)},${y(p.req)}`).join(' '),fill:'none',stroke:'var(--pv-plan)','stroke-width':2,'stroke-dasharray':'6 5'});
  const past=pts.filter(p=>p.past);
  if(past.length){
    g+=svgEl('polyline',{points:past.map((p,i)=>`${x(i)},${y(p.saved)}`).join(' '),fill:'none',stroke:'var(--pv-s1)','stroke-width':2});
    past.forEach((p,i)=>{ g+=svgEl('circle',{cx:x(i),cy:y(p.saved),r:4.5,fill:'var(--pv-s1)',stroke:'var(--pv-card)','stroke-width':2}); });
    const c=past[past.length-1], gap=c.req-c.saved;
    if(gap>0.5){ g+=svgEl('line',{x1:x(ti),x2:x(ti),y1:y(c.req),y2:y(c.saved),stroke:'#b07800','stroke-width':2,'stroke-dasharray':'2 3'}); g+=svgEl('text',{x:x(ti)+8,y:(y(c.req)+y(c.saved))/2+4,'font-size':12,fill:'#5c4300','font-weight':600},`déficit ${brl.format(gap)}`); }
    const ly=y(c.saved)+22>B-6?y(c.saved)-10:y(c.saved)+22;
    g+=svgEl('text',{x:x(ti)+8,y:ly,'font-size':12,fill:'var(--pv-ink)','font-weight':600},`provisionado ${brl.format(c.saved)}`);
  }
  // camada de hover
  pts.forEach((p,i)=>{ const cw=n>1?(R-L)/(n-1):80; g+=svgEl('rect',{x:x(i)-cw/2,y:T,width:cw,height:B-T,fill:'transparent',class:'pv-hit','data-tip':`Semana de ${shortDate(p.week)}|Provisão requerida: ${brl.format(p.req)}${p.past?`|Saldo provisionado: ${brl.format(p.saved)}`:'|(projeção)'}`}); });
  return `<div class="pv-legend"><span><i style="border-top:2px dashed var(--pv-plan)"></i>Provisão requerida</span><span><i style="border-top:2px solid var(--pv-s1)"></i>Saldo provisionado</span></div><svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Curva de provisionamento">${g}</svg>`;
}
function provBarsChart(r){
  const W=1000,H=260,L=78,R=970,T=26,B=218, F=r.forecast;
  const mx=Math.max(100,...F.map(f=>f.due))*1.18;
  const tick=niceTick(mx);
  const bw=(R-L)/F.length,y=v=>B-(B-T)*v/mx,h=v=>(B-T)*v/mx; let g='';
  for(let v=0;v<=mx;v+=tick){ g+=svgEl('line',{x1:L,x2:R,y1:y(v),y2:y(v),stroke:'var(--pv-grid)','stroke-width':1}); g+=svgEl('text',{x:L-10,y:y(v)+4,'text-anchor':'end','font-size':12,fill:'var(--pv-ink2)'},brl.format(v).replace(/,00$/,'')); }
  F.forEach((f,i)=>{
    const cx=L+bw*i+bw/2,w=Math.min(46,bw*.5); let top=B;
    if(f.dueOps>0){ g+=svgEl('rect',{x:cx-w/2,y:B-h(f.dueOps),width:w,height:h(f.dueOps),fill:'var(--pv-s1)',rx:f.dueTax>0?0:4}); top=B-h(f.dueOps); }
    if(f.dueTax>0){ g+=svgEl('rect',{x:cx-w/2,y:top-h(f.dueTax)-(f.dueOps>0?2:0),width:w,height:h(f.dueTax),fill:'var(--pv-s2)',rx:4}); top=top-h(f.dueTax)-(f.dueOps>0?2:0); }
    g+=svgEl('text',{x:cx,y:(f.due>0?top:B)-8,'text-anchor':'middle','font-size':12,fill:'var(--pv-ink)','font-weight':600},f.due>0?brl.format(f.due).replace(/,\d\d$/,''):'—');
    g+=svgEl('text',{x:cx,y:B+20,'text-anchor':'middle','font-size':12,fill:i===0?'#8a6d2f':'var(--pv-ink2)','font-weight':i===0?600:400},(i===0?'esta · ':'')+shortDate(f.week));
    g+=svgEl('rect',{x:cx-bw/2,y:T,width:bw,height:B-T,fill:'transparent',class:'pv-hit','data-tip':`Semana de ${shortDate(f.week)}|Fornecedores: ${brl.format(f.dueOps)}|Tributos e guias: ${brl.format(f.dueTax)}|Total: ${brl.format(f.due)}`});
  });
  g+=svgEl('line',{x1:L,x2:R,y1:B,y2:B,stroke:'var(--pv-axis)','stroke-width':1});
  return `<div class="pv-legend"><span><b style="background:var(--pv-s1)"></b>Fornecedores (boletos)</span><span><b style="background:var(--pv-s2)"></b>Tributos e guias</span></div><svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Cronograma de desembolsos">${g}</svg>`;
}
function renderProvisions(){
  const box=document.getElementById('provisoesBody'); if(!box) return;
  const r=weeklyDrawData(0); if(!r){ box.innerHTML='<div class="empty">Módulo financeiro não carregou.</div>'; return; }
  const c=r.coverage, st=provisionStatus(c), f=financeSettings();
  const goal=Number(f.reserveGoal)>0?Number(f.reserveGoal):moneyRound(r.forecast.reduce((s2,x)=>s2+x.due,0)*1.5);
  const icon=(s)=>`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${s.stroke}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${s.icon}</svg>`;
  const fund=(label,saved,req,hint)=>{ const s2=provisionStatus({required:req,pct:req>0?Math.round(100*saved/req):100}); return `<div class="pv-fund"><div class="lbl">${label}</div><div class="val">${brl.format(saved)}</div>${provBar(saved,req)}<div class="meta">requerido ${brl.format(req)} · <span class="st" style="color:${s2.color}">${icon(s2)}${s2.key==='ok'?'coberto':`déficit ${brl.format(Math.max(0,req-saved))}`}</span></div><div class="meta">${hint}</div></div>`; };
  const heavy=r.forecast.slice(1).reduce((a,b)=>b.due>a.due?b:a,{due:0});
  const nextTax=r.forecast.find(x=>x.dueTax>0);
  box.innerHTML=`
    <section class="block"><div class="block-head"><div class="step" aria-hidden="true">%</div><div><h3>Índice de cobertura de provisões</h3><p>Saldo provisionado ÷ provisão requerida para honrar as obrigações das próximas 4 semanas (vencidas e desta semana integrais).</p></div></div>
      <div class="block-body">
        <div class="hero-note pv-hero">
          <div><h3>Provisão requerida hoje</h3><p>Quanto já deveria estar reservado para pagar em dia todos os boletos e guias do horizonte de 4 semanas.</p>
            <span class="pv-chip pv-${st.key}">${icon(st)}${st.label} · ${c.pct}% coberto</span></div>
          <div class="pv-gauge"><div class="row"><span>Saldo provisionado</span><span>Provisão requerida</span></div>
            <div class="row" style="align-items:baseline"><strong class="big">${brl.format(c.saved)}</strong><strong class="big2">${brl.format(c.required)}</strong></div>
            <div class="track"><div class="fill" style="width:${c.required>0?Math.min(100,100*c.saved/c.required):100}%"></div><div class="target"></div></div>
            <div class="row"><span>${c.gap>0?`déficit de <strong>${brl.format(c.gap)}</strong> para 100% de cobertura`:'obrigações do horizonte cobertas'}</span><span>meta ▮</span></div></div>
        </div>
        <div class="pv-funds">
          ${fund('Fundo de capital de giro',c.ops.saved,c.ops.required,'Fornecedores: boletos e compras a prazo')}
          ${fund('Fundo de obrigações tributárias',c.tax.saved,c.tax.required,'DAS, DARF (INSS pró-labore), CRO e guias')}
          <div class="pv-fund"><div class="lbl">Reserva de contingência</div><div class="val">${brl.format(r.funds.reserva)}</div>${provBar(r.funds.reserva,goal)}<div class="meta">meta ${brl.format(goal)} · ${goal>0?Math.round(100*r.funds.reserva/goal):0}%</div><div class="meta">${Number(f.reserveGoal)>0?'meta definida nos ajustes':'meta automática: 3 meses de desembolsos'}</div></div>
        </div>
      </div></section>
    <section class="block"><div class="block-head"><div class="step" aria-hidden="true">↗</div><div><h3>Curva de provisionamento — requerido × realizado</h3><p>A provisão requerida sobe antes de cada vencimento e cai quando a obrigação é liquidada; o saldo provisionado é o que de fato ficou reservado (retiradas acima do disponível consomem as provisões).</p></div></div>
      <div class="block-body pv-chart">${provLineChart(r)}</div></section>
    <section class="block"><div class="block-head"><div class="step" aria-hidden="true">▥</div><div><h3>Cronograma de desembolsos — 8 semanas</h3><p>Obrigações por semana de vencimento. Semanas de maior desembolso exigem provisionamento antecipado.</p></div></div>
      <div class="block-body pv-chart">${provBarsChart(r)}</div></section>
    <section class="block"><div class="block-head"><div class="step" aria-hidden="true">✓</div><div><h3>Ações recomendadas</h3><p>Leitura objetiva dos indicadores da semana.</p></div></div>
      <div class="block-body pv-todo">
        <div>${c.gap>0?'Antes de retirar, recomponha':'Provisões'}<strong>${c.gap>0?brl.format(c.gap):'em dia'}</strong>${c.gap>0?'para 100% de cobertura.':'nenhum déficit no horizonte.'}</div>
        <div>Pico de desembolso<strong>${heavy.due>0?`${shortDate(heavy.week)} a ${shortDate(addDaysISO(heavy.week,6))}`:'—'}</strong>${heavy.due>0?`${brl.format(heavy.due)} em obrigações.`:'sem obrigações à frente.'}</div>
        <div>Próximas guias tributárias<strong>${nextTax?brl.format(nextTax.dueTax):'—'}</strong>${nextTax?`semana de ${shortDate(nextTax.week)}.`:'nenhuma no horizonte.'}</div>
      </div></section>`;
  bindProvisionTips(box);
}
function addDaysISO(iso,n){ const d=new Date(iso+'T12:00:00'); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10); }
function bindProvisionTips(root){
  let tip=document.getElementById('pvTip');
  if(!tip){ tip=document.createElement('div'); tip.id='pvTip'; tip.className='pv-tip'; tip.hidden=true; document.body.appendChild(tip); }
  root.querySelectorAll('.pv-hit').forEach(el=>{
    const show=e=>{ const parts=String(el.dataset.tip||'').split('|'); tip.innerHTML=`<strong>${esc(parts[0])}</strong>${parts.slice(1).map(x=>`<div>${esc(x)}</div>`).join('')}`; tip.hidden=false; const pt=e.touches?e.touches[0]:e; tip.style.left=Math.min(window.innerWidth-220,pt.clientX+12)+'px'; tip.style.top=(pt.clientY+12)+'px'; };
    el.addEventListener('mousemove',show); el.addEventListener('touchstart',show,{passive:true}); el.addEventListener('mouseleave',()=>tip.hidden=true);
  });
}
window.renderProvisions=renderProvisions;
function saveFinanceSettings(){
  const f=financeSettings();
  f.taxRate=num('fnTax'); f.reservePct=num('fnReserve'); f.proLabore=num('fnPro'); f.inssRate=num('fnInss'); f.reserveGoal=num('fnGoal');
  if(getv('fnSince')) f.since=getv('fnSince');
  save(); renderAll(); openWeeklyDrawModal(weeklyDrawOffset); toast('Ajustes da retirada salvos.');
}
function openWithdrawalModal(){
  const r=weeklyDrawData(0);
  openModal('Registrar retirada (pró-labore)',`<div class="form-grid">
    <div class="field"><label>Data</label><input id="wdDate" type="date" class="input" value="${todayISO()}"></div>
    <div class="field"><label>Valor</label><input id="wdValue" type="number" step="0.01" class="input" value="${r&&r.available>0?r.available:''}"></div>
    <div class="field full"><label>Observação</label><input id="wdNote" class="input" placeholder="Ex.: contas pessoais da semana"></div>
  </div><p class="field-hint">Disponível nesta semana: <strong>${brl.format(r?.available||0)}</strong>.</p>`,()=>{
    const value=num('wdValue'); if(!(value>0)) return toast('Informe o valor.');
    if(r && value>r.available+0.009 && !confirm(`O valor passa do disponível da semana (${brl.format(r.available)}). Registrar mesmo assim?`)) return;
    financeSettings();
    state.withdrawals.unshift({id:uid(),date:getv('wdDate')||todayISO(),value:moneyRound(value),note:getv('wdNote')});
    save(); closeModal(); renderAll(); toast(`Retirada de ${brl.format(value)} registrada.`);
  });
  document.getElementById('modalSave').textContent='Registrar';
}
function deleteWithdrawal(id){
  if(!confirm('Excluir esta retirada?')) return;
  state.withdrawals=(state.withdrawals||[]).filter(w=>w.id!==id);
  save(); renderAll(); openWeeklyDrawModal(weeklyDrawOffset);
}
Object.assign(window,{openWeeklyDrawModal,openWithdrawalModal,deleteWithdrawal,saveFinanceSettings});
function toggleCost(id){const c=state.costs.find(x=>x.id===id);if(!c)return;c.status=c.status==='PAGO'?'À PAGAR':'PAGO';if(c.status==='PAGO')c.paidAt=todayISO();else delete c.paidAt;save();renderAll();toast('Status do custo atualizado.')}
function exportData(){
  const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='chevalier-gestao-backup.json';a.click();URL.revokeObjectURL(a.href);
}
const OPS_WIPE_VERSION=1;
function sealedHistoricoImports(){
  const at=todayISO();
  const meta={at,added:0,total:0,source:'ops-wipe',sealed:true};
  const flags=[
    'allonHistoricoV2','danieleHistoricoV2','gerluciaHistoricoV2','particularHistoricoV2','custosHistoricoV2',
    'allonHistoricoV1','danieleHistoricoV1','gerluciaHistoricoV1','particularHistoricoV1','custosHistoricoV1'
  ];
  const o={};
  flags.forEach(f=>{ o[f]={...meta}; });
  return o;
}
/** Estado limpo: mantém clínicas, procedimentos e materiais (estoque 0). */
function buildWipedOperationalState(base){
  const next=structuredClone(base||state);
  next.patients=[];
  next.people=[];
  next.costs=[];
  next.payroll=[];
  next.prostheses=[];
  next.reminders=[];
  next.plans=[];
  next.importBatches=[];
  next.nfImports=[];
  next.stockLedger=[];
  next.materials=(Array.isArray(next.materials)?next.materials:[]).map(m=>({...m,stock:0,updated:todayISO()}));
  next.imports={...(next.imports&&typeof next.imports==='object'?next.imports:{}),...sealedHistoricoImports()};
  next.opsWipeVersion=OPS_WIPE_VERSION;
  next.opsWipedAt=new Date().toISOString();
  next.schemaVersion=next.schemaVersion||5;
  return next;
}
async function wipeOperationalData(opts={}){
  if(!opts.skipConfirm){
    const ok=confirm('Zerar pacientes, cobranças, recebimentos, custos e saldos de estoque?\n\nSerão mantidos: clínicas, procedimentos e itens do estoque (quantidade 0).\nOs históricos empacotados NÃO serão reimportados automaticamente.\n\nEsta ação não tem desfazer.');
    if(!ok) return false;
  }
  try{
    const r=await fetch('api/reset-ops.php',{
      method:'POST',
      headers:csrfHeaders({'Content-Type':'application/json'}),
      credentials:'same-origin',
      body:JSON.stringify({csrf:csrfToken()})
    });
    let data={};
    try{data=await r.json(); applyCsrfFromResponse(data);}catch(_){}
    if(r.status===401){ location.href='login.php'; return false; }
    if(r.ok && data.ok && data.state){
      bindGlobalState(data.state);
      persistReady=true;
      storeLocalState();
      renderAll();
      toast(`Dados operacionais zerados (${data.clearedPatients||0} paciente(s); ${data.materialsKept||0} material(is) mantidos com estoque 0).`);
      return true;
    }
  }catch(e){ console.warn('reset-ops', e); }
  // Fallback local + forceWipe no state.php
  const wiped=buildWipedOperationalState(state);
  bindGlobalState(wiped);
  persistReady=true;
  storeLocalState();
  try{
    const r=await fetch('api/state.php',{
      method:'POST',
      headers:csrfHeaders({'Content-Type':'application/json'}),
      credentials:'same-origin',
      body:JSON.stringify({...state,__forceWipe:true,csrf:csrfToken()})
    });
    let data={};
    try{data=await r.json(); applyCsrfFromResponse(data); if(data?.rev) state._rev=Number(data.rev);}catch(_){}
    if(r.status===401){ location.href='login.php'; return false; }
    if(!r.ok){
      toast(data?.error||'Falha ao gravar limpeza no servidor.');
      return false;
    }
  }catch(e){
    toast('Limpeza local aplicada; servidor indisponível.');
  }
  renderAll();
  toast('Dados operacionais zerados.');
  return true;
}
window.wipeOperationalData=wipeOperationalData;
/** Estado sem pacientes: mantém custos, folha, agenda, estoque, clínicas e procedimentos. */
function buildWipedPatientsState(base){
  const next=structuredClone(base||state);
  next.patients=[];
  next.people=[];
  next.prostheses=[];
  next.plans=[];
  next.importBatches=[];
  next.imports={...(next.imports&&typeof next.imports==='object'?next.imports:{}),...sealedHistoricoImports()};
  next.patientsWipedAt=new Date().toISOString();
  next.schemaVersion=next.schemaVersion||5;
  return next;
}
/** Zera só os pacientes, com backup JSON automático antes. */
async function wipePatientsData(){
  const nPatients=(state.patients||[]).length;
  const nPeople=(state.people||[]).length;
  const ok=confirm(`Zerar TODOS os pacientes para recomeçar o cadastro?\n\nSerão apagados: ${nPatients} tratamento(s)/recebível(is) com as baixas, ${nPeople} cadastro(s) de paciente, próteses e planejamentos.\nSerão mantidos: custos, folha, agenda, estoque, clínicas e procedimentos.\n\nUm backup (JSON) será baixado antes. Esta ação não tem desfazer.`);
  if(!ok) return false;
  const typed=window.prompt('Para confirmar, digite ZERAR:','');
  if(String(typed||'').trim().toUpperCase()!=='ZERAR'){ toast('Cancelado: nada foi apagado.'); return false; }
  try{ exportData(); }catch(e){ console.warn('backup antes de zerar pacientes', e); }
  try{
    const r=await fetch('api/reset-ops.php',{
      method:'POST',
      headers:csrfHeaders({'Content-Type':'application/json'}),
      credentials:'same-origin',
      body:JSON.stringify({scope:'patients',csrf:csrfToken()})
    });
    let data={};
    try{data=await r.json(); applyCsrfFromResponse(data);}catch(_){}
    if(r.status===401){ location.href='login.php'; return false; }
    if(r.ok && data.ok && data.scope==='patients' && data.state){
      bindGlobalState(data.state);
      persistReady=true;
      storeLocalState();
      renderAll();
      toast(`Pacientes zerados (${data.clearedPatients||0} tratamento(s), ${data.clearedPeople||0} cadastro(s)). Pode começar a cadastrar.`);
      return true;
    }
  }catch(e){ console.warn('reset-ops patients', e); }
  // Fallback: limpa localmente e grava com __forceWipe no state.php
  const wiped=buildWipedPatientsState(state);
  bindGlobalState(wiped);
  persistReady=true;
  storeLocalState();
  try{
    const r=await fetch('api/state.php',{
      method:'POST',
      headers:csrfHeaders({'Content-Type':'application/json'}),
      credentials:'same-origin',
      body:JSON.stringify({...state,__forceWipe:true,csrf:csrfToken()})
    });
    let data={};
    try{data=await r.json(); applyCsrfFromResponse(data); if(data?.rev) state._rev=Number(data.rev);}catch(_){}
    if(r.status===401){ location.href='login.php'; return false; }
    if(!r.ok){
      toast(data?.error||'Falha ao gravar a limpeza no servidor.');
      return false;
    }
  }catch(e){
    toast('Limpeza local aplicada; servidor indisponível.');
  }
  renderAll();
  toast('Pacientes zerados. Pode começar a cadastrar.');
  return true;
}
window.wipePatientsData=wipePatientsData;
window.buildWipedPatientsState=buildWipedPatientsState;
window.buildWipedOperationalState=buildWipedOperationalState;
const APP_SEARCH_IDS=['globalSearch','patientSearch','prosthSearch','procSearch','oSearch','recvSearch','matDbSearch','procDbSearch','calSearch','planSearch'];
function loggedInUserLabel(){
  const u=window.CHEVALIER_USER;
  if(u==null) return '';
  if(typeof u==='string') return u.trim();
  return String(u.name||u.user||u.username||'').trim();
}
/** Chrome costuma autofillar o usuário do login na barra de busca — limpa isso. */
function clearAppSearches(opts={}){
  const onlyAutofill=!!opts.onlyAutofill;
  const user=loggedInUserLabel().toLowerCase();
  let cleared=false;
  APP_SEARCH_IDS.forEach(id=>{
    const el=document.getElementById(id);
    if(!el) return;
    const v=String(el.value||'').trim();
    if(!v) return;
    if(onlyAutofill){
      if(!user || v.toLowerCase()!==user) return;
    }
    el.value='';
    cleared=true;
  });
  return cleared;
}
let __searchGuardStarted=false;
function guardSearchAutofill(){
  clearAppSearches({onlyAutofill:true});
  if(__searchGuardStarted) return;
  __searchGuardStarted=true;
  // Autofill do Chrome costuma chegar depois do boot
  [50,200,600,1500].forEach(ms=>setTimeout(()=>{
    if(clearAppSearches({onlyAutofill:true})){
      try{renderTrabalhos()}catch(_){}
      try{renderPatients()}catch(_){}
    }
  }, ms));
}
document.getElementById('globalSearch').addEventListener('input',e=>{
  const raw=String(e.target.value||'').trim();
  const q=raw.toLowerCase();
  if(!q) return;
  // Ignora o autofill do nome de usuário (ex.: "Gabriel")
  const user=loggedInUserLabel().toLowerCase();
  if(user && q===user && !e.isTrusted){ e.target.value=''; return; }
  if(user && q===user){
    // Digitação idêntica ao usuário ainda é válida, mas no primeiro paint tratamos como autofill
    if(!window.__chevalierSearchTouched){ e.target.value=''; return; }
  }
  window.__chevalierSearchTouched=true;
  const work=state.prostheses.find(w=>String(w.code).toLowerCase().includes(q)||String(w.type).toLowerCase().includes(q)||patientById(w.patientId).name.toLowerCase().includes(q));
  if(work){go('trabalhos');const s=document.getElementById('prosthSearch');if(s)s.value=q;renderTrabalhos();return;}
  const p=state.patients.find(x=>x.name.toLowerCase().includes(q)||patientProcedureSearchText(x).toLowerCase().includes(q));
  if(p){go('pacientes');document.getElementById('patientSearch').value=q;renderPatients();}
});
document.getElementById('globalSearch').addEventListener('focus',()=>{ window.__chevalierSearchTouched=true; });
// Limpa já no parse — autofill do Chrome pode preencher antes do boot async
clearAppSearches();
guardSearchAutofill();

const now=new Date();
document.getElementById('todayLabel').textContent=now.toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'long'});

async function boot(){
  try{
    const r=await fetch('api/state.php',{cache:'no-store',credentials:'same-origin'});
    if(r.status===401){location.href='login.php';return;}
    if(!r.ok){ let d={}; try{ d=await r.json(); }catch(_){} noteSyncError(r.status,d,null); }
    if(r.ok){
      let data;
      try{ data=await r.json(); }catch(parseErr){ noteSyncError(r.status,null,parseErr); throw parseErr; }
      applyCsrfFromResponse(data);
      if(data.ok && data.state){
        const kept=backupLocalBeforeReplace(data.state,'boot');
        if(kept) setTimeout(()=>toast(`Este aparelho tinha ${kept} item(ns) que não estão no banco. Guardei: toque no indicador do topo para juntar.`),1200);
        bindGlobalState(data.state);
        state._rev=Number(data.rev||data.state._rev||0);
        persistReady=true;
        storeLocalState();
        if(data.opsWiped){
          setTimeout(()=>toast('Dados operacionais zerados no servidor (pacientes, cobranças e estoque).'), 400);
        }
      }else if(data.ok && !data.state){
        persistReady=true;
        await fetch('api/state.php',{
          method:'POST',
          headers:csrfHeaders({'Content-Type':'application/json'}),
          credentials:'same-origin',
          body:JSON.stringify({...state,__baseRev:0,csrf:csrfToken()})
        }).then(async res=>{try{const d=await res.json(); applyCsrfFromResponse(d); if(d?.rev) state._rev=Number(d.rev);}catch(_){}});
      }
    }
  }catch(e){ if(!sync.lastError) noteSyncError(0,null,e); /* fallback localStorage — avisado abaixo e reconectado sozinho */ }
  if(!persistReady){
    sync.offline=true;
    setTimeout(()=>toast(`Sem conexão com o banco — ${sync.lastError||'motivo desconhecido'} Toque no indicador para detalhes.`),600);
    if(!sync.needsSetup) setTimeout(()=>{ sync.lastCheck=0; reconnectState(); },3000);
    scheduleSyncRetry();
  }else{ sync.lastOkAt=Date.now(); }
  refreshSyncBadge();
  ensureSettings();
  ensureStockCollections();
  const catalogAdded=ensureCatalog()||0;
  const fracN=ensureAllMaterialFractions()||0;
  const procAdded=ensureProcedureCatalog()||0;
  const linesMigrated=migratePatientLines()||0;
  ensureProstheses();
  ensureClinicPrices();
  const billingMigrated=ensureClinicBilling()||0;
  const peopleMigrated=ensurePeople()||0;
  if(!Array.isArray(state.importBatches)) state.importBatches=[];
  const schemaBefore=Number(state.schemaVersion||0);
  if(schemaBefore<5) state.schemaVersion=5;
  let seeded=false;
  try{
    if(window.ChevalierPlan){
      ChevalierPlan.ensureCollections();
      seeded=!!ChevalierPlan.seedDefaults();
    }
  }catch(e){ console.warn('ChevalierPlan boot', e); }
  if(seeded||catalogAdded||procAdded||linesMigrated||billingMigrated||fracN||peopleMigrated||schemaBefore<5) save();
  clearAppSearches();
  renderAll();
  setBancoTab(bancoTab);
  guardSearchAutofill();
  // Importação dos CSVs já convertidos — roda sozinha, sem botão por clínica
  applyBundledHistoricos().then(sum=>{
    const n=(sum?.patients||0)+(sum?.costs||0);
    if(n>0){
      const linked=ensurePeople()||0;
      if(linked) save();
      renderAll();
      toast(`Importados ${sum.patients||0} casos e ${sum.costs||0} custos dos históricos.`);
    }
  }).catch(e=>console.warn('import historicos', e));
}
boot();

/* ===== Importação padrão: CSV / HTML (Notion, Excel, etc.) ===== */
const HISTORICO_SOURCES=[
  {id:'allon',file:'allon-historico.json',flag:'allonHistoricoV2',kind:'patients',clinicId:'allon',origin:'Prestação',sourceTag:'allon-historico'},
  {id:'daniele',file:'daniele-historico.json',flag:'danieleHistoricoV2',kind:'patients',clinicId:'daniele',origin:'Prestação',sourceTag:'daniele-historico'},
  {id:'gerlucia',file:'gerlucia-historico.json',flag:'gerluciaHistoricoV2',kind:'patients',clinicId:'gerlucia',origin:'Prestação',sourceTag:'gerlucia-historico'},
  {id:'particular',file:'particular-historico.json',flag:'particularHistoricoV2',kind:'patients',clinicId:'particular',origin:'Particular',sourceTag:'particular-historico'},
  {id:'custos',file:'custos-historico.json',flag:'custosHistoricoV2',kind:'costs',sourceTag:'custos-historico'}
];

function importMoney(v){
  if(v==null||v==='') return 0;
  if(typeof v==='number') return v;
  let s=String(v).replace(/R\$\s?/gi,'').replace(/\s/g,'').trim();
  if(!s||/^não$/i.test(s)) return 0;
  if(/\d,\d{2}$/.test(s)) s=s.replace(/\./g,'').replace(',','.');
  else s=s.replace(/,/g,'');
  const n=Number(s);
  return Number.isFinite(n)?n:0;
}
function importDateBR(v){
  const s=String(v||'').trim();
  const m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if(m) return `${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;
  if(/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0,10);
  return '';
}
function importMonthRef(v){return String(v||'').split('(')[0].trim()}
function importHash(prefix, parts){
  const raw=parts.filter(Boolean).join('|');
  let h=0;
  for(let i=0;i<raw.length;i++){ h=((h<<5)-h)+raw.charCodeAt(i); h|=0; }
  return prefix+'-'+Math.abs(h).toString(16).padStart(8,'0')+raw.length.toString(16);
}
function importPick(row, names){
  for(const n of names){
    if(row[n]!=null && String(row[n]).trim()!=='') return row[n];
    const key=Object.keys(row).find(k=>k.trim().toLowerCase()===n.trim().toLowerCase());
    if(key && String(row[key]).trim()!=='') return row[key];
  }
  for(const n of names){
    const key=Object.keys(row).find(k=>k.toLowerCase().includes(n.toLowerCase()));
    if(key && String(row[key]).trim()!=='') return row[key];
  }
  return '';
}
function parseDelimitedTable(text){
  const raw=String(text||'').replace(/^\uFEFF/,'');
  const delim=(raw.split('\n')[0]||'').includes(';')&&!(raw.split('\n')[0]||'').includes(',') ? ';' : ',';
  const rows=[]; let row=[]; let cur=''; let inQ=false;
  for(let i=0;i<raw.length;i++){
    const c=raw[i], n=raw[i+1];
    if(inQ){
      if(c==='"'&&n==='"'){ cur+='"'; i++; continue; }
      if(c==='"'){ inQ=false; continue; }
      cur+=c; continue;
    }
    if(c==='"'){ inQ=true; continue; }
    if(c===delim){ row.push(cur); cur=''; continue; }
    if(c==='\n'){ row.push(cur); rows.push(row); row=[]; cur=''; continue; }
    if(c==='\r') continue;
    cur+=c;
  }
  if(cur.length||row.length){ row.push(cur); rows.push(row); }
  if(!rows.length) return {headers:[], rows:[]};
  const headers=rows[0].map(h=>String(h||'').trim());
  const body=rows.slice(1).filter(r=>r.some(c=>String(c||'').trim())).map(r=>{
    const o={}; headers.forEach((h,i)=>{ o[h]=r[i]??''; }); return o;
  });
  return {headers, rows:body};
}
function parseHtmlTable(html){
  const doc=new DOMParser().parseFromString(String(html||''),'text/html');
  const table=doc.querySelector('table');
  if(!table) return {headers:[], rows:[]};
  const trs=[...table.querySelectorAll('tr')];
  if(!trs.length) return {headers:[], rows:[]};
  const cellText=el=>[...el.querySelectorAll('th,td')].map(td=>(td.textContent||'').trim());
  const headers=cellText(trs[0]);
  const rows=trs.slice(1).map(tr=>{
    const cells=cellText(tr); const o={};
    headers.forEach((h,i)=>{ o[h]=cells[i]??''; });
    return o;
  }).filter(o=>Object.values(o).some(v=>String(v||'').trim()));
  return {headers, rows};
}
function detectImportKind(headers){
  const h=headers.map(x=>String(x||'').toLowerCase());
  const has=p=>h.some(x=>x.includes(p));
  if(has('descri') && (has('custo')||has('tipo')||has('venc'))) return 'costs';
  if(has('nome') || has('honor') || has('paciente')) return 'patients';
  return 'unknown';
}
function guessImportProcedure(obs, tipo){
  const t=`${obs||''} ${tipo||''}`.toLowerCase();
  const tooth=(String(obs||'').match(/\b([1-4]\d)\b/)||[])[1]||'';
  if(/endodontia|endo /.test(t)) return /[1-4][678]/.test(tooth)||/multi/.test(t)?'proc-endo-multi':'proc-endo-uni';
  if(/protocolo/.test(t)) return 'p5';
  if(/coroa/.test(t)&&/implante/.test(t)) return 'p3';
  if(/implante/.test(t)&&/enxerto/.test(t)) return 'p2';
  if(/implante/.test(t)&&/coroa/.test(t)) return 'p4';
  if(/implante|plantio|cirurgia/.test(t)) return 'p1';
  if(/restaura/.test(t)) return 'p6';
  return 'proc-historico-livre';
}
/** Notion Financeiro → enums PATIENT_FINANCIAL_STATUSES (+ received). */
function mapNotionFinanceiro(fin, honor){
  const f=String(fin||'').trim();
  const fl=f.toLowerCase();
  const h=Number(honor)||0;
  if(/n[aã]o vai receber/.test(fl)) return {status:'Não vai receber', received:0};
  if(/retrabalho/.test(fl)) return {status:'Retrabalho', received:0};
  if(/aguardando acerto/.test(fl)) return {status:'Aguardando acerto', received:0};
  if(/parcial|recebido parte/.test(fl)) return {status:'Recebido parcial', received:Math.round(h*50)/100};
  // ACORDO no Notion = combinado, ainda NÃO recebido → cai em "À receber" abaixo
  if(/faturado|recebido/.test(fl) && !/n[aã]o recebeu/.test(fl)) return {status:'Faturado / Recebido', received:h};
  // folhas de honorários: "Pago", "Quitado", "Liquidado" (mas não "Não pago" / "A pagar")
  if(/\b(pago|paga|quitad[oa]|liquidad[oa])\b/.test(fl) && !/n[aã]o\s+(pago|paga)|a\s+pagar/.test(fl)) return {status:'Faturado / Recebido', received:h};
  // Moldagem / COBRAR / Finalizar Endo / - / Não recebeu / vazio → a receber
  return {status:'À receber', received:0};
}
function isNotionLabStatus(labRaw){
  const s=String(labRaw||'').trim().toLowerCase();
  if(!s) return false;
  return /^(n[aã]o|moldagem|prova\s*ok)$/.test(s) || /ciment/.test(s);
}
/** Notion Progresso + Lab (status Allon) → PATIENT_PROGRESS_STAGES. */
function mapNotionProgresso(rawProgress, labRaw, status, finRaw){
  let p=String(rawProgress||'').trim();
  const lab=String(labRaw||'').trim();
  // Progresso no Notion às vezes carrega status financeiro
  if(/faturado|recebido\s*\(\$\)/i.test(p) || /^recebido/i.test(p)){
    p=status==='Faturado / Recebido'?'Alta':'Em tratamento';
  }
  const aliases={
    're-moldagem':'Moldagem','remoldagem':'Moldagem',
    'aguardando prova':'Aguardando Prova',
    'aguardando entrega':'Enviado para Laboratório',
    'aguardando liberação':'Em tratamento','aguardando liberacao':'Em tratamento',
    'enviado para reembasamento':'Enviado para Laboratório',
    'enviado para acrilização':'Enviado para Laboratório','enviado para acrilizacao':'Enviado para Laboratório',
    'ajuste':'Em tratamento','in progress':'Em tratamento',
    'não retornou':'Em tratamento','nao retornou':'Em tratamento'
  };
  const key=p.toLowerCase().replace(/\s+$/,'');
  if(aliases[key]) p=aliases[key];
  else{
    const hit=PATIENT_PROGRESS_STAGES.find(s=>s.toLowerCase()===key);
    if(hit) p=hit;
  }
  // Lab status (Allon) molda prova/moldagem/cimentação
  if(isNotionLabStatus(lab)){
    const ll=lab.toLowerCase();
    if(ll==='moldagem') p='Moldagem';
    else if(/^prova/.test(ll)) p='Aguardando Prova';
    else if(/ciment/.test(ll)) p=status==='Faturado / Recebido'?'Alta':'Aguardando Cimentação';
  }
  if(/^moldagem$/i.test(String(finRaw||'').trim())) p='Moldagem';
  // Casos quitados sem etapa protética/cirúrgica → Alta (histórico funcional)
  if(status==='Faturado / Recebido' && (!p || p==='Em tratamento' || p==='Orçamento') && (!lab || /^n[aã]o$/i.test(lab) || !isNotionLabStatus(lab))){
    p='Alta';
  }
  if(!PATIENT_PROGRESS_STAGES.includes(p)) p='Em tratamento';
  return p;
}
function mapHonorarioRows(rows, meta={}){
  const clinicId=meta.clinicId||'particular';
  const prefix=meta.prefix||clinicId.slice(0,3);
  const origin=meta.origin||(clinicId==='particular'?'Particular':'Prestação');
  const records=[];
  rows.forEach(row=>{
    const name=String(importPick(row,['Nome','Paciente'])).trim();
    if(!name) return;
    const honor=importMoney(importPick(row,['Honorários','Honorarios']))||importMoney(importPick(row,['A receber']));
    const practiced=importMoney(importPick(row,['Valor','Valor Procedimento','Valor procedimento']))||honor;
    const labRaw=importPick(row,['Lab','Lab ','Laboratório']);
    const lab=/^não$/i.test(String(labRaw||'').trim())?0:importMoney(labRaw);
    const components=importMoney(importPick(row,['Componentes']));
    const clinical=importMoney(importPick(row,['CC','CC ']))||importMoney(importPick(row,['Clinica','Clínica']));
    const date=importDateBR(importPick(row,['Data']))||todayISO();
    const due=importDateBR(importPick(row,['Data da Cobrança','Data da Cobranca']))||date;
    const fin=String(importPick(row,['Financeiro'])||'');
    const obs=String(importPick(row,['Observação','Observacao','Texto'])||'').trim();
    const tipo=importPick(row,['Tipo']);
    const mref=importMonthRef(importPick(row,['Mês Referencia novo','Mes Referencia novo','Resumo Financeiro','💲 Resumo Financeiro']));
    const {status, received}=mapNotionFinanceiro(fin, honor);
    const progress=mapNotionProgresso(importPick(row,['Progresso']), labRaw, status, fin);
    const procedureId=guessImportProcedure(obs, tipo);
    const tooth=(obs.match(/\b([1-4]\d)\b/)||[])[1]||'';
    const labFlag=isNotionLabStatus(labRaw)?String(labRaw).trim():'';
    const syncFlow=/prova|moldagem|laborat|ciment|protese|prótese|coroa/i.test(`${progress} ${obs} ${labFlag}`);
    records.push({
      importId:importHash(prefix,[clinicId,name,date,honor,obs,practiced]),
      name, date, due, status, progress, value:honor, received, practicedValue:practiced,
      observation:obs, notes:mref?`${obs} [${mref}]`.trim():obs, monthRef:mref,
      procedureId, tooth, lab, components, clinical, syncFlow, labFlag
    });
  });
  return {version:2, kind:'patients', clinicId, origin, count:records.length, records, source:meta.source||'CSV/HTML'};
}
function mapCustoRows(rows, meta={}){
  const records=[];
  rows.forEach((row, idx)=>{
    const desc=String(importPick(row,['Descrição','Descricao'])).trim();
    if(!desc) return;
    const value=importMoney(importPick(row,['Valor']));
    const date=importDateBR(importPick(row,['Data']))||todayISO();
    const due=importDateBR(importPick(row,['Vencimento']))||date;
    const type=String(importPick(row,['Tipo'])||'OUTROS').trim()||'OUTROS';
    const center=importMonthRef(importPick(row,['CUSTOS','Centro','Centro de custo']))||'Geral';
    const method=String(importPick(row,['Forma de Pg','Forma de Pagamento','Método'])||'PIX').trim()||'PIX';
    let status=String(importPick(row,['Status Pg','Status'])||'À PAGAR').trim().toUpperCase()||'À PAGAR';
    if(/PAGO|QUITADO/.test(status)) status='PAGO';
    else if(/PARCEL/.test(status)) status='PARCELADO';
    else status='À PAGAR';
    const nf=String(importPick(row,['NF-E','NF','NFe'])||'').trim();
    const texto=String(importPick(row,['Texto'])||'').trim();
    const notes=[nf?`NF: ${nf}`:'', center!=='Geral'?`Ref ${center}`:'', texto].filter(Boolean).join(' · ');
    records.push({
      importId:importHash('cost',[String(idx+1),desc,date,value,type,due,nf,method]),
      desc, type, center, date, due, method, value, status, notes, monthRef:center==='Geral'?'':center
    });
  });
  return {version:1, kind:'costs', count:records.length, records, source:meta.source||'CSV/HTML custos'};
}
function parseImportFileContent(text, filename=''){
  const lower=String(filename||'').toLowerCase();
  const looksHtml=/<table[\s>]/i.test(text)||lower.endsWith('.html')||lower.endsWith('.htm');
  const parsed=looksHtml?parseHtmlTable(text):parseDelimitedTable(text);
  const kind=detectImportKind(parsed.headers);
  return {kind, headers:parsed.headers, rows:parsed.rows};
}

async function fetchHistoricoJson(file){
  try{
    const r=await fetch('assets/data/'+file,{cache:'no-store'});
    if(r.ok) return await r.json();
  }catch(e){ console.warn('historico fetch', file, e); }
  return null;
}

/** Divide um total entre n linhas (centavos certos: a última leva o resto). */
function splitMoney(total,n){
  const t=moneyRound(total); if(n<=1) return [t];
  const part=Math.floor(t/n*100)/100;
  return Array.from({length:n},(_,i)=>i<n-1?part:moneyRound(t-part*(n-1)));
}
function applyHistoricoPatientFields(patient, rec){
  const known=id=>Array.isArray(state.procedures) && state.procedures.some(p=>p.id===id);
  const recLines=Array.isArray(rec.lines)?rec.lines.filter(l=>l&&known(l.procedureId)):[];
  if(recLines.length){
    // vários procedimentos interpretados (ex.: raspagem + profilaxia + restauração 24): honorário e praticado do lançamento divididos entre as linhas
    const hon=splitMoney(Number(rec.value||0),recLines.length);
    const pra=splitMoney(Number(rec.practicedValue||0),recLines.length);
    patient.lines=recLines.map((l,i)=>({procedureId:l.procedureId,qty:1,tooth:String(l.tooth||''),honorarium:hon[i],practicedValue:pra[i]}));
    patient.procedureId=patient.lines[0].procedureId;
  }else{
  let procId=rec.procedureId||patient.procedureId||'proc-historico-livre';
  if(Array.isArray(state.procedures) && !known(procId)) procId='proc-historico-livre';
  patient.procedureId=procId;
  patient.lines=[{
    procedureId:procId,
    qty:1,
    tooth:rec.tooth||'',
    honorarium:Number(rec.value||0),
    practicedValue:Number(rec.practicedValue||0)
  }];
  }
  patient.date=rec.date||patient.date||todayISO();
  patient.value=Number(rec.value||0);
  patient.received=Number(rec.received||0);
  patient.due=rec.due||rec.date||patient.due||todayISO();
  patient.status=rec.status||'À receber';
  patient.lab=Number(rec.lab||0);
  patient.components=Number(rec.components||0);
  patient.clinical=Number(rec.clinical||0);
  patient.progress=rec.progress||'Em tratamento';
  patient.observation=rec.observation||'';
  patient.notes=rec.notes||rec.observation||'';
  patient.monthRef=rec.monthRef||'';
  patient.labFlag=rec.labFlag||'';
  patient.practicedValue=Number(rec.practicedValue||0);
  patient.billingSnap={practiced:Number(rec.practicedValue||0),netShare:Number(rec.value||0)};
  return patient;
}
function importHistoricoPatients(data, meta){
  if(!data?.records?.length) return 0;
  if(!Array.isArray(state.patients)) state.patients=[];
  if(!Array.isArray(state.people)) state.people=[];
  const byImport=new Map();
  state.patients.forEach((p,i)=>{ if(p.importId) byImport.set(p.importId, i); });
  const clinicId=data.clinicId||meta.clinicId||'particular';
  const origin=data.origin||meta.origin||(clinicId==='particular'?'Particular':'Prestação');
  const sourceTag=meta.sourceTag||'historico-csv';
  // Importação assistida: usa o cadastro que já existe (mesmo nome, mesma clínica, sem ambiguidade)
  // e um cadastro só para as várias linhas do mesmo paciente. Históricos antigos seguem 1 caso = 1 pessoa.
  const linkPeople=!!meta.linkPeople;
  const peopleByKey=new Map();
  if(linkPeople){
    const seen=new Map();
    state.people.filter(pe=>pe.clinicId===clinicId).forEach(pe=>{
      const k=personNameKey(pe.name); if(!k) return;
      seen.set(k,(seen.get(k)||0)+1); peopleByKey.set(k,pe);
    });
    seen.forEach((n,k)=>{ if(n>1) peopleByKey.delete(k); }); // homônimos: não escolhe sozinho
  }
  let touched=0;
  data.records.forEach(rec=>{
    if(!rec?.importId) return;
    if(byImport.has(rec.importId)){
      const patient=state.patients[byImport.get(rec.importId)];
      applyHistoricoPatientFields(patient, rec);
      patient.importSource=sourceTag;
      touched++;
      if(rec.syncFlow || prosthProgressStage(patient.progress)!=null || surgProgressStage(patient.progress)!=null){
        try{ syncProductionFromPatient(patient); }catch(e){ /* ignore */ }
      }
      return;
    }
    let procId=rec.procedureId||'proc-historico-livre';
    if(!state.procedures.some(p=>p.id===procId)) procId='proc-historico-livre';
    const nameKey=linkPeople?personNameKey(rec.name):'';
    let pe=nameKey?peopleByKey.get(nameKey):null;
    if(!pe){
      // 1 pessoa por caso importado — nunca funde por nome (exceto importação assistida, acima)
      pe=emptyPerson({
        name:rec.name,
        clinicId,
        vinculo:personVinculoFromOrigin(origin),
        notes:linkPeople?'':(rec.notes||rec.observation||''),
        createdAt:rec.date||todayISO()
      });
      state.people.push(pe);
      if(nameKey) peopleByKey.set(nameKey,pe);
    }
    const patient=applyHistoricoPatientFields({
      id:uid(),
      personId:pe.id,
      importId:rec.importId,
      importSource:sourceTag,
      name:rec.name,
      origin,
      clinicId,
      cost:0,
      consumedItems:[]
    }, rec);
    state.patients.push(patient);
    byImport.set(rec.importId, state.patients.length-1);
    touched++;
    if(rec.syncFlow || prosthProgressStage(patient.progress)!=null || surgProgressStage(patient.progress)!=null){
      try{ syncProductionFromPatient(patient); }catch(e){ /* ignore */ }
    }
  });
  return touched;
}

function importHistoricoCosts(data, meta){
  if(!data?.records?.length) return 0;
  if(!Array.isArray(state.costs)) state.costs=[];
  const existing=new Set(state.costs.map(c=>c.importId).filter(Boolean));
  let added=0;
  data.records.forEach(rec=>{
    if(!rec?.importId || existing.has(rec.importId)) return;
    state.costs.push({
      id:uid(),
      importId:rec.importId,
      importSource:meta.sourceTag||'custos-csv',
      desc:rec.desc||'Custo',
      type:rec.type||'OUTROS',
      center:rec.center||'Geral',
      date:rec.date||todayISO(),
      due:rec.due||rec.date||todayISO(),
      method:rec.method||'PIX',
      value:Number(rec.value||0),
      status:rec.status||'À PAGAR',
      notes:rec.notes||'',
      monthRef:rec.monthRef||''
    });
    existing.add(rec.importId);
    added++;
  });
  return added;
}

async function importHistoricoSource(src, force=false){
  state.imports=state.imports||{};
  if(!force && state.imports[src.flag]) return {patients:0,costs:0};
  const data=await fetchHistoricoJson(src.file);
  if(!data?.records?.length){
    state.imports[src.flag]={at:todayISO(),added:0,total:0,source:src.file,empty:true};
    return {patients:0,costs:0};
  }
  let patients=0, costs=0;
  if((data.kind||src.kind)==='costs') costs=importHistoricoCosts(data, src);
  else patients=importHistoricoPatients(data, src);
  const prev=state.imports[src.flag]||{};
  state.imports[src.flag]={
    at:todayISO(),
    added:(Number(prev.added)||0)+patients+costs,
    lastBatch:patients+costs,
    total:data.records.length,
    source:data.source||src.file
  };
  return {patients,costs};
}

async function applyBundledHistoricos(force=false){
  let patients=0, costs=0;
  for(const src of HISTORICO_SOURCES){
    const r=await importHistoricoSource(src, force);
    patients+=r.patients; costs+=r.costs;
  }
  if(patients||costs) save();
  return {patients,costs};
}
window.applyBundledHistoricos=applyBundledHistoricos;
window.importAllHistoricos=applyBundledHistoricos;

function openImportSpreadsheetModal(kind){
  if(window.ChevalierImport?.openWizard){
    ChevalierImport.openWizard({kind});
    return;
  }
  // Fallback legado (CSV/HTML) se o wizard não carregou
  const clinics=(state.clinics||[]).map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
  openModal('Importar planilha (CSV / HTML)', `
    <div class="form-grid">
      <div class="field full"><label>Arquivo</label>
        <input id="importFile" type="file" class="input" accept=".csv,.html,.htm,text/csv,text/html">
      </div>
      <div class="field"><label>Tipo</label>
        <select id="importKind" class="input">
          <option value="auto">Detectar automaticamente</option>
          <option value="patients">Honorários / pacientes</option>
          <option value="costs">Custos</option>
        </select>
      </div>
      <div class="field"><label>Clínica (honorários)</label>
        <select id="importClinic" class="input"><option value="">— selecione —</option>${clinics}</select>
      </div>
      <div class="field full"><label>Prévia</label><div id="importPreview" class="cell-sub">Nenhum arquivo ainda.</div></div>
    </div>
  `, ()=>commitImportSpreadsheet());
  const saveBtn=document.getElementById('modalSave');
  if(saveBtn) saveBtn.textContent='Importar';
  document.getElementById('importFile')?.addEventListener('change', async ()=>{
    const f=document.getElementById('importFile')?.files?.[0];
    const box=document.getElementById('importPreview');
    if(!f){ if(box) box.textContent='Nenhum arquivo ainda.'; window.__importParsed=null; return; }
    const text=await f.text();
    const parsed=parseImportFileContent(text, f.name);
    let kind=document.getElementById('importKind').value;
    if(kind==='auto') kind=parsed.kind;
    window.__importParsed={...parsed, kind, filename:f.name, text};
    if(box) box.innerHTML=`<strong>${esc(f.name)}</strong> · ${parsed.rows.length} linha(s) · tipo: <strong>${esc(kind)}</strong>`;
  });
}

async function commitImportSpreadsheet(){
  const parsed=window.__importParsed;
  if(!parsed?.rows?.length){ toast('Selecione um arquivo CSV ou HTML.'); return; }
  let kind=document.getElementById('importKind').value;
  if(kind==='auto') kind=parsed.kind;
  if(kind==='unknown'||!kind){ toast('Não reconheci o formato. Escolha Honorários ou Custos.'); return; }
  let patients=0, costs=0;
  if(kind==='costs'){
    const data=mapCustoRows(parsed.rows,{source:parsed.filename});
    costs=importHistoricoCosts(data,{sourceTag:'csv-upload'});
  }else{
    const clinicId=document.getElementById('importClinic').value;
    if(!clinicId){ toast('Selecione a clínica dos honorários.'); return; }
    const cl=clinic(clinicId);
    const origin=/particular/i.test(cl.name||'')||clinicId==='particular'?'Particular':'Prestação';
    const data=mapHonorarioRows(parsed.rows,{clinicId, origin, prefix:clinicId.slice(0,3), source:parsed.filename});
    patients=importHistoricoPatients(data,{clinicId, origin, sourceTag:'csv-upload:'+clinicId});
  }
  const linked=ensurePeople()||0;
  if(patients||costs||linked) save();
  closeModal();
  renderAll();
  toast(patients||costs?`Importação: +${patients} casos, +${costs} custos.`:'Nada novo (IDs já existiam).');
}
window.openImportSpreadsheetModal=openImportSpreadsheetModal;
window.mapHonorarioRows=mapHonorarioRows;
window.mapCustoRows=mapCustoRows;
window.parseImportFileContent=parseImportFileContent;
window.detectImportKind=detectImportKind;
window.importHistoricoPatients=importHistoricoPatients;
window.importHistoricoCosts=importHistoricoCosts;
window.ensurePeople=ensurePeople;
window.clinic=clinic;
window.save=save;
window.closeModal=closeModal;
window.openModal=openModal;
window.renderAll=renderAll;
window.toast=toast;
