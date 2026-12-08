#!/usr/bin/env node
/**
 * Regressão Fase 10 — controle de componentes de implante (assets/js/component-orders.js).
 * Nomes, valores e referências FICTÍCIOS.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = {};
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(readFileSync(path.join(root, 'assets/js/component-orders.js'), 'utf8'), ctx);
const C = ctx.ChevalierComponents;

let fail = 0;
const ok = (label, cond) => { console.log((cond ? 'ok   ' : 'FAIL ') + label); if (!cond) fail++; };
const near = (a, b) => Math.abs(a - b) < 0.011;

// ---------- listas e normalização ----------
ok('listas padrão: 29 tipos, RP Componentes e status do fluxo', C.TYPES.length === 29 && C.MANUFACTURERS.includes('RP Componentes') && C.STATUSES.join('>') === 'A solicitar>Solicitado>Em trânsito>Recebido>Instalado>Cancelado');
const L = C.ensureLists({ suppliers: ['Dental Fictícia', ' dental  ficticia '], manufacturers: ['Marca Própria X'] });
ok('ensureLists junta o que o usuário acrescentou e remove repetido', L.suppliers.length === 1 && L.manufacturers.includes('Marca Própria X') && L.manufacturers.includes('Neodent'));
ok('"SIN", "S.I.N." e "sin " viram o mesmo fabricante', ['SIN', 'S.I.N.', 'sin ', 's.i.n implant system'].every(v => C.canonical(v, L.manufacturers).value === 'S.I.N. Implant System'));
ok('"singular" não é confundido com S.I.N.', C.canonical('singular', L.manufacturers).value === 'Singular Implants');
ok('grafia próxima é unificada (Straumman → Straumann)', C.canonical('Straumman', L.manufacturers).value === 'Straumann');
ok('espaços sobrando no fornecedor são limpos', C.canonical('  Dental   Ficticia ', L.suppliers).value === 'Dental Fictícia');
ok('valor desconhecido continua como digitado (match none)', C.canonical('Marca Nova Z', L.manufacturers).match === 'none');
ok('similarIn avisa antes de criar duplicado', C.similarIn('Neodente', L.manufacturers).includes('Neodent'));
ok('conexão "CM" → Cone Morse (CM)', C.canonical('CM', L.connections).value === 'Cone Morse (CM)');

// ---------- dentes, valores e datas ----------
ok('dentes FDI: "11, 21 e 99" → 11, 21', C.parseTeeth('11, 21 e 99').join() === '11,21');
ok('dentes "arcada superior" → Múltiplos / Arcada', C.parseTeeth('arcada superior')[0] === C.MULTI_TEETH);
ok('dinheiro "R$ 1.234,56" → 1234.56', near(C.parseMoney('R$ 1.234,56'), 1234.56));
ok('dinheiro em formato americano, "1.500" e número puro', near(C.parseMoney('R$ 1,234.56'), 1234.56) && C.parseMoney('1.500') === 1500 && near(C.parseMoney('150,5'), 150.5) && C.parseMoney(89.9) === 89.9);
ok('data dd/mm/aaaa, série do Excel e #REF!', C.parseDate('05/03/2027') === '2027-03-05' && C.parseDate(46000) === '2025-12-09' && C.parseDate('#REF!') === '');

// ---------- prazo (fuso de São Paulo) ----------
ok('hoje em SP às 22h de 07/12 (01h UTC de 08/12) ainda é 07/12', C.todaySP(new Date('2026-12-08T01:00:00Z')) === '2026-12-07');
const T = '2026-12-08';
ok('previsão vencida e não recebido → Atrasado', C.deadlineStatus({ status: 'Solicitado', expectedAt: '2026-12-07' }, T) === 'Atrasado');
ok('previsão hoje → No prazo', C.deadlineStatus({ status: 'Em trânsito', expectedAt: '2026-12-08' }, T) === 'No prazo');
ok('recebido → Entregue (mesmo com previsão vencida)', C.deadlineStatus({ status: 'Recebido', expectedAt: '2026-11-01', receivedAt: '2026-11-05' }, T) === 'Entregue');
ok('sem previsão → Sem previsão', C.deadlineStatus({ status: 'Solicitado' }, T) === 'Sem previsão');
ok('cancelado → —', C.deadlineStatus({ status: 'Cancelado', expectedAt: '2026-11-01' }, T) === '—');
ok('dias de atraso', C.daysLate({ status: 'Solicitado', expectedAt: '2026-12-01' }, T) === 7);

// ---------- transições ----------
const o0 = C.normalizeOrder({ id: 'x1', type: 'ti base', manufacturer: 'neodent', qty: '2', unitPrice: 'R$ 150,00', status: 'A solicitar' }, L);
ok('normalizeOrder unifica tipo/fabricante e números', o0.type === 'Ti-Base' && o0.manufacturer === 'Neodent' && o0.qty === 2 && o0.unitPrice === 150);
const o1 = C.transition(o0, 'Solicitado', { date: '2026-12-01', expectedAt: '2026-12-10', by: 'teste' });
const o2 = C.transition(o1, 'Recebido', { date: '2026-12-09' });
const o3 = C.transition(o2, 'Instalado', { date: '2026-12-15' });
ok('Solicitado grava data e previsão; Recebido e Instalado gravam as datas', o1.requestedAt === '2026-12-01' && o1.expectedAt === '2026-12-10' && o2.receivedAt === '2026-12-09' && o3.installedAt === '2026-12-15');
ok('histórico de status: de → para, quando, quem', o3.statusHistory.length === 3 && o3.statusHistory[0].from === 'A solicitar' && o3.statusHistory[0].to === 'Solicitado' && o3.statusHistory[0].by === 'teste');
ok('transition não altera o original', o0.status === 'A solicitar' && o0.statusHistory.length === 0);

// ---------- regras do fluxo digital ----------
const caso = [
  { id: 'a', caseId: 'k1', type: 'Implante', manufacturer: 'Neodent', status: 'Instalado' },
  { id: 'b', caseId: 'k1', type: 'Scanbody / Transfer digital', manufacturer: 'Neodent', status: 'Recebido' },
  { id: 'c', caseId: 'k1', type: 'Ti-Base', manufacturer: 'RP Componentes', status: 'Solicitado' }
];
const w1 = C.validateCase(caso);
ok('aviso scan body × Ti-Base de marcas diferentes', w1.some(w => w.code === 'scan-tibase' && w.msg.startsWith('Scan body e Ti-Base devem ser da mesma marca')));
ok('componente compatível sobre implante de outra marca pede confirmação', w1.some(w => w.code === 'compat-confirm' && w.ids.join() === 'c'));
const w2 = C.validateCase(caso.map(o => o.id === 'c' ? { ...o, manufacturer: 'Neodent' } : o));
ok('mesma marca: sem aviso', w2.length === 0);
const w3 = C.validateCase(caso.map(o => o.id === 'c' ? { ...o, compatConfirmed: true } : o));
ok('compatível confirmado: só fica o aviso de scan body × Ti-Base', w3.length === 1 && w3[0].code === 'scan-tibase');
ok('item cancelado não dispara aviso', C.validateCase(caso.map(o => o.id === 'c' ? { ...o, status: 'Cancelado' } : o)).length === 0);
ok('Transfer Digital Singular = uso único', C.isSingleUse({ type: 'Scanbody / Transfer digital', manufacturer: 'Singular Implants' }) && C.validateCase([{ id: 's', type: 'Scanbody / Transfer digital', manufacturer: 'Singular Implants', status: 'Solicitado' }]).some(w => w.code === 'single-use'));
const outro = [{ id: 'd', caseId: 'k2', type: 'Ti-Base', manufacturer: 'Straumann', status: 'Solicitado' }];
ok('casos diferentes não se misturam (warningsById)', !C.warningsById([...caso, ...outro]).d && !!C.warningsById([...caso, ...outro]).c);

// ---------- cenário do painel ----------
const orders = [
  { id: '1', clinicId: 'allon', personId: 'pA', patientId: 't1', type: 'Ti-Base', manufacturer: 'Neodent', qty: 2, unitPrice: 150, status: 'Recebido', priority: 'Normal', requestedAt: '2026-11-20', expectedAt: '2026-11-30', receivedAt: '2026-11-28' },
  { id: '2', clinicId: 'allon', personId: 'pA', patientId: 't1', type: 'Scanbody / Transfer digital', manufacturer: 'Neodent', qty: 1, unitPrice: 90, status: 'Instalado', priority: 'Normal', requestedAt: '2026-11-20', receivedAt: '2026-11-28', installedAt: '2026-12-02' },
  { id: '3', clinicId: 'daniele', personId: 'pB', patientId: 't2', type: 'Pilar UCLA', manufacturer: 'S.I.N. Implant System', qty: 3, unitPrice: 80, status: 'Solicitado', priority: 'Urgente', requestedAt: '2026-11-25', expectedAt: '2026-12-05' },
  { id: '4', clinicId: 'daniele', personId: 'pB', type: 'Análogo de implante', manufacturer: 'S.I.N. Implant System', qty: 1, unitPrice: 40, status: 'Em trânsito', priority: 'Normal', requestedAt: '2026-12-01', expectedAt: '2026-12-12' },
  { id: '5', clinicId: 'gerlucia', personId: 'pC', type: 'Cicatrizador', manufacturer: 'Straumann', qty: 1, unitPrice: 60, status: 'A solicitar', priority: 'Urgente', requestedAt: '2026-12-03' },
  { id: '6', clinicId: 'gerlucia', personId: 'pC', type: 'Ti-Base', manufacturer: 'Straumann', qty: 1, unitPrice: 200, status: 'Cancelado', priority: 'Normal', requestedAt: '2026-11-10', expectedAt: '2026-11-15' }
];
const s = C.summary(orders, T);
ok('painel: itens, peças e valor (sem cancelado)', s.items === 5 && s.pieces === 8 && near(s.value, 300 + 90 + 240 + 40 + 60));
ok('painel: pacientes envolvidos', s.patients === 3);
ok('painel: pendentes de entrega', s.pending.items === 3 && near(s.pending.value, 340));
ok('painel: atrasados (só o Solicitado com previsão vencida)', s.late.items === 1 && near(s.late.value, 240));
ok('painel: urgentes em aberto', s.urgentOpen.items === 2 && near(s.urgentOpen.value, 300));
ok('painel: valor já recebido (Recebido + Instalado)', near(s.received.value, 390));
const byStatusTotal = s.byStatus.reduce((t, x) => t + x.items, 0);
ok('quebra por status inclui cancelado e soma todos os itens', byStatusTotal === orders.length && s.byStatus.find(x => x.key === 'Cancelado').items === 1);
ok('quebra por fabricante bate com o total', near(s.byManufacturer.reduce((t, x) => t + x.value, 0), s.value));
ok('quebra por tipo bate com as peças', s.byType.reduce((t, x) => t + x.pieces, 0) === s.pieces);
const lista = C.filterOrders(orders, { clinicId: 'daniele' }, T);
ok('filtro por clínica: números do painel batem com a lista', C.summary(lista, T).items === lista.length && near(C.summary(lista, T).value, 280));
ok('filtro "só atrasados"', C.filterOrders(orders, { lateOnly: true }, T).map(o => o.id).join() === '3');
ok('busca por nome do paciente', C.filterOrders(orders, { q: 'beta' }, T, { nameOf: o => ({ pA: 'Paciente Alfa', pB: 'Paciente Beta', pC: 'Paciente Gama' })[o.personId] }).length === 2);
ok('ordenação por prazo: atrasado primeiro, cancelado no fim', C.sortByDeadline(orders, T)[0].id === '3' && C.sortByDeadline(orders, T).at(-1).id === '6');

// ---------- financeiro ----------
const cost = C.costByPatient(orders);
ok('custo de componentes por tratamento = Recebidos + Instalados', near(cost.t1, 390) && cost.t2 === undefined);

// ---------- sincronização ----------
ok('assinatura de merge estável e distinta por item', C.mergeSignature(orders[0]) === C.mergeSignature({ ...orders[0], id: 'outro-id' }) && C.mergeSignature(orders[0]) !== C.mergeSignature(orders[1]));

// ---------- importação ----------
const headers = ['Nº', 'Data solic.', 'Paciente', 'Dente', 'Tipo de componente', 'Fabricante', 'Conexão / Plataforma', 'Referência', 'Descrição', 'Ø (mm)', 'Transmucoso (mm)', 'Qtd', 'Valor unitário', 'Total', 'Fornecedor', 'Prev. entrega', 'Recebido em', 'Situação do prazo', 'Status', 'Prioridade', 'Clínica', 'Obs.'];
const map = C.guessMapping(headers);
ok('mapeamento sugerido reconhece as 22 colunas da planilha', Object.keys(map).length === 22 && map.patientName === 2 && map.expectedAt === 15 && map.receivedAt === 16 && map.total === 13);
const row = ['1', '03/11/2026', 'Paciente Fictício', '11 e 21', 'tibase', 'SIN', 'CM AR', 'REF-000', 'Ti-Base fictícia', '4,5', '1,5', '2', 'R$ 120,00', '240', ' Dental  Ficticia', '#REF!', '', '#REF!', 'Solicitado', 'urgente', 'Allon', ''];
const { draft, issues } = C.draftFromRow(row, map, L);
ok('linha importada: tipo, fabricante, conexão AR e fornecedor unificados', draft.type === 'Ti-Base' && draft.manufacturer === 'S.I.N. Implant System' && draft.connection === 'Cone Morse (CM)' && draft.antiRotational === true && draft.supplier === 'Dental Fictícia');
ok('linha importada: dentes, números, datas e #REF! → sem previsão', draft.teeth.join() === '11,21' && draft.qty === 2 && draft.unitPrice === 120 && draft.diameter === 4.5 && draft.requestedAt === '2026-11-03' && draft.expectedAt === '' && draft.priority === 'Urgente');
ok('relatório da linha lista as unificações', issues.some(i => i.field === 'manufacturer' && i.level === 'unify') && issues.some(i => i.field === 'expectedAt'));
const semStatus = C.draftFromRow(['2', '', 'Paciente Fictício', '', 'Cicatrizador', 'Neodent', '', '', '', '', '', '', '50', '', '', '', '10/11/2026', '', '', '', '', ''], map, L).draft;
ok('sem status e com "Recebido em" → Recebido; Qtd vazia → 1', semStatus.status === 'Recebido' && semStatus.qty === 1 && semStatus.receivedAt === '2026-11-10');
ok('linha vazia (só Nº automático) é ignorada', C.isBlankRow(['3', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''], map));
const semPaciente = C.draftFromRow(['4', '', '', '', 'Cicatrizador', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''], map, L);
ok('linha sem paciente fica marcada como erro (não some)', semPaciente.issues.some(i => i.level === 'error' && i.field === 'patientName'));

console.log(fail ? `\n${fail} falha(s)` : '\nTodos os testes passaram.');
process.exit(fail ? 1 : 0);
