/* Agenda clínica + mensagens de WhatsApp — lógica pura (sem DOM, sem estado global).
 * Layout e regras inspirados na agenda do Protea. Testado em scripts/test-fase11-agenda.mjs.
 * Um registro = um agendamento (state.appointments[]). Excluir = deletedAt (nada é apagado de verdade). */
(function(root){
  'use strict';

  const TYPES={consulta:'Consulta',retorno:'Retorno',prova:'Prova',procedimento:'Procedimento',cirurgia:'Cirurgia',avaliacao:'Avaliação',outro:'Outro'};
  const TYPE_ORDER=['consulta','retorno','prova','procedimento','cirurgia','avaliacao','outro'];
  const STATUSES={scheduled:'Agendado',confirmed:'Confirmado',waiting:'Aguardando',rescheduled:'Remarcado',missed:'Falta',completed:'Concluído',canceled:'Cancelado'};
  const STATUS_ORDER=['scheduled','confirmed','waiting','rescheduled','missed','completed','canceled'];
  const HOURS=Array.from({length:12},(_,i)=>8+i); // 08:00 a 19:00, como no Protea
  const DURATIONS=[15,20,30,40,45,60,90,120,180,240];
  /** Status que ainda pedem confirmação do paciente. */
  const NEEDS_CONFIRM=new Set(['scheduled','rescheduled','waiting']);

  const SIGNATURE='Dr. Gabriel Rosa · CRO-RJ 52957';
  /** Variáveis aceitas nos modelos de mensagem. */
  const VARIABLES={
    primeiro_nome:'Primeiro nome do paciente',nome:'Nome completo',data:'Data (dd/mm)',dia_semana:'Dia da semana',
    quando:'hoje / amanhã / na sexta-feira',hora:'Horário',tipo:'Tipo do atendimento',procedimento:'Procedimento',
    local:'Clínica / local',assinatura:'Assinatura'
  };
  const DEFAULT_TEMPLATES={
    confirmacao:'Olá, {primeiro_nome}! Tudo bem? Aqui é da equipe do Dr. Gabriel Rosa.\n\nPassando para confirmar seu atendimento ({tipo}) {quando}, {data}, às {hora}, em {local}.\n\nPode confirmar respondendo *SIM*? Se precisar remarcar, é só nos avisar por aqui.\n\n{assinatura}',
    posop_d0:'Olá, {primeiro_nome}! Aqui é o Dr. Gabriel Rosa. Como você está após o procedimento de hoje?\n\nCuidados importantes nas primeiras 24 horas:\n• Compressa de gelo no rosto: 20 minutos sim, 20 minutos não\n• Alimentação fria ou gelada e pastosa\n• Não fazer bochechos, não cuspir e não usar canudo\n• Tomar a medicação nos horários prescritos\n• Repouso e cabeceira mais alta para dormir\n\nSangramento que não para, dor forte ou qualquer dúvida: me chame por aqui.\n\n{assinatura}',
    posop_d1:'Bom dia, {primeiro_nome}! Passando para saber como você está hoje, um dia após o procedimento. Tem dor, inchaço ou sangramento?\n\nContinue com a medicação e a alimentação leve. Estou à disposição.\n\n{assinatura}',
    posop_d3:'Olá, {primeiro_nome}! Hoje é o 3º dia após o procedimento: é normal o inchaço chegar ao máximo e começar a diminuir a partir de agora. Como você está se sentindo?\n\n{assinatura}',
    posop_d7:'Olá, {primeiro_nome}! Já faz uma semana do seu procedimento. Como está a recuperação?\n\nVamos marcar a consulta de retorno para avaliação (e remoção dos pontos, se for o caso). Qual o melhor dia e horário para você?\n\n{assinatura}'
  };
  const TEMPLATE_LABELS={confirmacao:'Confirmação de consulta',posop_d0:'Pós-operatório · mesmo dia',posop_d1:'Pós-operatório · 1º dia',posop_d3:'Pós-operatório · 3º dia',posop_d7:'Pós-operatório · 7º dia'};
  const DEFAULT_POSTOP=[
    {id:'d0',offset:0,label:'Mesmo dia — cuidados imediatos',template:'posop_d0'},
    {id:'d1',offset:1,label:'1º dia — como está',template:'posop_d1'},
    {id:'d3',offset:3,label:'3º dia — inchaço',template:'posop_d3'},
    {id:'d7',offset:7,label:'7º dia — retorno',template:'posop_d7'}
  ];

  const clean=v=>String(v??'').replace(/\s+/g,' ').trim();
  const pad=n=>String(n).padStart(2,'0');
  /** Hoje (AAAA-MM-DD) no fuso de São Paulo, independente do fuso do aparelho. */
  function todaySP(now){
    const d=now instanceof Date?now:new Date(now==null?Date.now():now);
    try{ return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(d); }
    catch(_){ return new Date(d.getTime()-3*3600e3).toISOString().slice(0,10); }
  }
  function parseISO(iso){ const p=String(iso||'').slice(0,10).split('-').map(Number); return new Date(Date.UTC(p[0]||1970,(p[1]||1)-1,p[2]||1)); }
  function iso(d){ return `${d.getUTCFullYear()}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())}`; }
  function addDays(isoDate,n){ const d=parseISO(isoDate); d.setUTCDate(d.getUTCDate()+n); return iso(d); }
  function daysBetween(a,b){ return Math.round((parseISO(b)-parseISO(a))/864e5); }
  /** Segunda-feira da semana da data. */
  function weekStart(isoDate){ const d=parseISO(isoDate); const wd=(d.getUTCDay()+6)%7; return addDays(isoDate,-wd); }
  function weekdayName(isoDate){ return ['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'][parseISO(isoDate).getUTCDay()]; }
  function fmtBR(isoDate){ const p=String(isoDate||'').split('-'); return p.length===3?`${p[2]}/${p[1]}`:''; }
  function minutes(time){ const m=String(time||'').match(/^(\d{1,2}):(\d{2})/); return m?Number(m[1])*60+Number(m[2]):null; }
  function endTime(time,duration){ const m=minutes(time); if(m==null) return ''; const e=m+(Number(duration)||30); return `${pad(Math.floor(e/60)%24)}:${pad(e%60)}`; }

  function normalize(a){
    const x=a||{};
    const type=TYPES[x.type]?x.type:'consulta';
    return {
      ...x,
      type,
      status:STATUSES[x.status]?x.status:'scheduled',
      date:String(x.date||'').slice(0,10),
      time:/^\d{1,2}:\d{2}/.test(String(x.time||''))?String(x.time).slice(0,5).padStart(5,'0'):'',
      duration:Number(x.duration)>0?Math.round(Number(x.duration)):30,
      title:clean(x.title),
      procedure:clean(x.procedure),
      note:String(x.note||'').trim(),
      phone:clean(x.phone),
      postOp:x.postOp===undefined?type==='cirurgia':!!x.postOp,
      confirm:x.confirm&&typeof x.confirm==='object'?{...x.confirm}:{},
      followups:x.followups&&typeof x.followups==='object'?{...x.followups}:{}
    };
  }
  const live=a=>a&&!a.deletedAt;

  /** Filtros iguais aos do Protea: tipos, clínicas (no Protea: profissionais) e status — lista vazia = todos. */
  function filterList(list,f){
    const F=f||{};
    const has=(arr,v)=>!Array.isArray(arr)||!arr.length||arr.map(String).includes(String(v??''));
    return (list||[]).filter(a=>live(a)&&has(F.types,a.type)&&has(F.clinics,a.clinicId||'')&&has(F.statuses,a.status));
  }
  function onDate(list,isoDate){
    return (list||[]).filter(a=>live(a)&&a.date===isoDate&&a.status!=='canceled')
      .sort((a,b)=>(minutes(a.time)??9999)-(minutes(b.time)??9999)||String(a.createdAt||'').localeCompare(String(b.createdAt||'')));
  }
  /** Cartões do topo: Hoje · Esta semana · Confirmados · A confirmar. */
  function stats(list,today){
    const T=today||todaySP(), ws=weekStart(T), we=addDays(ws,6);
    const rows=(list||[]).filter(live);
    return {
      today:rows.filter(a=>a.date===T&&!['canceled','completed'].includes(a.status)).length,
      week:rows.filter(a=>a.date>=ws&&a.date<=we&&a.status!=='canceled').length,
      confirmed:rows.filter(a=>a.status==='confirmed'&&a.date>=T).length,
      toConfirm:rows.filter(a=>NEEDS_CONFIRM.has(a.status)&&a.date>=T).length
    };
  }
  /** Distribui os atendimentos do dia nas faixas de hora (08–19); sem horário vai para "Sem horário definido". */
  function byHour(items){
    const out={flex:[]}; HOURS.forEach(h=>{ out[h]=[]; });
    (items||[]).forEach(a=>{ const m=minutes(a.time); if(m==null){ out.flex.push(a); return; } const h=Math.max(HOURS[0],Math.min(HOURS[HOURS.length-1],Math.floor(m/60))); out[h].push(a); });
    return out;
  }
  /** Horários que se sobrepõem na mesma clínica (mesmo dia). */
  function conflicts(items){
    const res=[]; const L=(items||[]).filter(a=>a.time&&a.status!=='canceled');
    for(let i=0;i<L.length;i++) for(let j=i+1;j<L.length;j++){
      const a=L[i], b=L[j]; if(a.date!==b.date||(a.clinicId||'')!==(b.clinicId||'')) continue;
      const a0=minutes(a.time), a1=a0+(a.duration||30), b0=minutes(b.time), b1=b0+(b.duration||30);
      if(a0<b1&&b0<a1) res.push([a.id,b.id]);
    }
    return res;
  }
  function freeHours(items){ const busy=new Set((items||[]).map(a=>minutes(a.time)).filter(m=>m!=null).map(m=>Math.floor(m/60))); return HOURS.filter(h=>!busy.has(h)); }
  /** Células do mês (semana começa na segunda), null = fora do mês. */
  function monthCells(year,month){
    const first=new Date(Date.UTC(year,month,1)), last=new Date(Date.UTC(year,month+1,0));
    const cells=[]; const lead=(first.getUTCDay()+6)%7;
    for(let i=0;i<lead;i++) cells.push(null);
    for(let d=1;d<=last.getUTCDate();d++) cells.push(`${year}-${pad(month+1)}-${pad(d)}`);
    while(cells.length%7) cells.push(null);
    return cells;
  }

  /* ---------- WhatsApp ---------- */
  /** Telefone brasileiro → só dígitos com 55 (wa.me). Vazio se não parecer telefone. */
  function phoneDigits(v){
    let d=String(v||'').replace(/\D/g,'');
    if(!d) return '';
    d=d.replace(/^0+/,'');
    if(d.length===10||d.length===11) d='55'+d;
    if(d.length<12||d.length>13) return '';
    return d;
  }
  function waLink(phone,text){
    const d=phoneDigits(phone);
    return `https://wa.me/${d}${text?`?text=${encodeURIComponent(text)}`:''}`;
  }
  function whatsSettings(s){
    const w=s&&typeof s==='object'?s:{};
    const steps=Array.isArray(w.postOpSteps)&&w.postOpSteps.length?w.postOpSteps.map(x=>({id:clean(x.id)||('s'+x.offset),offset:Math.max(0,Math.round(Number(x.offset)||0)),label:clean(x.label),template:clean(x.template)||'posop_d1',enabled:x.enabled!==false})):DEFAULT_POSTOP.map(x=>({...x,enabled:true}));
    return {
      templates:{...DEFAULT_TEMPLATES,...(w.templates&&typeof w.templates==='object'?w.templates:{})},
      postOpSteps:steps.sort((a,b)=>a.offset-b.offset),
      confirmLeadDays:Number.isFinite(Number(w.confirmLeadDays))?Math.max(0,Math.min(7,Math.round(Number(w.confirmLeadDays)))):1,
      signature:w.signature!=null?String(w.signature):SIGNATURE,
      aiStyle:String(w.aiStyle||''),
      autoSend:false // envio automático ainda não conectado (fase 2)
    };
  }
  function quando(date,today){
    const diff=daysBetween(today,date);
    if(diff===0) return 'hoje'; if(diff===1) return 'amanhã';
    const wd=weekdayName(date); return (wd==='sábado'||wd==='domingo'?'no ':'na ')+wd;
  }
  /** Preenche {variáveis}. Variável desconhecida fica como está (fácil de ver e corrigir). */
  function render(tpl,ctx){
    return String(tpl||'').replace(/\{([a-z_]+)\}/g,(m,k)=>Object.prototype.hasOwnProperty.call(ctx,k)?String(ctx[k]??''):m).replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
  }
  function contextFor(a,info,today,ws){
    const name=clean(info&&info.name)||clean(a.patientName)||'';
    return {
      nome:name,primeiro_nome:name.split(' ')[0]||'',data:fmtBR(a.date),dia_semana:weekdayName(a.date),quando:quando(a.date,today||todaySP()),
      hora:a.time||'(horário a combinar)',tipo:(TYPES[a.type]||'consulta').toLowerCase(),procedimento:a.procedure||a.title||(TYPES[a.type]||'').toLowerCase(),
      local:clean(info&&info.place)||'consultório',assinatura:(ws||whatsSettings()).signature
    };
  }
  function unknownVariables(tpl){ return [...new Set((String(tpl||'').match(/\{([a-z_]+)\}/g)||[]).map(x=>x.slice(1,-1)).filter(k=>!VARIABLES[k]))]; }

  /**
   * Fila de mensagens do dia.
   * - confirmação: atendimentos de hoje até hoje+confirmLeadDays, ainda não confirmados e sem mensagem enviada;
   *   enviados sem resposta ficam em "aguardando resposta".
   * - pós-operatório: agendamentos com postOp, cada etapa no dia (data + offset) até ser enviada ou pulada.
   * @param infoOf(a) → {name, phone, place}
   */
  function messageQueue(list,settings,today,infoOf){
    const T=today||todaySP(), W=whatsSettings(settings), info=infoOf||(()=>({}));
    const due=[], awaiting=[], upcoming=[];
    (list||[]).filter(live).forEach(raw=>{
      const a=normalize(raw); const I=info(a)||{};
      const phone=clean(a.phone)||clean(I.phone);
      const ctx=contextFor(a,I,T,W);
      if(NEEDS_CONFIRM.has(a.status)&&a.date>=T&&a.date<=addDays(T,W.confirmLeadDays)){
        const item={key:`${a.id}|confirm`,kind:'confirm',apptId:a.id,label:TEMPLATE_LABELS.confirmacao,template:'confirmacao',date:a.date,time:a.time,phone,hasPhone:!!phoneDigits(phone),name:ctx.nome,text:render(W.templates.confirmacao,ctx)};
        if(a.confirm.sentAt) awaiting.push({...item,sentAt:a.confirm.sentAt}); else due.push(item);
      }
      if(a.postOp&&a.date&&!['canceled','missed'].includes(a.status)){
        W.postOpSteps.filter(s=>s.enabled!==false).forEach(s=>{
          const when=addDays(a.date,s.offset);
          const st=a.followups[s.id]||{};
          if(st.sentAt||st.skippedAt) return;
          const item={key:`${a.id}|${s.id}`,kind:'postop',step:s.id,apptId:a.id,label:s.label||TEMPLATE_LABELS[s.template]||'Pós-operatório',template:s.template,date:when,surgeryDate:a.date,time:'',phone,hasPhone:!!phoneDigits(phone),name:ctx.nome,overdue:when<T,text:render(W.templates[s.template]||'',ctx)};
          if(when<=T&&a.date<=T) due.push(item); else if(when<=addDays(T,3)) upcoming.push(item);
        });
      }
    });
    const ord=(x,y)=>x.date.localeCompare(y.date)||(minutes(x.time)??9999)-(minutes(y.time)??9999)||x.name.localeCompare(y.name,'pt-BR');
    return {due:due.sort(ord),awaiting:awaiting.sort(ord),upcoming:upcoming.sort(ord)};
  }
  /** Marca a mensagem como enviada (ou pulada). Não altera o original. */
  function markMessage(a,item,how,at){
    const n=normalize(a); const when=at||new Date().toISOString();
    if(item.kind==='confirm'){
      n.confirm={...n.confirm,sentAt:when,via:how||'manual'};
      if(n.status==='scheduled'||n.status==='rescheduled') n.status='waiting';
    }else{
      n.followups={...n.followups,[item.step]:how==='skip'?{skippedAt:when}:{sentAt:when,via:how||'manual'}};
    }
    return n;
  }
  /** Resposta do paciente à confirmação. */
  function answerConfirm(a,answer,at){
    const n=normalize(a); const when=at||new Date().toISOString();
    n.confirm={...n.confirm,answeredAt:when,answer};
    if(answer==='yes') n.status='confirmed';
    else if(answer==='reschedule') n.status='rescheduled';
    else if(answer==='cancel') n.status='canceled';
    return n;
  }

  function mergeSignature(a){
    if(!a) return '';
    return ['ag',a.personId||clean(a.patientName).toLowerCase(),a.date||'',a.time||'',a.type||'',a.clinicId||''].join('|');
  }

  const api={
    TYPES,TYPE_ORDER,STATUSES,STATUS_ORDER,HOURS,DURATIONS,NEEDS_CONFIRM,VARIABLES,DEFAULT_TEMPLATES,TEMPLATE_LABELS,DEFAULT_POSTOP,SIGNATURE,
    todaySP,addDays,daysBetween,weekStart,weekdayName,fmtBR,minutes,endTime,normalize,filterList,onDate,stats,byHour,conflicts,freeHours,monthCells,
    phoneDigits,waLink,whatsSettings,quando,render,contextFor,unknownVariables,messageQueue,markMessage,answerConfirm,mergeSignature
  };
  root.ChevalierAgenda=api;
  if(typeof module!=='undefined'&&module.exports) module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
