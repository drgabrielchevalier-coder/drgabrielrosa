/* Agenda clínica (layout do Protea) + mensagens de WhatsApp + caixinha da IA.
 * Lógica pura em agenda-core.js (ChevalierAgenda). Usa os helpers globais de app.js
 * (state, save, openModal, closeModal, toast, esc, clinic, personById, emptyPerson, uid, go, ensureSettings…).
 * Excluir = deletedAt (o agendamento some da agenda, mas fica no histórico). */
(function(){
  'use strict';
  const A=()=>window.ChevalierAgenda;
  const UI_KEY='chevalier_agenda_ui_v1';

  function ensureAppts(){ if(!Array.isArray(state.appointments)) state.appointments=[]; return state.appointments; }
  function waRaw(){ ensureSettings(); if(!state.settings.whatsapp||typeof state.settings.whatsapp!=='object') state.settings.whatsapp={}; return state.settings.whatsapp; }
  function W(){ return A().whatsSettings(waRaw()); }
  function today(){ return A().todaySP(); }
  function ui(){
    if(!window.__agUi){
      let s={}; try{ s=JSON.parse(localStorage.getItem(UI_KEY)||'{}')||{}; }catch(_){ s={}; }
      window.__agUi={tab:s.tab||'agenda',view:s.view||'day',cursor:today(),filters:{types:[],clinics:[],statuses:[],...(s.filters||{})},open:'',ai:{tpl:'confirmacao',busy:false,proposal:null}};
    }
    return window.__agUi;
  }
  function saveUi(){ try{ const u=ui(); localStorage.setItem(UI_KEY,JSON.stringify({tab:u.tab,view:u.view,filters:u.filters})); }catch(_){} }
  function nameOf(a){ return personById(a.personId)?.name||a.patientName||'Paciente'; }
  function phoneOf(a){ return a.phone||personById(a.personId)?.phone||''; }
  function placeOf(a){ const c=clinic(a.clinicId); return a.clinicId?(c.name||'consultório'):'consultório'; }
  function infoOf(a){ return {name:nameOf(a),phone:phoneOf(a),place:placeOf(a)}; }
  function initials(n){ return String(n||'?').split(/\s+/).filter(Boolean).slice(0,2).map(s=>s[0]).join('').toUpperCase()||'?'; }
  function list(){ return ensureAppts().map(A().normalize); }
  function filtered(){ return A().filterList(list(),ui().filters); }
  function queue(){ return A().messageQueue(list(),waRaw(),today(),infoOf); }
  const typeBadge=t=>`<span class="schedule-type st-${esc(t)}">${esc(A().TYPES[t]||t)}</span>`;
  const statusBadge=s=>`<span class="schedule-status ss-${esc(s)}">${esc(A().STATUSES[s]||s)}</span>`;
  function humanDate(iso,opts){ const p=iso.split('-').map(Number); return new Date(p[0],p[1]-1,p[2]).toLocaleDateString('pt-BR',opts||{weekday:'long',day:'2-digit',month:'long'}).replace(/^./,c=>c.toUpperCase()); }

  /* ---------------- Página ---------------- */
  function renderAgenda(){
    updateAgendaBadge();
    renderAgendaDash();
    const box=document.getElementById('agendaBody'); if(!box) return;
    if(!A()){ box.innerHTML='<div class="empty">Módulo de agenda não carregou. Atualize a página.</div>'; return; }
    const u=ui(), q=queue();
    const tab=(id,label)=>`<button type="button" class="view-tab ${u.tab===id?'active':''}" onclick="setAgendaTab('${id}')">${label}</button>`;
    const tabs=`<div class="view-toggle ag-tabs" role="tablist">${tab('agenda','Agenda')}${tab('mensagens',`WhatsApp${q.due.length?` <span class="ag-count">${q.due.length}</span>`:''}`)}${tab('modelos','Modelos e IA')}</div>`;
    if(u.tab==='mensagens'){ box.innerHTML=tabs+messagesHtml(q); return; }
    if(u.tab==='modelos'){ box.innerHTML=tabs+templatesHtml(); return; }
    box.innerHTML=tabs+`<div class="schedule-page-body">${smartPanel(q)}<div class="schedule-board-stack">${statsHtml()}${filterBar()}${toolbar()}<div id="agendaContent">${u.view==='week'?weekView():u.view==='month'?monthView():dayView()}</div></div></div>`;
  }
  function smartPanel(q){
    const T=today(), day=A().onDate(filtered(),T);
    const conf=A().conflicts(day), free=A().freeHours(day);
    const tips=[];
    if(q.due.length) tips.push(`<li><strong>${q.due.length} mensagem(ns) de WhatsApp</strong> para enviar hoje (confirmações e pós-operatório). <button type="button" class="link-btn" onclick="setAgendaTab('mensagens')">Abrir</button></li>`);
    if(q.awaiting.length) tips.push(`<li><strong>${q.awaiting.length} paciente(s)</strong> ainda não responderam a confirmação.</li>`);
    if(conf.length) tips.push(`<li><strong>${conf.length} conflito(s)</strong> de horário hoje na mesma clínica — revise horário e duração.</li>`);
    if(free.length) tips.push(`<li><strong>${free.length} horário(s) livres</strong> hoje (${free.slice(0,4).map(h=>String(h).padStart(2,'0')+':00').join(', ')}${free.length>4?'…':''}).</li>`);
    if(!tips.length) tips.push('<li>Agenda sem alertas para hoje.</li>');
    return `<div class="schedule-smart-panel"><div class="schedule-smart-head"><div><span class="schedule-smart-kicker">Insights</span><strong>Agenda inteligente</strong></div>
      <button type="button" class="btn small" onclick="openAgendaAi()">✦ IA das mensagens</button></div><ul class="schedule-smart-tips">${tips.join('')}</ul></div>`;
  }
  function statsHtml(){
    const s=A().stats(filtered(),today());
    return `<div class="schedule-stats" role="list"><div role="listitem"><strong>${s.today}</strong><span>Hoje</span></div><div role="listitem"><strong>${s.week}</strong><span>Esta semana</span></div><div role="listitem"><strong>${s.confirmed}</strong><span>Confirmados</span></div><div role="listitem"><strong>${s.toConfirm}</strong><span>A confirmar</span></div></div>`;
  }
  function clinicsAll(){ return (state.clinics||[]).map(c=>({id:c.id,name:c.name})); }
  function filterSummary(g){
    const f=ui().filters[g]||[];
    const all={types:'Todos os tipos',clinics:'Todas as clínicas',statuses:'Todos os status'}[g];
    if(!f.length) return all;
    if(f.length===1) return g==='types'?A().TYPES[f[0]]:g==='statuses'?A().STATUSES[f[0]]:(clinic(f[0]).name||'1 clínica');
    return `${f.length} ${g==='types'?'tipos':g==='statuses'?'status':'clínicas'}`;
  }
  function filterMenu(g,title,opts){
    const u=ui(), open=u.open===g, f=u.filters[g]||[];
    return `<div class="schedule-filter-dd ${open?'open':''} ${f.length?'active':''}" data-ag-menu="${g}">
      <button type="button" class="schedule-filter-trigger" onclick="agendaFilterToggle(event,'${g}')" aria-expanded="${open}"><span class="schedule-filter-kicker">${title}</span><strong>${esc(filterSummary(g))}</strong><span class="schedule-filter-caret">${open?'▴':'▾'}</span></button>
      ${open?`<div class="schedule-filter-panel" role="menu"><div class="schedule-filter-panel-head"><span>Selecionar</span><button type="button" class="link-btn" onclick="agendaFilterAll(event,'${g}')">Todos</button></div>
        <div class="schedule-filter-options">${opts.map(([v,l])=>`<label class="schedule-menu-option"><input type="checkbox" ${!f.length||f.includes(v)?'checked':''} onchange="agendaFilterCheck('${g}','${esc(v)}',this.checked)"><span>${esc(l)}</span></label>`).join('')}</div></div>`:''}
    </div>`;
  }
  function filterBar(){
    const u=ui(), n=['types','clinics','statuses'].filter(g=>(u.filters[g]||[]).length).length;
    return `<div class="schedule-filters">
      ${filterMenu('types','Tipo',A().TYPE_ORDER.map(t=>[t,A().TYPES[t]]))}
      ${filterMenu('clinics','Clínica',clinicsAll().map(c=>[c.id,c.name]))}
      ${filterMenu('statuses','Status',A().STATUS_ORDER.map(s=>[s,A().STATUSES[s]]))}
      <button type="button" class="btn small schedule-filter-clear" onclick="agendaClearFilters()" ${n?'':'disabled'}>Limpar${n?` (${n})`:''}</button></div>`;
  }
  function toolbar(){
    const u=ui(), c=u.cursor;
    const label=u.view==='day'?humanDate(c):u.view==='week'?(()=>{ const s=A().weekStart(c), e=A().addDays(s,6); return `${humanDate(s,{day:'2-digit',month:'short'})} – ${humanDate(e,{day:'2-digit',month:'short',year:'numeric'})}`; })():humanDate(c,{month:'long',year:'numeric'});
    const seg=(v,l)=>`<button type="button" class="${u.view===v?'active':''}" onclick="setAgendaView('${v}')">${l}</button>`;
    return `<div class="schedule-toolbar"><div class="schedule-nav"><button type="button" class="ag-icon-btn" onclick="agendaShift(-1)" aria-label="Anterior">←</button><button type="button" class="btn small" onclick="agendaToday()">Hoje</button><strong class="schedule-nav-label">${esc(label)}</strong><button type="button" class="ag-icon-btn" onclick="agendaShift(1)" aria-label="Próximo">→</button></div>
      <div class="ag-segmented">${seg('day','Dia')}${seg('week','Semana')}${seg('month','Mês')}</div></div>`;
  }
  function card(a,compact,hideClinic){
    const time=a.time||'—';
    const cl=!hideClinic&&a.clinicId?`<span>${esc(clinic(a.clinicId).name)}</span>`:'';
    const ph=phoneOf(a);
    const wa=a.confirm&&a.confirm.sentAt?'<span class="ag-wa-mark" title="Confirmação enviada pelo WhatsApp">✓ WhatsApp</span>':'';
    const meta=compact?`<small>${esc(time)} · ${esc(A().TYPES[a.type])}</small>`
      :`<p>${esc(A().TYPES[a.type])}${a.duration?` · ${a.duration} min`:''}${a.procedure||a.title?` · ${esc(a.procedure||a.title)}`:''}${a.postOp?' · pós-op':''}</p><small>${cl}${ph?`${cl?' · ':''}${esc(ph)}`:''}${a.note?` · ${esc(a.note)}`:''}</small>`;
    return `<button type="button" class="schedule-card ss-${esc(a.status)} st-${esc(a.type)}" onclick="openAppointmentModal('${esc(a.id)}')">
      <div class="schedule-card-time"><strong>${esc(time)}</strong>${compact?'':`<span>${a.duration||30}′</span>`}</div>
      <div class="schedule-card-main"><strong>${esc(nameOf(a))}</strong>${meta}</div>
      ${compact?'':`<div class="schedule-card-meta">${typeBadge(a.type)}${statusBadge(a.status)}${wa}</div>`}</button>`;
  }
  function lane(iso,items,opts){
    const o=opts||{}, slots=A().byHour(items);
    const rows=A().HOURS.map(h=>{ const L=slots[h]; const hh=String(h).padStart(2,'0')+':00';
      return `<div class="schedule-slot ${L.length?'has-items':''}"><div class="schedule-slot-hour">${hh}</div><div class="schedule-slot-body">${L.map(a=>card(a,false,o.hideClinic)).join('')||`<button type="button" class="schedule-slot-empty" onclick="openAppointmentModal('',{date:'${iso}',time:'${hh}'${o.clinicId?`,clinicId:'${esc(o.clinicId)}'`:''}})">+ Horário livre</button>`}</div></div>`; }).join('');
    return `${slots.flex.length?`<div class="schedule-untimed"><h3>Sem horário definido</h3>${slots.flex.map(a=>card(a,false,o.hideClinic)).join('')}</div>`:''}<div class="schedule-slots">${rows}</div>`;
  }
  function dayView(){
    const iso=ui().cursor, items=A().onDate(filtered(),iso);
    const sel=ui().filters.clinics||[];
    const ids=[...new Set(items.map(a=>a.clinicId||''))];
    const cols=(sel.length?sel:ids).map(id=>({id,name:id?clinic(id).name:'Sem clínica',items:items.filter(a=>(a.clinicId||'')===id)}));
    if(cols.length<=1) return `<div class="schedule-day-board"><div class="schedule-day-summary"><strong>${items.length}</strong> atendimento(s) · ${esc(humanDate(iso))}${cols[0]&&cols[0].id?` · ${esc(cols[0].name)}`:''}</div>${lane(iso,items,{clinicId:cols[0]?.id||''})}</div>`;
    return `<div class="schedule-day-board schedule-day-by-dentist"><div class="schedule-day-summary"><strong>${items.length}</strong> atendimento(s) · ${esc(humanDate(iso))} · separados por clínica</div>
      <div class="schedule-dentist-lanes">${cols.map(c=>`<section class="schedule-dentist-lane"><header><div class="schedule-dentist-avatar">${esc(initials(c.name))}</div><div><strong>${esc(c.name)}</strong><small>${c.items.length} atendimento(s)</small></div><button type="button" class="btn small" onclick="openAppointmentModal('',{date:'${iso}'${c.id?`,clinicId:'${esc(c.id)}'`:''}})">+</button></header>
        <div class="schedule-dentist-lane-body">${lane(iso,c.items,{hideClinic:true,clinicId:c.id})}</div></section>`).join('')}</div></div>`;
  }
  function weekView(){
    const s=A().weekStart(ui().cursor), T=today(), F=filtered();
    return `<div class="schedule-week-board">${Array.from({length:7},(_,i)=>A().addDays(s,i)).map(iso=>{ const items=A().onDate(F,iso);
      return `<section class="schedule-week-col ${iso===T?'is-today':''}"><header><strong>${esc(humanDate(iso,{weekday:'short'}).replace('.',''))}</strong><span>${Number(iso.slice(8))}</span></header>
        <div class="schedule-week-list">${items.length?items.map(a=>card(a,true)).join(''):`<button type="button" class="schedule-slot-empty" onclick="openAppointmentModal('',{date:'${iso}'})">+ Agendar</button>`}</div></section>`; }).join('')}</div>`;
  }
  function monthView(){
    const c=ui().cursor, y=Number(c.slice(0,4)), m=Number(c.slice(5,7))-1, T=today(), F=filtered();
    return `<div class="schedule-month-board"><div class="schedule-weekdays">${['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'].map(x=>`<span>${x}</span>`).join('')}</div>
      <div class="schedule-month-grid">${A().monthCells(y,m).map(iso=>{ if(!iso) return '<div class="schedule-month-cell empty-cell"></div>';
        const items=A().onDate(F,iso);
        return `<button type="button" class="schedule-month-cell ${iso===T?'today-cell':''}" onclick="agendaOpenDay('${iso}')"><span class="calendar-day">${Number(iso.slice(8))}</span>
          ${items.slice(0,3).map(a=>`<span class="schedule-month-pill ss-${esc(a.status)}">${esc(a.time||'•')} ${esc(nameOf(a).split(' ')[0])}</span>`).join('')}${items.length>3?`<small>+${items.length-3}</small>`:''}</button>`; }).join('')}</div></div>`;
  }

  /* navegação e filtros */
  function setAgendaTab(t){ ui().tab=t; saveUi(); renderAgenda(); }
  function setAgendaView(v){ ui().view=v; saveUi(); renderAgenda(); }
  function agendaShift(dir){ const u=ui(); if(u.view==='day') u.cursor=A().addDays(u.cursor,dir); else if(u.view==='week') u.cursor=A().addDays(u.cursor,7*dir); else { const y=Number(u.cursor.slice(0,4)), m=Number(u.cursor.slice(5,7))-1+dir; const d=new Date(Date.UTC(y,m,1)); u.cursor=d.toISOString().slice(0,10); } renderAgenda(); }
  function agendaToday(){ ui().cursor=today(); renderAgenda(); }
  function agendaOpenDay(iso){ const u=ui(); u.cursor=iso; u.view='day'; saveUi(); renderAgenda(); }
  function agendaFilterToggle(e,g){ e.stopPropagation(); const u=ui(); u.open=u.open===g?'':g; renderAgenda(); }
  function agendaFilterAll(e,g){ e.stopPropagation(); ui().filters[g]=[]; saveUi(); renderAgenda(); }
  function agendaFilterCheck(g,v,checked){
    const u=ui(); const all=g==='types'?A().TYPE_ORDER:g==='statuses'?A().STATUS_ORDER:clinicsAll().map(c=>c.id);
    let cur=(u.filters[g]||[]).length?u.filters[g].slice():all.slice();
    cur=checked?[...new Set([...cur,v])]:cur.filter(x=>x!==v);
    u.filters[g]=cur.length===all.length?[]:cur; u.open=g; saveUi(); renderAgenda();
  }
  function agendaClearFilters(){ const u=ui(); u.filters={types:[],clinics:[],statuses:[]}; u.open=''; saveUi(); renderAgenda(); }
  document.addEventListener('click',e=>{ const u=window.__agUi; if(!u||!u.open) return; if(e.target.closest&&e.target.closest('[data-ag-menu]')) return; u.open=''; renderAgenda(); },true);

  /* ---------------- Formulário ---------------- */
  function peopleOpts(clinicId,sel){
    const people=(state.people||[]).filter(pe=>!clinicId||pe.clinicId===clinicId).slice().sort((a,b)=>String(a.name).localeCompare(String(b.name),'pt-BR'));
    return '<option value="">— selecionar paciente —</option>'+people.map(pe=>`<option value="${esc(pe.id)}" ${pe.id===sel?'selected':''}>${esc(pe.name)}${pe.phone?` · ${esc(pe.phone)}`:''}</option>`).join('')+'<option value="__new__">＋ Novo cadastro rápido…</option>';
  }
  function treatmentOpts(personId,sel){
    const cases=personId?(state.patients||[]).filter(p=>p.personId===personId):[];
    return '<option value="">— sem tratamento —</option>'+cases.map(p=>`<option value="${esc(p.id)}" ${p.id===sel?'selected':''}>${esc(typeof patientProcedureLabel==='function'?patientProcedureLabel(p):(p.procedure||'Tratamento'))}${p.date?` · ${fmtDate(p.date)}`:''}</option>`).join('');
  }
  function openAppointmentModal(id,preset){
    if(!A()) return toast('Módulo de agenda não carregou.');
    const P=preset||{};
    const prev=id?ensureAppts().find(x=>x.id===id):null;
    const a=A().normalize(prev||{date:P.date||ui().cursor||today(),time:P.time||'',clinicId:P.clinicId||'',personId:P.personId||'',type:P.type||'consulta',duration:30,status:'scheduled'});
    window.__agEdit={id:prev?prev.id:'',prev};
    const opt=(arr,labels,sel)=>arr.map(k=>`<option value="${k}" ${k===sel?'selected':''}>${esc(labels[k])}</option>`).join('');
    openModal(prev?'Editar agendamento':'Novo agendamento',`<div class="form-grid ag-form">
      <div class="field"><label>Clínica</label><select class="select" id="agClinic" onchange="agFormClinic()"><option value="">— selecionar —</option>${clinicOptions(a.clinicId)}</select></div>
      <div class="field"><label>Paciente</label><select class="select" id="agPerson" onchange="agFormPerson()">${peopleOpts(a.clinicId,a.personId)}</select>
        <div id="agNewBox" hidden class="ag-new"><input class="input" id="agNewName" placeholder="Nome completo"><input class="input" id="agNewPhone" placeholder="WhatsApp (21) 9…" inputmode="tel"></div></div>
      <div class="field full"><label>Título / procedimento</label><input class="input" id="agTitle" value="${esc(a.procedure||a.title)}" maxlength="160" placeholder="Ex.: Implante 36 · Avaliação inicial · Prova da coroa"></div>
      <div class="field"><label>Tipo *</label><select class="select" id="agType" onchange="agFormType()">${opt(A().TYPE_ORDER,A().TYPES,a.type)}</select></div>
      <div class="field"><label>Status</label><select class="select" id="agStatus">${opt(A().STATUS_ORDER,A().STATUSES,a.status)}</select></div>
      <div class="field"><label>Data *</label><input class="input" type="date" id="agDate" value="${esc(a.date)}"></div>
      <div class="field"><label>Horário</label><input class="input" type="time" id="agTime" value="${esc(a.time)}"></div>
      <div class="field"><label>Duração</label><select class="select" id="agDuration">${A().DURATIONS.map(n=>`<option value="${n}" ${n===a.duration?'selected':''}>${n>=60&&n%60===0?n/60+' h':n+' minutos'}</option>`).join('')}</select></div>
      <div class="field"><label>WhatsApp do paciente</label><input class="input" id="agPhone" value="${esc(a.phone||personById(a.personId)?.phone||'')}" inputmode="tel" placeholder="(21) 9…"><small class="field-hint">Vem do cadastro; alterar aqui vale só para este agendamento.</small></div>
      <div class="field full"><label>Tratamento (opcional)</label><select class="select" id="agTreatment">${treatmentOpts(a.personId,a.patientId)}</select></div>
      <div class="field full"><label class="check-inline"><input type="checkbox" id="agPostOp" ${a.postOp?'checked':''}> Acompanhamento pós-operatório pelo WhatsApp (mesmo dia, 1º, 3º e 7º dia)</label></div>
      <div class="field full"><label>Observação</label><textarea class="input" id="agNote" rows="3" maxlength="1000" placeholder="Ex.: trazer exames, jejum, paciente ansioso…">${esc(a.note)}</textarea></div>
      ${prev?`<div class="field full ag-form-actions"><button type="button" class="btn small" onclick="agQuickConfirm('${esc(prev.id)}')">💬 Mensagem de confirmação</button><button type="button" class="btn small danger" onclick="deleteAppointment('${esc(prev.id)}')">Excluir</button></div>`:''}
    </div>`,()=>saveAppointment());
    document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
    const ms=document.getElementById('modalSave'); if(ms) ms.textContent='Salvar agendamento';
  }
  function agFormClinic(){ const c=document.getElementById('agClinic').value; document.getElementById('agPerson').innerHTML=peopleOpts(c,''); agFormPerson(); }
  function agFormPerson(){
    const v=document.getElementById('agPerson').value;
    document.getElementById('agNewBox').hidden=v!=='__new__';
    const pe=v&&v!=='__new__'?personById(v):null;
    if(pe){ document.getElementById('agPhone').value=pe.phone||''; if(!document.getElementById('agClinic').value&&pe.clinicId) document.getElementById('agClinic').value=pe.clinicId; }
    document.getElementById('agTreatment').innerHTML=treatmentOpts(pe?pe.id:'','');
  }
  function agFormType(){ const t=document.getElementById('agType').value; const cb=document.getElementById('agPostOp'); if(cb&&t==='cirurgia') cb.checked=true; }
  function saveAppointment(){
    const g=id=>document.getElementById(id)?.value??'';
    const E=window.__agEdit||{};
    let personId=g('agPerson'), clinicId=g('agClinic');
    if(!g('agDate')) return toast('Informe a data.');
    if(personId==='__new__'){
      const name=String(g('agNewName')).trim(); if(!name) return toast('Informe o nome do novo paciente.');
      if(!clinicId) return toast('Selecione a clínica do novo paciente.');
      const pe=emptyPerson({name,phone:g('agNewPhone'),clinicId,vinculo:clinicId==='particular'?'Particular':'Parceira'});
      state.people.unshift(pe); personId=pe.id;
    }
    if(!personId&&!String(g('agTitle')).trim()) return toast('Selecione o paciente (ou escreva um título).');
    const pe=personId?personById(personId):null;
    const phone=String(g('agPhone')).trim();
    const now=new Date().toISOString();
    const base=E.prev?{...E.prev}:{id:uid(),createdAt:now,confirm:{},followups:{}};
    const o=A().normalize({...base,personId,patientName:pe?.name||'',clinicId,patientId:g('agTreatment'),type:g('agType'),status:g('agStatus'),date:g('agDate'),time:g('agTime'),duration:Number(g('agDuration')),
      procedure:g('agTitle'),title:g('agTitle'),phone:pe&&phone===(pe.phone||'')?'':phone,postOp:!!document.getElementById('agPostOp')?.checked,note:g('agNote'),updatedAt:now});
    // mudou data/hora: a confirmação antiga não vale mais
    if(E.prev&&(E.prev.date!==o.date||(E.prev.time||'')!==o.time)){ o.confirm={}; if(o.status==='waiting'||o.status==='confirmed') o.status='rescheduled'; }
    if(pe&&!pe.phone&&phone){ pe.phone=phone; o.phone=''; }
    const arr=ensureAppts();
    if(E.prev){ const i=arr.findIndex(x=>x.id===E.prev.id); if(i>=0) arr[i]=o; else arr.unshift(o); } else arr.unshift(o);
    save(); closeModal(); renderAgenda(); toast('Agendamento salvo.');
  }
  function deleteAppointment(id){
    if(!window.confirm('Excluir este agendamento da agenda?')) return;
    const arr=ensureAppts(); const i=arr.findIndex(x=>x.id===id); if(i<0) return;
    arr[i]={...arr[i],deletedAt:new Date().toISOString()};
    save(); closeModal(); renderAgenda(); toast('Agendamento excluído.');
  }

  /* ---------------- WhatsApp: fila ---------------- */
  function msgCard(it,mode){
    const when=it.kind==='confirm'?`${humanDate(it.date,{weekday:'short',day:'2-digit',month:'short'})}${it.time?' · '+it.time:''}`:`${it.overdue?'<span class="ag-late">atrasada</span> · ':''}cirurgia em ${A().fmtBR(it.surgeryDate)}`;
    const k=esc(it.key);
    return `<article class="ag-msg ${it.kind}" data-key="${k}">
      <header><span class="ag-msg-kind">${it.kind==='confirm'?'Confirmação':'Pós-operatório'}</span><div><strong>${esc(it.name||'Paciente')}</strong><small>${esc(it.label)} · ${when}</small></div>
        <span class="ag-msg-phone ${it.hasPhone?'':'no'}">${it.hasPhone?esc(it.phone):'sem WhatsApp no cadastro'}</span></header>
      ${mode==='awaiting'?`<p class="ag-msg-note">Enviada em ${esc(new Date(it.sentAt).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}))}. O paciente respondeu?</p>
        <div class="ag-msg-actions"><button type="button" class="btn small primary" onclick="agAnswer('${esc(it.apptId)}','yes')">✓ Confirmou</button><button type="button" class="btn small" onclick="agAnswer('${esc(it.apptId)}','reschedule')">↻ Quer remarcar</button><button type="button" class="btn small" onclick="agAnswer('${esc(it.apptId)}','cancel')">Cancelou</button><button type="button" class="btn small" onclick="agSend('${k}',true)">Reenviar</button></div>`
      :`<textarea class="input ag-msg-text" id="msg-${k}" rows="${Math.min(12,Math.max(4,it.text.split('\n').length+1))}">${esc(it.text)}</textarea>
        <div class="ag-msg-actions"><button type="button" class="btn small" onclick="agCopy('${k}')">⧉ Copiar</button><button type="button" class="btn small wa" onclick="agSend('${k}')">💬 Abrir no WhatsApp</button><button type="button" class="btn small primary" onclick="agMark('${k}','manual')">✓ Marcar enviada</button>${it.kind==='postop'?`<button type="button" class="btn small" onclick="agMark('${k}','skip')">Pular</button>`:''}</div>`}
    </article>`;
  }
  function messagesHtml(q){
    return `<div class="ag-wa">
      <div class="ag-wa-banner"><div><strong>Mensagens do WhatsApp</strong><span>Hoje: o texto é gerado sozinho — copie e cole, ou toque em <em>Abrir no WhatsApp</em> (abre a conversa com a mensagem pronta) e depois marque como enviada. <b>Envio automático: desligado</b> (veja em Modelos e IA).</span></div>
        <button type="button" class="btn small" onclick="setAgendaTab('modelos')">✦ Ajustar textos com IA</button></div>
      <h3 class="ag-h">Para enviar hoje <span>${q.due.length}</span></h3>
      ${q.due.length?`<div class="ag-msg-list">${q.due.map(it=>msgCard(it,'due')).join('')}</div>`:'<div class="empty compact">Nenhuma mensagem pendente para hoje. As confirmações aparecem a partir da véspera do atendimento; o pós-operatório, no dia de cada etapa.</div>'}
      <h3 class="ag-h">Aguardando resposta <span>${q.awaiting.length}</span></h3>
      ${q.awaiting.length?`<div class="ag-msg-list">${q.awaiting.map(it=>msgCard(it,'awaiting')).join('')}</div>`:'<div class="empty compact">Nenhuma confirmação aguardando resposta.</div>'}
      ${q.upcoming.length?`<h3 class="ag-h">Próximos dias (pós-operatório) <span>${q.upcoming.length}</span></h3><ul class="ag-upcoming">${q.upcoming.map(it=>`<li><strong>${esc(A().fmtBR(it.date))}</strong> · ${esc(it.name)} · ${esc(it.label)}</li>`).join('')}</ul>`:''}
    </div>`;
  }
  function findItem(key){ const q=queue(); return [...q.due,...q.awaiting,...q.upcoming].find(i=>i.key===key)||null; }
  function textOf(key){ const el=document.getElementById('msg-'+key); return el?el.value:(findItem(key)?.text||''); }
  async function agCopy(key){
    const t=textOf(key);
    try{ await navigator.clipboard.writeText(t); toast('Mensagem copiada. Cole no WhatsApp do paciente.'); }
    catch(_){ const el=document.getElementById('msg-'+key); if(el){ el.select(); document.execCommand('copy'); toast('Mensagem copiada.'); } else toast('Não consegui copiar.'); }
  }
  function agSend(key,resend){
    const it=findItem(key); if(!it) return;
    const t=resend?it.text:textOf(key);
    window.open(A().waLink(it.phone,t),'_blank','noopener');
    if(!it.hasPhone) toast('Sem WhatsApp no cadastro: escolha o contato na conversa que abriu.');
  }
  function agMark(key,how){
    const it=findItem(key); if(!it) return;
    const arr=ensureAppts(); const i=arr.findIndex(x=>x.id===it.apptId); if(i<0) return;
    arr[i]=A().markMessage(arr[i],it,how);
    save(); renderAgenda(); toast(how==='skip'?'Etapa pulada.':'Marcada como enviada.');
  }
  function agAnswer(id,answer){
    const arr=ensureAppts(); const i=arr.findIndex(x=>x.id===id); if(i<0) return;
    arr[i]=A().answerConfirm(arr[i],answer);
    save(); renderAgenda(); toast(answer==='yes'?'Atendimento confirmado.':answer==='reschedule'?'Marcado como Remarcado: ajuste data e hora na agenda.':'Atendimento cancelado.');
    if(answer==='reschedule') openAppointmentModal(id);
  }
  function agQuickConfirm(id){
    const a=A().normalize(ensureAppts().find(x=>x.id===id)||{}); const I=infoOf(a);
    const text=A().render(W().templates.confirmacao,A().contextFor(a,I,today(),W()));
    window.open(A().waLink(a.phone||I.phone,text),'_blank','noopener');
    const arr=ensureAppts(); const i=arr.findIndex(x=>x.id===id);
    if(i>=0&&window.confirm('Marcar a confirmação como enviada?')){ arr[i]=A().markMessage(arr[i],{kind:'confirm'},'manual'); save(); closeModal(); renderAgenda(); }
  }

  /* ---------------- Modelos e caixinha da IA ---------------- */
  function sampleCtx(){
    const T=today(), d=A().addDays(T,1);
    return A().contextFor({date:d,time:'09:00',type:'consulta',procedure:'avaliação'},{name:'Maria Exemplo',place:'Consultório'},T,W());
  }
  function templatesHtml(){
    const w=W(), u=ui().ai, keys=Object.keys(A().TEMPLATE_LABELS);
    const varChips=Object.entries(A().VARIABLES).map(([k,l])=>`<code title="${esc(l)}">{${k}}</code>`).join(' ');
    const prop=u.proposal;
    return `<div class="ag-models">
      <section class="ag-ai-box" id="agAiBox">
        <div class="ag-ai-head"><span class="ag-ai-icon">✦</span><div><strong>Caixinha da IA</strong><small>Diga como você quer a mensagem. A IA reescreve o modelo; nada é enviado sem você ver.</small></div></div>
        <div class="form-grid">
          <div class="field"><label>Qual mensagem</label><select class="select" id="agAiTpl" onchange="agAiPick(this.value)">${keys.map(k=>`<option value="${k}" ${k===u.tpl?'selected':''}>${esc(A().TEMPLATE_LABELS[k])}</option>`).join('')}</select></div>
          <div class="field full"><label>Sua ordem para a IA</label><textarea class="input" id="agAiOrder" rows="3" placeholder="Ex.: mais curta e acolhedora · inclua que o paciente deve chegar 10 min antes · peça para não comer 2 h antes · sem emojis"></textarea></div>
        </div>
        <div class="ag-ai-actions"><button type="button" class="btn primary" onclick="agAiRun()" ${u.busy?'disabled':''}>${u.busy?'Escrevendo…':'✦ Reescrever com IA'}</button>
          <div class="ag-ai-quick">${['Mais curta','Mais acolhedora','Mais formal','Sem emojis','Pedir para chegar 10 min antes'].map(s=>`<button type="button" onclick="document.getElementById('agAiOrder').value='${s}';agAiRun()">${s}</button>`).join('')}</div></div>
        ${prop?`<div class="ag-ai-proposal"><div class="ag-ai-proposal-head"><strong>Proposta da IA · ${esc(A().TEMPLATE_LABELS[prop.tpl])}</strong>${prop.notes?`<small>${esc(prop.notes)}</small>`:''}</div>
          <div class="ag-preview-pair"><div><label>Modelo</label><textarea class="input" id="agAiProposal" rows="9">${esc(prop.template)}</textarea></div><div><label>Como o paciente vai ler (exemplo)</label><div class="ag-bubble">${esc(A().render(prop.template,sampleCtx())).replace(/\n/g,'<br>')}</div></div></div>
          ${A().unknownVariables(prop.template).length?`<p class="ag-warn">Variáveis desconhecidas: ${esc(A().unknownVariables(prop.template).join(', '))}</p>`:''}
          <div class="ag-ai-actions"><button type="button" class="btn primary" onclick="agAiApply()">Usar este modelo</button><button type="button" class="btn" onclick="agAiDiscard()">Descartar</button></div></div>`:''}
        <details class="ag-ai-style"><summary>Estilo geral da IA (vale para todas as mensagens)</summary>
          <textarea class="input" id="agAiStyle" rows="2" placeholder="Ex.: tom acolhedor, tratar por você, sem emojis, sempre assinar como Dr. Gabriel Rosa">${esc(w.aiStyle)}</textarea>
          <button type="button" class="btn small" onclick="agSaveStyle()">Salvar estilo</button></details>
      </section>

      <section class="card ag-auto"><div><strong>Envio automático pelo WhatsApp</strong><span class="ag-off">Desligado</span></div>
        <p>Agora as mensagens são geradas sozinhas e você envia com um toque (copiar e colar ou abrir no WhatsApp). Para o sistema enviar sozinho, é preciso conectar um número de WhatsApp por uma API (como a conexão por QR Code usada no Protea, ou a API oficial do WhatsApp Business). Quando conectar, as mesmas mensagens, nos mesmos horários, passam a sair automaticamente.</p></section>

      <section class="card ag-settings"><h3>Regras</h3><div class="form-grid">
        <div class="field"><label>Confirmação: enviar a partir de</label><select class="select" id="agLead" onchange="agSaveRules()">${[0,1,2,3].map(n=>`<option value="${n}" ${n===w.confirmLeadDays?'selected':''}>${n===0?'no próprio dia':n===1?'1 dia antes (véspera)':n+' dias antes'}</option>`).join('')}</select></div>
        <div class="field"><label>Assinatura</label><input class="input" id="agSig" value="${esc(w.signature)}" onchange="agSaveRules()"></div>
        <div class="field full"><label>Etapas do pós-operatório</label><div class="ag-steps">${w.postOpSteps.map((s,i)=>`<label class="check-inline"><input type="checkbox" ${s.enabled!==false?'checked':''} onchange="agToggleStep(${i},this.checked)"> ${esc(s.label)} <small>(dia ${s.offset})</small></label>`).join('')}</div></div>
      </div></section>

      <section class="card ag-templates"><h3>Modelos de mensagem</h3><p class="field-hint">Variáveis: ${varChips}</p>
        ${keys.map(k=>`<div class="ag-tpl"><div class="ag-tpl-head"><strong>${esc(A().TEMPLATE_LABELS[k])}</strong><span><button type="button" class="link-btn" onclick="agAiPick('${k}',true)">✦ Pedir à IA</button> · <button type="button" class="link-btn" onclick="agResetTpl('${k}')">Restaurar padrão</button></span></div>
          <div class="ag-preview-pair"><textarea class="input" rows="8" id="tpl-${k}" oninput="agTplPreview('${k}')" onchange="agSaveTpl('${k}')">${esc(w.templates[k])}</textarea><div class="ag-bubble" id="prev-${k}">${esc(A().render(w.templates[k],sampleCtx())).replace(/\n/g,'<br>')}</div></div></div>`).join('')}
      </section></div>`;
  }
  function agTplPreview(k){ const el=document.getElementById('prev-'+k); if(el) el.innerHTML=esc(A().render(document.getElementById('tpl-'+k).value,sampleCtx())).replace(/\n/g,'<br>'); }
  function agSaveTpl(k){ const w=waRaw(); w.templates={...(w.templates||{}),[k]:document.getElementById('tpl-'+k).value}; save(); toast('Modelo salvo.'); }
  function agResetTpl(k){ if(!window.confirm('Voltar este modelo para o texto padrão?')) return; const w=waRaw(); const t={...(w.templates||{})}; delete t[k]; w.templates=t; save(); renderAgenda(); }
  function agSaveRules(){ const w=waRaw(); w.confirmLeadDays=Number(document.getElementById('agLead').value); w.signature=document.getElementById('agSig').value; save(); toast('Regras salvas.'); }
  function agToggleStep(i,on){ const w=waRaw(); const steps=W().postOpSteps.map(s=>({...s})); steps[i].enabled=on; w.postOpSteps=steps; save(); toast(on?'Etapa ligada.':'Etapa desligada.'); }
  function agSaveStyle(){ waRaw().aiStyle=document.getElementById('agAiStyle').value; save(); toast('Estilo da IA salvo.'); }
  function agAiPick(k,scroll){ ui().ai.tpl=k; if(scroll){ renderAgenda(); document.getElementById('agAiBox')?.scrollIntoView({behavior:'smooth'}); document.getElementById('agAiOrder')?.focus(); } }
  function openAgendaAi(){ const u=ui(); u.tab='modelos'; saveUi(); go('agenda'); renderAgenda(); setTimeout(()=>{ document.getElementById('agAiBox')?.scrollIntoView({behavior:'smooth'}); document.getElementById('agAiOrder')?.focus(); },60); }
  async function agAiRun(){
    const u=ui().ai; if(u.busy) return;
    const order=String(document.getElementById('agAiOrder')?.value||'').trim();
    if(!order) return toast('Escreva como você quer a mensagem.');
    const tpl=document.getElementById('agAiTpl')?.value||u.tpl; u.tpl=tpl;
    u.busy=true; renderAgenda();
    const keep=order;
    try{
      const res=await fetch('api/whatsapp-ai.php',{method:'POST',credentials:'same-origin',headers:csrfHeaders({'Content-Type':'application/json'}),
        body:JSON.stringify({instruction:order,kind:tpl,kindLabel:A().TEMPLATE_LABELS[tpl],template:W().templates[tpl],style:W().aiStyle,variables:A().VARIABLES,csrf:csrfToken()})});
      const data=await res.json().catch(()=>({}));
      if(typeof applyCsrfFromResponse==='function') applyCsrfFromResponse(data);
      if(res.status===401){ location.href='login.php'; return; }
      if(!res.ok||!data.ok) throw new Error(data.error||'A IA não respondeu.');
      u.proposal={tpl,template:String(data.template||''),notes:String(data.notes||'')};
    }catch(e){ toast(e.message||'Falha na IA.'); }
    finally{ u.busy=false; renderAgenda(); const el=document.getElementById('agAiOrder'); if(el&&!u.proposal) el.value=keep; }
  }
  function agAiApply(){
    const u=ui().ai; if(!u.proposal) return;
    const t=document.getElementById('agAiProposal')?.value||u.proposal.template;
    const w=waRaw(); w.templates={...(w.templates||{}),[u.proposal.tpl]:t};
    u.proposal=null; save(); renderAgenda(); toast('Modelo atualizado. As próximas mensagens já saem assim.');
  }
  function agAiDiscard(){ ui().ai.proposal=null; renderAgenda(); }

  /* ---------------- Dashboard e menu ---------------- */
  function updateAgendaBadge(){
    const b=document.getElementById('badgeAgenda'); if(!b||!A()) return;
    const n=queue().due.length; b.textContent=String(n); b.hidden=!n;
  }
  function renderAgendaDash(){
    const box=document.getElementById('agendaDashCard'), blk=document.getElementById('agendaDashBlock'); if(!box||!A()) return;
    const T=today(), items=A().onDate(list(),T), q=queue();
    if(blk) blk.hidden=!ensureAppts().some(a=>!a.deletedAt);
    if(blk&&blk.hidden){ box.innerHTML=''; return; }
    box.innerHTML=`<div class="grid kpi-grid draw-kpis">
        <div class="kpi"><div class="label">Atendimentos hoje</div><div class="value">${items.length}</div></div>
        <div class="kpi ${q.due.length?'kpi-warn':''}"><div class="label">WhatsApp para enviar</div><div class="value">${q.due.length}</div></div>
        <div class="kpi"><div class="label">Aguardando resposta</div><div class="value">${q.awaiting.length}</div></div></div>
      ${items.length?`<ul class="comp-dash-list">${items.slice(0,6).map(a=>`<li><strong>${esc(a.time||'—')}</strong> · ${esc(nameOf(a))} · ${esc(A().TYPES[a.type])}${a.clinicId?` · ${esc(clinic(a.clinicId).name)}`:''} ${statusBadge(a.status)}</li>`).join('')}</ul>`:'<p class="cell-sub">Nenhum atendimento hoje.</p>'}
      <div class="row-actions" style="margin-top:8px"><button type="button" class="btn small" onclick="ui_agenda('agenda')">Abrir agenda</button>${q.due.length?`<button type="button" class="btn small primary" onclick="ui_agenda('mensagens')">Enviar mensagens</button>`:''}</div>`;
  }
  function ui_agenda(tab){ ui().tab=tab; ui().cursor=today(); ui().view='day'; saveUi(); go('agenda'); renderAgenda(); }

  Object.assign(window,{
    renderAgenda,setAgendaTab,setAgendaView,agendaShift,agendaToday,agendaOpenDay,agendaFilterToggle,agendaFilterAll,agendaFilterCheck,agendaClearFilters,
    openAppointmentModal,agFormClinic,agFormPerson,agFormType,saveAppointment,deleteAppointment,agCopy,agSend,agMark,agAnswer,agQuickConfirm,
    agTplPreview,agSaveTpl,agResetTpl,agSaveRules,agToggleStep,agSaveStyle,agAiPick,openAgendaAi,agAiRun,agAiApply,agAiDiscard,ui_agenda,updateAgendaBadge
  });
})();
try{ if(window.state&&document.getElementById('agendaBody')) renderAgenda(); }catch(e){ console.warn('agenda init',e); }
