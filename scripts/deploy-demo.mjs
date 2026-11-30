import './validate-demo.mjs';
import {readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const expected={projectId:'prj_rd08cI8Yth5wOoUFSYhGYXo05QGX',orgId:'team_x1tsxm3Sp1HgOUUsEOGDbhua',projectName:'aakash-gupta-scripted-demo'};
const actual=JSON.parse(await readFile(new URL('../.vercel/project.json',import.meta.url),'utf8'));
for(const key of Object.keys(expected))if(actual[key]!==expected[key])throw Error('Deployment blocked: this folder must be linked to the separate demo project.');
const result=spawnSync('npx',['--yes','vercel@latest','deploy','--prod','--yes','--scope','riddhi-fea1'],{cwd:new URL('../',import.meta.url),stdio:'inherit'});
process.exit(result.status??1);
