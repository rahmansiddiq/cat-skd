// Generator soal TIU — numerik & figural. Setiap pemanggilan menghasilkan soal baru.
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rp=n=>"Rp"+n.toLocaleString("id-ID");
const fmtN=n=>Number.isInteger(n)?n.toLocaleString("id-ID"):n.toLocaleString("id-ID",{maximumFractionDigits:2});
// opsi: kunci + pengecoh unik
function opts(ans,cands,fmt=String){
  const seen=new Set([fmt(ans)]),out=[ans];
  for(const c of shuf(cands)){const k=fmt(c);if(out.length>=5)break;if(!seen.has(k)&&c!==undefined&&!(typeof c==="number"&&(isNaN(c)||(c<0&&ans>=0)))){seen.add(k);out.push(c)}}
  let k=1;while(out.length<5){const c=typeof ans==="number"?ans+k*(k%2?1:-1)*Math.max(1,Math.round(Math.abs(ans)*0.05)):ans+k;k++;const f=fmt(c);if(!seen.has(f)&&!(c<0&&ans>=0)){seen.add(f);out.push(c)}if(k>60)break}
  const o=shuf(out);return{o:o.map(fmt),a:o.indexOf(ans)};
}
const near=(x,step)=>[x+step,x-step,x+2*step,x-2*step,x+1,x-1,x+step*3,x*2,Math.round(x*1.1),Math.round(x*0.9)];

