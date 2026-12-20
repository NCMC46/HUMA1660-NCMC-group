const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const main=$('main'),nav=$('nav'),menu=$('#menu')
const num=n=>String(n).padStart(2,'0')
const arrow='<svg width="34" height="16" viewBox="0 0 34 16" fill="none" stroke="currentColor"><path d="M0 8H33L25 1M33 8L25 15"/></svg>'
const prev='<span class="left">'+arrow+'</span>'
const paragraphs=a=>a.map(p=>'<p>'+p+'</p>').join('')
const go=(key,label)=>`<a class="go" href="#${key}">${label}${arrow}</a>`
const link=(url,label)=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${label} ↗</a>`
const art=n=>'art/'+n+'.jpg'
const unit=i=>i?'第二单元':'第一单元'
const order=['intro','1','2','3','4','unit2','5','6','7','8','end']
const legacyRoutes=new Map([['bridge','unit2'],['compare','7']])
let page,slide=0,resizeView
function menuOpen(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'×':'☰'}
menu.onclick=()=>menuOpen(!nav.classList.contains('open'))
nav.onclick=()=>menuOpen(false)
const refURL='https://doi.org/10.2307/4629310'
const imageURL=i=>i===2||i===7?'https://commons.wikimedia.org/wiki/File:'+(i===2?'沈周-夜坐圖.jpg':'沈周京江送别图卷.png'):i===1?'https://www.dpm.org.cn/bigimg/624/0':works[i].url
const record=w=>[w.date==='明代'?'明代':'明 · '+w.date,w.medium,w.vertical?'立轴':'手卷'].join('　')
function locationName(x,y){
 const h=x<34?'左':x>66?'右':'中',v=y<34?'上':y>66?'下':'中'
 return h+v==='中中'?'中部':h+v+'部'
}
function teamPage(){
 return `<article class="essay"><div class="eyebrow">HUMA 1660 · 第十八组</div><h2>策展团队</h2>
 <div class="prose"><table><thead><tr><th>姓名</th><th>主要分工</th></tr></thead><tbody>${team.map(m=>`<tr><td>${m.name}</td><td>${m.role}</td></tr>`).join('')}</tbody></table></div>${go('home','回到首页')}</article>`
}
function cover(){
 const n=[1,7,8][slide],w=works[n-1]
 main.innerHTML=`<div class="landscape" style="background-image:url(${art(n)});background-position:${[69,76,77][slide]}% center"></div>
 <section class="cover">
 <div class="eyebrow">明代吴门山水画线上展</div>
 <h1>山水有情<small>吴门</small></h1>
 <p>明代吴门山水中的空间布局、人物距离与寄意</p>
 ${go('intro','进入展览')}
 <a class="credits" href="#team">策展团队 ↗<span>${team.map(m=>m.name).join(" · ")}</span></a>
 </section>
 <div class="foot"><div class="carousel"><button aria-label="上一幅封面">${prev}</button><b>${num(slide+1)}</b><span><i style="width:${(slide+1)/3*100}%"></i></span>03<button aria-label="下一幅封面">${arrow}</button></div>
 <a class="legend" href="#${n}">明 · ${w.author}《${w.title}》局部 ↗</a></div>`
 $$('.carousel button').forEach((btn,i)=>btn.onclick=()=>{slide=(slide+(i?1:2))%3;cover();$$('.carousel button')[i].focus({preventScroll:true})})
}
function section(key){
 const i=key==='unit2'?1:0
 return `<article class="unit"><div class="pagePic" style="background-image:url(${art(i?6:1)})"><a href="#${i?6:1}">《${works[i?5:0].title}》局部 ↗</a></div><div><div class="eyebrow">${unit(i)} ／ ${i?'05 — 08':'01 — 04'}</div><h2>${units[i][0]}</h2><p>${units[i][1]}</p>${go(i?5:1,'开始观画')}</div></article>`
}
function detail(n,x,y,size,caption){
 return `<a href="#${n}" class="detail"><div role="img" aria-label="${caption}" style="background-image:url(${art(n)});background-size:${size}%;background-position:${x}% ${y}%"></div><span>${caption} <em>局部 · ${locationName(x,y)} ↗</em></span></a>`
}
function essay(key){
 const first=key==='intro'
 return `<article class="essay"><div class="eyebrow">${first?'策展导言':'结语 · 首尾对读'}</div>
 <h2>${first?'山水有情':'水上往来，隔岸相望'}</h2>
 ${first?'':`<div class="pairs">${detail(1,44,50,255,'石湖清胜图 · 游舟')}${detail(8,45,78,377,'京江送别图 · 离舟')}</div>`}
 <div class="prose">${paragraphs(first?intro:endText)}</div>
 ${first?'<aside class="cite">'+link('https://hk.art.museum/tc/web/ma/exhibitions-and-events/mini-figures-in-paintings.html','香港艺术馆《画中小人物》')+'</aside>':''}
 ${go(first?'unit1':'sources',first?'第一单元 · 缘景抒怀':'文献与图源')}</article>`
}
function indexPage(){
 return `<article class="directory"><div class="eyebrow">展览全览</div><h2>作品目录</h2><div class="shortcut"><a href="#intro">策展导言</a><a href="#end">结语</a><a href="#team">策展团队</a></div>
 ${units.map(([title],u)=>`<h3><a href="#unit${u+1}">${unit(u)}　${title} ↗</a></h3>
 <div class="grid">${works.map((w,i)=>Math.floor(i/4)===u?`<a href="#${i+1}"><div style="background-image:url(${art(i+1)});background-position:${['64% 40%','50% 54%','50% 86%','60% 50%','55% 44%','center','67% 77%','46% 65%'][i]}"><span class="crop">局部</span></div><b>${num(i+1)}</b> ${w.title}<small>${w.author} · ${w.verb}</small></a>`:'').join('')}</div>`).join('')}
 <a href="#end" class="jump">结语 · 水上往来，隔岸相望 ↗</a></article>`
}
function sources(){
 return `<article class="essay sources"><div class="eyebrow">HUMA 1660 · 第十八组</div><h2>文献与图源</h2><div class="prose"><h3>参考文献</h3>
 <p>文以诚（Richard Vinograd）. “Family Properties: Personal Context and Cultural Pattern in Wang Meng’s ‘Pien Mountains’ of 1366.” <i>Ars Orientalis</i> 13 (1982), 1–29，参见第 8–13 页。${link(refURL,'DOI 10.2307/4629310')}</p>
 <p>刘九庵：《吴门画家之别号图及鉴别举例》，《故宫博物院院刊》1990 年第 3 期，第 54–61 页。</p>
 <p>何慕文（Maxwell K. Hearn）著、石静译：《如何读中国画——大都会艺术博物馆藏中国书画精品导览》，北京：北京大学出版社，2015 年。</p>
 <h3>馆藏记录与图版</h3><p>作品按观展顺序排列。尺寸以厘米为单位，纵在前、横在后。封面、单元导语及结语选用局部图版，各展品页可切换全图与局部。</p>
 ${works.map((w,i)=>`<section><b><a href="#${i+1}">${num(i+1)}　${w.author}《${w.title}》</a></b><br>${record(w)}　${w.size} cm
 <br>${link(w.url,w.place+' · 馆藏记录')} ${w.id||''}　${link(imageURL(i),i===2||i===7?'图版 · Wikimedia Commons':'馆方图版')}
 ${i===2?'<br>明沈周夜坐圖　軸。國立故宮博物院，臺北，'+link('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+' @ www.npm.gov.tw':''}</section>`).join('')}
 <small>可选观展伴听：${link('https://www.bilibili.com/video/'+bgm.dataset.bvid+'/','《弱水三千》DJ 版 · 哔哩哔哩')}，需联网播放。</small>
 <small>HUMA 1660 · GROUP 18　｜　标题字体 Ma Shan Zheng · <a href="OFL.txt">OFL</a></small></div>${go('home','返回首页')}</article>`
}
function exhibit(n){
 const w=works[n-1],u=n>4?1:0,paired=n===5||n===6
 const subtitle=u?(paired?'上 · 文徵明｜以居寄意':'下 · 沈周｜临水送别'):units[0][0]
 const current=order.indexOf(String(n)),back=n===1?'unit1':order[current-1],next=order[current+1]
 const nextLabel={unit2:'第二单元 · 情有所寄',end:'结语'}[next]||(n===6?'京口送别图':'下一幅')
 main.innerHTML=`<article class="exhibit" data-work="${n}">
 <section class="viewer">
 <div class="stage"><img draggable="false" alt="${w.title}，${w.points.map(p=>p[0]).join('、')}" src="${art(n)}"></div>
 <button class="loading" disabled>正在加载图版…</button><div class="tools"><button title="缩小" aria-label="缩小">−</button><button title="全图" class="fit">全图</button><button title="放大" aria-label="放大">＋</button><button title="全屏观画" aria-label="全屏观画">⛶</button></div>
 <div class="overview"><button title="点击缩略图移动视野" aria-label="全图导航"><img draggable="false" alt="" src="${art(n)}"><i></i></button><small class="viewLabel">拖动观画 · 缩放看细节</small></div>
 <div class="points">${w.points.map(p=>`<button>${p[0]}</button>`).join('')}</div>
 </section>
 <section class="reading"><div class="scroll"><div class="eyebrow"><a href="#unit${u+1}">${unit(u)} · ${subtitle}</a></div>
 <h2>${w.title}</h2><div class="meta">${w.author}　${record(w)}<br>${link(w.url,w.place)}　${w.size} cm</div>
 <div class="shortcut"><a href="#sources">文献与图源</a></div>
 <h3>${num(n)}　${w.verb}</h3>${w.text.map((p,i)=>`<p>${p}${i===(n===2?w.text.length-1:1)?`<sup><a href="${w.url}" target="_blank" rel="noopener" aria-label="查看馆藏资料">〔${num(n)}〕</a></sup>`:''}</p>`).join('')}
 <aside class="cite" id="note-${n}">〔${num(n)}〕${paired?'题识据画面，赠画背景参见':''}${link(w.url,w.place+'《'+w.title+'》馆藏说明')} ${w.id||''}<br>${link(imageURL(n-1),'图版来源')}${n===4?'　<a href="#sources">别号图相关文献 ↗</a>':''}</aside>
 ${n===8?'<figure><img src="art/9.jpg" alt="舟中人与岸上送行者隔水相揖"><figcaption>《京江送别图》局部 · 画幅中下部 · 隔水相揖</figcaption></figure>':''}
 </div><div class="pager"><a href="#${back}" aria-label="上一页">${prev}</a><a href="#index">${num(n)} / ${num(works.length)}</a><a href="#${next}">${nextLabel} ${arrow}</a></div></section></article>`
 viewer(w)
}
function viewer(w){
 const box=$('.viewer'),s=$('.stage'),img=$('.stage img'),buttons=$$('.tools button'),pts=$$('.points button')
 const map=$(".overview button"), frame=$(".overview i");let z=1,x=0,y=0,W,H,pointers=new Map(),pinch
 function draw(){
  let dx=Math.max(0,(W*z-s.clientWidth)/2),dy=Math.max(0,(H*z-s.clientHeight)/2)
  x=Math.min(dx,Math.max(-dx,x));y=Math.min(dy,Math.max(-dy,y))
  img.style.transform=`translate(-50%,-50%) translate(${x}px,${y}px) scale(${z})`
  buttons[0].disabled=z<=1;buttons[2].disabled=z>=16
  buttons[1].textContent='全图'
  let fw=Math.min(1,s.clientWidth/(W*z)),fh=Math.min(1,s.clientHeight/(H*z))
  Object.assign(frame.style,{width:fw*100+'%',height:fh*100+'%',left:(.5-x/(W*z)-fw/2)*100+'%',top:(.5-y/(H*z)-fh/2)*100+'%'})
  box.classList.toggle('zoomed',z>1)
  const cx=50-100*x/(W*z),cy=50-100*y/(H*z)
  box.querySelector('.viewLabel').textContent='《'+w.title+'》'+(z>1?'局部 · '+locationName(cx,cy):'全图')
  s.style.cursor=z>1?'grab':'zoom-in'
 }
 function reset(){
  if(!img.naturalWidth)return
  const k=Math.min(s.clientWidth/img.naturalWidth,s.clientHeight/img.naturalHeight)
  W=k*img.naturalWidth;H=k*img.naturalHeight;img.style.width=W+'px'
  z=1;x=y=0;pts.forEach(p=>p.classList.remove('active'));draw()
 }
 function locate(cx,cy){x=(.5-cx)*W*z;y=(.5-cy)*H*z;draw()}
 function initial(){
  reset();if(!W)return
  const i=works.indexOf(w)
  // 《楼居图》首屏同时呈现溪桥、院门与楼上人物。
  z=i===4?1.95:Math.min(i===3?4.8:3.1,Math.max(s.clientWidth/W,s.clientHeight/H))
  locate([.65,.5,.5,.588,.5,.55,.63,.48][i],[.56,.59,.75,.56,.625,.57,.64,.58][i])
 }
 function adapt(){
  if(!W)return
  const a=.5-x/(W*z),b=.5-y/(H*z),k=z
  reset();z=k;locate(a,b)
 }
 map.onclick=e=>{
  if(!W)return
  let r=map.getBoundingClientRect()
  if(z===1)z=3
  pts.forEach(p=>p.classList.remove('active'))
  locate((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)
 }
 const loading=$('.loading')
 const available=ok=>{
  for(const el of [...pts,map,...buttons.slice(0,3)])el.disabled=!ok
  loading.hidden=ok
 }
 function loaded(){available(true);initial()}
 function failed(){loading.disabled=false;loading.textContent='图版未能加载，点击重试'}
 loading.onclick=()=>{
  loading.disabled=true;loading.textContent='正在加载图版…'
  img.src=map.querySelector('img').src=art(works.indexOf(w)+1)+'?retry='+Date.now()
 }
 available(false);resizeView=adapt;img.onload=loaded;img.onerror=failed
 if(img.complete)img.naturalWidth?loaded():failed()
 function zoom(f,px=0,py=0){
  if(!W)return
  const nz=Math.min(16,Math.max(1,z*f))
  x=px+(x-px)*nz/z;y=py+(y-py)*nz/z;z=nz;draw()
  if(z===1)reset()
 }
 pts.forEach((b,i)=>b.onclick=()=>{
  if(!W)return
  const [,cx,cy,m]=w.points[i];z=m;x=(.5-cx/100)*W*z;y=(.5-cy/100)*H*z
  pts.forEach(p=>p.classList.toggle('active',p===b));draw()
 })
 buttons[0].onclick=()=>zoom(.67);buttons[1].onclick=reset;buttons[2].onclick=()=>zoom(1.5)
 buttons[3].onclick=()=>{const big=box.classList.toggle('expanded');buttons[3].textContent=big?'×':'⛶';buttons[3].ariaLabel=buttons[3].title=big?'退出全屏':'全屏观画';document.body.classList.toggle('lock',big);adapt()}
 const local=e=>{const r=s.getBoundingClientRect();return [e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]}
 s.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.002),...local(e))}
 const dist=()=>{let [a,b]=pointers.values();return Math.hypot(a[0]-b[0],a[1]-b[1])||1}
 let tap
 s.onpointerdown=e=>{s.setPointerCapture(e.pointerId);pointers.set(e.pointerId,local(e));tap=pointers.size===1?local(e):null;if(pointers.size===2)pinch=dist()}
 s.onpointermove=e=>{
  if(!pointers.has(e.pointerId)||!W)return
  const [a,b]=pointers.get(e.pointerId),[c,d]=local(e);pointers.set(e.pointerId,[c,d])
  if(tap&&Math.hypot(c-tap[0],d-tap[1])>4)tap=null
  if(pointers.size===2){let r=dist(),[p,q]=pointers.values();zoom(r/pinch,(p[0]+q[0])/2,(p[1]+q[1])/2);pinch=r}
  else{x+=c-a;y+=d-b;draw()}
 }
 s.onpointerup=e=>{pointers.delete(e.pointerId);if(tap&&z<=5)zoom(1.7,...tap);tap=null}
 s.onpointercancel=e=>{pointers.delete(e.pointerId);tap=null}
}
function render(){
 page=location.hash.slice(1)||'home';resizeView=null;menuOpen(false)
 if(legacyRoutes.has(page)){page=legacyRoutes.get(page);history.replaceState(history.state,'','#'+page)}
 if(![...order,'unit1','unit2','index','sources','team'].includes(page))page='home'
 document.body.className=page==='home'?'home':+page?'work':'inner'
 $$('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(+page||page.startsWith('unit')?'index':page)))
 if(page==='home')cover()
 else if(+page)exhibit(+page)
 else if(page==='team')main.innerHTML=teamPage()
 else main.innerHTML=page==='index'?indexPage():page==='sources'?sources():page.startsWith('unit')?section(page):essay(page)
 window.scrollTo(0,0)
 document.title=(+page?works[page-1].title+' · ':'')+'山水有情 · HUMA 1660 Group 18'
}
window.onresize=()=>resizeView?.()
window.onhashchange=render
document.onkeydown=e=>{
 if(e.key==='Escape'){menuOpen(false);$('.expanded .tools button:last-child')?.click()}
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.ctrlKey)return
 const d=e.key==='ArrowRight'?1:-1
 if(page==='home')$$('.carousel button')[d>0?1:0].click()
 else if(+page)$$('.pager a')[d>0?2:0].click()
 else if(d>0)$('.go')?.click()
 else if(page==='end')location.hash='8'
 else if(page==='unit2')location.hash='4'
 else if(page==='unit1')location.hash='intro'
 else location.hash='home'
}
const music=$('#music'),bgm=$('#bgm')
let fadeTimer
function setMusicState(on){
 music.setAttribute('aria-pressed',String(on))
 const action=on?(bgm.hasAttribute('src')?'暂停':'关闭'):'开启'
 music.title=music.ariaLabel=action+'伴听：《弱水三千》DJ 版'
 music.querySelector('span').textContent=on?action:'伴听'
}
function rampVolume(target,done){
 clearInterval(fadeTimer)
 fadeTimer=setInterval(()=>{
  const diff=target-bgm.volume
  if(Math.abs(diff)<=.04){
   bgm.volume=target;clearInterval(fadeTimer);done?.()
  }else bgm.volume=Math.min(1,Math.max(0,bgm.volume+Math.sign(diff)*.04))
 },35)
}
// Set the native audio src when the local recording is available.
function toggleStream(){
 const host=$('#embed')
 if(host.firstChild){
  host.replaceChildren()
  setMusicState(false)
  return
 }
 const frame=document.createElement('iframe')
 frame.title='《弱水三千》DJ 版'
 frame.tabIndex=-1
 frame.allow='autoplay'
 frame.src='https://player.bilibili.com/player.html?bvid='+bgm.dataset.bvid+'&autoplay=1&muted=0&danmaku=0'
 host.append(frame)
 setMusicState(true)
}
music.onclick=async()=>{
 if(!bgm.hasAttribute('src'))return toggleStream()
 if(!bgm.paused){
  setMusicState(false)
  rampVolume(0,()=>bgm.pause())
  return
 }
 try{
  bgm.volume=0
  await bgm.play()
  setMusicState(true)
  rampVolume(.45)
 }catch{setMusicState(false)}
}
bgm.onpause=()=>{if(bgm.volume===0)setMusicState(false)}
render()
