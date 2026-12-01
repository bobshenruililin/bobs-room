// Run with Node after adding an encoded film. Only advertise playable pairs.
import {readdir, writeFile} from 'node:fs/promises';
const folder=new URL('../round4/films/',import.meta.url);
const result={};
for(const dir of await readdir(folder,{withFileTypes:true})){
  if(!dir.isDirectory()) continue;
  const files=new Set(await readdir(new URL(dir.name+'/',folder)));
  const formats={};
  for(const shape of ['wide','phone']){
    if(dir.name==='opening'){
      if(files.has(shape+'.mp4')&&files.has(shape+'-start.jpg')) formats[shape]=true;
      continue;
    }
    const takes=['a','b'].filter(t=>['mp4','webm','jpg'].every(ext=>files.has(shape+'-'+t+'.'+ext)));
    if(takes.length) formats[shape]=takes;
  }
  if(Object.keys(formats).length) result[dir.name]=formats;
}
await writeFile(new URL('availability.json',folder),JSON.stringify(result,null,2)+'\n');