// ===== Deret angka =====
function deret(){
  const kind=R(0,7);let s=[],next,e;
  if(kind===0){const a=R(2,40),d=pick([3,4,6,7,8,9,11,12,13,15]);for(let i=0;i<6;i++)s.push(a+i*d);next=a+6*d;e=`Pola aritmetika: setiap suku ditambah ${d}.`}
  else if(kind===1){const a=R(1,15),d=R(1,5),c=R(1,4);let v=a,dd=d;for(let i=0;i<6;i++){s.push(v);v+=dd;dd+=c}next=v;e=`Selisih antarsuku bertambah ${c}: ${s.slice(1).map((x,i)=>x-s[i]).join(", ")}, lalu ${dd-c}.`}
  else if(kind===2){const a=R(1,6),r=pick([2,3]);for(let i=0;i<5;i++)s.push(a*r**i);next=a*r**5;e=`Pola geometri: setiap suku dikali ${r}.`}
  else if(kind===3){const k=pick([2,3]),c=pick([-1,1,2,3]),a=R(2,5);let v=a;for(let i=0;i<5;i++){s.push(v);v=v*k+c}next=v;e=`Pola: dikali ${k} lalu ${c>0?"ditambah "+c:"dikurangi "+(-c)}.`}
  else if(kind===4){const a=R(2,20),d1=R(2,6),b=R(20,60),d2=R(2,5);for(let i=0;i<7;i++)s.push(i%2===0?a+(i/2)*d1:b-((i-1)/2)*d2);next=a+4*d1;e=`Dua deret selang-seling: suku ganjil naik ${d1} (${a}, ${a+d1}, …), suku genap turun ${d2}.`}
  else if(kind===5){const c=R(-3,5),st=R(1,4),p=pick([2,2,3]);for(let i=0;i<5;i++)s.push((st+i)**p+c);next=(st+5)**p+c;e=`Pola: n${p===2?"²":"³"} ${c>=0?"+ "+c:"− "+(-c)} dengan n = ${st}, ${st+1}, … sehingga suku berikutnya (${st+5})${p===2?"²":"³"} ${c>=0?"+ "+c:"− "+(-c)}.`}
  else if(kind===6){let a=R(1,6),b=R(2,8);s=[a,b];for(let i=0;i<4;i++)s.push(s[s.length-1]+s[s.length-2]);next=s[5]+s[4];e="Setiap suku adalah jumlah dua suku sebelumnya."}
  else{const a=R(40,120),d=R(2,9);let v=a;for(let i=0;i<6;i++){s.push(v);v=i%2===0?v-d:v+2*d}next=v;e=`Pola bergantian: −${d}, +${2*d}, −${d}, +${2*d}, …`}
  const ans=next,diff=Math.abs(s[s.length-1]-s[s.length-2])||3;
  const O=opts(ans,near(ans,diff),fmtN);
  return{t:"Deret Angka",q:`Bilangan selanjutnya dari deret berikut adalah …\n${s.map(fmtN).join(", ")}, …`,...O,e};
}
// ===== Deret huruf =====
function deretHuruf(){
  const A="ABCDEFGHIJKLMNOPQRSTUVWXYZ",L=n=>A[((n%26)+26)%26];
  const kind=R(0,2);let idx=[],nx,e;
  if(kind===0){const st=R(0,8),d=R(2,4);for(let i=0;i<5;i++)idx.push(st+i*d);nx=st+5*d;e=`Setiap huruf melompat ${d} posisi (${d-1} huruf dilewati).`}
  else if(kind===1){let v=R(0,5),d=1;for(let i=0;i<5;i++){idx.push(v);v+=d;d++}nx=v;e="Lompatan bertambah satu: +1, +2, +3, +4, +5."}
  else{const st=R(0,6),d=R(2,3),b=R(20,25);for(let i=0;i<6;i++)idx.push(i%2===0?st+(i/2)*d:b-(i-1)/2*d);nx=st+3*d;e=`Dua deret selang-seling: maju ${d} dari ${L(st)} dan mundur ${d} dari ${L(b)}.`}
  const ans=L(nx),cands=[L(nx+1),L(nx-1),L(nx+2),L(nx-2),L(nx+3)];
  const o=shuf([ans,...cands.filter((c,i,a)=>c!==ans&&a.indexOf(c)===i)].slice(0,5));
  return{t:"Deret Huruf",q:`Huruf selanjutnya dari deret berikut adalah …\n${idx.map(L).join(", ")}, …`,o,a:o.indexOf(ans),e:e+` Jawaban: ${ans} (urutan ke-${((nx%26)+26)%26+1}).`};
}
// ===== Berhitung =====
function hitung(){
  const kind=R(0,4);let q,ans,e;
  if(kind===0){const p1=pick([5,10,15,20,25,30,40,75]),b1=R(2,30)*20,p2=pick([10,20,25,50,60]),b2=R(2,20)*10;ans=p1*b1/100+p2*b2/100;q=`${p1}% × ${fmtN(b1)} + ${p2}% × ${fmtN(b2)} = …`;e=`${p1}% × ${fmtN(b1)} = ${fmtN(p1*b1/100)}; ${p2}% × ${fmtN(b2)} = ${fmtN(p2*b2/100)}; jumlahnya ${fmtN(ans)}.`}
  else if(kind===1){const a=R(12,49),b=R(12,49),c=R(2,9),d=c*R(12,60);ans=a*b-d/c;q=`${a} × ${b} − ${fmtN(d)} : ${c} = …`;e=`Kerjakan perkalian dan pembagian dulu: ${fmtN(a*b)} − ${fmtN(d/c)} = ${fmtN(ans)}.`}
  else if(kind===2){const x=R(11,35),y=R(2,12);ans=x*x+y**3;q=`${x}² + ${y}³ = …`;e=`${x}² = ${fmtN(x*x)}; ${y}³ = ${fmtN(y**3)}; jumlah ${fmtN(ans)}.`}
  else if(kind===3){const r=R(11,30),k=R(2,9);ans=r+k*k;q=`√${fmtN(r*r)} + ${k}² = …`;e=`√${fmtN(r*r)} = ${r}; ${k}² = ${k*k}; jumlah ${ans}.`}
  else{const a=R(1,9)*0.25,b=pick([1.5,2.5,0.75,1.25,3.5]),c=pick([4,8,12,16,20]);ans=(a+b)*c;q=`(${fmtN(a)} + ${fmtN(b)}) × ${c} = …`;e=`${fmtN(a+b)} × ${c} = ${fmtN(ans)}.`}
  const O=opts(ans,near(ans,ans>100?10:ans>20?2:1).map(v=>Math.round(v*100)/100),fmtN);
  return{t:"Berhitung",q:"Hasil dari\n"+q,...O,e};
}
// ===== Perbandingan kuantitatif =====
const PKO=["x > y","x < y","x = y","Hubungan x dan y tidak dapat ditentukan","x = 2y"];
function pk(){
  const kind=R(0,3);let qx,qy,x,y,e,und=false;
  if(kind===0){const p=pick([20,25,40,50,60,75]),q=R(2,12)*20;x=p*q/100;y=q*p/100;if(Math.random()<.5){const q2=q+20;y=q2*p/100;qy=`${p}% dari ${q2}`}else qy=`${q}% dari ${p}`;qx=`${p}% dari ${q}`;e=`x = ${fmtN(x)}, y = ${fmtN(y)}.`}
  else if(kind===1){const a=R(2,9),b=R(a+1,12),c=R(2,9),d=R(c+1,12);x=a/b;y=c/d;qx=`${a}/${b}`;qy=`${c}/${d}`;if(Math.abs(x-y)<1e-9){y=x}e=`x ≈ ${fmtN(Math.round(x*1000)/1000)}, y ≈ ${fmtN(Math.round(y*1000)/1000)}.`}
  else if(kind===2){const n=R(3,12);qx=`x² = ${n*n}`;qy=`y = ${pick([n,-n,n-1])}`;und=true;x=0;y=0;e=`x bisa ${n} atau −${n}, sehingga hubungannya tidak dapat ditentukan.`}
  else{const h=R(2,6);x=h*60;const m=pick([h*60,h*60+R(1,40),h*60-R(1,40)]);y=m;qx=`banyak menit dalam ${h} jam`;qy=`${m} menit`;e=`x = ${x} menit, y = ${y} menit.`}
  let a;if(und)a=3;else if(Math.abs(x-y)<1e-9)a=2;else if(Math.abs(x-2*y)<1e-9)a=4;else a=x>y?0:1;
  return{t:"Perbandingan Kuantitatif",q:`Jika:\nx = ${qx}\ny = ${qy}\nmaka hubungan x dan y yang tepat adalah …`,o:PKO.slice(),a,e};
}
// ===== Soal cerita =====
function cerita(){
  const kind=R(0,5);let q,ans,e,f=fmtN,c;
  if(kind===0){const v=pick([40,45,50,60,72,80]),t=pick([1.5,2,2.5,3,3.5,4]),jam=R(6,10);const d=v*t,tot=jam*60+t*60;ans=`${String(Math.floor(tot/60)).padStart(2,"0")}.${String(tot%60).padStart(2,"0")}`;q=`Sebuah mobil dinas berangkat pukul ${String(jam).padStart(2,"0")}.00 dan menempuh jarak ${fmtN(d)} km dengan kecepatan rata-rata ${v} km/jam. Mobil tiba pukul …`;e=`Waktu tempuh ${fmtN(d)} ÷ ${v} = ${fmtN(t)} jam.`;
    const alt=[30,-30,60,-60,90,15].map(m=>{const x=tot+m;return`${String(Math.floor(x/60)).padStart(2,"0")}.${String(x%60).padStart(2,"0")}`});const o=shuf([ans,...alt.filter(x=>x!==ans).slice(0,4)]);return{t:"Soal Cerita",q,o,a:o.indexOf(ans),e}}
  if(kind===1){const [a,b]=pick([[3,6],[4,12],[6,12],[10,15],[12,24],[20,30],[6,3],[12,6],[15,10]]);ans=a*b/(a+b);q=`Pak Andi dapat memasang instalasi pipa sendirian dalam ${a} hari, sedangkan Pak Budi dalam ${b} hari. Jika bekerja bersama, pekerjaan selesai dalam …`;e=`1/${a} + 1/${b} = 1/${ans}, sehingga selesai dalam ${ans} hari.`;f=x=>x+" hari";c=[ans+1,ans-1,(a+b)/2,Math.abs(a-b),ans+2,Math.min(a,b)]}
  else if(kind===2){const beli=R(4,40)*5000,p=pick([10,12.5,15,20,25,30,40]),jual=beli*(1+p/100);ans=p;q=`Sebuah barang dibeli ${rp(beli)} dan dijual ${rp(jual)}. Persentase keuntungannya adalah …`;e=`Untung ${rp(jual-beli)} ÷ ${rp(beli)} × 100% = ${fmtN(p)}%.`;f=x=>fmtN(x)+"%";c=[p+5,p-5,p*2,Math.round((jual-beli)/jual*1000)/10,p+2.5]}
  else if(kind===3){const n=R(4,9),avg=R(60,80),nv=avg+R(2,6)*(n+1);ans=(n*avg+nv)/(n+1);if(!Number.isInteger(ans))return cerita();q=`Rata-rata nilai ${n} peserta adalah ${avg}. Setelah satu peserta baru bergabung, rata-ratanya menjadi ${ans}. Nilai peserta baru tersebut adalah …`;ans=nv;e=`Total baru ${(n+1)}×${(n*avg+nv)/(n+1)} = ${n*avg+nv}; dikurangi total lama ${n*avg} = ${nv}.`;c=near(nv,n)}
  else if(kind===4){const P=R(2,20)*500000,r=pick([4,5,6,8,10,12]),bln=pick([3,4,6,8,9,10]);const I=P*r/100*bln/12;if(!Number.isInteger(I))return cerita();ans=P+I;q=`Uang ${rp(P)} ditabung dengan bunga tunggal ${r}% per tahun. Jumlah tabungan setelah ${bln} bulan adalah …`;e=`Bunga = ${rp(P)} × ${r}% × ${bln}/12 = ${rp(I)}.`;f=rp;c=[P+I*2,P+P*r/100,P+I/2,P+I+50000,P+I-50000]}
  else{const k=R(2,4),a=R(3,12),later=R(4,12),m=pick([2,3]);/* ayah = k*anak, ayah+later? simple ratio */const ratA=R(2,5),ratB=R(ratA+1,9),tot=(ratA+ratB)*R(3,8);ans=tot/(ratA+ratB)*ratB;q=`Perbandingan uang Rina dan Sari adalah ${ratA} : ${ratB}. Jika jumlah uang mereka ${rp(tot*10000)}, uang Sari adalah …`;ans=ans*10000;e=`Uang Sari = ${ratB}/${ratA+ratB} × ${rp(tot*10000)} = ${rp(ans)}.`;f=rp;c=[tot/(ratA+ratB)*ratA*10000,ans+10000*(ratA+ratB),ans-10000*ratA,tot*10000/2,ans+50000]}
  const O=opts(ans,c,f);return{t:"Soal Cerita",q,...O,e};
}

