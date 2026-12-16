/* Score report emails for final-exam-results.html (section 4).
   Builds one email per student from the decoded result codes: overall score, each part's score with
   feedback, every written question (their answer, the right answer, why), circuit tasks and SolidWorks
   drawings. "Save reports to the Sheet" posts each email to the results Google Sheet (Apps Script,
   same SHEET_URL as the exams). Nothing is emailed from this page: Mr. Brown sends them from the
   Sheet's "Score reports" menu, from his own school account. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const LS = 'fx-report-settings';
  const load = () => { try { return JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) { return {}; } };
  const save = s => { try { localStorage.setItem(LS, JSON.stringify(s)); } catch (e) {} };
  let S = Object.assign({ pattern: '{id}@wcusd.org', roster: '', subject: 'Your Pre-Engineering final exam score report', message: '', emails: {}, notes: {}, sent: {} }, load());
  let R = null; // hook from the results page: { results, COLS, WEIGHTS, CK_LABELS, CK_MEAS, keyOf }

  /* ---------- names and emails ---------- */
  // Students type "Last, First" and the exam adds " #ID".
  function splitName(full) {
    const m = String(full || '').match(/^(.*?)\s*#\s*([0-9A-Za-z-]+)\s*$/);
    const nm = m ? m[1] : String(full || ''), id = m ? m[2] : '';
    const [last, first] = nm.split(',').map(s => (s || '').trim());
    return { last: last || nm.trim(), first: first || '', id, display: (first ? first + ' ' : '') + (last || nm.trim()) };
  }
  const clean = s => String(s || '').toLowerCase().replace(/[^a-z]/g, '');
  const EMAIL = /[A-Za-z0-9._%+'-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
  function rosterLines() { return String(S.roster || '').split(/\r?\n/).map(l => ({ l, low: l.toLowerCase(), em: (l.match(EMAIL) || [])[0] })).filter(x => x.em); }
  function rosterEmail(n) {
    const lines = rosterLines();
    if (n.id) { const hit = lines.find(x => new RegExp('(^|[^0-9])' + n.id + '([^0-9]|$)').test(x.l)); if (hit) return hit.em; }
    const L = clean(n.last), F = clean(n.first);
    if (!L) return '';
    const hits = lines.filter(x => { const t = clean(x.l.replace(EMAIL, ' ')); return t.includes(L) && (!F || t.includes(F)); });
    return hits.length === 1 ? hits[0].em : '';
  }
  function patternEmail(n) {
    const p = String(S.pattern || '').trim();
    if (!p || !p.includes('@')) return '';
    if (p.includes('{id}') && !n.id) return '';
    return p.replace(/\{id\}/g, n.id).replace(/\{first\}/g, clean(n.first)).replace(/\{last\}/g, clean(n.last)).replace(/\{f\}/g, clean(n.first).slice(0, 1));
  }
  function emailFor(st) {
    const k = R.keyOf(st.name, st.period), n = splitName(st.name);
    if (S.emails[k]) return { email: S.emails[k], how: 'typed' };
    const r = rosterEmail(n); if (r) return { email: r, how: 'roster' };
    const p = patternEmail(n); if (p) return { email: p, how: 'pattern' };
    return { email: '', how: '' };
  }

  /* ---------- feedback text ---------- */
  const LEVELS = {
    g: ['the basic gear words (driver, driven, teeth) and how meshed gears turn',
        'gear vocabulary and basic facts',
        'one-step gear problems: a ratio, an output speed, or a direction',
        'multi-step gear problems like compound trains and idlers',
        'the hardest gear problems: planning ratios, distances and design choices'],
    e: ['the basic electricity words (voltage, current, resistance) and their units',
        'electricity vocabulary and basic facts',
        'one-step problems: Ohm\'s law, series vs. parallel, the right meter setting',
        'multi-step problems like Ohm\'s law with mA, power, and voltage splits',
        'troubleshooting circuits and explaining what a reading means'],
    ck: ['setting up the meter and taking a basic reading',
         'finding simple faults like a blown bulb, and reading battery voltage',
         'finding open wires and sockets, and measuring resistance',
         'finding shorts, wrong bulbs and weak batteries, and measuring current',
         'finding hidden high-resistance faults and using Ohm\'s law and power from your own measurements'],
    cd: ['sketching and extruding a simple part',
         'simple parts from a drawing',
         'parts with cuts and features from a drawing, and simple assemblies',
         'detailed parts (fillets, chamfers) and assemblies with the right mates',
         'the hardest parts and assemblies, fully correct']
  };
  function levelLine(key, s) {
    const L = LEVELS[key]; if (!L || s == null) return '';
    const lv = Math.max(0, Math.min(4, Math.floor(s + 1e-6)));
    let t = lv === 0 ? `Start with ${L[0]}.` : `You showed you can handle ${L[lv]}.`;
    if (lv < 4) t += ` Next step: ${L[lv + 1]}.`;
    return t;
  }
  function overallLine(avg, missing) {
    let t = avg >= 3.5 ? 'Outstanding work. You showed strong skills on the hardest problems.'
      : avg >= 2.5 ? 'Solid work. You can solve multi-step problems, and the details below show what to sharpen.'
      : avg >= 1.5 ? 'You have the core ideas down. The questions you missed below are the best place to grow next.'
      : 'This final shows there is more to work on. Go through the questions below, especially the "Why" notes, and ask me about anything that does not make sense.';
    if (missing.length) t += ` I don't have a result for: ${missing.join(', ')}. Please see me about it.`;
    return t;
  }
  const uniq = a => [...new Set(a)];

  /* ---------- email HTML (inline styles only, works in Gmail) ---------- */
  const C = { ink: '#1d1a16', muted: '#5c564e', line: '#e2dcd4', accent: '#c4501a', soft: '#fbe8dd', ok: '#2f7d3b', okSoft: '#e6f2e7', bad: '#b33825', badSoft: '#fde4df' };
  const box = (inner, bg = '#ffffff') => `<div style="border:1px solid ${C.line};border-radius:10px;padding:12px 14px;margin:10px 0;background:${bg}">${inner}</div>`;
  const h2 = t => `<h2 style="font-size:18px;margin:22px 0 6px;color:${C.accent}">${t}</h2>`;
  const mark = ok => ok ? `<span style="color:${C.ok};font-weight:700">&#10003; Right</span>` : `<span style="color:${C.bad};font-weight:700">&#10007; Missed</span>`;
  const f1 = v => (v == null ? '—' : v.toFixed(1));

  function writtenQuestion(x, n) {
    const head = `<div style="font-size:13px;color:${C.muted}">Question ${n} · Level ${x.lv} · ${esc(x.topic)} · ${mark(x.ok)}</div>`;
    const it = x.seed != null ? FX.loadBank().byId[x.id] : null;
    if (!it) return box(head);
    const Q = FX.render(it, x.seed);
    const pick = x.a != null ? Q.choices[x.a] : null;
    let body = `<div style="margin:6px 0">${Q.q}</div>`;
    body += `<div style="margin-top:6px">Your answer: <b style="color:${x.ok ? C.ok : C.bad}">${pick != null ? pick : '(no answer)'}</b></div>`;
    if (!x.ok) body += `<div>Correct answer: <b style="color:${C.ok}">${Q.choices[Q.correct]}</b></div>`;
    if (Q.why) body += `<div style="margin-top:6px;padding:6px 10px;border-left:4px solid ${C.accent};background:${C.soft}"><b>Explanation:</b> ${Q.why}</div>`;
    return box(head + body, x.ok ? '#ffffff' : '#fffaf8');
  }

  function buildReport(st, opts = {}) {
    const n = splitName(st.name);
    const COLS = R.COLS, W = R.WEIGHTS;
    const tot = COLS.reduce((a, [k]) => a + W[k], 0);
    const missing = COLS.filter(([k]) => st.sc[k] == null).map(c => c[1]);
    const note = (S.notes[R.keyOf(st.name, st.period)] || '').trim();
    const out = [];
    out.push(`<div style="font-family:Verdana,Arial,sans-serif;font-size:14px;line-height:1.5;color:${C.ink};max-width:680px">`);
    out.push(`<div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${C.muted}">Pre-Engineering · Final Exam Score Report</div>`);
    out.push(`<h1 style="font-size:22px;margin:4px 0 2px">${esc(n.display)}</h1><div style="color:${C.muted}">Period ${esc(st.period)}</div>`);
    if (S.message.trim()) out.push(`<p>${esc(S.message.trim()).replace(/\n/g, '<br>')}</p>`);
    // summary
    const rows = COLS.map(([k, name]) => `<tr><td style="padding:6px 8px;border-bottom:1px solid ${C.line}">${esc(name)}</td><td style="padding:6px 8px;border-bottom:1px solid ${C.line};color:${C.muted}">${Math.round(W[k] / tot * 100)}%</td><td style="padding:6px 8px;border-bottom:1px solid ${C.line};font-weight:700">${st.sc[k] != null ? f1(st.sc[k]) + ' / 4' : '<span style="color:' + C.bad + '">Not taken</span>'}</td></tr>`).join('');
    out.push(`<table style="border-collapse:collapse;margin:14px 0;width:100%;max-width:520px"><tr><th style="text-align:left;padding:6px 8px;font-size:12px;color:${C.muted}">Part</th><th style="text-align:left;padding:6px 8px;font-size:12px;color:${C.muted}">Counts</th><th style="text-align:left;padding:6px 8px;font-size:12px;color:${C.muted}">Score</th></tr>${rows}<tr><td style="padding:8px;font-weight:700">Final exam</td><td></td><td style="padding:8px;font-weight:700;color:${C.accent};font-size:16px">${st.avg.toFixed(1)} / 4 (${Math.round(st.avg / 4 * 100)}%)</td></tr></table>`);
    out.push(`<p>${overallLine(st.avg, missing)}</p>`);
    if (note) out.push(box(`<b>Note from Mr. Brown:</b><br>${esc(note).replace(/\n/g, '<br>')}`, C.soft));
    out.push(`<p style="font-size:12px;color:${C.muted}">Scores are on a 0-4 scale. 4 = you get the hardest problems right, 3 = multi-step problems, 2 = one-step problems, 1 = vocabulary and basic facts. Harder questions count more, so your score is more than just the number right.</p>`);

    // written parts
    if (st.w) st.w.parts.filter(p => p.resp.length && W[p.key] > 0).forEach(p => {
      const right = p.resp.filter(x => x.ok).length;
      const miss = uniq(p.resp.filter(x => !x.ok).map(x => x.topic));
      const strong = uniq(p.resp.filter(x => x.ok && x.lv >= 2).sort((a, b) => b.lv - a.lv).map(x => x.topic)).slice(0, 4);
      out.push(h2(`${esc(p.name)} (written): ${f1(p.score)} / 4`));
      out.push(`<p style="margin:4px 0">${right} of ${p.resp.length} right. ${levelLine(p.key, p.score)}</p>`);
      if (strong.length) out.push(`<p style="margin:4px 0"><b style="color:${C.ok}">Strong:</b> ${strong.map(esc).join(', ')}</p>`);
      if (miss.length) out.push(`<p style="margin:4px 0"><b style="color:${C.bad}">Review:</b> ${miss.map(esc).join(', ')}</p>`);
      p.resp.forEach((x, i) => out.push(writtenQuestion(x, i + 1)));
      if (st.w.seed == null) out.push(`<p style="font-size:12px;color:${C.muted}">This result was saved before full question review was added, so only right/missed is shown.</p>`);
    });

    // circuit practical
    if (st.c && W.ck > 0) {
      const cp = FX.circuitParts(st.c.items);
      const label = x => x.x & 8 ? 'Measure: ' + ((R.CK_MEAS[x.lv] || [])[x.x & 7] || 'task') : 'Find the fault: ' + ((R.CK_LABELS[x.lv] || [])[x.x] || 'fault');
      const miss = st.c.items.filter(x => !x.ok);
      out.push(h2(`Circuit practical (multimeter): ${f1(st.sc.ck)} / 4`));
      out.push(`<p style="margin:4px 0">${st.c.items.length - miss.length} of ${st.c.items.length} tasks right${cp.meas != null ? ` · measuring ${f1(cp.meas)}` : ''}${cp.faults != null ? ` · troubleshooting ${f1(cp.faults)}` : ''}. ${levelLine('ck', st.sc.ck)}</p>`);
      out.push(box(st.c.items.map((x, i) => `<div style="padding:3px 0">${i + 1}. Level ${x.lv} · ${esc(label(x))} · ${mark(x.ok)}</div>`).join('')));
      if (miss.some(x => x.x & 8)) out.push(`<p style="margin:4px 0"><b>Tip:</b> for current, the red lead moves to the mA or 10A jack and the meter goes <i>in</i> the path of the current. For resistance, the power must be off. Ohm's law (R = V ÷ I) and power (P = V × I) use your own two readings.</p>`);
      if (miss.some(x => !(x.x & 8))) out.push(`<p style="margin:4px 0"><b>Tip:</b> to find a fault, measure voltage across each part with the power on. A good wire or closed switch reads about 0 V; an open spot reads the full battery voltage.</p>`);
    }

    // SolidWorks practical
    if (st.d && W.cd > 0) {
      const cp = FX.cadParts(st.d.items);
      const asmItems = st.d.items.filter(y => y.x & 8);
      out.push(h2(`SolidWorks practical: ${f1(st.sc.cd)} / 4`));
      out.push(`<p style="margin:4px 0">Best part drawing: level ${f1(cp.parts)}${cp.asm != null ? ` · best assembly: level ${f1(cp.asm)}` : ''}. Your score is the average of the two. ${levelLine('cd', st.sc.cd)}</p>`);
      out.push(box(st.d.items.map((x, i) => {
        if ((x.x & 8) && x.lv === 1 && (x.x & 7) === 0 && asmItems.length === 1) return `<div style="padding:3px 0">${i + 1}. Assembly round not reached (counts as 0)</div>`;
        const r = x.x & 7;
        return `<div style="padding:3px 0">${i + 1}. ${x.x & 8 ? 'Assembly' : 'Part drawing'} level ${x.lv}: ${r} of 4 checks passed${r >= 4 ? ` <span style="color:${C.ok};font-weight:700">&#10003;</span>` : ''}</div>`;
      }).join('')));
    }
    out.push(`<p style="margin-top:22px">If you have questions about your results, come see me.</p><p>Mr. Brown</p></div>`);
    return out.join('');
  }

  /* ---------- page UI ---------- */
  function students() { return (R && R.results || []).filter(r => !r.bad); }
  // Rows are keyed by student ID now; carry over emails/notes/sent marks saved under the old name + period key.
  function carryOver(list) {
    if (!window.FXStudents) return;
    let changed = false;
    for (const st of list) {
      const k = R.keyOf(st.name, st.period), old = FXStudents.nameKey(st.name, st.period);
      if (k === old) continue;
      for (const m of [S.emails, S.notes, S.sent]) if (m[old] != null && m[k] == null) { m[k] = m[old]; changed = true; }
    }
    if (changed) save(S);
  }
  function render() {
    const list = students();
    carryOver(list);
    $('rp-count').textContent = list.length ? list.length + ' student' + (list.length > 1 ? 's' : '') : '';
    if (!list.length) { $('rp-rows').innerHTML = '<tr><td colspan="6" class="muted">Read the result codes in step 2 first.</td></tr>'; updateBtn(); return; }
    $('rp-rows').innerHTML = list.map((st, i) => {
      const k = R.keyOf(st.name, st.period), e = emailFor(st), sent = S.sent[k];
      return `<tr data-k="${esc(k)}" data-i="${i}"><td><b>${esc(st.name)}</b><div class="muted small">Period ${st.period} · ${st.avg.toFixed(1)}/4</div></td>
        <td><input class="rp-email" value="${esc(e.email)}" placeholder="student email" style="min-width:220px"><div class="muted small">${e.how === 'pattern' ? 'from pattern' : e.how === 'roster' ? 'from roster' : e.how === 'typed' ? 'typed' : '<span class="bad">no email yet</span>'}</div></td>
        <td><textarea class="rp-note" placeholder="Optional note to this student" style="min-height:44px;min-width:200px;font-family:var(--body)">${esc(S.notes[k] || '')}</textarea></td>
        <td><button class="secondary rp-prev" type="button">Preview</button></td>
        <td class="small rp-st">${sent ? '<span class="good">✓ In Sheet ' + esc(sent) + '</span>' : ''}</td></tr>`;
    }).join('');
    $('rp-rows').querySelectorAll('tr[data-k]').forEach(tr => {
      const k = tr.dataset.k;
      tr.querySelector('.rp-email').onchange = ev => { const v = ev.target.value.trim(); if (v) S.emails[k] = v; else delete S.emails[k]; save(S); render(); };
      tr.querySelector('.rp-note').oninput = ev => { S.notes[k] = ev.target.value; save(S); };
      tr.querySelector('.rp-prev').onclick = () => preview(students()[+tr.dataset.i]);
    });
    updateBtn();
  }
  function updateBtn() {
    const list = students(), ready = list.filter(st => EMAIL.test(emailFor(st).email)).length;
    $('rp-send').textContent = list.length ? `Save ${ready} report${ready === 1 ? '' : 's'} to the Sheet` : 'Save reports to the Sheet';
    $('rp-send').disabled = !ready || !FX.SHEET_URL;
    $('rp-missing').textContent = list.length && ready < list.length ? `${list.length - ready} student${list.length - ready > 1 ? 's have' : ' has'} no email yet and will be skipped.` : '';
  }
  function preview(st) {
    const e = emailFor(st);
    $('rp-preview').innerHTML = `<div class="muted small">To: <b>${esc(e.email || '(no email)')}</b> · Subject: <b>${esc(S.subject)}</b></div><div style="background:#fff;color:#1d1a16;border:1px solid var(--line);border-radius:10px;padding:16px;margin-top:8px;max-height:640px;overflow:auto">${buildReport(st)}</div>`;
    $('rp-preview').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  async function sendAll() {
    const list = students().filter(st => EMAIL.test(emailFor(st).email));
    if (!list.length) return;
    $('rp-send').disabled = true;
    let ok = 0, fail = 0;
    for (const st of list) {
      const k = R.keyOf(st.name, st.period), tr = $('rp-rows').querySelector(`tr[data-k="${CSS.escape(k)}"]`), cell = tr && tr.querySelector('.rp-st');
      if (cell) cell.innerHTML = '<span class="muted">Saving…</span>';
      const html = buildReport(st);
      try {
        const r = await fetch(FX.SHEET_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'report', key: k, email: emailFor(st).email, name: st.name, period: st.period, final: Math.round(st.avg * 10) / 10, subject: S.subject, html }) });
        const j = await r.json();
        if (!j.ok) throw new Error(j.error || 'not saved');
        S.sent[k] = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); save(S); ok++;
        if (cell) cell.innerHTML = `<span class="good">✓ In Sheet ${esc(S.sent[k])}</span>`;
      } catch (err) {
        fail++;
        if (cell) cell.innerHTML = `<span class="bad">Not saved: ${esc(err.message)}</span>`;
      }
      $('rp-status').textContent = `Saved ${ok} of ${list.length}${fail ? ` · ${fail} failed` : ''}…`;
    }
    $('rp-status').textContent = fail ? `Saved ${ok}, ${fail} failed. Press the button again to retry (saving the same student again just updates their report).`
      : `All ${ok} reports are in the Sheet's "Score reports" tab. Open the Sheet and use the Score reports menu to send them.`;
    updateBtn();
  }

  function init(hook) {
    R = hook;
    $('rp-pattern').value = S.pattern; $('rp-roster').value = S.roster; $('rp-subject').value = S.subject; $('rp-message').value = S.message;
    $('rp-pattern').oninput = e => { S.pattern = e.target.value; save(S); render(); };
    $('rp-roster').oninput = e => { S.roster = e.target.value; save(S); render(); };
    $('rp-subject').oninput = e => { S.subject = e.target.value; save(S); };
    $('rp-message').oninput = e => { S.message = e.target.value; save(S); };
    $('rp-send').onclick = sendAll;
    if (!FX.SHEET_URL) $('rp-status').textContent = 'The results Sheet is not connected (SHEET_URL is empty), so reports cannot be saved.';
    render();
  }
  window.FXReports = { init, refresh: () => R && render(), buildReport, splitName };
})();
