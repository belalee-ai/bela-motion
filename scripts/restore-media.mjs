// Optional offline inputs for Remotion, FFmpeg and the Python proof sheets.
// Never overwrite a local file, including user-customized copies.
import {createHash} from 'node:crypto';
import {existsSync,readFileSync,writeFileSync} from 'node:fs';
import {CDN_ROOT} from '../src/media.js';

const {fonts}=JSON.parse(readFileSync('public/fonts/FONT-SOURCES.json','utf8'));
const {photos}=JSON.parse(readFileSync('public/demo-photos/manifest.json','utf8'));
for(const [dir,entries] of [['fonts',fonts],['demo-photos',photos]]){
 for(const entry of entries){
  if(!/^[a-zA-Z0-9-]+\.(ttf|jpg)$/.test(entry.file))throw new Error('Invalid filename: '+entry.file);
  const file='public/'+dir+'/'+entry.file;
  const local=existsSync(file);
  let bytes;
  if(local)bytes=readFileSync(file);
  else{
   const response=await fetch(CDN_ROOT+file);
   if(!response.ok)throw new Error(file+' HTTP '+response.status);
   bytes=Buffer.from(await response.arrayBuffer());
  }
  if(bytes.length!==entry.bytes||createHash('sha256').update(bytes).digest('hex')!==entry.sha256){
   throw new Error('Unexpected content, no file written: '+file);
  }
  if(!local)writeFileSync(file,bytes,{flag:'wx'});
  console.log(local?'Verified':'Restored',file);
 }
}