// ===== Figural =====
const SH={
  F:'<path d="M35 18h32v13H49v12h15v12H49v27H35z"/>',
  FL:'<path d="M28 16h9v68h-9z"/><path d="M37 16l34 13-34 13z"/>',
  AR:'<path d="M18 44h38V30l26 20-26 20V56H18z"/><circle cx="28" cy="30" r="6"/>',
  ST:'<path d="M20 78V22h14v42h20V44h14v34z"/><circle cx="61" cy="30" r="6"/>'
};
function fig(shape,{rot=0,mir=false,fill="solid"}={},size=64){
  const st=fill==="solid"?'fill="currentColor"':fill==="out"?'fill="none" stroke="currentColor" stroke-width="4"':'fill="currentColor" fill-opacity=".35" stroke="currentColor" stroke-width="2"';
  return`<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><rect x="2" y="2" width="96" height="96" rx="8" fill="none" stroke="currentColor" stroke-opacity=".25"/><g ${st} transform="rotate(${((rot%360)+360)%360} 50 50)${mir?" translate(100 0) scale(-1 1)":""}">${SH[shape]}</g></svg>`;
}
const QM=`<svg viewBox="0 0 100 100" width="64" height="64"><rect x="2" y="2" width="96" height="96" rx="8" fill="none" stroke="currentColor" stroke-dasharray="6 5" stroke-opacity=".6"/><text x="50" y="64" text-anchor="middle" font-size="44" font-family="Outfit,sans-serif" fill="currentColor">?</text></svg>`;
const row=a=>`<div class="figrow">${a.join("")}</div>`;
function figSerial(){
  const sh=pick(Object.keys(SH)),step=pick([45,90,-45,-90,135]),st=pick([0,45,90,180]);const mir=Math.random()<.3;
  const frames=[0,1,2,3].map(i=>fig(sh,{rot:st+i*step,mir}));const ans=st+4*step;
  const cands=[ans+45,ans-45,ans+90,ans+180,ans-90,ans+135].map(v=>((v%360)+360)%360).filter(v=>v!==((ans%360)+360)%360);
  const list=shuf([{r:ans,m:mir},...[...new Set(cands)].slice(0,3).map(r=>({r,m:mir})),{r:ans,m:!mir}]);
  return{t:"Figural Serial",q:"Gambar yang tepat untuk melanjutkan pola berikut adalah …",fig:row([...frames,QM]),html:1,o:list.map(x=>fig(sh,{rot:x.r,mir:x.m})),a:list.findIndex(x=>x.r===ans&&x.m===mir),e:`Gambar berputar ${Math.abs(step)}° ${step>0?"searah":"berlawanan arah"} jarum jam di setiap langkah, sehingga gambar kelima diputar ${Math.abs(step)}° lagi dari gambar keempat (tidak dicerminkan).`};
}
function figBeda(){
  const sh=pick(Object.keys(SH));const rots=shuf([0,45,90,135,180,225,270,315]).slice(0,5);const odd=R(0,4);
  const o=rots.map((r,i)=>fig(sh,{rot:r,mir:i===odd}));
  return{t:"Figural Ketidaksamaan",q:"Manakah gambar yang berbeda dari yang lain?",html:1,o,a:odd,e:"Empat gambar adalah bentuk yang sama yang diputar. Satu gambar adalah pencerminannya, sehingga tidak bisa didapat hanya dengan memutar."};
}
function figAnalogi(){
  const ks=shuf(Object.keys(SH));const A=ks[0],B=ks[1];const rot=pick([90,180,270,-90,45]),inv=Math.random()<.5,mir=Math.random()<.35;
  const tf=(r0)=>({rot:r0+rot,mir,fill:inv?"out":"solid"});const b0=pick([0,90]);
  const ansS={rot:b0+rot,mir,fill:inv?"out":"solid"};
  const d=[{rot:b0+rot,mir,fill:inv?"solid":"out"},{rot:b0+rot+90,mir,fill:ansS.fill},{rot:b0+rot,mir:!mir,fill:ansS.fill},{rot:b0,mir,fill:ansS.fill},{rot:b0+rot+180,mir:!mir,fill:ansS.fill}];
  const key=x=>((x.rot%360)+360)%360+'|'+x.mir+'|'+x.fill;const seen=new Set([key(ansS)]),dd=[];for(const x of shuf(d)){if(!seen.has(key(x))){seen.add(key(x));dd.push(x)}}const list=shuf([ansS,...dd.slice(0,4)]);if(list.length<5)return figAnalogi();
  const ar='<svg viewBox="0 0 40 100" width="26" height="64"><path d="M6 50h24m-8-8 8 8-8 8" fill="none" stroke="currentColor" stroke-width="4"/></svg>',sep='<span class="figsep">=</span>';
  return{t:"Figural Analogi",q:"Hubungan gambar pertama dengan gambar kedua sama dengan hubungan gambar ketiga dengan …",fig:row([fig(A,{rot:0}),ar,fig(A,tf(0)),sep,fig(B,{rot:b0}),ar,QM]),html:1,o:list.map(x=>fig(B,x)),a:list.indexOf(ansS),e:`Transformasinya: diputar ${Math.abs(rot)}° ${rot>0?"searah":"berlawanan arah"} jarum jam${mir?", dicerminkan":""}${inv?", dan isi berubah menjadi garis luar":""}. Terapkan hal yang sama pada gambar ketiga.`};
}
function shp(kind,fill){const st=fill==="solid"?'fill="currentColor"':fill==="out"?'fill="none" stroke="currentColor" stroke-width="5"':'fill="currentColor" fill-opacity=".35" stroke="currentColor" stroke-width="3"';
  const g=kind==="c"?`<circle cx="50" cy="50" r="28" ${st}/>`:kind==="s"?`<rect x="24" y="24" width="52" height="52" ${st}/>`:kind==="t"?`<path d="M50 20 80 76H20z" ${st}/>`:`<path d="M50 18 82 50 50 82 18 50z" ${st}/>`;
  return`<svg viewBox="0 0 100 100" width="58" height="58" aria-hidden="true">${g}</svg>`}
