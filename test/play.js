// Logic test with stand-in graphics: no rendering, walking or real aiming.
const fs=require('fs'),vm=require('vm');
const mk=()=>{const d={children:[]};d.add=(...a)=>d.children.push(...a);return new Proxy(function(){},{get:(_,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:k in d?d[k]:d[k]=mk(),set:(_,k,v)=>(d[k]=v,true),apply:()=>mk(),construct:()=>mk()})};
Object.assign(global,{THREE:mk(),document:mk(),window:mk(),localStorage:mk(),innerWidth:400,innerHeight:800,devicePixelRatio:2,addEventListener(){},requestAnimationFrame:f=>global.frame=f,setTimeout:f=>global.later=f});
const html=fs.readFileSync(__dirname+'/../www/index.html','utf8');
vm.runInThisContext(html.split('<script>')[1].split('</script>')[0]);global.frame(16);
vm.runInThisContext(`
const ok=(c,m)=>{if(!c)throw Error('FAIL '+m);console.log('pass',m)},go=(o,w)=>{const a=options(o).find(x=>x[0].includes(w));if(!a)throw Error('missing '+w+' at '+step);a[1]()};
const start=d=>{cust.position.x=3.55;choose('none');go(cust,'Take order');want.dish=d;want.egg=false;want.tea=false;want.c=1};
const end=m=>{const before=save.money;go(cust,'Serve food');ok(save.money>before,m);later();frame(32)};
go(knob,'Light');start('dosa');go(bowl,'Take batter');go(tawa,'Pour');for(let y=20;y<110;y+=8)paint(64,y,30);go(null,'Done');t=6;go(null,'Flip');flip=0;t=6;
go(tawa,'Select Plate');ok(step==='cook2'&&!carried,'dosa needs Plate');
choose('cup');go(cups[1],'Fill cup');ok(cupC===1&&chut===1,'cup and order chutney filled together');
choose('plate');ok(carried&&hasPlate,'Plate is held');go(tawa,'To plate');choose('none');ok(!carried&&step==='plate','plate put down keeps food');go(cust,'Select Plate');choose('plate');end('dosa served');
ok(cupC<0&&chut<0&&tool==='none','state reset');
start('idli');const n=save.idli;go(idli,'Select Plate');ok(save.idli===n,'no stock used without Plate');
let seen;ray.intersectObjects=l=>{seen=l;return[{object:idlis[2],distance:1}]};ok(target()===idli&&seen.includes(idlis[2]),'single idli is targetable');
choose('plate');go(idli,'Pick idli');ok(item==='idli'&&save.idli===n-1,'idli on plate');end('idli served');

start('egg');go(bowl,'Take batter');go(tawa,'Pour');choose('egg');const eggBefore=save.eggs;
go(tawa,'Add egg to dosa');ok(egg&&step==='cook1'&&save.eggs===eggBefore-1,'selected Egg is the primary action after batter');
t=6;go(tawa,'Flip');flip=0;t=6;choose('plate');go(tawa,'To plate');ok(item==='egg'&&step==='plate','egg dosa can be plated as an egg dosa');end('egg dosa served');

start('dosa');want.tea=true;choose('glass');const teaBefore=save.tea;go(pot,'Fill tea');
ok(teaFull&&save.tea===teaBefore-1,'tea glass fills at the pot');choose('plate');
ok(teaFull&&save.tea===teaBefore-1,'filled tea stays filled after switching tools');
choose('glass');go(cust,'Serve tea');ok(teaDone&&!teaFull,'tea can be served after switching back to the glass');

let hit;ray.intersectObjects=l=>{hit=l;return[{object:chutneyTargets[1],distance:1}]};
ok(target()===cups[1]&&hit.includes(chutneyTargets[1]),'large chutney and tea hit targets are registered');
`);
