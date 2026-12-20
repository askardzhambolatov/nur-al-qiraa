const letters=[['ا','алиф'],['ب','ба'],['ت','та'],['ث','са'],['ج','джим'],['ح','ха'],['خ','хо'],['د','даль'],['ذ','заль'],['ر','ра'],['ز','зай'],['س','син'],['ش','шин'],['ص','сад'],['ض','дад'],['ط','та'],['ظ','за'],['ع','айн'],['غ','гайн'],['ف','фа'],['ق','каф'],['ك','кяф'],['ل','лям'],['م','мим'],['ن','нун'],['ه','ха'],['و','уау'],['ي','йа']];
const alphabet=document.querySelector('#alphabet');
alphabet.innerHTML=letters.map(([l,n])=>`<button class="letter" data-sound="${l}" aria-label="${n}"><b lang="ar">${l}</b><span>${n}</span></button>`).join('');

function arabicVoice(){const voices=speechSynthesis.getVoices();return voices.find(v=>/^ar-SA/i.test(v.lang)&&/male|hamed/i.test(v.name))||voices.find(v=>/^ar/i.test(v.lang));}
function speak(text){speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(text);utterance.lang='ar-SA';utterance.rate=.62;const voice=arabicVoice();if(voice)utterance.voice=voice;speechSynthesis.speak(utterance);}
document.querySelectorAll('[data-sound]').forEach(button=>button.addEventListener('click',()=>speak(button.dataset.sound)));

const alphabetPanel=document.querySelector('#alphabetPanel');
const vowelPanel=document.querySelector('#vowelPanel');
document.querySelectorAll('[data-open-lesson]').forEach(button=>button.addEventListener('click',()=>{
  const lesson=button.dataset.openLesson;
  if(lesson==='0'){alphabetPanel.hidden=false;vowelPanel.hidden=true;alphabetPanel.scrollIntoView({behavior:'smooth',block:'start'});}
  if(lesson==='1'){vowelPanel.hidden=false;alphabetPanel.hidden=true;vowelPanel.scrollIntoView({behavior:'smooth',block:'start'});}
}));
document.querySelector('#closePanel').addEventListener('click',()=>alphabetPanel.hidden=true);
document.querySelector('#closeVowels').addEventListener('click',()=>vowelPanel.hidden=true);
document.querySelector('#completeAlphabet').addEventListener('click',event=>{localStorage.setItem('nq-alphabet','complete');event.currentTarget.textContent='Урок пройден ✓';});
if(localStorage.getItem('nq-alphabet')==='complete')document.querySelector('#completeAlphabet').textContent='Урок пройден ✓';

let installPrompt;
const installButton=document.querySelector('#installButton');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;installButton.hidden=false;});
installButton.addEventListener('click',async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installButton.hidden=true;});
window.addEventListener('appinstalled',()=>installButton.hidden=true);
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js'));
