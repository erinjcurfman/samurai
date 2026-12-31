/* SAMURAI self-assessment. Runs entirely on this device: no network requests, no storage.
   Framework: Curfman (2026), https://doi.org/10.1109/WiDSPSU69342.2026.00028
   The questions and the scoring rule below are a first draft and are not part of the published paper. */
(function (root) {
  'use strict';

  var LEVELS = {
    1: { name: 'Substitution', zone: 'Enhancement', z: 'z1', desc: 'The AI did a mechanical job for you, such as checking spelling. In the SAMURAI framework this pattern is associated with low risk to learning, with benefits limited to the surface of the text.', step: 'Before you accept a correction, try to say why the original was wrong.' },
    2: { name: 'Augmentation', zone: 'Enhancement', z: 'z1', desc: 'The AI helped at the level of words, such as offering synonyms. In the SAMURAI framework this pattern is associated with low risk to learning and surface-level improvement.', step: 'Pick two suggested words and ask the AI to quiz you on when each one fits.' },
    3: { name: 'Modification', zone: 'Transformation', z: 'z2', desc: 'You wrote the draft and used the AI to critique it, deciding what to accept and what to reject. The framework places this in the zone educators aim for.', step: 'After the critique, ask the AI to question you about one change you rejected and why.' },
    4: { name: 'Utilization', zone: 'Transformation', z: 'z2', desc: 'You used the AI to test and explain your own understanding. The framework names this level the goal: you remain the one doing the thinking.', step: 'You are there. Keep the habit: ask to be quizzed on your reasoning before you finish.' },
    5: { name: 'Redefinition', zone: 'Transformation', z: 'z2', desc: 'You directed the AI as a junior partner to make something new. The framework treats this as productive while you stay in control, and notes that it can slide toward Agentic use.', step: 'Pause and explain the main idea aloud without looking at the AI output. Then ask it to challenge your explanation.' },
    6: { name: 'Agentic', zone: 'Risk', z: 'z3', desc: 'The AI did most of the thinking in this session. In the SAMURAI framework this pattern is associated with polished output that the writer may not be able to explain or reproduce.', step: 'Choose one paragraph and ask the AI to quiz you on its reasoning before you use it.' },
    7: { name: 'Incompetence (unrecognised errors)', zone: 'Risk', z: 'z3', desc: 'The output was used without the checking needed to catch mistakes. In the SAMURAI framework this level describes AI use where errors or invented facts go unrecognised. It describes one way of using the tool on one occasion, not a person.', step: 'Check three specific claims in the output against a source you trust, then ask the AI to quiz you on what you found.' }
  };

  var QUESTIONS = ['task', 'draft', 'output', 'check', 'explain', 'ideas'];
  var BASE = { spell: 1, words: 2, critique: 3, test: 4, create: 5, produce: 6 };

  /* Scoring rule (draft).
     1. Start from the level that matches the main request (question 1).
     2. Move to level 6 when the thinking was handed over: the AI was asked to produce the work,
        or it wrote the draft and most of the ideas, or the writer cannot explain the result
        and the ideas are not mostly their own.
     3. Move to level 7 only when the output was also accepted as it was and not checked. */
  function score(a) {
    var why = [], level = BASE[a.task];
    var offloaded = a.task === 'produce' || (a.draft === 'ai' && a.ideas === 'ai') || (a.explain === 'no' && a.ideas !== 'mine');
    var unchecked = a.check === 'no' && a.output === 'asis';
    if (offloaded) {
      level = 6;
      if (a.task === 'produce') why.push('You asked the AI to produce the work.');
      if (a.draft === 'ai' && a.ideas === 'ai') why.push('The AI wrote the first draft and most of the ideas are its own.');
      if (a.explain === 'no' && a.ideas !== 'mine') why.push('You said you could not really explain the finished work without the AI.');
    } else {
      why.push('Your main request to the AI matches level ' + level + '.');
    }
    if (unchecked && (offloaded || a.explain === 'no')) {
      level = 7; why.push('You accepted the output as it was and did not check it for errors.');
    } else if (level < 6 && (a.check === 'no' || a.check === 'skimmed')) {
      why.push('Note: you did not fully check the output. Unchecked output is what the framework links to level 7.');
    }
    return { level: level, why: why };
  }

  function init(doc) {
    var form = doc.getElementById('sam-form');
    if (!form) return;
    function answers() {
      var a = {};
      QUESTIONS.forEach(function (q) { var el = form.querySelector('input[name="' + q + '"]:checked'); a[q] = el ? el.value : null; });
      return a;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var a = answers(), missing = QUESTIONS.filter(function (q) { return !a[q]; });
      var msg = doc.getElementById('sam-msg');
      if (missing.length) { msg.textContent = 'Please answer all six questions. ' + missing.length + ' left.'; return; }
      msg.textContent = '';
      var r = score(a), L = LEVELS[r.level];
      doc.getElementById('sam-level').textContent = 'Level ' + r.level + ': ' + L.name;
      var z = doc.getElementById('sam-zone'); z.textContent = L.zone + ' zone'; z.className = 'pill ' + L.z;
      doc.getElementById('sam-desc').textContent = L.desc;
      doc.getElementById('sam-step').textContent = L.step;
      var ul = doc.getElementById('sam-why'); ul.textContent = '';
      r.why.forEach(function (w) { var li = doc.createElement('li'); li.textContent = w; ul.appendChild(li); });
      var res = doc.getElementById('sam-result'); res.hidden = false;
      if (res.scrollIntoView) res.scrollIntoView({ block: 'nearest' });
    });
    doc.getElementById('sam-reset').addEventListener('click', function () {
      form.reset(); doc.getElementById('sam-result').hidden = true; doc.getElementById('sam-msg').textContent = '';
    });
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { score: score, LEVELS: LEVELS, QUESTIONS: QUESTIONS };
  if (root && root.document) {
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', function () { init(root.document); });
    else init(root.document);
  }
})(typeof window !== 'undefined' ? window : null);
