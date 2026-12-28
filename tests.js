// Dependency-free smoke tests for the application logic and page rendering functions.
const vm=require("node:vm"),fs=require("node:fs"),assert=require("node:assert/strict");
const elements=new Map(), storage=new Map();
function element(){return{innerHTML:"",textContent:"",classList:{add(){},remove(){},toggle(){},contains(){return false}},setAttribute(){},addEventListener(){},querySelector(){return element()},showModal(){},close(){}}}
const context=vm.createContext({console,Math,Date,JSON,Map,Set,Number,String,Object,Array,Infinity,crypto:require("node:crypto").webcrypto,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},sessionStorage:{getItem:()=>null},document:{querySelector:s=>{if(!elements.has(s))elements.set(s,element());return elements.get(s)},documentElement:element(),addEventListener(){}},location:{hash:""},window:{scrollTo(){},addEventListener(){}},setTimeout(){},clearTimeout(){},setInterval(){},confirm:()=>true});
vm.runInContext(fs.readFileSync("questions.js","utf8")+"\n"+fs.readFileSync("app.js","utf8"),context);
const run=code=>vm.runInContext(code,context);
assert.match(elements.get("#app").innerHTML,/Your preparation workspace/);
assert.equal(run("BANK.length"),20);
assert.equal(run("evaluate(BANK.find(q=>q.id==='dm1'),{0:0,1:1,2:0,3:0,4:1}).marks"),2);
assert.equal(run("evaluate(BANK.find(q=>q.id==='dm1'),{0:0,1:1,2:0,3:0,4:0}).marks"),1);
assert.equal(run("evaluate(BANK.find(q=>q.id==='dm1'),{0:0,1:1,2:1,3:0,4:0}).marks"),0);
assert.equal(run("SKILLS.every(s=>Array.from({length:100},()=>generateQuestion(s)).every(q=>q.parts ? q.parts.length===5 && q.parts.every(p=>p.answer===0||p.answer===1) : q.options.length===4 && q.answer>=0 && q.answer<4 && new Set(q.options).size===4))"),true);
for (const page of ["dashboard","roadmap","log","analytics","practice","skills","bank","errors","strategies","compare","mocks","journal","settings"]) {
 run("go("+JSON.stringify(page)+")");
 assert.match(elements.get("#app").innerHTML,/<h1>/,page);
}
run("startSession([BANK[0],BANK.find(q=>q.id==='dm1')],{mode:'untimed'});db.session.answers={0:2,1:{0:0,1:1,2:0,3:0,4:0}};finishSession()");
assert.equal(run("db.logs.length"),2);
assert.equal(run("aggregate(db.logs).marks"),2);
assert.equal(run("aggregate(db.logs).max"),3);
assert.equal(run("aggregate(db.logs).correct"),1);
assert.equal(run("db.session.finished"),true);
run("finishSession()");
assert.equal(run("db.logs.length"),2,"submission is idempotent");
run("go('practice')");
assert.match(elements.get("#app").innerHTML,/Session complete/);
const saved=storage.get("ucat-journey-v1");
assert.ok(saved);
assert.equal(run("validateBackup(JSON.parse(localStorage.getItem('ucat-journey-v1'))).logs.length"),2);
assert.throws(()=>run("validateBackup({})"));
context.importSample=JSON.parse(fs.readFileSync("example-questions.json","utf8"));
assert.equal(run("importSample.questions.map(validateQuestion).length"),2);
run("db.session=null;startSession([BANK[0]],{mode:'untimed'});db.session.answers={0:2};finishSession()");
assert.equal(run("db.logs.at(-1).repeat"),true);
assert.equal(run("median([1,2,9,10])"),5.5);
assert.equal(run("p90([1,2,3,4,5,6,7,8,9,10])"),9);
assert.match(run("today()"),/^\d{4}-\d{2}-\d{2}$/);
console.log("PASS: 13 page renderers, 1200 generated questions, partial credit, session logging, repeat detection, backup validation and statistics.");
