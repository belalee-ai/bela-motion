import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {CDN_ROOT,mediaUrl} from '../src/media.js';

const args=process.argv.slice(2),base=args[args.indexOf('--base')+1]||'/';
assert(base.startsWith('/')&&base.endsWith('/'),'Use an absolute base ending in /');
const html=fs.readFileSync('dist/index.html','utf8');
assert(html.includes('<title>Bela Motion</title>'));
const scripts=[...html.matchAll(/src="([^"]+\.js)"/g)].map(m=>m[1]);
assert(scripts.length>0,'Missing built entry script');
for(const url of scripts){assert(url.startsWith(base+'assets/'),url+' has the wrong deployment base');assert(fs.existsSync(path.join('dist',url.slice(base.length))));}
const files=fs.readdirSync('dist/assets'),css=files.filter(f=>f.endsWith('.css')).map(f=>fs.readFileSync('dist/assets/'+f,'utf8')).join('\n');
for(const match of css.matchAll(/url\((?:["']?)([^)"']+)/g)){
 const url=match[1];if(url.startsWith('data:'))continue;
 assert(url.startsWith(base),url+' escapes the deployment subdirectory');
 assert(fs.existsSync(path.join('dist',decodeURIComponent(url.slice(base.length)))),'Missing '+url);
}
for(const file of ['type-studies/portrait-cutout.webp','type-studies/portrait-demo.png','demo-photos/mountains.jpg','demo-photos/forest.jpg','demo-photos/coast.jpg'])assert(!fs.existsSync('dist/'+file),'Historical asset leaked into deployment: '+file);
assert(html.includes('rel="canonical" href="https://motion-demo.belaleeai.com/"'));
const js=files.filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync('dist/assets/'+f,'utf8')).join('\n');
assert(js.includes(CDN_ROOT),'Missing CDN in built app');
const {fonts}=JSON.parse(fs.readFileSync('dist/fonts/FONT-SOURCES.json','utf8'));
const {photos}=JSON.parse(fs.readFileSync('dist/demo-photos/manifest.json','utf8'));
for(const font of fonts){
 assert(js.includes(font.file),'Missing font option: '+font.file);
 assert(fs.existsSync('dist/fonts/'+font.license),'Missing license: '+font.license);
}
for(const file of [...fonts.map(f=>'fonts/'+f.file),...photos.map(p=>'demo-photos/'+p.file)]){
 assert.equal(mediaUrl('/'+file),CDN_ROOT+'public/'+file);
 assert(!fs.existsSync('dist/'+file),'CDN file duplicated in dist: '+file);
}
for(const src of ['data:image/png;base64,AAAA','blob:test','https://example.com/custom.png'])assert.equal(mediaUrl(src),src);
for(const file of ['site-preview.png','type-studies/fonts/SixType.ttf','type-studies/sculptural-clock.webp','sounds/tap.wav'])assert(fs.existsSync('dist/'+file),'Missing runtime asset: '+file);
console.log('PASS: built HTML and CSS respect '+base+'; local assets and CDN paths checked; historical portraits and photos are excluded.');
