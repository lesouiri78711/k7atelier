(function(){
'use strict';
var MAP={0x20AC:128,0x201A:130,0x0192:131,0x201E:132,0x2026:133,0x2020:134,0x2021:135,0x02C6:136,0x2030:137,0x0160:138,0x2039:139,0x0152:140,0x017D:142,0x2018:145,0x2019:146,0x201C:147,0x201D:148,0x2022:149,0x2013:150,0x2014:151,0x02DC:152,0x2122:153,0x0161:154,0x203A:155,0x0153:156,0x017E:158,0x0178:159};
function toWin(s){
  s=String(s==null?'':s);
  s=s.replace(/[\u2018\u2019\u201A\u201B]/g,"'").replace(/[\u201C\u201D\u201E]/g,'"')
     .replace(/[\u2013\u2014]/g,'-').replace(/\u2026/g,'...').replace(/\u00A0/g,' ')
     .replace(/[\u2022\u25CF\u25A1\u2610]/g,'-');
  var out='';
  for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);
    if(c<=255){out+=String.fromCharCode(c);} else if(MAP[c]){out+=String.fromCharCode(MAP[c]);} else {out+='?';}
  }
  return out;
}
function pesc(s){return toWin(s).replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');}
function wrap(str,size,maxW,bold){
  var per=size*(bold?0.56:0.5);
  var words=String(str==null?'':str).split(/\s+/);var lines=[],cur='';
  for(var i=0;i<words.length;i++){var w=words[i];var t=cur?cur+' '+w:w;
    if(t.length*per>maxW&&cur){lines.push(cur);cur=w;}else{cur=t;}}
  if(cur)lines.push(cur);
  return lines.length?lines:[''];
}
function build(d){
  var W=595.28,H=841.89,M=42, BOT=M+30;
  var pages=[[]];var y=H-M;var pi=0;
  function add(s){pages[pi].push(s);}
  function rule(x1,y1,x2,y2,w){add('0.5 w '+x1.toFixed(2)+' '+y1.toFixed(2)+' m '+x2.toFixed(2)+' '+y2.toFixed(2)+' l S');}
  function rect(x,yy,w,h){add('0.7 w '+x.toFixed(2)+' '+yy.toFixed(2)+' '+w.toFixed(2)+' '+h.toFixed(2)+' re S');}
  function text(x,yy,font,size,str,gray){var g=(gray==null?0:gray);add('BT /'+font+' '+size+' Tf '+g+' g 1 0 0 1 '+x.toFixed(2)+' '+yy.toFixed(2)+' Tm ('+pesc(str)+') Tj ET');}
  function newPage(){pages.push([]);pi++;y=H-M;}
  function need(h){if(y-h<BOT){newPage();}}
  function para(str,size,bold,indent,lead,color,maxW){
    var f=bold?'F2':'F1';var ls=wrap(str,size,(maxW||(W-M*2))-(indent||0),bold);
    for(var i=0;i<ls.length;i++){need(lead);text(M+(indent||0),y,f,size,ls[i],color);y-=lead;}
  }
  function label(str){need(18);y-=2;text(M,y,'F2',8,str,0.45);y-=11;}
  // ---- entete
  text(M,y,'F2',16.5,d.title||'Rapport');y-=15;
  if(d.subtitle){para(d.subtitle,9,false,0,11,0.35);}
  y-=3;rule(M,y,W-M,y,0.8);y-=13;
  if(d.meta&&d.meta.length){
    for(var i=0;i<d.meta.length;i++){var row=d.meta[i];need(12);
      text(M,y,'F2',8.3,row[0],0.25);text(M+112,y,'F1',8.3,row[1],0);y-=11.5;}
    y-=5;rule(M,y,W-M,y,0.3);y-=12;
  }
  var cases=d.cases||[];
  for(var c=0;c<cases.length;c++){
    var k=cases[c];
    need(46);
    rect(M,y-1,5,5);
    var ct=wrap((k.code||'')+'  '+(k.titre||''),10.5,W-M*2-8,true);
    for(var q0=0;q0<ct.length;q0++){text(M+9,y,'F2',10.5,ct[q0],0);y-=13;}
    if(k.module){para('Calculateur : '+k.module,8.2,false,4,10,0.4);}
    if(k.signif){para('Signification : '+k.signif,8.4,false,4,10.5,0.15);}
    if(k.symp){para('Symptômes : '+k.symp,8.4,false,4,10.5,0.15);}
    y-=2;
    if(k.warn){
      need(30);var wl=wrap('Prudence : '+k.warn,8.2,W-M*2-12,false);
      for(var wq=0;wq<wl.length;wq++){need(11);text(M+4,y,'F1',8.2,wl[wq],0.1);y-=10.5;}
      y-=4;
    }
    if(k.steps&&k.steps.length){
      label('ÉTAPES À SUIVRE');
      for(var s=0;s<k.steps.length;s++){
        var st=k.steps[s];
        need(64);rect(M,y-1.5,7,7);
        var head=(s+1)+'. '+(st.t||'');
        var hl=wrap(head,9.3,W-M*2-14,true);
        for(var q=0;q<hl.length;q++){need(12);text(M+13,y,'F2',9.3,hl[q],0);y-=11.5;}
        if(st.d){var dl=wrap(st.d,8.8,W-M*2-14,false);for(var r2=0;r2<dl.length;r2++){need(11.5);text(M+13,y,'F1',8.8,dl[r2],0.15);y-=11;}}
        if(st.o){var ol=wrap('Outil : '+st.o,8,230,false);for(var o1=0;o1<ol.length;o1++){need(10.5);text(M+13,y,'F1',8,ol[o1],0.4);y-=10;}}
        if(st.a){var al=wrap('Attendu : '+st.a,8,230,false);for(var a1=0;a1<al.length;a1++){need(10.5);text(M+13,y,'F1',8,al[a1],0.4);y-=10;}}
        y-=4;
      }
    } else {
      label('ÉTAPES À SUIVRE');
      para('Code relevé dans le calculateur '+(k.module||'concerne')+' : aucune fiche détaillée pour ce code. Noter ici la procédure lue dans la documentation du constructeur, puis la suivre pas à pas.',8.6,false,0,10.5,0.4);
      for(var bl=0;bl<3;bl++){need(16);rule(M,y,W-M,y,0.3);y-=16;}
      y-=4;
    }
    if(k.tests&&k.tests.length){
      label('TESTS DE CONFIRMATION');
      for(var s2=0;s2<k.tests.length;s2++){
        var ts=k.tests[s2];
        need(92);rect(M,y-1.5,7,7);
        var tl=wrap(ts.n||'',9.1,W-M*2-14,true);
        for(var t1=0;t1<tl.length;t1++){need(11.5);text(M+13,y,'F2',9.1,tl[t1],0);y-=11; }
        if(ts.p){var pl=wrap(ts.p,8.6,W-M*2-14,false);for(var p1=0;p1<pl.length;p1++){need(11);text(M+13,y,'F1',8.6,pl[p1],0.15);y-=10.5;}}
        if(ts.o){var to2=wrap('Outil : '+ts.o,8,230,false);for(var o2=0;o2<to2.length;o2++){need(10.5);text(M+13,y,'F1',8,to2[o2],0.4);y-=10;}}
        if(ts.a){var ta=wrap('Attendu : '+ts.a,8,230,false);for(var a2=0;a2<ta.length;a2++){need(10.5);text(M+13,y,'F1',8,ta[a2],0.4);y-=10;}}
        y-=4;
      }
    }
    var rows=(k.rows||[]).filter(function(r){return r&&r[1]&&r[1]!=='-';});
    if(rows.length){label('MOYENS ET DÉLAIS');}
    for(var r3=0;r3<rows.length;r3++){
      var rr=rows[r3];
      var lab=rr[0]+' : ';var body=rr[1];
      var lw=Math.min(150,lab.length*8.2*0.56+6);
      var bl=wrap(body,8.2,W-M*2-lw-4,false);
      need(11.5*bl.length);
      text(M,y,'F2',8.2,lab,0.25);
      for(var b2=0;b2<bl.length;b2++){if(b2>0)need(11.5);text(M+lw,y,'F1',8.2,bl[b2],0.1);y-=11;}
      y-=1.5;
    }
    y-=6;rule(M,y,W-M,y,0.25);y-=12;
  }
  var notes=d.notes||[];
  for(var n=0;n<notes.length;n++){var no=notes[n];if(!no[1])continue;
    need(24);text(M,y,'F2',8.5,no[0],0.25);y-=11;
    var nl=wrap(no[1],8.5,W-M*2,false);
    for(var m=0;m<nl.length;m++){need(11);text(M,y,'F1',8.5,nl[m],0.1);y-=10.5;}
    y-=5;
  }
  if(d.checkFinal){need(22);rect(M,y-1.5,8,8);text(M+14,y,'F2',9,d.checkFinal,0);y-=18;}
  if(d.lines){need(24);text(M,y,'F2',8.5,'Notes du réparateur',0.25);y-=14;
    for(var L=0;L<d.lines;L++){need(16);rule(M,y,W-M,y,0.3);y-=16;}}
  if(d.sign){need(40);y-=10;text(M,y,'F1',9,d.sign,0.2);text(W-M-170,y,'F2',9,d.by||'Signature et cachet',0);}
  // pieds de page
  var total=pages.length;
  for(var pg=0;pg<total;pg++){
    var old=pages[pg];
    old.push('BT /F1 7.5 Tf 0.45 g 1 0 0 1 '+M.toFixed(2)+' '+(M-12).toFixed(2)+' Tm ('+pesc(d.by||d.foot||'')+') Tj ET');
    old.push('BT /F1 7.5 Tf 0.45 g 1 0 0 1 '+(W-M-42).toFixed(2)+' '+(M-12).toFixed(2)+' Tm ('+pesc('Page '+(pg+1)+' / '+total)+') Tj ET');
  }
  // serialisation
  var objs=[];var kids=[];
  for(var p2=0;p2<total;p2++){kids.push((5+p2*2)+' 0 R');}
  objs[1]='<< /Type /Catalog /Pages 2 0 R >>';
  objs[2]='<< /Type /Pages /Count '+total+' /Kids ['+kids.join(' ')+'] >>';
  objs[3]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  objs[4]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  for(var p3=0;p3<total;p3++){
    var po=5+p3*2, co=6+p3*2;
    objs[po]='<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+co+' 0 R >>';
    var stream=pages[p3].join('\n');
    objs[co]='<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream';
  }
  var out='%PDF-1.4\n';var offs=[];
  for(var o=1;o<objs.length;o++){offs[o]=out.length;out+=o+' 0 obj\n'+objs[o]+'\nendobj\n';}
  var xref=out.length;
  out+='xref\n0 '+objs.length+'\n0000000000 65535 f \n';
  for(var o3=1;o3<objs.length;o3++){var nn=('0000000000'+offs[o3]).slice(-10);out+=nn+' 00000 n \n';}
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