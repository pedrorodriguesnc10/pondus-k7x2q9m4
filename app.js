(function () {
'use strict';
var VER = (typeof self !== 'undefined' && self.APP_VERSION) || '0.1.0';

/* ================= i18n ================= */
var L = {
pt: {
 app:'PondusApp', hoje:'Hoje', nutri:'Nutrição', treino:'Treino', rel:'Relatórios', cfg:'Configurações',
 soon:'Chega na próxima fase', soon_t:'Em breve', next:'Continuar', back:'Voltar', save:'Salvar', cancel:'Cancelar', done:'Pronto',
 welcome:'Bem-vindo', welcome_s:'Dieta e treino, direto no seu celular. Seus dados ficam só neste aparelho.', start:'Começar',
 s1:'Sobre você', s2:'Meta', s3:'Treino', s4:'Músculos e academia', ready:'Tudo pronto',
 sex:'Sexo', male:'Homem', female:'Mulher', age:'Idade', dob:'Data de nascimento', g_today:'Adicionar ao dia', g_reg:'Só cadastrar', steps_h2:'Se vazio, usamos cerca de 5.000 por dia', card_h:'Minutos de cardio planejados por semana', height:'Altura', weight:'Peso', bf:'% de gordura (opcional)',
 cm:'cm', ft:'ft', inch:'in',
 goal:'Meta', g_def:'Déficit', g_man:'Manutenção', g_sup:'Superávit',
 g_def_d:'Perder gordura', g_man_d:'Manter o peso', g_sup_d:'Ganhar massa',
 cardio:'Cardio por semana (min)', steps:'Passos por dia (opcional)', steps_h:'Se vazio, usamos cerca de 5.000',
 split:'Divisão', dur:'Duração do treino', min:'min', upper:'Upper/Lower',
 muscles:'Músculos que você treina', muscles_h:'Toque para escolher. Toque de novo para dar ênfase ★.',
 gym:'Academia', gym_o2:'O2 (lista de equipamentos provisória)',
 bmr:'Metabolismo basal', maint:'Manutenção estimada', target:'Meta diária de referência', prot:'Proteína', kcal:'kcal', g:'g',
 ready_s:'Estas são as estimativas iniciais. O app aprende com seu peso a cada 15 dias.',
 enter:'Entrar no app', need_num:'Preencha data de nascimento, altura e peso.',
 consumed:'consumidas', left:'restantes', below:'% abaixo da meta', above:'% acima da meta',
 prot_l:'Proteína', carb_l:'Carboidrato', fat_l:'Gordura',
 upd_w:'Atualize seu peso', upd_w_s:'Pendente', keep:'Manter', weight_day:'Peso do dia', edit_w:'Editar peso',
 last_w:'Último peso', no_w:'Sem registro ainda',
 bk_due:'Faça seu backup mensal', bk_go:'Fazer backup', new_ver:'Nova versão disponível', upd_now:'Atualizar',
 meta_now:'Meta atual', changes_on:'Muda em', change_goal:'Mudar meta', goal_locked:'Você poderá mudar a meta a partir de',
 cancel_change:'Cancelar mudança',
 prof:'Perfil', pdata:'Dados pessoais', tmus:'Treino e músculos', appear:'Aparência', theme:'Tema', t_auto:'Auto', t_light:'Claro', t_dark:'Escuro', t_soft:'Soft',
 hfmt:'Formato da hora', units:'Unidades', loads:'Cargas', lang:'Idioma', backup:'Backup', export:'Exportar dados', import:'Importar dados',
 lastbk:'Último backup', never:'nunca', adv:'Avançado', adv_s:'IA e compartilhamento: em breve', version:'Versão',
 cycle:'Treinos de cada letra no ciclo', cycle_h:'Depois que todas as letras chegarem a esse número, o app pergunta sobre o próximo plano.',
 plan:'Plano', imp_ok:'Dados importados', imp_bad:'Arquivo inválido', exp_ok:'Backup gerado',
 prot_gkg:'Proteína (g por kg)', metric:'Métrico', us:'EUA', sunday:'dom',
 reset:'Apagar todos os dados', reset_q:'Apagar todos os dados deste aparelho? Isso não pode ser desfeito.',
 saved:'Salvo',
 n_ph:'Adicionar alimento (ex.: 2 ovos)', reg:'Cadastrados', mkgrp:'Criar grupo', didyou:'Quis dizer', no_log:'Sem registros', over:'Acima do limite', running:'Em andamento',
 maint_est:'Manutenção est.', pend:'pendente', name:'Nome', time:'Hora', qty:'Quantidade', dqty:'Quantidade padrão', per:'Valores por', extra:'Ajuste extra (pode ser negativo)',
 upd_reg:'Atualizar o cadastro', del:'Excluir', edit:'Editar', grp_name:'Nome do grupo', add_item:'Adicionar item (ex.: 100g arroz)', items:'itens', no_items:'Nenhum item ainda', total:'Total',
 saved_note:'Mudanças aqui valem só para entradas futuras.', no_saved:'Nada cadastrado ainda', deleted:'Excluído', web_btn:'Buscar na web', web_title:'Buscar na web', web_loading:'Buscando…', web_none:'Nada encontrado. Tente outro nome ou cadastre manualmente.', web_err:'Não foi possível buscar agora (sem internet ou serviço fora do ar).', web_src:'Fonte: Open Food Facts (dados colaborativos; confira antes de salvar).', web_hint:'Toque num resultado para conferir e editar antes de cadastrar.', web_manual:'Cadastrar manualmente', w_pend:'Peso pendente',  del_q:'Excluir este item?', back2:'Voltar',  dup:'Duplicar', dupd:'Duplicado',  man_leg:'Roxo: itens criados por você',  undo:'Desfazer', lk_win:'Disponível na janela de atualização (dia 1 e 15 de cada mês).', lk_plan:'Disponível ao iniciar um novo plano de treino.', lk_fix:'Corrigir dados do cadastro', lk_fix_q:'Liberar a edição dos dados do cadastro por hoje?', lk_note:'Bloqueado fora da janela de edição', u_cup:'xícara', u_tbsp:'col. sopa', u_tsp:'col. chá', upd_sw:'Atualizar cadastro', today:'Hoje', locked:'Dia travado: só dá para editar hoje e os 7 dias anteriores', edited:'editado', edited_note:'valores diferentes do cadastro', restore:'Restaurar valores do cadastro', new_food:'Novo alimento ou bebida', search:'Buscar', tap_add:'Toque para adicionar a', added:'Adicionado', need_name:'Informe o nome', unit:'Unidade'
},
en: {
 app:'PondusApp', hoje:'Today', nutri:'Nutrition', treino:'Workout', rel:'Reports', cfg:'Settings',
 soon:'Coming in the next phase', soon_t:'Coming soon', next:'Continue', back:'Back', save:'Save', cancel:'Cancel', done:'Done',
 welcome:'Welcome', welcome_s:'Diet and training right on your phone. Your data stays only on this device.', start:'Get started',
 s1:'About you', s2:'Goal', s3:'Training', s4:'Muscles and gym', ready:'All set',
 sex:'Sex', male:'Man', female:'Woman', age:'Age', dob:'Date of birth', g_today:'Add to day', g_reg:'Save only', steps_h2:'If empty, we use about 5,000 a day', card_h:'Planned cardio minutes per week', height:'Height', weight:'Weight', bf:'Body fat % (optional)',
 cm:'cm', ft:'ft', inch:'in',
 goal:'Goal', g_def:'Deficit', g_man:'Maintenance', g_sup:'Surplus',
 g_def_d:'Lose fat', g_man_d:'Keep weight', g_sup_d:'Build mass',
 cardio:'Cardio per week (min)', steps:'Steps per day (optional)', steps_h:'If empty, we use about 5,000',
 split:'Split', dur:'Workout length', min:'min', upper:'Upper/Lower',
 muscles:'Muscles you train', muscles_h:'Tap to select. Tap again to emphasize ★.',
 gym:'Gym', gym_o2:'O2 (provisional equipment list)',
 bmr:'Basal metabolism', maint:'Estimated maintenance', target:'Daily reference target', prot:'Protein', kcal:'kcal', g:'g',
 ready_s:'These are the first estimates. The app learns from your weight every 15 days.',
 enter:'Open the app', need_num:'Fill in date of birth, height and weight.',
 consumed:'consumed', left:'left', below:'% below target', above:'% above target',
 prot_l:'Protein', carb_l:'Carbs', fat_l:'Fat',
 upd_w:'Update your weight', upd_w_s:'Pending', keep:'Keep', weight_day:'Weight for', edit_w:'Edit weight',
 last_w:'Last weight', no_w:'No entry yet',
 bk_due:'Time for your monthly backup', bk_go:'Back up', new_ver:'New version available', upd_now:'Update',
 meta_now:'Current goal', changes_on:'Changes on', change_goal:'Change goal', goal_locked:'You can change your goal from',
 cancel_change:'Cancel change',
 prof:'Profile', pdata:'Personal data', tmus:'Training and muscles', appear:'Appearance', theme:'Theme', t_auto:'Auto', t_light:'Light', t_dark:'Dark', t_soft:'Soft',
 hfmt:'Time format', units:'Units', loads:'Loads', lang:'Language', backup:'Backup', export:'Export data', import:'Import data',
 lastbk:'Last backup', never:'never', adv:'Advanced', adv_s:'AI and sharing: coming soon', version:'Version',
 cycle:'Workouts of each letter per cycle', cycle_h:'Once every letter reaches this number, the app asks about the next plan.',
 plan:'Plan', imp_ok:'Data imported', imp_bad:'Invalid file', exp_ok:'Backup created',
 prot_gkg:'Protein (g per kg)', metric:'Metric', us:'US', sunday:'Sun',
 reset:'Erase all data', reset_q:'Erase all data on this device? This cannot be undone.',
 saved:'Saved',
 n_ph:'Add food (e.g. 2 eggs)', reg:'Saved items', mkgrp:'Create group', didyou:'Did you mean', no_log:'No entries', over:'Over the limit', running:'In progress',
 maint_est:'Est. maintenance', pend:'pending', name:'Name', time:'Time', qty:'Quantity', dqty:'Default quantity', per:'Values per', extra:'Extra adjustment (can be negative)',
 upd_reg:'Update saved item', del:'Delete', edit:'Edit', grp_name:'Group name', add_item:'Add item (e.g. 100g rice)', items:'items', no_items:'No items yet', total:'Total',
 saved_note:'Changes here only affect future entries.', no_saved:'Nothing saved yet', deleted:'Deleted', web_btn:'Search the web', web_title:'Search the web', web_loading:'Searching…', web_none:'Nothing found. Try another name or add it manually.', web_err:'Could not search right now (offline or service unavailable).', web_src:'Source: Open Food Facts (crowd-sourced data; double-check before saving).', web_hint:'Tap a result to review and edit before saving.', web_manual:'Add manually', w_pend:'Weight pending',  del_q:'Delete this item?', back2:'Back',  dup:'Duplicate', dupd:'Duplicated',  man_leg:'Purple: items you created',  undo:'Undo', lk_win:'Available during the update window (day 1 and 15 of each month).', lk_plan:'Available when starting a new training plan.', lk_fix:'Fix registration data', lk_fix_q:'Unlock registration data for editing today?', lk_note:'Locked outside the edit window', u_cup:'cup', u_tbsp:'tbsp', u_tsp:'tsp', upd_sw:'Update saved item', today:'Today', locked:'Day locked: only today and the previous 7 days can be edited', edited:'edited', edited_note:'values differ from saved item', restore:'Restore saved values', new_food:'New food or drink', search:'Search', tap_add:'Tap to add to', added:'Added', need_name:'Enter a name', unit:'Unit'
}};
var MUS = {
 peito:['Peito','Chest'], costas:['Costas','Back'], ombros:['Ombros','Shoulders'], trapezio:['Trapézio','Traps'],
 biceps:['Bíceps','Biceps'], triceps:['Tríceps','Triceps'], antebraco:['Antebraço','Forearms'], quadriceps:['Quadríceps','Quads'],
 posteriores:['Posteriores','Hamstrings'], gluteos:['Glúteos','Glutes'], panturrilha:['Panturrilha','Calves'], abdomen:['Abdômen','Abs']
};
var SPLITS = ['ABC','ABCD','ABCDE','ABCDEF','UL'];
var DURS = [45,60,75,90,120];
var XS = [8,10,12,15,20];

/* ================= store ================= */
var KEY = 'pafit.v1', mem = null;
function defaults() {
  var l = 'pt';
  try { l = (navigator.language || 'pt').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en'; } catch (e) {}
  return { v:1, profile:null, settings:{ theme:'auto', hour12:false, lang:l }, weights:[], entries:{}, lastBackup:null, createdAt:Date.now() };
}
function load() {
  try { var s = localStorage.getItem(KEY); if (s) return JSON.parse(s); } catch (e) { if (mem) return JSON.parse(mem); }
  return null;
}
function save() {
  var s = JSON.stringify(D);
  try { localStorage.setItem(KEY, s); } catch (e) { mem = s; }
}
var D = load() || defaults();
if (!D.settings) D.settings = defaults().settings;
if (!D.weights) D.weights = [];
if (!D.entries) D.entries = {};
if (!D.saved) D.saved = [];
if (!D.days) D.days = {};
function migrate() {
  try {
    (D.saved || []).forEach(function (x) { if (!x.u && !x.grp) x.u = 'un'; if (!x.grp && !(x.dq > 0)) x.dq = 1; });
    Object.keys(D.entries || {}).forEach(function (d) { if (!Array.isArray(D.entries[d])) { delete D.entries[d]; return; } D.entries[d].forEach(function (e) { if (!e.grp && !e.u) e.u = 'un'; if (!e.grp && !(e.q > 0)) e.q = 1; if (!e.time) e.time = '12:00'; }); });
    var p = D.profile; if (p) { if (!p.goalSince) p.goalSince = p.setupDate; if (!p.planX) p.planX = 12; if (!p.muscles && !p.mus) p.muscles = {}; if (!p.units) p.units = { weight:'kg', height:'cm', load:'kg' }; }
  } catch (e) {}
}
migrate();
var lang = D.settings.lang || 'pt';
function t(k) { return (L[lang] && L[lang][k]) || L.pt[k] || k; }

/* ================= helpers ================= */
function pad(n) { return (n < 10 ? '0' : '') + n; }
function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function today() { return iso(new Date()); }
function addDays(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return iso(d); }
function daysBetween(a, b) { return Math.round((parse(b) - parse(a)) / 864e5); }
function r1(x) { return Math.round(x * 10) / 10; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
function fmtDate(s, opt) {
  try { return parse(s).toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', opt || { day:'numeric', month:'short' }); } catch (e) { return s; }
}
function KG2LB(k) { return k * 2.20462; }
function LB2KG(l) { return l / 2.20462; }
function cm2ftin(cm) { var tot = Math.round(cm / 2.54); return [Math.floor(tot / 12), tot % 12]; }
function ftin2cm(ft, inch) { return (ft * 12 + inch) * 2.54; }
function wShow(kg, unit) { return unit === 'lb' ? r1(KG2LB(kg)) : r1(kg); }
function $(id) { return document.getElementById(id); }
function val(id) { var e = $(id); return e ? e.value : ''; }
function num(id) { var el = $(id), r = String(val(id)).trim(); if (r === '' && el && el.dataset && el.dataset.old !== undefined && !el.dataset.touched) r = String(el.dataset.old).trim(); if (r.indexOf(',') >= 0 && r.indexOf('.') >= 0) r = r.replace(/\./g, ''); var v = parseFloat(r.replace(',', '.')); return isNaN(v) ? null : v; }
function nextSunday(s) { var d = parse(s), add = 7 - d.getDay(); return addDays(s, add === 0 ? 7 : add); }
function nowDate() { return new Date(); }

/* ================= calc ================= */
function ageFrom(dob, ref) { var b = parse(dob), r = parse(ref), a = r.getFullYear() - b.getFullYear(); if (r.getMonth() < b.getMonth() || (r.getMonth() === b.getMonth() && r.getDate() < b.getDate())) a--; return a; }
function ageOf(p) { return p.dob ? ageFrom(p.dob, today()) : p.age; }
function bmr(p) { return 10 * p.weightKg + 6.25 * p.heightCm - 5 * ageOf(p) + (p.sex === 'm' ? 5 : -161); }
function maintenance(p) {
  var b = bmr(p), base = b * 1.2;
  var st = p.steps || 5000, stepK = Math.max(0, st - 5000) * 0.0005 * p.weightKg;
  var card = (p.cardioMin || 0) * 7 / 7; // ~7 kcal/min spread over 7 days
  return Math.round(base + stepK + card);
}
function targetKcal(p) {
  var m = maintenance(p), f = p.goal === 'def' ? 0.85 : p.goal === 'sup' ? 1.10 : 1.0;
  return Math.round(m * f / 5) * 5;
}
function macros(p) {
  var k = targetKcal(p), pr = Math.round(p.weightKg * (p.protGkg || 1.8)), fat = Math.round(k * 0.25 / 9);
  var carb = Math.max(0, Math.round((k - pr * 4 - fat * 9) / 4));
  return { k:k, p:pr, f:fat, c:carb };
}
function dayTotals(date) {
  var tot = { k:0, p:0, c:0, g:0 };
  (D.entries[date] || []).forEach(function (e) { var x = entryTot(e); tot.k += x.k; tot.p += x.p; tot.c += x.c; tot.g += x.g; });
  return tot;
}

/* ===== goal change rule ===== */
function applyPending() {
  var p = D.profile; if (!p || !p.pending) return;
  if (today() >= p.pending.effective) {
    p.goal = p.pending.goal; p.goalSince = p.pending.effective;
    (p.goalHistory = p.goalHistory || []).push({ goal:p.goal, from:p.goalSince });
    p.pending = null; save();
  }
}
function inGrace() { var p = D.profile; return !!p && daysBetween(p.setupDate, today()) < 7; }
function dataOpen() { var p = D.profile; return inGrace() || (!!p && p.unlock === today()); }
function winOpen() { return inGrace() || weightPending(); }
function canChangeGoal() { var p = D.profile; return inGrace() || daysBetween(p.goalSince, today()) >= 7; }
function goalUnlockDate() { return addDays(D.profile.goalSince, 7); }

/* ===== weight reference dates ===== */
function lastDayOfMonth(d) { return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); }
function refFor(dateStr) {
  var d = parse(dateStr), day = d.getDate();
  if (day === lastDayOfMonth(d)) return iso(new Date(d.getFullYear(), d.getMonth() + 1, 1));
  if (day >= 15) return iso(new Date(d.getFullYear(), d.getMonth(), 15));
  return iso(new Date(d.getFullYear(), d.getMonth(), 1));
}
function nearestRef(dateStr) {
  var d = parse(dateStr), y = d.getFullYear(), m = d.getMonth(), c = [iso(new Date(y, m, 1)), iso(new Date(y, m, 15)), iso(new Date(y, m + 1, 1))], best = c[0];
  c.forEach(function (x) { if (Math.abs(daysBetween(x, dateStr)) < Math.abs(daysBetween(best, dateStr))) best = x; });
  return best;
}
function weightFor(ref) { for (var i = 0; i < D.weights.length; i++) if (D.weights[i].ref === ref) return D.weights[i]; return null; }
function lastWeight() { var w = D.weights.slice().sort(function (a, b) { return (a.date || a.ref) < (b.date || b.ref) ? -1 : 1; }); return w.length ? w[w.length - 1] : null; }
function weightPending() {
  var p = D.profile; if (!p) return false;
  if (daysBetween(p.setupDate, today()) < 10) return false;
  return !weightFor(refFor(today()));
}
function setWeight(ref, kg) {
  closeDays();
  var w = weightFor(ref);
  if (w) { w.kg = kg; w.date = today(); } else D.weights.push({ ref:ref, kg:kg, date:today() });
  D.profile.weightKg = kg; save();
}

/* ================= icons ================= */
var IC = {
 home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/>',
 food:'<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10"/><path d="M17 21V3c-2.5 1.5-3.5 4.5-3.5 8H17"/>',
 gym:'<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 chev:'<path d="m9 6 6 6-6 6"/>',
 trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>', layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
 cal:'<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
function ico(n) { return '<svg viewBox="0 0 24 24">' + IC[n] + '</svg>'; }

/* ================= ui state ================= */
var ui = { tab:'hoje', screen:null, ob:null, obStep:0, wt:null, toast:null, update:false, goalSel:null };
function render() {
  document.documentElement.setAttribute('data-theme', D.settings.theme || 'auto');
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  var root = $('app'), h = '';
  try {
    if (!D.profile) h = viewOnboarding();
    else {
      closeDays(); applyPending();
      if (ui.screen) h = viewScreen();
      else h = viewTab();
    }
  } catch (err) {
    ui.screen = null;
    h = '<div style="padding:24px" class="col"><h2>⚠ ' + (lang === 'pt' ? 'Algo deu errado' : 'Something went wrong') + '</h2><p class="sub">' + esc(String(err && err.message || err)) + '</p><button class="btn" onclick="PA.exportData()">' + (lang === 'pt' ? 'Salvar backup' : 'Save backup') + '</button><button class="btn sec" onclick="location.reload()">' + (lang === 'pt' ? 'Recarregar' : 'Reload') + '</button></div>';
  }
  root.innerHTML = h;
  if (D.profile) { if (ui.screen && !ui._h) { try { history.pushState({ pa:1 }, ''); ui._h = 1; } catch (e) {} } else if (!ui.screen && ui._h) { ui._h = 0; try { history.back(); } catch (e) {} } }
  fitList();
  var sp = $('strip'), son = sp && sp.querySelector('.sd.on'); if (sp && son) sp.scrollLeft = son.offsetLeft - sp.clientWidth / 2 + son.offsetWidth / 2;
  if (ui.toast) {
    var d = document.createElement('div'); d.className = 'toast'; var act = ui.toastAct; ui.toastAct = false;
    d.textContent = ui.toast + (act ? ' · ' + t('undo') : ''); if (act) { d.style.pointerEvents = 'auto'; d.onclick = function () { PA.undo(); }; }
    root.appendChild(d); clearTimeout(window.__tt); window.__tt = setTimeout(function () { ui.toast = null; var x = root.querySelector('.toast'); if (x) x.remove(); }, act ? 4500 : 1800);
  }
}
function toast(m) { ui.toast = m; }

/* ---- small components ---- */
function sw(opts, cur, fn, mini) {
  return '<div class="sw' + (mini ? ' mini' : '') + '">' + opts.map(function (o) {
    return '<button class="' + (o[0] === cur ? 'on' : '') + '" onclick="PA.' + fn + '(\'' + o[0] + '\')">' + o[1] + '</button>';
  }).join('') + '</div>';
}
function chips(items, cur, fn) {
  return '<div class="chips">' + items.map(function (o) {
    return '<button class="chip ' + (String(o[0]) === String(cur) ? 'on' : '') + '" onclick="PA.' + fn + '(\'' + o[0] + '\')">' + o[1] + '</button>';
  }).join('') + '</div>';
}
function goalName(g) { return t(g === 'def' ? 'g_def' : g === 'sup' ? 'g_sup' : 'g_man'); }
function langSw() { return sw([['pt', 'PT'], ['en', 'EN']], lang, 'setLang', true); }

/* ================= onboarding ================= */
function obInit() {
  var pre = D.settings;
  return { sex:'m', age:'', hu:'cm', hcm:'', wu:'kg', w:'', bf:'', goal:'def', cardio:'', steps:'', split:'ABC', dur:60, mus:{ peito:1, costas:1, ombros:1, biceps:1, triceps:1, quadriceps:1, posteriores:1, gluteos:1, panturrilha:1, abdomen:1 } };
}
function viewOnboarding() {
  if (!ui.ob) ui.ob = obInit();
  var o = ui.ob, s = ui.obStep, h = '<div class="ob">';
  if (s === 0) {
    return h + '<div class="row"><span></span>' + langSw() + '</div><div class="hero"><img src="icons/icon-192.png" alt=""><h2 style="font-size:32px">' + t('app') + '</h2><p class="sub">' + t('welcome_s') + '</p></div><div style="flex:1"></div><button class="btn" onclick="PA.obGo(1)">' + t('start') + '</button></div>';
  }
  if (s >= 1 && s <= 4) {
    h += '<button class="back" onclick="PA.obGo(' + (s - 1) + ')">‹ ' + t('back') + '</button><div class="steps">' + [1, 2, 3, 4].map(function (i) { return '<i class="' + (i <= s ? 'on' : '') + '"></i>'; }).join('') + '</div><h2>' + t('s' + s) + '</h2>';
  }
  if (s === 1) {
    var hv = o.hu === 'cm' ? '<input id="ob_h" type="text" inputmode="decimal" placeholder="cm" value="' + esc(o.hcm ? Math.round(o.hcm) : '') + '">' :
      (function () { var f = o.hcm ? cm2ftin(o.hcm) : ['', '']; return '<div class="two"><input id="ob_ft" type="text" inputmode="numeric" placeholder="ft" value="' + f[0] + '"><input id="ob_in" type="text" inputmode="numeric" placeholder="in" value="' + f[1] + '"></div>'; })();
    h += '<div class="card col" style="gap:10px;padding:14px"><div class="row"><span>' + t('sex') + '</span>' + sw([['m', t('male')], ['f', t('female')]], o.sex, 'obSex') + '</div>' +
      '<div class="two"><label class="f c">' + t('dob') + '<input id="ob_dob" type="date" max="' + today() + '" value="' + esc(o.dob || '') + '"></label><label class="f c">' + t('bf') + '<input id="ob_bf" type="text" inputmode="decimal" value="' + esc(o.bf) + '"></label></div>' +
      '<div class="row"><span class="sub">' + t('height') + '</span>' + sw([['cm', 'cm'], ['ft', 'ft in']], o.hu, 'obHu', true) + '</div>' + hv +
      '<div class="row"><span class="sub">' + t('weight') + '</span>' + sw([['kg', 'kg'], ['lb', 'lb']], o.wu, 'obWu', true) + '</div>' +
      '<input id="ob_w" type="text" inputmode="decimal" placeholder="' + o.wu + '" value="' + esc(o.w) + '"></div>' +
      '<div style="flex:1"></div><button class="btn" onclick="PA.obNext1()">' + t('next') + '</button>';
  } else if (s === 2) {
    h += '<div class="col">' + [['def', 'g_def', 'g_def_d'], ['man', 'g_man', 'g_man_d'], ['sup', 'g_sup', 'g_sup_d']].map(function (g) {
      return '<button class="card row" style="text-align:left;padding:12px 16px;' + (o.goal === g[0] ? 'border-color:var(--ac)' : '') + '" onclick="PA.obGoal(\'' + g[0] + '\')"><span><b>' + t(g[1]) + '</b><br><span class="sub">' + t(g[2]) + '</span></span>' + (o.goal === g[0] ? '<span style="color:var(--ac);font-weight:700">✓</span>' : '') + '</button>';
    }).join('') + '</div><div class="card col" style="gap:8px;padding:14px"><label class="f c">' + t('cardio') + '<input id="ob_card" type="text" inputmode="numeric" value="' + esc(o.cardio) + '"><span class="hint">' + t('card_h') + '</span></label><label class="f c">' + t('steps') + '<input id="ob_steps" type="text" inputmode="numeric" value="' + esc(o.steps) + '"><span class="hint">' + t('steps_h2') + '</span></label></div><div style="flex:1"></div><button class="btn" onclick="PA.obNext2()">' + t('next') + '</button>';
  } else if (s === 3) {
    h += '<div class="card col"><span class="sub">' + t('split') + '</span>' + chips(SPLITS.map(function (x) { return [x, x === 'UL' ? t('upper') : x]; }), o.split, 'obSplit') + '<span class="sub" style="margin-top:8px">' + t('dur') + '</span>' + chips(DURS.map(function (x) { return [x, x + ' ' + t('min')]; }), o.dur, 'obDur') + '</div><div style="flex:1"></div><button class="btn" onclick="PA.obGo(4)">' + t('next') + '</button>';
  } else if (s === 4) {
    h += '<div class="card col"><span class="sub">' + t('muscles_h') + '</span>' + muscleChips(o.mus, 'obMus') + '</div><div class="card"><span class="sub">' + t('gym') + '</span><br><b>' + t('gym_o2') + '</b></div><div style="flex:1"></div><button class="btn" onclick="PA.obFinish()">' + t('next') + '</button>';
  } else if (s === 5) {
    var p = ui.ob.preview, m = macros(p);
    h += '<div class="hero"><h2 style="font-size:30px">' + t('ready') + '</h2><p class="sub">' + t('ready_s') + '</p></div><div class="card list">' +
      row(t('bmr'), Math.round(bmr(p)) + ' ' + t('kcal')) + row(t('maint'), maintenance(p) + ' ' + t('kcal')) + row(t('target') + ' · ' + goalName(p.goal), m.k + ' ' + t('kcal')) + row(t('prot'), m.p + ' ' + t('g')) + '</div><div style="flex:1"></div><button class="btn" onclick="PA.obEnter()">' + t('enter') + '</button>';
  }
  return h + '</div>';
}
function row(a, b) { return '<div class="item"><span>' + a + '</span><b>' + b + '</b></div>'; }
function muscleChips(mus, fn) {
  return '<div class="chips">' + Object.keys(MUS).map(function (k) {
    var v = mus[k] || 0;
    return '<button class="chip ' + (v ? 'on' : '') + (v === 2 ? ' star' : '') + '" onclick="PA.' + fn + '(\'' + k + '\')">' + MUS[k][lang === 'pt' ? 0 : 1] + '</button>';
  }).join('') + '</div>';
}
function readStep1() {
  var o = ui.ob; o.dob = val('ob_dob'); o.age = o.dob ? ageFrom(o.dob, today()) : '';
  var w = num('ob_w'); o.w = w == null ? '' : r1(w);
  var bf = num('ob_bf'); o.bf = bf == null ? '' : r1(bf);
  if (o.hu === 'cm') { var h = num('ob_h'); o.hcm = h == null ? '' : h; }
  else { var ft = num('ob_ft'), inch = num('ob_in'); o.hcm = (ft == null && inch == null) ? '' : ftin2cm(ft || 0, inch || 0); }
}

/* ================= Hoje / tabs ================= */
function viewTab() {
  var tab = ui.tab, h = '<div class="top"><h1>' + t('app') + '</h1><button class="ib" onclick="PA.open(\'cfg\')" aria-label="' + t('cfg') + '">' + ico('gear') + '</button></div><main' + (tab === 'nutri' ? ' class="fx tb"' : '') + '>';
  if (tab === 'hoje') h += viewHoje();
  else if (tab === 'nutri') h += viewNutri();
  else {
    var names = { nutri:'nutri', treino:'treino', rel:'rel' };
    h += '<h2>' + t(names[tab]) + '</h2><div class="card" style="text-align:center;padding:40px 16px"><b>' + t('soon_t') + '</b><p class="sub">' + t('soon') + '</p></div>';
  }
  h += '</main><nav class="tabbar">' + [['hoje', 'home'], ['nutri', 'food'], ['treino', 'gym'], ['rel', 'chart']].map(function (x) {
    return '<button class="tab ' + (tab === x[0] ? 'on' : '') + '" onclick="PA.tab(\'' + x[0] + '\')" aria-label="' + t(x[0]) + '">' + ico(x[1]) + '</button>';
  }).join('') + '</nav>';
  return h;
}
function bkDue() { var ref = D.lastBackup || D.createdAt; return (Date.now() - ref) > 30 * 864e5; }
function viewHoje() {
  var p = D.profile, td = today(), m = macros(p), tot = dayTotals(td), h = '';
  h += '<div class="sub" style="margin:0 2px;text-transform:capitalize">' + fmtDate(td, { weekday:'long', day:'numeric', month:'short' }) + '</div>';
  if (ui.update) h += '<button class="banner ac" onclick="PA.reload()"><span>' + t('new_ver') + '</span><span class="go">' + t('upd_now') + '</span></button>';
  if (weightPending()) h += '<button class="banner am sm" onclick="PA.open(\'weight\')"><span>⚖ ' + t('upd_w') + ' <span class="sub sm">· ' + fmtDate(refFor(today()), { day:'numeric', month:'short' }) + '</span></span><span class="go">' + t('upd_w_s') + ' ›</span></button>';
  if (bkDue()) h += '<button class="banner" onclick="PA.open(\'cfg\')"><span>' + t('bk_due') + '</span><span class="go">' + t('bk_go') + '</span></button>';
  var pct = m.k ? tot.k / m.k : 0, circ = 2 * Math.PI * 70, off = circ * (1 - Math.min(1, pct));
  var diff = Math.round(Math.abs(1 - pct) * 100), over = pct > 1;
  h += '<div class="card col"><div class="ring"><svg viewBox="0 0 170 170"><circle cx="85" cy="85" r="70" fill="none" stroke="var(--card2)" stroke-width="13"/><circle cx="85" cy="85" r="70" fill="none" stroke="var(--ac)" stroke-width="13" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg><div class="c"><b>' + Math.round(tot.k) + '</b><span class="sub">/ ' + m.k + ' ' + t('kcal') + '</span></div></div>' +
    '<div class="row" style="justify-content:center"><span class="pill" style="color:var(--' + intraday() + ')">' + (intraday() === 'no' ? '⚠ ' : '') + ico('clock').replace('<svg', '<svg style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2"') + (tot.k === 0 ? t('no_log') : over ? diff + t('above') : diff + t('below')) + '</span></div></div>';
  h += '<div class="card"><div class="mac">' + [['prot_l', tot.p, m.p, 'var(--ac)'], ['carb_l', tot.c, m.c, 'var(--pu)'], ['fat_l', tot.g, m.f, 'var(--am)']].map(function (x) {
    return '<div class="col" style="gap:6px"><span class="sm sub">' + t(x[0]) + '</span><b>' + Math.round(x[1]) + '<span class="sub sm"> / ' + x[2] + ' ' + t('g') + '</span></b><div class="bar"><i style="width:' + Math.min(100, x[2] ? x[1] / x[2] * 100 : 0) + '%;background:' + x[3] + '"></i></div></div>';
  }).join('') + '</div></div>';
  var lw = lastWeight(), ref = refFor(td);
  h += '<div class="two"><button class="card" style="text-align:left;padding:12px 14px" onclick="PA.open(\'weight\')"><span class="sub sm">' + t('last_w') + '</span><br><b>' + (lw ? wShow(lw.kg, p.units.weight) + ' ' + p.units.weight : t('no_w')) + '</b><br><span class="sub sm">' + t('edit_w') + ' · ' + fmtDate(ref) + '</span></button>' +
    '<div class="card" style="padding:12px 14px"><span class="sub sm">' + t('meta_now') + '</span><br><b>' + goalName(p.goal) + '</b><br><span class="sub sm">' + t('maint') + ': ' + maintenance(p) + '</span></div></div>';
  return h;
}

/* ================= screens ================= */
function viewScreen() {
  var s = ui.screen, h = '<div class="top"><button class="back" onclick="PA.close()">‹ ' + t('back') + '</button><span></span></div><main' + (['ned', 'grp', 'sav', 'weight', 'pdata', 'web'].indexOf(s) >= 0 ? ' class="fx"' : '') + '>';
  if (s === 'weight') h += viewWeight();
  else if (s === 'cfg') h += viewCfg();
  else if (s === 'pdata') h += viewPData();
  else if (s === 'goal') h += viewGoal();
  else if (s === 'tmus') h += viewTmus();
  else if (s === 'sav') h += viewSaved();
  else if (s === 'web') h += viewWeb();
  else if (s === 'ned') h += viewEd();
  else if (s === 'grp') h += viewGrp();
  return h + '</main>';
}
function viewWeight() {
  var p = D.profile, ref = refFor(today()), ex = weightFor(ref), w = ui.wt;
  if (!w) { var base = ex ? ex.kg : (lastWeight() ? lastWeight().kg : p.weightKg); w = ui.wt = { unit:p.units.weight, hu:p.units.height, kg:base }; }
  var hcm = w.hcm || p.heightCm, hv = w.hu === 'cm' ? '<input id="w_h" type="text" inputmode="decimal" placeholder="cm" value="' + Math.round(hcm) + '">' :
    (function () { var f = cm2ftin(hcm); return '<div class="two"><input id="w_ft" type="text" inputmode="numeric" placeholder="ft" value="' + f[0] + '"><input id="w_in" type="text" inputmode="numeric" placeholder="in" value="' + f[1] + '"></div>'; })();
  return '<h2 style="margin:0 2px">' + t('weight') + '</h2><div class="card col" style="gap:10px;padding:14px"><div class="row"><span class="sub">' + t('weight_day') + ': <b style="color:var(--tx)">' + fmtDate(ref) + '</b></span>' + sw([['kg', 'kg'], ['lb', 'lb']], w.unit, 'wUnit', true) + '</div>' +
    '<input id="w_v" type="text" inputmode="decimal" placeholder="' + w.unit + '" value="' + wShow(w.kg, w.unit) + '">' +
    '<div class="row"><span class="sub">' + t('height') + '</span>' + sw([['cm', 'cm'], ['ft', 'ft in']], w.hu, 'wHu', true) + '</div>' + hv + '</div>' +
    '<div style="flex:1"></div><div class="foot" style="flex-direction:column"><button class="btn" onclick="PA.wSave()">' + t('save') + '</button>' +
    '<button class="btn sec" onclick="PA.wKeep()">' + t('keep') + ' ' + wShow(lastWeight() ? lastWeight().kg : p.weightKg, w.unit) + ' ' + w.unit + '</button></div>';
}
function viewCfg() {
  var p = D.profile, S = D.settings, h = '<h2>' + t('cfg') + '</h2>';
  h += '<h3>' + t('prof') + '</h3><div class="card list">' +
    link('pdata', t('pdata'), Math.round(p.weightKg) + ' kg · ' + Math.round(p.heightCm) + ' cm · ' + ageOf(p)) +
    link('goal', t('goal'), goalName(p.goal) + (p.pending ? ' → ' + goalName(p.pending.goal) : '')) +
    link('tmus', t('tmus'), p.split + ' · ' + p.duration + ' ' + t('min')) + '</div>';
  h += '<h3>' + t('appear') + '</h3><div class="card list"><div class="item"><span>' + t('theme') + '</span></div><div class="item" style="padding-top:0;border:0">' + chips([['auto', t('t_auto')], ['light', t('t_light')], ['dark', t('t_dark')], ['soft', t('t_soft')]], S.theme, 'setTheme') + '</div>' +
    '<div class="item"><span>' + t('hfmt') + '</span>' + sw([['24', '24h'], ['12', 'AM/PM']], S.hour12 ? '12' : '24', 'setHour', true) + '</div></div>';
  h += '<h3>' + t('units') + '</h3><div class="card list"><div class="item"><span>' + t('loads') + '</span>' + sw([['kg', 'kg'], ['lb', 'lb']], p.units.load, 'setLoad', true) + '</div></div>';
  h += '<h3>' + t('lang') + '</h3><div class="card list"><div class="item"><span>' + t('lang') + '</span>' + langSw() + '</div></div>';
  h += '<h3>' + t('backup') + '</h3><div class="card list"><div class="item"><span>' + t('lastbk') + '</span><span class="sub">' + (D.lastBackup ? fmtDate(iso(new Date(D.lastBackup)), { day:'numeric', month:'short', year:'numeric' }) : t('never')) + '</span></div>' +
    '<div class="item"><button class="btn sec" onclick="PA.exportData()">' + t('export') + '</button></div><div class="item"><button class="btn sec" onclick="document.getElementById(\'imp\').click()">' + t('import') + '</button><input id="imp" type="file" accept="application/json,.json" style="display:none" onchange="PA.importData(this)"></div></div>';
  h += '<h3>' + t('adv') + '</h3><div class="card"><span class="sub">' + t('adv_s') + '</span></div>';
  h += '<div class="card list"><div class="item"><span>' + t('version') + '</span><b>' + VER + '</b></div>' + (ui.update ? '<div class="item"><button class="btn" onclick="PA.reload()">' + t('new_ver') + ' · ' + t('upd_now') + '</button></div>' : '') + '</div>';
  h += '<button class="btn ghost" style="color:var(--no)" onclick="PA.resetAll()">' + t('reset') + '</button>';
  return h;
}
function link(id, a, b) { return '<button class="item" style="background:none;border:0;width:100%;text-align:left" onclick="PA.open(\'' + id + '\')"><span>' + a + '</span><span class="sub row" style="gap:4px">' + esc(b) + ico('chev').replace('<svg', '<svg style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2"') + '</span></button>'; }
function lockRow(lab, val) { return '<div class="row lk"><span class="sub">' + lab + '</span><span>' + val + ' 🔒</span></div>'; }
function viewPData() {
  var p = D.profile, open = winOpen() || dataOpen(), fixed = dataOpen();
  var hv = p.units.height === 'cm' ? '<input id="pd_h" type="text" inputmode="decimal" placeholder="cm" value="' + Math.round(p.heightCm) + '">' :
    (function () { var f = cm2ftin(p.heightCm); return '<div class="two"><input id="pd_ft" type="text" inputmode="decimal" placeholder="ft" value="' + f[0] + '"><input id="pd_in" type="text" inputmode="decimal" placeholder="in" value="' + f[1] + '"></div>'; })();
  var hs = p.units.height === 'cm' ? Math.round(p.heightCm) + ' cm' : (function () { var f = cm2ftin(p.heightCm); return f[0] + "'" + f[1] + '"'; })();
  var h = '<h2 style="margin:0 2px">' + t('pdata') + '</h2><div class="scr card col" style="gap:8px;padding:12px">';
  h += fixed ? '<div class="row"><span>' + t('sex') + '</span>' + sw([['m', t('male')], ['f', t('female')]], p.sex, 'pdSex') + '</div>' +
      '<label class="f c">' + t('dob') + '<input id="pd_dob" type="date" max="' + today() + '" value="' + esc(p.dob || '') + '"></label>'
    : lockRow(t('sex'), p.sex === 'm' ? t('male') : t('female')) + (p.dob ? lockRow(t('dob'), fmtDate(p.dob, { day:'numeric', month:'short', year:'numeric' }) + ' · ' + ageOf(p)) : '<label class="f c">' + t('dob') + '<input id="pd_dob" type="date" max="' + today() + '" value=""></label>');
  h += open ? '<div class="row"><span class="sub">' + t('height') + '</span>' + sw([['cm', 'cm'], ['ft', 'ft in']], p.units.height, 'pdHu', true) + '</div>' + hv +
      '<label class="f c">' + t('bf') + '<input id="pd_bf" type="text" inputmode="decimal" value="' + esc(p.bf || '') + '"></label>'
    : lockRow(t('height'), hs) + (p.bf ? lockRow(t('bf'), p.bf) : '');
  h += '<div class="row"><span class="sub">' + t('weight') + '</span>' + sw([['kg', 'kg'], ['lb', 'lb']], p.units.weight, 'pdWu', true) + '</div>' +
    '<label class="f c">' + t('cardio') + '<input id="pd_card" type="text" inputmode="decimal" value="' + (p.cardioMin || '') + '"></label>' +
    '<label class="f c">' + t('steps') + '<input id="pd_steps" type="text" inputmode="decimal" value="' + (p.steps || '') + '"><span class="hint">' + t('steps_h2') + '</span></label>' +
    '<label class="f c">' + t('prot_gkg') + '<input id="pd_prot" type="text" inputmode="decimal" step="0.1" value="' + (p.protGkg || 1.8) + '"></label>';
  if (!open) h += '<span class="sub sm">🔒 ' + t('lk_win') + '</span>';
  if (!fixed) h += '<button class="chip" onclick="PA.fixReg()">' + t('lk_fix') + '</button>';
  return h + '</div><div class="foot"><button class="btn" onclick="PA.pdSave()">' + t('save') + '</button></div>';
}
function viewGoal() {
  var p = D.profile, ok = canChangeGoal() && !p.pending, h = '<h2>' + t('goal') + '</h2><div class="card"><span class="sub sm">' + t('meta_now') + '</span><br><b style="font-size:20px">' + goalName(p.goal) + '</b>' +
    (p.pending ? '<br><span class="sub">' + goalName(p.pending.goal) + ' · ' + t('changes_on') + ' ' + fmtDate(p.pending.effective, { weekday:'short', day:'numeric', month:'short' }) + '</span>' : '') + '</div>';
  if (p.pending) return h + '<button class="btn sec" onclick="PA.cancelPending()">' + t('cancel_change') + '</button>';
  if (!ok) return h + '<div class="card"><span class="sub">' + t('goal_locked') + ' ' + fmtDate(goalUnlockDate(), { weekday:'short', day:'numeric', month:'short' }) + '.</span></div>';
  var cur = ui.goalSel || p.goal;
  h += '<div class="col">' + [['def', 'g_def', 'g_def_d'], ['man', 'g_man', 'g_man_d'], ['sup', 'g_sup', 'g_sup_d']].map(function (g) {
    return '<button class="card row" style="text-align:left;' + (cur === g[0] ? 'border-color:var(--ac)' : '') + '" onclick="PA.goalSel(\'' + g[0] + '\')"><span><b>' + t(g[1]) + '</b><br><span class="sub">' + t(g[2]) + '</span></span></button>';
  }).join('') + '</div><p class="sub">' + t('changes_on') + ' ' + fmtDate(nextSunday(today()), { weekday:'short', day:'numeric', month:'short' }) + '</p><button class="btn" ' + (cur === p.goal ? 'disabled' : '') + ' onclick="PA.goalApply()">' + t('change_goal') + '</button>';
  return h;
}
function viewTmus() {
  var p = D.profile, lk = !inGrace();
  return '<h2>' + t('tmus') + '</h2><div class="card col' + (lk ? ' dis' : '') + '"><span class="sub">' + t('split') + '</span>' + chips(SPLITS.map(function (x) { return [x, x === 'UL' ? t('upper') : x]; }), p.split, 'tmSplit') +
    '<span class="sub" style="margin-top:8px">' + t('dur') + '</span>' + chips(DURS.map(function (x) { return [x, x + ' ' + t('min')]; }), p.duration, 'tmDur') + '</div>' +
    '<div class="card col' + (lk ? ' dis' : '') + '"><span class="sub">' + t('muscles') + '</span><span class="sm sub">' + t('muscles_h') + '</span>' + muscleChips(p.muscles, 'tmMus') + '</div>' +
    (lk ? '<div class="sub sm" style="margin:0 4px">🔒 ' + t('lk_plan') + '</div>' : '') +
    '<div class="card col"><span class="sub">' + t('cycle') + '</span>' + chips(XS.map(function (x) { return [x, x]; }), p.planX || 12, 'tmX') + '<span class="sm sub">' + t('cycle_h') + '</span></div>' +
    '<div class="card"><span class="sub">' + t('gym') + '</span><br><b>' + t('gym_o2') + '</b></div>';
}

/* ================= Nutrição ================= */
var NF = null;
function nrm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
function foods() {
  if (NF) return NF;
  NF = (window.FOODS || []).map(function (f, i) { var n = f[0].split('|'); return { id:'f' + i, pt:n[0], en:n[1], keys:n.map(nrm), u:f[1], k:f[2], p:f[3], c:f[4], g:f[5], w:f[6] || 0 }; });
  return NF;
}
function fname(f) { return lang === 'pt' ? f.pt : f.en; }
function cap(s) { s = String(s || '').trim(); return s.charAt(0).toUpperCase() + s.slice(1); }
var UK = { g:'g', gr:'g', kg:'kg', ml:'ml', l:'l', oz:'oz', lb:'lb', lbs:'lb', un:'un', x:'un' };
var UF = { un:{ b:'un', f:1 }, g:{ b:'g', f:1 }, kg:{ b:'g', f:1000 }, oz:{ b:'g', f:28.35 }, lb:{ b:'g', f:453.59 }, ml:{ b:'ml', f:1 }, l:{ b:'ml', f:1000 }, floz:{ b:'ml', f:29.57 }, cup:{ b:'ml', f:240 }, tbsp:{ b:'ml', f:14.79 }, tsp:{ b:'ml', f:4.93 } };
var UORD = ['un', 'g', 'kg', 'oz', 'lb', 'ml', 'l', 'floz', 'cup', 'tbsp', 'tsp'];
function ulabel(u) { return u === 'floz' ? 'fl oz' : u === 'cup' ? t('u_cup') : u === 'tbsp' ? t('u_tbsp') : u === 'tsp' ? t('u_tsp') : u; }
function dU(it) { return it.du && UF[it.du] && UF[it.du].b === it.u ? it.du : it.u; }
function dq(q, it) { return Math.round(q / UF[dU(it)].f * 100) / 100; }
var DN = null;
function dname(it) { if (!it || it.grp) return it ? it.name : ''; if (!DN) { DN = {}; foods().forEach(function (f) { DN[nrm(f.pt)] = f; DN[nrm(f.en)] = f; }); } var f = DN[nrm(it.name)]; return f ? fname(f) : it.name; }
function ukey(u) { if (!u) return null; u = u.replace(/\s/g, ''); return u === 'floz' ? 'floz' : (UK[u] || null); }
function parseQ(txt) {
  var s = String(txt || '').toLowerCase().trim().replace(/(\d),(\d)/g, '$1.$2'), m;
  var U = '(fl\\s?oz|kg|gr?|ml|l|oz|un|x)(?![a-z\\u00c0-\\u00ff])';
  m = s.match(new RegExp('^(\\d+(?:\\.\\d+)?)\\s*(?:' + U + ')?\\s*(?:de\\s+)?(.+)$'));
  if (m) return { n:parseFloat(m[1]), unit:ukey(m[2]), name:m[3].trim() };
  m = s.match(new RegExp('^(.+?)\\s+(\\d+(?:\\.\\d+)?)\\s*(?:' + U + ')?$'));
  if (m) return { n:parseFloat(m[2]), unit:ukey(m[3]), name:m[1].trim() };
  return { n:null, unit:null, name:s };
}
function toBase(n, u) { return UF[u] ? n * UF[u].f : n; }
function itemFromFood(f, pq) {
  var per = f.u === 'un' ? 1 : 0.01, it = { name:fname(f), u:f.u, k:f.k * per, p:f.p * per, c:f.c * per, g:f.g * per, q:f.u === 'un' ? 1 : 100, adj:null };
  it.base = { k:it.k, p:it.p, c:it.c, g:it.g };
  if (pq.n != null && pq.n > 0) {
    var mass = ['g', 'kg', 'oz', 'lb'].indexOf(pq.unit) >= 0, vol = ['ml', 'l', 'floz'].indexOf(pq.unit) >= 0;
    if (f.u === 'un') it.q = (mass || vol) ? (f.w ? r1(toBase(pq.n, pq.unit) / f.w) : 1) : pq.n;
    else it.q = (mass || vol || pq.unit === 'un') ? Math.round(toBase(pq.n, pq.unit) * 10) / 10 : pq.n * 100;
    if (f.u !== 'un' && UF[pq.unit] && UF[pq.unit].b === f.u && pq.unit !== f.u) it.du = pq.unit;
  }
  return it;
}
function itemFromSaved(s, pq) {
  var it = { name:s.name, u:s.u, k:s.k, p:s.p, c:s.c, g:s.g, q:s.dq || 1, adj:null, sid:s.id, du:s.du, base:{ k:s.k, p:s.p, c:s.c, g:s.g }, zero:(s.k + s.p + s.c + s.g) === 0 };
  if (pq.n != null && pq.n > 0) {
    var meas = ['g', 'kg', 'oz', 'lb', 'ml', 'l', 'floz'].indexOf(pq.unit) >= 0;
    if (s.u === 'un') {
      var ff = meas ? findFoods(s.name, 1)[0] : null, w = ff && ff.f.w;
      it.q = meas ? (w ? r1(toBase(pq.n, pq.unit) / w) : 1) : pq.n;
    } else { it.q = meas ? Math.round(toBase(pq.n, pq.unit) * 10) / 10 : pq.n * 100; if (meas && UF[pq.unit].b === s.u && pq.unit !== s.u) it.du = pq.unit; }
  }
  return it;
}
function findFoods(name, lim) {
  var n = nrm(name); if (!n) return []; var sg = n.replace(/s$/, ''), out = [];
  foods().forEach(function (f) {
    var best = 0;
    f.keys.forEach(function (k) {
      var ks = k.replace(/s$/, ''), sc = 0;
      if (k === n || ks === sg) sc = 100; else if (k.indexOf(n) === 0 || ks.indexOf(sg) === 0) sc = 70;
      else if ((' ' + k + ' ').indexOf(' ' + n + ' ') >= 0) sc = 55; else if (k.length > 2 && n.indexOf(k) >= 0) sc = 40; else if (n.length >= 3 && k.indexOf(n) >= 0) sc = 30;
      if (sc > best) best = sc;
    });
    if (best) out.push({ f:f, s:best });
  });
  out.sort(function (a, b) { return b.s - a.s; }); return out.slice(0, lim || 6);
}
function catalog(q) {
  var n = nrm(q), out = [], seen = {};
  (D.saved || []).forEach(function (s) { var nm = dname(s); seen[nrm(nm)] = 1; seen[nrm(s.name)] = 1; if (!n || nrm(nm).indexOf(n) >= 0 || nrm(s.name).indexOf(n) >= 0) out.push({ t:'s', r:s, name:nm, man:!!(s.man || s.grp) }); });
  foods().forEach(function (f) { if (seen[nrm(fname(f))]) return; if (!n || nrm(fname(f)).indexOf(n) >= 0 || f.keys.some(function (k) { return k.indexOf(n) === 0; })) out.push({ t:'f', r:f, name:fname(f), man:false }); });
  out.sort(function (a, b) { return a.name.localeCompare(b.name, lang === 'pt' ? 'pt' : 'en'); });
  return out;
}
function sugRow(x, i, fn) {
  var sub;
  if (x.t === 's') { var r = x.r, k = r.grp ? r.items.reduce(function (a, it) { return a + it.k * it.q; }, 0) : r.k * (r.dq || 1); sub = (r.grp ? r.items.length + ' ' + t('items') : qtyLabel({ u:r.u, du:r.du, q:r.dq || 1 })) + ' · ' + Math.round(k) + ' ' + t('kcal'); }
  else { var it = itemFromFood(x.r, { n:null }); sub = qtyLabel(it) + ' · ' + Math.round(it.k * it.q) + ' ' + t('kcal'); }
  return '<button class="sug" onclick="PA.' + fn + '(' + i + ')"><span class="' + (x.man ? 'mn' : '') + '">' + esc(x.name) + '</span><span class="sub sm">' + sub + '</span></button>';
}
function findSaved(name, exact) {
  var n = nrm(name); if (!n) return [];
  return (D.saved || []).filter(function (s) { var k = nrm(s.name); return exact ? k === n : (k.indexOf(n) >= 0 || (k.length > 2 && n.indexOf(k) >= 0)); });
}
function entryTot(e) {
  var t0 = { k:0, p:0, c:0, g:0 };
  function add(it) { var q = it.q == null ? 1 : it.q, a = it.adj || {}; t0.k += (it.k || 0) * q + (a.k || 0); t0.p += (it.p || 0) * q + (a.p || 0); t0.c += (it.c || 0) * q + (a.c || 0); t0.g += (it.g || 0) * q + (a.g || 0); }
  if (e.grp) { e.items.forEach(add); var a = e.adj || {}; t0.k += a.k || 0; t0.p += a.p || 0; t0.c += a.c || 0; t0.g += a.g || 0; } else add(e);
  return t0;
}
function addMin(hm, n) { var p = hm.split(':'), m = Math.max(0, Math.min(1439, (+p[0]) * 60 + (+p[1]) + n)); return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
function fmtTime(hm) {
  if (!hm) return ''; if (!D.settings.hour12) return hm;
  var p = hm.split(':'), h = +p[0]; return ((h % 12) || 12) + ':' + p[1] + ' ' + (h < 12 ? 'AM' : 'PM');
}
function nowHM() { var d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function defaultTime(date) {
  if (date === today()) return nowHM();
  var es = D.entries[date] || []; return es.length ? addMin(es[es.length - 1].time || '12:00', 1) : '12:00';
}
function qtyLabel(e) { if (e.grp) return e.items.length + ' ' + t('items'); var d = dU(e), q = Math.round(e.q / UF[d].f * 10) / 10; return d === 'un' ? '× ' + q : q + ' ' + ulabel(d); }
function isPend(e) { var x = entryTot(e); return !e.grp && x.k === 0 && x.p === 0 && x.c === 0 && x.g === 0 && !e.zero; }

/* ---- day classification ---- */
var COL = { def:{ def:'ok', man:'am', sup:'no' }, sup:{ sup:'ok', man:'am', def:'no' }, man:{ man:'ok', def:'am', sup:'no' } };
var RANK = { ok:0, am:1, no:2 };
function closeDays() {
  var p = D.profile; if (!p) return; var td = today(), d = D.daysUpTo || p.setupDate, ch = false, n = 0;
  if (!D.days) D.days = {};
  if (!D.daysBack) { for (var b = 1; b <= 8; b++) { var bd = addDays(p.setupDate, -b); if (!D.days[bd]) D.days[bd] = { maint:maintenance(p), goal:p.goal }; } D.daysBack = 1; ch = true; }
  while (d < td && n++ < 800) { if (!D.days[d]) { D.days[d] = { maint:maintenance(p), goal:p.goal }; ch = true; } d = addDays(d, 1); }
  if (D.daysUpTo !== td) { D.daysUpTo = td; ch = true; } if (ch) save();
}
function hasEntries(d) { return (D.entries[d] || []).length > 0; }
function classify(date) {
  var p = D.profile, rec = (D.days && D.days[date]) || { maint:maintenance(p), goal:p.goal };
  var k = dayTotals(date).k, r = k / rec.maint - 1, c = [];
  if (r < -0.05) c.push('def'); if (r >= -0.10 && r <= 0.10) c.push('man'); if (r > 0.05) c.push('sup');
  var best = null; c.forEach(function (x) { if (best === null || RANK[COL[rec.goal][x]] < RANK[COL[rec.goal][best]]) best = x; });
  return { cls:best, color:COL[rec.goal][best], maint:rec.maint };
}
function intraday() {
  var p = D.profile, k = dayTotals(today()).k, m = maintenance(p);
  return (p.goal !== 'sup' && k > m * 1.10) ? 'no' : 'am';
}

function fitList() {
  var l = $('nlog'); if (!l || !l.clientHeight) return;
  var mn = l.closest('main'), lv = 0;
  for (; lv < 4; lv++) { l.className = 'scr col d' + lv; mn.classList.toggle('compact', lv >= 2); if (l.scrollHeight <= l.clientHeight + 1) break; }
  if (lv === 4) { l.className = 'scr col d3'; mn.classList.add('compact'); }
}
window.addEventListener('resize', function () { fitList(); });
/* ---- views ---- */
function locked(d) { var n = daysBetween(d, today()); return n > 7 || n < 0; }
function wdLetter(d) { return (lang === 'pt' ? 'DSTQQSS' : 'SMTWTFS').charAt(parse(d).getDay()); }
function isEdited(e) { return Object.keys(edKeys(e)).length > 0; }
function itemEdited(it) { return !it.grp && isEdited(it); }
function monthShort(d) { try { return parse(d).toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', { month:'short' }).replace('.', ''); } catch (e) { return ''; } }
function viewNutri() {
  closeDays();
  var td = today(), date = ui.nd || td, p = D.profile, lk = locked(date), h = '';
  h += '<div class="row" style="margin:0 2px"><div><b style="font-size:20px;text-transform:capitalize">' + fmtDate(date, { weekday:'short', day:'numeric', month:'short' }) + '</b>' + (date === td ? ' <span class="tag">' + t('today') + '</span>' : '') + '</div><div class="row" style="gap:6px">' +
    (date !== td ? '<button class="chip on" onclick="PA.nDay(\'' + td + '\')">' + t('today') + '</button>' : '') +
    '<span class="cal ib">' + ico('cal') + '<input type="date" min="' + addDays(td, -400) + '" max="' + addDays(td, 100) + '" value="' + date + '" onchange="PA.nDate(this.value)"></span></div></div>';
  h += '<div class="strip" id="strip">';
  var start = addDays(td, -400), nd = 100, prevM = '';
  for (var i = 0; i <= 400 + nd; i++) {
    var d = addDays(start, i), dd = parse(d);
    if (dd.getDate() === 1) h += '<span class="mo">' + monthShort(d) + '</span>';
    var dot = '';
    if (hasEntries(d)) { var col = d < td ? classify(d).color : (d === td ? intraday() : 'am'); dot = 'background:var(--' + col + ')'; }
    h += '<button class="sd ' + (d === date ? 'on' : '') + (d === td ? ' td' : '') + '" onclick="PA.nDay(\'' + d + '\')"><span class="sm">' + wdLetter(d) + '</span><b>' + dd.getDate() + '</b><i class="dot" style="' + (dot || 'background:transparent') + '"></i></button>';
  }
  h += '</div>';
  var tot = dayTotals(date), has = hasEntries(date), st = '';
  if (!has) st = '<span class="sub">' + t('no_log') + '</span>';
  else if (date < td) { var c = classify(date); st = '<span class="pill" style="color:var(--' + c.color + ')"><i class="dot" style="background:var(--' + c.color + ')"></i>' + t(c.cls === 'def' ? 'g_def' : c.cls === 'sup' ? 'g_sup' : 'g_man') + (c.color === 'ok' ? ' ✓' : '') + '</span>'; }
  else if (date === td) { var ic = intraday(); st = '<span class="pill" style="color:var(--' + ic + ')"><i class="dot" style="background:var(--' + ic + ')"></i>' + t(ic === 'no' ? 'over' : 'running') + '</span>'; }
  h += '<div class="card row" style="padding:10px 14px"><span><b style="font-size:20px">' + Math.round(tot.k) + '</b> <span class="sub">' + t('kcal') + '</span> <span class="sub sm">· P ' + Math.round(tot.p) + ' · C ' + Math.round(tot.c) + ' · G ' + Math.round(tot.g) + '</span></span><span>' + st + '</span></div>';
  if (lk) h += '<div class="banner"><span>🔒 ' + t('locked') + '</span></div>';
  else h += '<div class="card col ac" style="padding:12px;gap:8px;position:relative"><div class="row r1" style="gap:8px"><input id="n_in" type="text" autocomplete="off" autocapitalize="none" placeholder="' + t('n_ph') + '" oninput="PA.nSug()" onkeydown="if(event.key===\'Enter\')PA.nAdd()"><button class="btn" style="width:auto;padding:11px 16px" onclick="PA.nAdd()">+</button></div><div id="n_sug" class="sugbox"></div>' +
    '<div class="row r2" style="gap:8px"><button class="chip" aria-label="' + t('reg') + '" onclick="PA.open(\'sav\')"><span class="ci">' + ico('list') + '</span><span class="ct">' + t('reg') + '</span></button><button class="chip" aria-label="' + t('mkgrp') + '" onclick="PA.grpNew()"><span class="ci">' + ico('layers') + '</span><span class="ct">' + t('mkgrp') + '</span></button></div></div>';
  var es = D.entries[date] || [];
  h += '<div id="nlog" class="scr col d0">' + es.map(function (e, i) {
    var x = entryTot(e), ek = e.grp ? {} : edKeys(e), ed = !e.grp && isEdited(e) || (e.grp && e.items.some(itemEdited)), gk = e.grp && ed, cs = (ek.k || gk) ? ' style="color:var(--pu)"' : '';
    return '<div class="le"' + (lk ? '' : ' onpointerdown="PA.rowDown(event,' + i + ')" onclick="PA.rowClick(' + i + ')"') + '>' + (lk ? '' : '<div class="dp" onclick="event.stopPropagation();PA.rowDup(' + i + ')">' + t('dup') + '</div><div class="dl" onclick="event.stopPropagation();PA.rowDel(' + i + ')">' + t('del') + '</div>') + '<div class="lb"><div class="row"><b class="nm">' + esc(dname(e)) + (ed ? ' <span class="sm" style="color:var(--pu)">✎' + '<span class="et"> ' + t('edited') + '</span></span>' : '') + (isPend(e) ? ' <span class="am sm">' + t('pend') + '</span>' : '') + ' <span class="tq">' + fmtTime(e.time) + ' · ' + qtyLabel(e) + '</span></b><b' + cs + '>' + Math.round(x.k) + '</b></div><div class="sub sm row"><span>' + fmtTime(e.time) + ' · ' + qtyLabel(e) + '</span><span class="pcg" style="font-size:11px">' + [['p', 'P', x.p], ['c', 'C', x.c], ['g', 'G', x.g]].map(function (m) { return '<span' + (ek[m[0]] || gk ? ' style="color:var(--pu);font-weight:700"' : '') + '>' + m[1] + ' ' + Math.round(m[2]) + '</span>'; }).join(' · ') + '</span></div></div></div>';
  }).join('') + '</div>';
  return h;
}
function savList() {
  var out = '';
  catalog(ui.sf || '').forEach(function (x) {
    if (x.t === 's') {
      var i = D.saved.indexOf(x.r), r = x.r, k = r.grp ? r.items.reduce(function (a, it) { return a + it.k * it.q; }, 0) : r.k * (r.dq || 1);
      out += '<div class="item"><button class="grow" onclick="PA.savAdd(' + i + ')"><b class="' + (x.man ? 'mn' : '') + '">' + esc(x.name) + '</b><br><span class="sub sm">' + (r.grp ? r.items.length + ' ' + t('items') : qtyLabel({ u:r.u, du:r.du, q:r.dq || 1 })) + ' · ' + Math.round(k) + ' ' + t('kcal') + '</span></button><button class="chip" onclick="PA.savEdit(' + i + ')">✎</button><button class="chip on" onclick="PA.savAdd(' + i + ')">+</button></div>';
    } else {
      var it = itemFromFood(x.r, { n:null });
      out += '<div class="item"><button class="grow" onclick="PA.dbAdd(\'' + x.r.id + '\')"><b>' + esc(x.name) + '</b><br><span class="sub sm">' + qtyLabel(it) + ' · ' + Math.round(it.k * it.q) + ' ' + t('kcal') + '</span></button><button class="chip" onclick="PA.dbEdit(\'' + x.r.id + '\')">✎</button><button class="chip on" onclick="PA.dbAdd(\'' + x.r.id + '\')">+</button></div>';
    }
  });
  return out || '<div class="sub" style="text-align:center;padding:20px">' + t('no_saved') + '</div>';
}
function num0(x) { x = parseFloat(x); return isNaN(x) ? 0 : x; }
function webParse(j) {
  var seen = {}, out = [];
  (j.hits || j.products || []).forEach(function (pr) {
    var n = pr.nutriments || {}, k = n['energy-kcal_100g'];
    if (k == null && n['energy_100g'] != null) k = n['energy_100g'] / 4.184;
    var nm = Array.isArray(pr.product_name) ? pr.product_name[0] : pr.product_name;
    if (nm && typeof nm === 'object') nm = nm.main || nm.en || nm.pt || nm.fr || '';
    if (k == null || isNaN(+k) || !nm) return;
    var br = Array.isArray(pr.brands) ? pr.brands[0] : String(pr.brands || '').split(',')[0], brand = String(br || '').trim(), key = nrm(nm + ' ' + brand); if (seen[key]) return; seen[key] = 1;
    out.push({ name:String(nm).trim() + (brand ? ' (' + brand + ')' : ''), k:Math.round(+k), p:Math.round(num0(n['proteins_100g']) * 10) / 10, c:Math.round(num0(n['carbohydrates_100g']) * 10) / 10, g:Math.round(num0(n['fat_100g']) * 10) / 10, serv:num0(pr.serving_quantity) });
  });
  return out.slice(0, 12);
}
function webSearch(q, tok) {
  var errs = [];
  var done = function (res) { var w = ui.web; if (!w || w.tok !== tok) return; w.loading = false; w.err = res === null; w.detail = errs.join(' | '); w.res = res || []; if (ui.screen === 'web') render(); };
  if (typeof fetch !== 'function') { errs.push('fetch'); return done(null); }
  var enc = encodeURIComponent(q), urls = [
    'https://search.openfoodfacts.org/search?q=' + enc + '&page_size=20&fields=code,product_name,brands,nutriments,serving_quantity',
    'https://world.openfoodfacts.org/cgi/search.pl?search_terms=' + enc + '&search_simple=1&action=process&json=1&page_size=20&fields=product_name,brands,nutriments,serving_quantity&sort_by=unique_scans_n'
  ], i = 0, anyOk = false;
  (function next() {
    if (!ui.web || ui.web.tok !== tok) return;
    if (i >= urls.length) return done(anyOk ? [] : null);
    var host = urls[i].split('/')[2], ctl = typeof AbortController === 'function' ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 9000); i++;
    fetch(urls[i - 1], ctl ? { signal:ctl.signal } : {}).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(function (j) {
      clearTimeout(to); anyOk = true; var out = webParse(j); if (out.length) done(out); else next();
    }).catch(function (e) { clearTimeout(to); errs.push(host.split('.')[0] + ': ' + (e && e.name === 'AbortError' ? 'timeout' : (e && e.message) || 'erro')); next(); });
  })();
}
function viewWeb() {
  var w = ui.web || { q:'' }, h = '<div class="row" style="margin:0 2px"><b style="font-size:22px">' + t('web_title') + '</b></div><div class="sub" style="margin:0 4px">“' + esc(w.q) + '” · ' + t('web_hint') + '</div><div class="scr col" style="gap:6px">';
  if (w.loading) h += '<div class="sub" style="text-align:center;padding:24px">' + t('web_loading') + '</div>';
  else if (w.err) h += '<div class="sub" style="text-align:center;padding:24px">' + t('web_err') + '<br><span class="sm">' + esc(w.detail || '') + '</span></div>';
  else if (!w.res.length) h += '<div class="sub" style="text-align:center;padding:24px">' + t('web_none') + '</div>';
  else w.res.forEach(function (r, i) { h += '<button class="item" style="text-align:left;display:block;width:100%;flex:none;color:inherit;background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:10px 12px" onclick="PA.webPick(' + i + ')"><b>' + esc(r.name) + '</b><br><span class="sub sm">100 g · ' + r.k + ' ' + t('kcal') + ' · P ' + r.p + ' · C ' + r.c + ' · G ' + r.g + '</span></button>'; });
  return h + '</div><div class="sub sm" style="margin:2px 4px">' + t('web_src') + '</div><div class="foot"><button class="btn sec" onclick="PA.webManual()">' + t('web_manual') + '</button></div>';
}
function viewSaved() {
  return '<div class="row" style="margin:0 2px"><b style="font-size:22px">' + t('reg') + '</b></div><button class="btn sec" onclick="PA.savNew()">+ ' + t('new_food') + '</button>' +
    '<input id="sf" type="text" placeholder="' + t('search') + '" value="' + esc(ui.sf || '') + '" oninput="PA.savFilter(this.value)"><p class="sub sm" style="margin:0 2px">' + t('tap_add') + ' ' + fmtDate(ui.nd || today()) + '. ' + t('saved_note') + ' <span class="mn">' + t('man_leg') + '</span></p>' +
    '<div id="sl" class="scr card list" style="padding:4px 14px">' + savList() + '</div>';
}
function scaleOf(u) { return u === 'un' ? 1 : 100; }
function edKeys(e) {
  if (!e.base) return {};
  var sc = scaleOf(e.u), o = {};
  ['k', 'p', 'c', 'g'].forEach(function (x) { if (Math.abs((e[x] || 0) - (e.base[x] || 0)) * sc > 0.006) o[x] = 1; });
  return o;
}
function viewEd() {
  var ed = ui.ed, it = ed.it, sc = scaleOf(it.u), kind = ed.kind, ek = edKeys(it), edt = Object.keys(ek).length > 0;
  function f(id, lab, v, hi) { return '<label class="f c' + (hi ? ' hi' : '') + '">' + lab + '<input id="' + id + '" type="text" inputmode="decimal" step="any" onfocus="if(+this.value===0)this.value=\'\'" value="' + (v === '' || v == null ? '' : Math.round(v * 100) / 100) + '"></label>'; }
  var free = kind === 'new' || kind === 'saved' || (kind === 'gitem' && ed.idx == null), opts = UORD.filter(function (u) { return free || UF[u].b === it.u; }), cur = dU(it);
  var qv = kind === 'saved' ? (it.dq || 1) : it.q, qd = Math.round(qv / UF[cur].f * 1000) / 1000;
  var canDel = kind === 'entry' || (kind === 'saved' && ed.idx != null) || (kind === 'gitem' && ed.idx != null);
  var h = '<div class="row" style="margin:0 2px"><b style="font-size:22px">' + (kind === 'saved' && ed.idx == null ? t('new_food') : t('edit')) + '</b>' + (canDel ? '<button class="ib" style="color:var(--no)" aria-label="' + t('del') + '" onclick="PA.edDel()">' + ico('trash') + '</button>' : '') + '</div><div class="card col" style="gap:10px;padding:14px">' +
    '<label class="f c">' + t('name') + '<input id="e_name" type="text" value="' + esc(dname(it)) + '"></label>';
  if (kind === 'entry' || kind === 'new') h += '<label class="f c">' + t('time') + '<input id="e_time" type="time" value="' + esc(ed.time) + '"></label>';
  h += '<div class="qrow"><label class="f c">' + (kind === 'saved' ? t('dqty') : t('qty')) + '<input id="e_q" type="text" inputmode="decimal" data-o="' + qd + '" value="' + qd + '"></label>' +
    '<label class="f c">' + t('unit') + '<select id="e_u" onchange="PA.edUnit(this.value)">' + opts.map(function (u) { return '<option value="' + u + '"' + (u === cur ? ' selected' : '') + '>' + ulabel(u) + '</option>'; }).join('') + '</select></label></div>';
  h += '<span class="sub sm">' + t('per') + ' ' + (sc === 1 ? '1 un' : '100 ' + it.u) + (edt ? ' · <span style="color:var(--pu)">' + t('edited_note') + '</span>' : '') + '</span><div class="four">' +
    f('e_k', t('kcal'), it.k * sc, ek.k) + f('e_p', 'P', it.p * sc, ek.p) + f('e_c', 'C', it.c * sc, ek.c) + f('e_g', 'G', it.g * sc, ek.g) + '</div>';
  if (edt) h += '<button class="chip" onclick="PA.edRestore()">↺ ' + t('restore') + '</button>';
  if (kind === 'entry' && it.sid && (D.saved || []).some(function (x) { return x.id === it.sid; })) h += '<div class="row"><span class="sub sm">' + t('upd_sw') + '</span>' + sw([['0', lang === 'pt' ? 'Não' : 'No'], ['1', lang === 'pt' ? 'Sim' : 'Yes']], ed.upd ? '1' : '0', 'edUpd', true) + '</div>';
  h += '</div><div style="flex:1"></div><div class="foot"><button class="btn" onclick="PA.edSave()">' + t('save') + '</button><button class="btn sec" style="width:auto" onclick="PA.close()">' + t('back2') + '</button></div>';
  return h;
}
function viewGrp() {
  var g = ui.gr, h = '<div class="row" style="margin:0 2px"><b style="font-size:22px">' + t('mkgrp') + '</b>' + (g.mode !== 'new' ? '<button class="ib" style="color:var(--no)" aria-label="' + t('del') + '" onclick="PA.gDel()">' + ico('trash') + '</button>' : '') + '</div><div class="card" style="padding:12px"><div class="' + (g.mode === 'edit' ? 'two' : '') + '"><label class="f c">' + t('grp_name') + '<input id="g_name" type="text" value="' + esc(g.name) + '"></label>' +
    (g.mode === 'edit' ? '<label class="f c">' + t('time') + '<input id="g_time" type="time" value="' + esc(g.time) + '"></label>' : '') + '</div></div>';
  h += '<div class="scr card col" style="padding:12px">' + (g.items.length ? g.items.map(function (it, i) {
    var ed = itemEdited(it), kk = it.k * it.q + ((it.adj || {}).k || 0);
    return '<button class="row grow gi" onclick="PA.gItemEdit(' + i + ')"><span style="text-align:left"><b>' + esc(dname(it)) + '</b>' + (ed ? ' <span class="sm" style="color:var(--pu)">✎</span>' : '') + '<br><span class="sub sm">' + qtyLabel(it) + ' · <span' + (ed ? ' style="color:var(--pu)"' : '') + '>' + Math.round(kk) + ' ' + t('kcal') + '</span></span></span><span class="sub">›</span></button>';
  }).join('') : '<span class="sub">' + t('no_items') + '</span>') + '</div>';
  h += '<div class="card row" style="gap:8px;padding:10px;position:relative"><div id="g_sug" class="sugbox up"></div><input id="g_in" type="text" autocomplete="off" placeholder="' + t('add_item') + '" oninput="PA.gSug()" onkeydown="if(event.key===\'Enter\')PA.gAdd()"><button class="btn" style="width:auto;padding:11px 16px" onclick="PA.gAdd()">+</button></div>';
  var tot = entryTot({ grp:1, items:g.items, adj:g.adj });
  h += '<div class="sub" style="margin:0 4px">' + t('total') + ': <b style="color:var(--tx)">' + Math.round(tot.k) + ' ' + t('kcal') + '</b> · P ' + Math.round(tot.p) + ' · C ' + Math.round(tot.c) + ' · G ' + Math.round(tot.g) + '</div><div class="foot"><button class="btn" onclick="PA.gSave()">' + t(g.mode === 'new' ? 'g_today' : 'save') + '</button>' +
    (g.mode === 'new' ? '<button class="btn sec" style="width:auto" onclick="PA.gSave(1)">' + t('g_reg') + '</button>' : '') +
    '<button class="btn sec" style="width:auto" onclick="PA.close()">' + t('back2') + '</button></div>';
  return h;
}

/* ================= actions ================= */
function cycleMus(m, k) { m[k] = ((m[k] || 0) + 1) % 3; }
var PA = window.PA = {
 tab: function (x) { ui.tab = x; render(); window.scrollTo(0, 0); },
 open: function (x) { ui.screen = x; ui.wt = null; ui.goalSel = null; render(); window.scrollTo(0, 0); },
 close: function () { var sc = ui.screen; if (sc === 'ned') ui.screen = ui.ed.ret || null; else if (sc === 'grp') ui.screen = ui.gr.mode === 'saved' ? 'sav' : null; else if (sc === 'web') { ui.web = null; ui.screen = null; } else if (sc === 'pdata' || sc === 'goal' || sc === 'tmus') ui.screen = 'cfg'; else ui.screen = null; ui.wt = null; render(); },
 setLang: function (l) { lang = l; D.settings.lang = l; save(); render(); },
 setTheme: function (x) { D.settings.theme = x; save(); render(); },
 setHour: function (x) { D.settings.hour12 = x === '12'; save(); render(); },
 setLoad: function (x) { D.profile.units.load = x; save(); render(); },
 reload: function () { try { navigator.serviceWorker.getRegistration().then(function (r) { if (r && r.waiting) r.waiting.postMessage('skipWaiting'); else location.reload(); }); } catch (e) { location.reload(); } },
 /* onboarding */
 obGo: function (s) { if (ui.obStep === 1) readStep1(); ui.obStep = s; render(); window.scrollTo(0, 0); },
 obSex: function (x) { readStep1(); ui.ob.sex = x; render(); },
 obHu: function (x) { readStep1(); ui.ob.hu = x; render(); },
 obWu: function (x) { readStep1(); var o = ui.ob; if (o.w !== '' && o.wu !== x) o.w = x === 'lb' ? r1(KG2LB(o.w)) : r1(LB2KG(o.w)); o.wu = x; render(); },
 obNext1: function () { readStep1(); var o = ui.ob; var wk = o.wu === 'lb' ? LB2KG(o.w) : +o.w; if (o.age === '' || o.hcm === '' || o.w === '' || o.age < 10 || o.age > 100 || o.hcm < 80 || o.hcm > 260 || wk < 20 || wk > 350) { alert(t('need_num')); return; } ui.obStep = 2; render(); window.scrollTo(0, 0); },
 obGoal: function (g) { ui.ob.goal = g; var c = num('ob_card'), s = num('ob_steps'); ui.ob.cardio = c == null ? '' : c; ui.ob.steps = s == null ? '' : s; render(); },
 obNext2: function () { var c = num('ob_card'), s = num('ob_steps'); ui.ob.cardio = c == null ? '' : c; ui.ob.steps = s == null ? '' : s; ui.obStep = 3; render(); window.scrollTo(0, 0); },
 obSplit: function (x) { ui.ob.split = x; render(); }, obDur: function (x) { ui.ob.dur = +x; render(); },
 obMus: function (k) { cycleMus(ui.ob.mus, k); render(); },
 obFinish: function () {
   var o = ui.ob, kg = o.wu === 'lb' ? LB2KG(o.w) : +o.w, td = today();
   ui.ob.preview = { sex:o.sex, age:+o.age, dob:o.dob, heightCm:+o.hcm, weightKg:kg, goal:o.goal, cardioMin:+o.cardio || 0, steps:+o.steps || 0, protGkg:1.8 };
   ui.obStep = 5; render(); window.scrollTo(0, 0);
 },
 obEnter: function () {
   var o = ui.ob, pv = o.preview, td = today(), mus = {};
   Object.keys(o.mus).forEach(function (k) { if (o.mus[k]) mus[k] = o.mus[k]; });
   D.profile = { lang:lang, sex:pv.sex, age:pv.age, dob:pv.dob, heightCm:pv.heightCm, weightKg:pv.weightKg, bf:o.bf === '' ? null : +o.bf,
     units:{ height:o.hu, weight:o.wu, load:o.wu }, goal:pv.goal, goalSince:td, goalHistory:[{ goal:pv.goal, from:td }], pending:null,
     cardioMin:pv.cardioMin, steps:pv.steps || null, protGkg:1.8, split:o.split, duration:o.dur, muscles:mus, gym:'O2', planX:12, setupDate:td };
   D.weights.push({ ref:nearestRef(td), kg:pv.weightKg, date:td });
   D.settings.lang = lang; D.createdAt = Date.now(); save(); ui.ob = null; ui.obStep = 0; ui.tab = 'hoje'; ui.screen = null; render();
 },
 /* weight */
 wUnit: function (u) { readW(); ui.wt.unit = u; render(); },
 wHu: function (u) { readW(); ui.wt.hu = u; render(); },
 wSave: function () {
   readW(); var w = ui.wt, p = D.profile; if (!(w.kg > 0)) return;
   var hc = readH(w.hu, 'w_h', 'w_ft', 'w_in'); if (hc) p.heightCm = hc;
   p.units.weight = w.unit; p.units.height = w.hu;
   setWeight(refFor(today()), w.kg); ui.wt = null; ui.screen = null; toast(t('saved')); render();
 },
 wKeep: function () { var lw = lastWeight(); setWeight(refFor(today()), lw ? lw.kg : D.profile.weightKg); ui.wt = null; ui.screen = null; toast(t('saved')); render(); },
 /* personal data */
 pdSex: function (x) { if (!dataOpen()) return; D.profile.sex = x; save(); keepPd(); render(); },
 fixReg: function () { if (confirm(t('lk_fix_q'))) { D.profile.unlock = today(); save(); render(); } },
 pdHu: function (x) { keepPd(); D.profile.units.height = x; save(); render(); },
 pdWu: function (x) { keepPd(); D.profile.units.weight = x; save(); render(); },
 pdSave: function () { keepPd(); toast(t('saved')); ui.screen = 'cfg'; render(); },
 /* goal */
 goalSel: function (g) { ui.goalSel = g; render(); },
 goalApply: function () { var p = D.profile, g = ui.goalSel; if (!g || g === p.goal) return; if (inGrace()) { closeDays(); p.goal = g; p.goalSince = today(); (p.goalHistory = p.goalHistory || []).push({ goal:g, from:today() }); p.pending = null; save(); ui.goalSel = null; render(); return; } p.pending = { goal:g, effective:nextSunday(today()) }; save(); ui.goalSel = null; render(); },
 cancelPending: function () { D.profile.pending = null; save(); render(); },
 /* training */
 tmSplit: function (x) { if (!inGrace()) return; D.profile.split = x; save(); render(); }, tmDur: function (x) { if (!inGrace()) return; D.profile.duration = +x; save(); render(); },
 tmMus: function (k) { if (!inGrace()) return; cycleMus(D.profile.muscles, k); if (!D.profile.muscles[k]) delete D.profile.muscles[k]; save(); render(); },
 tmX: function (x) { D.profile.planX = +x; save(); render(); },
 /* backup */
 exportData: function () {
   try {
     D.lastBackup = Date.now(); save(); var blob = new Blob([JSON.stringify(D, null, 1)], { type:'application/json' }), a = document.createElement('a');
     try { var fl = new File([blob], 'pafit-backup-' + today() + '.json', { type:'application/json' }); if (navigator.canShare && navigator.canShare({ files:[fl] })) { navigator.share({ files:[fl], title:'PondusApp backup' }).then(function () { toast(t('exp_ok')); render(); }).catch(function () {}); return; } } catch (e2) {}
     a.href = URL.createObjectURL(blob); a.download = 'pafit-backup-' + today() + '.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
     toast(t('exp_ok')); render();
   } catch (e) { alert(String(e)); }
 },
 importData: function (inp) {
   var f = inp.files && inp.files[0]; if (!f) return; var r = new FileReader();
   r.onload = function () { try { var j = JSON.parse(r.result); if (!j || j.v !== 1 || !j.settings) throw 0; if (j.profile && (!j.profile.units || !j.profile.setupDate || !j.profile.heightCm)) throw 0; D = j; migrate(); if (!D.entries) D.entries = {}; if (!D.saved) D.saved = []; if (!D.days) D.days = {}; if (!D.weights) D.weights = []; D.createdAt = D.createdAt || Date.now(); lang = D.settings.lang || 'pt'; save(); toast(t('imp_ok')); } catch (e) { toast(t('imp_bad')); } render(); };
   r.readAsText(f);
 },
 resetAll: function () { if (confirm(t('reset_q'))) { try { localStorage.removeItem(KEY); } catch (e) {} mem = null; D = defaults(); lang = D.settings.lang; ui = { tab:'hoje', screen:null, ob:null, obStep:0, wt:null, toast:null, update:ui.update, goalSel:null }; render(); } }
};
function readW() {
  var w = ui.wt, v = num('w_v'); if (v != null) v = r1(v); if (v != null) w.kg = w.unit === 'lb' ? LB2KG(v) : v;
  var hc = readH(w.hu, 'w_h', 'w_ft', 'w_in'); if (hc) w.hcm = hc;
}
function readH(u, a, b, c) {
  if (u === 'cm') { var h = num(a); return h || null; }
  var ft = num(b), inch = num(c); if (ft == null && inch == null) return null; return ftin2cm(ft || 0, inch || 0);
}
function keepPd() {
  closeDays();
  var p = D.profile, dv = val('pd_dob'); if (dv) { var na = ageFrom(dv, today()); if (na >= 10 && na <= 100) { p.dob = dv; p.age = na; } }
  if ($('pd_h') || $('pd_ft')) { var hc = readH(p.units.height === 'cm' ? 'cm' : 'ft', 'pd_h', 'pd_ft', 'pd_in'); if (hc) p.heightCm = hc; }
  if ($('pd_bf')) { var b1 = num('pd_bf'); p.bf = b1 == null ? null : r1(b1); } var c = num('pd_card'); p.cardioMin = c || 0; var s = num('pd_steps'); p.steps = s || null; var pr = num('pd_prot'); if (pr) p.protGkg = pr; save();
}

/* ---- Nutrição: ações ---- */
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function copyIt(o) { return JSON.parse(JSON.stringify(o)); }
function register(it, man) {
  if (!D.saved) D.saved = [];
  var n = nrm(it.name), ex = D.saved.filter(function (s) { return !s.grp && nrm(s.name) === n; })[0];
  if (ex) { if (man) { ex.man = true; ex.u = it.u; ex.du = it.du; ex.k = it.k; ex.p = it.p; ex.c = it.c; ex.g = it.g; ex.dq = it.q; } return ex.id; }
  var s = { man:!!man, id:uid(), name:it.name, u:it.u, k:it.k, p:it.p, c:it.c, g:it.g, dq:it.q, du:it.du };
  D.saved.push(s); return s.id;
}
function sortDay(date) { var a = D.entries[date]; if (!a) return; var ix = a.map(function (e, i) { return [e, i]; }); ix.sort(function (x, y) { var tx = x[0].time || '', ty = y[0].time || ''; return tx < ty ? -1 : tx > ty ? 1 : x[1] - y[1]; }); D.entries[date] = ix.map(function (z) { return z[0]; }); }
function pushEntry(date, e) { if (!D.entries[date]) D.entries[date] = []; D.entries[date].push(e); save(); }
function addItemEntry(it, zero) {
  var date = ui.nd || today();
  if (locked(date)) return;
  var e = { id:uid(), name:it.name, time:defaultTime(date), u:it.u, du:it.du, q:it.q, k:it.k, p:it.p, c:it.c, g:it.g, adj:null, base:it.base || { k:it.k, p:it.p, c:it.c, g:it.g }, sid:it.sid || register(it), zero:!!(zero || it.zero) };
  pushEntry(date, e); render();
}
function addGroupEntry(s) {
  var date = ui.nd || today(); if (locked(date)) return;
  pushEntry(date, { id:uid(), name:s.name, time:defaultTime(date), grp:1, items:copyIt(s.items), adj:null, sid:s.id }); render();
}
function resolve(pq, kind, ref) {
  if (kind === 's') { if (ref.grp) addGroupEntry(ref); else addItemEntry(itemFromSaved(ref, pq)); }
  else { var it = itemFromFood(ref, pq); addItemEntry(it, ref.k + ref.p + ref.c + ref.g === 0); }
}
function newItemEditor(name, pq, ret) {
  var u = pq && pq.unit && pq.unit !== 'un' ? (['ml', 'l', 'floz'].indexOf(pq.unit) >= 0 ? 'ml' : 'g') : 'un';
  var q = pq && pq.n != null ? (u === 'un' ? pq.n : Math.round(toBase(pq.n, pq.unit) * 10) / 10) : (u === 'un' ? 1 : 100);
  ui.ed = { kind:ret === 'grp' ? 'gitem' : 'new', date:ui.nd || today(), idx:null, time:defaultTime(ui.nd || today()), ret:ret || null, it:{ name:cap(name), u:u, q:q, k:0, p:0, c:0, g:0, adj:null } };
  ui.screen = 'ned'; render();
}
function syncGr() { var g = ui.gr; if (!g) return; var n = $('g_name'), tm = $('g_time'); if (n) g.name = n.value; if (tm) g.time = tm.value || g.time; }
function readEd() {
  var ed = ui.ed, it = ed.it, sc = scaleOf(it.u), q = num('e_q'), nm = val('e_name').trim(), f0 = UF[dU(it)].f;
  if (nm && nm !== dname(it)) it.name = nm;
  var qe0 = $('e_q'), qchg = !qe0 || qe0.value !== qe0.getAttribute('data-o'), prevq = ed.kind === 'saved' ? it.dq : it.q;
  if (qchg || !(prevq > 0)) { if (ed.kind === 'saved') it.dq = q > 0 ? q * f0 : f0; else it.q = q > 0 ? q * f0 : f0; }
  ['k', 'p', 'c', 'g'].forEach(function (x) { it[x] = Math.max(0, num('e_' + x) || 0) / sc; });
  if ($('e_time')) ed.time = val('e_time') || ed.time;
  it.zero = true;
}
function resolveText(txt) {
  var pq = parseQ(txt), s = findSaved(pq.name, true)[0];
  if (s) return { kind:'s', ref:s, pq:pq };
  var fs = findFoods(pq.name, 1);
  if (fs.length && fs[0].s >= 70) return { kind:'f', ref:fs[0].f, pq:pq };
  return { kind:null, pq:pq };
}
var drag = null;
Object.assign(PA, {
 nDay: function (d) { ui.nd = d; render(); },
 nDate: function (v) { if (v && v >= addDays(today(), -400) && v <= addDays(today(), 100)) { ui.nd = v; render(); } },
 nSug: function () {
   var txt = val('n_in'), box = $('n_sug'); ui.sug = []; if (!box) return;
   if (!txt.trim()) { box.innerHTML = ''; box.style.display = 'none'; return; }
   var pq = parseQ(txt); ui.sugPq = pq; var h = '';
   catalog(pq.name).slice(0, 20).forEach(function (x) { ui.sug.push({ t:x.t, r:x.r }); h += sugRow(x, ui.sug.length - 1, 'nPick'); });
   if (pq.name.trim().length >= 2) h += '<button class="sug webrow" onclick="PA.webOpen()"><span>' + ico('search') + ' ' + t('web_btn') + ': “' + esc(pq.name.trim()) + '”</span></button>';
   box.innerHTML = h; box.style.display = h ? 'flex' : 'none';
 },
 gSug: function () {
   var txt = val('g_in'), box = $('g_sug'); ui.gsug = []; if (!box) return;
   if (!txt.trim()) { box.innerHTML = ''; box.style.display = 'none'; return; }
   var pq = parseQ(txt); ui.gsugPq = pq; var h = '';
   catalog(pq.name).filter(function (x) { return !(x.t === 's' && x.r.grp); }).slice(0, 20).forEach(function (x) { ui.gsug.push({ t:x.t, r:x.r }); h += sugRow(x, ui.gsug.length - 1, 'gPick'); });
   box.innerHTML = h; box.style.display = h ? 'flex' : 'none';
 },
 gPick: function (i) {
   var x = ui.gsug[i]; if (!x) return; syncGr(); var pq = ui.gsugPq || { n:null };
   ui.gr.items.push(x.t === 's' ? itemFromSaved(x.r, pq) : itemFromFood(x.r, pq)); render();
 },
 webOpen: function () {
   var txt = val('n_in'), pq = parseQ(txt); if (!pq.name.trim()) return;
   var tok = {}; ui.web = { q:pq.name.trim(), pq:pq, loading:true, err:false, res:null, tok:tok }; ui.screen = 'web'; render();
   webSearch(pq.name.trim(), tok);
 },
 webPick: function (i) {
   var w = ui.web, r = w && w.res && w.res[i]; if (!r) return; var pq = w.pq || {};
   var q = r.serv > 0 ? r.serv : 100; if (pq.n != null && ['g', 'kg', 'oz', 'lb'].indexOf(pq.unit) >= 0) q = Math.round(toBase(pq.n, pq.unit) * 10) / 10;
   var it = { name:r.name, u:'g', q:q, k:r.k / 100, p:r.p / 100, c:r.c / 100, g:r.g / 100, adj:null };
   if (pq.n != null && ['g', 'kg', 'oz', 'lb'].indexOf(pq.unit) >= 0 && pq.unit !== 'g') it.du = pq.unit;
   ui.ed = { kind:'new', date:ui.nd || today(), idx:null, time:defaultTime(ui.nd || today()), ret:'web', it:it }; ui.screen = 'ned'; render();
 },
 webManual: function () { var w = ui.web; newItemEditor(w ? w.q : '', w ? w.pq : null, null); },
 dbAdd: function (id) {
   var f = foods().filter(function (x) { return x.id === id; })[0], date = ui.nd || today(); if (!f) return;
   if (locked(date)) { toast(t('locked')); render(); return; }
   ui.screen = null; ui.sf = ''; resolve({ n:null }, 'f', f); ui.toast = t('added'); render();
 },
 dbEdit: function (id) {
   var f = foods().filter(function (x) { return x.id === id; })[0]; if (!f) return; var it = itemFromFood(f, { n:null });
   ui.ed = { kind:'saved', idx:null, ret:'sav', it:{ name:it.name, u:it.u, dq:it.q, q:it.q, k:it.k, p:it.p, c:it.c, g:it.g, adj:null } }; ui.screen = 'ned'; render();
 },
 nPick: function (i) { var s = ui.sug[i]; if (s) resolve(ui.sugPq || { n:null }, s.t, s.r); },
 nAdd: function () {
   var txt = val('n_in'); if (!txt.trim()) return; var r = resolveText(txt);
   if (r.kind) resolve(r.pq, r.kind, r.ref); else newItemEditor(r.pq.name, r.pq, null);
 },
 rowClick: function (i) {
   if (Date.now() < (ui.noClick || 0)) return;
   var o = document.querySelector('.lb.open,.lb.openr'); if (o) { o.classList.remove('open'); o.classList.remove('openr'); o.style.transform = ''; return; }
   PA.nEdit(i);
 },
 rowDup: function (i) {
   var date = ui.nd || today(); if (locked(date)) return; var src = D.entries[date][i]; if (!src) return;
   var c = copyIt(src); c.id = uid(); D.entries[date].splice(i + 1, 0, c); save(); ui.toast = t('dupd'); render();
 },
 rowDel: function (i) { var date = ui.nd || today(); if (locked(date)) return; var e = D.entries[date].splice(i, 1)[0]; save(); ui.undo = { date:date, idx:i, e:e }; ui.toast = t('deleted'); ui.toastAct = true; render(); },
 undo: function () { var u = ui.undo; if (!u) return; var arr = D.entries[u.date] || (D.entries[u.date] = []); arr.splice(Math.min(u.idx, arr.length), 0, u.e); ui.undo = null; save(); ui.toast = null; render(); },
 nEdit: function (i) {
   var date = ui.nd || today(), e = D.entries[date][i];
   if (e.grp) { ui.gr = { mode:'edit', date:date, idx:i, name:e.name, time:e.time, items:copyIt(e.items), adj:e.adj ? copyIt(e.adj) : null, sid:e.sid }; ui.screen = 'grp'; }
   else { var cp = copyIt(e); if (cp.adj && cp.q > 0) { ['k', 'p', 'c', 'g'].forEach(function (x) { cp[x] += (cp.adj[x] || 0) / cp.q; }); cp.adj = null; } ui.ed = { kind:'entry', date:date, idx:i, time:e.time, ret:null, it:cp }; ui.screen = 'ned'; }
   render(); window.scrollTo(0, 0);
 },
 edUnit: function (u) {
   var it = ui.ed.it, old = dU(it), sc0 = scaleOf(it.u), raw = {};
   ['k', 'p', 'c', 'g'].forEach(function (x) { raw[x] = num('e_' + x) || 0; });
   var nm = val('e_name').trim(); if (nm && nm !== dname(it)) it.name = nm; if ($('e_time')) ui.ed.time = val('e_time') || ui.ed.time;
   var qn = num('e_q'), saved = ui.ed.kind === 'saved';
   if (UF[u].b === it.u) {
     var qe = $('e_q'), chg = qe && qe.value !== qe.getAttribute('data-o'), base = chg && qn > 0 ? qn * UF[old].f : (saved ? (it.dq || 1) : it.q);
     ['k', 'p', 'c', 'g'].forEach(function (x) { it[x] = raw[x] / sc0; });
     it.du = u === it.u ? undefined : u; if (saved) it.dq = base; else it.q = base;
   } else {
     var sc1 = u === 'un' ? 1 : 100; it.u = UF[u].b; it.du = u === it.u ? undefined : u;
     ['k', 'p', 'c', 'g'].forEach(function (x) { it[x] = raw[x] / sc1; });
     var q = u === 'un' ? 1 : (u === it.u ? 100 : (UF[u].f >= 100 ? 1 : 100 / UF[u].f)); var qb = q * UF[u].f; if (saved) it.dq = qb; else it.q = qb;
   }
   render();
 },
 edUpd: function (v) { readEd(); ui.ed.upd = v === '1'; render(); },
 edRestore: function () { var it = ui.ed.it; if (!it.base) return; readEd(); ['k', 'p', 'c', 'g'].forEach(function (x) { it[x] = it.base[x]; }); render(); },
 edSave: function () {
   readEd(); var ed = ui.ed, it = ed.it;
   if (ed.kind === 'saved' && !it.name.trim()) { toast(t('need_name')); render(); return; }
   if (ed.kind === 'new') {
     it.sid = register(it, true);
     pushEntry(ed.date, { id:uid(), name:it.name, time:ed.time, u:it.u, du:it.du, q:it.q, k:it.k, p:it.p, c:it.c, g:it.g, adj:it.adj, base:{ k:it.k, p:it.p, c:it.c, g:it.g }, sid:it.sid, zero:true }); ui.screen = null;
   } else if (ed.kind === 'entry') {
     var e = D.entries[ed.date][ed.idx];
     e.name = it.name; e.q = it.q; e.du = it.du; e.k = it.k; e.p = it.p; e.c = it.c; e.g = it.g; e.adj = null; e.time = ed.time; e.zero = true; sortDay(ed.date);
     if (ed.upd && e.sid) {
       var s = (D.saved || []).filter(function (x) { return x.id === e.sid; })[0];
       if (s) { s.name = it.name; s.du = it.du; s.k = it.k; s.p = it.p; s.c = it.c; s.g = it.g; }
       e.base = { k:it.k, p:it.p, c:it.c, g:it.g };
     }
     save(); ui.screen = null;
   } else if (ed.kind === 'saved') {
     if (ed.idx == null) { D.saved.push({ man:true, id:uid(), name:it.name, u:it.u, du:it.du, k:it.k, p:it.p, c:it.c, g:it.g, dq:it.dq || 1 }); }
     else { var sv = D.saved[ed.idx]; sv.man = true; sv.name = it.name; sv.u = it.u; sv.du = it.du; sv.k = it.k; sv.p = it.p; sv.c = it.c; sv.g = it.g; sv.dq = it.dq; }
     save(); ui.screen = 'sav';
   } else if (ed.kind === 'gitem') {
     if (ed.idx == null) { it.base = { k:it.k, p:it.p, c:it.c, g:it.g }; ui.gr.items.push(it); } else ui.gr.items[ed.idx] = it; ui.screen = 'grp';
   }
   toast(t('saved')); render();
 },
 edDel: function () {
   var ed = ui.ed;
   if (ed.kind === 'entry') { var e = D.entries[ed.date].splice(ed.idx, 1)[0]; save(); ui.undo = { date:ed.date, idx:ed.idx, e:e }; ui.toast = t('deleted'); ui.toastAct = true; ui.screen = null; }
   else { if (!confirm(t('del_q'))) return; if (ed.kind === 'saved') { D.saved.splice(ed.idx, 1); save(); ui.screen = 'sav'; } else if (ed.kind === 'gitem') { ui.gr.items.splice(ed.idx, 1); ui.screen = 'grp'; } }
   render();
 },
 savFilter: function (v) { ui.sf = v; var l = $('sl'); if (l) l.innerHTML = savList(); },
 savNew: function () { ui.ed = { kind:'saved', idx:null, ret:'sav', it:{ name:'', u:'un', dq:1, q:1, k:0, p:0, c:0, g:0 } }; ui.screen = 'ned'; render(); },
 savAdd: function (i) {
   var x = D.saved[i], date = ui.nd || today(); if (locked(date)) { toast(t('locked')); render(); return; }
   ui.screen = null; ui.sf = '';
   if (x.grp) addGroupEntry(x); else addItemEntry(itemFromSaved(x, { n:null }));
   ui.toast = t('added'); render();
 },
 savEdit: function (i) {
   var x = D.saved[i];
   if (x.grp) { ui.gr = { mode:'saved', idx:i, name:x.name, items:copyIt(x.items), adj:null }; ui.screen = 'grp'; }
   else { ui.ed = { kind:'saved', idx:i, ret:'sav', it:copyIt(x) }; ui.screen = 'ned'; }
   render();
 },
 grpNew: function () { var d = ui.nd || today(); ui.gr = { mode:'new', date:d, name:'', time:defaultTime(d), items:[], adj:null }; ui.screen = 'grp'; render(); },
 gAdd: function () {
   syncGr(); var txt = val('g_in'); if (!txt.trim()) return; var r = resolveText(txt);
   if (r.kind === 's' && !r.ref.grp) ui.gr.items.push(itemFromSaved(r.ref, r.pq));
   else if (r.kind === 'f') ui.gr.items.push(itemFromFood(r.ref, r.pq));
   else { newItemEditor(r.pq.name, r.pq, 'grp'); return; }
   render();
 },
 gItemEdit: function (i) { syncGr(); ui.ed = { kind:'gitem', idx:i, ret:'grp', it:copyIt(ui.gr.items[i]) }; ui.screen = 'ned'; render(); },
 gSave: function (only) {
   syncGr(); var g = ui.gr; if (!g.items.length) return; var name = g.name.trim() || t('mkgrp');
   if (g.mode === 'new') {
     if (!D.saved) D.saved = [];
     var ex = D.saved.filter(function (s) { return s.grp && nrm(s.name) === nrm(name); })[0], sid = ex ? ex.id : uid();
     if (ex) { ex.items = copyIt(g.items); } else D.saved.push({ id:sid, name:name, grp:1, items:copyIt(g.items) });
     if (only === 1) { save(); ui.screen = null; toast(t('saved')); render(); return; }
     pushEntry(g.date, { id:uid(), name:name, time:defaultTime(g.date), grp:1, items:copyIt(g.items), adj:g.adj, sid:sid });
   } else if (g.mode === 'edit') {
     var e = D.entries[g.date][g.idx]; e.name = name; e.time = g.time; e.items = copyIt(g.items); e.adj = g.adj; sortDay(g.date); save();
   } else { var s2 = D.saved[g.idx]; s2.name = name; s2.items = copyIt(g.items); save(); }
   ui.screen = g.mode === 'saved' ? 'sav' : null; toast(t('saved')); render();
 },
 gDel: function () {
   var g = ui.gr;
   if (g.mode === 'edit') { var e = D.entries[g.date].splice(g.idx, 1)[0]; save(); ui.undo = { date:g.date, idx:g.idx, e:e }; ui.toast = t('deleted'); ui.toastAct = true; ui.screen = null; }
   else if (g.mode === 'saved') { if (!confirm(t('del_q'))) return; D.saved.splice(g.idx, 1); save(); ui.screen = 'sav'; }
   render();
 },
 /* arrastar após segurar */
 rowDown: function (ev, i) {
   if (ev.pointerType === 'mouse' && ev.button !== 0) return;
   if (drag) return;
   var date = ui.nd || today(), list = $('nlog'); if (!list || locked(date)) return;
   var rows = [].slice.call(list.children).filter(function (r) { return r.classList.contains('le'); }), el = rows[i]; if (!el) return;
   var lbx = el.querySelector('.lb'), cur0 = lbx.classList.contains('open') ? -88 : lbx.classList.contains('openr') ? 88 : 0, was = cur0 !== 0;
   [].slice.call(document.querySelectorAll('.lb.open,.lb.openr')).forEach(function (l) { if (l !== lbx) { l.classList.remove('open'); l.classList.remove('openr'); l.style.transform = ''; } });
   var st = { i:i, on:false, sw:false, sx:ev.clientX, sy:ev.clientY, y:ev.clientY, to:i, st0:list.scrollTop, timer:null, raf:null };
   drag = st;
   function begin() {
     st.on = true; if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
     var lr = list.getBoundingClientRect();
     st.rel = rows.map(function (r) { return r.offsetTop; }); st.h = rows.map(function (r) { return r.offsetHeight; });
     st.hh = st.h[i] + 8; st.c0 = rows.map(function (r, j) { return st.rel[j] + st.h[j] / 2; });
     el.classList.add('drag'); list.classList.add('dragging');
     rows.forEach(function (r, j) { if (j !== i) r.style.transition = 'transform .15s'; });
     var ph = document.createElement('div'); ph.className = 'ph'; ph.style.height = st.h[i] + 'px'; list.style.position = 'relative'; list.appendChild(ph); st.ph = ph;
     upd(); loop();
   }
   function upd() {
     var dy = (st.y - st.sy) + (list.scrollTop - st.st0), cy = st.c0[i] + dy, c = 0;
     for (var j = 0; j < rows.length; j++) if (j !== i && st.c0[j] < cy) c++;
     st.to = c; el.style.transform = 'translateY(' + dy + 'px)';
     rows.forEach(function (r, j) {
       if (j === i) return; var sh = 0;
       if (i < c && j > i && j <= c) sh = -st.hh; else if (i > c && j >= c && j < i) sh = st.hh;
       r.style.transform = sh ? 'translateY(' + sh + 'px)' : '';
     });
     var top = c === i ? st.rel[i] : (c > i ? st.rel[c] + st.h[c] - st.h[i] : st.rel[c]);
     st.ph.style.top = top + 'px';
     var arr = D.entries[date], nt;
     if (c === 0) nt = '00:01'; else { var prev = arr.filter(function (x, j) { return j !== i; })[c - 1]; nt = addMin(prev.time || '00:00', 1); }
     st.ph.textContent = '→ ' + fmtTime(nt) + ' · ' + (D.entries[date][i].name || '');
   }
   function loop() {
     if (!st.on) return;
     var lr = list.getBoundingClientRect(), sp = 0;
     if (st.y < lr.top + 50) sp = -9; else if (st.y > lr.bottom - 90) sp = 9;
     if (sp) { list.scrollTop += sp; upd(); }
     st.raf = requestAnimationFrame(loop);
   }
   function mv(e) {
     st.y = e.clientY;
     if (st.sw) { var off = Math.max(-96, Math.min(96, cur0 + e.clientX - st.sx)); lbx.style.transition = 'none'; lbx.style.transform = 'translateX(' + off + 'px)'; st.off = off; return; }
     if (!st.on) {
       var dx = e.clientX - st.sx, dy = e.clientY - st.sy;
       if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2 && true) { clearTimeout(st.timer); st.sw = true; ui.noClick = Date.now() + 500; return; }
       if (Math.abs(dx) > 10 || Math.abs(dy) > 10) cleanup(false); return;
     }
     upd();
   }
   function tm(e) { if ((st.on || st.sw) && e.cancelable) e.preventDefault(); }
   function cleanup(commit) {
     clearTimeout(st.timer); cancelAnimationFrame(st.raf);
     window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', cx); document.removeEventListener('touchmove', tm);
     drag = null;
     if (st.sw) {
       lbx.style.transition = ''; var o1 = commit && (st.off || 0) < -44, o2 = commit && (st.off || 0) > 44;
       lbx.classList.toggle('open', o1); lbx.classList.toggle('openr', o2); lbx.style.transform = o1 ? 'translateX(-88px)' : o2 ? 'translateX(88px)' : ''; return;
     }
     if (!st.on) return;
     ui.noClick = Date.now() + 500;
     if (commit && st.to !== st.i) {
       var arr = D.entries[date], item = arr.splice(st.i, 1)[0]; arr.splice(st.to, 0, item);
       item.time = st.to === 0 ? '00:01' : addMin(arr[st.to - 1].time || '00:00', 1); save();
     }
     render();
   }
   function up() { cleanup(true); } function cx() { cleanup(false); }
   window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', cx);
   document.addEventListener('touchmove', tm, { passive:false });
   st.timer = setTimeout(begin, 380);
 }
});

/* ================= boot ================= */
var lastToday = today();
function dayTick() { var t0 = today(); if (t0 !== lastToday) { var old = lastToday; lastToday = t0; if (ui.nd === old) ui.nd = null; if (D.profile && !ui.screen) render(); } }
setInterval(dayTick, 30000);
function softRender() { if (D.profile && !ui.screen && ui.tab === 'hoje') render(); }
function isNumF(el) { if (!el || el.tagName !== 'INPUT') return false; var m = el.getAttribute('inputmode'); return el.type === 'number' || m === 'decimal' || m === 'numeric'; }
document.addEventListener('focusin', function (e) { var el = e.target; if (isNumF(el)) { el.dataset.old = el.value; el.dataset.touched = ''; el.value = ''; } });
document.addEventListener('input', function (e) { var el = e.target; if (el && el.dataset && el.dataset.old !== undefined) el.dataset.touched = '1'; });
document.addEventListener('focusout', function (e) { var el = e.target; if (isNumF(el) && el.dataset.old !== undefined) { if (!el.dataset.touched && el.value === '') el.value = el.dataset.old; delete el.dataset.old; } });
window.addEventListener('popstate', function () { ui._h = 0; if (ui.screen) PA.close(); });
var kbWas = false;
function kbNow() { var a = document.activeElement; return !!a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName); }
['pointerdown', 'touchstart', 'mousedown'].forEach(function (ev) { document.addEventListener(ev, function () { kbWas = kbNow(); }, true); });
document.addEventListener('click', function (e) {
  if (!ui.screen || !D.profile) return; if (kbWas || kbNow()) { kbWas = false; return; } if (ui.screen === 'grp' && ui.gr && ui.gr.items && ui.gr.items.length) return; var t0 = e.target;
  var blank = t0.tagName === 'MAIN' || t0.id === 'app' || (t0.classList && t0.classList.contains('top')) || (t0.tagName === 'DIV' && !t0.className && !t0.children.length && !t0.textContent);
  if (blank) PA.close();
});
var sx0 = null;
document.addEventListener('touchstart', function (e) { var t0 = e.touches[0], tg = e.target; sx0 = ui.screen && !kbNow() && e.touches.length === 1 && !(tg.closest && tg.closest('input,select,.sw')) ? { x:t0.clientX, y:t0.clientY, t:Date.now() } : null; }, { passive:true });
document.addEventListener('touchend', function (e) { if (!sx0 || !ui.screen) return; if (ui.screen === 'grp' && ui.gr && ui.gr.items && ui.gr.items.length) { sx0 = null; return; } var t0 = e.changedTouches[0], dx = t0.clientX - sx0.x, dy = t0.clientY - sx0.y; var ok = dx > 90 && Math.abs(dy) < 60 && Date.now() - sx0.t < 700; sx0 = null; if (ok) PA.close(); }, { passive:true });
document.addEventListener('visibilitychange', function () { if (!document.hidden) { dayTick(); softRender(); try { if (window.__reg) window.__reg.update(); } catch (e) {} } });
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
(function () { var vv = window.visualViewport; if (!vv) return; function f() { document.documentElement.style.setProperty('--vvh', vv.height + 'px'); document.body.classList.toggle('kb', window.innerHeight - vv.height > 120); if (window.scrollY) window.scrollTo(0, 0); } vv.addEventListener('resize', f); vv.addEventListener('scroll', function () { if (document.body.classList.contains('kb')) window.scrollTo(0, 0); }); f(); })();
render();
try {
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      function watch(w) { w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) { ui.update = true; softRender(); } }); }
      if (reg.waiting && navigator.serviceWorker.controller) { ui.update = true; softRender(); }
      reg.addEventListener('updatefound', function () { if (reg.installing) watch(reg.installing); });
      setInterval(function () { reg.update(); }, 3600 * 1000); window.__reg = reg;
    }).catch(function () {});
    var rl = false, had = !!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', function () { if (!had || rl) return; rl = true; location.reload(); });
  }
} catch (e) {}
})();
