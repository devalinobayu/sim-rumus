/* util helpers */
const $ = id => document.getElementById(id);
const pickInt = (min,max) => Math.floor(Math.random()*(max-min+1))+min;

/* UI elements */
const menuSim = $('menu-simulasi');
const menuSoal = $('menu-soal');
const simulasiSec = $('simulasi');
const soalSec = $('soal');

menuSim.addEventListener('click',()=>{ showSimulasi() });
menuSoal.addEventListener('click',()=>{ showSoal() });

function showSimulasi(){
  menuSim.classList.add('active'); menuSim.setAttribute('aria-pressed','true');
  menuSoal.classList.remove('active'); menuSoal.setAttribute('aria-pressed','false');
  simulasiSec.classList.remove('hidden'); soalSec.classList.add('hidden');
}
function showSoal(){
  menuSoal.classList.add('active'); menuSoal.setAttribute('aria-pressed','true');
  menuSim.classList.remove('active'); menuSim.setAttribute('aria-pressed','false');
  soalSec.classList.remove('hidden'); simulasiSec.classList.add('hidden');
}

/* SIMULASI logic */
$('hitung').addEventListener('click', ()=>{
  const jenis = $('jenis').value;
  const a = Number($('a').value);
  const b = Number($('b').value);
  const r = Number($('r').value);
  const n = Number($('n').value);
  const out = $('simulasi-content');

  if(jenis==='aritmatika'){
    if(!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(n)){
      out.innerHTML = `<p style="color:#ffb86b">Isi a, b, dan n dengan angka valid.</p>`; return;
    }
    const Un = a + (n-1)*b;
    const step = [
      `Rumus: Un = a + (n - 1) × b`,
      `Substitusi: Un = ${a} + (${n} - 1) × ${b}`,
      `Hitung (n-1)×b = ${(n-1)*b}`,
      `Un = ${a} + ${(n-1)*b} = ${Un}`
    ].join('\n');
    out.innerHTML = `<b>Un = ${Un}</b><pre>${step}</pre>`;
  }
  else if(jenis==='geometri'){
    if(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(n)){
      out.innerHTML = `<p style="color:#ffb86b">Isi a, r, dan n dengan angka valid.</p>`; return;
    }
    const Un = a * Math.pow(r, n-1);
    const step = [
      `Rumus: Un = a × r^(n - 1)`,
      `Substitusi: Un = ${a} × ${r} ^ (${n-1})`,
      `Perhitungan: ${a} × ${r}^${n-1} = ${Un}`
    ].join('\n');
    out.innerHTML = `<b>Un = ${Un}</b><pre>${step}</pre>`;
  }
  else if(jenis==='pola'){
    if(!Number.isFinite(n)){
      out.innerHTML = `<p style="color:#ffb86b">Isi n dengan angka valid.</p>`; return;
    }
    const Un = n*(n+1);
    const step = [
      `Rumus: Un = n × (n + 1)`,
      `Substitusi: Un = ${n} × (${n+1})`,
      `Un = ${Un}`
    ].join('\n');
    out.innerHTML = `<b>Un = ${Un}</b><pre>${step}</pre>`;
  }
});

/* GENERATE SOAL logic */
const generateBtn = $('generate');
const revealBtn = $('reveal');
const soalText = $('soalText');
const jawabanEl = $('jawaban');

generateBtn.addEventListener('click', ()=>{
  jawabanEl.classList.add('hidden');
  jawabanEl.innerHTML = '';
  const mode = $('mode').value;
  const jenis = $('jenis-soal').value;

  // difficulty mapping: ranges for random values
  let cfg = {a:[1,5], b:[1,5], r:[2,3], n:[2,6]};
  if(mode==='sedang'){ cfg={a:[5,20], b:[2,10], r:[2,5], n:[3,10]}; }
  if(mode==='susah'){ cfg={a:[10,100], b:[5,25], r:[2,8], n:[5,20]}; }

  // generate numbers
  const a = pickInt(...cfg.a);
  const b = pickInt(...cfg.b);
  const r = pickInt(...cfg.r);
  const n = pickInt(...cfg.n);

  // form question & answer + steps
  let question='', answer='', steps='';
  if(jenis==='aritmatika'){
    question = `Tentukan suku ke-${n} dari barisan aritmatika dengan a = ${a} dan b = ${b}.`;
    const Un = a + (n-1)*b;
    answer = `Un = ${Un}`;
    steps = [
      `Rumus: Un = a + (n - 1) × b`,
      `Substitusi: Un = ${a} + (${n} - 1) × ${b}`,
      `Perhitungan: (n-1)×b = ${(n-1)*b}`,
      `Un = ${a} + ${(n-1)*b} = ${Un}`
    ].join('\n');
  } else if(jenis==='geometri'){
    question = `Tentukan suku ke-${n} dari barisan geometri dengan a = ${a} dan r = ${r}.`;
    const Un = a * Math.pow(r, n-1);
    answer = `Un = ${Un}`;
    steps = [
      `Rumus: Un = a × r^(n - 1)`,
      `Substitusi: Un = ${a} × ${r}^(${n-1})`,
      `Perhitungan: Un = ${Un}`
    ].join('\n');
  } else { // pola
    question = `Hitung Un untuk pola Un = n × (n + 1) dengan n = ${n}.`;
    const Un = n*(n+1);
    answer = `Un = ${Un}`;
    steps = [
      `Rumus: Un = n × (n + 1)`,
      `Substitusi: Un = ${n} × (${n+1})`,
      `Un = ${Un}`
    ].join('\n');
  }

  soalText.innerHTML = `<p>${question}</p>`;
  jawabanEl.innerHTML = `<h4>Jawaban & Langkah</h4><pre>${answer}\n\n${steps}</pre>`;
});

/* reveal jawaban */
revealBtn.addEventListener('click', ()=>{
  if(jawabanEl.innerHTML.trim()===''){ alert('Generate soal dulu ya!'); return; }
  jawabanEl.classList.toggle('hidden');
});

/* small helper to show initial section */
showSimulasi();
