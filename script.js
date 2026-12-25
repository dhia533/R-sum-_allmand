// Coloration der/die/das/pl dans les textes allemandes
function colorizeGermanArtikel() {
  document.querySelectorAll('.german-text').forEach(el => {
    el.innerHTML = el.innerHTML
      .replace(/\bder\b/g, '<span class="der">der</span>')
      .replace(/\bdie\b/g, '<span class="die">die</span>')
      .replace(/\bdas\b/g, '<span class="das">das</span>')
      .replace(/\b[dD]ie\s+[A-ZÄÖÜ][a-zäöüß]+/g, match => match.replace(/die/, '<span class="die">die</span>'))
      .replace(/Kinder|Autos|Frauen/g, '<span class="pl">$&</span>');
  });
}
colorizeGermanArtikel();

document.getElementById('darkModeToggle').onclick = () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('darkMode', document.body.classList.contains('dark') ? '1' : '');
};
// Restore dark mode if used
document.body.classList.toggle('dark', localStorage.getItem('darkMode')==='1');

// Recherche dans le contenu
document.getElementById('searchInput').addEventListener('input', function(e){
  let val = this.value.trim().toLowerCase();
  document.querySelectorAll('section').forEach(s=>{
    s.style.display = (!val||s.textContent.toLowerCase().includes(val))?'':'none';
  });
});

// Progression par chapitre (versatile, dummy)
document.querySelectorAll('.progress-bar').forEach(bar => {
  let chap = bar.dataset.chapter;
  let prog = localStorage.getItem('ch'+chap+'_progress')||0;
  bar.firstElementChild.style.width = prog+'%';
  bar.onclick = ()=>{
    let n = prompt('Définir avancement du chapitre (0-100%)', prog);
    if(n!==null) {
      n = Math.min(100, Math.max(0, +n||0));
      localStorage.setItem('ch'+chap+'_progress', n);
      bar.firstElementChild.style.width = n+'%';
    }
  };
});

// Selbsttest - génère 5 questions, extensible à 15 (amélioration prévue)
const selftestQuestions=[
  {q:'Was ist der Artikel von "Buch"?',a:'das'},
  {q:'Was ist der Artikel von "Frau"?',a:'die'},
  {q:'Was ist der Artikel von "Mann"?',a:'der'},
  {q:'Wie lautet der Plural von "Kind"?',a:'Kinder'},
  {q:'Was ist der Artikel von "Haus"?',a:'das'}
];
let score=0, currentQ=0;
function renderSelftest(){
  const box=document.getElementById('selftest-questions');
  const bar=document.createElement('div'); bar.id='selftest-progress-bar';
  let pval=Math.round(100*currentQ/selftestQuestions.length);
  document.getElementById('selftest-progress').innerHTML = `<div style="width:${pval}%"></div>`;
  if(currentQ>=selftestQuestions.length){
    box.innerHTML=`<b>نتيجتك: ${score}/${selftestQuestions.length}</b>`;
    return;
  }
  box.innerHTML=`<b>${selftestQuestions[currentQ].q}</b><br><input id="selftest-inp"><button id="selftest-btn">تحقق</button>`;
  document.getElementById('selftest-btn').onclick=function(){
    const ans=document.getElementById('selftest-inp').value.trim().toLowerCase();
    if(ans===selftestQuestions[currentQ].a){score++;}
    currentQ++;
    renderSelftest();
  };
}
renderSelftest();
document.getElementById('resetSelftest').onclick=function(){score=0;currentQ=0;renderSelftest()};

// Flashcards (exemple)
const flashcards=[
  {front:'das Haus',back:'المنزل'},
  {front:'die Frau',back:'السيدة'},
  {front:'der Tisch',back:'الطاولة'},
  {front:'die Bücher',back:'الكتب'},
];
let fidx=0;
function renderFlashcard(){
  document.getElementById('flashcard').innerHTML=`<b>${flashcards[fidx].front}</b><br><span style='font-size:.87em'>${flashcards[fidx].back}</span>`;
}
renderFlashcard();
document.getElementById('nextCard').onclick=function(){fidx=(fidx+1)%flashcards.length;renderFlashcard()};
document.getElementById('prevCard').onclick=function(){fidx=(fidx-1+flashcards.length)%flashcards.length;renderFlashcard()};
document.getElementById('speakCard').onclick=function(){
  if('speechSynthesis' in window){
    var u = new SpeechSynthesisUtterance(flashcards[fidx].front);
    u.lang='de-DE';
    window.speechSynthesis.speak(u);
  }
};

// --- Résumé vocal ---
if(document.getElementById('speakResume')){
  document.getElementById('speakResume').onclick = function(){
    let summaryText = `
    die Artikel: der, die, das, Plural.
    Verbkonjugation: Ich gehe, du gehst, er geht. Beispiel: Der Hund spielt. Die Katze schläft. Das Buch ist neu.
    Satzbau: Subjekt, Verb, Objekt.`;
    if('speechSynthesis' in window){
      let u = new SpeechSynthesisUtterance(summaryText);
      u.lang = 'de-DE';
      window.speechSynthesis.speak(u);
    }
  };
}
