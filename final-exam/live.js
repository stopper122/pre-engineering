/* Live final-exam progress for Mr. Brown's teacher page (final-live.html).
   The written final and the circuit practical call FXLive.report(...) when a student starts, after every
   answer or task, and when they finish (with their result code). Each attempt is one small record in the
   LabTrack Firebase project (Firestore collection examprogress). Students can only write their own
   records; only a LabTrack teacher login can read them. A failed send waits in this browser and is
   retried, so a dropped connection loses nothing, and the result code on screen stays the backup.
   Classroom CAD has the same sender in src/live.js: keep the record fields the same. */
(function (G) {
  'use strict';
  var FB = { apiKey: 'AIzaSyAjF4FbLRVAIFQUTKFx7z6oj8cNVj-PxEU', project: 'pre-englabtrack' };
  var COLL = 'artifacts/brown-preengineering/public/data/examprogress';
  var LS_AUTH = 'fxLive.auth', LS_PEND = 'fxLive.pending';
  var COURSE = /\/engineering\//.test(location.pathname) ? 'eng' : 'pe';
  function lsGet(k, d) { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function postJSON(url, body, form) {
    return fetch(url, { method: 'POST', headers: { 'Content-Type': form ? 'application/x-www-form-urlencoded' : 'application/json' }, body: form ? body : JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw new Error('auth ' + r.status); return r.json(); });
  }
  // Anonymous Firebase sign-in (same kind LabTrack and the access switches use). Returns {token, uid}.
  function auth() {
    var a = lsGet(LS_AUTH, null), now = Date.now();
    if (a && a.idToken && a.uid && a.exp > now + 60000) return Promise.resolve({ token: a.idToken, uid: a.uid });
    var p = (a && a.refreshToken)
      ? postJSON('https://securetoken.googleapis.com/v1/token?key=' + FB.apiKey, 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(a.refreshToken), true)
          .then(function (j) { return { idToken: j.id_token, refreshToken: j.refresh_token, expiresIn: j.expires_in, localId: j.user_id }; })
      : Promise.reject(new Error('no token'));
    return p.catch(function () {
      return postJSON('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + FB.apiKey, { returnSecureToken: true });
    }).then(function (j) {
      var s = { idToken: j.idToken, refreshToken: j.refreshToken, uid: j.localId, exp: now + (Number(j.expiresIn) || 3600) * 1000 };
      lsSet(LS_AUTH, s);
      return { token: s.idToken, uid: s.uid };
    });
  }
  function val(v) {
    if (v == null) return { nullValue: null };
    if (typeof v === 'boolean') return { booleanValue: v };
    if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
    return { stringValue: String(v) };
  }
  function today(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

  // Send every waiting record (only the newest state of each attempt is kept).
  var flushing = null, timer = null;
  function flush() {
    if (flushing) return flushing;
    var pend = lsGet(LS_PEND, {});
    var keys = Object.keys(pend);
    if (!keys.length) return Promise.resolve();
    var failed = false;
    flushing = auth().then(function (a) {
      return keys.reduce(function (chain, k) {
        return chain.then(function () {
          var rec = pend[k];
          // A record belongs to the sign-in that made it. If this browser got a new sign-in, start a new record
          // (the teacher page keeps the newest record per student, exam and start time).
          if (!rec.docId || rec.uid !== a.uid) { rec.uid = a.uid; rec.docId = a.uid + '_' + rec.exam + '_' + rec.start; }
          var fields = {}; Object.keys(rec).forEach(function (f) { if (f !== 'docId') fields[f] = val(rec[f]); });
          var url = 'https://firestore.googleapis.com/v1/projects/' + FB.project + '/databases/(default)/documents/' + COLL + '/' + rec.docId;
          return fetch(url, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token }, body: JSON.stringify({ fields: fields }) })
            .then(function (r) {
              if (r.status === 401) lsSet(LS_AUTH, null);
              if (!r.ok) throw new Error('save ' + r.status);
              var now = lsGet(LS_PEND, {});
              if (now[k] && now[k].seq === rec.seq) delete now[k]; else if (now[k]) { now[k].docId = rec.docId; now[k].uid = rec.uid; }
              lsSet(LS_PEND, now);
              var sent = lsGet('fxLive.sent', {}); sent[k] = rec.seq; lsSet('fxLive.sent', sent);
              var ids = lsGet('fxLive.ids', {}); ids[k] = { docId: rec.docId, uid: rec.uid };
              var ks = Object.keys(ids); if (ks.length > 30) delete ids[ks[0]]; lsSet('fxLive.ids', ids);
            })
            .catch(function (e) {
              failed = true;
              var now = lsGet(LS_PEND, {}); if (now[k]) { now[k].docId = rec.docId; now[k].uid = rec.uid; lsSet(LS_PEND, now); }
              if (G.console) console.warn('[live] not sent yet:', e && e.message);
            });
        });
      }, Promise.resolve());
    }).catch(function (e) { failed = true; if (G.console) console.warn('[live] offline:', e && e.message); })
      .then(function () {
        flushing = null;
        clearTimeout(timer);
        if (Object.keys(lsGet(LS_PEND, {})).length) timer = setTimeout(flush, failed ? 15000 : 300); // newer answers came in while sending
      });
    return flushing;
  }
  /* r: {exam:'written'|'circuit'|'cad', name, period, start (ms), attempt, status:'working'|'done',
         step (short text), done (answers so far), total (planned, or 0 if it adapts), right, est (level so far 0-4),
         score (final 0-4, when done), code (result code, when done), leaves, detail (short text)} */
  function report(r) {
    if (!r || !r.exam || !r.name || !r.start) return;
    var k = COURSE + '|' + r.exam + '|' + r.start;
    var pend = lsGet(LS_PEND, {}), old = pend[k] || {};
    var seq = (old.seq || lsGet('fxLive.sent', {})[k] || 0) + 1;
    var rec = { course: COURSE, exam: r.exam, name: String(r.name).slice(0, 60), period: Number(r.period) || 0, start: Math.round(+r.start), day: today(new Date(+r.start)),
      attempt: Number(r.attempt) || 1, status: r.status || 'working', step: String(r.step || '').slice(0, 120), done: Number(r.done) || 0, total: Number(r.total) || 0,
      right: Number(r.right) || 0, est: r.est == null ? null : Math.round(r.est * 10) / 10, score: r.score == null ? null : Math.round(r.score * 10) / 10,
      code: r.code ? String(r.code).slice(0, 600) : '', leaves: Number(r.leaves) || 0, detail: String(r.detail || '').slice(0, 300),
      page: location.href.split('?')[0].slice(0, 120), updatedAt: Date.now(), seq: seq };
    if (old.docId) { rec.docId = old.docId; rec.uid = old.uid; } else { var s = lsGet('fxLive.ids', {}); if (s[k]) { rec.docId = s[k].docId; rec.uid = s[k].uid; } }
    pend[k] = rec; lsSet(LS_PEND, pend);
    flush();
  }
  // true once the newest state of this attempt has reached Firebase
  function isSent(exam, start) { return !lsGet(LS_PEND, {})[COURSE + '|' + exam + '|' + start]; }
  if (typeof window !== 'undefined') { setTimeout(flush, 2000); addEventListener('online', flush); }
  G.FXLive = { report: report, flush: flush, isSent: isSent, COURSE: COURSE };
})(typeof window !== 'undefined' ? window : globalThis);
