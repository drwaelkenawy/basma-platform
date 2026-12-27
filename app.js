/* BASMA — working demo. No accounts, no payments, no stored data beyond the browser. */
window.BASMA = (function () {

  const IS_EN = (document.documentElement.lang || 'ar').toLowerCase().indexOf('en') === 0;
  const arDigits = v => String(v).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
  const D = v => IS_EN ? String(v) : arDigits(v);

  const MODULES_AR = [
    { n: '٠١', title: 'القراءة بالحركات القصيرة', lessons: [
      { n: 1, t: 'الفتحة والكسرة والضمة', tm: '14:02' },
      { n: 2, t: 'السكون والحروف الصامتة', tm: '16:40' },
      { n: 3, t: 'اقرأ أول سطر', tm: '15:18' },
      { n: 4, t: 'أداة التعريف', tm: '19:20' } ] },
    { n: '٠٢', title: 'وصل الكلمات والمدّ', lessons: [
      { n: 5, t: 'وصل ثلاثة حروف', tm: '17:44' },
      { n: 6, t: 'قراءة آية قصيرة', tm: '20:10' },
      { n: 7, t: 'المدّ الطبيعي', tm: '16:22' },
      { n: 8, t: 'المدّ المتصل', tm: '18:48' } ] },
    { n: '٠٣', title: 'مخارج الحروف والتلاوة', lessons: [
      { n: 9, t: 'مخارج الحروف: حروف الحلق', tm: '18:05' },
      { n: 10, t: 'المدّ في التلاوة', tm: '21:05' },
      { n: 11, t: 'حروف الحلق تطبيقًا', tm: '19:12' },
      { n: 12, t: 'مراجعة المخارج', tm: '17:30' } ] },
    { n: '٠٤', title: 'النون الساكنة: الإدغام والإقلاب', lessons: [
      { n: 13, t: 'الإدغام: الخطوات الأولى', tm: '20:40' },
      { n: 14, t: 'الإقلاب تطبيقًا', tm: '19:05' },
      { n: 15, t: 'الإخفاء والإظهار', tm: '21:20' },
      { n: 16, t: 'مراجعة النون الساكنة', tm: '18:15' } ] },
    { n: '٠٥', title: 'القلقلة والوقف', lessons: [
      { n: 17, t: 'القلقلة: حروفها', tm: '17:55' },
      { n: 18, t: 'الوقف والابتداء', tm: '19:40' },
      { n: 19, t: 'الوصل والوقف في التلاوة', tm: '16:35' },
      { n: 20, t: 'مراجعة القلقلة', tm: '20:25' } ] },
    { n: '٠٦', title: 'قراءة صفحة كاملة — والتقييم', lessons: [
      { n: 21, t: 'قراءة صفحة ٢١٤', tm: '21:50' },
      { n: 22, t: 'قراءة صفحة ٢١٥', tm: '22:00' },
      { n: 23, t: 'أخطاء شائعة', tm: '20:15' },
      { n: 24, t: 'التقييم النهائي', tm: '21:30' } ] }
  ];

  const MODULES_EN = [
    { n: '01', title: 'Reading with the short vowels', lessons: [
      { n: 1, t: 'Fatḥah, kasrah, ḍammah', tm: '14:02' },
      { n: 2, t: 'Sukūn and the silent letters', tm: '16:40' },
      { n: 3, t: 'Read your first line', tm: '15:18' },
      { n: 4, t: 'The definite article', tm: '19:20' } ] },
    { n: '02', title: 'Joining words and the madd', lessons: [
      { n: 5, t: 'Joining three letters', tm: '17:44' },
      { n: 6, t: 'Reading a short āyah', tm: '20:10' },
      { n: 7, t: 'Natural madd', tm: '16:22' },
      { n: 8, t: 'Connected madd', tm: '18:48' } ] },
    { n: '03', title: 'Makhārij and recitation', lessons: [
      { n: 9, t: 'Makhārij: the throat letters', tm: '18:05' },
      { n: 10, t: 'Madd in recitation', tm: '21:05' },
      { n: 11, t: 'Throat letters in practice', tm: '19:12' },
      { n: 12, t: 'Reviewing makhārij', tm: '17:30' } ] },
    { n: '04', title: 'Nūn sākinah: idghām and iqlāb', lessons: [
      { n: 13, t: 'Idghām: the first steps', tm: '20:40' },
      { n: 14, t: 'Iqlāb in practice', tm: '19:05' },
      { n: 15, t: 'Ikhfāʾ and iẓhār', tm: '21:20' },
      { n: 16, t: 'Reviewing nūn sākinah', tm: '18:15' } ] },
    { n: '05', title: 'Qalqalah and stopping', lessons: [
      { n: 17, t: 'Qalqalah: its letters', tm: '17:55' },
      { n: 18, t: 'Stopping and starting', tm: '19:40' },
      { n: 19, t: 'Joining and stopping in recitation', tm: '16:35' },
      { n: 20, t: 'Reviewing qalqalah', tm: '20:25' } ] },
    { n: '06', title: 'Reading a full page — and assessment', lessons: [
      { n: 21, t: 'Reading page 214', tm: '21:50' },
      { n: 22, t: 'Reading page 215', tm: '22:00' },
      { n: 23, t: 'Common mistakes', tm: '20:15' },
      { n: 24, t: 'Final assessment', tm: '21:30' } ] }
  ];

  const COURSE = {
    title: IS_EN ? "Qur'an & Tajweed" : 'القرآن الكريم والتجويد',
    modules: IS_EN ? MODULES_EN : MODULES_AR
  };

  const PLANS = IS_EN ? {
    recorded: { name: 'Recorded course', price: 79, cycle: 'one-time payment',
      lines: [['Recorded course — 24 filmed lessons', 79]] },
    bundle: { name: 'Recorded course + 3 months of live classes', price: 149, cycle: 'one-time payment',
      lines: [['Recorded course — 24 filmed lessons', 79], ['3 months of live classes — 4 sessions a month', 147], ['Bundle saving', -77]] },
    live: { name: 'Live classes — monthly add-on', price: 49, cycle: 'monthly',
      lines: [['4 live sessions a month — small group', 49]] }
  } : {
    recorded: { name: 'الكورس المسجّل', price: 79, cycle: 'دفعة واحدة',
      lines: [['الكورس المسجّل — ٢٤ درسًا مصوَّرًا', 79]] },
    bundle: { name: 'الكورس المسجّل + ٣ شهور حصص مباشرة', price: 149, cycle: 'دفعة واحدة',
      lines: [['الكورس المسجّل — ٢٤ درسًا مصوَّرًا', 79], ['٣ شهور حصص مباشرة — ٤ حصص شهريًا', 147], ['توفير الباقة', -77]] },
    live: { name: 'الحصص المباشرة — إضافة شهرية', price: 49, cycle: 'شهريًا',
      lines: [['٤ حصص مباشرة شهريًا — مجموعة صغيرة', 49]] }
  };

  const S = IS_EN ? {
    lessonsN: n => n + (n === 1 ? ' lesson' : ' lessons'),
    free: 'Free',
    qOf: (i, n) => 'Question ' + i + ' of ' + n,
    check: 'Check answer',
    next: 'Next question',
    showResult: 'Show result',
    score: 'Score: ',
    pickFirst: 'Choose an answer first.',
    right: 'Correct.',
    wrong: 'Not quite right.',
    finished: (s, n) => 'You finished the exercise — ' + s + ' of ' + n,
    finishedNote: 'This is a practice exercise: you can retake it as often as you like, and the lesson stays open.',
    again: 'Retake the exercise',
    continueCourse: 'Continue the course',
    summary: 'Order summary',
    total: 'Total',
    cycleNote: plan => plan === 'bundle' ? '3 months, then it stops — no automatic renewal' : plan === 'live' ? 'renews monthly, cancel any time' : 'lifetime access',
    learner: 'Learner name',
    lessonLink: 'lesson-en.html',
    checkoutLink: 'checkout-en.html'
  } : {
    lessonsN: n => D(n) + ' دروس',
    free: 'مجاني',
    qOf: (i, n) => 'السؤال ' + D(i) + ' من ' + D(n),
    check: 'تحقّق من الإجابة',
    next: 'السؤال التالي',
    showResult: 'أظهر النتيجة',
    score: 'النتيجة: ',
    pickFirst: 'اختر إجابة أولًا.',
    right: 'إجابة صحيحة.',
    wrong: 'ليست الإجابة الصحيحة.',
    finished: (s, n) => 'أتممت التمرين — ' + D(s) + ' من ' + D(n),
    finishedNote: 'هذا تمرين تدريبي: يمكنك إعادته كما شئت، والدرس مفتوح لك دائمًا.',
    again: 'أعد التمرين',
    continueCourse: 'أكمل الدورة',
    summary: 'ملخّص الطلب',
    total: 'الإجمالي',
    cycleNote: plan => plan === 'bundle' ? '٣ شهور ثم تتوقف، بلا تجديد تلقائي' : plan === 'live' ? 'يتجدد شهريًا ويمكن إلغاؤه في أي وقت' : 'وصول مدى الحياة',
    learner: 'اسم المتعلّم',
    lessonLink: 'lesson.html',
    checkoutLink: 'checkout.html'
  };

  /* ---------- curriculum ---------- */
  function renderModules(id, openFirst) {
    const host = document.getElementById(id);
    if (!host) return;
    const lessonHref = IS_EN ? 'lesson-en.html' : 'lesson.html';
    host.innerHTML = COURSE.modules.map((m, i) => {
      const rows = m.lessons.map(l => `
        <a class="row" href="${lessonHref}">
          <span class="num">${D(l.n)}</span>
          <span class="t">${l.t}${l.n === 1 ? '<span class="free">' + S.free + '</span>' : ''}</span>
          <span class="tm">${l.tm}</span>
        </a>`).join('');
      const mins = m.lessons.length;
      return `
      <div class="mod ${i === 0 && openFirst ? 'open' : ''}">
        <div class="mh"><span class="n">${m.n}</span><h4>${m.title}</h4>
          <span class="m"><span>${S.lessonsN(mins)}</span><span>▼</span></span></div>
        <div class="rows">${rows}</div>
      </div>`;
    }).join('');
    host.querySelectorAll('.mh').forEach(h => h.addEventListener('click', () => {
      h.parentElement.classList.toggle('open');
    }));
  }

  /* ---------- plan picker ---------- */
  function planPicker() {
    const host = document.getElementById('enroll');
    if (!host) return;
    const btn = document.getElementById('enrollBtn');
    host.querySelectorAll('.opt').forEach(o => o.addEventListener('click', () => {
      host.querySelectorAll('.opt').forEach(x => x.classList.remove('on'));
      o.classList.add('on');
      btn.href = S.checkoutLink + '?plan=' + o.dataset.plan;
    }));
  }

  /* ---------- exercise ---------- */
  const QUESTIONS = IS_EN ? [
    { q: 'Which letter is pronounced from the deepest part of the throat?',
      opts: ['Hamzah', 'ʿAyn', 'Khāʾ'], correct: 0,
      why: 'Hamzah and hāʾ come from the deepest part of the throat, ʿayn and ḥāʾ from the middle, and ghayn and khāʾ from the nearest part.' },
    { q: 'How many throat letters are there?',
      opts: ['Three', 'Six', 'Nine'], correct: 1,
      why: 'Six letters: hamzah, hāʾ, ʿayn, ḥāʾ, ghayn and khāʾ.' },
    { q: 'In «مِن رَّبِّهِمْ», what is the rule for the nūn sākinah before rāʾ?',
      opts: ['Idghām without ghunnah', 'Iẓhār', 'Iqlāb'], correct: 0,
      why: 'The nūn sākinah merges into rāʾ with no ghunnah, so it is read «مِرَّبِّهِمْ» with a doubled rāʾ.' }
  ] : [
    { q: 'أي حرف يُنطق من أقصى الحلق؟',
      opts: ['الهمزة', 'العين', 'الخاء'], correct: 0,
      why: 'الهمزة والهاء من أقصى الحلق، والعين والحاء من وسطه، والغين والخاء من أَدناه.' },
    { q: 'كم حرفًا في حروف الحلق؟',
      opts: ['ثلاثة', 'ستة', 'تسعة'], correct: 1,
      why: 'ستة حروف: الهمزة والهاء والعين والحاء والغين والخاء.' },
    { q: 'في «مِن رَّبِّهِمْ»: ما حكم النون الساكنة قبل الراء؟',
      opts: ['إدغام بغير غنة', 'إظهار', 'إقلاب'], correct: 0,
      why: 'النون الساكنة تُدغم في الراء بلا غنة — لذلك تُقرأ «مِرَّبِّهِمْ» بالتشديد.' }
  ];

  function exercise(hostId) {
    const host = document.getElementById(hostId);
    if (!host) return;
    let i = 0, score = 0, picked = null, locked = false;

    function draw() {
      const Q = QUESTIONS[i];
      host.innerHTML = `
        <div class="qwrap">
          <div class="qnum">${S.qOf(i + 1, QUESTIONS.length)}</div>
          <div class="q">${Q.q}</div>
          <div class="opts">
            ${Q.opts.map((o, k) => `<div class="op" data-k="${k}"><span class="r"></span><span>${o}</span></div>`).join('')}
          </div>
          <div class="fb" id="fb"></div>
          <div class="qact">
            <button class="btn btn-primary btn-sm" id="check">${S.check}</button>
            <span class="score">${S.score}<span dir="ltr">${D(score)} / ${D(QUESTIONS.length)}</span></span>
          </div>
        </div>`;
      host.querySelectorAll('.op').forEach(el => el.addEventListener('click', () => {
        if (locked) return;
        host.querySelectorAll('.op').forEach(x => x.classList.remove('sel'));
        el.classList.add('sel');
        picked = +el.dataset.k;
      }));
      host.querySelector('#check').addEventListener('click', check);
    }

    function check() {
      if (locked) { next(); return; }
      if (picked === null) {
        const fb = host.querySelector('#fb');
        fb.className = 'fb no';
        fb.textContent = S.pickFirst;
        return;
      }
      const Q = QUESTIONS[i];
      const ok = picked === Q.correct;
      if (ok) score++;
      locked = true;
      host.querySelectorAll('.op').forEach(el => {
        const k = +el.dataset.k;
        if (k === Q.correct) el.classList.add('right');
        else if (k === picked) el.classList.add('wrong');
      });
      const fb = host.querySelector('#fb');
      fb.className = 'fb ' + (ok ? 'ok' : 'no');
      fb.innerHTML = '<b>' + (ok ? S.right : S.wrong) + '</b> ' + Q.why;
      const btn = host.querySelector('#check');
      btn.textContent = (i === QUESTIONS.length - 1) ? S.showResult : S.next;
      host.querySelector('.score').innerHTML = S.score + '<span dir="ltr">' + D(score) + ' / ' + D(QUESTIONS.length) + '</span>';
    }

    function next() {
      if (i === QUESTIONS.length - 1) { finish(); return; }
      i++; picked = null; locked = false; draw();
    }

    function finish() {
      host.innerHTML = `
        <div class="done">
          <div class="big">${S.finished(score, QUESTIONS.length)}</div>
          <p style="color:var(--muted);font-size:14px;line-height:1.9">${S.finishedNote}</p>
          <div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap">
            <button class="btn btn-ghost btn-sm" id="again">${S.again}</button>
            <a class="btn btn-primary btn-sm" href="${S.checkoutLink}?plan=recorded">${S.continueCourse}</a>
          </div>
        </div>`;
      host.querySelector('#again').addEventListener('click', () => { i = 0; score = 0; picked = null; locked = false; draw(); });
    }

    draw();
  }

  /* ---------- checkout ---------- */
  function checkout() {
    const sum = document.getElementById('sum');
    if (!sum) return;
    const plan = (new URLSearchParams(location.search).get('plan') || 'recorded');
    const P = PLANS[plan] || PLANS.recorded;
    sum.innerHTML = `
      <div class="h"><b>${S.summary}</b></div>
      <div style="padding:16px 18px">
        <div style="font-size:15px;font-weight:800;margin-bottom:12px">${COURSE.title}</div>
        ${P.lines.map(([k, v]) => `<div class="line"><span>${k}</span><b>${v < 0 ? '− $' + Math.abs(v) : '$' + v}</b></div>`).join('')}
        <div class="line tot"><span>${S.total}</span><b dir="ltr">$${P.price}</b></div>
        <div class="note">${P.cycle} · ${S.cycleNote(plan)}</div>
      </div>`;
    const form = document.getElementById('payForm');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = form.name.value.trim();
      if (!name) return;
      try { localStorage.setItem('basma_name', name); } catch (err) {}
      document.getElementById('co').style.display = 'none';
      const ok = document.getElementById('done');
      ok.style.display = 'block';
      document.getElementById('doneName').textContent = name;
    });
  }

  /* ---------- certificate ---------- */
  function certificate() {
    const host = document.getElementById('cert');
    if (!host) return;
    let name = '';
    try { name = localStorage.getItem('basma_name') || ''; } catch (e) {}
    const qs = new URLSearchParams(location.search).get('name');
    if (qs) name = qs;
    const nm = document.getElementById('certName');
    const ask = document.getElementById('askName');
    if (name) { nm.textContent = name; ask.style.display = 'none'; }
    else { nm.textContent = S.learner; }
    const d = new Date();
    const opts = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('certDate').textContent = d.toLocaleDateString(IS_EN ? 'en-GB' : 'ar-EG', opts);
    const f = document.getElementById('nameForm');
    if (f) f.addEventListener('submit', e => {
      e.preventDefault();
      const v = f.elements.nm.value.trim();
      if (!v) return;
      nm.textContent = v;
      ask.style.display = 'none';
      try { localStorage.setItem('basma_name', v); } catch (err) {}
    });
  }

  document.addEventListener('DOMContentLoaded', () => { checkout(); certificate(); });

  return { COURSE, PLANS, renderModules, planPicker, exercise, checkout, certificate };
})();
