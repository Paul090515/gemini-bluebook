import fs from 'node:fs';
import path from 'node:path';
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const dark='#132747', accent='#164DBA', peach='#9BDDFE', ink='#132747';
const txt=(x,y,t,size=26,color=ink,weight=500,anchor='start')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${color}">${e(t)}</text>`;
const box=(x,y,w,h,color,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
export function draw(root,c,n){
 const number=String(n).padStart(2,'0');
 let out=`<svg xmlns="http://www.w3.org/2000/svg" width="760" height="396" viewBox="0 0 760 396" role="img" aria-labelledby="t d"><title id="t">${e(c.fig)}</title><desc id="d">${e(c.rows.map(r=>r.join(' ')).join('。'))}</desc><g font-family="PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif">`;
 out+=box(0,0,760,396,'#EAF3FF',22)+txt(36,60,c.fig,34,dark,700)+box(639,24,88,46,dark,23)+txt(683,56,number,26,'#fff',600,'middle');
 if(n===8){
  const rel='assets/guide-08.svg';
  fs.copyFileSync(path.join(root,'assets/poster-proof.svg'),path.join(root,rel));
  return '!['+c.fig+']('+rel+')';
 }
 if(n===7){
  for(const [i,[title,values,units]] of [['确认率',[10,16],'%'],['到场人数',[15,12],' 人']].entries()){
   const x=25+i*360;
   out+=box(x,92,350,275,'#fff')+txt(x+25,137,title,25,dark,650);
   for(const [k,v] of values.entries()){
    const y=181+k*90;
    out+=txt(x+25,y,['公众号','社群'][k],23)+txt(x+317,y,v+units,24,accent,700,'end')+box(x+25,y+14,292,21,'#e7f0fe',5)+box(x+25,y+14,292*v/20,21,k?'#197fba':'#174abb',5);
   }
  }
 }else if([1,4,5,6,9,10,12,14,15,16,19,20].includes(n)){
  for(const [i,[label,note]] of c.rows.entries()){
   const y=94+i*94;
   out+=box(25,y,710,82,'#fff')+box(25,y,210,82,i===2?'#9BDDFE':'#CFE5FF')+txt(130,y+51,label,label.length>7?24:27,ink,650,'middle')+txt(255,y+51,note,note.length>17?23:27,ink,500);
  }
 }else{
  out+=box(62,133,4,190,'#91B8EB',2);
  for(const [i,[label,note]] of c.rows.entries()){
   const y=94+i*94;
   out+=box(106,y,628,82,'#fff')+box(36,y+13,56,56,i===2?peach:accent,28)+txt(64,y+51,i+1,26,i===2?ink:'#fff',600,'middle')+txt(132,y+51,label,label.length>6?24:27,accent,650)+txt(335,y+51,note,note.length>14?23:26);
  }
 }
 out+='</g></svg>';
 const rel='assets/guide-'+number+'.svg';fs.writeFileSync(path.join(root,rel),out);
 return '!['+c.fig+']('+rel+')';
}
