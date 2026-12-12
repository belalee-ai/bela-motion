import {defineConfig} from 'vite';
import {cpSync} from 'node:fs';
import {relative,resolve,sep} from 'node:path';

// GitHub Pages uses /bela-motion/; Workers and local development use /.
export default defineConfig({
 base: process.env.DEPLOY_BASE || '/',
 build: {copyPublicDir:false},
 plugins: [{
  name: 'publish-web-assets',
  writeBundle(options) {
   const input=resolve('public');
   // Local render inputs, historical photographs and portraits stay private.
   // Copy the license and source manifests alongside the small web assets.
   cpSync(input,resolve(options.dir || 'dist'),{
    recursive:true,
    filter(source){
     const file=relative(input,source).split(sep).join('/');
     return !/^(?:demo-photos\/.*\.jpg|fonts\/.*\.ttf|type-studies\/(?:portrait-cutout\.webp|portrait-demo\.png))$/i.test(file);
    },
   });
   cpSync('docs/images/site-preview.png',resolve(options.dir || 'dist','site-preview.png'));
  },
 }],
});
