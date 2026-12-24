(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
var EX='nav,header,#loader,.loader,[id*=loader],[id*=cursor],form,[class*=hero],[class*=ph-],[class*=ticker],[class*=ba-],[class*=slider],[class*=reveal],[class*=sticky],[class*=float],[class*=whatsapp],[class*=call-btn],#servicesTrack,.svc-panel,script,style,noscript,svg,iframe,[hidden]';
var LEAF='h1,h2,h3,h4,p,img,picture,video,ul,ol,blockquote,a[class*=btn],button,figure,table,.s-eyebrow,[class*=eyebrow]';
var items=[];
function ok(el){if(el.nodeType!==1)return false;if(el.matches(EX)||el.closest(EX))return false;var r=el.getBoundingClientRect();return r.width>8&&r.height>8&&r.right>0&&r.left<innerWidth+2}
function add(el,o){items.push({el:el,x:o.x||0,y:o.y==null?46:o.y,s:o.s||.96,b:o.b||0,d:o.d||0})}
function kids(el){return Array.prototype.filter.call(el.children,ok)}
function visit(el,depth){
  if(!ok(el)||depth>9)return;
  var cs=getComputedStyle(el),k=kids(el),disp=cs.display;
  var row=(disp==='grid'||(disp==='flex'&&cs.flexDirection.indexOf('column')<0))&&k.length>=2;
  if(row){
    var w=el.getBoundingClientRect().width;
    k.forEach(function(c,i){
      if(k.length===2&&w>700){add(c,{x:i===0?-70:70,y:20,s:.97,d:i*.12,b:c.matches('img,picture')?6:0})}
      else{add(c,{y:52,s:.95,d:Math.min(i,8)*.09})}
    });return;
  }
  if(el.matches(LEAF)){
    var isImg=el.matches('img,picture,video,figure');
    add(el,isImg?{y:40,s:.92,b:6}:{y:34,s:1});return;
  }
  k.forEach(function(c){visit(c,depth+1)});
}
function init(){
  var cards=document.querySelectorAll('#servicesTrack > .svc-panel');
  cards.forEach(function(c,i){
    if(i===0){add(c,{y:50,s:.97});return}
    var left=(i%2===1);add(c,{x:left?-110:110,y:36,s:.92,d:((i-1)%2)*.12});
  });
  var scope=document.querySelectorAll('section,main>div,footer');
  scope.forEach(function(sec){if(sec.closest(EX)&&!sec.matches('footer'))return;visit(sec,0)});
  // de-duplicate (nested) items
  var set=new Set(items.map(function(i){return i.el}));
  items=items.filter(function(i){var p=i.el.parentElement;while(p){if(set.has(p))return false;p=p.parentElement}return true});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;io.unobserve(e.target);var el=e.target;
    requestAnimationFrame(function(){requestAnimationFrame(function(){
      el.classList.remove('m-hide');el.classList.add('m-in');
      setTimeout(function(){el.classList.remove('m-in');['--m-x','--m-y','--m-s','--m-b','--m-d'].forEach(function(p){el.style.removeProperty(p)})},2600);
    })});
  })},{threshold:0.12,rootMargin:'0px 0px -6% 0px'});
  items.forEach(function(i){var s=i.el.style;s.setProperty('--m-x',i.x+'px');s.setProperty('--m-y',i.y+'px');s.setProperty('--m-s',i.s);s.setProperty('--m-b',i.b+'px');s.setProperty('--m-d',i.d+'s');i.el.classList.add('m-hide');io.observe(i.el)});
  // safety: never leave anything hidden
  setTimeout(function(){items.forEach(function(i){var r=i.el.getBoundingClientRect();if(r.top<innerHeight&&i.el.classList.contains('m-hide')){i.el.classList.remove('m-hide');}})},4000);
  var idle;addEventListener('scroll',function(){clearTimeout(idle);idle=setTimeout(function(){items.forEach(function(i){if(i.el.classList.contains('m-hide')){var r=i.el.getBoundingClientRect();if(r.top<innerHeight*0.9&&r.bottom>-20||r.bottom<0){i.el.classList.remove('m-hide')}}})},350)},{passive:true});
  // progress bar
  var bar=document.createElement('div');bar.id='m-progress';document.body.appendChild(bar);
  var t=false;function up(){t=false;var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'}
  addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(up)}},{passive:true});up();
}
function start(){setTimeout(init,900)}
if(document.readyState==='complete')start();else addEventListener('load',start);
})();
