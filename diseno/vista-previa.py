import re,json
s=open('prototipo.dc.html').read()
body=s.split('<x-dc>')[1].split('</x-dc>')[0]
style=body.split('<style>')[1].split('</style>')[0]
font=re.search(r'<link href[^>]+>',body).group(0)
markup=body[body.index('</helmet>')+9:]
js=s.split('data-dc-script')[1].split('>',1)[1].split('</script>')[0]
run=r'''
class DCLogic{constructor(p){this.props=p||{};}setState(u){Object.assign(this.state,typeof u==='function'?u(this.state):u);if(this._upd)this._upd();}}
'''+js+r'''
const c=new Component({});let V=c.renderVals(),binds=[];
const get=(sc,p)=>p.trim().split('.').reduce((o,k)=>o==null?o:o[k],sc);
const path=v=>v.replace(/[{}]/g,'');
const fill=(t,sc)=>t.replace(/\{\{([^}]+)\}\}/g,(m,p)=>get(sc,p)??'');
function bind(node,fn){let last;const b={node,run(){const v=fn.val();if(v!==last){last=v;fn.set(v);}}};binds.push(b);b.run();}
function walk(n,sc){
 if(n.nodeType===3){const t=n.textContent;if(t.includes('{{'))bind(n,{val:()=>fill(t,sc()),set:v=>n.textContent=v});return;}
 if(n.nodeType!==1)return;
 const tag=n.tagName.toLowerCase();
 if(tag==='sc-for'){const lp=path(n.getAttribute('list')),as=n.getAttribute('as');
  (get(sc(),lp)||[]).forEach((x,i)=>{const s2=()=>{const p=sc();return {...p,[as]:get(p,lp)[i]};};[...n.childNodes].forEach(ch=>{const k=ch.cloneNode(true);n.parentNode.insertBefore(k,n);walk(k,s2);});});n.remove();return;}
 if(tag==='sc-if'){const vp=path(n.getAttribute('value')),tpl=[...n.childNodes],end=document.createComment('si');n.parentNode.replaceChild(end,n);let live=[];
  bind(end,{val:()=>!!get(sc(),vp),set:v=>{live.forEach(x=>x.remove());live=[];if(v)tpl.forEach(ch=>{const k=ch.cloneNode(true);end.parentNode.insertBefore(k,end);live.push(k);walk(k,sc);});}});return;}
 [...n.attributes].forEach(a=>{const name=a.name,t=a.value;if(!t.includes('{{'))return;
  if(name==='ref'){const f=get(sc(),path(t));n.removeAttribute(name);if(f)setTimeout(()=>f(n),0);return;}
  if(name.startsWith('on')){n.removeAttribute(name);n.addEventListener(name.slice(2),e=>{const f=get(sc(),path(t));if(f)f(e);});return;}
  bind(n,{val:()=>fill(t,sc()),set:v=>n.setAttribute(name,v)});});
 [...n.childNodes].forEach(ch=>walk(ch,sc));
}
const root=document.getElementById('root');root.innerHTML=document.getElementById('tpl').innerHTML;
[...root.childNodes].forEach(n=>walk(n,()=>V));
c._upd=()=>{V=c.renderVals();for(let i=0;i<binds.length;i++){const b=binds[i];if(b.node.isConnected)b.run();}binds=binds.filter(b=>b.node.isConnected);};
setTimeout(()=>{c.componentDidMount&&c.componentDidMount();},50);
const tope=root.querySelector('.tope')||root;
if(location.hash==='#t2')setTimeout(()=>c.setState({tab:1}),100);
if(location.hash==='#menu')c.setState({menu:true});
'''
page=f'<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">{font}<style>body{{margin:0}}{style}</style><body><div id="root"></div><script type="text/template" id="tpl">{markup}</script><script>{run}</script></body></html>'
open('full.html','w').write(page)

