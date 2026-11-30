import {readFile} from 'node:fs/promises';
const html=await readFile(new URL('../dist/index.html',import.meta.url),'utf8');
for(const old of ['akash-gupta-conversation-agengt-lime.vercel.app','akash-gupta-conversation-agengt.onrender.com','aakash-gupta-backstage.fluffyharp32.chatgpt.site'])if(html.includes(old))throw Error('An old website address was found in the demo: '+old);
for(const marker of ['Aakash Gupta | Demo','aakash-scripted-demo-ui-v2','demoOpenChat','Hello bro kya haal hai?'])if(!html.includes(marker))throw Error('Required demo content missing: '+marker);
console.log('Verified: standalone scripted demo; no old deployment links.');
