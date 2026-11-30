const tabs=[...document.querySelectorAll('[data-task-tab]')];
const panels=[...document.querySelectorAll('[data-task-panel]')];
const tablist=document.querySelector('.task-tabs');
const selectTask=(id,{focus=false}={})=>{
 const selected=tabs.find(t=>t.dataset.taskTab===id);if(!selected)return;
 tabs.forEach(tab=>{const active=tab===selected;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;});
 panels.forEach(p=>p.hidden=p.dataset.taskPanel!==id);
 if(focus)selected.focus();
};
tablist.setAttribute('role','tablist');tablist.setAttribute('aria-label','Presentation task');
tabs.forEach((tab,index)=>{
 const id=tab.dataset.taskTab;tab.id='tab-'+id;tab.setAttribute('role','tab');tab.setAttribute('aria-controls','task-'+id);
 const panel=panels.find(p=>p.dataset.taskPanel===id);panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tab.id);panel.tabIndex=0;
 tab.addEventListener('click',e=>{e.preventDefault();selectTask(id);history.replaceState(null,'','#task-'+id);});
 tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(index+1)%tabs.length;if(e.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();selectTask(tabs[next].dataset.taskTab,{focus:true});history.replaceState(null,'','#task-'+tabs[next].dataset.taskTab);}});
});
function routeTask(){if(location.hash.startsWith('#task-'))selectTask(location.hash.slice(6));}
selectTask('create');routeTask();window.addEventListener('hashchange',routeTask);
document.querySelectorAll('[data-select-task]').forEach(a=>a.addEventListener('click',()=>selectTask(a.dataset.selectTask)));
const status=document.querySelector('#copy-status');
for(const button of document.querySelectorAll('[data-copy]')){
 if(!navigator.clipboard?.writeText)continue;button.hidden=false;
 button.addEventListener('click',async()=>{const target=document.getElementById(button.dataset.copy);try{await navigator.clipboard.writeText(target.textContent);status.textContent='Prompt copied. Replace the bracketed details before sending.';button.textContent='Copied';setTimeout(()=>button.textContent='Copy prompt',2200);}catch{status.textContent='Copy is unavailable. Select and copy the prompt text below.';}});
}
