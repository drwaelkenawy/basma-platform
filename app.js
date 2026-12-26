/* BASMA — working demo. No accounts, no payments, no stored data beyond the browser. */
window.BASMA = (function () {

  const COURSE = {
    title: 'القرآن الكريم والتجويد — المستوى الثاني',
    modules: [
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
    ]
  };

  const PLANS = {
    recorded: { name: 'الكورس المسجّل', price: 79, cycle: 'دفعة واحدة',
      lines: [['الكورس المسجّل — ٢٤ درسًا مصوَّرًا', 79]] },
    bundle: { name: 'الكورس المسجّل + ٣ شهور حصص مباشرة', price: 149, cycle: 'دفعة واحدة',
      lines: [['الكورس المسجّل — ٢٤ درسًا مصوَّرًا', 79], ['٣ شهور حصص مباشرة — ٤ حصص شهريًا', 147], ['توفير الباقة', -77]] },
    live: { name: 'الحصص المباشرة — إضافة شهرية', price: 49, cycle: 'شهريًا',
      lines: [['٤ حصص مباشرة شهريًا — مجموعة صغيرة', 49]] }
  };

  /* ---------- curriculum ---------- */
  function renderModules(id, openFirst) {
    const host = document.getElementById(id);
    if (!host) return;
    host.innerHTML = COURSE.modules.map((m, i) => {
      const rows = m.lessons.map(l => `
        <a class="row" href="lesson.html">
          <span class="num">${l.n}</span>
          <span class="t">${l.t}${l.n === 1 ? '<span class="free">مجاني</span>' : ''}</span>
          <span class="tm">${l.tm}</span>
        </a>`).join('');
      const mins = m.lessons.length;
      return `
      <div class="mod ${i === 0 && openFirst ? 'open' : ''}">
        <div class="mh"><span class="n">${m.n}</span><h4>${m.title}</h4>
          <span class="m"><span>${mins} دروس</span><span>▼</span></span></div>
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
      btn.href = 'checkout.html?plan=' + o.dataset.plan;
    }));
  }

  /* ---------- exercise ---------- */
  const QUESTIONS = [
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
          <div class="qnum">السؤال ${i + 1} من ${QUESTIONS.length}</div>
          <div class="q">${Q.q}</div>
          <div class="opts">
            ${Q.opts.map((o, k) => `<div class="op" data-k="${k}"><span class="r"></span><span>${o}</span></div>`).join('')}
          </div>
          <div class="fb" id="fb"></div>
          <div class="qact">
            <button class="btn btn-primary btn-sm" id="check">تحقّق من الإجابة</button>
            <span class="score">النتيجة: <span dir="ltr">${score} / ${QUESTIONS.length}</span></span>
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
        fb.textContent = 'اختر إجابة أولًا.';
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
      fb.innerHTML = (ok ? '<b>إجابة صحيحة.</b> ' : '<b>ليست الإجابة الصحيحة.</b> ') + Q.why;
      const btn = host.querySelector('#check');
      btn.textContent = (i === QUESTIONS.length - 1) ? 'أظهر النتيجة' : 'السؤال التالي';
      host.querySelector('.score').innerHTML = 'النتيجة: <span dir="ltr">' + score + ' / ' + QUESTIONS.length + '</span>';
    }

    function next() {
      if (i === QUESTIONS.length - 1) { finish(); return; }
      i++; picked = null; locked = false; draw();
    }

    function finish() {
      host.innerHTML = `
        <div class="done">
          <div class="big">أتممت التمرين — ${score} من ${QUESTIONS.length}</div>
          <p style="color:var(--muted);font-size:14px;line-height:1.9">هذا تمرين تدريبي: يمكنك إعادته كما شئت، والدرس مفتوح لك دائمًا.</p>
          <div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap">
            <button class="btn btn-ghost btn-sm" id="again">أعد التمرين</button>
            <a class="btn btn-primary btn-sm" href="checkout.html?plan=recorded">أكمل الدورة</a>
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
      <div class="h"><b>ملخّص الطلب</b></div>
      <div style="padding:16px 18px">
        <div style="font-size:15px;font-weight:800;margin-bottom:12px">${COURSE.title}</div>
        ${P.lines.map(([k, v]) => `<div class="line"><span>${k}</span><b>${v < 0 ? '− $' + Math.abs(v) : '$' + v}</b></div>`).join('')}
        <div class="line tot"><span>الإجمالي</span><b dir="ltr">$${P.price}</b></div>
        <div class="note">${P.cycle}${plan === 'bundle' ? ' · ٣ شهور ثم تتوقف، بلا تجديد تلقائي' : plan === 'live' ? ' · يتجدد شهريًا ويمكن إلغاؤه في أي وقت' : ' · وصول مدى الحياة'}</div>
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
    else { nm.textContent = 'اسم المتعلّم'; }
    const d = new Date();
    const opts = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('certDate').textContent = d.toLocaleDateString('ar-EG', opts);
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
