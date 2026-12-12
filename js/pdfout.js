(function(){
'use strict';
function toWin(s){
  s=String(s==null?'':s);
  s=s.replace(/[\u2018\u2019\u201A\u201B]/g,"'").replace(/[\u201C\u201D\u201E]/g,'"')
     .replace(/[\u2013\u2014]/g,'-').replace(/\u2026/g,'...').replace(/\u00A0/g,' ')
     .replace(/[\u2022\u25CF]/g,'-');
  var out='';
  for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);
    var map={0x20AC:128,0x201A:130,0x0192:131,0x201E:132,0x2026:133,0x2020:134,0x2021:135,0x02C6:136,0x2030:137,0x0160:138,0x2039:139,0x0152:140,0x017D:142,0x2018:145,0x2019:146,0x201C:147,0x201D:148,0x2022:149,0x2013:150,0x2014:151,0x02DC:152,0x2122:153,0x0161:154,0x203A:155,0x0153:156,0x017E:158,0x0178:159};
    if(c<=255){out+=String.fromCharCode(c);}
    else if(map[c]){out+=String.fromCharCode(map[c]);}
    else {out+='?';}
  }
  return out;
}
function pesc(s){return toWin(s).replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');}
function wrap(str,size,maxW,bold){
  var per=size*(bold?0.56:0.5);
  var words=String(str==null?'':str).split(/\s+/);var lines=[],cur='';
  for(var i=0;i<words.length;i++){var w=words[i];
    var t=cur?cur+' '+w:w;
    if(t.length*per>maxW&&cur){lines.push(cur);cur=w;}else{cur=t;}
  }
  if(cur)lines.push(cur);
  return lines.length?lines:[''];
}
function build(d){
  var W=595.28,H=841.89,M=42;
  var pages=[['']];var y=H-M;var pi=0;
  function add(s){pages[pi].push(s);}
  function rule(x1,y1,x2,y2,w){add('0.55 w '+x1.toFixed(2)+' '+y1.toFixed(2)+' m '+x2.toFixed(2)+' '+y2.toFixed(2)+' l S');}
  function text(x,yy,font,size,str,gray){
    var g=(gray==null?0:gray);
    add('BT /'+font+' '+size+' Tf '+g+' g 1 0 0 1 '+x.toFixed(2)+' '+yy.toFixed(2)+' Tm ('+pesc(str)+') Tj ET');
  }
  function need(h){if(y-h<M+36){pages.push(['']);pi++;y=H-M;}}
  function para(str,size,bold,indent,lead,color){
    var f=bold?'F2':'F1';var ls=wrap(str,size,W-M*2-(indent||0),bold);
    for(var i=0;i<ls.length;i++){need(lead);text(M+(indent||0),y,f,size,ls[i],color);y-=lead;}
  }
  // header
  text(M,y,'F2',17,d.title||'Rapport');y-=16;
  if(d.subtitle){text(M,y,'F1',9.5,d.subtitle,0.35);y-=10;}
  y-=4;rule(M,y,W-M,y,0.8);y-=14;
  if(d.meta&&d.meta.length){
    for(var i=0;i<d.meta.length;i++){var row=d.meta[i];
      need(13);
      text(M,y,'F2',8.5,row[0],0.2);text(M+118,y,'F1',8.5,row[1],0);y-=13;
    }
    y-=6;rule(M,y,W-M,y,0.35);y-=14;
  }
  var cases=d.cases||[];
  for(var c=0;c<cases.length;c++){
    var k=cases[c];
    need(70);
    var ct=wrap((k.code||'')+'  '+(k.titre||''),11,W-M*2,true);
    for(var q0=0;q0<ct.length;q0++){text(M,y,'F2',11,ct[q0],0);y-=14;}
    if(k.steps&&k.steps.length){
      for(var s=0;s<k.steps.length;s++){
        var st=k.steps[s];
        var head=(s+1)+'. '+(st.t||'');
        var hl=wrap(head,9,W-M*2-16,true);
        need(13*hl.length);
        for(var q=0;q<hl.length;q++){text(M+16,y,'F2',9,hl[q],0);y-=12;}
        if(st.d){var dl=wrap(st.d,9,W-M*2-16,false);
          for(var r2=0;r2<dl.length;r2++){need(12);text(M+16,y,'F1',9,dl[r2],0.15);y-=11.5;}}
        y-=2;
      }
    }
    var rows=k.rows||[];
    for(var r3=0;r3<rows.length;r3++){
      var rr=rows[r3];if(!rr||!rr[1])continue;
      var lab=rr[0]+' : ';var body=rr[1];
      var lw=Math.min(150,lab.length*8.5*0.56+6);
      var bl=wrap(body,8.5,W-M*2-lw-4,false);
      need(12*bl.length);
      text(M,y,'F2',8.5,lab,0.2);
      for(var b2=0;b2<bl.length;b2++){if(b2>0)need(12);text(M+lw,y,'F1',8.5,bl[b2],0.1);y-=11.5;}
      y-=1;
    }
    y-=6;rule(M,y,W-M,y,0.25);y-=12;
  }
  var notes=d.notes||[];
  for(var n=0;n<notes.length;n++){var no=notes[n];if(!no[1])continue;
    need(26);text(M,y,'F2',8.5,no[0],0.2);y-=11;
    var nl2=wrap(no[1],8.5,W-M*2,false);
    for(var m=0;m<nl2.length;m++){need(11.5);text(M,y,'F1',8.5,nl2[m],0.1);y-=11;}
    y-=6;
  }
  if(d.sign){need(40);y-=16;text(M,y,'F1',9,d.sign,0.2);text(W-M-150,y,'F1',9,'Signature et cachet',0.2);}
  if(d.foot){need(24);y-=8;rule(M,M+18,W-M,M+18,0.3);text(M,M+8,'F1',7.5,d.foot,0.45);}
  // serialisation
  var objs=[];var nPages=pages.length;
  var kids=[];
  for(var p=0;p<nPages;p++){kids.push((5+p*2)+' 0 R');}
  objs[1]='<< /Type /Catalog /Pages 2 0 R >>';
  objs[2]='<< /Type /Pages /Count '+nPages+' /Kids ['+kids.join(' ')+'] >>';
  objs[3]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  objs[4]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  for(var p2=0;p2<nPages;p2++){
    var pageObj=5+p2*2, contObj=6+p2*2;
    objs[pageObj]='<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+contObj+' 0 R >>';
    var stream=pages[p2].join('\n');
    objs[contObj]='<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream';
  }
  var out='%PDF-1.4\n';var offs=[];
  for(var o=1;o<objs.length;o++){offs[o]=out.length;out+=o+' 0 obj\n'+objs[o]+'\nendobj\n';}
  var xref=out.length;
  out+='xref\n0 '+objs.length+'\n0000000000 65535 f \n';
  for(var o2=1;o2<objs.length;o2++){var n=('0000000000'+offs[o2]).slice(-10);out+=n+' 00000 n \n';}
  out+='trailer\n<< /Size '+objs.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF';
  var bytes=new Uint8Array(out.length);
  for(var z=0;z<out.length;z++)bytes[z]=out.charCodeAt(z)&255;
  return bytes;
}
window.fxPdfBuild=build;
window.fxPdfDownload=function(name,bytes){
  var blob=new Blob([bytes],{type:'application/pdf'});
  var url=URL.createObjectURL(blob);
  var a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();
  setTimeout(function(){URL.revokeObjectURL(url);if(a.parentNode)a.parentNode.removeChild(a);},2000);
};
})();