(function app(){
const pages=['home','articles','videos','about','contact'],ids=['news','opinion','feature']
const photos={
 stage:['Jennie on stage with a pink microphone.','IBTimes','https://www.ibtimes.com/fan-cam-blackpink-jennie-dancing-typa-girl-goes-viral-insanely-good-body-proportions-3699724'],
 social:['Comments about an Instagram follow illustrate how quickly speculation spreads. They do not confirm a relationship.','Medium','https://medium.com/%40Sugaberry/bts-first-personal-instagram-accounts-already-gone-bad-a00f961efa03'],
 post:['A fan post calling for a RIIZE boycott illustrates collective action in a separate dispute. The figures are self-reported and unverified.','Weverse','https://weverse.io/riize/fanpost/4-182318351'],
 couples:['A collage of celebrity couples in Korean entertainment coverage.','Creatrip','https://creatrip.com/en/blog/10003'],
 mirror:['Two photographs of HyunA and Dawn shared during their relationship.','Popbee','https://popbee.com/celebrities/celebrities-news/hyuna-dawn-love-relationship-story-touching-but-broke-up-sad'],
 contact:['aespa','Dispatch','https://www.dipe.co.kr/2269521']
}
const link=(a,b)=>`<a href="${a}" target="_blank" rel="noopener noreferrer">${b}</a>`
function pic(n){let [desc,src,url]=photos[n];return `<figure><img class="${n}" src="${n}.webp" alt="${desc}"><figcaption>${desc} · ${link(url,src)}${n==='stage'?' · '+link('https://www.forbes.com/sites/hughmcintyre/2024/10/24/blackpink-singer-jennie-doubles-her-top-10-hits-with-a-new-smash','Forbes coverage'):''}</figcaption></figure>`}
function story(n){
 let s=issue.stories[n],images=n===2?{5:['stage'],11:['social','post'],28:['couples'],30:['mirror']}:{2:[n?'mirror':'stage']}
 return `<article lang="en" id="${ids[n]}" hidden><a href="#articles">All articles</a><h1>${s[0]}</h1><div class="meta">${ids[n]} • Fanfile editorial team</div><p class="intro">${s[1]}</p>${n===2?'<figcaption>Based on four interviews. Photographs illustrate the topics discussed and do not depict interviewees.</figcaption>':''}${s.map((x,i)=>{
 let tag=n===2&&[4,10,16,21,26,34].includes(i)?'h3':x.startsWith('“')?'blockquote':'p'
 return i<2?'':(images[i]||[]).map(pic).join('')+`<${tag}>${x}</${tag}>`}).join('')}<details><summary>References & sources</summary>${n===2?'<p>Four unpublished interviews conducted by the student reporting team in 2026.</p>':''}${issue.refs[n===2?1:0].map(x=>`<p>${x.replace(/https?:\/\/\S+/g,url=>link(url,url))}</p>`).join('')}</details><div class="actions"><a class="btn" href="#articles">All articles</a><a class="btn pink" href="#contact">Join the discussion</a></div></article>`
}

function profile(m){
 return `<figure class="member"><img src="${m.photo}" alt="${m.name}" loading="lazy"><figcaption><strong>${m.name}</strong>${m.role}</figcaption></figure>`
}
function film(v){
 return `<div class="film"><div class="window"><div class="bar"><h3>${v.title}</h3><span aria-hidden="true">✦</span></div><video controls playsinline preload="metadata" aria-label="${v.title}" src="${v.src}#t=0.5"></video></div>${v.url?link(v.url,'Watch on YouTube'):""}</div>`
}
document.addEventListener('play',e=>document.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()}),true)

