const {chromium}=require("playwright"),fs=require("node:fs"),p=require("node:path"),{pathToFileURL}=require("node:url");
const root=p.resolve(__dirname,'..');
const get=n=>fs.readFileSync(p.resolve(root,n),'utf8').trim();
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),headless:true,args:['--disable-background-networking','--disable-sync','--no-first-run']});
 try {
 const page=await browser.newPage({viewport:{width:1120,height:1200},offline:true});
 await page.goto(pathToFileURL(p.join(root,'index.html')).href);
 const book=JSON.parse(get('book.json')),manifest=JSON.parse(get('manifest.json'));
 const materials=['06-活动变更.txt','07-渠道统计.csv','08-海报校样.pdf'].map(f=>f.endsWith('.pdf')?get('assets/poster-proof.svg'):get('practice/'+f));
 const report=await page.evaluate(async({book,manifest,materials,style})=>{
  const $=s=>document.querySelector(s),el=(name,c,html='')=>{let t=document.createElement(name);t.className=c;t.innerHTML=html;return t};
  const icon=$('.cover-icon').src,chapters=[...document.querySelectorAll('article.chapter')],answers=[...document.querySelectorAll('details')].map(t=>t.innerHTML.replaceAll('summary>','h3>'));
  const intro=$('.front > p:nth-of-type(2)').outerHTML;
  document.head.querySelector('style').textContent=style;document.body.replaceChildren();
  const pn=n=>String(n).padStart(2,'0');
  let num=0;
  function sheet(kind,tag){
   num++;const s=el('section','paper '+kind);
   if(num!==1)s.innerHTML=`<div class="running"><b>Gemini　使用说明蓝皮书</b><span>${tag}</span></div><footer><a href="#toc">返回目录</a><span>GEMINI　 /　 实用手册　　1.0</span><b>${pn(num)}</b></footer>`;
   document.body.append(s);return s;
  }
  const cv=sheet('cover');
  cv.innerHTML=`<div class="cap"><span>实用手册　/　FIELD GUIDE</span><b>01</b></div><img alt="" src="${icon}"><h1>Gemini<br><strong>使用说明蓝皮书</strong></h1><p>从一条提问到一份可靠的成果</p>
  <svg viewBox="0 0 660 270" width="660" height="270" fill="none" aria-hidden="true">
   <defs><clipPath id="window"><rect width="655" height="270" rx="19"/></clipPath><linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0D205A"/><stop offset="1" stop-color="#367EE7"/></linearGradient></defs>
   <g clip-path="url(#window)"><rect width="660" height="270" fill="url(#night)"/>
    <g fill="white"><circle cx="486" cy="72" r="1.65" opacity=".55"/><circle cx="236" cy="130" r="0.9" opacity=".83"/><circle cx="641" cy="67" r="0.9" opacity=".83"/><circle cx="390" cy="62" r="0.9" opacity=".55"/><circle cx="140" cy="114" r="1.65" opacity=".83"/><circle cx="545" cy="46" r="0.9" opacity=".83"/><circle cx="295" cy="34" r="0.9" opacity=".55"/><circle cx="45" cy="81" r="0.9" opacity=".83"/><circle cx="449" cy="6" r="1.65" opacity=".83"/><circle cx="199" cy="167" r="0.9" opacity=".55"/><circle cx="604" cy="30" r="0.9" opacity=".83"/><circle cx="354" cy="127" r="0.9" opacity=".83"/><circle cx="104" cy="105" r="1.65" opacity=".55"/><circle cx="508" cy="139" r="0.9" opacity=".83"/><circle cx="258" cy="53" r="0.9" opacity=".83"/><circle cx="8" cy="24" r="0.9" opacity=".55"/><circle cx="413" cy="53" r="1.65" opacity=".83"/><circle cx="163" cy="139" r="0.9" opacity=".83"/><circle cx="568" cy="105" r="0.9" opacity=".55"/><circle cx="317" cy="127" r="0.9" opacity=".83"/><circle cx="67" cy="30" r="1.65" opacity=".83"/><circle cx="472" cy="167" r="0.9" opacity=".55"/><circle cx="222" cy="6" r="0.9" opacity=".83"/><circle cx="627" cy="81" r="0.9" opacity=".83"/><circle cx="376" cy="34" r="1.65" opacity=".55"/><circle cx="126" cy="46" r="0.9" opacity=".83"/><circle cx="531" cy="114" r="0.9" opacity=".83"/><circle cx="281" cy="62" r="0.9" opacity=".55"/><circle cx="31" cy="67" r="1.65" opacity=".83"/><circle cx="435" cy="130" r="0.9" opacity=".83"/><circle cx="185" cy="72" r="0.9" opacity=".55"/><circle cx="590" cy="72" r="0.9" opacity=".83"/><circle cx="340" cy="129" r="1.65" opacity=".83"/><circle cx="90" cy="65" r="0.9" opacity=".55"/><circle cx="495" cy="59" r="0.9" opacity=".83"/><circle cx="244" cy="110" r="0.9" opacity=".83"/><circle cx="649" cy="40" r="1.65" opacity=".55"/><circle cx="399" cy="28" r="0.9" opacity=".83"/><circle cx="149" cy="73" r="0.9" opacity=".83"/><circle cx="554" cy="176" r="0.9" opacity=".55"/><circle cx="303" cy="158" r="1.65" opacity=".83"/><circle cx="53" cy="19" r="0.9" opacity=".83"/><circle cx="458" cy="116" r="0.9" opacity=".55"/><circle cx="208" cy="92" r="0.9" opacity=".83"/><circle cx="613" cy="125" r="1.65" opacity=".83"/><circle cx="362" cy="38" r="0.9" opacity=".55"/><circle cx="112" cy="9" r="0.9" opacity=".83"/><circle cx="517" cy="36" r="0.9" opacity=".83"/><circle cx="267" cy="121" r="1.65" opacity=".55"/><circle cx="17" cy="86" r="0.9" opacity=".83"/><circle cx="422" cy="108" r="0.9" opacity=".83"/><circle cx="171" cy="9" r="0.9" opacity=".55"/><circle cx="576" cy="145" r="1.65" opacity=".83"/><circle cx="326" cy="161" r="0.9" opacity=".83"/><circle cx="76" cy="57" r="0.9" opacity=".55"/><circle cx="481" cy="10" r="0.9" opacity=".83"/><circle cx="230" cy="20" r="1.65" opacity=".83"/><circle cx="635" cy="87" r="0.9" opacity=".55"/><circle cx="385" cy="34" r="0.9" opacity=".83"/><circle cx="135" cy="39" r="0.9" opacity=".83"/><circle cx="540" cy="100" r="1.65" opacity=".55"/><circle cx="289" cy="41" r="0.9" opacity=".83"/><circle cx="39" cy="40" r="0.9" opacity=".83"/><circle cx="444" cy="96" r="0.9" opacity=".55"/></g>
    <circle cx="501" cy="94" r="72" fill="#B1E4FF" opacity=".1"/><path d="M526 43A54 54 0 1 0 549 116A48 48 0 0 1 526 43Z" fill="#FFF0BF"/>
    <path d="M66 108L161 49 210 96 290 118 355 44 261 29 210 96" stroke="#B9E8FF" stroke-width="1.1"/>
    <g fill="#FFF"><path d="M210 74L214 92 231 96 214 100 210 118 206 100 189 96 206 92Z"/><circle cx="66" cy="108" r="4"/><circle cx="161" cy="49" r="5"/><circle cx="290" cy="118" r="4"/><circle cx="355" cy="44" r="4.5"/><circle cx="261" cy="29" r="3"/></g>
    <path d="M0 212Q71 168 127 178T230 172Q294 150 370 186T555 193L660 158V270H0" fill="#184897"/>
    <path d="M0 200L660 183V270H0" fill="#5BAFEA"/><path d="M0 142L92 155L131 185 323 215H0ZM660 123L615 143L578 186L480 203L660 196Z" fill="#102C75"/>
    <path d="M399 206h46m-17 7h70m-151 6h49m97 6h123m-202 3h54m-79 11h122m-166 12h67m66 3h71M303 229h50m-148-9h64" stroke="#AEEFFC" stroke-width="3" stroke-linecap="round"/>
    <path d="M0 189Q67 196 119 215T298 242L351 270H0ZM660 226Q606 227 529 270H660" fill="#091E55"/>
    <g transform="translate(110,141)" stroke-width="4" stroke="#081A46" stroke-linejoin="round" stroke-linecap="round"><path d="M2 35L-14 78M2 35L23 82M2 35V78"/><g transform="rotate(-25)"><path d="M-48 25h27" stroke-width="7"/><rect x="-29" y="15" width="52" height="20" fill="#F7F4DA"/><path d="M19 12h10v26H19Z" fill="#69DDFF"/></g></g>
   </g></svg>
  <div class="cstat"><span>20 篇图文指南</span><span>${manifest.prompts} 段指令示例</span><span>3 组实操练习与答案</span></div><div class="cbot"><span>网页　/　手机　/　办公协作</span><span>${book.checkedAt}　 /　 1.0 版</span></div>`;
  const toc=sheet('toc','阅读导航　／　CONTENTS');toc.id='toc';
  toc.insertAdjacentHTML('beforeend','<h2>今天想完成哪件事？</h2><p>第一次使用，从第 1 篇开始。想动手试一试，直接翻到第 6 篇改写观星夜的群通知。<br>第 6 至 8 篇的材料和答案见书末，也可在配套离线网页里下载练习文件。</p>');
  const grid=el('div','tocgrid');toc.append(grid);
  for(let g=0;g<4;g++){
   const d=el('div','part',`<h3>${'一二三四'[g]}　${book.chapters[g*5].group}</h3>`);
   for(let a=g*5;a<g*5+5;a++)d.insertAdjacentHTML('beforeend',`<a href="#task-${a+1}"><span>${pn(a+1)}</span>${book.chapters[a].title}<b>${pn(a*2+3)}</b></a>`);
   grid.append(d);
  }
  toc.insertAdjacentHTML('beforeend','<div class="apps"><a href="#exercises">练习原件　43</a><a href="#answers">核对答案　44</a></div><aside>'+intro+'</aside>');
  let stats=[];
  for (let i=0;i<chapters.length;i++){
    const article=chapters[i],c=book.chapters[i],n=pn(i+1);
    article.querySelectorAll('.chapter-kicker,h2,.dek,.copy,.extra,.next,figcaption').forEach(a=>a.remove());
    for(const f of article.querySelectorAll('figure')){
     let img=f.querySelector('img');img.loading='eager';f.replaceChildren(img);
    }
    article.querySelectorAll('.prompt-label span').forEach(t=>t.textContent=t.closest('.example')?t.textContent:'练习指令');
    const blocks=[...article.children],first=sheet('inside',c.group),second=sheet('inside',n+'　/　'+c.title);
    first.id='task-'+(i+1);
    const head1=`<div class="head"><b>${n}</b><div><h2>${c.title}</h2><span>${c.subtitle}</span></div></div>`;
    const head2=`<div class="continued">${c.title}　/　续</div>`;
    let a=el('div','copyarea',head1),b=el('div','copyarea',head2);first.append(a);second.append(b);
    let best;
    for(const pts of [18,17.5,17,16.5,16,15.5,15,14.5,14]){
     a.style.fontSize=b.style.fontSize=pts+'px';
     for(let j=2;j<=blocks.length-3;j++){
      if(blocks[j-1].tagName==='H3'||blocks[j].tagName==='UL'||blocks[j].textContent==='官方参考') continue;
      a.replaceChildren(a.firstElementChild,...blocks.slice(0,j));b.replaceChildren(b.firstElementChild,...blocks.slice(j));
      const h1=a.offsetHeight,h2=b.offsetHeight,max=Math.max(h1,h2);
      if(max>897)continue;
      const score=Math.abs(h1-h2)+(blocks[j].tagName==='H3'?0:104)+(blocks[j].classList.contains('prompt')?45:0)+(897-max)*.08;
      if(!best||best.score>score)best={j,pts,score,h1,h2};
     }
     if(best)break;
    }
    if(!best)throw Error('No printable layout for '+n);
    a.style.fontSize=b.style.fontSize=best.pts+'px';
    a.replaceChildren(a.firstElementChild,...blocks.slice(0,best.j));b.replaceChildren(b.firstElementChild,...blocks.slice(best.j));
    stats.push([n,best.pts,a.offsetHeight,b.offsetHeight]);
  }
  const ex=sheet('extraP','附录　／　练习原件');ex.id='exercises';
  ex.insertAdjacentHTML('beforeend','<h2>三份可以直接用的材料</h2><p>请从<a href="https://paul090515.github.io/gemini-bluebook/#practice">配套网页</a>下载练习文件。也可以复制记录与表格，截取下方校样。<br>第 06 篇与第 08 篇共用一份变更记录。先独立完成，再翻页核对答案。</p>');
  for(const [k,name] of ['06-活动变更.txt','07-渠道统计.csv','08-海报校样.pdf'].entries()){
   if(k===2){ex.append(el('h3','',name),el('div','proof',materials[k]));continue}
   const pre=el('pre','raw');pre.textContent=materials[k];ex.append(el('h3','',name),pre);
  }
  const sol=sheet('extraP solution','附录　／　核对答案');sol.id='answers';
  sol.insertAdjacentHTML('beforeend','<h2>做完后，拿这页对一遍</h2>'+answers.join('')+'<aside><b>关于本书</b><p>本书为独立编写的教学资料。图解为原创示意，产品名称用于说明操作。章节末尾可点击查阅官方说明。示例均为模拟数据，使用真实账号时请先核对权限和费用。</p></aside>');
  await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode()));
  const bad=[];
  for(const [i,s] of [...document.querySelectorAll('.paper')].entries()){
    const outside=[...s.children].filter(el=>!['FOOTER'].includes(el.tagName)&&el.getBoundingClientRect().bottom-s.getBoundingClientRect().top>(i===0?1044:1014));
    if(s.scrollWidth>s.clientWidth+1||outside.length)bad.push([i+1,...outside.map(el=>el.className+' '+el.offsetHeight)]);
  }
  return {stats,bad,pages:num,images:document.images.length};
 },{book,manifest,materials,style:get('scripts/print.css')});
 console.log(JSON.stringify(report));if(report.bad.length)throw Error('Print overflow');
 await page.pdf({path:p.join(root,'Gemini使用说明蓝皮书.pdf'),preferCSSPageSize:true,printBackground:true,tagged:true,outline:true,margin:{top:'0',left:'0',right:'0',bottom:'0'}});
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
