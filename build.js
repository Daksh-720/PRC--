const fs=require('fs');
const co1=require('./ans_co1'),co2=require('./ans_co2'),co3=require('./ans_co3'),
      co4=require('./ans_co4'),co5=require('./ans_co5'),co6=require('./ans_co6');
const pract=require('./ans_pract');
const css=fs.readFileSync('style.css','utf8');

const units=[
  {id:'co1',title:'CO1 – Algorithms & C Fundamentals',color:'#6c63ff',data:co1},
  {id:'co2',title:'CO2 – Operators & Expressions',color:'#00d4aa',data:co2},
  {id:'co3',title:'CO3 – Control Structures',color:'#ff6b9d',data:co3},
  {id:'co4',title:'CO4 – Functions',color:'#ffd93d',data:co4},
  {id:'co5',title:'CO5 – Arrays & Strings',color:'#4ecdc4',data:co5},
  {id:'co6',title:'CO6 – Pointers & Structures',color:'#a78bfa',data:co6}
];

const totalQ=units.reduce((a,u)=>a+u.data.length,0);
let nav='<button class="nb-btn on" data-target="all">📚 All Units</button>';
nav+='<button class="nb-btn" data-target="codes">💻 Code Bank</button>';
let sections='';
let codeBank='<section class="us" id="codes" style="display:none"><div class="uh"><div class="ui" style="background:rgba(0,212,170,.15);color:#00d4aa">💻</div><h2>Code Bank – All Programs</h2></div>';
let codeCount=0;

for(let i=0;i<units.length;i++){
  const u=units[i];
  nav+=`<button class="nb-btn" data-target="${u.id}">${u.id.toUpperCase()}</button>`;
  sections+=`<section class="us unit-sec" id="${u.id}">
  <div class="uh"><div class="ui" style="background:${u.color}22;color:${u.color}">${i+1}</div>
  <h2>${u.title}</h2><span class="qc">${u.data.length} Questions</span></div>`;
  for(let j=0;j<u.data.length;j++){
    const item=u.data[j];
    sections+=`<div class="qa"><div class="qq">
    <span class="qn" style="background:${u.color}1a;color:${u.color}">${j+1}</span>
    <p>${item.q}</p><span class="qt">+</span></div>
    <div class="qans"><div class="qai"><h4>Answer <span class="marks">8 MARKS</span></h4>${item.a}</div></div></div>`;
    // Add to code bank if it has a program
    if(item.p){
      codeCount++;
      codeBank+=`<div class="qa"><div class="qq">
      <span class="qn" style="background:#00d4aa1a;color:#00d4aa">${codeCount}</span>
      <p>${item.q} <em style="color:#5a5a72;font-size:.75rem">(${u.id.toUpperCase()})</em></p><span class="qt">+</span></div>
      <div class="qans"><div class="qai"><h4>Program <span class="marks">${u.id.toUpperCase()}</span></h4>${item.a}</div></div></div>`;
    }
  }
  sections+=`</section>`;
}
codeBank+=`<div class="uh" style="margin-top:2rem"><div class="ui" style="background:rgba(255,107,157,.15);color:#ff6b9d">📝</div><h2>Practical Programs (PRC_PRACT)</h2><span class="qc">${pract.length} Programs</span></div>`;
for(let k=0;k<pract.length;k++){
  codeCount++;
  codeBank+=`<div class="qa"><div class="qq">
  <span class="qn" style="background:#ff6b9d1a;color:#ff6b9d">${k+1}</span>
  <p>${pract[k].q} <em style="color:#5a5a72;font-size:.75rem">(PRACTICAL)</em></p><span class="qt">+</span></div>
  <div class="qans"><div class="qai"><h4>Program <span class="marks">PRACTICAL</span></h4>${pract[k].a}</div></div></div>`;
}
codeBank+=`</section>`;

