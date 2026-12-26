/* Climbing ivy on both sides of the page, with decorations that change with the season.
   To add a season: write its ornaments in ART, list them in SEASONS and give it its dates in season(). */
(function(){
"use strict";
var NS="http://www.w3.org/2000/svg";
function season(d){
  var q=new URLSearchParams(location.search).get("season");
  if(q&&(q in SEASONS))return q;
  var m=d.getMonth()+1,n=d.getDate();
  if(m===12||(m===1&&n<=6))return "christmas";
  if((m===1&&n>=25)||(m===2&&n<=14))return "valentine";
  return "plain";
}
/* every ornament hangs from the point 0,0 and is about 40 wide */
var ball=function(a,b,band){return '<path d="M0 0v9" stroke="#8A6A3A" stroke-width="1.4" fill="none"/><rect x="-4.5" y="7" width="9" height="6" rx="1.5" fill="#D9A93F"/><circle cy="28" r="16" fill="'+a+'"/><path d="M-13.8 36A16 16 0 0 0 15.6 24.4 20 20 0 0 1-13.8 36z" fill="'+b+'" opacity=".55"/>'+(band||"")+'<ellipse cx="-6" cy="21" rx="4.2" ry="6" fill="#fff" opacity=".5" transform="rotate(28 -6 21)"/>'};
var ART={
 ballRed:ball("#C8352F","#7E1717",'<path d="M-15.6 25q7.8 6 15.6 0t15.6 0v5q-7.8 6-15.6 0t-15.6 0z" fill="#F3D08A"/>'),
 ballGold:ball("#E2AC3A","#9C6A12",'<g fill="#FFF3D0"><circle cx="-8" cy="31" r="1.7"/><circle cx="0" cy="33" r="1.7"/><circle cx="8" cy="31" r="1.7"/><circle cx="4" cy="25" r="1.7"/></g>'),
 ballBlue:ball("#3D73A8","#1D3F66",'<g stroke="#EAF3FB" stroke-width="1.5" stroke-linecap="round"><path d="M0 21v14M-6 24.5l12 7M6 24.5l-12 7"/></g>'),
 ballGreen:ball("#3F8A5A","#1D5034",'<path d="M-15 32h30M-15.6 25h31.2" stroke="#F3D08A" stroke-width="2"/>'),
 star:'<path d="M0 0v8" stroke="#8A6A3A" stroke-width="1.4"/><path d="M0 7l5.6 11.6 12.7 1.8-9.2 9 2.2 12.7L0 36.1l-11.3 6 2.2-12.7-9.2-9 12.7-1.8z" fill="#EDB93F" stroke="#B9811B" stroke-width="1.2" stroke-linejoin="round"/><path d="M0 7v29.1l-11.3 6 2.2-12.7-9.2-9 12.7-1.8z" fill="#FFE08A" opacity=".6"/>',
 hat:'<path d="M0 0v6" stroke="#8A6A3A" stroke-width="1.4"/><path d="M-17 34C-15 16-6 5 4 6c10 1 16 9 17 19-5-5-9-6-12-5 5 4 7 9 8 14z" fill="#CC332E"/><path d="M4 9c-8 3-13 12-15 24h7C-3 22 0 14 4 9z" fill="#E6605A" opacity=".55"/><rect x="-21" y="32" width="42" height="10" rx="5" fill="#FFFDF8" stroke="#DCCFBC"/><circle cx="21" cy="27" r="5.4" fill="#FFFDF8" stroke="#DCCFBC"/>',
 angel:'<path d="M0 0v5" stroke="#8A6A3A" stroke-width="1.4"/><ellipse cy="6.5" rx="6.4" ry="2.1" fill="none" stroke="#E2AC3A" stroke-width="1.8"/><path d="M-3 24c-7-10-17-9-19-3 3 1 1 4 4 5-1 3 3 4 4 4 1 4 8 3 11-1zM3 24c7-10 17-9 19-3-3 1-1 4-4 5 1 3-3 4-4 4-1 4-8 3-11-1z" fill="#FFFDF6" stroke="#CDB894"/><path d="M0 20c5 0 7 9 13 24q-6.500 4-13 1.500T-13 44C-7 29-5 20 0 20z" fill="#F3E3C6" stroke="#C9AE84"/><path d="M-13 44q6.500 4 13 1.500T13 44l-1.800-4.500q-5.600 3-11.200 1T-11.200 39.500z" fill="#E2AC3A"/><circle cy="15" r="6" fill="#F2CBA6"/><path d="M-6.300 15.500C-7 7 7 7 6.300 15.500 4 11-4 11-6.300 15.500z" fill="#8A5A33"/><path d="M-2.700 16.300q.8.800 1.600 0M1.100 16.300q.8.800 1.600 0" stroke="#5B3A26" stroke-width=".9" fill="none" stroke-linecap="round"/><path d="M-4 30q4-3 8 0l-4 3z" fill="#F2CBA6"/>',
 bell:'<path d="M0 0v7" stroke="#8A6A3A" stroke-width="1.4"/><circle cy="36" r="4" fill="#9C6A12"/><path d="M0 7c9 0 11 8 11.500 16 .4 5 2 7 4.500 10h-32c2.500-3 4.100-5 4.500-10C-11 15-9 7 0 7z" fill="#E2AC3A" stroke="#A9761B"/><path d="M-4 10c-4 4-4 12-5 19" stroke="#FFE9AE" stroke-width="2.600" fill="none" stroke-linecap="round" opacity=".8"/><path d="M0 8c-4-6-13-5-12 0s9 3 12 0c3 3 11 5 12 0S4 2 0 8z" fill="#C8352F"/>',
 cane:'<g fill="none" stroke-linecap="round"><path d="M-7 46V13a8 8 0 0 1 16 0v4" stroke="#D8C7AE" stroke-width="8.600"/><path d="M-7 46V13a8 8 0 0 1 16 0v4" stroke="#FFFDF8" stroke-width="7"/><path d="M-7 46V13a8 8 0 0 1 16 0v4" stroke="#CC332E" stroke-width="7" stroke-dasharray="5 6" stroke-linecap="butt"/></g><path d="M-7 27c-5-6-13-4-12 1s8 4 12-1c4 5 11 6 12 1s-7-7-12-1z" fill="#3F8A5A"/>',
 ginger:'<path d="M0 0v6" stroke="#8A6A3A" stroke-width="1.400"/><path d="M0 5a7.500 7.500 0 0 1 5.500 12.600c4-1 9-2 10 1.400s-2 5.400-8 6c0 4 5 10 4 13.500s-7 3-8.500-1L0 32l-3 5.500c-1.500 4-7.500 4.500-8.500 1s4-9.500 4-13.500c-6-.6-9-2.600-8-6s6-2.400 10-1.400A7.500 7.500 0 0 1 0 5z" fill="#B8743A" stroke="#7D4A1E"/><g fill="#FFFDF8"><circle cx="-2.600" cy="11.500" r="1.100"/><circle cx="2.600" cy="11.500" r="1.100"/><circle cy="21" r="1.400"/><circle cy="26" r="1.400"/></g><path d="M-3 14.500q3 2.600 6 0M-13.500 20.500l2 3M13.500 20.500l-2 3M-9.500 36l4 1.500M9.500 36l-4 1.500" stroke="#FFFDF8" stroke-width="1.200" fill="none" stroke-linecap="round"/>',
 sock:'<path d="M0 0v7" stroke="#8A6A3A" stroke-width="1.400"/><path d="M-9 13H8v14c0 3 9 4 11 9s-2 9-8 9H-1c-7 0-9-5-8-12z" fill="#CC332E"/><path d="M11 45c6 0 10-4 8-9-1-2.500-4-4-6-5.500-3 3-5 9-4 14.500zM-9 33c4 0 7 4 6.500 11.700C-8 43.500-9.500 39-9 33z" fill="#F3E3C6"/><rect x="-12" y="6" width="23" height="9" rx="4" fill="#FFFDF8" stroke="#DCCFBC"/>',
 flake:'<path d="M0 0v7" stroke="#8A6A3A" stroke-width="1.400"/><g transform="translate(0 24)" stroke="#7FA9C9" stroke-width="2.400" stroke-linecap="round" fill="none">'+[0,60,120,180,240,300].map(function(a){return '<path transform="rotate('+a+')" d="M0 0v-16M0-9l-4-4M0-9l4-4"/>'}).join("")+'</g>',
 bow:'<path d="M-2 13-9 36l6-3 3 5 2-24zM2 13 9 36l-6-3-3 5-2-24z" fill="#A92722"/><path d="M0 12C-6 1-22 0-21 12S-6 23 0 12C6 23 22 24 21 12S6 1 0 12z" fill="#CC332E"/><path d="M-3 12c-5-4-11-5-14-2M3 12c5-4 11-5 14-2" stroke="#7E1717" fill="none" stroke-linecap="round"/><rect x="-4" y="7" width="8" height="10" rx="3" fill="#E6605A"/>',
 mistle:'<path d="M0 0v8" stroke="#8A6A3A" stroke-width="1.400"/><g stroke="#6B8A3E" stroke-width="1.600" fill="none"><path d="M0 14L-12 32M0 14l12 18M0 14v22"/></g><g fill="#A5BD6B" stroke="#6B8A3E" stroke-width=".8"><path d="M-6 22c-8-3-14-1-17 5 6 2 13 1 17-5zM6 22c8-3 14-1 17 5-6 2-13 1-17-5zM-12 32c-8 0-12 5-12 11 7-1 12-4 12-11zM12 32c8 0 12 5 12 11-7-1-12-4-12-11zM-11 32c-3 6-2 12 2 16 4-5 5-11-2-16zM11 32c3 6 2 12-2 16-4-5-5-11 2-16zM0 34c-5 5-5 12 0 17 5-5 5-12 0-17z"/></g><g fill="#FFFDF6" stroke="#CFC7AE" stroke-width=".8"><circle cx="-6" cy="28" r="3.600"/><circle cx="6" cy="28" r="3.600"/><circle cx="0" cy="24" r="3.600"/><circle cx="0" cy="32.500" r="3.600"/></g><path d="M0 11c-4-7-15-6-14 1s10 4 14-1c4 5 13 8 14 1S4 4 0 11z" fill="#CC332E"/><path d="M-1 12l-6 10M1 12l6 10" stroke="#A92722" stroke-width="2.400" stroke-linecap="round"/><circle cy="11.500" r="3" fill="#E6605A"/>',
 holly:'<g fill="#2F7A4C" stroke="#1D5034"><path id="hl" d="M0 8C5 4 5 8 9 5c1 4 5 3 5 7 4 0 5 4 9 5-5 1-5 5-9 4-1 3-5 1-7 3-1-4-6-3-6-7-2-1-1-6-1-9z"/><path d="M0 8C-5 4-5 8-9 5c-1 4-5 3-5 7-4 0-5 4-9 5 5 1 5 5 9 4 1 3 5 1 7 3 1-4 6-3 6-7 2-1 1-6 1-9z"/></g><g fill="#CC332E"><circle cx="-4" cy="9" r="4.200"/><circle cx="4" cy="8" r="4.200"/><circle cx="0" cy="14.500" r="4.200"/></g><g fill="#fff" opacity=".7"><circle cx="-5" cy="7.500" r="1.100"/><circle cx="3" cy="6.500" r="1.100"/><circle cx="-1" cy="13" r="1.100"/></g>'
,
 heartRose:'<path d="M0 0v9" stroke="#8A6A3A" stroke-width="1.4" fill="none"/><path d="M0 44C-9 36-20 28-20 18-20 6-5 4 0 14 5 4 20 6 20 18 20 28 9 36 0 44z" fill="#D9627C"/><path d="M0 44C9 36 20 28 20 18c0-5-3-8-6.500-9C17 22 8 33-6 39z" fill="#A83E5A" opacity=".5"/><ellipse cx="-10" cy="16" rx="3.600" ry="5.400" fill="#fff" opacity=".55" transform="rotate(30 -10 16)"/>',
 heartGold:'<path d="M0 0v9" stroke="#8A6A3A" stroke-width="1.4" fill="none"/><path d="M0 44C-9 36-20 28-20 18-20 6-5 4 0 14 5 4 20 6 20 18 20 28 9 36 0 44z" fill="#E2AC3A"/><path d="M0 38C-7 31-15 25-15 18c0-7 11-8 15 1 4-9 15-8 15-1 0 7-8 13-15 20z" fill="none" stroke="#FFF3D0" stroke-width="1.700" stroke-dasharray="3 2.600"/>',
 heartCream:'<path d="M0 0v9" stroke="#8A6A3A" stroke-width="1.4" fill="none"/><path d="M0 44C-9 36-20 28-20 18-20 6-5 4 0 14 5 4 20 6 20 18 20 28 9 36 0 44z" fill="#FFF6EA" stroke="#D9B99A"/><g fill="#D9627C"><circle cx="-9" cy="18" r="2"/><circle cx="0" cy="24" r="2"/><circle cx="9" cy="18" r="2"/><circle cx="-4.500" cy="31" r="1.700"/><circle cx="4.500" cy="31" r="1.700"/></g>',
 letter:'<path d="M0 0v9" stroke="#8A6A3A" stroke-width="1.4" fill="none"/><g transform="rotate(-6 0 26)"><rect x="-20" y="11" width="40" height="28" rx="2.500" fill="#FFF8EC" stroke="#CDB08A" stroke-width="1.200"/><path d="M-19 38L-4 25M19 38L4 25" stroke="#CDB08A" stroke-width="1.200"/><path d="M-20 12.500L0 29l20-16.500" fill="#F6E4CA" stroke="#CDB08A" stroke-width="1.200" stroke-linejoin="round"/><path d="M0 33.500c-3.500-3-7-5.500-7-9 0-4 5-4.500 7-1 2-3.500 7-3 7 1 0 3.500-3.500 6-7 9z" fill="#D9627C"/></g>',
 rose:'<path d="M0 0v6" stroke="#8A6A3A" stroke-width="1.400"/><path d="M-16 27c-6 1-9 6-8 11 6 1 11-2 12-7zM16 27c6 1 9 6 8 11-6 1-11-2-12-7z" fill="#6B9A55"/><path d="M0 5c5-3 11 0 12 5 6 1 8 8 4 12 2 6-3 11-8 10-3 4-13 4-16 0-5 1-10-4-8-10-4-4-2-11 4-12 1-5 7-8 12-5z" fill="#F19CAF"/><path d="M0 10c4-2 9 1 9 5 4 3 3 9-1 11-3 4-13 4-16 0-4-2-5-8-1-11 0-4 5-7 9-5z" fill="#E07F97"/><path d="M-5 20c0-5 9-6 10-1s-6 7-8 4c-1-3 3-5 4-3M-9 17c0 9 8 12 14 9" fill="none" stroke="#A83E5A" stroke-width="1.500" stroke-linecap="round"/>',
 key:'<path d="M0 0v7" stroke="#8A6A3A" stroke-width="1.400"/><g fill="none" stroke="#C08A25" stroke-width="3.600" stroke-linejoin="round" stroke-linecap="round"><path d="M0 24C-5 20-11 16-11 11.500-11 5-3 4.500 0 10 3 4.500 11 5 11 11.500 11 16 5 20 0 24zM0 24v23M1 45h7M1 38h5"/></g><path d="M-8 11c0-3 4-4 6-1" stroke="#FFE9AE" stroke-width="1.300" fill="none" stroke-linecap="round"/>',
 bowPink:'<path d="M-2 13-9 36l6-3 3 5 2-24zM2 13 9 36l-6-3-3 5-2-24z" fill="#C2587A"/><path d="M0 12C-6 1-22 0-21 12S-6 23 0 12C6 23 22 24 21 12S6 1 0 12z" fill="#E58AA2"/><path d="M-3 12c-5-4-11-5-14-2M3 12c5-4 11-5 14-2" stroke="#A83E5A" fill="none" stroke-linecap="round"/><rect x="-4" y="7" width="8" height="10" rx="3" fill="#F6B9C7"/>'
};
var SEASONS={
 plain:{art:[],lights:false},
 valentine:{bow:"bowPink",twig:["heartRose","heartGold","rose","letter","heartCream","key"],big:["letter","rose"],art:["heartRose","letter","heartGold","rose","heartCream","key"],lights:["#FFD9A0","#F6A5B8","#FFF1DC","#E58AA2"],
  put:{ballRed:"heartRose",ballGold:"heartGold",ballBlue:"heartCream",holly:"rose",sock:"letter",mistle:"rose"}},
 christmas:{hat:"hat",bow:"bow",twig:["ballRed","star","bell","holly","ballGold","bow","ballBlue","cane","sock"],big:["sock","mistle"],art:["ballRed","hat","ballGold","angel","mistle","holly","cane","ballBlue","star","bell","ginger","ballGreen","bow","sock","flake"],lights:["#FFC93C","#F0563F","#5FB36A","#58A6E0","#F58CB4"]}
};
var LEAF='<path d="M0 0C-3-3-9-1-13-4c1-4-2-6-3-9 4 0 5-3 8-3-1-5 4-9 8-15 4 6 9 10 8 15 3 0 4 3 8 3-1 3-4 5-3 9C9-1 3-3 0 0z"/><path d="M0-1v-23M0-7l-9-5M0-7l9-5M0-14l-4-4M0-14l4-4" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width="1.100" stroke-linecap="round"/>';
var GREENS=["#4F7F46","#6B9A55","#3E6B3F","#86AE68","#5C8D52"];
function rng(s){return function(){s=(s+0x6D2B79F5)|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var f=function(n){return n.toFixed(1)};
/* smooth curve through points, sampled every ~4 px */
function sample(p){
  var o=[];
  for(var i=0;i<p.length-1;i++){
    var a=p[i-1]||p[i],b=p[i],c=p[i+1],d=p[i+2]||c,n=Math.max(6,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/4));
    for(var k=0;k<n;k++){var t=k/n,u=t*t,v=u*t;
      o.push([0,1].map(function(j){return .5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*u+(3*b[j]-a[j]-3*c[j]+d[j])*v)}));}
  }
  o.push(p[p.length-1]);return o;
}
function line(s,every){var r="M"+f(s[0][0])+" "+f(s[0][1]);for(var i=every;i<s.length;i+=every)r+="L"+f(s[i][0])+" "+f(s[i][1]);return r}
/* one strand of ivy (and its fairy lights) along a list of points. Everything above the foot of the
   main picture goes to the front layer, the rest stays behind the cards */
function strand(L,pts,k,R,o){
  var s=sample(pts),small=o.small,on=function(y){return y<o.split?L.front:L.back};
  function path(p,col,w){
    var i=0;while(i<p.length-1){var ly=on(p[i][1]),j=i+1;while(j<p.length-1&&on(p[j][1])===ly)j++;
      ly.stem+='<path d="'+line(p.slice(i,j+1).concat([p[j]]),2)+"L"+f(p[j][0])+" "+f(p[j][1])+'" stroke="'+col+'" stroke-width="'+f(w)+'"/>';i=j;}
  }
  var ph=R()*6,tw=s.map(function(p,i){var q=s[Math.min(i+2,s.length-1)],b=s[Math.max(i-2,0)],a=Math.atan2(q[1]-b[1],q[0]-b[0]),w=Math.sin(i/(small?11:17)+ph)*13*k;return[p[0]-Math.sin(a)*w,p[1]+Math.cos(a)*w]});
  path(s,"#5B4630",5.200*k+.3);path(s,"#7C8F4E",2.300*k);path(tw,"#6F8A48",2.100*k+.2);
  function leaf(x,y,a,z){on(y).leaves+='<use href="#pwk-leaf" fill="'+GREENS[R()*GREENS.length|0]+'" transform="translate('+f(x)+" "+f(y)+") rotate("+f(a)+") scale("+f(z*100)/100+')"/>'}
  var step=(small?4.400:5.600)*(o.dense||1);
  for(var i=2;i<s.length-2;i+=step*(.6+R()*.9)){
    var j=i|0,p=(R()<.55?s:tw)[j],q=s[Math.min(j+2,s.length-1)],b=s[Math.max(j-2,0)],an=Math.atan2(q[1]-b[1],q[0]-b[0])*180/Math.PI,sd=R()<.5?1:-1;
    leaf(p[0],p[1],an+90+sd*(48+R()*75),k*(.62+R()*.62)*(o.under&&sd<0?.55:1));
    if(!o.plain&&R()<(small?.05:.075)){
      var Z=(34+R()*46)*k,c=(an+sd*(50+R()*40))*Math.PI/180,ex=p[0]+Math.cos(c)*Z,ey=p[1]+Math.sin(c)*Z+12*k,ly=on(p[1]);
      if(R()<.5){ly.stem+='<path d="M'+f(p[0])+" "+f(p[1])+"Q"+f(p[0]+Math.cos(c)*Z*.6)+" "+f(p[1]+Math.sin(c)*Z*.3)+" "+f(ex)+" "+f(ey)+'" stroke="#6F8A48" stroke-width="'+f(1.900*k+.2)+'"/>';
        for(var h=.4;h<=1.01;h+=.3)leaf(p[0]+(ex-p[0])*h,p[1]+(ey-p[1])*h,R()*120+120,k*(.45+R()*.3));}
      else{var u=9*k*sd;ly.stem+='<path d="M'+f(p[0])+" "+f(p[1])+"q"+f(u*2)+" "+f(4*k)+" "+f(u*2.500)+" "+f(14*k)+"t"+f(-u)+" "+f(9*k)+"t"+f(-u*.8)+" "+f(-7*k)+"t"+f(u)+" "+f(-2*k)+'" stroke="#8AA35C" stroke-width="'+f(1.500*k+.2)+'"/>';}
    }
  }
  if(o.lights){
    var p2=R()*6,w2=s.map(function(p,i){var w=Math.sin(i/(small?19:31)+p2)*(small?11:28*k)*(o.flat?.45:1);return o.flat?[p[0],p[1]+w+4*k]:[p[0]+w,p[1]+3]});
    path(w2,"#35513A",1.500*k+.3);
    for(i=6,n=0;i<w2.length-3;i+=(small?9:12*Math.max(1,k)),n++){var x=w2[i|0],c1=o.lights[n%o.lights.length],r=small?2.300:5*k;
      on(x[1]).bulbs+='<g class="pwk-b" style="animation-delay:-'+f((n*7%23)/5)+'s" transform="translate('+f(x[0])+" "+f(x[1])+") rotate("+f(-38+R()*76)+')"><circle cy="'+f(r*1.500)+'" r="'+f(r*3)+'" fill="'+c1+'" opacity=".2"/><rect x="'+f(-r*.5)+'" y="'+f(-r*.5)+'" width="'+f(r)+'" height="'+f(r)+'" fill="#35513A"/><path d="M0 '+f(r*.2)+"C"+f(r*1.400)+" "+f(r*.4)+" "+f(r)+" "+f(r*2.200)+" 0 "+f(r*3)+"C"+f(-r)+" "+f(r*2.200)+" "+f(-r*1.400)+" "+f(r*.4)+" 0 "+f(r*.2)+'z" fill="'+c1+'"/><ellipse cx="'+f(-r*.3)+'" cy="'+f(r*1.200)+'" rx="'+f(r*.22)+'" ry="'+f(r*.55)+'" fill="#fff" opacity=".75"/></g>';}
    var n;
  }
  return s;
}
var PUT={}; /* what each season hangs in the fixed places (garland and corners), written there with the Christmas names */
function hang(L,name,x,y,z,a,split){
  if(!name)return;name=PUT[name]||name;
  (y<split?L.front:L.back).orn+='<g transform="translate('+f(x)+" "+f(y)+") rotate("+f(a||0)+") scale("+f(z*100)/100+')">'+ART[name].replace(' id="hl"',"")+"</g>";
}
/* the ivy that climbs down one side */
function side(L,sd,g,cfg,seed,from){
  var R=rng(seed),small=g.small,k=g.k,X=function(d){return small?(sd<0?g.left-d:g.right+d):(sd<0?d:g.w-d)};
  var hi=small?g.margin-5:g.margin-Math.max(26*k,g.margin*.5-10),hi=small?hi:Math.min(hi,150),lo=small?5:Math.min(26,g.margin*.2),pts=[from],y=from[1]+(small?40:70*k);
  pts.push([X(lo+(hi-lo)*(sd<0?.75:.5)),y]);var dir=sd<0?-1:1;
  while(y<g.bottom){
    y+=(small?62:112)*(.75+R()*.75)*(small?1:Math.max(.7,k*.9));
    pts.push([X(lo+(hi-lo)*(dir>0?.64+R()*.36:R()*.38)),Math.min(y,g.bottom)]);if(R()<.82)dir=-dir;
  }
  var s=strand(L,pts,k,R,{small:small,split:g.split,lights:cfg.lights});
  if(!cfg.art.length)return;
  var a=sd<0?0:cfg.art.length>>1,z=small?.54:1.250*k,next=from[1]+(small?52:150*k);
  for(var i=0;i<s.length;i++)if(s[i][1]>next&&s[i][1]<g.bottom-55*z){
    var x=s[i][0];
    if(small)x=sd<0?Math.max(11,Math.min(g.left-5,x)):Math.min(g.w-11,Math.max(g.right+5,x));
    else x=sd<0?Math.max(25*z,Math.min(g.left-26*z,x)):Math.min(g.w-25*z,Math.max(g.right+26*z,x));
    hang(L,cfg.art[a%cfg.art.length],x,s[i][1],z,-9+R()*18,g.split);a++;next=s[i][1]+(small?84:165*k)*(.8+R()*.5);}
}
/* a garland that hangs in n curves between two points */
function swags(a,b,n,sag,R){
  var p=[a];for(var i=0;i<n;i++){var x0=a[0]+(b[0]-a[0])*i/n,x1=a[0]+(b[0]-a[0])*(i+1)/n,y0=a[1]+(b[1]-a[1])*i/n,y1=a[1]+(b[1]-a[1])*(i+1)/n,m=sag*(.85+R()*.3);
    p.push([x0+(x1-x0)*.25,y0+(y1-y0)*.25+m*.8],[(x0+x1)/2,(y0+y1)/2+m],[x0+(x1-x0)*.75,y0+(y1-y0)*.75+m*.8],[x1,y1]);}
  return p;
}
function layer(cls,W,H,l,defs){
  var b=document.querySelector("."+cls);
  if(!b){b=document.createElement("div");b.className="vines "+cls;b.setAttribute("aria-hidden","true");document.body.appendChild(b)}
  b.innerHTML='<svg xmlns="'+NS+'" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+" "+H+'">'+(defs||"")+'<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+l.stem+"</g>"+l.leaves+l.bulbs+l.orn+"</svg>";
}
var last="";
function draw(){
  var hero=document.querySelector(".hero"),wrap=document.querySelector(".wrap"),logo=document.querySelector(".brand img"),name=document.querySelector(".brand span");if(!hero||!wrap||!logo)return;
  var W=document.documentElement.clientWidth,H=wrap.offsetHeight,key=W+"x"+H;
  if(key===last)return;last=key;
  var h=hero.getBoundingClientRect(),sy=window.scrollY,small=W<900,top=h.top+sy,cfg=SEASONS[season(new Date())];PUT=cfg.put||{};
  var left=small?Math.max(document.querySelector("main .card").getBoundingClientRect().left,h.left):h.left;
  var g={w:W,left:left,right:W-left,margin:left,small:small,bottom:H-6,split:top+h.height-4,k:small?.36:Math.min(1.300,Math.max(.62,left/165))},k=g.k,R=rng(1225);
  var mk=function(){return{stem:"",leaves:"",bulbs:"",orn:""}},L={front:mk(),back:mk()};
  /* corners, just above the main picture */
  var cy=top-(small?8:20),off=small?left-12:left-Math.min(left*.42,135),A=[left-off,cy],B=[W-left+off,cy];
  var o={small:small,split:g.split,lights:cfg.lights,flat:true};
  if(!small){ /* ivy that leaves the window on both sides */
    strand(L,[[A[0]+20,A[1]+8],[A[0]-36*k,A[1]-34*k],[A[0]*.4,A[1]-52*k],[-40,A[1]-112*k]],k,R,o);
    strand(L,[[B[0]-20,B[1]+8],[B[0]+34*k,B[1]-22*k],[W-(W-B[0])*.4,B[1]-64*k],[W+40,B[1]-88*k]],k,R,o);
    /* and a garland at the top, next to the title */
    var t0=name.getBoundingClientRect().right+70,t1=W-left+Math.min(off,96)*.3;
    if(t1-t0>260){
      var m=t1-t0>560?3:2,ks=k*.72,q=strand(L,swags([t0,-14],[t1,-14],m,44,R),ks,R,o);
      if(cfg.big)for(var e=0;e<m;e++){var mx=t0+(t1-t0)*(e+.5)/m;hang(L,cfg.big[e%2],mx,26,1.500*Math.max(.8,k*.85),e%2?3:-6,g.split);}
    }
  }
  side(L,-1,g,cfg,2412,A);side(L,1,g,cfg,77,B);
  /* garland under the logo and the title */
  var ns=small?2:4;
  strand(L,swags(A,B,ns,small?13:28,R),small?.4:k*.6,R,{small:small,split:g.split,lights:cfg.lights,flat:true,dense:small?.8:.75});
  var gx=function(t){return A[0]+(B[0]-A[0])*t};
  if(cfg.bow){
    if(small){
      hang(L,"ballRed",gx(.25),cy+12,.62,0,g.split);hang(L,"ballGold",gx(.75),cy+12,.62,0,g.split);
      hang(L,"holly",A[0]+3,cy-4,.8,-8,g.split);hang(L,"holly",B[0]-3,cy-4,.8,8,g.split);
      hang(L,cfg.bow,gx(.5),cy-9,1.050,0,g.split);
    }else{
      var Z=Math.max(.95,k*1.250),z=Z*.68;
      hang(L,"sock",gx(.125),cy+28,z*1.050,-5,g.split);hang(L,"ballGold",gx(.375),cy+30,z,0,g.split);hang(L,"ballRed",gx(.625),cy+30,z,0,g.split);hang(L,"sock",gx(.875),cy+28,z*1.050,6,g.split);
      hang(L,"mistle",gx(.25),cy,z*1.150,0,g.split);hang(L,"mistle",gx(.75),cy,z*1.150,0,g.split);
      /* big corner bunches */
      [[A,-1],[B,1]].forEach(function(c){var x=c[0][0],y=c[0][1],s=c[1];
        hang(L,"sock",x+s*36*k,y+2,Z*.88*1.450,s*9,g.split);hang(L,s<0?"ballRed":"ballBlue",x-s*32*k,y+14,Z*.88*1.200,0,g.split);hang(L,"mistle",x+s*62*k,y-46*k,Z*.88*1.250,s*8,g.split);
        hang(L,"holly",x,y-12*k,Z*.88*1.600,0,g.split);});
      hang(L,cfg.bow,gx(.5),cy-13,z*1.600,0,g.split);
    }
  }
  var defs='<defs><g id="pwk-leaf">'+LEAF+"</g></defs>";
  layer("vines-back",W,H,L.back,defs);layer("vines-front",W,Math.ceil(g.split)+170,L.front);
  /* a twig that underlines each section title */
  [].forEach.call(document.querySelectorAll(".sec-head h2"),function(t,n){
    var r=document.createRange();r.selectNode(t.firstChild);
    var tw=r.getBoundingClientRect().width,q=t.querySelector(".twig"),l={front:mk(),back:mk()},T=rng(31+n*17),tk=small?.36:.56,mid=small?16:25,p=[[-5,mid+2]],c=Math.max(3,Math.round(tw/(small?46:74)));
    for(var i=1;i<c;i++)p.push([tw*i/c,mid+(i%2?-1:1)*(small?1.600:2.600)*(.6+T()*.7)]);p.push([tw+(small?7:12),mid-(small?3:5)]);
    strand(l,p,tk,T,{small:small,split:1e9,plain:true,under:true,flat:true,lights:cfg.lights,dense:small?.85:.8});
    var tr=cfg.twig||[],m=tr.length?Math.max(2,Math.round(tw/(small?82:120))):0;
    for(i=0;i<m;i++)hang(l,tr[(i+n*3)%tr.length],tw*(i+.5)/m+(T()-.5)*10,mid+1,small?.4:.6,-7+T()*14,1e9);
    if(!q){q=document.createElementNS(NS,"svg");q.setAttribute("class","twig");q.setAttribute("aria-hidden","true");t.appendChild(q)}
    q.setAttribute("width",f(tw));q.innerHTML='<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+l.front.stem+"</g>"+l.front.leaves+l.front.bulbs+l.front.orn;
  });
  /* the hat on the logo */
  var hat=document.querySelector(".pwk-hat");
  if(cfg.hat&&!hat){hat=document.createElementNS(NS,"svg");hat.setAttribute("class","pwk-hat");hat.setAttribute("viewBox","-24 3 52 42");hat.setAttribute("aria-hidden","true");
    hat.innerHTML=ART[cfg.hat].replace(/^<path[^>]*>/,"");document.querySelector(".brand").appendChild(hat);}
}
function start(){draw();if(window.ResizeObserver)new ResizeObserver(draw).observe(document.querySelector(".wrap"));addEventListener("resize",draw);addEventListener("load",draw);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){last="";draw()})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
