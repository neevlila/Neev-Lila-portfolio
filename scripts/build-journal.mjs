import fs from 'node:fs/promises';
import path from 'node:path';
const origin='https://neevlila.vercel.app';
const output=path.resolve('dist');
const now=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=a=>origin+'/blog/'+a.slug+'/';
const files=(await fs.readdir('journal/articles')).filter(f=>f.endsWith('.json'));
const all=await Promise.all(files.map(async f=>JSON.parse(await fs.readFile(path.join('journal/articles',f),'utf8'))));
const slugs=new Set();
for(const a of all){
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.slug)||slugs.has(a.slug)||!/^\d{4}-\d{2}-\d{2}$/.test(a.published)||!a.title||!a.description||!Array.isArray(a.sections)||!a.sections.length)throw new Error('Invalid article: '+a.slug);
 slugs.add(a.slug);
 for(const s of a.sections)if(!s.heading||!Array.isArray(s.paragraphs)||!s.paragraphs.length)throw new Error('Invalid section: '+a.slug);
 for(const s of a.sources??[])if(!/^https:\/\//.test(s.url))throw new Error('Invalid source URL');
}
const articles=all.filter(a=>a.published<=now).sort((a,b)=>b.published.localeCompare(a.published));
for(let i=1;i<articles.length;i++)if(Date.parse(articles[i-1].published)-Date.parse(articles[i].published)<4*86400000)throw new Error('Articles must be at least four days apart');
const style=':root{color-scheme:dark;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#080b12;color:#f4f5f8}*{box-sizing:border-box}body{margin:0}a{color:#a8c8ff;text-underline-offset:4px}a:focus-visible{outline:2px solid #a8c8ff;outline-offset:4px}header{border-bottom:1px solid #29374b}nav{max-width:1120px;margin:auto;padding:24px;display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap}nav a{font-size:13px;font-weight:700;text-decoration:none}nav div{display:flex;gap:20px}main{max-width:920px;padding:76px 24px;margin:auto}h1{font-size:clamp(37px,6vw,69px);line-height:1.08;letter-spacing:-.055em;margin:16px 0 24px}h2{font-size:clamp(24px,3vw,32px);letter-spacing:-.025em;line-height:1.3;margin-top:46px}p,li{color:#b9c5d7;line-height:1.85;font-size:17px}small,.eyebrow{font-size:11px;letter-spacing:.14em;color:#a8c8ff;text-transform:uppercase}time{color:#aebbd0}article{max-width:760px}pre{overflow:auto;background:#111b2c;border:1px solid #34465e;padding:22px;border-radius:6px;color:#dce9ff;line-height:1.6;font-size:14px}footer{border-top:1px solid #29374b;max-width:1120px;margin:auto;padding:30px 24px;color:#aebbd0;font-size:13px}.lead{font-size:20px;color:#d2def0}.entry{display:block;border-top:1px solid #29374b;padding:27px 0;text-decoration:none}.entry h2{margin:8px 0;font-size:28px;color:#f4f5f8}.entry:hover h2{text-decoration:underline}.skip{position:absolute;top:-100px;left:10px;background:#fff;color:#111;padding:12px}.skip:focus{top:10px}@media(max-width:600px){main{padding-top:48px}nav{gap:14px}p,li{font-size:16px}}';
const person={'@type':'Person',name:'Neev Lila',url:origin+'/'};
function page({title,description,canonical,body,schema,published}){
 const data=JSON.stringify({'@context':'https://schema.org',...schema}).replace(/</g,'\\u003c');
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+escape(title)+'</title><meta name="description" content="'+escape(description)+'"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="'+escape(canonical)+'"><link rel="alternate" type="application/rss+xml" title="Neev Lila Engineering Journal" href="/rss.xml"><meta property="og:type" content="'+(published?'article':'website')+'"><meta property="og:title" content="'+escape(title)+'"><meta property="og:description" content="'+escape(description)+'"><meta property="og:url" content="'+escape(canonical)+'">'+(published?'<meta property="article:published_time" content="'+escape(published)+'">':'')+'<meta name="twitter:card" content="summary"><script type="application/ld+json">'+data+'</script><style>'+style+'</style></head><body><a href="#main" class="skip">Skip to content</a><header><nav aria-label="Main navigation"><a href="/">NEEV LILA.</a><div><a href="/#work">Projects</a><a href="/blog/">Journal</a><a href="/rss.xml">RSS</a></div></nav></header><main id="main">'+body+'</main><footer>Engineering journal by <a href="/">Neev Lila</a> · <a href="https://github.com/neevlila">GitHub</a></footer></body></html>';
}
async function write(rel,body){const dest=path.join(output,rel);await fs.mkdir(path.dirname(dest),{recursive:true});await fs.writeFile(dest,body);}
for(const a of articles){
 const sections=a.sections.map(s=>'<section><h2>'+escape(s.heading)+'</h2>'+s.paragraphs.map(p=>'<p>'+escape(p)+'</p>').join('')+(s.code?'<pre><code>'+escape(s.code)+'</code></pre>':'')+'</section>').join('');
 const sources=(a.sources??[]).map(s=>'<li><a href="'+escape(s.url)+'">'+escape(s.label)+'</a></li>').join('');
 const body='<article><p class="eyebrow">ENGINEERING JOURNAL / '+escape(a.category??'Engineering')+'</p><h1>'+escape(a.title)+'</h1><p class="lead">'+escape(a.description)+'</p><p><a href="/">Neev Lila</a> · <time datetime="'+a.published+'">'+a.published+'</time></p>'+sections+'<section><h2>Project references</h2><ul>'+sources+'</ul></section><p><a href="/blog/">← All engineering notes</a></p></article>';
 await write('blog/'+a.slug+'/index.html',page({title:a.title+' | Neev Lila',description:a.description,canonical:url(a),body,published:a.published,schema:{'@type':'BlogPosting',headline:a.title,description:a.description,datePublished:a.published,author:person,mainEntityOfPage:url(a),url:url(a)}}));
}
const desc='Practical notes on AI applications, data engineering, full-stack architecture and software testing.';
await write('blog/index.html',page({title:'Engineering Journal | Neev Lila',description:desc,canonical:origin+'/blog/',schema:{'@type':'Blog',name:'Engineering Journal',description:desc,author:person,url:origin+'/blog/'},body:'<p class="eyebrow">NEEV LILA / ENGINEERING JOURNAL</p><h1>Notes from building software.</h1><p class="lead">'+desc+'</p>'+articles.map(a=>'<a class="entry" href="/blog/'+a.slug+'/"><small>'+escape(a.category??'Engineering')+' · '+a.published+'</small><h2>'+escape(a.title)+'</h2><p>'+escape(a.description)+'</p></a>').join('')}));
const urls=[origin+'/',origin+'/blog/',...articles.map(url)];
await write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+escape(u)+'</loc></url>').join('')+'</urlset>');
await write('rss.xml','<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Neev Lila Engineering Journal</title><link>'+origin+'/blog/</link><description>'+escape(desc)+'</description><language>en</language>'+articles.map(a=>'<item><title>'+escape(a.title)+'</title><link>'+url(a)+'</link><guid isPermaLink="true">'+url(a)+'</guid><description>'+escape(a.description)+'</description><pubDate>'+new Date(a.published+'T00:00:00Z').toUTCString()+'</pubDate></item>').join('')+'</channel></rss>');
console.log('Generated journal: '+articles.length+' public article(s), sitemap and RSS.');