const js=`document.addEventListener('DOMContentLoaded',()=>{
document.querySelectorAll('.qq').forEach(q=>{q.addEventListener('click',()=>{q.closest('.qa').classList.toggle('open')})});
document.querySelectorAll('.nb-btn').forEach(btn=>{btn.addEventListener('click',()=>{
document.querySelectorAll('.nb-btn').forEach(b=>b.classList.remove('on'));btn.classList.add('on');
const t=btn.dataset.target;
if(t==='all'){document.querySelectorAll('.unit-sec').forEach(s=>s.style.display='');document.getElementById('codes').style.display='none';}
else if(t==='codes'){document.querySelectorAll('.unit-sec').forEach(s=>s.style.display='none');document.getElementById('codes').style.display='';}
else{document.querySelectorAll('.unit-sec').forEach(s=>s.style.display=s.id===t?'':'none');document.getElementById('codes').style.display='none';}
document.querySelector('.nr').style.display='none';
})});
const sb=document.getElementById('searchBox');
sb.addEventListener('input',()=>{const q=sb.value.toLowerCase().trim();let any=false;
document.querySelectorAll('.qa').forEach(c=>{const m=!q||c.textContent.toLowerCase().includes(q);c.style.display=m?'':'none';if(m)any=true});
document.querySelectorAll('.us').forEach(s=>{const v=s.querySelectorAll('.qa:not([style*="display: none"])');s.style.display=v.length?'':'none'});
document.querySelector('.nr').style.display=any?'none':'block';
document.querySelectorAll('.nb-btn').forEach(b=>b.classList.remove('on'));document.querySelector('[data-target="all"]').classList.add('on');
document.getElementById('codes').style.display='';document.querySelectorAll('.unit-sec').forEach(s=>s.style.display='');
});
document.getElementById('expandAll').addEventListener('click',()=>{document.querySelectorAll('.qa').forEach(c=>c.classList.add('open'))});
document.getElementById('collapseAll').addEventListener('click',()=>{document.querySelectorAll('.qa').forEach(c=>c.classList.remove('open'))});
});`;

const html=`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>PRC Finals – Programming in C | Question Bank</title>
<meta name="description" content="Complete PRC238912 Programming in C question bank with detailed 8-mark exam answers for Semester II finals.">
<style>${css}</style></head><body>
<section class="hero">
<div class="hero-badge">📚 Final Exam Prep 2026</div>
<h1>Programming in <span class="grad">C</span></h1>
<p>Complete question bank with detailed 8-mark answers, code examples, and outputs. Ready for your finals!</p>
<div class="stats">
<div style="text-align:center"><div class="stat-n">${totalQ}</div><div class="stat-l">Questions</div></div>
<div style="text-align:center"><div class="stat-n">6</div><div class="stat-l">Units</div></div>
<div style="text-align:center"><div class="stat-n">${codeCount}</div><div class="stat-l">Programs</div></div>
<div style="text-align:center"><div class="stat-n">8</div><div class="stat-l">Mark Format</div></div>
</div></section>
<nav class="nb"><div class="ni">${nav}</div></nav>
<div class="sw"><div class="sc"><span class="si">🔍</span>
<input type="text" id="searchBox" class="sb" placeholder="Search questions, topics, or keywords..."></div></div>
<div class="tb"><button id="expandAll">📖 Expand All</button><button id="collapseAll">📕 Collapse All</button></div>
<main class="main">${sections}${codeBank}</main>
<div class="nr">No questions found. Try a different search term.</div>
<footer>PRC238912 – Shri Bhagubhai Mafatlal Polytechnic – Computer Engineering – Semester II<br>
<small style="color:#3a3a52">Works completely offline • No internet needed</small></footer>
<script>${js}</script></body></html>`;

fs.writeFileSync('index.html',html,'utf8');
console.log(`✅ index.html generated!`);
console.log(`   ${totalQ} questions | ${codeCount} programs | 6 units`);
console.log(`   File size: ${(Buffer.byteLength(html)/1024).toFixed(0)} KB`);
console.log(`   ✓ Offline ready (all CSS/JS inlined)`);
