const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const box={};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'projects.js'),'utf8')+';this.items=projects',box);
let fail=0;for(const p of box.items){for(const f of ['games/'+p.file,p.preview].filter(Boolean)){if(!fs.existsSync(path.join(__dirname,f))){console.error('Missing:',f);fail++;}}}
if(!fs.existsSync(path.join(__dirname,'games/window.mp4'))){console.error('Missing window.mp4');fail++;}
console.log(box.items.length+' projects; '+box.items.filter(p=>p.preview).length+' screenshot paths checked.');process.exitCode=fail?1:0;
