import {readFile,writeFile,mkdir,cp,rm} from 'node:fs/promises';
const data=JSON.parse(await readFile('content/site.json','utf8'));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const mediaUrl=value=>{if(value===null)return; if(typeof value!=='string'||!value||/^(?:[a-z]+:|\/\/|\/|\.\.)/i.test(value)&&!/^https:\/\//.test(value))throw Error('Use relative or HTTPS media paths.');};
for(const t of data.tutorials)for(const k of ['videoSrc','poster','captions','transcriptUrl'])mediaUrl(t[k]);
if(!data.installUrl.startsWith('https://chatgpt.com/plugins/'))throw Error('Unexpected installation destination.');
const icon=async name=>(await readFile(`assets/icons/${name}.svg`,'utf8')).replace('width="256"','width="28"').replace('height="256"','height="28"');
let html=await readFile('index.template.html','utf8');
for(const name of ['PresentationChart','FileText','Files','ListChecks','Plug','CheckCircle','VideoCamera'])html=html.replaceAll(`{{icon:${name}}}`,await icon(name));
html=html.replaceAll('{{installUrl}}',esc(data.installUrl)).replaceAll('{{updated}}',esc(data.updated)).replaceAll('{{email}}',esc(data.contactEmail));
html=html.replace('{{taskTabs}}',data.tasks.map(t=>`<a class="task-tab" href="#task-${t.id}" data-task-tab="${t.id}">${esc(t.label)}</a>`).join(''));
html=html.replace('{{taskPanels}}',data.tasks.map(t=>`<article class="task-panel" id="task-${t.id}" data-task-panel="${t.id}" aria-labelledby="task-heading-${t.id}"><div class="task-explainer"><p class="eyebrow">${esc(t.label)}</p><h3 id="task-heading-${t.id}">${esc(t.heading)}</h3><p>${esc(t.description)}</p><dl><dt>Bring</dt><dd>${esc(t.bring)}</dd><dt>Review</dt><dd>${esc(t.review)}</dd></dl></div><div class="prompt-box"><div class="prompt-heading"><span>Starter prompt</span><button class="copy-button" type="button" data-copy="prompt-${t.id}" hidden>Copy prompt</button></div><pre id="prompt-${t.id}">${esc(t.prompt)}</pre><p class="prompt-footnote">Replace the bracketed details before sending.</p></div></article>`).join(''));
let tutorials=[];
for(const t of data.tutorials){
 const media=t.videoSrc?`<video controls preload="metadata" playsinline${t.poster?` poster="${esc(t.poster)}"`:''} aria-label="${esc(t.title)}"><source src="${esc(t.videoSrc)}"${/\.mp4(?:\?|$)/.test(t.videoSrc)?' type="video/mp4"':''}>${t.captions?`<track kind="captions" src="${esc(t.captions)}" srclang="en" label="English" default>`:''}Your browser does not support video playback.</video>`:`<div class="tutorial-placeholder">${await icon('VideoCamera')}<span>Video planned</span></div>`;
 tutorials.push(`<article class="tutorial-card" id="tutorial-${t.id}">${media}<div class="tutorial-copy"><h3>${esc(t.title)}</h3><p>${esc(t.description)}</p><a href="${esc(t.task?`#task-${t.task}`:t.guide)}"${t.task?` data-select-task="${esc(t.task)}"`:''}>Read the ${t.videoSrc?'written':'written'} guide</a>${t.transcriptUrl?`<a href="${esc(t.transcriptUrl)}">Read the transcript</a>`:''}</div></article>`);
}
html=html.replace('{{tutorialCards}}',tutorials.join(''));
if(/\{\{/.test(html))throw Error('Unresolved template token');
await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});
await writeFile('dist/index.html',html);await cp('assets','dist/assets',{recursive:true});await cp('site.js','dist/site.js');await cp('styles.css','dist/styles.css');await writeFile('dist/.nojekyll','');
console.log('Built standalone site with '+data.tasks.length+' task guides and '+data.tutorials.length+' tutorial slots.');
