/* Controle de componentes de implante — lógica pura (sem DOM, sem estado global).
 * Usado por app.js (tela Componentes) e testado em scripts/test-fase10-componentes.mjs.
 * Um registro = um componente pedido para um paciente (state.componentOrders[]).
 * Nunca apaga: cancelar = status "Cancelado". */
(function(root){
  'use strict';

  const TYPES=[
    'Implante','Parafuso de cobertura','Cicatrizador','Munhão universal (pilar reto)','Pilar angulado',
    'Mini pilar cônico reto','Mini pilar cônico angulado','Ti-Base','Scanbody / Transfer digital',
    'Transfer analógico - moldeira aberta','Transfer analógico - moldeira fechada','Análogo de implante',
    'Análogo de mini pilar','Parafuso protético','Parafuso passante','Cilindro calcinável','Cilindro de titânio',
    'Coping de impressão','Pilar UCLA',"Sistema O'ring / Equator",'Barra de protocolo','Coroa provisória',
    'Cap plástico / provisório','Membrana / Biomaterial','Pino de cicatrização','Kit cirúrgico guiado',
    'Guia cirúrgica','Chave / Instrumental','Outro'
  ];
  const MANUFACTURERS=[
    'Neodent','Straumann','Nobel Biocare','S.I.N. Implant System','Conexão Sistemas de Prótese',
    'Implacil De Bortoli','Singular Implants','Titanium Fix','Emfils','Dentoflex',
    'DSP Biomedical','Tryon','Megagen','Osstem','Zimmer Biomet','Bioconect','Peclab','Outro'
  ];
  const CONNECTIONS=[
    'Cone Morse (CM)','Cone Morse estreito (CM 3.5)','Grand Morse (GM)','Hexágono Externo (HE)',
    'Hexágono Interno (HI)','Torx','NP - Narrow (3.3)','RP - Regular (4.1)','WP - Wide (4.8)','Não se aplica','Outro'
  ];
  /** Versão 1 das listas (antes de seguir a planilha): nomes antigos → atuais. */
  const LEGACY_LIST_NAMES={
    'Transfer analógico – moldeira aberta':'Transfer analógico - moldeira aberta','Transfer analógico – moldeira fechada':'Transfer analógico - moldeira fechada',
    'NP (3.3)':'NP - Narrow (3.3)','RP (4.1)':'RP - Regular (4.1)','WP (4.8)':'WP - Wide (4.8)','Mini pilar 4.8':null,'RP Componentes':null
  };
  const LISTS_VERSION=2;
  /** Etiquetas da 1ª coluna da planilha (sem título): texto + cor do fundo. */
  const TAGS=['LAB','SCAN','REESCAN','RETRAB'];
  const TAG_COLORS={verde:'#00B050',amarelo:'#FFC000',vermelho:'#FF0000',roxo:'#7030A0',azul:'#00B0F0'};
  const TAG_DEFAULT_COLOR={LAB:'verde',SCAN:'verde',REESCAN:'roxo',RETRAB:'azul'};
  const STATUSES=['A solicitar','Solicitado','Em trânsito','Recebido','Instalado','Cancelado'];
  const PRIORITIES=['Normal','Urgente','Programado'];
  const DEADLINES=['Atrasado','No prazo','Entregue','Sem previsão','—'];
  const MULTI_TEETH='Múltiplos / Arcada';
  /** Cores da planilha (formatação condicional): fundo / letra, em negrito. */
  const STATUS_STYLE={
    'A solicitar':{bg:'#FFF1D2',fg:'#8A6A20'},'Solicitado':{bg:'#E2EDF5',fg:'#1C5A7A'},'Em trânsito':{bg:'#EAE4F7',fg:'#4B3B82'},
    'Recebido':{bg:'#E0F0E4',fg:'#1E6B36'},'Instalado':{bg:'#CFE7D6',fg:'#14512A'},'Cancelado':{bg:'#F1E3E3',fg:'#8E3B3B'},
    'Urgente':{bg:'#F8DADA',fg:'#A32020'}
  };
  /** Apelidos comuns → nome canônico (chave já normalizada por normKey). */
  const DEFAULT_ALIASES={
    sin:'S.I.N. Implant System',sinimplant:'S.I.N. Implant System',sinimplantsystem:'S.I.N. Implant System',
    nobel:'Nobel Biocare',conexao:'Conexão Sistemas de Prótese',implacil:'Implacil De Bortoli',
    singular:'Singular Implants',dsp:'DSP Biomedical',
    zimmer:'Zimmer Biomet',biomet:'Zimmer Biomet',titaniumfix:'Titanium Fix',
    cm:'Cone Morse (CM)',conemorse:'Cone Morse (CM)',gm:'Grand Morse (GM)',grandmorse:'Grand Morse (GM)',
    he:'Hexágono Externo (HE)',hexagonoexterno:'Hexágono Externo (HE)',hi:'Hexágono Interno (HI)',hexagonointerno:'Hexágono Interno (HI)',
    cm35:'Cone Morse estreito (CM 3.5)',np:'NP - Narrow (3.3)',np33:'NP - Narrow (3.3)',rp41:'RP - Regular (4.1)',wp:'WP - Wide (4.8)',wp48:'WP - Wide (4.8)',na:'Não se aplica',
    analogodeimplante:'Análogo de implante',cremer:'Dental Cremer',
    scanbody:'Scanbody / Transfer digital',transferdigital:'Scanbody / Transfer digital',tibase:'Ti-Base',
    ucla:'Pilar UCLA',analogo:'Análogo de implante',minipilar:'Mini pilar cônico reto'
  };
  /** Tipos que não dependem da marca do implante (não pedem confirmação de compatível). */
  const BRAND_NEUTRAL=new Set(['Implante','Membrana / Biomaterial','Kit cirúrgico guiado','Guia cirúrgica','Chave / Instrumental','Coroa provisória','Outro']);
  const COST_STATUSES=new Set(['Recebido','Instalado']);
  const CLOSED_STATUSES=new Set(['Recebido','Instalado','Cancelado']);

  const round2=n=>Math.round((Number(n)||0)*100)/100;
  function cleanText(v){ return String(v??'').replace(/\s+/g,' ').trim(); }
  /** Chave de comparação: sem acento, minúscula, só letras e números ("S.I.N. " → "sin"). */
  function normKey(v){ return String(v??'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]/g,''); }

  /** Data de hoje (AAAA-MM-DD) no fuso de São Paulo, independente do fuso do aparelho. */
  function todaySP(now){
    const d=now instanceof Date?now:new Date(now==null?Date.now():now);
    try{ return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(d); }
    catch(_){ return new Date(d.getTime()-3*3600e3).toISOString().slice(0,10); }
  }

  function defaultLists(){
    return {v:LISTS_VERSION,types:TYPES.slice(),manufacturers:MANUFACTURERS.slice(),connections:CONNECTIONS.slice(),suppliers:[],tags:TAGS.slice(),aliases:{}};
  }
  /** Garante listas completas sem perder o que o usuário acrescentou. */
  function ensureLists(lists){
    const base=defaultLists();
    const src=lists&&typeof lists==='object'?lists:{};
    const merge=(a,b)=>{ const out=[]; const seen=new Set(); [...(a||[]),...(b||[])].forEach(x=>{ const t=cleanText(x); const k=normKey(t); if(t&&!seen.has(k)){ seen.add(k); out.push(t); } }); return out; };
    // listas gravadas na versão 1: troca os nomes antigos pelos da planilha (o padrão vem primeiro, na ordem da planilha)
    const up=arr=>(arr||[]).map(x=>Object.prototype.hasOwnProperty.call(LEGACY_LIST_NAMES,cleanText(x))?LEGACY_LIST_NAMES[cleanText(x)]:x).filter(Boolean);
    const old=(src.v||1)<LISTS_VERSION;
    const pick=(key)=>old?merge(base[key],up(src[key])):merge(src[key],base[key]);
    return {
      v:LISTS_VERSION,
      types:pick('types'),
      manufacturers:pick('manufacturers'),
      connections:pick('connections'),
      suppliers:merge(src.suppliers,[]),
      tags:merge(src.tags,base.tags),
      aliases:src.aliases&&typeof src.aliases==='object'?{...src.aliases}:{},
      ...(src.customized?{customized:true}:{})
    };
  }

  function levenshtein(a,b){
    if(a===b) return 0; if(!a.length) return b.length; if(!b.length) return a.length;
    let prev=Array.from({length:b.length+1},(_,i)=>i);
    for(let i=1;i<=a.length;i++){
      const cur=[i];
      for(let j=1;j<=b.length;j++) cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
      prev=cur;
    }
    return prev[b.length];
  }

  /**
   * Casa um texto livre com um item da lista.
   * Ordem: igual (ignorando acento/pontuação) → apelido → único item que começa igual → parecido (até 2 letras).
   * @returns {{value:string, match:'exact'|'alias'|'prefix'|'similar'|'none', input:string}}
   */
  function canonical(value,list,aliases){
    const input=cleanText(value);
    const k=normKey(input);
    if(!k) return {value:'',match:'none',input};
    const items=(list||[]).map(x=>({x,k:normKey(x)}));
    const ex=items.find(i=>i.k===k); if(ex) return {value:ex.x,match:'exact',input};
    const al={...DEFAULT_ALIASES,...(aliases||{})};
    if(al[k]){ const target=items.find(i=>i.k===normKey(al[k])); if(target) return {value:target.x,match:'alias',input}; }
    if(k.length>=3){
      const pre=items.filter(i=>i.k.startsWith(k)||(i.k.length>=3&&k.startsWith(i.k)));
      if(pre.length===1) return {value:pre[0].x,match:'prefix',input};
    }
    if(k.length>=5){
      const inc=items.filter(i=>i.k.length>=5&&(i.k.includes(k)||k.includes(i.k)));
      if(inc.length===1) return {value:inc[0].x,match:'prefix',input};
    }
    if(k.length>=4){
      const near=items.map(i=>({...i,d:levenshtein(i.k,k)})).filter(i=>i.d<=2).sort((a,b)=>a.d-b.d);
      if(near.length&&(near.length===1||near[0].d<near[1].d)) return {value:near[0].x,match:'similar',input};
    }
    return {value:input,match:'none',input};
  }
  /** Itens da lista parecidos com um valor novo (para avisar antes de criar duplicado). */
  function similarIn(value,list){
    const k=normKey(value); if(!k) return [];
    return (list||[]).filter(x=>{ const xk=normKey(x); return xk===k||(k.length>=3&&(xk.startsWith(k)||k.startsWith(xk)))||(k.length>=4&&levenshtein(xk,k)<=2); });
  }

  /** "11, 21 e 22" → ['11','21','22']; "arcada" / "múltiplos" → ['Múltiplos / Arcada']. Ignora o que não é FDI. */
  function parseTeeth(v){
    if(Array.isArray(v)) return v.map(cleanText).filter(Boolean);
    const s=String(v??'');
    if(/arcada|m[uú]ltiplo|protocolo|total/i.test(s)) return [MULTI_TEETH];
    const out=[];
    const okT=t=>{ const q=Number(t[0]), d=Number(t[1]); return ((q>=1&&q<=4)&&d>=1&&d<=8)||((q>=5&&q<=8)&&d>=1&&d<=5); };
    // faixa no mesmo quadrante: "35 a 37", "35-37", "35 até 37"
    const ranged=s.replace(/(\d{2})\s*(?:a|à|-|–|até|ate)\s*(\d{2})/gi,(m,a,b)=>{
      if(a[0]!==b[0]||Number(b)<=Number(a)) return m;
      const r=[]; for(let n=Number(a);n<=Number(b);n++) if(okT(String(n))) r.push(String(n));
      return r.join(',');
    });
    (ranged.match(/\d{2}/g)||[]).forEach(t=>{ const q=Number(t[0]), d=Number(t[1]); const ok=((q>=1&&q<=4)&&d>=1&&d<=8)||((q>=5&&q<=8)&&d>=1&&d<=5); if(ok&&!out.includes(t)) out.push(t); });
    return out;
  }
  function teethLabel(teeth,text){ return cleanText(text)||(teeth||[]).join(', ')||'—'; }
  /** Referência numérica do fabricante: 126143 → "126.143" (como o Excel mostra em português). */
  function formatRef(v){
    if(typeof v==='number'&&Number.isFinite(v)) return Number.isInteger(v)&&Math.abs(v)>=1000?v.toLocaleString('pt-BR'):String(v);
    const t=cleanText(v);
    if(/^\d{1,3}(,\d{3})+$/.test(t)) return t.replace(/,/g,'.');
    return t;
  }
  /** Cor da etiqueta a partir do RGB do Excel ("FFC000", "FF7030A0"). */
  function tagColorFromRgb(rgb){
    const h=String(rgb||'').replace(/^#/,'').slice(-6).toUpperCase();
    if(!/^[0-9A-F]{6}$/.test(h)) return '';
    const n=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));
    let best='', bd=1e9;
    Object.entries(TAG_COLORS).forEach(([name,hex])=>{ const m=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)); const d=m.reduce((t,x,i)=>t+(x-n[i])**2,0); if(d<bd){ bd=d; best=name; } });
    return bd<=60*60*3?best:'';
  }

  function parseMoney(v){
    if(typeof v==='number') return Number.isFinite(v)?v:0;
    let s=String(v??'').replace(/[R$\s]/g,'');
    if(!s||/#|ref|n\/a/i.test(s)) return 0;
    const lc=s.lastIndexOf(','), ld=s.lastIndexOf('.');
    if(lc>=0&&ld>=0) s=lc>ld?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,''); // o último separador é o decimal
    else if(lc>=0) s=s.replace(/,/g,'.');
    else if(/^-?\d{1,3}(\.\d{3})+$/.test(s)) s=s.replace(/\./g,''); // 1.500 = mil e quinhentos
    const n=Number(s); return Number.isFinite(n)?n:0;
  }
  /** dd/mm/aaaa, aaaa-mm-dd, número de série do Excel; "#REF!" e vazio → ''. */
  function parseDate(v){
    if(v==null||v==='') return '';
    if(v instanceof Date&&!isNaN(v)) return v.toISOString().slice(0,10);
    if(typeof v==='number'&&v>20000&&v<80000){ return new Date(Date.UTC(1899,11,30)+v*864e5).toISOString().slice(0,10); }
    const s=String(v).trim();
    let m=s.match(/^(\d{4})-(\d{2})-(\d{2})/); if(m) return `${m[1]}-${m[2]}-${m[3]}`;
    m=s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/);
    if(m){ const y=m[3].length===2?'20'+m[3]:m[3]; return `${y}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`; }
    if(/^\d{5}$/.test(s)) return parseDate(Number(s));
    return '';
  }

  /** Total da linha: Qtd × Valor unit., ou o total digitado à mão (como na planilha, quando a fórmula foi substituída). */
  function hasTotalOverride(o){ return o!=null&&o.totalOverride!=null&&o.totalOverride!==''&&Number.isFinite(Number(o.totalOverride)); }
  function total(o){ return hasTotalOverride(o)?round2(o.totalOverride):round2((Number(o?.qty)||0)*(Number(o?.unitPrice)||0)); }
  function isOpen(o){ return !CLOSED_STATUSES.has(o?.status); }
  function countsAsCost(o){ return COST_STATUSES.has(o?.status); }
  /** Transfer Digital Singular: uso único (proibido reprocessar). */
  function isSingleUse(o){ return /scan ?body|transfer digital/i.test(String(o?.type||'')) && normKey(o?.manufacturer).startsWith('singular'); }

  /** Situação do prazo: Atrasado · No prazo · Entregue · Sem previsão · — (cancelado). */
  function deadlineStatus(o,today){
    if(!o) return '—';
    if(o.status==='Cancelado') return '—';
    if(o.receivedAt||COST_STATUSES.has(o.status)) return 'Entregue';
    if(!o.expectedAt) return 'Sem previsão';
    return String(o.expectedAt)<String(today||todaySP())?'Atrasado':'No prazo';
  }
  function daysLate(o,today){
    if(deadlineStatus(o,today)!=='Atrasado') return 0;
    return Math.round((Date.parse(today+'T12:00:00Z')-Date.parse(o.expectedAt+'T12:00:00Z'))/864e5);
  }

  /** Normaliza um registro (campos faltando, números, textos) sem perder campos desconhecidos. */
  function normalizeOrder(o,lists){
    const L=lists||defaultLists();
    const pick=(v,list)=>{ const c=canonical(v,list,L.aliases); return c.match==='none'?cleanText(v):c.value; };
    const status=STATUSES.includes(o?.status)?o.status:(canonical(o?.status,STATUSES).match!=='none'?canonical(o?.status,STATUSES).value:'A solicitar');
    const priority=PRIORITIES.includes(o?.priority)?o.priority:(canonical(o?.priority,PRIORITIES).match!=='none'?canonical(o?.priority,PRIORITIES).value:'Normal');
    return {
      ...o,
      teeth:parseTeeth(o?.teeth),
      type:pick(o?.type,L.types),
      manufacturer:pick(o?.manufacturer,L.manufacturers),
      connection:pick(o?.connection,L.connections),
      supplier:pick(o?.supplier,L.suppliers),
      antiRotational:o?.antiRotational===true||o?.antiRotational==='AR'?true:o?.antiRotational===false?false:null,
      ref:cleanText(o?.ref),
      description:cleanText(o?.description),
      diameter:o?.diameter===''||o?.diameter==null?'':Number(String(o.diameter).replace(',','.'))||'',
      transmucosal:o?.transmucosal===''||o?.transmucosal==null?'':Number(String(o.transmucosal).replace(',','.'))||'',
      qty:Math.max(1,Math.round(Number(o?.qty)||1)),
      unitPrice:round2(parseMoney(o?.unitPrice)),
      ...(hasTotalOverride(o)?{totalOverride:round2(o.totalOverride)}:{totalOverride:undefined}),
      status,priority,
      notes:cleanText(o?.notes),
      tag:cleanText(o?.tag).toUpperCase(),
      tagColor:TAG_COLORS[o?.tagColor]?o.tagColor:'',
      notesHighlight:!!o?.notesHighlight,
      teethText:cleanText(o?.teethText),
      statusHistory:Array.isArray(o?.statusHistory)?o.statusHistory:[]
    };
  }

  /** Muda o status gravando histórico e as datas do fluxo. Não altera o objeto original. */
  function transition(o,to,opts){
    if(!STATUSES.includes(to)) throw new Error('Status inválido: '+to);
    const at=(opts&&opts.date)||todaySP();
    const n={...o,statusHistory:[...(o.statusHistory||[])]};
    if(o.status===to) return n;
    n.statusHistory.push({from:o.status||'',to,at,by:(opts&&opts.by)||''});
    n.status=to;
    if(to==='Solicitado'&&!n.requestedAt) n.requestedAt=at;
    if(opts&&opts.expectedAt!==undefined) n.expectedAt=opts.expectedAt||'';
    if(to==='Recebido'||to==='Instalado'){ if(!n.receivedAt) n.receivedAt=at; }
    if(to==='Instalado'&&!n.installedAt) n.installedAt=at;
    if(to==='A solicitar'||to==='Solicitado'||to==='Em trânsito'){ n.receivedAt=''; n.installedAt=''; }
    if(to==='Recebido') n.installedAt='';
    return n;
  }

  /** Itens do mesmo caso: mesmo caseId; sem caseId, mesmo tratamento; senão mesmo paciente. */
  function sameCase(a,b){
    if(a.caseId||b.caseId) return !!a.caseId&&a.caseId===b.caseId;
    if(a.patientId||b.patientId) return !!a.patientId&&a.patientId===b.patientId;
    return !!a.personId&&a.personId===b.personId;
  }
  function implantBrandOf(items){
    const live=(items||[]).filter(o=>o.status!=='Cancelado');
    const explicit=live.find(o=>cleanText(o.implantBrand));
    if(explicit) return cleanText(explicit.implantBrand);
    const imp=live.find(o=>o.type==='Implante'&&cleanText(o.manufacturer)&&o.manufacturer!=='Outro');
    return imp?imp.manufacturer:'';
  }

  /**
   * Regras do fluxo digital para um caso (lista de itens do mesmo caso).
   * @returns {Array<{code:string, level:'warn'|'confirm'|'info', msg:string, ids:string[]}>}
   */
  function validateCase(items){
    const live=(items||[]).filter(o=>o&&o.status!=='Cancelado');
    const out=[];
    const brandsOf=re=>{ const m=new Map(); live.filter(o=>re.test(String(o.type||''))&&cleanText(o.manufacturer)).forEach(o=>{ const k=normKey(o.manufacturer); if(!m.has(k)) m.set(k,{name:o.manufacturer,ids:[]}); m.get(k).ids.push(o.id); }); return m; };
    const scan=brandsOf(/scan ?body|transfer digital/i), tib=brandsOf(/ti-?base/i);
    if(scan.size&&tib.size){
      const all=new Set([...scan.keys(),...tib.keys()]);
      if(all.size>1){
        const ids=[...scan.values(),...tib.values()].flatMap(x=>x.ids);
        out.push({code:'scan-tibase',level:'warn',ids,msg:`Scan body e Ti-Base devem ser da mesma marca (mesma biblioteca do laboratório). Neste caso: scan body ${[...scan.values()].map(x=>x.name).join(', ')} · Ti-Base ${[...tib.values()].map(x=>x.name).join(', ')}.`});
      }
    }
    const brand=implantBrandOf(live);
    if(brand){
      const bk=normKey(brand);
      const off=live.filter(o=>!BRAND_NEUTRAL.has(o.type)&&cleanText(o.manufacturer)&&o.manufacturer!=='Outro'&&normKey(o.manufacturer)!==bk);
      const pending=off.filter(o=>!o.compatConfirmed);
      if(pending.length) out.push({code:'compat-confirm',level:'confirm',ids:pending.map(o=>o.id),msg:`Componente compatível sobre implante ${brand}: ${[...new Set(pending.map(o=>o.manufacturer))].join(', ')}. Confirme que dentista e laboratório concordam (pode afetar a garantia do implante).`});
    }
    const single=live.filter(isSingleUse);
    if(single.length) out.push({code:'single-use',level:'info',ids:single.map(o=>o.id),msg:'Transfer Digital Singular é de uso único (proibido reprocessar): cada unidade lançada é consumo do caso.'});
    return out;
  }
  /** Avisos de todos os casos, indexados por id do item. */
  function warningsById(orders){
    const groups=[];
    (orders||[]).forEach(o=>{ const g=groups.find(gr=>sameCase(gr[0],o)); if(g) g.push(o); else groups.push([o]); });
    const map={};
    groups.forEach(g=>validateCase(g).forEach(w=>w.ids.forEach(id=>{ (map[id]=map[id]||[]).push(w); })));
    return map;
  }

  /** Custo de componentes por tratamento (só Recebido/Instalado). */
  function costByPatient(orders){
    const m={};
    (orders||[]).forEach(o=>{ if(o&&o.patientId&&countsAsCost(o)) m[o.patientId]=round2((m[o.patientId]||0)+total(o)); });
    return m;
  }

  /**
   * Filtra a lista. f: {clinicId, personId, patientId, status, priority, manufacturer, type, from, to, lateOnly, openOnly, q}
   * opts.nameOf(o) → nome do paciente (para a busca).
   */
  function filterOrders(orders,f,today,opts){
    const F=f||{}, T=today||todaySP(), nameOf=(opts&&opts.nameOf)||(()=>'');
    const q=normKey(F.q);
    return (orders||[]).filter(o=>{
      if(F.clinicId&&o.clinicId!==F.clinicId) return false;
      if(F.personId&&o.personId!==F.personId) return false;
      if(F.patientId&&o.patientId!==F.patientId) return false;
      if(F.status&&o.status!==F.status) return false;
      if(F.priority&&o.priority!==F.priority) return false;
      if(F.manufacturer&&o.manufacturer!==F.manufacturer) return false;
      if(F.type&&o.type!==F.type) return false;
      const d=o.requestedAt||o.createdAt||'';
      if(F.from&&d&&d<F.from) return false;
      if(F.to&&d&&d>F.to) return false;
      if(F.lateOnly&&deadlineStatus(o,T)!=='Atrasado') return false;
      if(F.openOnly&&!isOpen(o)) return false;
      if(q){ const hay=normKey([nameOf(o),o.ref,o.description,o.type,o.manufacturer,o.supplier,o.connection,teethLabel(o.teeth),o.notes].join(' ')); if(!hay.includes(q)) return false; }
      return true;
    });
  }
  /** Ordena por prazo: atrasados primeiro, depois a previsão mais próxima; entregues e cancelados no fim. */
  function sortByDeadline(orders,today){
    const T=today||todaySP();
    const rank={Atrasado:0,'No prazo':1,'Sem previsão':2,Entregue:3,'—':4};
    return (orders||[]).slice().sort((a,b)=>{
      const ra=rank[deadlineStatus(a,T)], rb=rank[deadlineStatus(b,T)];
      if(ra!==rb) return ra-rb;
      const ea=a.expectedAt||'9999', eb=b.expectedAt||'9999';
      if(ea!==eb) return ea<eb?-1:1;
      return String(b.requestedAt||b.createdAt||'').localeCompare(String(a.requestedAt||a.createdAt||''));
    });
  }

  /**
   * Números da aba "Painel" — mesmas regras da planilha, sempre a partir dos registros:
   * itens, peças, pacientes e valor contam todas as linhas (inclusive Cancelado), como o CONT.VALORES da planilha;
   * pendentes / urgentes em aberto excluem Recebido, Instalado e Cancelado; valor já recebido = Recebido + Instalado.
   * As quebras trazem todas as categorias da lista (mesmo zeradas), na ordem da aba Listas, e a linha TOTAL.
   * @param lists listas (tipos/fabricantes) para a ordem e as linhas zeradas; opcional.
   */
  function summary(orders,today,lists){
    const T=today||todaySP();
    const L=lists||defaultLists();
    const all=(orders||[]).filter(Boolean);
    const sum=arr=>({items:arr.length,pieces:arr.reduce((s,o)=>s+(Number(o.qty)||0),0),value:round2(arr.reduce((s,o)=>s+total(o),0))});
    const by=(key,order)=>{
      const m={}; all.forEach(o=>{ const k=cleanText(o[key])||'—'; (m[k]=m[k]||[]).push(o); });
      const extra=Object.keys(m).filter(k=>!order.includes(k)).sort((a,b)=>a.localeCompare(b,'pt-BR'));
      const rows=[...order,...extra].map(k=>({key:k,...sum(m[k]||[])}));
      return {rows,total:sum(all)};
    };
    const patients=new Set(all.map(o=>o.personId||('nome:'+normKey(o.patientName))).filter(k=>k&&k!=='nome:'));
    const pending=all.filter(isOpen);
    const late=all.filter(o=>deadlineStatus(o,T)==='Atrasado');
    const urgentOpen=pending.filter(o=>o.priority==='Urgente');
    const received=all.filter(countsAsCost);
    return {
      today:T,
      ...sum(all),
      patients:patients.size,
      pending:sum(pending),
      late:sum(late),
      urgentOpen:sum(urgentOpen),
      received:sum(received),
      byStatus:by('status',STATUSES),
      byPriority:by('priority',PRIORITIES),
      byType:by('type',L.types||TYPES),
      byManufacturer:by('manufacturer',L.manufacturers||MANUFACTURERS),
      byDeadline:(()=>{ const m={}; all.forEach(o=>{ const k=deadlineStatus(o,T); (m[k]=m[k]||[]).push(o); }); return {rows:DEADLINES.map(k=>({key:k,...sum(m[k]||[])})),total:sum(all)}; })()
    };
  }

  /** Assinatura para "Juntar ao banco" (evita duplicar o mesmo item gravado em dois aparelhos). */
  function mergeSignature(o){
    if(!o) return '';
    return ['cp',o.personId||normKey(o.patientName),normKey(o.type),normKey(o.ref),o.requestedAt||o.createdAt||'',Number(o.qty)||0,Number(o.unitPrice||0).toFixed(2)].join('|');
  }

  /**
   * Agrupa grafias do mesmo nome ("Cremer" e "Dental Cremer"; "SIN" e "SIN "): um texto contido no outro
   * (palavra inteira, 4+ letras) ou até 1 letra de diferença. Devolve {texto: nome escolhido (o mais longo)}.
   */
  function clusterNames(values){
    const uniq=[...new Set((values||[]).map(cleanText).filter(Boolean))];
    const words=t=>t.split(/[^\p{L}\p{N}]+/u).map(normKey).filter(Boolean);
    const parent={}; uniq.forEach(u=>parent[u]=u);
    const find=u=>parent[u]===u?u:(parent[u]=find(parent[u]));
    for(let i=0;i<uniq.length;i++) for(let j=i+1;j<uniq.length;j++){
      const a=uniq[i], b=uniq[j], ka=normKey(a), kb=normKey(b);
      const wa=words(a), wb=words(b);
      const contained=(x,y)=>x.length>=1&&x.every(w=>y.includes(w))&&x.join('').length>=4;
      if(ka===kb||contained(wa,wb)||contained(wb,wa)||(Math.min(ka.length,kb.length)>=5&&levenshtein(ka,kb)<=1)) parent[find(a)]=find(b);
    }
    const groups={}; uniq.forEach(u=>{ (groups[find(u)]=groups[find(u)]||[]).push(u); });
    const out={};
    Object.values(groups).forEach(g=>{ const best=g.slice().sort((x,y)=>y.length-x.length||x.localeCompare(y))[0]; g.forEach(u=>{ out[u]=best; }); });
    return out;
  }

  /* ---------- Importação da planilha ---------- */
  /** Campos do registro × possíveis títulos de coluna da planilha. */
  const IMPORT_FIELDS=[
    ['seq',['nº','no','n','numero','#','item']],
    ['requestedAt',['data solic','data solicitacao','data da solicitacao','data','solicitado em']],
    ['patientName',['paciente','nome','nome do paciente']],
    ['teeth',['dente','dentes','elemento','elementos','regiao']],
    ['type',['tipo de componente','tipo','componente']],
    ['manufacturer',['fabricante','marca']],
    ['connection',['conexao / plataforma','conexao','plataforma','conexao/plataforma']],
    ['ref',['referencia (cod.)','referencia','ref','codigo','cod','cod fabricante']],
    ['description',['descricao','descrição','produto']],
    ['diameter',['o (mm)','ø (mm)','diametro','ø','o mm','diametro (mm)']],
    ['transmucosal',['transmuc. (mm)','transmuc','transmucoso (mm)','transmucoso','altura transmucosa','cinta']],
    ['qty',['qtd','quantidade','qtde','qt']],
    ['unitPrice',['valor unit.','valor unitario','valor unit','preco unitario','valor','preco']],
    ['total',['total','valor total']],
    ['supplier',['fornecedor','distribuidor','loja']],
    ['expectedAt',['prev. entrega','prev entrega','previsao de entrega','previsao','prazo']],
    ['receivedAt',['recebido em','data recebimento','recebimento','entregue em']],
    ['deadline',['situacao do prazo','situacao','prazo situacao']],
    ['status',['status']],
    ['priority',['prioridade']],
    ['clinic',['clinica','clínica','consultorio']],
    ['notes',['obs','obs.','observacao','observacoes','notas']],
    ['tag',['etiqueta','etapa','marcador','sinal']]
  ];
  /** Sugere o mapeamento coluna → campo pelos títulos (cabeçalho). Devolve {campo: índice}. */
  function guessMapping(headers){
    const H=(headers||[]).map(h=>normKey(h));
    const map={}; const used=new Set();
    IMPORT_FIELDS.forEach(([field,names])=>{
      const keys=names.map(normKey);
      let idx=H.findIndex((h,i)=>!used.has(i)&&h&&keys.includes(h));
      if(idx<0) idx=H.findIndex((h,i)=>!used.has(i)&&h&&keys.some(k=>k.length>=4&&h.startsWith(k)));
      if(idx>=0){ map[field]=idx; used.add(idx); }
    });
    // 1ª coluna sem título, logo antes da Data solic.: etiquetas coloridas (LAB, SCAN, REESCAN, RETRAB)
    if(map.tag==null&&map.requestedAt>0&&!H[map.requestedAt-1]&&!used.has(map.requestedAt-1)) map.tag=map.requestedAt-1;
    return map;
  }
  /** Linha da planilha → rascunho de registro + problemas encontrados (não descarta a linha). */
  /**
   * @param fillsRow cores de fundo da linha (RGB do Excel, mesma ordem das colunas) — etiqueta da 1ª coluna e OBS destacada.
   */
  function draftFromRow(row,map,lists,fillsRow){
    const L=ensureLists(lists);
    const get=f=>map[f]==null?'':row[map[f]];
    const fillOf=f=>map[f]==null||!fillsRow?'':(fillsRow[map[f]]||'');
    const issues=[];
    const fix=(field,v,list,label)=>{
      const raw=cleanText(v); if(!raw) return {value:'',changed:false};
      const c=canonical(raw,list,L.aliases);
      if(c.match==='none'){ issues.push({field,level:'new',msg:`${label} "${raw}" não está na lista`}); return {value:raw,changed:false}; }
      if(c.value!==raw) issues.push({field,level:'unify',msg:`${label}: "${raw}" → "${c.value}"`});
      return {value:c.value,changed:c.value!==raw};
    };
    const conn=cleanText(get('connection'));
    const ar=/\bAR\b|anti-?rrota|antirrota/i.test(conn)?true:/\brotacional\b/i.test(conn)&&!/anti/i.test(conn)?false:null;
    const connClean=conn.replace(/[-–(]*\s*\b(AR|anti-?rrotacional|antirrotacional|rotacional)\b\s*\)?/ig,'').replace(/\s+/g,' ').trim();
    let qty=Math.round(parseMoney(get('qty')))||0;
    let unit=parseMoney(get('unitPrice'));
    const tot=parseMoney(get('total'));
    if(!qty) qty=1;
    if(!unit&&tot) unit=round2(tot/qty);
    const st=cleanText(get('status'));
    const stC=st?canonical(st,STATUSES):{value:'',match:'none'};
    let status=stC.match==='none'?'':stC.value;
    if(st&&!status) issues.push({field:'status',level:'new',msg:`Status "${st}" não reconhecido → A solicitar`});
    const receivedAt=parseDate(get('receivedAt'));
    if(!status) status=receivedAt?'Recebido':'A solicitar';
    const pr=cleanText(get('priority'));
    const prC=pr?canonical(pr,PRIORITIES):{value:'Normal',match:'exact'};
    const expRaw=get('expectedAt');
    if(/#ref/i.test(String(expRaw))) issues.push({field:'expectedAt',level:'unify',msg:'Prev. entrega com #REF! → sem previsão'});
    const d={
      seq:cleanText(get('seq')),
      requestedAt:parseDate(get('requestedAt')),
      patientName:cleanText(get('patientName')),
      teeth:parseTeeth(get('teeth')),
      teethText:cleanText(get('teeth')),
      type:fix('type',get('type'),L.types,'Tipo').value,
      manufacturer:fix('manufacturer',get('manufacturer'),L.manufacturers,'Fabricante').value,
      connection:fix('connection',connClean,L.connections,'Conexão').value,
      antiRotational:ar,
      ref:formatRef(get('ref')),
      description:cleanText(get('description')),
      diameter:get('diameter')===''?'':(Number(String(get('diameter')).replace(',','.'))||''),
      transmucosal:get('transmucosal')===''?'':(Number(String(get('transmucosal')).replace(',','.'))||''),
      qty,unitPrice:round2(unit),
      supplier:fix('supplier',get('supplier'),L.suppliers,'Fornecedor').value,
      expectedAt:parseDate(expRaw),
      receivedAt,
      status,
      priority:prC.match==='none'?'Normal':prC.value,
      clinicText:cleanText(get('clinic')),
      notes:cleanText(get('notes')),
      notesHighlight:!!cleanText(get('notes'))&&!!tagColorFromRgb(fillOf('notes')),
      tag:cleanText(get('tag')).toUpperCase(),
      tagColor:tagColorFromRgb(fillOf('tag'))
    };
    if(d.tag&&!d.tagColor&&TAG_DEFAULT_COLOR[d.tag]) d.tagColor=TAG_DEFAULT_COLOR[d.tag];
    if(!d.patientName) issues.push({field:'patientName',level:'error',msg:'Linha sem paciente'});
    if(!d.type&&!d.description&&!d.ref) issues.push({field:'type',level:'error',msg:'Linha sem componente (tipo, descrição ou referência)'});
    if(tot&&Math.abs(round2(qty*d.unitPrice)-round2(tot))>0.02){
      d.totalOverride=round2(tot);
      issues.push({field:'total',level:'unify',msg:`Total digitado na planilha ${tot.toFixed(2).replace('.',',')} (Qtd × Valor = ${round2(qty*d.unitPrice).toFixed(2).replace('.',',')}): mantido como na planilha`});
    }
    return {draft:d,issues};
  }
  /** Linha totalmente vazia (ou só com o Nº automático / fórmulas sem dado)? */
  function isBlankRow(row,map){
    const keys=['patientName','type','ref','description','manufacturer'];
    return keys.every(k=>map[k]==null||!cleanText(row[map[k]]));
  }

  const api={
    TYPES,MANUFACTURERS,CONNECTIONS,STATUSES,PRIORITIES,DEADLINES,MULTI_TEETH,DEFAULT_ALIASES,IMPORT_FIELDS,
    TAGS,TAG_COLORS,TAG_DEFAULT_COLOR,LISTS_VERSION,STATUS_STYLE,formatRef,tagColorFromRgb,clusterNames,
    cleanText,normKey,todaySP,defaultLists,ensureLists,canonical,similarIn,parseTeeth,teethLabel,parseMoney,parseDate,
    total,hasTotalOverride,isOpen,countsAsCost,isSingleUse,deadlineStatus,daysLate,normalizeOrder,transition,sameCase,implantBrandOf,
    validateCase,warningsById,costByPatient,filterOrders,sortByDeadline,summary,mergeSignature,
    guessMapping,draftFromRow,isBlankRow
  };
  root.ChevalierComponents=api;
  if(typeof module!=='undefined'&&module.exports) module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
