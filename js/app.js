// =============================================================
// Internet-Führerschein – Rendering-Engine
// Ansichten: setup, home (Lernstraße), module (Etappen-Player),
// badge (Verleihung), exam (Prüfung), cert (Urkunde), parents.
// Muster: Zustand ändern -> render() zeichnet die Ansicht neu.
// =============================================================
(function () {
  'use strict';

  var C = window.IFS_CONTENT;
  var Storage = window.IFS_STORAGE;
  var P = Storage.load();

  var app = document.getElementById('app');
  var view = { screen: P.name ? 'home' : 'setup' };

  // Prüfungs-Zustand (nur während eines Durchlaufs, nicht gespeichert)
  var exam = null;

  // ---------- Helfer ----------

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Kleiner Formatierer für Inhaltstexte: **fett** und Zeilenumbrüche
  function fmt(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }

  function save() { Storage.save(P); }

  function go(next) {
    view = next;
    render();
    window.scrollTo(0, 0);
  }

  function totalStations() { return C.modules.length + 1; } // + Prüfung

  function completedCount() {
    var n = 0;
    C.modules.forEach(function (m) { if (P.completed[m.id]) n++; });
    if (P.examPassed) n++;
    return n;
  }

  function allModulesDone() {
    return C.modules.every(function (m) { return P.completed[m.id]; });
  }

  function moduleUnlocked(i) {
    if (P.unlockAll || i === 0) return true;
    return !!P.completed[C.modules[i - 1].id];
  }

  function confetti() {
    var box = document.createElement('div');
    box.className = 'confetti';
    var chars = ['🎉', '⭐', '✨', '🎊', '🦊'];
    for (var i = 0; i < 36; i++) {
      var s = document.createElement('span');
      s.textContent = chars[i % chars.length];
      s.style.left = (Math.random() * 100) + 'vw';
      s.style.animationDelay = (Math.random() * 0.8) + 's';
      s.style.fontSize = (16 + Math.random() * 22) + 'px';
      box.appendChild(s);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 4200);
  }

  function mascotHtml() {
    return '<span class="mascot" aria-hidden="true">' + C.mascot.emoji + '</span>';
  }

  // ---------- Ansicht: Erster Start (Name + Avatar) ----------

  function renderSetup() {
    var avatarBtns = C.avatars.map(function (a) {
      return '<button class="avatar-btn" data-avatar="' + a + '">' + a + '</button>';
    }).join('');

    app.innerHTML =
      '<div class="card setup-card">' +
        '<div class="setup-hero">' + mascotHtml() + '</div>' +
        '<h1>Internet-Führerschein</h1>' +
        '<p class="lead">Hallo! Ich bin <strong>' + esc(C.mascot.name) + '</strong>. ' +
        'Zusammen mit einem Erwachsenen machst du hier deinen Führerschein für das Internet – ' +
        'in 11 Etappen plus großer Prüfung!</p>' +
        '<label class="field-label" for="name-input">Wie sollen wir dich nennen?</label>' +
        '<input id="name-input" maxlength="20" placeholder="Vorname oder Spitzname" autocomplete="off">' +
        '<p class="hint">💡 Nur dein Vorname oder ein Spitzname reicht völlig – ' +
        'mehr verrät man im Internet sowieso nicht. Erste Lektion geschafft!</p>' +
        '<p class="field-label">Such dir dein Bild aus:</p>' +
        '<p class="hint">💡 Im Internet nimmt man besser so ein Bild statt einem echten Foto. Warum? Das lernst du in Etappe 6!</p>' +
        '<div class="avatar-grid">' + avatarBtns + '</div>' +
        '<button id="btn-start" class="btn btn-primary btn-big" disabled>Los geht’s! 🚀</button>' +
      '</div>';

    var chosen = '';
    var input = document.getElementById('name-input');
    var startBtn = document.getElementById('btn-start');

    function update() {
      startBtn.disabled = !(input.value.trim() && chosen);
    }
    input.addEventListener('input', update);
    app.querySelectorAll('.avatar-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        chosen = b.getAttribute('data-avatar');
        app.querySelectorAll('.avatar-btn').forEach(function (x) { x.classList.remove('selected'); });
        b.classList.add('selected');
        update();
      });
    });
    startBtn.addEventListener('click', function () {
      P.name = input.value.trim();
      P.avatar = chosen;
      save();
      go({ screen: 'home' });
    });
  }

  // ---------- Ansicht: Lernstraße (Startseite) ----------

  function renderHome() {
    var done = completedCount();
    var total = totalStations();
    var pct = Math.round(done / total * 100);

    var stations = C.modules.map(function (m, i) {
      var isDone = !!P.completed[m.id];
      var unlocked = moduleUnlocked(i);
      var cls = isDone ? 'done' : (unlocked ? 'open' : 'locked');
      var status = isDone
        ? '<span class="station-badge" title="' + esc(m.badge.name) + '">' + m.badge.emoji + ' ✔</span>'
        : (unlocked ? '<span class="station-go">Los! ➜</span>' : '<span class="station-lock">🔒</span>');
      var resume = (!isDone && unlocked && P.progress[m.id] > 0)
        ? '<span class="station-resume">Weiter bei Schritt ' + (P.progress[m.id] + 1) + '</span>' : '';
      return '<button class="station ' + cls + '" data-module="' + i + '" ' + (unlocked ? '' : 'disabled') + '>' +
        '<span class="station-num">' + (i + 1) + '</span>' +
        '<span class="station-icon">' + m.icon + '</span>' +
        '<span class="station-text"><strong>' + esc(m.title) + '</strong>' +
        '<small>' + esc(m.goal) + '</small>' + resume + '</span>' +
        status +
      '</button>';
    }).join('');

    var examUnlocked = allModulesDone() || P.unlockAll;
    var examCls = P.examPassed ? 'done' : (examUnlocked ? 'open exam-open' : 'locked');
    var examStatus = P.examPassed
      ? '<span class="station-badge">🏆 ✔</span>'
      : (examUnlocked ? '<span class="station-go">Los! ➜</span>' : '<span class="station-lock">🔒</span>');
    stations += '<button class="station station-exam ' + examCls + '" data-exam="1" ' + (examUnlocked ? '' : 'disabled') + '>' +
      '<span class="station-num">12</span>' +
      '<span class="station-icon">' + C.exam.icon + '</span>' +
      '<span class="station-text"><strong>' + esc(C.exam.title) + '</strong>' +
      '<small>' + (examUnlocked ? 'Du bist bereit!' : 'Schließe erst alle Etappen ab') + '</small></span>' +
      examStatus +
    '</button>';

    var rulesHtml = P.rules.length
      ? P.rules.map(function (r) { return '<li>📜 ' + esc(r) + '</li>'; }).join('')
      : '<li class="empty">Noch leer – Goldene Regeln sammelst du in den Etappen!</li>';

    app.innerHTML =
      '<header class="home-head">' +
        '<div class="home-hello">' + mascotHtml() +
          '<div><h1>Hallo, ' + esc(P.name) + '! <span class="avatar-inline">' + esc(P.avatar) + '</span></h1>' +
          '<p class="lead">Deine Reise zum Internet-Führerschein</p></div>' +
        '</div>' +
        '<div class="progress-wrap" role="img" aria-label="' + done + ' von ' + total + ' Etappen geschafft">' +
          '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          '<span class="progress-text">' + done + ' von ' + total + ' Etappen geschafft</span>' +
        '</div>' +
        (P.examPassed ? '<button id="btn-cert" class="btn btn-gold">🎓 Deine Urkunde ansehen</button>' : '') +
      '</header>' +
      '<details class="chest"><summary>🧰 Schatzkiste: Goldene Regeln (' + P.rules.length + ')</summary>' +
        '<ul class="rules-list">' + rulesHtml + '</ul></details>' +
      '<div class="road">' + stations + '</div>' +
      '<footer class="home-foot">' +
        '<button id="btn-parents" class="btn btn-ghost">👨‍👩‍👧 Eltern-Ecke</button>' +
      '</footer>';

    app.querySelectorAll('.station[data-module]').forEach(function (b) {
      b.addEventListener('click', function () {
        go({ screen: 'module', m: parseInt(b.getAttribute('data-module'), 10) });
      });
    });
    var examBtn = app.querySelector('.station[data-exam]');
    if (examBtn && !examBtn.disabled) {
      examBtn.addEventListener('click', function () {
        exam = null;
        go({ screen: 'exam' });
      });
    }
    document.getElementById('btn-parents').addEventListener('click', function () { go({ screen: 'parents' }); });
    var certBtn = document.getElementById('btn-cert');
    if (certBtn) certBtn.addEventListener('click', function () { go({ screen: 'cert' }); });
  }

  // ---------- Ansicht: Etappen-Player ----------

  function renderModule() {
    var m = C.modules[view.m];
    var si = P.progress[m.id] || 0;
    if (si >= m.steps.length) si = 0; // Sicherheit bei Inhaltsänderungen
    var step = m.steps[si];

    var pct = Math.round(si / m.steps.length * 100);

    app.innerHTML =
      '<header class="module-head">' +
        '<button id="btn-back" class="btn btn-ghost btn-small">← Lernstraße</button>' +
        '<div class="module-title">' + m.icon + ' <strong>' + esc(m.title) + '</strong></div>' +
        '<div class="progress-bar slim"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<span class="step-count">Schritt ' + (si + 1) + ' von ' + m.steps.length + '</span>' +
      '</header>' +
      '<div id="step-area"></div>' +
      '<div class="step-nav"><button id="btn-next" class="btn btn-primary btn-big" disabled>Weiter ➜</button></div>';

    document.getElementById('btn-back').addEventListener('click', function () {
      P.progress[m.id] = si; save();
      go({ screen: 'home' });
    });

    var nextBtn = document.getElementById('btn-next');
    nextBtn.addEventListener('click', function () {
      if (step.type === 'rule' && P.rules.indexOf(step.rule) === -1) {
        P.rules.push(step.rule);
      }
      if (si + 1 >= m.steps.length) {
        P.completed[m.id] = true;
        delete P.progress[m.id];
        save();
        go({ screen: 'badge', m: view.m });
      } else {
        P.progress[m.id] = si + 1;
        save();
        render();
        window.scrollTo(0, 0);
      }
    });

    renderStep(step, document.getElementById('step-area'), function enableNext(label) {
      if (label) nextBtn.textContent = label;
      nextBtn.disabled = false;
    });
  }

  // Zeichnet einen Schritt in den Container; ready(label?) schaltet "Weiter" frei.
  function renderStep(step, area, ready) {
    switch (step.type) {
      case 'info': return renderInfo(step, area, ready);
      case 'quiz': return renderQuiz(step, area, ready, null);
      case 'truefalse': return renderTrueFalse(step, area, ready);
      case 'sort': return renderSort(step, area, ready);
      case 'scenario': return renderScenario(step, area, ready);
      case 'together': return renderTogether(step, area, ready);
      case 'rule': return renderRule(step, area, ready);
      default:
        area.innerHTML = '<div class="card"><p>Unbekannter Schritt-Typ: ' + esc(step.type) + '</p></div>';
        ready();
    }
  }

  function tipHtml(tip) {
    return tip ? '<div class="tip-box">👨‍👩‍👧 <strong>Eltern-Tipp:</strong> ' + fmt(tip) + '</div>' : '';
  }

  function renderInfo(step, area, ready) {
    area.innerHTML =
      '<div class="card info-card">' +
        '<div class="speaker">' + mascotHtml() + '</div>' +
        (step.title ? '<h2>' + esc(step.title) + '</h2>' : '') +
        '<p class="content-text">' + fmt(step.text) + '</p>' +
        tipHtml(step.tip) +
      '</div>';
    ready();
  }

  // onResult: für die Prüfung (bekommt true/false); sonst null
  function renderQuiz(step, area, ready, onResult) {
    var opts = step.options.map(function (o, i) {
      return '<button class="option" data-i="' + i + '">' + esc(o.text) + '</button>';
    }).join('');
    area.innerHTML =
      '<div class="card">' +
        '<h2 class="question">❓ ' + esc(step.question) + '</h2>' +
        '<div class="options">' + opts + '</div>' +
        '<div class="explain" hidden></div>' +
      '</div>';

    var explainBox = area.querySelector('.explain');
    area.querySelectorAll('.option').forEach(function (b) {
      b.addEventListener('click', function () {
        if (explainBox.hidden === false) return; // schon beantwortet
        var i = parseInt(b.getAttribute('data-i'), 10);
        var correct = !!step.options[i].correct;
        area.querySelectorAll('.option').forEach(function (x, xi) {
          x.disabled = true;
          if (step.options[xi].correct) x.classList.add('correct');
        });
        if (!correct) b.classList.add('wrong');
        explainBox.innerHTML = (correct ? '✅ Richtig! ' : '💡 Nicht ganz: ') + fmt(step.explain);
        explainBox.hidden = false;
        if (onResult) onResult(correct);
        ready();
      });
    });
  }

  function renderTrueFalse(step, area, ready) {
    var rows = step.statements.map(function (s, i) {
      return '<div class="tf-row" data-i="' + i + '">' +
        '<p class="tf-text">' + esc(s.text) + '</p>' +
        '<div class="tf-btns">' +
          '<button class="option tf-btn" data-a="true">Stimmt ✔</button>' +
          '<button class="option tf-btn" data-a="false">Stimmt nicht ✘</button>' +
        '</div>' +
        '<div class="explain" hidden></div>' +
      '</div>';
    }).join('');
    area.innerHTML = '<div class="card"><h2 class="question">🤔 ' + esc(step.title || 'Stimmt das?') + '</h2>' + rows + '</div>';

    var answered = 0;
    area.querySelectorAll('.tf-row').forEach(function (row) {
      var i = parseInt(row.getAttribute('data-i'), 10);
      var st = step.statements[i];
      row.querySelectorAll('.tf-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          var picked = b.getAttribute('data-a') === 'true';
          row.querySelectorAll('.tf-btn').forEach(function (x) {
            x.disabled = true;
            if ((x.getAttribute('data-a') === 'true') === st.answer) x.classList.add('correct');
          });
          if (picked !== st.answer) b.classList.add('wrong');
          var ex = row.querySelector('.explain');
          ex.innerHTML = (picked === st.answer ? '✅ ' : '💡 ') + fmt(st.explain);
          ex.hidden = false;
          answered++;
          if (answered === step.statements.length) ready();
        });
      });
    });
  }

  function renderSort(step, area, ready) {
    var rows = step.items.map(function (it, i) {
      return '<div class="tf-row" data-i="' + i + '">' +
        '<p class="tf-text">' + esc(it.text) + '</p>' +
        '<div class="tf-btns">' +
          '<button class="option tf-btn" data-b="A">' + esc(step.bucketA) + '</button>' +
          '<button class="option tf-btn" data-b="B">' + esc(step.bucketB) + '</button>' +
        '</div>' +
        '<div class="explain" hidden></div>' +
      '</div>';
    }).join('');
    area.innerHTML = '<div class="card"><h2 class="question">🧺 ' + esc(step.title) + '</h2>' + rows + '</div>';

    var answered = 0;
    area.querySelectorAll('.tf-row').forEach(function (row) {
      var i = parseInt(row.getAttribute('data-i'), 10);
      var it = step.items[i];
      row.querySelectorAll('.tf-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          var picked = b.getAttribute('data-b');
          row.querySelectorAll('.tf-btn').forEach(function (x) {
            x.disabled = true;
            if (x.getAttribute('data-b') === it.bucket) x.classList.add('correct');
          });
          var ok = picked === it.bucket;
          if (!ok) b.classList.add('wrong');
          var ex = row.querySelector('.explain');
          ex.innerHTML = ok
            ? '✅ Richtig!' + (it.explain ? ' ' + fmt(it.explain) : '')
            : '💡 ' + (it.explain ? fmt(it.explain) : 'Das gehört zu: ' + esc(it.bucket === 'A' ? step.bucketA : step.bucketB));
          ex.hidden = false;
          answered++;
          if (answered === step.items.length) ready();
        });
      });
    });
  }

  function renderScenario(step, area, ready) {
    var chat = (step.chat || []).map(function (msg) {
      return '<div class="bubble ' + (msg.from === 'me' ? 'me' : 'them') + '">' + esc(msg.text) + '</div>';
    }).join('');
    var opts = step.options.map(function (o, i) {
      return '<button class="option" data-i="' + i + '">' + esc(o.text) + '</button>';
    }).join('');
    area.innerHTML =
      '<div class="card">' +
        (step.title ? '<h2 class="question">💬 ' + esc(step.title) + '</h2>' : '') +
        '<div class="chat">' + chat + '</div>' +
        '<p class="content-text"><strong>' + esc(step.question) + '</strong></p>' +
        '<div class="options">' + opts + '</div>' +
        '<div class="explain" hidden></div>' +
      '</div>';

    var explainBox = area.querySelector('.explain');
    area.querySelectorAll('.option').forEach(function (b) {
      b.addEventListener('click', function () {
        if (explainBox.hidden === false) return;
        var i = parseInt(b.getAttribute('data-i'), 10);
        var o = step.options[i];
        area.querySelectorAll('.option').forEach(function (x) { x.disabled = true; });
        b.classList.add(o.verdict === 'good' ? 'correct' : (o.verdict === 'ok' ? 'okish' : 'wrong'));
        var icon = o.verdict === 'good' ? '🌟 ' : (o.verdict === 'ok' ? '🙂 ' : '💡 ');
        explainBox.innerHTML = icon + fmt(o.feedback);
        explainBox.hidden = false;
        ready();
      });
    });
  }

  function renderTogether(step, area, ready) {
    area.innerHTML =
      '<div class="card together-card">' +
        '<h2>🤝 ' + esc(step.title) + '</h2>' +
        '<p class="content-text">' + fmt(step.text) + '</p>' +
        tipHtml(step.tip) +
        '<p class="hint">Diese Aufgabe macht ihr zu zweit – ohne Eile. Klickt danach auf „Erledigt“.</p>' +
      '</div>';
    ready('Erledigt! ✔ Weiter ➜');
  }

  function renderRule(step, area, ready) {
    area.innerHTML =
      '<div class="card rule-card">' +
        '<div class="rule-scroll">📜</div>' +
        '<h2>Goldene Regel</h2>' +
        '<p class="rule-text">„' + esc(step.rule) + '“</p>' +
        '<p class="content-text">' + fmt(step.text) + '</p>' +
      '</div>';
    ready('In die Schatzkiste! 🧰 ➜');
  }

  // ---------- Ansicht: Abzeichen-Verleihung ----------

  function renderBadge() {
    var m = C.modules[view.m];
    var isLast = allModulesDone() && !P.examPassed;
    app.innerHTML =
      '<div class="card award-card">' +
        '<div class="award-emoji">' + m.badge.emoji + '</div>' +
        '<h1>Abzeichen verdient!</h1>' +
        '<p class="lead">' + esc(P.name) + ', du bist jetzt offiziell:</p>' +
        '<p class="award-name">„' + esc(m.badge.name) + '“</p>' +
        '<p class="content-text">' + esc(C.mascot.emoji) + ' ' + esc(C.mascot.name) + ' ist mächtig stolz auf dich!' +
        (isLast ? '<br><br><strong>Und jetzt… ist die große Prüfung freigeschaltet! 🏆</strong>' : '') + '</p>' +
        '<button id="btn-home" class="btn btn-primary btn-big">Zurück zur Lernstraße ➜</button>' +
      '</div>';
    confetti();
    document.getElementById('btn-home').addEventListener('click', function () { go({ screen: 'home' }); });
  }

  // ---------- Ansicht: Prüfung ----------

  function renderExam() {
    var E = C.exam;

    if (!exam) {
      app.innerHTML =
        '<div class="card exam-card">' +
          '<div class="award-emoji">' + E.icon + '</div>' +
          '<h1>' + esc(E.title) + '</h1>' +
          '<p class="content-text">' + fmt(E.intro) + '</p>' +
          (P.examBest > 0 && !P.examPassed ? '<p class="hint">Dein bisher bestes Ergebnis: ' + P.examBest + ' von ' + E.questions.length + '</p>' : '') +
          '<div class="step-nav">' +
            '<button id="btn-exam-start" class="btn btn-primary btn-big">Prüfung starten! 🏁</button>' +
            '<button id="btn-back" class="btn btn-ghost">← Lernstraße</button>' +
          '</div>' +
        '</div>';
      document.getElementById('btn-exam-start').addEventListener('click', function () {
        exam = { qi: 0, score: 0 };
        render();
      });
      document.getElementById('btn-back').addEventListener('click', function () { go({ screen: 'home' }); });
      return;
    }

    if (exam.qi >= E.questions.length) return renderExamResult();

    var q = E.questions[exam.qi];
    var pct = Math.round(exam.qi / E.questions.length * 100);
    app.innerHTML =
      '<header class="module-head">' +
        '<div class="module-title">' + E.icon + ' <strong>' + esc(E.title) + '</strong></div>' +
        '<div class="progress-bar slim"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<span class="step-count">Frage ' + (exam.qi + 1) + ' von ' + E.questions.length + '</span>' +
      '</header>' +
      '<div id="step-area"></div>' +
      '<div class="step-nav"><button id="btn-next" class="btn btn-primary btn-big" disabled>Weiter ➜</button></div>';

    var nextBtn = document.getElementById('btn-next');
    nextBtn.addEventListener('click', function () {
      exam.qi++;
      render();
      window.scrollTo(0, 0);
    });

    renderQuiz(q, document.getElementById('step-area'), function () {
      nextBtn.disabled = false;
      if (exam.qi === E.questions.length - 1) nextBtn.textContent = 'Zum Ergebnis 🏁';
    }, function (correct) {
      if (correct) exam.score++;
    });
  }

  function renderExamResult() {
    var E = C.exam;
    var passed = exam.score >= E.pass;
    if (exam.score > P.examBest) P.examBest = exam.score;
    if (passed) P.examPassed = true;
    save();

    app.innerHTML =
      '<div class="card exam-card">' +
        '<div class="award-emoji">' + (passed ? '🏆' : '💪') + '</div>' +
        '<h1>' + (passed ? 'BESTANDEN!' : 'Fast geschafft!') + '</h1>' +
        '<p class="award-name">' + exam.score + ' von ' + E.questions.length + ' richtig</p>' +
        '<p class="content-text">' + (passed
          ? esc(P.name) + ', du hast die große Prüfung bestanden! ' + C.mascot.emoji + ' ' + esc(C.mascot.name) + ' verneigt sich vor dir: Du bist bereit für das Internet. Hol dir jetzt deine Urkunde!'
          : 'Du brauchst ' + E.pass + ' richtige Antworten – und du warst schon nah dran! Schau nochmal in deine 🧰 Schatzkiste mit den Goldenen Regeln und versuch es dann einfach nochmal. Du schaffst das!') + '</p>' +
        '<div class="step-nav">' +
          (passed
            ? '<button id="btn-cert" class="btn btn-gold btn-big">🎓 Zur Urkunde! ➜</button>'
            : '<button id="btn-retry" class="btn btn-primary btn-big">Nochmal versuchen 🔄</button>') +
          '<button id="btn-back" class="btn btn-ghost">← Lernstraße</button>' +
        '</div>' +
      '</div>';

    if (passed) {
      confetti();
      document.getElementById('btn-cert').addEventListener('click', function () { go({ screen: 'cert' }); });
    } else {
      document.getElementById('btn-retry').addEventListener('click', function () {
        exam = { qi: 0, score: 0 };
        render();
      });
    }
    document.getElementById('btn-back').addEventListener('click', function () { go({ screen: 'home' }); });
  }

  // ---------- Ansicht: Urkunde ----------

  function renderCert() {
    var date = new Date().toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
    var badges = C.modules.map(function (m) {
      return '<span class="cert-badge" title="' + esc(m.badge.name) + '">' + m.badge.emoji + '<small>' + esc(m.badge.name) + '</small></span>';
    }).join('');

    app.innerHTML =
      '<div class="cert-actions no-print">' +
        '<button id="btn-back" class="btn btn-ghost">← Lernstraße</button>' +
        '<button id="btn-print" class="btn btn-primary">🖨️ Urkunde drucken</button>' +
      '</div>' +
      '<div class="certificate">' +
        '<div class="cert-inner">' +
          '<div class="cert-top">' + C.mascot.emoji + '</div>' +
          '<h1 class="cert-title">Internet-Führerschein</h1>' +
          '<p class="cert-sub">Hiermit wird feierlich bestätigt:</p>' +
          '<div class="cert-avatar">' + esc(P.avatar) + '</div>' +
          '<p class="cert-name">' + esc(P.name) + '</p>' +
          '<p class="cert-text">hat alle 11 Etappen gemeistert, ' + P.rules.length + ' Goldene Regeln gesammelt<br>' +
          'und die große Prüfung mit <strong>' + P.examBest + ' von ' + C.exam.questions.length + ' Punkten</strong> bestanden.<br>' +
          'Damit ist ' + esc(P.name) + ' bereit, schlau und sicher im Internet unterwegs zu sein!</p>' +
          '<div class="cert-badges">' + badges + '</div>' +
          '<p class="cert-date">Ausgestellt am ' + date + ' · geprüft von ' + esc(C.mascot.name) + ' dem Fuchs ' + C.mascot.emoji + '</p>' +
          '<div class="cert-sign">' +
            '<div><div class="sign-line"></div>Unterschrift Kind</div>' +
            '<div><div class="sign-line"></div>Unterschrift Begleitperson</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById('btn-back').addEventListener('click', function () { go({ screen: 'home' }); });
    document.getElementById('btn-print').addEventListener('click', function () { window.print(); });
  }

  // ---------- Ansicht: Eltern-Ecke ----------

  function renderParents() {
    var moduleInfos = C.modules.map(function (m, i) {
      return '<details class="parent-module"><summary>' + (i + 1) + '. ' + m.icon + ' ' + esc(m.title) + '</summary>' +
        '<p>' + fmt(m.parentInfo) + '</p></details>';
    }).join('');

    app.innerHTML =
      '<header class="module-head">' +
        '<button id="btn-back" class="btn btn-ghost btn-small">← Lernstraße</button>' +
        '<div class="module-title">👨‍👩‍👧 <strong>Eltern-Ecke</strong></div>' +
      '</header>' +
      '<div class="card parents-card">' +
        '<h2>So begleiten Sie Ihr Kind</h2>' +
        '<p class="content-text">' + fmt(
          'Dieser Internet-Führerschein ist für **gemeinsames Lernen** gedacht: Ihr Kind klickt und entscheidet, Sie lesen mit, stellen Fragen und erzählen eigene Beispiele.\n\n' +
          '• **Eine Etappe pro Sitzung** (10–20 Minuten) reicht völlig – der Fortschritt wird automatisch gespeichert.\n' +
          '• **Falsche Antworten sind erwünscht!** Sie führen zu den besten Gesprächen. Nur die Abschlussprüfung zählt Punkte, und sie darf beliebig oft wiederholt werden.\n' +
          '• Die **Gemeinsam-Aufgaben** am Ende jeder Etappe sind der wichtigste Teil – bitte wirklich machen, besonders das Rollenspiel (Etappe 7) und das große Versprechen (Etappe 8).\n' +
          '• Das **wichtigste Geschenk** an Ihr Kind: die glaubhafte Zusage, dass es Ihnen immer alles zeigen darf, ohne Ärger zu bekommen.') + '</p>' +
        '<h2>Hinweise zu den einzelnen Etappen</h2>' +
        moduleInfos +
        '<h2>Weiterführende Angebote</h2>' +
        '<p class="content-text">' + fmt(
          '• **klicksafe.de** – EU-Initiative für Medienkompetenz, viele Elternratgeber\n' +
          '• **internet-abc.de** – Lernplattform für Kinder, Eltern und Lehrkräfte\n' +
          '• **mediennutzungsvertrag.de** – Vorlagen für Familienregeln (passend zu Etappe 11)\n' +
          '• **fragfinn.de** – geschützte Suchmaschine für Kinder\n' +
          '• **Nummer gegen Kummer: 116 111** – kostenlose, anonyme Beratung für Kinder') + '</p>' +
        '<h2>Verwaltung</h2>' +
        '<label class="toggle-row"><input type="checkbox" id="chk-unlock"' + (P.unlockAll ? ' checked' : '') + '> ' +
          'Alle Etappen freischalten (Reihenfolge-Sperre aufheben)</label>' +
        '<p class="hint">Der Fortschritt wird nur in diesem Browser auf diesem Gerät gespeichert – es werden keine Daten ins Internet übertragen.</p>' +
        '<button id="btn-reset" class="btn btn-danger">Fortschritt komplett zurücksetzen</button>' +
      '</div>';

    document.getElementById('btn-back').addEventListener('click', function () { go({ screen: 'home' }); });
    document.getElementById('chk-unlock').addEventListener('change', function (e) {
      P.unlockAll = e.target.checked; save();
    });
    document.getElementById('btn-reset').addEventListener('click', function () {
      if (confirm('Wirklich ALLES zurücksetzen? Name, Abzeichen und Prüfungsergebnis gehen verloren.')) {
        Storage.reset();
        P = Storage.load();
        go({ screen: 'setup' });
      }
    });
  }

  // ---------- Haupt-Render ----------

  function render() {
    switch (view.screen) {
      case 'setup': return renderSetup();
      case 'home': return renderHome();
      case 'module': return renderModule();
      case 'badge': return renderBadge();
      case 'exam': return renderExam();
      case 'cert': return renderCert();
      case 'parents': return renderParents();
      default: return renderHome();
    }
  }

  render();
})();
