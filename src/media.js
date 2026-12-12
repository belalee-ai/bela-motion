import {getRemotionEnvironment,getStaticFiles,staticFile} from 'remotion';

export const CDN_ROOT='https://cdn.belaleeai.com/bela-motion/';

// Keep portable /demo-photos/... values in saved settings. Resolve only at
// display time, without rewriting object URLs, local uploads or other artwork.
export function mediaUrl(src){
 if(!src.startsWith('/'))return src;
 const file=src.slice(1);
 if(/^(fonts\/[\w-]+\.ttf|demo-photos\/architecture-[\w-]+\.jpg)$/.test(file)){
  const {isStudio,isRendering}=getRemotionEnvironment();
  if((isStudio||isRendering)&&getStaticFiles()?.some(item=>item.name===file))return staticFile(file);
  return CDN_ROOT+'public/'+file;
 }
 return staticFile(file);
}
