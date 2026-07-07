// Profil-Speicherung im localStorage.
// Ein versionierter Schlüssel; bei künftigen Formatänderungen
// Version hochzählen und hier migrieren.
window.IFS_STORAGE = (function () {
  var KEY = 'internet-fuehrerschein.v1';

  function defaultProfile() {
    return {
      name: '',
      avatar: '',
      completed: {},   // { moduleId: true }
      progress: {},    // { moduleId: stepIndex } – Wiedereinstieg mitten in einer Etappe
      rules: [],       // gesammelte Goldene Regeln (Texte)
      examPassed: false,
      examBest: 0,     // beste erreichte Punktzahl
      unlockAll: false // Eltern-Ecke: Reihenfolge-Sperre aufheben
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return defaultProfile();
      var p = JSON.parse(raw);
      // fehlende Felder auffüllen (ältere Speicherstände)
      var d = defaultProfile();
      for (var k in d) if (!(k in p)) p[k] = d[k];
      return p;
    } catch (e) {
      return defaultProfile();
    }
  }

  function save(profile) {
    try {
      localStorage.setItem(KEY, JSON.stringify(profile));
    } catch (e) { /* z.B. voller Speicher – App bleibt nutzbar, nur ohne Persistenz */ }
  }

  function reset() {
    try { localStorage.removeItem(KEY); } catch (e) {}
  }

  return { load: load, save: save, reset: reset, defaultProfile: defaultProfile };
})();