function figMatriks(){
  const K=shuf(["c","s","t","d"]).slice(0,3),Fl=shuf(["solid","out","half"]);const sh=R(1,2),sf=R(1,2);
  const cell=(r,c)=>({k:K[(r+c*sh)%3],f:Fl[(c+r*sf)%3]});
  const cells=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)cells.push(r===2&&c===2?`<div class="mx q">?</div>`:`<div class="mx">${shp(cell(r,c).k,cell(r,c).f)}</div>`);
  const ans=cell(2,2);const all=[];for(const k of K)for(const f of Fl)all.push({k,f});
  const list=shuf([ans,...shuf(all.filter(x=>!(x.k===ans.k&&x.f===ans.f))).slice(0,4)]);
  return{t:"Figural Matriks",q:"Gambar yang tepat untuk mengisi tanda tanya pada matriks berikut adalah …",fig:`<div class="mxg">${cells.join("")}</div>`,html:1,o:list.map(x=>shp(x.k,x.f)),a:list.indexOf(ans),e:"Pada setiap baris dan kolom, setiap bentuk dan setiap jenis isian (penuh, garis, arsir) muncul tepat satu kali."};
}
function figTitik(){
  const st=R(1,3),d=R(1,3);const n=[0,1,2,3].map(i=>st+i*d),ans=st+4*d;
  const dots=k=>{let s="";for(let i=0;i<k;i++){const r=Math.floor(i/4),c=i%4;s+=`<circle cx="${20+c*20}" cy="${20+r*20}" r="6.5" fill="currentColor"/>`}return`<svg viewBox="0 0 100 100" width="64" height="64" aria-hidden="true"><rect x="2" y="2" width="96" height="96" rx="8" fill="none" stroke="currentColor" stroke-opacity=".25"/>${s}</svg>`};
  const c=[...new Set([ans+1,ans-1,ans+d,ans-d,ans+2].filter(v=>v>0&&v<=16&&v!==ans))].slice(0,4);while(c.length<4)c.push(ans+c.length+2);
  const list=shuf([ans,...c]);
  return{t:"Figural Serial",q:"Gambar selanjutnya dari pola berikut adalah …",fig:row([...n.map(dots),QM]),html:1,o:list.map(dots),a:list.indexOf(ans),e:`Jumlah titik bertambah ${d} pada setiap gambar: ${n.join(", ")}, lalu ${ans}.`};
}
globalThis.GEN={
  "Deret Angka":deret,"Deret Huruf":deretHuruf,"Berhitung":hitung,"Perbandingan Kuantitatif":pk,"Soal Cerita":cerita,
  "Figural Serial":()=>Math.random()<.6?figSerial():figTitik(),"Figural Ketidaksamaan":figBeda,"Figural Analogi":figAnalogi,"Figural Matriks":figMatriks
};
})();