function render(){
 links.innerHTML=pages.map((p,i)=>`<a href="#${p}" data-nav="${p}">${['Home','Articles','Videos','About','Contact'][i]}</a>`).join('')
 main.innerHTML=`<div id="view-home"><section class="grid" id="home"><div class="wrap split"><div>
 <div class="meta">K-pop culture　/　Dec 2026</div><h1>LOVE,<br>IDOLS<br><span>&amp; FANS</span></h1>
 <div class="intro">${'<p>When a K-pop idol falls in love, who gets a say? For some fans, a dating announcement feels like losing a familiar part of their day. Others wonder why it needs announcing at all.</p><p>Through reporting and four interviews, we explore where admiration ends and a private life begins.</p>'}</div>
 <div class="actions"><a class="btn pink" href="#articles">${'Learn more'}</a><a class="btn" href="#contact">${'Join the discussion'}</a></div></div>
 <div class="art"><div class="window"><div class="bar"><span>♡　love_idols_fans.jpg</span><b aria-hidden="true">−　□　×</b></div><img src="cover.webp" alt="A glossy pink heart wearing headphones"><div class="status">FANFILE <i></i> 100%</div></div></div></div></section>
 <div class="marquee checker"></div><section id="articles"><div class="wrap"><div class="head"><h2>${'Latest stories'}</h2></div><div class="cards">${[0,1].map(i=>`<a class="card" href="#${ids[i]}"><img src="${i?'mirror':'stage'}.webp" alt="${photos[i?'mirror':'stage'][0]}"><small>${i?'Opinion':'News report'}</small><h3 lang="en">${issue.stories[i][0]}</h3><div lang="en">${issue.stories[i][1]}</div></a>`).join('')}</div></div></section>
 <section class="feature"><div class="wrap split"><img src="social.webp" alt="${photos.social[0]}"><div><div class="meta">${'Interview feature'}</div><h2>Behind the Spotlight</h2><h3>${'Should K-pop idols be free to fall in love?'}</h3><p>${'Four people hear the same question in a lecture hall. Their answers take us from the thrill of a live performance to the pressure of a public apology.'}</p><a href="#feature" class="btn pink">${'Read the feature'}</a></div></div></section>
 <section id="videos"><div class="wrap"><div class="head"><h2>Videos</h2></div><div class="cards">${settings.videos.map(film).join("")}</div></div></section>
 <section id="about"><div class="wrap"><div class="split"><div><div class="meta">${'About us'}</div><h2 style="margin-top:20px">${'Our mission'}</h2></div><div><h3>${'What do we hope to share?'}</h3>
 ${`<p>Why does news of a relationship between two people make thousands of strangers want to speak up? That question brought our student newsroom together.</p><p>A song can keep someone company for years. When an artist shares news about their private life, one listener may feel a loss, another may worry about their image, and a third may simply feel happy for them.</p><p>We put those responses side by side so readers can understand what matters to each person. You can take your own feelings seriously and still respect someone else’s choices.</p>`}</div></div>
 </div></section><section id="team"><div class="wrap"><div class="head"><h2>Meet the team</h2></div><div class="roster">${settings.team.map(profile).join("")}</div></div></section>
 <section class="grid" id="contact"><div class="wrap split"><div><h2>${'Contact us'}</h2><p>${'How would you feel if your favourite idol announced a relationship? Whether you follow K-pop closely or just came across the story, we’d like to hear your perspective.'}</p>
 <form id="contactForm"><label>${'Name'}<input name="author" required autocomplete="name"></label><label>${'Email'}<input type="email" name="email" required autocomplete="email"></label><label>${'Message'}<textarea name="message" required rows="4" maxlength="1200"></textarea></label><p>${settings.email?'Opens your email app.':'The team inbox is not open yet. Save a private draft on this device.'}</p><button class="pink">${settings.email?'Send message':'Save draft'}</button></form></div><div>${pic('contact')}</div></div></section></div>${ids.map((_,i)=>story(i)).join('')}`
 document.getElementById('contactForm').onsubmit=e=>{
 e.preventDefault()
 const body=[...new FormData(e.target).values()].join('\n\n')
 if(settings.email)location.href='mailto:'+settings.email+'?subject=Fanfile&body='+encodeURIComponent(body)
 else{const a=document.createElement('a');a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(body);a.download='Fanfile-draft.txt';a.click()}
 }
 route()
}
function showView(id){
 const article=ids.includes(id);if(id!=='videos')document.querySelectorAll('video').forEach(v=>v.pause())
 document.getElementById('view-home').hidden=article
 ids.forEach(p=>document.getElementById(p).hidden=p!==id)
 const navLinks=document.querySelectorAll('[data-nav]')
 navLinks.forEach(a=>a.classList.toggle('on',a.dataset.nav===(article?'articles':id)))
 document.title=(article?issue.stories[ids.indexOf(id)][0]:'Love, Idols & Fans')+' · FANFILE'
 if(article||id==='home')window.scrollTo({top:0,behavior:'auto'})
 else document.getElementById(id).scrollIntoView()
}
function route(){
 const hash=location.hash.replace('#','')||'home'
 const allowed=[...pages,...ids,'team']
 showView(allowed.includes(hash)?hash:'home')
}
window.addEventListener('hashchange',route)
document.addEventListener('click',e=>{if(e.target.closest('a')?.getAttribute('href')===location.hash)route()})

render()
})()

