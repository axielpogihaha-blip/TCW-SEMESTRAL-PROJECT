// script.js: galaw ng website.
// Nasa loob ng (function(){ ... })(); ang lahat para hindi mag-conflict ang mga variable sa ibang code.
(function(){

 // 1. MENU BUTTON (lumalabas lang sa phone)
 var btn=document.querySelector('.menu-btn');
 var nav=document.getElementById('nav');

 btn.addEventListener('click',function(){
  // toggle: kung may class na "open", tatanggalin; kung wala, idadagdag. Nagbabalik ng true o false.
  btn.setAttribute('aria-expanded',nav.classList.toggle('open'));
 });

 nav.addEventListener('click',function(e){
  // kapag link ang pinindot sa loob ng menu, isara ang menu
  if(e.target.tagName==='A'){
   nav.classList.remove('open');
   btn.setAttribute('aria-expanded','false');
  }
 });

 // 2. TYPING DOTS SA HERO
 var dots=document.querySelector('.dots');
 var txt=document.getElementById('reply-text');
 var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

 if(!reduce){                 // kung okay sa user ang animation
  dots.hidden=false;          // ipakita ang tuldok
  txt.hidden=true;            // itago muna ang sagot
  setTimeout(function(){      // pagkalipas ng 1400 ms (1.4 segundo)
   dots.hidden=true;
   txt.hidden=false;
  },1400);
 }

 // 3. TABS (Opportunities / Concerns / Using it well)
 var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));

 function pick(t){            // t = yung tab na pinili
  tabs.forEach(function(x){
   var on=(x===t);            // true kung ito yung pinili
   x.setAttribute('aria-selected',on);
   x.tabIndex=on?0:-1;
   // hanapin ang panel ng tab na ito gamit ang aria-controls, tapos ipakita o itago
   document.getElementById(x.getAttribute('aria-controls')).hidden=!on;
  });
 }

 tabs.forEach(function(t,i){
  t.addEventListener('click',function(){pick(t)});
  t.addEventListener('keydown',function(e){   // arrow keys para sa keyboard users
   var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
   if(n){
    var next=tabs[(i+n+tabs.length)%tabs.length];
    next.focus();
    pick(next);
   }
  });
 });

 // 4. SELF-CHECK
 var tip=document.getElementById('tip');
 // isang listener lang sa buong fieldset (event delegation)
 document.getElementById('check').addEventListener('change',function(e){
  if(e.target.dataset.tip){            // kunin ang data-tip ng piniling radio
   tip.textContent=e.target.dataset.tip;
  }
 });

 // 5. CHARTS AT TABLE (data galing sa published studies)
 // Para magdagdag ng chart, dagdagan lang ang listahan na ito. Hindi mo na kailangang galawin ang HTML.
 // target = id ng lugar sa HTML kung saan ilalagay ang chart, title = pamagat, meta = paliwanag sa ilalim,
 // unit = nakakabit sa numero, max = pinakamataas na value ng scale, data = [label, value],
 // note = (optional) paalala, source = pinagkunan
 var charts=[
  {
   target:'charts-usage',
   title:'What engineering students use ChatGPT for',
   meta:'Share who said yes, in a survey of engineering students and educators (81 respondents)',
   unit:'%', max:100,
   data:[['Quick answers to academic questions',91.4],['Help with programming problems',87.7],['Debugging code',85.2]],
   source:'Miah et al. (2024)'
  },
  {
   target:'charts-usage',
   title:'How often Indian engineering students use ChatGPT',
   meta:'Share of 1,306 undergraduate engineering students; 83% said they were very familiar with ChatGPT',
   unit:'%', max:40,
   data:[['Daily',32],['Weekly',32],['Occasionally',30],['Rarely',5],['Never',1]],
   source:'Joshi et al. (2023)'
  },
  {
   target:'charts-outcomes',
   title:'What meta-analyses found about learning',
   meta:'Effect size (g) across experimental studies; a bigger number means a bigger positive effect',
   unit:'', max:1,
   data:[['Academic achievement (Liu et al., 2025)',0.577],['Learning performance (Wang &amp; Fan, 2025)',0.867],['Learning perception (Wang &amp; Fan, 2025)',0.456],['Higher-order thinking (Wang &amp; Fan, 2025)',0.457]],
   note:'Rough guide: about 0.2 is a small effect, 0.5 medium, and 0.8 large.',
   source:'Liu et al. (2025); Wang &amp; Fan (2025)'
  }
 ];

 // gumagawa ng HTML para sa bawat chart; ang haba ng bar = value / max * 100 (%)
 charts.forEach(function(c){
  var box=document.getElementById(c.target);
  var rows=c.data.map(function(d){
   return '<div class="bar-row"><div class="bar-top"><span>'+d[0]+'</span><b>'+d[1]+c.unit+'</b></div>'+
    '<div class="track" aria-hidden="true"><div class="fill" style="width:'+(d[1]/c.max*100)+'%"></div></div></div>';
  }).join('');
  var note=c.note?'<p class="note">'+c.note+'</p>':'';
  box.insertAdjacentHTML('beforeend',
   '<article class="chart"><h3>'+c.title+'</h3><p class="meta">'+c.meta+'</p>'+rows+note+'<p class="src">Source: '+c.source+'</p></article>');
 });

 // TABLE: head = mga heading ng column, rows = isang array bawat row
 var evidence={
  head:['Study','Who was studied','Key finding'],
  rows:[
   ['Miah et al. (2024)','Survey of engineering students and educators (81 respondents)','91.4% used ChatGPT for quick answers, 85.2% for debugging code, and 87.7% for programming problems.'],
   ['Joshi et al. (2023)','1,306 undergraduate engineering students in India','83% were very familiar with ChatGPT; 32% used it daily and 32% weekly.'],
   ['Fan et al. (2025)','148 engineering students in China','More than half reported better learning efficiency, initiative, and creativity, but many felt their actual grades stayed largely unchanged.'],
   ['Liu et al. (2025)','Meta-analysis of 37 studies published from 2022 to 2025','Moderate positive effect on academic achievement (g = 0.577).'],
   ['Deng et al. (2025)','Systematic review and meta-analysis of 69 experimental studies','Improved academic performance, affective-motivational states, and higher-order thinking while reducing mental effort.'],
   ['Ashraf et al. (2025)','352 university students in Pakistan','ChatGPT was beneficial for students’ academic performance.'],
   ['Abbas et al. (2024)','University students (two studies)','ChatGPT use had a negative effect on cumulative grade point average.']
  ]
 };
 document.getElementById('evidence').innerHTML=
  '<thead><tr>'+evidence.head.map(function(h){return '<th scope="col">'+h+'</th>'}).join('')+'</tr></thead>'+
  '<tbody>'+evidence.rows.map(function(r){return '<tr>'+r.map(function(x){return '<td>'+x+'</td>'}).join('')+'</tr>'}).join('')+'</tbody>';

})();
