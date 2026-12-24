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
 holly:'<g fill="#2F7A4C" stroke="#1D5034"><path id="hl" d="M0 8C5 4 5 8 9 5c1 4 5 3 5 7 4 0 5 4 9 5-5 1-5 5-9 4-1 3-5 1-7 3-1-4-6-3-6-7-2-1-1-6-1-9z"/><path d="M0 8C-5 4-5 8-9 5c-1 4-5 3-5 7-4 0-5 4-9 5 5 1 5 5 9 4 1 3 5 1 7 3 1-4 6-3 6-7 2-1 1-6 1-9z"/></g><g fill="#CC332E"><circle cx="-4" cy="9" r="4.200"/><circle cx="4" cy="8" r="4.200"/><circle cx="0" cy="14.500" r="4.200"/></g><g fill="#fff" opacity=".7"><circle cx="-5" cy="7.500" r="1.100"/><circle cx="3" cy="6.500" r="1.100"/><circle cx="-1" cy="13" r="1.100"/></g>'
};
var SEASONS={
 plain:{art:[],lights:false},
 christmas:{art:["ballRed","hat","ballGold","angel","holly","cane","ballBlue","star","bell","ginger","ballGreen","bow","sock","flake"],lights:["#FFC93C","#F0563F","#5FB36A","#58A6E0","#F58CB4"]}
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
function vine(side,g,cfg,seed){
  var R=rng(seed),small=g.small,k=small?.36:Math.min(1,Math.max(.62,g.margin/170));
  /* x is measured from the edge of the content: + is out towards the edge of the window */
  var X=function(d){return side<0?g.left-d:g.right+d};
  var out=small?g.margin-5:Math.min(g.margin-26*k,165),inn=small?5:-16;
  var y=g.top+(side<0?.16:.3)*g.heroH,pts=[[X(-90*k-20),y-14*k],[X(-34*k),y+10*k],[X(out*.45),y+44*k]];
  y+=44*k;var dir=side<0?1:-1,d=out*.45;
  while(y<g.bottom){
    y+=(small?62:104)*(.75+R()*.75)*(small?1:k);
    d=inn+(out-inn)*(dir>0?.62+R()*.38:.05+R()*.42);if(R()<.8)dir=-dir;
    pts.push([X(d),Math.min(y,g.bottom)]);
  }
  var s=sample(pts),stem="",leaves="",wire="",bulbs="",orn="";
  stem+='<path d="'+line(s,2)+'" stroke="#5B4630" stroke-width="'+f(5.200*k+.3)+'"/><path d="'+line(s,2)+'" stroke="#7C8F4E" stroke-width="'+f(2.300*k)+'"/>';
  /* second, thinner stem that twists around the first */
  var ph=R()*6,tw=s.map(function(p,i){var w=Math.sin(i/(small?11:17)+ph)*13*k;return[p[0]+w,p[1]+Math.cos(i/23)*3*k]});
  stem+='<path d="'+line(tw,2)+'" stroke="#6F8A48" stroke-width="'+f(2.100*k+.2)+'"/>';
  function leaf(x,y,a,z){leaves+='<use href="#pwk-leaf" fill="'+GREENS[R()*GREENS.length|0]+'" transform="translate('+f(x)+" "+f(y)+") rotate("+f(a)+") scale("+f(z*100)/100+')"/>'}
  var step=small?4.4:5.6;
  for(var i=3;i<s.length-2;i+=step*(.6+R()*.9)){
    var j=i|0,p=(R()<.55?s:tw)[j],q=s[Math.min(j+2,s.length-1)],o=s[Math.max(j-2,0)],an=Math.atan2(q[1]-o[1],q[0]-o[0])*180/Math.PI,sd=R()<.5?1:-1;
    leaf(p[0],p[1],an+90+sd*(48+R()*75),k*(.62+R()*.62));
    if(R()<(small?.05:.075)){ /* side shoot with small leaves, or a curl */
      var L=(34+R()*46)*k,b=(an+sd*(50+R()*40))*Math.PI/180,ex=p[0]+Math.cos(b)*L,ey=p[1]+Math.sin(b)*L+12*k;
      if(R()<.5){stem+='<path d="M'+f(p[0])+" "+f(p[1])+"Q"+f(p[0]+Math.cos(b)*L*.6)+" "+f(p[1]+Math.sin(b)*L*.3)+" "+f(ex)+" "+f(ey)+'" stroke="#6F8A48" stroke-width="'+f(1.900*k+.2)+'"/>';
        for(var h=.4;h<=1.01;h+=.3)leaf(p[0]+(ex-p[0])*h,p[1]+(ey-p[1])*h,R()*120+120,k*(.45+R()*.3));}
      else{var c=9*k*sd;stem+='<path d="M'+f(p[0])+" "+f(p[1])+"q"+f(c*2)+" "+f(4*k)+" "+f(c*2.500)+" "+f(14*k)+"t"+f(-c)+" "+f(9*k)+"t"+f(-c*.8)+" "+f(-7*k)+"t"+f(c)+" "+f(-2*k)+'" stroke="#8AA35C" stroke-width="'+f(1.500*k+.2)+'"/>';}
    }
  }
  if(cfg.lights){
    var p2=R()*6,w2=s.map(function(p,i){return[p[0]+Math.sin(i/(small?19:31)+p2)*(small?11:30*k),p[1]+3]}).slice(14);
    wire='<path d="'+line(w2,2)+'" stroke="#35513A" stroke-width="'+f(1.500*k+.3)+'"/>';
    var gap=small?9:12,n=0;
    for(i=6;i<w2.length;i+=gap){var c1=cfg.lights[n%cfg.lights.length],bx=w2[i],r=(small?2.300:5.200*k);
      bulbs+='<g class="pwk-b" style="animation-delay:-'+f((n*7%23)/5)+'s" transform="translate('+f(bx[0])+" "+f(bx[1])+") rotate("+f(-38+R()*76)+')"><circle cy="'+f(r*1.500)+'" r="'+f(r*3)+'" fill="'+c1+'" opacity=".2"/><rect x="'+f(-r*.5)+'" y="'+f(-r*.5)+'" width="'+f(r)+'" height="'+f(r)+'" fill="#35513A"/><path d="M0 '+f(r*.2)+"C"+f(r*1.400)+" "+f(r*.4)+" "+f(r)+" "+f(r*2.200)+" 0 "+f(r*3)+"C"+f(-r)+" "+f(r*2.200)+" "+f(-r*1.400)+" "+f(r*.4)+" 0 "+f(r*.2)+'z" fill="'+c1+'"/><ellipse cx="'+f(-r*.3)+'" cy="'+f(r*1.200)+'" rx="'+f(r*.22)+'" ry="'+f(r*.55)+'" fill="#fff" opacity=".75"/></g>';n++}
  }
  if(cfg.art.length){
    var a=(side<0?0:cfg.art.length>>1),dist=small?84:158*k,next=y0(s)+(small?34:120*k),z=small?.54:1.280*k;
    for(i=0;i<s.length;i++)if(s[i][1]>next&&s[i][1]<g.bottom-55*z){
      var ox=s[i][0];
      if(!small){var lim=g.margin-24*z;ox=side<0?Math.max(g.left-lim,Math.min(g.left-22*z,ox)):Math.min(g.right+lim,Math.max(g.right+22*z,ox));}
      else ox=side<0?Math.max(11,Math.min(g.left-4,ox)):Math.min(g.w-11,Math.max(g.right+4,ox));
      orn+='<g transform="translate('+f(ox)+" "+f(s[i][1])+") rotate("+f(-9+R()*18)+") scale("+f(z*100)/100+')">'+ART[cfg.art[a%cfg.art.length]].replace(' id="hl"',"")+"</g>";
      a++;next=s[i][1]+dist*(.8+R()*.5);}
  }
  return '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+stem+"</g>"+leaves+'<g fill="none">'+wire+"</g>"+bulbs+orn;
}
function y0(s){return s[0][1]}
var box,last="";
function draw(){
  var hero=document.querySelector(".hero"),wrap=document.querySelector(".wrap");if(!hero||!wrap)return;
  var W=document.documentElement.clientWidth,H=wrap.offsetHeight,h=hero.getBoundingClientRect(),key=W+"x"+H;
  if(key===last)return;last=key;
  var main=document.querySelector("main .card").getBoundingClientRect(),small=W<900;
  var left=small?Math.max(main.left,h.left):h.left,g={w:W,left:left,right:W-left,margin:left,top:h.top+scrollY,heroH:h.height,bottom:H-6,small:small};
  if(!box){box=document.createElement("div");box.className="vines";box.setAttribute("aria-hidden","true");document.body.insertBefore(box,document.body.firstChild)}
  var cfg=SEASONS[season(new Date())];
  box.innerHTML='<svg xmlns="'+NS+'" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+" "+H+'"><defs><g id="pwk-leaf">'+LEAF+"</g></defs>"+vine(-1,g,cfg,2412)+vine(1,g,cfg,77)+"</svg>";
}
function start(){draw();if(window.ResizeObserver)new ResizeObserver(draw).observe(document.querySelector(".wrap"));addEventListener("resize",draw);addEventListener("load",draw)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
