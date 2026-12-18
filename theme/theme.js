(function(global) {

  // Highlight footnotes
  global.onhashchange = function() { 
    // mdBook < 0.4.44: div.footnote-definition#N ; newer: ol.footnote-definition > li#footnote-N
    Array.from(global.document.querySelectorAll('div.footnote-definition, .footnote-definition > li')).forEach(e => 
      e.id === global.location.hash.substring(1) ? 
      e.classList.add("highlight") || e.classList.remove("lowlight") :
      e.classList.remove("highlight") || e.classList.add("lowlight")
    );
  }

  // Open external links in a new tab
  Array.from(global.document.querySelectorAll("a[href^=http]:not(a[title])")).forEach(a => {
    a.innerHTML += '<i class="fa fa-external-link" title="Abre en una pestaña nueva"></i>';
    a.target = "_blank";
  });

  // Reconfigure codepen.io iframe to allow permissions
  const codepen = global.document.querySelector("div[data-allow]");
  if (codepen) {
    new MutationObserver(function() {
      const prefill = document.querySelector('iframe.cp_embed_iframe');
      if (prefill) {
        prefill.setAttribute('allow', codepen.getAttribute('data-allow'));
        this.disconnect();
      }
    }).observe(document.getElementById('content'), {
      attributes: false, childList: true, characterData: false, subtree: true
    });
  }

  // Add Codepen.io fill embeds script
  const script = document.createElement('script');
  script.src = "https://public.codepenassets.com/embed/index.js";
  document.body.appendChild(script);


  // Remember answers logic...
  function save(id, value) { global.localStorage && global.localStorage.setItem(id, value); }
  function read(id) { return global.localStorage && global.localStorage.getItem(id); }
  // Avoid hidden text in textareas with scroll
  function fitContent(element) {
    element.style.height = "5px";
    element.style.height = (element.scrollHeight + 12)+"px";
    document.getElementById(element.id + '-span').textContent = element.value;
  }
  // All questions in current page
  function getQuestions() {
    return Array.from(global.document.querySelectorAll('blockquote > p'))
                .filter(el => el.textContent.startsWith('❓'))
                .map(el => el.parentElement);
  }
  function getAnswers() {
    return Array.from(global.document.querySelectorAll(".answer-area"));
  }
  // Textarea for each question
  function answerArea(question, questionNumber) {
    const id = global.location.pathname + "#" + questionNumber;
    question.addEventListener('keydown', e => e.stopPropagation());
    question.innerHTML += '<p><textarea id="' + id + '" class="answer-area" placeholder="Respuesta..."></textarea><span id="' + id + '-span" class="answer-span"></span></p>';
  }
  // Blockquotes whose first paragraph starts with the given symbol (💡, 🧠...)
  function blockquotesStartingWith(symbol) {
    return Array.from(global.document.querySelectorAll('main blockquote'))
                .filter(b => b.firstElementChild && b.firstElementChild.tagName === 'P' &&
                             b.firstElementChild.textContent.trim().startsWith(symbol));
  }

  // Key concepts: "> **💡 Concepto:** ..."
  blockquotesStartingWith('💡').forEach(b => b.classList.add('concepto'));

  // Self-assessment quizzes: "> **🧠 Autoevaluación:** ..." followed by a task list
  // ("- [ ] wrong", "- [x] right") and optional explanation paragraphs.
  function getQuizzes() {
    return blockquotesStartingWith('🧠')
             .filter(b => b.classList.contains('quiz') || b.querySelector('li > input[type=checkbox]'));
  }
  function quizId(i) { return 'quiz:' + global.location.pathname + '#' + i; }
  function quizAnswered(quiz, i) { return read(quizId(i)) !== null && read(quizId(i)) !== undefined; }
  function quizRight(quiz, i) {
    const option = quiz.querySelectorAll('.quiz-opcion')[read(quizId(i))];
    return !!option && option.dataset.correcta === 'si';
  }
  function setupQuiz(quiz, i) {
    const id = quizId(i);
    const options = Array.from(quiz.querySelectorAll('li')).filter(li => li.querySelector(':scope > input[type=checkbox]'));
    quiz.classList.add('quiz');
    Array.from(quiz.children).filter(el => el.tagName === 'P').slice(1)
         .forEach(p => p.classList.add('quiz-explicacion'));
    const render = () => {
      const chosen = read(id);
      const answered = quizAnswered(quiz, i);
      quiz.classList.toggle('respondida', answered);
      options.forEach((li, j) => {
        li.classList.toggle('acierto', answered && li.dataset.correcta === 'si');
        li.classList.toggle('fallo', answered && String(j) === chosen && li.dataset.correcta !== 'si');
        li.setAttribute('aria-pressed', answered && String(j) === chosen);
      });
      updateAnswerStats();
    };
    options.forEach((li, j) => {
      const input = li.querySelector(':scope > input');
      li.dataset.correcta = input.checked ? 'si' : 'no';
      input.remove();
      li.classList.add('quiz-opcion');
      li.tabIndex = 0;
      li.setAttribute('role', 'button');
      const choose = () => quizAnswered(quiz, i) || save(id, j) || render();
      li.onclick = choose;
      li.onkeydown = e => {
        e.stopPropagation();
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(); }
      };
    });
    const retry = document.createElement('a');
    retry.className = 'quiz-reintentar';
    retry.textContent = '↺ Reintentar';
    retry.onclick = () => { global.localStorage && global.localStorage.removeItem(id); render(); };
    quiz.appendChild(retry);
    render();
  }

  // Summary of answers
  function answerStats() {
    if (getAnswers().length === 0 && getQuizzes().length === 0) return;
    const answerStats = document.createElement('div');
    answerStats.id = "answer-stats";
    answerStats.innerHTML = '<a onclick="setTimeout(print, 100);" title="Entregar" aria-label="Entregar"><i class="fa fa-print"></i></a><span></span><br><small></small>';
    let footnotes = global.document.querySelector('main > .footnote-definition');
    if (footnotes && footnotes.previousElementSibling && footnotes.previousElementSibling.tagName === 'HR') footnotes = footnotes.previousElementSibling;
    global.document.querySelector('main').insertBefore(answerStats, footnotes);
    updateAnswerStats();
  }
  function updateAnswerStats() {
    if (!global.document.querySelector('#answer-stats')) return;
    const answers = getAnswers();
    const answered = answers.map(a => read(a.id) ? 1 : 0).reduce((total, i) => total + i, 0);
    const completed = answers.length === answered;
    global.document.querySelector('#answer-stats a').hidden = !completed || answers.length === 0;
    global.document.querySelector('#answer-stats span').textContent = answers.length === 0 ? '' :
    (completed ? ' ' : '✘ ') + answered + ' de ' + answers.length + ' respuestas completadas';
    const quizzes = getQuizzes();
    const quizzesAnswered = quizzes.filter((q, i) => quizAnswered(q, i)).length;
    const quizzesRight = quizzes.filter((q, i) => quizRight(q, i)).length;
    global.document.querySelector('#answer-stats small').textContent = quizzes.length === 0 ? '' :
    '🧠 ' + quizzesRight + ' de ' + quizzes.length + ' aciertos en autoevaluación';
    saveProgress(answered + quizzesAnswered, answers.length + quizzes.length);
  }

  // Progress per page, shown in the sidebar
  function saveProgress(done, total) {
    total > 0 && save('progreso:' + global.location.pathname, JSON.stringify({ done: done, total: total }));
    markSidebar();
  }
  function markSidebar() {
    Array.from(global.document.querySelectorAll('.sidebar .chapter li a[href]')).forEach(a => {
      let progress;
      try { progress = JSON.parse(read('progreso:' + new URL(a.href).pathname)); } catch (e) { return; }
      let mark = a.querySelector('.progreso');
      if (!progress || !progress.total) return mark && mark.remove();
      if (!mark) {
        mark = document.createElement('span');
        mark.className = 'progreso';
        a.appendChild(mark);
      }
      const completed = progress.done >= progress.total;
      mark.classList.toggle('completo', completed);
      mark.textContent = completed ? '✔' : progress.done + '/' + progress.total;
      mark.title = progress.done + ' de ' + progress.total + ' actividades hechas';
    });
  }

  getQuestions().forEach((q, i) => answerArea(q, i));
  getAnswers().forEach((a, i) => {
    a.oninput = () => fitContent(a) || save(a.id, a.value) || updateAnswerStats();
    a.value = read(a.id);
    a.value && fitContent(a);
  });
  answerStats();
  getQuizzes().forEach((q, i) => setupQuiz(q, i));
  markSidebar();

})(this);