#!/usr/bin/env node
/**
 * Regressão Fase 11 — agenda clínica e mensagens de WhatsApp (assets/js/agenda-core.js).
 * Nomes e telefones FICTÍCIOS.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = {};
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(readFileSync(path.join(root, 'assets/js/agenda-core.js'), 'utf8'), ctx);
const A = ctx.ChevalierAgenda;

let fail = 0;
const ok = (label, cond) => { console.log((cond ? 'ok   ' : 'FAIL ') + label); if (!cond) fail++; };
const T = '2026-12-10'; // quinta-feira

// ---------- datas e horários ----------
ok('hoje em SP às 23h de 09/12 (02h UTC de 10/12) ainda é 09/12', A.todaySP(new Date('2026-12-10T02:00:00Z')) === '2026-12-09');
ok('semana começa na segunda', A.weekStart(T) === '2026-12-07' && A.weekStart('2026-12-13') === '2026-12-07');
ok('dia da semana e "quando"', A.weekdayName(T) === 'quinta-feira' && A.quando(T, T) === 'hoje' && A.quando('2026-12-11', T) === 'amanhã' && A.quando('2026-12-12', T) === 'no sábado' && A.quando('2026-12-14', T) === 'na segunda-feira');
ok('fim do horário pela duração', A.endTime('09:30', 45) === '10:15');
ok('mês de dezembro/2026 começa na terça (1 célula vazia) e fecha a grade em semanas', (() => { const c = A.monthCells(2026, 11); return c[0] === null && c[1] === '2026-12-01' && c.length % 7 === 0 && c.filter(Boolean).length === 31; })());

// ---------- agenda ----------
const appts = [
  { id: 'a1', patientName: 'Paciente Alfa', clinicId: 'allon', type: 'consulta', date: T, time: '09:00', duration: 30, status: 'scheduled' },
  { id: 'a2', patientName: 'Paciente Beta', clinicId: 'allon', type: 'cirurgia', date: T, time: '09:15', duration: 60, status: 'confirmed' },
  { id: 'a3', patientName: 'Paciente Gama', clinicId: 'daniele', type: 'retorno', date: T, time: '09:00', duration: 30, status: 'scheduled' },
  { id: 'a4', patientName: 'Paciente Delta', clinicId: 'particular', type: 'prova', date: '2026-12-11', time: '14:00', status: 'scheduled' },
  { id: 'a5', patientName: 'Paciente Épsilon', clinicId: 'allon', type: 'consulta', date: T, time: '', status: 'waiting' },
  { id: 'a6', patientName: 'Paciente Zeta', clinicId: 'allon', type: 'consulta', date: T, time: '10:00', status: 'canceled' },
  { id: 'a7', patientName: 'Paciente Apagado', clinicId: 'allon', type: 'consulta', date: T, time: '11:00', status: 'scheduled', deletedAt: '2026-12-09' }
].map(A.normalize);
const day = A.onDate(appts, T);
ok('dia: sem cancelado nem excluído, em ordem de horário (sem horário no fim)', day.map(a => a.id).join() === 'a1,a3,a2,a5');
const slots = A.byHour(day);
ok('faixas de hora: 09h com 3, sem horário em "flex"', slots[9].length === 3 && slots.flex.length === 1 && slots[8].length === 0);
ok('conflito só na mesma clínica e horário sobreposto', JSON.stringify(A.conflicts(day)) === JSON.stringify([['a1', 'a2']]));
ok('horários livres do dia', A.freeHours(day).includes(8) && !A.freeHours(day).includes(9));
const st = A.stats(appts, T);
ok('cartões: hoje 4 · semana 5 · confirmados 1 · a confirmar 4', st.today === 4 && st.week === 5 && st.confirmed === 1 && st.toConfirm === 4);
ok('filtros (lista vazia = todos)', A.filterList(appts, { clinics: ['daniele'] }).map(a => a.id).join() === 'a3' && A.filterList(appts, { types: ['cirurgia', 'prova'], statuses: [] }).length === 2 && A.filterList(appts, {}).length === 6);
ok('cirurgia já nasce com acompanhamento pós-operatório', A.normalize({ type: 'cirurgia' }).postOp === true && A.normalize({ type: 'consulta' }).postOp === false && A.normalize({ type: 'cirurgia', postOp: false }).postOp === false);

// ---------- WhatsApp ----------
ok('telefone BR → 55 + DDD + número', A.phoneDigits('(21) 99999-0000') === '5521999990000' && A.phoneDigits('+55 21 3333-0000') === '552133330000' && A.phoneDigits('123') === '');
ok('link do WhatsApp com a mensagem', A.waLink('21 99999-0000', 'Olá, tudo bem?') === 'https://wa.me/5521999990000?text=Ol%C3%A1%2C%20tudo%20bem%3F');
ok('modelo preenche variáveis e mantém desconhecida visível', A.render('Oi {primeiro_nome}, {quando} às {hora}. {xyz}', { primeiro_nome: 'Ana', quando: 'amanhã', hora: '09:00' }) === 'Oi Ana, amanhã às 09:00. {xyz}' && A.unknownVariables('{nome} {xyz}').join() === 'xyz');
const info = a => ({ name: a.patientName, phone: a.id === 'a3' ? '' : '21 99999-000' + a.id.slice(1), place: { allon: 'Clínica Fictícia A', daniele: 'Clínica Fictícia D', particular: 'Consultório' }[a.clinicId] });
const q = A.messageQueue(appts, {}, T, info);
ok('confirmações: hoje e amanhã, ainda não confirmados (a1, a3, a4, a5)', q.due.filter(i => i.kind === 'confirm').map(i => i.apptId).sort().join() === 'a1,a3,a4,a5');
const c1 = q.due.find(i => i.apptId === 'a4');
ok('mensagem de confirmação com nome, "amanhã", hora, local e assinatura', /Paciente,|Olá, Paciente!/.test(c1.text) && c1.text.includes('amanhã') && c1.text.includes('14:00') && c1.text.includes('Consultório') && c1.text.includes(A.SIGNATURE));
ok('sem telefone: item marcado para escolher o contato no WhatsApp', q.due.find(i => i.apptId === 'a3').hasPhone === false && q.due.find(i => i.apptId === 'a1').hasPhone === true);
ok('cirurgia de hoje: pós-operatório do mesmo dia na fila, próximos dias em "próximas"', q.due.some(i => i.apptId === 'a2' && i.step === 'd0') && q.upcoming.some(i => i.apptId === 'a2' && i.step === 'd1') && q.upcoming.some(i => i.apptId === 'a2' && i.step === 'd3') && !q.upcoming.some(i => i.step === 'd7'));
const sent = A.markMessage(appts[0], { kind: 'confirm' }, 'manual', '2026-12-09T12:00:00Z');
ok('confirmação enviada: Agendado → Aguardando e sai da fila (vai para "aguardando resposta")', sent.status === 'waiting' && sent.confirm.sentAt && (() => { const q2 = A.messageQueue([sent], {}, T, info); return !q2.due.length && q2.awaiting.length === 1; })());
ok('paciente respondeu SIM → Confirmado e sai da fila', (() => { const y = A.answerConfirm(sent, 'yes'); return y.status === 'confirmed' && !A.messageQueue([y], {}, T, info).awaiting.length; })());
ok('pediu para remarcar → Remarcado', A.answerConfirm(sent, 'reschedule').status === 'rescheduled');
const surg = A.normalize({ id: 's1', patientName: 'Paciente Cirurgia', type: 'cirurgia', date: '2026-12-07', time: '08:00', status: 'completed' });
const qs = A.messageQueue([surg], {}, T, info);
ok('cirurgia de 3 dias atrás: mesmo dia, 1º e 3º dia na fila (atrasados marcados), 7º dia ainda não', qs.due.map(i => i.step).join() === 'd0,d1,d3' && qs.due[0].overdue && !qs.due[2].overdue && !qs.due.some(i => i.step === 'd7'));
const surg2 = A.markMessage(A.markMessage(surg, { kind: 'postop', step: 'd0' }, 'manual'), { kind: 'postop', step: 'd1' }, 'skip');
ok('etapa enviada ou pulada não volta para a fila', A.messageQueue([surg2], {}, T, info).due.map(i => i.step).join() === 'd3');
ok('cirurgia cancelada não gera pós-operatório', !A.messageQueue([{ ...surg, status: 'canceled' }], {}, T, info).due.length);
const W = A.whatsSettings({ templates: { confirmacao: 'Oi {primeiro_nome}' }, confirmLeadDays: 0, postOpSteps: [{ id: 'x', offset: 2, label: 'Dia 2', template: 'posop_d1' }] });
ok('configurações: modelo próprio, antecedência e etapas próprias (e envio automático desligado)', W.templates.confirmacao === 'Oi {primeiro_nome}' && W.templates.posop_d0 === A.DEFAULT_TEMPLATES.posop_d0 && W.confirmLeadDays === 0 && W.postOpSteps.length === 1 && W.autoSend === false);
ok('antecedência 0: só os de hoje', A.messageQueue(appts, { confirmLeadDays: 0 }, T, info).due.filter(i => i.kind === 'confirm').every(i => i.date === T));
ok('modelos padrão só usam variáveis conhecidas', Object.values(A.DEFAULT_TEMPLATES).every(t => A.unknownVariables(t).length === 0));
ok('assinatura de merge estável', A.mergeSignature(appts[0]) === A.mergeSignature({ ...appts[0], id: 'outro' }) && A.mergeSignature(appts[0]) !== A.mergeSignature(appts[1]));

console.log(fail ? `\n${fail} falha(s)` : '\nTodos os testes passaram.');
process.exit(fail ? 1 : 0);
