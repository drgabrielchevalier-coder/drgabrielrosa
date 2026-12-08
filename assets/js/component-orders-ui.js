/* Controle de componentes de implante — telas do painel.
 * Lógica pura em component-orders.js (ChevalierComponents). Usa os helpers globais de app.js
 * (state, save, openModal, closeModal, toast, esc, brl, fmtDate, td, clinic, personById, uid…).
 * Nada é apagado: cancelar = status "Cancelado". */
(function(){
  'use strict';
  const C=()=>window.ChevalierComponents;
  const UI_KEY='chevalier_comp_ui_v1';

  function ensureOrders(){ if(!Array.isArray(state.componentOrders)) state.componentOrders=[]; return state.componentOrders; }
  function lists(){ ensureSettings(); state.settings.componentLists=C().ensureLists(state.settings.componentLists); return state.settings.componentLists; }
  function today(){ return C().todaySP(); }
  function who(){ return /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent||'')?'celular':'computador'; }
  function ui(){
    if(!window.__compUi){
      let saved={}; try{ saved=JSON.parse(localStorage.getItem(UI_KEY)||'{}')||{}; }catch(_){ saved={}; }
      window.__compUi={tab:saved.tab||'lista',f:{openOnly:false,lateOnly:false,...(saved.f||{}),q:''}};
    }
    return window.__compUi;
  }
  function saveUi(){ try{ const u=ui(); localStorage.setItem(UI_KEY,JSON.stringify({tab:u.tab,f:{...u.f,q:''}})); }catch(_){} }
  function personName(o){ return personById(o.personId)?.name||o.patientName||'—'; }
  function treatment(id){ return id?(state.patients||[]).find(p=>p.id===id)||null:null; }
  function opts(list,sel,empty){ return (empty!=null?`<option value="">${esc(empty)}</option>`:'')+list.map(v=>`<option value="${esc(v)}" ${v===sel?'selected':''}>${esc(v)}</option>`).join(''); }
  function optsAdd(list,sel,empty){
    const all=sel&&!list.includes(sel)?[...list,sel]:list;
    return opts(all,sel,empty)+'<option value="__add__">＋ Adicionar à lista…</option>';
  }

  const STATUS_CLS={'A solicitar':'b-gray','Solicitado':'b-blue','Em trânsito':'b-amber','Recebido':'b-green','Instalado':'b-green','Cancelado':'b-red'};
  const DL_CLS={'Atrasado':'b-red','No prazo':'b-blue','Entregue':'b-green','Sem previsão':'b-gray','—':'b-gray'};
  const chip=(txt,cls)=>`<span class="badge ${cls}">${esc(txt)}</span>`;

  /** Custo de componentes nos tratamentos com "usar componentes lançados" ligado. */
  function syncComponentCosts(){
    if(!C()) return 0;
    const m=C().costByPatient(ensureOrders()); let n=0;
    (state.patients||[]).forEach(p=>{
      if(!p.componentsFromOrders) return;
      const v=m[p.id]||0;
      if(Math.abs(Number(p.components||0)-v)>0.004){ p.components=v; n++; }
    });
    return n;
  }
  function componentsSumFor(patientId){ return C()?(C().costByPatient(ensureOrders())[patientId]||0):0; }
  function componentsCountFor(patientId){ return ensureOrders().filter(o=>o.patientId===patientId&&o.status!=='Cancelado').length; }

  /* ---------------- Página ---------------- */
  function renderComponents(){
    const box=document.getElementById('componentesBody');
    updateComponentsBadge();
    renderComponentsDash();
    if(!box) return;
    if(!C()){ box.innerHTML='<div class="empty">Módulo de componentes não carregou. Atualize a página.</div>'; return; }
    const u=ui();
    const tabs=`<div class="view-toggle comp-tabs" role="tablist">
      <button type="button" class="view-tab ${u.tab==='lista'?'active':''}" onclick="setComponentsTab('lista')">Pedidos</button>
      <button type="button" class="view-tab ${u.tab==='painel'?'active':''}" onclick="setComponentsTab('painel')">Painel</button></div>`;
    if(u.tab==='painel'){ box.innerHTML=tabs+'<div id="compPanelBox"></div>'; renderComponentsPanel(); return; }
    const L=lists(), f=u.f;
    const people=[...new Set(ensureOrders().map(o=>o.personId).filter(Boolean))].map(id=>personById(id)).filter(Boolean).sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
    box.innerHTML=tabs+`
      <div class="toolbar comp-filters">
        <input class="input" id="compQ" type="search" placeholder="Paciente, referência, descrição…" value="${esc(f.q||'')}" oninput="setComponentsFilter('q',this.value)" autocomplete="off">
        <select class="select" onchange="setComponentsFilter('clinicId',this.value)"><option value="">Todas as clínicas</option>${clinicOptions(f.clinicId||'')}</select>
        <select class="select" onchange="setComponentsFilter('personId',this.value)"><option value="">Todos os pacientes</option>${people.map(p=>`<option value="${esc(p.id)}" ${p.id===f.personId?'selected':''}>${esc(p.name)}</option>`).join('')}</select>
        <select class="select" onchange="setComponentsFilter('status',this.value)">${opts(C().STATUSES,f.status||'','Todos os status')}</select>
        <select class="select" onchange="setComponentsFilter('priority',this.value)">${opts(C().PRIORITIES,f.priority||'','Toda prioridade')}</select>
        <select class="select" onchange="setComponentsFilter('manufacturer',this.value)">${opts(L.manufacturers,f.manufacturer||'','Todos os fabricantes')}</select>
        <select class="select" onchange="setComponentsFilter('type',this.value)">${opts(L.types,f.type||'','Todos os tipos')}</select>
        <label class="comp-date">De <input class="input" type="date" value="${esc(f.from||'')}" onchange="setComponentsFilter('from',this.value)"></label>
        <label class="comp-date">Até <input class="input" type="date" value="${esc(f.to||'')}" onchange="setComponentsFilter('to',this.value)"></label>
        <label class="check-inline"><input type="checkbox" ${f.lateOnly?'checked':''} onchange="setComponentsFilter('lateOnly',this.checked)"> Só atrasados</label>
        <label class="check-inline"><input type="checkbox" ${f.openOnly?'checked':''} onchange="setComponentsFilter('openOnly',this.checked)"> Só em aberto</label>
        <button type="button" class="btn small" onclick="clearComponentsFilter()">Limpar filtros</button>
      </div>
      <div id="compListBox"></div>`;
    renderComponentsList();
  }

  function filtered(){
    const u=ui();
    return C().sortByDeadline(C().filterOrders(ensureOrders(),u.f,today(),{nameOf:personName}),today());
  }

  function componentCell(o,warn){
    const bits=[o.manufacturer,[o.connection,o.antiRotational===true?'AR':o.antiRotational===false?'rotacional':''].filter(Boolean).join(' '),o.ref?`ref ${o.ref}`:'',o.diameter!==''&&o.diameter!=null?`Ø ${o.diameter}`:'',o.transmucosal!==''&&o.transmucosal!=null?`TM ${o.transmucosal}`:''].filter(Boolean);
    const w=(warn||[]).filter(x=>x.level!=='info');
    const single=C().isSingleUse(o)?' <span class="badge b-purple" title="Proibido reprocessar">uso único</span>':'';
    return `<strong>${esc(o.type||'—')}</strong>${single}${w.length?` <span class="comp-warn" title="${esc(w.map(x=>x.msg).join('\n'))}">⚠</span>`:''}
      <span class="cell-sub">${esc(bits.join(' · '))}</span>${o.description?`<span class="cell-sub">${esc(o.description)}</span>`:''}`;
  }
  function deadlineCell(o,T){
    const d=C().deadlineStatus(o,T);
    const late=C().daysLate(o,T);
    return `${chip(late?`Atrasado ${late}d`:d,DL_CLS[d])}<span class="cell-sub">${o.receivedAt?'receb. '+fmtDate(o.receivedAt):o.expectedAt?'prev. '+fmtDate(o.expectedAt):''}</span>`;
  }
  function quickSelect(o){
    const next=C().STATUSES.filter(s=>s!==o.status);
    return `<select class="select small comp-quick" aria-label="Mudar status" onchange="componentQuickStatus('${esc(o.id)}',this.value);this.value=''"><option value="">Mudar status…</option>${next.map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join('')}</select>`;
  }

  function renderComponentsList(){
    const box=document.getElementById('compListBox'); if(!box) return;
    const T=today();
    const list=filtered();
    const warn=C().warningsById(ensureOrders());
    const s=C().summary(list,T);
    const all=ensureOrders().length;
    if(!all){
      box.innerHTML=`<div class="card"><div class="empty">Nenhum componente lançado ainda. Use <strong>＋ Novo componente</strong> ou <strong>⇪ Importar planilha</strong> para trazer a planilha atual.</div></div>`;
      return;
    }
    box.innerHTML=`<div class="card"><div class="table-wrap"><table class="comp-table">
      <thead><tr><th>Solic.</th><th>Paciente</th><th>Dente</th><th>Componente</th><th>Qtd</th><th>Total</th><th>Fornecedor</th><th>Prazo</th><th>Status</th><th></th></tr></thead>
      <tbody>${list.map(o=>{
        const t=treatment(o.patientId);
        return `<tr class="${o.status==='Cancelado'?'comp-cancel':''}">
          ${td('Solic.',fmtDate(o.requestedAt||o.createdAt))}
          ${td('Paciente',`<strong>${esc(personName(o))}</strong><span class="cell-sub">${esc(clinic(o.clinicId).name)}${t?' · '+esc(patientProcedureLabel(t)):''}</span>`)}
          ${td('Dente',esc(C().teethLabel(o.teeth)))}
          ${td('Componente',componentCell(o,warn[o.id]))}
          ${td('Qtd',String(o.qty||0))}
          ${td('Total',`<strong>${brl.format(C().total(o))}</strong><span class="cell-sub">${brl.format(Number(o.unitPrice)||0)} un.</span>`)}
          ${td('Fornecedor',esc(o.supplier||'—'))}
          ${td('Prazo',deadlineCell(o,T))}
          ${td('Status',`${chip(o.status,STATUS_CLS[o.status]||'b-gray')}${o.priority&&o.priority!=='Normal'?' '+chip(o.priority,o.priority==='Urgente'?'b-red':'b-blue'):''}`)}
          <td class="actions-cell"><div class="row-actions">${quickSelect(o)}<button type="button" class="btn small" onclick="openComponentOrderModal('${esc(o.id)}')">Editar</button></div></td>
        </tr>`;}).join('')||'<tr><td colspan="10"><div class="empty">Nenhum componente com esses filtros.</div></td></tr>'}</tbody>
      <tfoot><tr><td colspan="10" class="comp-foot">${list.length} de ${all} itens · <strong>${s.items}</strong> ativos · <strong>${s.pieces}</strong> peças · <strong>${brl.format(s.value)}</strong>${s.late.items?` · <span class="comp-late">${s.late.items} atrasado(s)</span>`:''}</td></tr></tfoot>
    </table></div></div>`;
  }

  function breakdownTable(title,rows){
    return `<div class="card comp-break"><h4>${esc(title)}</h4><div class="table-wrap"><table>
      <thead><tr><th>${esc(title.replace(/^Por /,''))}</th><th>Itens</th><th>Peças</th><th>Valor</th></tr></thead>
      <tbody>${rows.map(r=>`<tr>${td('Item',esc(r.key))}${td('Itens',String(r.items))}${td('Peças',String(r.pieces))}${td('Valor',brl.format(r.value))}</tr>`).join('')||'<tr><td colspan="4"><div class="empty">—</div></td></tr>'}</tbody></table></div></div>`;
  }
  function renderComponentsPanel(){
    const box=document.getElementById('compPanelBox'); if(!box) return;
    const u=ui();
    const list=C().filterOrders(ensureOrders(),{clinicId:u.f.clinicId||''},today());
    const s=C().summary(list,today());
    const kpi=(label,val,sub,cls='')=>`<div class="kpi ${cls}"><div class="label">${label}</div><div class="value">${val}</div>${sub?`<div class="delta">${sub}</div>`:''}</div>`;
    box.innerHTML=`
      <div class="toolbar comp-filters"><select class="select" onchange="setComponentsFilter('clinicId',this.value)"><option value="">Todas as clínicas</option>${clinicOptions(u.f.clinicId||'')}</select>
        <span class="cell-sub">Calculado a partir dos registros (cancelados ficam fora dos totais).</span></div>
      <div class="grid kpi-grid comp-kpis">
        ${kpi('Itens registrados',s.items)}
        ${kpi('Peças',s.pieces)}
        ${kpi('Pacientes envolvidos',s.patients)}
        ${kpi('Valor total',brl.format(s.value))}
        ${kpi('Pendentes de entrega',s.pending.items,brl.format(s.pending.value))}
        ${kpi('Atrasados',s.late.items,brl.format(s.late.value),s.late.items?'kpi-warn':'')}
        ${kpi('Urgentes em aberto',s.urgentOpen.items,brl.format(s.urgentOpen.value),s.urgentOpen.items?'kpi-warn':'')}
        ${kpi('Valor já recebido',brl.format(s.received.value),`${s.received.items} itens`)}
      </div>
      <div class="grid comp-breaks">
        ${breakdownTable('Por status',s.byStatus)}
        ${breakdownTable('Por situação do prazo',s.byDeadline)}
        ${breakdownTable('Por prioridade',s.byPriority)}
        ${breakdownTable('Por fabricante',s.byManufacturer)}
        ${breakdownTable('Por tipo',s.byType)}
      </div>`;
  }

  function renderComponentsDash(){
    const box=document.getElementById('compDashCard'); if(!box||!C()) return;
    const orders=ensureOrders();
    const blk=document.getElementById('compDashBlock');
    if(blk) blk.hidden=!orders.length;
    if(!orders.length){ box.innerHTML=''; return; }
    const T=today(), s=C().summary(orders,T);
    const late=C().sortByDeadline(C().filterOrders(orders,{lateOnly:true},T),T).slice(0,5);
    const urgent=C().filterOrders(orders,{priority:'Urgente',openOnly:true},T).filter(o=>C().deadlineStatus(o,T)!=='Atrasado').slice(0,3);
    const item=o=>`<li><strong>${esc(personName(o))}</strong> · ${esc(o.type)}${o.manufacturer?` ${esc(o.manufacturer)}`:''} · ${deadlineCell(o,T)}</li>`;
    box.innerHTML=`<div class="grid kpi-grid draw-kpis">
        <div class="kpi ${s.late.items?'kpi-warn':''}"><div class="label">Atrasados</div><div class="value">${s.late.items}</div><div class="delta">${brl.format(s.late.value)}</div></div>
        <div class="kpi ${s.urgentOpen.items?'kpi-warn':''}"><div class="label">Urgentes em aberto</div><div class="value">${s.urgentOpen.items}</div><div class="delta">${brl.format(s.urgentOpen.value)}</div></div>
        <div class="kpi"><div class="label">Pendentes de entrega</div><div class="value">${s.pending.items}</div><div class="delta">${brl.format(s.pending.value)}</div></div>
      </div>
      ${late.length||urgent.length?`<ul class="comp-dash-list">${late.map(item).join('')}${urgent.map(item).join('')}</ul>`:'<p class="cell-sub">Nenhum componente atrasado.</p>'}
      <div class="row-actions" style="margin-top:8px"><button type="button" class="btn small" onclick="openComponentsFiltered({lateOnly:true})">Ver atrasados</button><button type="button" class="btn small" onclick="openComponentsFiltered({priority:'Urgente',openOnly:true})">Ver urgentes</button></div>`;
  }
  function updateComponentsBadge(){
    const b=document.getElementById('badgeComponentes'); if(!b||!C()) return;
    const n=C().filterOrders(ensureOrders(),{lateOnly:true},today()).length;
    b.textContent=String(n); b.hidden=!n;
  }

  function setComponentsTab(tab){ ui().tab=tab; saveUi(); renderComponents(); }
  let qTimer=null;
  function setComponentsFilter(key,val){
    const u=ui(); u.f[key]=val; saveUi();
    if(key==='q'){ clearTimeout(qTimer); qTimer=setTimeout(renderComponentsList,150); return; }
    if(u.tab==='painel') renderComponentsPanel(); else renderComponents();
  }
  function clearComponentsFilter(){ ui().f={openOnly:false,lateOnly:false,q:''}; saveUi(); renderComponents(); }
  function openComponentsFiltered(f){ const u=ui(); u.tab='lista'; u.f={openOnly:false,lateOnly:false,q:'',...f}; saveUi(); go('componentes'); renderComponents(); }

  /* ---------------- Formulário ---------------- */
  function peopleOfClinic(clinicId){
    return (state.people||[]).filter(pe=>!clinicId||pe.clinicId===clinicId).slice().sort((a,b)=>String(a.name).localeCompare(String(b.name),'pt-BR'));
  }
  function personOpts(clinicId,sel){
    return '<option value="">— selecionar paciente —</option>'+peopleOfClinic(clinicId).map(pe=>`<option value="${esc(pe.id)}" ${pe.id===sel?'selected':''}>${esc(pe.name)}</option>`).join('')+'<option value="__new__">＋ Novo cadastro rápido…</option>';
  }
  function treatmentOpts(personId,sel){
    const cases=personId?(state.patients||[]).filter(p=>p.personId===personId):[];
    return '<option value="">— sem tratamento —</option>'+cases.map(p=>`<option value="${esc(p.id)}" ${p.id===sel?'selected':''}>${esc(patientProcedureLabel(p))} · ${fmtDate(p.date)}${p.progress==='Orçamento'?' (orçamento)':''}</option>`).join('');
  }

  function openComponentOrderModal(id,preset){
    if(!C()) return toast('Módulo de componentes não carregou.');
    const L=lists();
    const prev=id?ensureOrders().find(o=>o.id===id):null;
    const P=preset||{};
    const o=prev?{...prev}:{
      id:uid(),caseId:P.caseId||uid(),clinicId:P.clinicId||'',personId:P.personId||'',patientId:P.patientId||'',
      teeth:P.teeth||[],implantBrand:P.implantBrand||'',requestedAt:P.requestedAt||today(),supplier:P.supplier||'',
      status:P.status||'A solicitar',priority:P.priority||'Normal',expectedAt:P.expectedAt||'',qty:1,unitPrice:0,
      manufacturer:P.manufacturer||'',connection:P.connection||'',antiRotational:null
    };
    window.__compEdit={id:prev?prev.id:'',draftId:o.id,caseId:o.caseId,prev};
    const ar=o.antiRotational===true?'AR':o.antiRotational===false?'ROT':'';
    openModal(prev?'Editar componente':'Novo componente',`
      <div class="form-grid comp-form">
        <div class="field"><label>Clínica</label><select class="select" id="coClinic" onchange="compFormClinicChanged()"><option value="">— selecionar —</option>${clinicOptions(o.clinicId)}</select></div>
        <div class="field"><label>Paciente (cadastro)</label><select class="select" id="coPerson" onchange="compFormPersonChanged()">${personOpts(o.clinicId,o.personId)}</select>
          <input class="input" id="coNewName" placeholder="Nome completo do novo paciente" hidden style="margin-top:6px"></div>
        <div class="field"><label>Tratamento (soma o custo)</label><select class="select" id="coTreatment">${treatmentOpts(o.personId,o.patientId)}</select></div>
        <div class="field"><label>Dente(s) FDI</label><input class="input" id="coTeeth" value="${esc((o.teeth||[]).join(', '))}" placeholder="Ex.: 11, 21 — ou “arcada”"><small class="field-hint">Vários dentes separados por vírgula. “Arcada” = ${esc(C().MULTI_TEETH)}.</small></div>
        <div class="field"><label>Marca do implante do caso</label><select class="select" id="coImplantBrand" onchange="compFormRefreshWarnings()">${opts(L.manufacturers,o.implantBrand||'','— usar a do item Implante —')}</select></div>
        <div class="field"><label>Data da solicitação</label><input class="input" type="date" id="coRequested" value="${esc(o.requestedAt||'')}"></div>
        <div class="field"><label>Tipo de componente</label><select class="select" id="coType" onchange="compListPick(this,'types');compFormRefreshWarnings()">${optsAdd(L.types,o.type||'','— selecionar —')}</select></div>
        <div class="field"><label>Fabricante</label><select class="select" id="coManufacturer" onchange="compListPick(this,'manufacturers');compFormRefreshWarnings()">${optsAdd(L.manufacturers,o.manufacturer||'','— selecionar —')}</select></div>
        <div class="field"><label>Conexão / Plataforma</label><select class="select" id="coConnection" onchange="compListPick(this,'connections')">${optsAdd(L.connections,o.connection||'','—')}</select></div>
        <div class="field"><label>Antirrotacional?</label><select class="select" id="coAR"><option value="">—</option><option value="AR" ${ar==='AR'?'selected':''}>Antirrotacional (AR)</option><option value="ROT" ${ar==='ROT'?'selected':''}>Rotacional</option></select></div>
        <div class="field"><label>Referência (código)</label><input class="input" id="coRef" value="${esc(o.ref||'')}" placeholder="Código do fabricante"></div>
        <div class="field"><label>Descrição</label><input class="input" id="coDesc" value="${esc(o.description||'')}"></div>
        <div class="field"><label>Ø (mm)</label><input class="input" type="number" step="0.1" min="0" id="coDiam" value="${esc(o.diameter??'')}"></div>
        <div class="field"><label>Transmucoso (mm)</label><input class="input" type="number" step="0.1" min="0" id="coTM" value="${esc(o.transmucosal??'')}"></div>
        <div class="field"><label>Qtd</label><input class="input" type="number" step="1" min="1" id="coQty" value="${esc(o.qty||1)}" oninput="compFormTotal()"></div>
        <div class="field"><label>Valor unitário (R$)</label><input class="input" type="number" step="0.01" min="0" id="coUnit" value="${esc(o.unitPrice||0)}" oninput="compFormTotal()"></div>
        <div class="field"><label>Total</label><div class="input comp-total" id="coTotal">${brl.format(C().total(o))}</div></div>
        <div class="field"><label>Fornecedor</label><select class="select" id="coSupplier" onchange="compListPick(this,'suppliers')">${optsAdd(L.suppliers,o.supplier||'','—')}</select></div>
        <div class="field"><label>Status</label><select class="select" id="coStatus">${opts(C().STATUSES,o.status)}</select></div>
        <div class="field"><label>Prioridade</label><select class="select" id="coPriority">${opts(C().PRIORITIES,o.priority||'Normal')}</select></div>
        <div class="field"><label>Prev. entrega</label><input class="input" type="date" id="coExpected" value="${esc(o.expectedAt||'')}"></div>
        <div class="field"><label>Recebido em</label><input class="input" type="date" id="coReceived" value="${esc(o.receivedAt||'')}"><small class="field-hint">Preenchido sozinho ao marcar Recebido.</small></div>
        <div class="field full"><label>Obs.</label><input class="input" id="coNotes" value="${esc(o.notes||'')}"></div>
        <div class="field full" id="coWarn"></div>
        <div class="field full" id="coCompatBox" hidden><label class="check-inline"><input type="checkbox" id="coCompat" ${o.compatConfirmed?'checked':''}> Dentista e laboratório concordam com o componente compatível (ciente de que pode afetar a garantia do implante)</label></div>
        ${prev&&(prev.statusHistory||[]).length?`<div class="field full"><label>Histórico de status</label><ul class="comp-history">${prev.statusHistory.slice().reverse().map(h=>`<li>${fmtDate(h.at)} · ${esc(h.from||'—')} → <strong>${esc(h.to)}</strong>${h.by?` · ${esc(h.by)}`:''}</li>`).join('')}</ul></div>`:''}
        <div class="field full"><button type="button" class="btn" onclick="saveComponentOrder(true)">Salvar e adicionar outro item ao caso</button>
          <small class="field-hint">Repete clínica, paciente, tratamento, dentes, marca do implante, data e fornecedor.</small></div>
      </div>`,()=>saveComponentOrder(false));
    document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
    compFormRefreshWarnings();
  }
  function compFormClinicChanged(){
    const c=document.getElementById('coClinic')?.value||'';
    const ps=document.getElementById('coPerson'); if(ps) ps.innerHTML=personOpts(c,'');
    compFormPersonChanged();
  }
  function compFormPersonChanged(){
    const v=document.getElementById('coPerson')?.value||'';
    const nn=document.getElementById('coNewName'); if(nn) nn.hidden=v!=='__new__';
    const ts=document.getElementById('coTreatment'); if(ts) ts.innerHTML=treatmentOpts(v==='__new__'?'':v,'');
    compFormRefreshWarnings();
  }
  function compFormTotal(){
    const q=Number(document.getElementById('coQty')?.value)||0, u=Number(document.getElementById('coUnit')?.value)||0;
    const el=document.getElementById('coTotal'); if(el) el.textContent=brl.format(Math.round(q*u*100)/100);
  }
  /** "＋ Adicionar à lista…": pede o nome, avisa se já existe parecido e acrescenta à lista. */
  function compListPick(sel,key){
    if(sel.value!=='__add__') return;
    const L=lists();
    const raw=C().cleanText(window.prompt('Novo item para a lista:')||'');
    if(!raw){ sel.value=''; return; }
    const sim=C().similarIn(raw,L[key]);
    if(sim.length&&window.confirm(`Já existe parecido: ${sim.join(', ')}.\nUsar "${sim[0]}"? (Cancelar = criar "${raw}")`)){ sel.innerHTML=optsAdd(L[key],sim[0],'—'); return; }
    if(!L[key].some(x=>C().normKey(x)===C().normKey(raw))){ L[key].push(raw); state.settings.componentLists=L; }
    sel.innerHTML=optsAdd(L[key],raw,'—');
  }
  function formDraft(){
    const g=id=>document.getElementById(id)?.value??'';
    const E=window.__compEdit||{};
    const ar=g('coAR');
    return {
      ...(E.prev||{}),
      id:E.draftId,caseId:E.caseId,
      clinicId:g('coClinic'),personId:g('coPerson')==='__new__'?'__new__':g('coPerson'),patientId:g('coTreatment'),
      teeth:C().parseTeeth(g('coTeeth')),implantBrand:g('coImplantBrand'),requestedAt:g('coRequested'),
      type:g('coType')==='__add__'?'':g('coType'),manufacturer:g('coManufacturer')==='__add__'?'':g('coManufacturer'),
      connection:g('coConnection')==='__add__'?'':g('coConnection'),antiRotational:ar==='AR'?true:ar==='ROT'?false:null,
      ref:C().cleanText(g('coRef')),description:C().cleanText(g('coDesc')),
      diameter:g('coDiam')===''?'':Number(g('coDiam')),transmucosal:g('coTM')===''?'':Number(g('coTM')),
      qty:Math.max(1,Math.round(Number(g('coQty'))||1)),unitPrice:Math.round((Number(g('coUnit'))||0)*100)/100,
      supplier:g('coSupplier')==='__add__'?'':g('coSupplier'),status:g('coStatus'),priority:g('coPriority'),
      expectedAt:g('coExpected'),receivedAt:g('coReceived'),notes:C().cleanText(g('coNotes')),
      compatConfirmed:!!document.getElementById('coCompat')?.checked
    };
  }
  function caseWarnings(d){
    const others=ensureOrders().filter(o=>o.id!==d.id&&C().sameCase(o,d));
    // a marca do implante vale para o caso todo
    const items=[...others.map(o=>d.implantBrand?{...o,implantBrand:d.implantBrand}:o),d];
    return C().validateCase(items).filter(w=>w.ids.includes(d.id)||w.code==='scan-tibase');
  }
  function compFormRefreshWarnings(){
    if(!document.getElementById('coWarn')) return;
    const d=formDraft();
    const ws=caseWarnings({...d,compatConfirmed:false});
    const box=document.getElementById('coWarn');
    box.innerHTML=ws.filter(w=>w.code!=='compat-confirm').map(w=>`<div class="comp-alert ${w.level}">${w.level==='info'?'ℹ':'⚠'} ${esc(w.msg)}</div>`).join('')
      +ws.filter(w=>w.code==='compat-confirm').map(w=>`<div class="comp-alert confirm">⚠ ${esc(w.msg)}</div>`).join('');
    const cb=document.getElementById('coCompatBox'); if(cb) cb.hidden=!ws.some(w=>w.code==='compat-confirm');
  }

  function saveComponentOrder(addAnother){
    const E=window.__compEdit||{};
    const d=formDraft();
    if(!d.clinicId) return toast('Selecione a clínica.');
    if(!d.personId) return toast('Selecione o paciente.');
    if(!d.type) return toast('Selecione o tipo de componente.');
    if(d.personId==='__new__'){
      const name=C().cleanText(document.getElementById('coNewName')?.value);
      if(!name) return toast('Informe o nome do novo paciente.');
      const sameName=(state.people||[]).find(pe=>pe.clinicId===d.clinicId&&C().normKey(pe.name)===C().normKey(name));
      if(sameName) d.personId=sameName.id;
      else{
        const pe=emptyPerson({name,clinicId:d.clinicId,vinculo:d.clinicId==='particular'?'Particular':'Parceira'});
        state.people.unshift(pe); d.personId=pe.id;
      }
    }
    const ws=caseWarnings(d);
    if(ws.some(w=>w.code==='compat-confirm')) return toast('Confirme que dentista e laboratório concordam com o componente compatível.');
    const typedReceived=d.receivedAt, typedExpected=d.expectedAt;
    const by=who();
    let o={...d,patientName:personById(d.personId)?.name||'',updatedAt:today()};
    if(!E.prev){
      o={...o,createdAt:today(),status:'A solicitar',receivedAt:'',installedAt:'',statusHistory:[{from:'',to:'A solicitar',at:today(),by}]};
      if(d.status!=='A solicitar') o=C().transition(o,d.status,{date:today(),by});
    }else if(E.prev.status!==d.status){
      o=C().transition({...o,status:E.prev.status,receivedAt:E.prev.receivedAt||'',installedAt:E.prev.installedAt||'',statusHistory:E.prev.statusHistory||[]},d.status,{date:today(),by});
    }
    o.expectedAt=typedExpected||'';
    if(o.status==='Recebido'||o.status==='Instalado'){ if(typedReceived) o.receivedAt=typedReceived; }
    else o.receivedAt='';
    if(!o.compatConfirmed) delete o.compatConfirmed;
    const orders=ensureOrders();
    if(E.prev){ const i=orders.findIndex(x=>x.id===E.prev.id); if(i>=0) orders[i]=o; else orders.unshift(o); }
    else orders.unshift(o);
    // marca do implante vale para todos os itens do caso
    if(d.implantBrand) orders.forEach(x=>{ if(x.id!==o.id&&C().sameCase(x,o)) x.implantBrand=d.implantBrand; });
    syncComponentCosts();
    save();
    if(addAnother){
      openComponentOrderModal('',{caseId:o.caseId,clinicId:o.clinicId,personId:o.personId,patientId:o.patientId,teeth:o.teeth,implantBrand:o.implantBrand,requestedAt:o.requestedAt,supplier:o.supplier,priority:o.priority,manufacturer:o.manufacturer,connection:o.connection});
      renderAll(); toast('Item salvo. Adicione o próximo do mesmo caso.');
      return;
    }
    closeModal(); renderAll(); toast('Componente salvo.');
  }

  /* ---------------- Ações rápidas ---------------- */
  function applyStatus(id,to,extra){
    const orders=ensureOrders();
    const i=orders.findIndex(o=>o.id===id); if(i<0) return;
    orders[i]={...C().transition(orders[i],to,{date:(extra&&extra.date)||today(),by:who(),expectedAt:extra&&extra.expectedAt}),updatedAt:today()};
    syncComponentCosts(); save(); renderAll();
    toast(`Status: ${to}.`);
  }
  function componentQuickStatus(id,to){
    if(!to) return;
    const o=ensureOrders().find(x=>x.id===id); if(!o) return;
    if(to==='Solicitado'||to==='Em trânsito'){
      openModal(to==='Solicitado'?'Marcar como solicitado':'Marcar em trânsito',`
        <div class="form-grid">
          <div class="field"><label>Prev. entrega</label><input class="input" type="date" id="qsExpected" value="${esc(o.expectedAt||'')}"><small class="field-hint">Sem data = “Sem previsão”.</small></div>
          <div class="field"><label>${to==='Solicitado'?'Data do pedido':'Data'}</label><input class="input" type="date" id="qsDate" value="${today()}"></div>
        </div>`,()=>{ const exp=document.getElementById('qsExpected').value; const dt=document.getElementById('qsDate').value||today(); closeModal(); applyStatus(id,to,{expectedAt:exp,date:dt}); });
      return;
    }
    if(to==='Cancelado'&&!window.confirm('Cancelar este item? Ele continua na lista e no histórico, fora dos totais.')) return;
    applyStatus(id,to);
  }

  /* ---------------- Listas ---------------- */
  function openComponentListsModal(){
    const L=lists();
    const area=(id,label,arr,hint)=>`<div class="field full"><label>${label}</label><textarea class="input" id="${id}" rows="5">${esc(arr.join('\n'))}</textarea><small class="field-hint">${hint}</small></div>`;
    openModal('Listas de componentes',`<div class="form-grid">
      ${area('clSuppliers','Fornecedores',L.suppliers,'Um por linha. Nomes parecidos (ex.: “SIN” e “S.I.N.”) são unificados na importação.')}
      ${area('clManufacturers','Fabricantes',L.manufacturers,'Um por linha.')}
      ${area('clConnections','Conexões / plataformas',L.connections,'Um por linha.')}
      ${area('clTypes','Tipos de componente',L.types,'Um por linha.')}
      <p class="field-hint full">Tirar um nome da lista não altera os componentes já lançados.</p></div>`,()=>{
      const read=id=>String(document.getElementById(id).value||'').split('\n').map(C().cleanText).filter(Boolean);
      ensureSettings();
      const old=state.settings.componentLists||{};
      // ensureLists repõe os padrões; aqui a lista vale como o usuário deixou
      const uniq=arr=>{ const seen=new Set(); return arr.filter(x=>{ const k=C().normKey(x); if(seen.has(k)) return false; seen.add(k); return true; }); };
      state.settings.componentLists={...old,suppliers:uniq(read('clSuppliers')),manufacturers:uniq(read('clManufacturers')),connections:uniq(read('clConnections')),types:uniq(read('clTypes')),customized:true};
      save(); closeModal(); renderAll(); toast('Listas salvas.');
    });
  }

  /* ---------------- Ficha do paciente / tratamento ---------------- */
  function personComponentsHtml(personId){
    if(!C()) return '';
    const T=today();
    const list=C().sortByDeadline(ensureOrders().filter(o=>o.personId===personId),T);
    const pe=personById(personId);
    const add=`<div class="form-actions" style="margin-top:10px"><button type="button" class="btn primary" onclick="closeModal();openComponentOrderModal('',{clinicId:'${esc(pe?.clinicId||'')}',personId:'${esc(personId)}'})">＋ Componente</button></div>`;
    if(!list.length) return `<div class="empty">Nenhum componente lançado para este paciente.</div>${add}`;
    const warn=C().warningsById(ensureOrders());
    const s=C().summary(list,T);
    return `<div class="table-wrap"><table><thead><tr><th>Componente</th><th>Dente</th><th>Total</th><th>Prazo</th><th>Status</th><th></th></tr></thead><tbody>
      ${list.map(o=>`<tr class="${o.status==='Cancelado'?'comp-cancel':''}">${td('Componente',componentCell(o,warn[o.id]))}${td('Dente',esc(C().teethLabel(o.teeth)))}${td('Total',brl.format(C().total(o)))}${td('Prazo',deadlineCell(o,T))}${td('Status',chip(o.status,STATUS_CLS[o.status]||'b-gray'))}
        <td class="actions-cell"><div class="row-actions"><button type="button" class="btn small" onclick="closeModal();openComponentOrderModal('${esc(o.id)}')">Editar</button></div></td></tr>`).join('')}
      </tbody></table></div>
      <p class="cell-sub" style="margin-top:8px">${s.items} itens · ${s.pieces} peças · ${brl.format(s.value)} · recebidos/instalados ${brl.format(s.received.value)}</p>${add}`;
  }
  /** Linha no formulário de tratamento: total dos componentes ligados + opção de usar como custo. */
  function treatmentComponentsField(p){
    if(!p||!p.id||!C()) return '';
    const sum=componentsSumFor(p.id), n=componentsCountFor(p.id);
    return `<div class="field full comp-treat"><label class="check-inline"><input type="checkbox" id="fCompFromOrders" ${p.componentsFromOrders?'checked':''} data-sum="${sum}" onchange="toggleComponentsFromOrders(this)"> Usar componentes lançados como custo de componentes</label>
      <small class="field-hint">${n?`${n} componente(s) ligado(s) a este tratamento · Recebidos/Instalados: <strong>${brl.format(sum)}</strong>`:'Nenhum componente ligado a este tratamento ainda (Componentes → escolha o tratamento no item).'} Ligado, o custo passa a ser essa soma e se atualiza sozinho; desligado, vale o valor digitado.</small></div>`;
  }
  function toggleComponentsFromOrders(el){
    const comp=document.getElementById('fComponents'); if(!comp) return;
    if(el.checked){ comp.dataset.typed=comp.value; comp.value=String(Number(el.dataset.sum)||0); comp.readOnly=true; }
    else{ if(comp.dataset.typed!=null) comp.value=comp.dataset.typed; comp.readOnly=false; }
  }
  function applyComponentsFieldLock(){
    const cb=document.getElementById('fCompFromOrders');
    if(cb&&cb.checked) toggleComponentsFromOrders(cb);
  }

  /* ---------------- Importação da planilha ---------------- */
  function bestSheet(sheets){
    let best=null;
    sheets.forEach(sh=>{
      const aoa=sh.aoa||[];
      for(let r=0;r<Math.min(aoa.length,25);r++){
        const n=Object.keys(C().guessMapping(aoa[r]||[])).length;
        const bonus=/solicita/i.test(sh.name)?0.5:0;
        if(n>=3&&(!best||n+bonus>best.score)) best={name:sh.name,headerRow:r,score:n+bonus};
      }
    });
    return best;
  }
  function openComponentImportModal(){
    if(!C()) return toast('Módulo de componentes não carregou.');
    window.__compImport={step:1};
    openModal('Importar planilha de componentes',`<div id="compImportBody"></div>`,()=>compImportNext());
    document.getElementById('modalRoot')?.querySelector('.modal')?.classList.add('modal-wide');
    renderCompImport();
  }
  function renderCompImport(){
    const W=window.__compImport, box=document.getElementById('compImportBody'); if(!W||!box) return;
    const btn=document.getElementById('modalSave');
    if(W.step===1){
      if(btn){ btn.textContent='Continuar'; btn.disabled=!W.sheets; }
      box.innerHTML=`<div class="form-grid">
        <div class="field full"><label>Planilha (XLSX ou CSV)</label><input class="input" type="file" id="ciFile" accept=".xlsx,.xls,.csv" onchange="compImportFile(this.files[0])">
          <small class="field-hint">O arquivo é lido só neste aparelho: não fica salvo no servidor. Procura sozinho a aba “Solicitações” e a linha de títulos.</small></div>
        <div class="field"><label>Clínica quando a linha não informar</label><select class="select" id="ciClinic"><option value="">— nenhuma —</option>${clinicOptions(W.defaultClinic||'')}</select></div>
        ${W.sheets?`<div class="field"><label>Aba</label><select class="select" id="ciSheet" onchange="compImportSheet(this.value)">${W.sheets.map(s=>`<option ${s.name===W.sheet?'selected':''}>${esc(s.name)}</option>`).join('')}</select></div>
          <div class="field full"><p class="cell-sub">${esc(W.filename)} · aba “${esc(W.sheet)}” · títulos na linha ${W.headerRow+1} · ${W.rows.length} linhas abaixo.</p></div>`:''}
      </div>`;
    }else if(W.step===2){
      if(btn){ btn.textContent='Revisar linhas'; btn.disabled=false; }
      const labels={seq:'Nº',requestedAt:'Data solic.',patientName:'Paciente',teeth:'Dente',type:'Tipo de componente',manufacturer:'Fabricante',connection:'Conexão / Plataforma',ref:'Referência',description:'Descrição',diameter:'Ø (mm)',transmucosal:'Transmucoso (mm)',qty:'Qtd',unitPrice:'Valor unitário',total:'Total',supplier:'Fornecedor',expectedAt:'Prev. entrega',receivedAt:'Recebido em',deadline:'Situação do prazo (calculada)',status:'Status',priority:'Prioridade',clinic:'Clínica',notes:'Obs.'};
      box.innerHTML=`<p class="field-hint">Confira de qual coluna vem cada campo. “Situação do prazo” e “Total” são recalculados pelo sistema.</p>
        <div class="form-grid">${C().IMPORT_FIELDS.map(([f])=>`<div class="field"><label>${esc(labels[f]||f)}</label><select class="select" data-ci-field="${f}"><option value="">— não usar —</option>${W.headers.map((h,i)=>`<option value="${i}" ${W.map[f]===i?'selected':''}>${esc(h||`Coluna ${i+1}`)}</option>`).join('')}</select></div>`).join('')}</div>`;
    }else if(W.step===3){
      if(btn){ btn.textContent=`Importar ${W.plan.filter(r=>r.ok&&!r.dup).length} itens`; btn.disabled=false; }
      box.innerHTML=compImportReviewHtml();
    }else{
      if(btn){ btn.textContent='Fechar'; btn.disabled=false; }
      box.innerHTML=W.reportHtml;
    }
  }
  async function compImportFile(file){
    const W=window.__compImport; if(!file||!W) return;
    W.defaultClinic=document.getElementById('ciClinic')?.value||'';
    try{
      const buf=await file.arrayBuffer();
      const wb=await ChevalierImport.readWorkbook(buf);
      W.filename=file.name; W.sheets=wb;
      const best=bestSheet(wb);
      if(!best){ W.sheets=null; renderCompImport(); return toast('Não encontrei a linha de títulos (Paciente, Tipo, Fabricante…).'); }
      compImportSheet(best.name,best.headerRow);
    }catch(e){ console.error(e); toast('Não consegui ler o arquivo: '+(e.message||e)); }
  }
  function compImportSheet(name,headerRow){
    const W=window.__compImport;
    W.defaultClinic=document.getElementById('ciClinic')?.value||W.defaultClinic||'';
    const sh=W.sheets.find(s=>s.name===name)||W.sheets[0];
    let hr=headerRow;
    if(hr==null){ const b=bestSheet([sh]); hr=b?b.headerRow:0; }
    W.sheet=sh.name; W.headerRow=hr;
    W.headers=(sh.aoa[hr]||[]).map(h=>String(h??'').trim());
    W.rows=sh.aoa.slice(hr+1).map((r,i)=>({line:hr+2+i,cells:r||[]}));
    W.map=C().guessMapping(W.headers);
    renderCompImport();
  }
  function clinicFromText(t){
    const k=C().normKey(t); if(!k) return '';
    const c=(state.clinics||[]).find(c=>C().normKey(c.name)===k||C().normKey(c.id)===k||C().normKey(c.name).startsWith(k)||k.startsWith(C().normKey(c.id)));
    return c?c.id:'';
  }
  function matchPerson(name,clinicId){
    const key=personNameKey(name);
    const cand=(state.people||[]).filter(pe=>pe.clinicId===clinicId);
    const exact=cand.filter(pe=>personNameKey(pe.name)===key);
    if(exact.length===1) return {personId:exact[0].id,how:'exato'};
    if(exact.length>1) return {personId:'',how:'homônimos',options:exact};
    const score=window.ChevalierBatchReceive?.nameScore;
    if(score){
      const ranked=cand.map(pe=>({pe,s:score(name,pe.name)})).filter(x=>x.s>=0.9).sort((a,b)=>b.s-a.s);
      if(ranked.length===1||(ranked.length>1&&ranked[0].s-ranked[1].s>=0.15)) return {personId:ranked[0].pe.id,how:'parecido'};
      if(ranked.length) return {personId:'',how:'ambíguo',options:ranked.map(x=>x.pe)};
    }
    return {personId:'',how:'novo'};
  }
  function buildImportPlan(){
    const W=window.__compImport, L=lists();
    const plan=[]; let blank=0;
    W.rows.forEach(r=>{
      if(C().isBlankRow(r.cells,W.map)){ blank++; return; }
      const {draft,issues}=C().draftFromRow(r.cells,W.map,L);
      const clinicId=clinicFromText(draft.clinicText)||W.defaultClinic||'';
      if(!clinicId) issues.push({field:'clinic',level:'error',msg:draft.clinicText?`Clínica "${draft.clinicText}" não reconhecida`:'Linha sem clínica (escolha a clínica padrão no passo 1)'});
      plan.push({line:r.line,draft,issues,clinicId,ok:!issues.some(i=>i.level==='error')});
    });
    // um vínculo por paciente (nome + clínica)
    const groups=new Map();
    plan.filter(p=>p.ok).forEach(p=>{
      const k=p.clinicId+'|'+personNameKey(p.draft.patientName);
      if(!groups.has(k)) groups.set(k,{key:k,name:p.draft.patientName,clinicId:p.clinicId,rows:0,...matchPerson(p.draft.patientName,p.clinicId)});
      groups.get(k).rows++; p.groupKey=k;
    });
    W.plan=plan; W.blank=blank; W.groups=[...groups.values()];
    W.groups.forEach(g=>{ g.choice=g.personId||'__new__'; });
    // valores novos (fora das listas) e unificações
    const uni=new Map();
    plan.forEach(p=>p.issues.filter(i=>i.level==='unify'||i.level==='new').forEach(i=>{ const k=i.level+'|'+i.msg; uni.set(k,{...i,count:(uni.get(k)?.count||0)+1}); }));
    W.unify=[...uni.values()];
    markDuplicates();
  }
  function markDuplicates(){
    const W=window.__compImport;
    const sigs=new Set(ensureOrders().map(o=>C().mergeSignature(o)));
    const seen=new Set();
    W.plan.forEach(p=>{
      p.dup=false;
      if(!p.ok) return;
      const g=W.groups.find(x=>x.key===p.groupKey);
      const personId=g&&g.choice&&g.choice!=='__new__'&&g.choice!=='__skip__'?g.choice:'';
      const sig=C().mergeSignature({...p.draft,personId});
      if(personId&&sigs.has(sig)) p.dup=true;
      p.lineSig=sig+'|'+p.line;
      if(seen.has(sig+'|'+p.draft.seq+'|'+p.line)) p.dup=true; seen.add(sig+'|'+p.draft.seq+'|'+p.line);
    });
  }
  function compImportReviewHtml(){
    const W=window.__compImport;
    const ok=W.plan.filter(p=>p.ok), err=W.plan.filter(p=>!p.ok), dup=ok.filter(p=>p.dup);
    const skipGroups=new Set(W.groups.filter(g=>g.choice==='__skip__').map(g=>g.key));
    const toImport=ok.filter(p=>!p.dup&&!skipGroups.has(p.groupKey));
    const personSel=(g,i)=>{
      const cand=peopleOfClinic(g.clinicId);
      const first=(g.options||[]).map(pe=>pe.id);
      const ordered=[...cand.filter(pe=>first.includes(pe.id)),...cand.filter(pe=>!first.includes(pe.id))];
      return `<select class="select" onchange="compImportPerson(${i},this.value)">
        <option value="__new__" ${g.choice==='__new__'?'selected':''}>＋ Criar cadastro “${esc(g.name)}”</option>
        <option value="__skip__" ${g.choice==='__skip__'?'selected':''}>Não importar estas linhas</option>
        ${ordered.map(pe=>`<option value="${esc(pe.id)}" ${pe.id===g.choice?'selected':''}>${esc(pe.name)}</option>`).join('')}</select>`;
    };
    const howLbl={exato:'cadastro encontrado',parecido:'nome parecido — confira',homônimos:'homônimos — escolha',ambíguo:'vários parecidos — escolha',novo:'sem cadastro'};
    return `<div class="grid kpi-grid draw-kpis">
        <div class="kpi"><div class="label">Para importar</div><div class="value">${toImport.length}</div></div>
        <div class="kpi ${err.length?'kpi-warn':''}"><div class="label">Com erro (não entram)</div><div class="value">${err.length}</div></div>
        <div class="kpi"><div class="label">Já lançados / repetidos</div><div class="value">${dup.length}</div></div>
      </div>
      <p class="cell-sub">${W.plan.length+W.blank} linhas lidas · ${W.blank} vazias ignoradas.</p>
      <h4>Pacientes (${W.groups.length})</h4>
      <div class="table-wrap"><table><thead><tr><th>Na planilha</th><th>Clínica</th><th>Linhas</th><th>Cadastro no painel</th></tr></thead><tbody>
        ${W.groups.map((g,i)=>`<tr>${td('Na planilha',`<strong>${esc(g.name)}</strong><span class="cell-sub">${esc(howLbl[g.how]||'')}</span>`)}${td('Clínica',esc(clinic(g.clinicId).name))}${td('Linhas',String(g.rows))}${td('Cadastro',personSel(g,i))}</tr>`).join('')||'<tr><td colspan="4"><div class="empty">—</div></td></tr>'}
      </tbody></table></div>
      ${W.unify.length?`<h4>Unificações e valores novos</h4><ul class="comp-history">${W.unify.map(u=>`<li>${u.level==='new'?'＋ ':'↺ '}${esc(u.msg)}${u.level==='new'?' — entra na lista':''} <span class="cell-sub">(${u.count} linha${u.count>1?'s':''})</span></li>`).join('')}</ul>`:''}
      ${err.length?`<h4>Linhas com erro</h4><ul class="comp-history">${err.map(p=>`<li>Linha ${p.line}: ${esc(p.issues.filter(i=>i.level==='error').map(i=>i.msg).join('; '))}</li>`).join('')}</ul>`:''}
      <h4>Prévia</h4>
      <div class="table-wrap"><table><thead><tr><th>Linha</th><th>Paciente</th><th>Componente</th><th>Qtd</th><th>Total</th><th>Status</th><th>Prazo</th></tr></thead><tbody>
        ${W.plan.slice(0,300).map(p=>`<tr class="${!p.ok||p.dup||skipGroups.has(p.groupKey)?'comp-cancel':''}">${td('Linha',String(p.line))}${td('Paciente',esc(p.draft.patientName||'—'))}${td('Componente',`<strong>${esc(p.draft.type||'—')}</strong><span class="cell-sub">${esc([p.draft.manufacturer,p.draft.connection,p.draft.ref].filter(Boolean).join(' · '))}</span>`)}${td('Qtd',String(p.draft.qty))}${td('Total',brl.format(p.draft.qty*p.draft.unitPrice))}${td('Status',esc(p.draft.status)+(p.dup?' · já lançado':''))}${td('Prazo',esc(C().deadlineStatus(p.draft,today())))}</tr>`).join('')}
      </tbody></table></div>${W.plan.length>300?`<p class="cell-sub">Mostrando 300 de ${W.plan.length} linhas.</p>`:''}`;
  }
  function compImportPerson(i,val){
    const W=window.__compImport; W.groups[i].choice=val; markDuplicates();
    const sc=document.getElementById('compImportBody'); const y=sc?.closest('.modal-body')?.scrollTop;
    renderCompImport();
    if(y!=null) sc.closest('.modal-body').scrollTop=y;
  }
  function compImportNext(){
    const W=window.__compImport; if(!W) return;
    if(W.step===1){ if(!W.sheets) return toast('Escolha o arquivo.'); W.defaultClinic=document.getElementById('ciClinic')?.value||W.defaultClinic||''; W.step=2; return renderCompImport(); }
    if(W.step===2){
      const map={}; document.querySelectorAll('[data-ci-field]').forEach(s=>{ if(s.value!=='') map[s.dataset.ciField]=Number(s.value); });
      if(map.patientName==null) return toast('Escolha a coluna do Paciente.');
      W.map=map; buildImportPlan(); W.step=3; return renderCompImport();
    }
    if(W.step===3) return commitComponentImport();
    closeModal();
  }
  function commitComponentImport(){
    const W=window.__compImport, L=lists();
    const skip=new Set(W.groups.filter(g=>g.choice==='__skip__').map(g=>g.key));
    const personOf=new Map();
    let createdPeople=0;
    W.groups.forEach(g=>{
      if(g.choice==='__skip__') return;
      if(g.choice&&g.choice!=='__new__'){ personOf.set(g.key,g.choice); return; }
      const pe=emptyPerson({name:g.name,clinicId:g.clinicId,vinculo:g.clinicId==='particular'?'Particular':'Parceira'});
      state.people.unshift(pe); personOf.set(g.key,pe.id); createdPeople++;
    });
    const sigs=new Set(ensureOrders().map(o=>C().mergeSignature(o)));
    const caseIds=new Map();
    const added=[], skipped=[], errors=W.plan.filter(p=>!p.ok);
    const addToList=(key,val)=>{ if(val&&!L[key].some(x=>C().normKey(x)===C().normKey(val))) L[key].push(val); };
    W.plan.forEach(p=>{
      if(!p.ok) return;
      if(skip.has(p.groupKey)){ skipped.push({line:p.line,why:'paciente marcado para não importar'}); return; }
      const personId=personOf.get(p.groupKey);
      const d=p.draft;
      const sig=C().mergeSignature({...d,personId});
      if(sigs.has(sig)){ skipped.push({line:p.line,why:'já lançado'}); return; }
      sigs.add(sig);
      const ck=personId+'|'+(d.requestedAt||'');
      if(!caseIds.has(ck)) caseIds.set(ck,uid());
      ['types','manufacturers','connections','suppliers'].forEach((k,i)=>addToList(k,[d.type,d.manufacturer,d.connection,d.supplier][i]));
      const st=d.status;
      const o={
        id:uid(),caseId:caseIds.get(ck),createdAt:today(),clinicId:p.clinicId,personId,patientId:'',patientName:d.patientName,
        teeth:d.teeth,type:d.type,manufacturer:d.manufacturer,connection:d.connection,antiRotational:d.antiRotational,
        ref:d.ref,description:d.description,diameter:d.diameter,transmucosal:d.transmucosal,qty:d.qty,unitPrice:d.unitPrice,
        supplier:d.supplier,status:st,priority:d.priority,requestedAt:d.requestedAt,expectedAt:d.expectedAt,
        receivedAt:d.receivedAt||((st==='Recebido'||st==='Instalado')?(d.requestedAt||''):''),installedAt:'',notes:d.notes,
        statusHistory:[{from:'',to:st,at:today(),by:'importação'}],importSource:'planilha-componentes',importLine:p.line
      };
      added.push(o);
    });
    state.settings.componentLists=L;
    ensureOrders().unshift(...added);
    if(!Array.isArray(state.importBatches)) state.importBatches=[];
    state.importBatches.unshift({id:uid(),at:today(),filename:W.filename,kind:'components',added:added.length,skippedDup:skipped.filter(s=>s.why==='já lançado').length,errors:errors.length});
    if(state.importBatches.length>40) state.importBatches.length=40;
    syncComponentCosts();
    save(); renderAll();
    W.step=4;
    W.reportHtml=`<div class="hero-note"><strong>${added.length} componente(s) importado(s)</strong> · ${createdPeople} cadastro(s) novo(s) de paciente · ${skipped.length} pulado(s) · ${errors.length} com erro · ${W.blank} linha(s) vazia(s).</div>
      ${skipped.length?`<h4>Pulados</h4><ul class="comp-history">${skipped.map(s=>`<li>Linha ${s.line}: ${esc(s.why)}</li>`).join('')}</ul>`:''}
      ${errors.length?`<h4>Não importados (corrija na planilha ou lance à mão)</h4><ul class="comp-history">${errors.map(p=>`<li>Linha ${p.line}: ${esc(p.issues.filter(i=>i.level==='error').map(i=>i.msg).join('; '))}</li>`).join('')}</ul>`:''}
      <p class="cell-sub">Para somar o custo nos tratamentos, edite o componente e escolha o tratamento (ou use a ficha do paciente).</p>`;
    renderCompImport();
    toast(`${added.length} componente(s) importado(s).`);
  }

  Object.assign(window,{
    renderComponents,renderComponentsList,setComponentsTab,setComponentsFilter,clearComponentsFilter,openComponentsFiltered,
    openComponentOrderModal,compFormClinicChanged,compFormPersonChanged,compFormTotal,compListPick,compFormRefreshWarnings,
    saveComponentOrder,componentQuickStatus,openComponentListsModal,personComponentsHtml,treatmentComponentsField,
    toggleComponentsFromOrders,applyComponentsFieldLock,syncComponentCosts,componentsSumFor,
    openComponentImportModal,compImportFile,compImportSheet,compImportPerson,compImportNext
  });
})();
// app.js pode ter desenhado a tela antes deste arquivo carregar
try{ if(window.state&&document.getElementById('componentesBody')) renderComponents(); }catch(e){ console.warn('componentes init',e); }
