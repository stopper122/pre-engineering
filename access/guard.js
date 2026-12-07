/* Student access switch for Mr. Brown's student tools.
   Add to a page's <head>:  <script src="https://stopper122.github.io/pre-engineering/access/guard.js"></script>
   (or a relative path on the Pre-Engineering site). The teacher turns tools on/off at
   access-control.html. Settings live in the LabTrack Firebase project (one Firestore doc).
   Tools are ON unless the teacher turned them off. If the check can't reach Firebase, the
   last known setting on this device is used, and if there is none the page opens. */
(function () {
  'use strict';
  var FB = {
    apiKey: 'AIzaSyAjF4FbLRVAIFQUTKFx7z6oj8cNVj-PxEU',
    project: 'pre-englabtrack',
    doc: 'artifacts/brown-preengineering/public/data/inventory/site-access-settings'
  };
  var PE = 'https://stopper122.github.io/pre-engineering/';
  var RB = 'https://stopper122.github.io/robotics/';
  var CAD = 'https://classroom-cad.pages.dev/';
  // site: pe = Pre-Engineering site, rb = Robotics site, cad = Classroom CAD
  // path: file names on that site; param: [name] (present) or [name, value] or [name, '!value']
  var TOOLS = [
    { id: 'pe-practice-gears', group: 'Pre-Engineering: Exams & exam practice', name: 'Gears practice (on the Final Exam Practice page)', site: 'pe', path: ['final-practice.html'], section: 'g', url: PE + 'final-practice.html' },
    { id: 'pe-practice-electricity', group: 'Pre-Engineering: Exams & exam practice', name: 'Electricity practice (on the Final Exam Practice page)', site: 'pe', path: ['final-practice.html'], section: 'e', url: PE + 'final-practice.html' },
    { id: 'pe-final-written', group: 'Pre-Engineering: Exams & exam practice', name: 'Written final (gears + electricity)', site: 'pe', path: ['final-exam.html'], url: PE + 'final-exam.html' },
    { id: 'pe-final-circuit', group: 'Pre-Engineering: Exams & exam practice', name: 'Circuit practical (Multimeter Lab exam mode)', site: 'pe', path: ['multimeter-lab.html'], param: ['exam'], url: PE + 'multimeter-lab.html?exam=1' },
    { id: 'pe-practice-circuit', group: 'Pre-Engineering: Exams & exam practice', name: 'Circuit practical practice (Multimeter Lab practice mode)', site: 'pe', path: ['multimeter-lab.html'], param: ['practice'], without: ['exam'], url: PE + 'multimeter-lab.html?practice=1' },
    { id: 'cad-final', group: 'Pre-Engineering: Exams & exam practice', name: 'SolidWorks practical (Classroom CAD final mode)', site: 'cad', path: ['', 'index.html'], param: ['final'], url: CAD + '?final=1' },
    { id: 'cad-practice', group: 'Pre-Engineering: Exams & exam practice', name: 'SolidWorks practice (Classroom CAD practice mode)', site: 'cad', path: ['', 'index.html'], param: ['practice'], without: ['final'], url: CAD + '?practice=1' },

    { id: 'pe-slicer', group: 'Engineering Labs/Tools', name: 'Slicer Walkthrough', site: 'pe', path: ['slicing-walkthrough.html'], url: PE + 'slicing-walkthrough.html' },
    { id: 'pe-checkin-form', group: 'Engineering Labs/Tools', name: 'SolidWorks check-in form (Google Form link on home page)', link: 'docs.google.com/forms/d/1QXsp70QdbV-KxMI0CM7E56ZYpOQkm4tSfAqWXAxJjK4', url: 'https://docs.google.com/forms/d/1QXsp70QdbV-KxMI0CM7E56ZYpOQkm4tSfAqWXAxJjK4/viewform', note: 'Google Form: turning it off hides the link on the home page, but the form itself stays open.' },

    { id: 'pe-catapult-assembly', group: 'Engineering Labs/Tools', name: 'Catapult Launcher Assembly tutorial', site: 'pe', path: ['catapult-assembly.html'], url: PE + 'catapult-assembly.html' },
    { id: 'pe-catapult-build-lab', group: 'Engineering Labs/Tools', name: 'Catapult Build Lab (3D steps)', site: 'pe', path: ['catapult-build-lab.html'], url: PE + 'catapult-build-lab.html' },
    { id: 'pe-catapult-builder', group: 'Engineering Labs/Tools', name: 'Catapult Builder', site: 'pe', path: ['catapult-builder.html'], url: PE + 'catapult-builder.html' },
    { id: 'pe-catapult-launch', group: 'Engineering Labs/Tools', name: 'Catapult Launch Lab', site: 'pe', path: ['catapult-launch-lab.html'], url: PE + 'catapult-launch-lab.html' },
    { id: 'cad-app', group: 'Engineering Labs/Tools', name: 'Classroom CAD (regular mode)', site: 'cad', path: null, without: ['final', 'practice'], url: CAD },

    { id: 'pe-ev-lab', group: 'Engineering Labs/Tools', name: 'EV Design & Test Lab', site: 'pe', path: ['ev-design-lab.html'], url: PE + 'ev-design-lab.html' },
    { id: 'pe-multimeter', group: 'Engineering Labs/Tools', name: 'Multimeter Lab (regular practice mode)', site: 'pe', path: ['multimeter-lab.html'], without: ['exam', 'practice'], url: PE + 'multimeter-lab.html' },

    { id: 'pe-labtrack', group: 'Engineering Labs/Tools', name: 'LabTrack Live (materials & tools checkout)', site: 'pe', path: ['lab-manager/', 'lab-manager/index.html'], url: PE + 'lab-manager/' },

    { id: 'rb-gears-practice', group: 'Robotics', name: 'Gears final practice', site: 'rb', path: ['gears-practice.html'], url: RB + 'gears-practice.html' },
    { id: 'rb-final', group: 'Robotics', name: 'Programming final (Robot Field Sim, graded)', site: 'rb', path: ['robot-field-sim.html', 'robot-field-sim-beta.html'], param: ['final', '!practice'], without: ['practice'], url: RB + 'robot-field-sim.html?final=1' },
    { id: 'rb-final-practice', group: 'Robotics', name: 'Programming final practice', site: 'rb', path: ['robot-field-sim.html', 'robot-field-sim-beta.html'], param: [['final', 'practice'], ['practice']], url: RB + 'robot-field-sim.html?final=practice' },
    { id: 'rb-field-sim', group: 'Robotics', name: 'Robot Field Sim (regular mode)', site: 'rb', path: ['robot-field-sim.html', 'robot-field-sim-beta.html'], without: ['final', 'practice'], url: RB + 'robot-field-sim.html' },
    { id: 'rb-build-lab', group: 'Robotics', name: 'IQ Build Lab', site: 'rb', path: ['iq-build-lab.html'], url: RB + 'iq-build-lab.html' },
    { id: 'rb-controller', group: 'Robotics', name: 'Controller Guide', site: 'rb', path: ['controller-guide.html'], url: RB + 'controller-guide.html' },
    { id: 'rb-controller-test', group: 'Robotics', name: 'Controller Test', site: 'rb', path: ['controller-test.html'], url: RB + 'controller-test.html' },
    { id: 'rb-sumo', group: 'Robotics', name: 'Sumo Bot Starter Guide', site: 'rb', path: ['sumo-bot-guide.html'], url: RB + 'sumo-bot-guide.html' }
  ];

  var LS_STATE = 'peAccess.state', LS_AUTH = 'peAccess.auth', LS_TEACHER = 'peAccess.teacherDevice';
  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  // Which site + file is a URL? Returns {site, file, params} or null.
  function where(u) {
    var url;
    try { url = new URL(u, location.href); } catch (e) { return null; }
    var p = url.pathname, h = url.hostname, m;
    if (/(^|\.)classroom-cad\.pages\.dev$/.test(h)) return { site: 'cad', file: p.replace(/^\//, ''), params: url.searchParams };
    if ((m = p.match(/\/pre-engineering\/(.*)$/))) return { site: 'pe', file: m[1], params: url.searchParams };
    if ((m = p.match(/\/robotics\/(.*)$/))) return { site: 'rb', file: m[1], params: url.searchParams };
    return { site: null, file: p, params: url.searchParams, href: url.href };
  }
  function matches(t, w, rawHref) {
    if (!w) return false;
    if (t.link) return (rawHref || '').indexOf(t.link) >= 0;
    if (t.site !== w.site) return false;
    if (t.path && t.path.indexOf(w.file) < 0) return false;
    if (t.without && t.without.some(function (k) { return w.params.has(k); })) return false;
    if (t.param) {
      var alts = Array.isArray(t.param[0]) ? t.param : [t.param];
      var ok = alts.some(function (pr) {
        var k = pr[0], v = pr[1];
        if (!w.params.has(k)) return false;
        if (v == null) return true;
        if (v.charAt(0) === '!') return w.params.get(k) !== v.slice(1);
        return w.params.get(k) === v;
      });
      if (!ok) return false;
    }
    return true;
  }
  function toolsFor(href) { var w = where(href); return TOOLS.filter(function (t) { return matches(t, w, href); }); }

  function timeout(ms) { return new Promise(function (_, rej) { setTimeout(function () { rej(new Error('timeout')); }, ms); }); }
  function postJSON(url, body, form) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': form ? 'application/x-www-form-urlencoded' : 'application/json' },
      body: form ? body : JSON.stringify(body)
    }).then(function (r) { if (!r.ok) throw new Error('auth ' + r.status); return r.json(); });
  }
  // Students read the setting with an anonymous Firebase sign-in (the same kind LabTrack uses).
  function token() {
    var a = lsGet(LS_AUTH), now = Date.now();
    if (a && a.idToken && a.exp > now + 60000) return Promise.resolve(a.idToken);
    var p = (a && a.refreshToken)
      ? postJSON('https://securetoken.googleapis.com/v1/token?key=' + FB.apiKey,
          'grant_type=refresh_token&refresh_token=' + encodeURIComponent(a.refreshToken), true)
          .then(function (j) { return { idToken: j.id_token, refreshToken: j.refresh_token, expiresIn: j.expires_in }; })
      : Promise.reject(new Error('no token'));
    return p.catch(function () {
      return postJSON('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + FB.apiKey, { returnSecureToken: true });
    }).then(function (j) {
      lsSet(LS_AUTH, { idToken: j.idToken, refreshToken: j.refreshToken, exp: now + (Number(j.expiresIn) || 3600) * 1000 });
      return j.idToken;
    });
  }
  function readOff(fields) {
    var off = {}, m = fields && fields.off && fields.off.mapValue && fields.off.mapValue.fields;
    if (m) Object.keys(m).forEach(function (k) { if (m[k].booleanValue) off[k] = true; });
    return off;
  }
  function fetchState() {
    var url = 'https://firestore.googleapis.com/v1/projects/' + FB.project + '/databases/(default)/documents/' + FB.doc;
    return token().then(function (t) {
      return fetch(url, { headers: { Authorization: 'Bearer ' + t }, cache: 'no-store' });
    }).then(function (r) {
      if (r.status === 404) return { off: {} };
      if (r.status === 401 || r.status === 403) { lsSet(LS_AUTH, null); }
      if (!r.ok) throw new Error('read ' + r.status);
      return r.json().then(function (j) {
        var f = j.fields || {};
        return { off: readOff(f), message: f.message && f.message.stringValue || '' };
      });
    }).then(function (s) { s.at = Date.now(); lsSet(LS_STATE, s); return s; });
  }
  // Fresh setting if we can get it in 6 s, else the last one this device saw, else everything on.
  function getState() {
    return Promise.race([fetchState(), timeout(6000)]).catch(function (e) {
      if (window.console) console.warn('[access] using last known setting:', e && e.message);
      return lsGet(LS_STATE) || { off: {} };
    });
  }

  var isTeacher = !!lsGet(LS_TEACHER);
  var api = { TOOLS: TOOLS, isTeacher: isTeacher, state: null, ready: false,
    // For pages with several switchable parts: is part `key` of this page off for students?
    sectionOff: function (key) {
      var st = api.state; if (!st || !st.off) return false;
      return toolsFor(location.href).some(function (t) { return t.section === key && st.off[t.id]; });
    }, toolsFor: toolsFor, where: where, getState: getState, fetchState: fetchState,
    setTeacherDevice: function (on) { lsSet(LS_TEACHER, on ? { at: Date.now() } : null); } };
  window.PEAccess = api;

  var script = document.currentScript;
  if (script && script.hasAttribute('data-registry-only')) return;

  var mine = toolsFor(location.href);
  var hideStyle = null;
  if (mine.length && !isTeacher) {
    hideStyle = document.createElement('style');
    hideStyle.textContent = 'html{visibility:hidden!important}';
    document.head.appendChild(hideStyle);
    setTimeout(function () { if (hideStyle) { hideStyle.remove(); hideStyle = null; } }, 8000);
  }
  function domReady(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function home() {
    var w = where(location.href);
    if (w && w.site === 'rb') return RB;
    return PE;
  }
  function blockPage(tool, state) {
    var body = document.createElement('body');
    body.innerHTML =
      '<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;background:#f4f6fb;font-family:Lexend,Segoe UI,Arial,sans-serif;color:#1f2937">' +
      '<div style="max-width:460px;width:100%;background:#fff;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.08);padding:32px;text-align:center">' +
      '<div style="font-size:52px;line-height:1">&#128274;</div>' +
      '<h1 style="font-size:24px;margin:14px 0 8px">Not available right now</h1>' +
      '<p style="font-size:16px;margin:0 0 6px"><b>' + esc(tool.name) + '</b> is turned off for now.</p>' +
      '<p style="font-size:15px;color:#4b5563;margin:0 0 20px">' + esc(state.message || 'Your teacher will turn it back on when it is time to use it. If you think you should have it now, ask Mr. Brown.') + '</p>' +
      '<a href="' + home() + '" style="display:inline-block;background:#2563eb;color:#fff;text-decoration:none;padding:10px 18px;border-radius:10px;font-weight:600">Back to the home page</a>' +
      '<p style="font-size:12px;color:#9ca3af;margin:18px 0 0">Already turned back on? <a href="javascript:location.reload()" style="color:#6b7280">Reload this page</a></p>' +
      '</div></div>';
    document.title = 'Not available right now';
    document.body ? document.documentElement.replaceChild(body, document.body) : document.documentElement.appendChild(body);
    document.documentElement.style.overflow = 'auto';
  }
  function teacherBanner(names) {
    var d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:2147483647;background:#b91c1c;color:#fff;font:600 13px/1.3 Segoe UI,Arial,sans-serif;padding:8px 14px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer';
    d.textContent = 'OFF for students: ' + names.join(', ') + ' (you see it because this is a teacher device) ×';
    d.onclick = function () { d.remove(); };
    document.body.appendChild(d);
  }
  // Hide (students) or tag (teacher) links on this page that point at turned-off tools.
  function markLinks(off) {
    var self = location.href.split('#')[0];
    Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || /^javascript:/i.test(href)) return;
      if (a.href.split('#')[0] === self) return;
      var all = toolsFor(a.href), parts = all.filter(function (t) { return t.section; });
      var hits = all.filter(function (t) { return !t.section && off[t.id]; });
      if (parts.length && parts.every(function (t) { return off[t.id]; })) hits = hits.concat(parts);
      if (!hits.length) return;
      var card = a.classList.contains('card') ? a : a.closest('.card');
      if (isTeacher) {
        var tag = document.createElement('span');
        tag.textContent = ' OFF for students';
        tag.style.cssText = 'display:inline-block;margin-left:6px;background:#b91c1c;color:#fff;font:700 11px Arial,sans-serif;padding:2px 7px;border-radius:999px;vertical-align:middle';
        (card && card.querySelector('h3,h2,strong,b') || a).appendChild(tag);
        return;
      }
      if (card) { card.style.display = 'none'; card.setAttribute('data-access-off', '1'); }
      else {
        a.removeAttribute('href'); a.style.opacity = '.5'; a.style.pointerEvents = 'none';
        a.title = 'Turned off right now';
      }
    });
    if (isTeacher) return;
    // Hide a home-page section whose cards are all off.
    Array.prototype.forEach.call(document.querySelectorAll('section'), function (sec) {
      var cards = sec.querySelectorAll('.card');
      if (!cards.length) return;
      var shown = Array.prototype.filter.call(cards, function (c) { return c.getAttribute('data-access-off') !== '1' && c.style.display !== 'none'; });
      if (!shown.length && sec.querySelector('[data-access-off]')) sec.style.display = 'none';
    });
  }

  if (script && script.hasAttribute('data-no-block')) return;
  getState().then(function (state) {
    var off = state.off || {};
    api.state = state;
    var blockedBy = mine.filter(function (t) { return off[t.id] && !t.section; });
    var sectionsOff = mine.filter(function (t) { return off[t.id] && t.section; });
    domReady(function () {
      if (blockedBy.length && !isTeacher) blockPage(blockedBy[blockedBy.length - 1], state);
      else {
        markLinks(off);
        var tagged = blockedBy.concat(sectionsOff);
        if (tagged.length && isTeacher) teacherBanner(tagged.map(function (t) { return t.name; }));
      }
      if (hideStyle) { hideStyle.remove(); hideStyle = null; }
      api.ready = true;
      try { window.dispatchEvent(new CustomEvent('peaccess', { detail: state })); } catch (e) {}
    });
  });
})();
