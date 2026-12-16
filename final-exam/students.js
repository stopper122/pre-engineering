/* Groups exam results by student for the teacher pages (final-exam-results.html, final-live.html,
   reports.js). The finals store the name as "Last, First #ID", so the student ID is the key:
   a student who typed their name two different ways still gets ONE row. Results with no ID
   (codes made before the ID box existed) join the ID row whose typed name matches, otherwise
   they group by name + period like before. */
(function () {
  'use strict';
  // "Smith, Jo #123456" -> "123456" ('' when there is no ID)
  const idOf = name => { const m = String(name || '').match(/#\s*([0-9A-Za-z-]+)\s*$/); return m ? m[1].toLowerCase() : ''; };
  const bare = name => String(name || '').replace(/\s*#.*$/, '').trim();
  // The old name + period key (the ID is ignored). Reports saved before 2026-12-16 used this.
  const nameKey = (name, period) => bare(name).toLowerCase().replace(/[^a-z,]/g, '') + '|' + period;
  const keyOf = (name, period) => { const id = idOf(name); return id ? 'id:' + id : nameKey(name, period); };

  // list: any records; nameOf/periodOf/timeOf read one record. Returns one group per student:
  // { key, items, name, period, names: [typed names], periods: [periods] }. name/period come from the
  // newest record that has an ID, so the row shows "Last, First #ID".
  function group(list, nameOf, periodOf, timeOf) {
    const groups = new Map(), idsByName = {};
    const add = (k, x) => { if (!groups.has(k)) groups.set(k, []); groups.get(k).push(x); };
    for (const x of list) {
      const id = idOf(nameOf(x)); if (!id) continue;
      add('id:' + id, x);
      (idsByName[nameKey(nameOf(x), periodOf(x))] = idsByName[nameKey(nameOf(x), periodOf(x))] || new Set()).add('id:' + id);
    }
    for (const x of list) {
      if (idOf(nameOf(x))) continue;
      const nk = nameKey(nameOf(x), periodOf(x)), ids = idsByName[nk];
      add(ids && ids.size === 1 ? [...ids][0] : nk, x);
    }
    return [...groups].map(([key, items]) => {
      const withId = items.filter(x => idOf(nameOf(x))), pool = withId.length ? withId : items;
      const top = pool.reduce((a, b) => (+timeOf(b) || 0) > (+timeOf(a) || 0) ? b : a);
      const names = [...new Set(items.map(x => bare(nameOf(x))))];
      const periods = [...new Set(items.map(x => periodOf(x)))];
      return { key, items, name: nameOf(top), period: periodOf(top), names, periods };
    });
  }
  // Notes for the teacher when one student's results came in under different names or periods.
  function flags(g) {
    const out = [];
    if (g.names.length > 1) out.push({ t: 'Typed name ' + g.names.length + ' ways: ' + g.names.join(' / ') });
    if (g.periods.length > 1) out.push({ t: 'Periods entered: ' + g.periods.join(', ') });
    return out;
  }
  window.FXStudents = { idOf, nameKey, keyOf, group, flags };
})();
