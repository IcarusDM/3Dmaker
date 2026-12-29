var ua={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Rh=([r,e,t])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",r);return Object.keys(e).forEach(i=>{e[i]!=null&&n.setAttribute(i,String(e[i]))}),t?.length&&t.forEach(i=>{let s=Rh(i);n.appendChild(s)}),n},Ph=(r,e={})=>{let n={...ua,...e};return Rh(["svg",n,r])};var Ih=(...r)=>{let e=new Set;for(let t of r)if(typeof t=="string")for(let n of t.split(/\s+/))n&&e.add(n);return[...e].join(" ")};var Xc=r=>{if(r==null||typeof r!="object")return!1;for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&r[e]!=null)return!0;return!1};var Lh=r=>{let e="",t=!1;for(let n of r){if(n==="-"||n==="_"||n<=" "){t=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=t?n.toUpperCase():n,t=!1}return e};var Dh=r=>{let e=Lh(r);return e.charAt(0).toUpperCase()+e.slice(1)};var ex=r=>Array.from(r.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),Uh=r=>typeof r=="string"?r.split(" ").filter(Boolean):!r||!r.class?[]:r.class&&typeof r.class=="string"?r.class.split(" ").filter(Boolean):r.class&&Array.isArray(r.class)?r.class.filter(Boolean):[],Yc=(r,{nameAttr:e,icons:t,attrs:n})=>{let i=r.getAttribute(e);if(i==null)return;let s=Dh(i),o=t[s];if(!o)return console.warn(`${r.outerHTML} icon name was not found in the provided icons object.`);let a=ex(r),l=Xc(a)||Xc(n)?{}:{"aria-hidden":"true"},c={...ua,"data-lucide":i,...l,...n,...a},u=Uh(a),f=Uh(n),d=Ih("lucide",`lucide-${i}`,...u,...f);d&&Object.assign(c,{class:d});let h=Ph(o,c);return r.parentNode?.replaceChild(h,r)};var Kc=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];var Zc=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];var fa=[["path",{d:"M12 10V8"}],["path",{d:"M12 16v-2"}],["path",{d:"M12 22v-2"}],["path",{d:"M12 4V2"}],["path",{d:"M16 12h6"}],["path",{d:"m19 15-3-3 3-3"}],["path",{d:"M2 12h6"}],["path",{d:"m5 15 3-3-3-3"}]];var jc=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];var Jc=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];var $c=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var Qc=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var eu=[["path",{d:"m6 9 6 6 6-6"}]];var tu=[["path",{d:"m9 18 6-6-6-6"}]];var nu=[["path",{d:"m12.296 3.464 3.02 3.956"}],["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"m6.18 5.276 3.1 3.899"}]];var ru=[["path",{d:"m17 15-5.5 5.5L9 18"}],["path",{d:"M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327"}]];var iu=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];var su=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var ou=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];var au=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var da=[["path",{d:"M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m5 16-3 3 3 3"}],["path",{d:"m9 22 3-3-3-3"}]];var lu=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M9 15h6"}],["path",{d:"M12 18v-6"}]];var cu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];var uu=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];var fu=[["circle",{cx:"9",cy:"12",r:"1"}],["circle",{cx:"9",cy:"5",r:"1"}],["circle",{cx:"9",cy:"19",r:"1"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"15",cy:"5",r:"1"}],["circle",{cx:"15",cy:"19",r:"1"}]];var du=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]];var ha=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var hu=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}],["path",{d:"M14 4h7"}],["path",{d:"M14 9h7"}],["path",{d:"M14 15h7"}],["path",{d:"M14 20h7"}]];var pu=[["path",{d:"m16 6 4 14"}],["path",{d:"M12 6v14"}],["path",{d:"M8 8v12"}],["path",{d:"M4 4v16"}]];var mu=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var gu=[["path",{d:"M5 12h14"}]];var xu=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]];var pa=[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]];var yu=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];var _u=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];var vu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}],["path",{d:"m8 9 3 3-3 3"}]];var Mu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}],["path",{d:"m10 15-3-3 3-3"}]];var ma=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M9 21V9"}]];var Su=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var bu=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var wu=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Tu=[["rect",{x:"2",y:"5",width:"20",height:"14",rx:"2"}]];var Au=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];var Eu=[["path",{d:"m2 9 3-3 3 3"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6"}],["path",{d:"m22 15-3 3-3-3"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10"}]];var Cu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var Ru=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];var Pu=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var Iu=[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M8.12 8.12 12 12"}],["path",{d:"M20 4 8.12 15.88"}],["circle",{cx:"6",cy:"18",r:"3"}],["path",{d:"M14.8 14.8 20 20"}]];var Lu=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];var Du=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];var Uu=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];var Fu=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var ga=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];var Nu=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var Ou=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];var xa=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];var Bu=[["path",{d:"M12 4v16"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}],["path",{d:"M9 20h6"}]];var ku=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];var zu=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];var Vu=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];var Hu=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];var Gu=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];var ya=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];var Wu=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];var qu=({icons:r={},nameAttr:e="data-lucide",attrs:t={},root:n=document,inTemplates:i}={})=>{if(!Object.values(r).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${e}]`)).forEach(o=>Yc(o,{nameAttr:e,icons:r,attrs:t})),i&&Array.from(n.querySelectorAll("template")).forEach(a=>qu({icons:r,nameAttr:e,attrs:t,root:a.content,inTemplates:i})),e==="data-lucide"){let o=n.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(a=>Yc(a,{nameAttr:"icon-name",icons:r,attrs:t})))}};var Mp=0,Ff=1,Sp=2;var Nf=1,bp=2,lr=3,Bn=0,Ht=1,Ut=2,Tr=0,ai=1,Of=2,Bf=3,kf=4,wp=5,Or=100,Tp=101,Ap=102,Ep=103,Cp=104,Rp=200,Pp=201,Ip=202,Lp=203,Ya=204,Ka=205,Dp=206,Up=207,Fp=208,Np=209,Op=210,Bp=211,kp=212,zp=213,Vp=214,vl=0,Ml=1,Sl=2,li=3,bl=4,wl=5,Tl=6,Al=7,zf=0,Hp=1,Gp=2,Ar=0,Wp=1,qp=2,Xp=3,Yp=4,Kp=5,Zp=6,jp=7,bf="attached",Jp="detached",Vf=300,bi=301,wi=302,El=303,Cl=304,Vo=306,er=1e3,$n=1001,os=1002,Zt=1003,Rl=1004;var Ti=1005;var sn=1006,Ss=1007;var Hn=1008;var Gn=1009,Hf=1010,Gf=1011,bs=1012,Pl=1013,Gr=1014,Rn=1015,ws=1016,Il=1017,Ll=1018,Ts=1020,Wf=35902,qf=35899,Xf=1021,Yf=1022,Mn=1023,as=1026,As=1027,Dl=1028,Ul=1029,Kf=1030,Fl=1031;var Nl=1033,Ho=33776,Go=33777,Wo=33778,qo=33779,Ol=35840,Bl=35841,kl=35842,zl=35843,Vl=36196,Hl=37492,Gl=37496,Wl=37808,ql=37809,Xl=37810,Yl=37811,Kl=37812,Zl=37813,jl=37814,Jl=37815,$l=37816,Ql=37817,ec=37818,tc=37819,nc=37820,rc=37821,ic=36492,sc=36494,oc=36495,ac=36283,lc=36284,cc=36285,uc=36286,$p=2200,Qp=2201,em=2202,ci=2300,ui=2301,Xa=2302,ii=2400,si=2401,ao=2402,fc=2500,tm=2501,Zf=0,Xo=1,Es=2,nm=3200,rm=3201;var jf=0,im=1,Er="",Nt="srgb",jt="srgb-linear",lo="linear",xt="srgb";var ri=7680;var wf=519,sm=512,om=513,am=514,Jf=515,lm=516,cm=517,um=518,fm=519,Za=35044;var $f="300 es",On=2e3,co=2001;var tr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fh=1234567,ro=Math.PI/180,fi=180/Math.PI;function Cn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[r&255]+$t[r>>8&255]+$t[r>>16&255]+$t[r>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function tt(r,e,t){return Math.max(e,Math.min(t,r))}function Qf(r,e){return(r%e+e)%e}function tx(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function nx(r,e,t){return r!==e?(t-r)/(e-r):0}function io(r,e,t){return(1-t)*r+t*e}function rx(r,e,t,n){return io(r,e,1-Math.exp(-t*n))}function ix(r,e=1){return e-Math.abs(Qf(r,e*2)-e)}function sx(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function ox(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function ax(r,e){return r+Math.floor(Math.random()*(e-r+1))}function lx(r,e){return r+Math.random()*(e-r)}function cx(r){return r*(.5-Math.random())}function ux(r){r!==void 0&&(Fh=r);let e=Fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fx(r){return r*ro}function dx(r){return r*fi}function hx(r){return(r&r-1)===0&&r!==0}function px(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function mx(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function gx(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),d=o((e-n)/2),h=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*u,l*f,l*d,a*c);break;case"YZY":r.set(l*d,a*u,l*f,a*c);break;case"ZXZ":r.set(l*f,l*d,a*u,a*c);break;case"XZX":r.set(a*u,l*g,l*h,a*c);break;case"YXY":r.set(l*h,a*u,l*g,a*c);break;case"ZYZ":r.set(l*g,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Nn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function gt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ed={DEG2RAD:ro,RAD2DEG:fi,generateUUID:Cn,clamp:tt,euclideanModulo:Qf,mapLinear:tx,inverseLerp:nx,lerp:io,damp:rx,pingpong:ix,smoothstep:sx,smootherstep:ox,randInt:ax,randFloat:lx,randFloatSpread:cx,seededRandom:ux,degToRad:fx,radToDeg:dx,isPowerOfTwo:hx,ceilPowerOfTwo:px,floorPowerOfTwo:mx,setQuaternionFromProperEuler:gx,normalize:gt,denormalize:Nn},be=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],d=s[o+0],h=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==d||c!==h||u!==g){let m=1-a,p=l*d+c*h+u*g+f*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let E=Math.sqrt(_),A=Math.atan2(E,p*M);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}let y=a*M;if(l=l*m+d*y,c=c*m+h*y,u=u*m+g*y,f=f*m+x*y,m===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=E,c*=E,u*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=s[o],d=s[o+1],h=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*h-c*d,e[t+1]=l*g+u*d+c*f-a*h,e[t+2]=c*g+u*h+a*d-l*f,e[t+3]=u*g-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(s/2),d=l(n/2),h=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"YZX":this._x=d*u*f+c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f-d*h*g;break;case"XZY":this._x=d*u*f-c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-i)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-i)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*i+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=i+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xu.copy(this).projectOnVector(e),this.sub(Xu)}reflect(e){return this.sub(Xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xu=new O,Nh=new rn,Qe=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],g=n[8],x=i[0],m=i[3],p=i[6],M=i[1],_=i[4],y=i[7],E=i[2],A=i[5],I=i[8];return s[0]=o*x+a*M+l*E,s[3]=o*m+a*_+l*A,s[6]=o*p+a*y+l*I,s[1]=c*x+u*M+f*E,s[4]=c*m+u*_+f*A,s[7]=c*p+u*y+f*I,s[2]=d*x+h*M+g*E,s[5]=d*m+h*_+g*A,s[8]=d*p+h*y+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,g=t*f+n*d+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(i*c-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(u*t-i*l)*x,e[5]=(i*s-a*t)*x,e[6]=h*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yu.makeScale(e,t)),this}rotate(e){return this.premultiply(Yu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yu=new Qe;function td(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ls(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function dm(){let r=ls("canvas");return r.style.display="block",r}var Oh={};function cs(r){r in Oh||(Oh[r]=!0,console.warn(r))}function hm(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Bh=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kh=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xx(){let r={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===xt&&(i.r=_r(i.r),i.g=_r(i.g),i.b=_r(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Er?lo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return cs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return cs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[jt]:{primaries:e,whitePoint:n,transfer:lo,toXYZ:Bh,fromXYZ:kh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Bh,fromXYZ:kh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),r}var at=xx();function _r(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ss(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var qi,ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qi===void 0&&(qi=ls("canvas")),qi.width=e.width,qi.height=e.height;let i=qi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=_r(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_r(t[n]/255)*255):t[n]=_r(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yx=0,us=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ku(i[o].image)):s.push(Ku(i[o]))}else s=Ku(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ku(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ja.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _x=0,Zu=new O,Xt=class r extends tr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=$n,i=$n,s=sn,o=Hn,a=Mn,l=Gn,c=r.DEFAULT_ANISOTROPY,u=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=Cn(),this.name="",this.source=new us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zu).x}get height(){return this.source.getSize(Zu).y}get depth(){return this.source.getSize(Zu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case os:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case os:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Vf;Xt.DEFAULT_ANISOTROPY=1;var dt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(h+1)/2,E=(p+1)/2,A=(u+d)/4,I=(f+x)/4,U=(g+m)/4;return _>y&&_>E?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=A/n,s=I/n):y>E?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=A/i,s=U/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=I/s,i=U/s),this.set(n,i,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-x)/M,this.z=(d-u)/M,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends tr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Xt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new us(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nr=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uo=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rt=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Dn):Dn.fromBufferAttribute(s,o),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),va.subVectors(this.max,Ks),Xi.subVectors(e.a,Ks),Yi.subVectors(e.b,Ks),Ki.subVectors(e.c,Ks),Pr.subVectors(Yi,Xi),Ir.subVectors(Ki,Yi),Qr.subVectors(Xi,Ki);let t=[0,-Pr.z,Pr.y,0,-Ir.z,Ir.y,0,-Qr.z,Qr.y,Pr.z,0,-Pr.x,Ir.z,0,-Ir.x,Qr.z,0,-Qr.x,-Pr.y,Pr.x,0,-Ir.y,Ir.x,0,-Qr.y,Qr.x,0];return!ju(t,Xi,Yi,Ki,va)||(t=[1,0,0,0,1,0,0,0,1],!ju(t,Xi,Yi,Ki,va))?!1:(Ma.crossVectors(Pr,Ir),t=[Ma.x,Ma.y,Ma.z],ju(t,Xi,Yi,Ki,va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hr=[new O,new O,new O,new O,new O,new O,new O,new O],Dn=new O,_a=new Rt,Xi=new O,Yi=new O,Ki=new O,Pr=new O,Ir=new O,Qr=new O,Ks=new O,va=new O,Ma=new O,ei=new O;function ju(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ei.fromArray(r,s);let a=i.x*Math.abs(ei.x)+i.y*Math.abs(ei.y)+i.z*Math.abs(ei.z),l=e.dot(ei),c=t.dot(ei),u=n.dot(ei);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var vx=new Rt,Zs=new O,Ju=new O,cn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vx.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Zs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(Ju)),this.expandByPoint(Zs.copy(e.center).sub(Ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pr=new O,$u=new O,Sa=new O,Lr=new O,Qu=new O,ba=new O,ef=new O,di=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pr.copy(this.origin).addScaledVector(this.direction,t),pr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$u.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),Lr.copy(this.origin).sub($u);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Sa),a=Lr.dot(this.direction),l=-Lr.dot(Sa),c=Lr.lengthSq(),u=Math.abs(1-o*o),f,d,h,g;if(u>0)if(f=o*l-a,d=o*a-l,g=s*u,f>=0)if(d>=-g)if(d<=g){let x=1/u;f*=x,d*=x,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy($u).addScaledVector(Sa,d),h}intersectSphere(e,t){pr.subVectors(e.center,this.origin);let n=pr.dot(this.direction),i=pr.dot(pr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,pr)!==null}intersectTriangle(e,t,n,i,s){Qu.subVectors(t,e),ba.subVectors(n,e),ef.crossVectors(Qu,ba);let o=this.direction.dot(ef),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Lr.subVectors(this.origin,e);let l=a*this.direction.dot(ba.crossVectors(Lr,ba));if(l<0)return null;let c=a*this.direction.dot(Qu.cross(Lr));if(c<0||l+c>o)return null;let u=-a*Lr.dot(ef);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class r{constructor(e,t,n,i,s,o,a,l,c,u,f,d,h,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,f,d,h,g,x,m)}set(e,t,n,i,s,o,a,l,c,u,f,d,h,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Zi.setFromMatrixColumn(e,0).length(),s=1/Zi.setFromMatrixColumn(e,1).length(),o=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,h=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+h*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,h=l*f,g=c*u,x=c*f;t[0]=d+x*a,t[4]=g*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,h=l*f,g=c*u,x=c*f;t[0]=d-x*a,t[4]=-o*f,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,h=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=g*c-h,t[8]=d*c+x,t[1]=l*f,t[5]=x*c+d,t[9]=h*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,h=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*f,t[8]=g*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+g,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*l,h=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+x,t[5]=o*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=a*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mx,e,Sx)}lookAt(e,t,n){let i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Dr.crossVectors(n,xn),Dr.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Dr.crossVectors(n,xn)),Dr.normalize(),wa.crossVectors(xn,Dr),i[0]=Dr.x,i[4]=wa.x,i[8]=xn.x,i[1]=Dr.y,i[5]=wa.y,i[9]=xn.y,i[2]=Dr.z,i[6]=wa.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],_=n[7],y=n[11],E=n[15],A=i[0],I=i[4],U=i[8],v=i[12],w=i[1],D=i[5],P=i[9],T=i[13],N=i[2],z=i[6],S=i[10],F=i[14],C=i[3],k=i[7],H=i[11],Y=i[15];return s[0]=o*A+a*w+l*N+c*C,s[4]=o*I+a*D+l*z+c*k,s[8]=o*U+a*P+l*S+c*H,s[12]=o*v+a*T+l*F+c*Y,s[1]=u*A+f*w+d*N+h*C,s[5]=u*I+f*D+d*z+h*k,s[9]=u*U+f*P+d*S+h*H,s[13]=u*v+f*T+d*F+h*Y,s[2]=g*A+x*w+m*N+p*C,s[6]=g*I+x*D+m*z+p*k,s[10]=g*U+x*P+m*S+p*H,s[14]=g*v+x*T+m*F+p*Y,s[3]=M*A+_*w+y*N+E*C,s[7]=M*I+_*D+y*z+E*k,s[11]=M*U+_*P+y*S+E*H,s[15]=M*v+_*T+y*F+E*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*f-i*c*f-s*a*d+n*c*d+i*a*h-n*l*h)+x*(+t*l*h-t*c*d+s*o*d-i*o*h+i*c*u-s*l*u)+m*(+t*c*f-t*a*h-s*o*f+n*o*h+s*a*u-n*c*u)+p*(-i*a*u-t*l*f+t*a*d+i*o*f-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=f*m*c-x*d*c+x*l*h-a*m*h-f*l*p+a*d*p,_=g*d*c-u*m*c-g*l*h+o*m*h+u*l*p-o*d*p,y=u*x*c-g*f*c+g*a*h-o*x*h-u*a*p+o*f*p,E=g*f*l-u*x*l-g*a*d+o*x*d+u*a*m-o*f*m,A=t*M+n*_+i*y+s*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return e[0]=M*I,e[1]=(x*d*s-f*m*s-x*i*h+n*m*h+f*i*p-n*d*p)*I,e[2]=(a*m*s-x*l*s+x*i*c-n*m*c-a*i*p+n*l*p)*I,e[3]=(f*l*s-a*d*s-f*i*c+n*d*c+a*i*h-n*l*h)*I,e[4]=_*I,e[5]=(u*m*s-g*d*s+g*i*h-t*m*h-u*i*p+t*d*p)*I,e[6]=(g*l*s-o*m*s-g*i*c+t*m*c+o*i*p-t*l*p)*I,e[7]=(o*d*s-u*l*s+u*i*c-t*d*c-o*i*h+t*l*h)*I,e[8]=y*I,e[9]=(g*f*s-u*x*s-g*n*h+t*x*h+u*n*p-t*f*p)*I,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*p+t*a*p)*I,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*h-t*a*h)*I,e[12]=E*I,e[13]=(u*x*i-g*f*i+g*n*d-t*x*d-u*n*m+t*f*m)*I,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*m-t*a*m)*I,e[15]=(o*f*i-u*a*i+u*n*l-t*f*l-o*n*d+t*a*d)*I,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,g=s*f,x=o*u,m=o*f,p=a*f,M=l*c,_=l*u,y=l*f,E=n.x,A=n.y,I=n.z;return i[0]=(1-(x+p))*E,i[1]=(h+y)*E,i[2]=(g-_)*E,i[3]=0,i[4]=(h-y)*A,i[5]=(1-(d+p))*A,i[6]=(m+M)*A,i[7]=0,i[8]=(g+_)*I,i[9]=(m-M)*I,i[10]=(1-(d+x))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Zi.set(i[0],i[1],i[2]).length(),o=Zi.set(i[4],i[5],i[6]).length(),a=Zi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Un.copy(this);let c=1/s,u=1/o,f=1/a;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=f,Un.elements[9]*=f,Un.elements[10]*=f,t.setFromRotationMatrix(Un),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=On,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===On)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===co)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=On,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-i),d=-(t+e)/(t-e),h=-(n+i)/(n-i),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===On)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===co)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zi=new O,Un=new Je,Mx=new O(0,0,0),Sx=new O(1,1,1),Dr=new O,wa=new O,xn=new O,zh=new Je,Vh=new rn,kn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],d=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bx=0,Hh=new O,ji=new rn,mr=new Je,Ta=new O,js=new O,wx=new O,Tx=new rn,Gh=new O(1,0,0),Wh=new O(0,1,0),qh=new O(0,0,1),Xh={type:"added"},Ax={type:"removed"},Ji={type:"childadded",child:null},tf={type:"childremoved",child:null},ut=class r extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new O,t=new kn,n=new rn,i=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new Qe}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(Gh,e)}rotateY(e){return this.rotateOnAxis(Wh,e)}rotateZ(e){return this.rotateOnAxis(qh,e)}translateOnAxis(e,t){return Hh.copy(e).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gh,e)}translateY(e){return this.translateOnAxis(Wh,e)}translateZ(e){return this.translateOnAxis(qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ta.copy(e):Ta.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mr.lookAt(js,Ta,this.up):mr.lookAt(Ta,js,this.up),this.quaternion.setFromRotationMatrix(mr),i&&(mr.extractRotation(i.matrixWorld),ji.setFromRotationMatrix(mr),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xh),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ax),tf.child=e,this.dispatchEvent(tf),tf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xh),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,wx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Tx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ut.DEFAULT_UP=new O(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new O,gr=new O,nf=new O,xr=new O,$i=new O,Qi=new O,Yh=new O,rf=new O,sf=new O,of=new O,af=new dt,lf=new dt,cf=new dt,Nr=class r{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fn.subVectors(e,t),i.cross(Fn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Fn.subVectors(i,t),gr.subVectors(n,t),nf.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(gr),l=Fn.dot(nf),c=gr.dot(gr),u=gr.dot(nf),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,h=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,xr)===null?!1:xr.x>=0&&xr.y>=0&&xr.x+xr.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,xr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xr.x),l.addScaledVector(o,xr.y),l.addScaledVector(a,xr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return af.setScalar(0),lf.setScalar(0),cf.setScalar(0),af.fromBufferAttribute(e,t),lf.fromBufferAttribute(e,n),cf.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(af,s.x),o.addScaledVector(lf,s.y),o.addScaledVector(cf,s.z),o}static isFrontFacing(e,t,n,i){return Fn.subVectors(n,t),gr.subVectors(e,t),Fn.cross(gr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),gr.subVectors(this.a,this.b),Fn.cross(gr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;$i.subVectors(i,n),Qi.subVectors(s,n),rf.subVectors(e,n);let l=$i.dot(rf),c=Qi.dot(rf);if(l<=0&&c<=0)return t.copy(n);sf.subVectors(e,i);let u=$i.dot(sf),f=Qi.dot(sf);if(u>=0&&f<=u)return t.copy(i);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector($i,o);of.subVectors(e,s);let h=$i.dot(of),g=Qi.dot(of);if(g>=0&&h<=g)return t.copy(s);let x=h*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Qi,a);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return Yh.subVectors(s,i),a=(f-u)/(f-u+(h-g)),t.copy(i).addScaledVector(Yh,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector($i,o).addScaledVector(Qi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function uf(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=Qf(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=uf(o,s,e+1/3),this.g=uf(o,s,e),this.b=uf(o,s,e-1/3)}return at.colorSpaceToWorking(this,i),this}setStyle(e,t=Nt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=pm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return at.workingToColorSpace(Qt.copy(this),e),Math.round(tt(Qt.r*255,0,255))*65536+Math.round(tt(Qt.g*255,0,255))*256+Math.round(tt(Qt.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,i=Qt.g,s=Qt.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Nt){at.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,i=Qt.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+t,Ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ur),e.getHSL(Aa);let n=io(Ur.h,Aa.h,t),i=io(Ur.s,Aa.s,t),s=io(Ur.l,Aa.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Oe;Oe.NAMES=pm;var Ex=0,un=class extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=ai,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=Ka,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ai&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Ka&&(n.blendDst=this.blendDst),this.blendEquation!==Or&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==li&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mt=class extends un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new O,Ea=new be,Cx=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Za,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Za&&(e.usage=this.usage),e}};var ho=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var po=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rx=0,En=new Je,ff=new ut,es=new O,yn=new Rt,Js=new Rt,qt=new O,Tt=class r extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(td(e)?po:ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return ff.lookAt(e),ff.updateMatrix(),this.applyMatrix4(ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(yn.min,Js.min),yn.expandByPoint(qt),qt.addVectors(yn.max,Js.max),yn.expandByPoint(qt)):(yn.expandByPoint(Js.min),yn.expandByPoint(Js.max))}yn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)qt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(qt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)qt.fromBufferAttribute(a,c),l&&(es.fromBufferAttribute(e,c),qt.add(es)),i=Math.max(i,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new O,l[U]=new O;let c=new O,u=new O,f=new O,d=new be,h=new be,g=new be,x=new O,m=new O;function p(U,v,w){c.fromBufferAttribute(n,U),u.fromBufferAttribute(n,v),f.fromBufferAttribute(n,w),d.fromBufferAttribute(s,U),h.fromBufferAttribute(s,v),g.fromBufferAttribute(s,w),u.sub(c),f.sub(c),h.sub(d),g.sub(d);let D=1/(h.x*g.y-g.x*h.y);isFinite(D)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(D),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(D),a[U].add(x),a[v].add(x),a[w].add(x),l[U].add(m),l[v].add(m),l[w].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,v=M.length;U<v;++U){let w=M[U],D=w.start,P=w.count;for(let T=D,N=D+P;T<N;T+=3)p(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let _=new O,y=new O,E=new O,A=new O;function I(U){E.fromBufferAttribute(i,U),A.copy(E);let v=a[U];_.copy(v),_.sub(E.multiplyScalar(E.dot(v))).normalize(),y.crossVectors(A,v);let D=y.dot(l[U])<0?-1:1;o.setXYZW(U,_.x,_.y,_.z,D)}for(let U=0,v=M.length;U<v;++U){let w=M[U],D=w.start,P=w.count;for(let T=D,N=D+P;T<N;T+=3)I(e.getX(T+0)),I(e.getX(T+1)),I(e.getX(T+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new O,s=new O,o=new O,a=new O,l=new O,c=new O,u=new O,f=new O;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),h=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?h=l[x]*a.data.stride+a.offset:h=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[h++]}return new Dt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new Je,ti=new di,Ca=new cn,Zh=new O,Ra=new O,Pa=new O,Ia=new O,df=new O,La=new O,jh=new O,Da=new O,nt=class extends ut{constructor(e=new Tt,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){La.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(df.fromBufferAttribute(f,e),o?La.addScaledVector(df,u):La.addScaledVector(df.sub(t),u))}t.add(La)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),ti.copy(e.ray).recast(e.near),!(Ca.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Ca,Zh)===null||ti.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&(Kh.copy(s).invert(),ti.copy(e.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ti)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,h.start),_=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let y=M,E=_;y<E;y+=3){let A=a.getX(y),I=a.getX(y+1),U=a.getX(y+2);i=Ua(this,p,e,n,c,u,f,A,I,U),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);i=Ua(this,o,e,n,c,u,f,M,_,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,h.start),_=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=M,E=_;y<E;y+=3){let A=y,I=y+1,U=y+2;i=Ua(this,p,e,n,c,u,f,A,I,U),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let M=m,_=m+1,y=m+2;i=Ua(this,o,e,n,c,u,f,M,_,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Px(r,e,t,n,i,s,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Bn,a),l===null)return null;Da.copy(a),Da.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Da);return c<t.near||c>t.far?null:{distance:c,point:Da.clone(),object:r}}function Ua(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Ra),r.getVertexPosition(l,Pa),r.getVertexPosition(c,Ia);let u=Px(r,e,t,n,Ra,Pa,Ia,jh);if(u){let f=new O;Nr.getBarycoord(jh,Ra,Pa,Ia,f),i&&(u.uv=Nr.getInterpolatedAttribute(i,a,l,c,f,new be)),s&&(u.uv1=Nr.getInterpolatedAttribute(s,a,l,c,f,new be)),o&&(u.normal=Nr.getInterpolatedAttribute(o,a,l,c,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};Nr.getNormal(Ra,Pa,Ia,d.normal),u.face=d,u.barycoord=f}return u}var Br=class r extends Tt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,h=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2));function g(x,m,p,M,_,y,E,A,I,U,v){let w=y/I,D=E/U,P=y/2,T=E/2,N=A/2,z=I+1,S=U+1,F=0,C=0,k=new O;for(let H=0;H<S;H++){let Y=H*D-T;for(let ie=0;ie<z;ie++){let ue=ie*w-P;k[x]=ue*M,k[m]=Y*_,k[p]=N,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[p]=A>0?1:-1,u.push(k.x,k.y,k.z),f.push(ie/I),f.push(1-H/U),F+=1}}for(let H=0;H<U;H++)for(let Y=0;Y<I;Y++){let ie=d+Y+z*H,ue=d+Y+z*(H+1),he=d+(Y+1)+z*(H+1),me=d+(Y+1)+z*H;l.push(ie,ue,me),l.push(ue,he,me),C+=6}a.addGroup(h,C,v),h+=C,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ai(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function en(r){let e={};for(let t=0;t<r.length;t++){let n=Ai(r[t]);for(let i in n)e[i]=n[i]}return e}function Ix(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function nd(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var mm={clone:Ai,merge:en},Lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lx,this.fragmentShader=Dx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ai(e.uniforms),this.uniformsGroups=Ix(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},mo=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fr=new O,Jh=new be,$h=new be,At=class extends mo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fi*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z)}getViewSize(e,t){return this.getViewBounds(e,Jh,$h),t.subVectors($h,Jh)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ts=-90,ns=1,Qa=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new At(ts,ns,e,t);i.layers=this.layers,this.add(i);let s=new At(ts,ns,e,t);s.layers=this.layers,this.add(s);let o=new At(ts,ns,e,t);o.layers=this.layers,this.add(o);let a=new At(ts,ns,e,t);a.layers=this.layers,this.add(a);let l=new At(ts,ns,e,t);l.layers=this.layers,this.add(l);let c=new At(ts,ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},go=class extends Xt{constructor(e=[],t=bi,n,i,s,o,a,l,c,u){super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},el=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new go(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Br(5,5,5),s=new Yt({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Tr});s.uniforms.tEquirect.value=t;let o=new nt(i,s),a=t.minFilter;return t.minFilter===Hn&&(t.minFilter=sn),new Qa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},zt=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ux={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ux)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},pi=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zn=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ds=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Za,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new O,hs=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Nn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Qh=new O,ep=new dt,tp=new dt,Fx=new O,np=new Je,Fa=new O,hf=new cn,rp=new Je,pf=new di,xo=class extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bf,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hf.copy(this.boundingSphere),hf.applyMatrix4(i),e.ray.intersectsSphere(hf)!==!1&&(rp.copy(i).invert(),pf.copy(e.ray).applyMatrix4(rp),!(this.boundingBox!==null&&pf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ep.fromBufferAttribute(i.attributes.skinIndex,e),tp.fromBufferAttribute(i.attributes.skinWeight,e),Qh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=tp.getComponent(s);if(o!==0){let a=ep.getComponent(s);np.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Fx.copy(Qh).applyMatrix4(np),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ps=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},yo=class extends Xt{constructor(e=null,t=1,n=1,i,s,o,a,l,c=Zt,u=Zt,f,d){super(null,o,a,l,c,u,i,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ip=new Je,Nx=new Je,_o=class r{constructor(e=[],t=[]){this.uuid=Cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Nx;ip.multiplyMatrices(a,t[s]),ip.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yo(t,e,e,Mn,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new ps),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},kr=class extends Dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rs=new Je,sp=new Je,Na=[],op=new Rt,Ox=new Je,$s=new nt,Qs=new cn,vo=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ox)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),op.copy(e.boundingBox).applyMatrix4(rs),this.boundingBox.union(op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),Qs.copy(e.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),e.ray.intersectsSphere(Qs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,rs),sp.multiplyMatrices(n,rs),$s.matrixWorld=sp,$s.raycast(e,Na);for(let o=0,a=Na.length;o<a;o++){let l=Na[o];l.instanceId=s,l.object=this,t.push(l)}Na.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new yo(new Float32Array(i*this.count),i,this.count,Dl,Rn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mf=new O,Bx=new O,kx=new Qe,Jn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=mf.subVectors(n,t).cross(Bx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kx.getNormalMatrix(e),i=this.coplanarPoint(mf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ni=new cn,zx=new be(.5,.5),Oa=new O,ms=class{constructor(e=new Jn,t=new Jn,n=new Jn,i=new Jn,s=new Jn,o=new Jn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],g=s[8],x=s[9],m=s[10],p=s[11],M=s[12],_=s[13],y=s[14],E=s[15];if(i[0].setComponents(c-o,h-u,p-g,E-M).normalize(),i[1].setComponents(c+o,h+u,p+g,E+M).normalize(),i[2].setComponents(c+a,h+f,p+x,E+_).normalize(),i[3].setComponents(c-a,h-f,p-x,E-_).normalize(),n)i[4].setComponents(l,d,m,y).normalize(),i[5].setComponents(c-l,h-d,p-m,E-y).normalize();else if(i[4].setComponents(c-l,h-d,p-m,E-y).normalize(),t===On)i[5].setComponents(c+l,h+d,p+m,E+y).normalize();else if(t===co)i[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(e){ni.center.set(0,0,0);let t=zx.distanceTo(e.center);return ni.radius=.7071067811865476+t,ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Oa.x=i.normal.x>0?e.max.x:e.min.x,Oa.y=i.normal.y>0?e.max.y:e.min.y,Oa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gs=class extends un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tl=new O,nl=new O,ap=new Je,eo=new di,Ba=new cn,gf=new O,lp=new O,mi=class extends ut{constructor(e=new Tt,t=new gs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)tl.fromBufferAttribute(t,i-1),nl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=tl.distanceTo(nl);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(i),Ba.radius+=s,e.ray.intersectsSphere(Ba)===!1)return;ap.copy(i).invert(),eo.copy(e.ray).applyMatrix4(ap);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=h,m=g-1;x<m;x+=c){let p=u.getX(x),M=u.getX(x+1),_=ka(this,e,eo,l,p,M,x);_&&t.push(_)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(h),p=ka(this,e,eo,l,x,m,g-1);p&&t.push(p)}}else{let h=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=h,m=g-1;x<m;x+=c){let p=ka(this,e,eo,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ka(this,e,eo,l,g-1,h,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ka(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(tl.fromBufferAttribute(a,i),nl.fromBufferAttribute(a,s),t.distanceSqToSegment(tl,nl,gf,lp)>n)return;gf.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(gf);if(!(c<e.near||c>e.far))return{distance:c,point:lp.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var cp=new O,up=new O,Mo=class extends mi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)cp.fromBufferAttribute(t,i),up.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+cp.distanceTo(up);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},So=class extends mi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},zr=class extends un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fp=new Je,Tf=new di,za=new cn,Va=new O,gi=class extends ut{constructor(e=new Tt,t=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(i),za.radius+=s,e.ray.intersectsSphere(za)===!1)return;fp.copy(i).invert(),Tf.copy(e.ray).applyMatrix4(fp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=d,x=h;g<x;g++){let m=c.getX(g);Va.fromBufferAttribute(f,m),dp(Va,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let g=d,x=h;g<x;g++)Va.fromBufferAttribute(f,g),dp(Va,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function dp(r,e,t,n,i,s,o){let a=Tf.distanceSqToPoint(r);if(a<t){let l=new O;Tf.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var bo=class extends Xt{constructor(e,t,n=Gr,i,s,o,a=Zt,l=Zt,c,u=as,f=1){if(u!==as&&u!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wo=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var xs=class r extends Tt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new O,u=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let h=n+f/t*i;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vr=class r extends Tt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],f=[],d=[],h=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(h,2));function M(){let y=new O,E=new O,A=0,I=(t-e)/n;for(let U=0;U<=s;U++){let v=[],w=U/s,D=w*(t-e)+e;for(let P=0;P<=i;P++){let T=P/i,N=T*l+a,z=Math.sin(N),S=Math.cos(N);E.x=D*z,E.y=-w*n+m,E.z=D*S,f.push(E.x,E.y,E.z),y.set(z,I,S).normalize(),d.push(y.x,y.y,y.z),h.push(T,1-w),v.push(g++)}x.push(v)}for(let U=0;U<i;U++)for(let v=0;v<s;v++){let w=x[v][U],D=x[v+1][U],P=x[v+1][U+1],T=x[v][U+1];(e>0||v!==0)&&(u.push(w,D,T),A+=3),(t>0||v!==s-1)&&(u.push(D,P,T),A+=3)}c.addGroup(p,A,0),p+=A}function _(y){let E=g,A=new be,I=new O,U=0,v=y===!0?e:t,w=y===!0?1:-1;for(let P=1;P<=i;P++)f.push(0,m*w,0),d.push(0,w,0),h.push(.5,.5),g++;let D=g;for(let P=0;P<=i;P++){let N=P/i*l+a,z=Math.cos(N),S=Math.sin(N);I.x=v*S,I.y=m*w,I.z=v*z,f.push(I.x,I.y,I.z),d.push(0,w,0),A.x=z*.5+.5,A.y=S*.5*w+.5,h.push(A.x,A.y),g++}for(let P=0;P<i;P++){let T=E+P,N=D+P;y===!0?u.push(N,N+1,T):u.push(N+1,N,T),U+=3}c.addGroup(p,U,y===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},To=class r extends Vr{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rl=class r extends Tt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(s.slice(),3)),this.setAttribute("uv",new lt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new O,y=new O,E=new O;for(let A=0;A<t.length;A+=3)h(t[A+0],_),h(t[A+1],y),h(t[A+2],E),l(_,y,E,M)}function l(M,_,y,E){let A=E+1,I=[];for(let U=0;U<=A;U++){I[U]=[];let v=M.clone().lerp(y,U/A),w=_.clone().lerp(y,U/A),D=A-U;for(let P=0;P<=D;P++)P===0&&U===A?I[U][P]=v:I[U][P]=v.clone().lerp(w,P/D)}for(let U=0;U<A;U++)for(let v=0;v<2*(A-U)-1;v++){let w=Math.floor(v/2);v%2===0?(d(I[U][w+1]),d(I[U+1][w]),d(I[U][w])):(d(I[U][w+1]),d(I[U+1][w+1]),d(I[U+1][w]))}}function c(M){let _=new O;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(M),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function u(){let M=new O;for(let _=0;_<s.length;_+=3){M.x=s[_+0],M.y=s[_+1],M.z=s[_+2];let y=m(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;o.push(y,1-E)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){let _=o[M+0],y=o[M+2],E=o[M+4],A=Math.max(_,y,E),I=Math.min(_,y,E);A>.9&&I<.1&&(_<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function h(M,_){let y=M*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let M=new O,_=new O,y=new O,E=new O,A=new be,I=new be,U=new be;for(let v=0,w=0;v<s.length;v+=9,w+=6){M.set(s[v+0],s[v+1],s[v+2]),_.set(s[v+3],s[v+4],s[v+5]),y.set(s[v+6],s[v+7],s[v+8]),A.set(o[w+0],o[w+1]),I.set(o[w+2],o[w+3]),U.set(o[w+4],o[w+5]),E.copy(M).add(_).add(y).divideScalar(3);let D=m(E);x(A,w+0,M,D),x(I,w+2,_,D),x(U,w+4,y,D)}}function x(M,_,y,E){E<0&&M.x===1&&(o[_]=M.x-1),y.x===0&&y.z===0&&(o[_]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],d=n[i+1]-u,h=(o-u)/d;return(i+h)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new be:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,i=[],s=[],o=[],a=new O,l=new Je;for(let h=0;h<=e;h++){let g=h/e;i[h]=this.getTangentAt(g,new O)}s[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(tt(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(tt(s[0].dot(s[e]),-1,1));h/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],h*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ys=class extends _n{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},il=class extends ys{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rd(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,i(o,a,d,h)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var Ha=new O,xf=new rd,yf=new rd,_f=new rd,sl=class extends _n{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(Ha.subVectors(i[0],i[1]).add(i[0]),c=Ha);let f=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(Ha.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),xf.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,g,x,m),yf.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,g,x,m),_f.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(xf.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),yf.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),_f.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(xf.calc(l),yf.calc(l),_f.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hp(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function Vx(r,e){let t=1-r;return t*t*e}function Hx(r,e){return 2*(1-r)*r*e}function Gx(r,e){return r*r*e}function so(r,e,t,n){return Vx(r,e)+Hx(r,t)+Gx(r,n)}function Wx(r,e){let t=1-r;return t*t*t*e}function qx(r,e){let t=1-r;return 3*t*t*r*e}function Xx(r,e){return 3*(1-r)*r*r*e}function Yx(r,e){return r*r*r*e}function oo(r,e,t,n,i){return Wx(r,e)+qx(r,t)+Xx(r,n)+Yx(r,i)}var Ao=class extends _n{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,i.x,s.x,o.x,a.x),oo(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends _n{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,i.x,s.x,o.x,a.x),oo(e,i.y,s.y,o.y,a.y),oo(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eo=class extends _n{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends _n{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends _n{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(so(e,i.x,s.x,o.x),so(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends _n{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(so(e,i.x,s.x,o.x),so(e,i.y,s.y,o.y),so(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(hp(a,l.x,c.x,u.x,f.x),hp(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new be().fromArray(i))}return this}},Af=Object.freeze({__proto__:null,ArcCurve:il,CatmullRomCurve3:sl,CubicBezierCurve:Ao,CubicBezierCurve3:ol,EllipseCurve:ys,LineCurve:Eo,LineCurve3:al,QuadraticBezierCurve:Co,QuadraticBezierCurve3:ll,SplineCurve:Ro}),cl=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Af[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Af[i.type]().fromJSON(i))}return this}},Po=class extends cl{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Eo(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Co(this.currentPoint.clone(),new be(e,t),new be(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new Ao(this.currentPoint.clone(),new be(e,t),new be(n,i),new be(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ro(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new ys(e,t,n,i,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_s=class extends Po{constructor(e){super(e),this.uuid=Cn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Po().fromJSON(i))}return this}};function Kx(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=gm(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Qx(r,e,s,t)),r.length>80*t){a=1/0,l=1/0;let u=-1/0,f=-1/0;for(let d=t;d<i;d+=t){let h=r[d],g=r[d+1];h<a&&(a=h),g<l&&(l=g),h>u&&(u=h),g>f&&(f=g)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Io(s,o,t,a,l,c,0),o}function gm(r,e,t,n,i){let s;if(i===u0(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=pp(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=pp(o/n|0,r[o],r[o+1],s);return s&&vs(s,s.next)&&(Do(s),s=s.next),s}function xi(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(vs(t,t.next)||Lt(t.prev,t,t.next)===0)){if(Do(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Io(r,e,t,n,i,s,o){if(!r)return;!o&&s&&i0(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?jx(r,n,i,s):Zx(r)){e.push(l.i,r.i,c.i),Do(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Jx(xi(r),e),Io(r,e,t,n,i,s,2)):o===2&&$x(r,e,t,n,i,s):Io(xi(r),e,t,n,i,s,1);break}}}function Zx(r){let e=r.prev,t=r,n=r.next;if(Lt(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,s,o),f=Math.min(a,l,c),d=Math.max(i,s,o),h=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=h&&no(i,a,s,l,o,c,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jx(r,e,t,n){let i=r.prev,s=r,o=r.next;if(Lt(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,f=s.y,d=o.y,h=Math.min(a,l,c),g=Math.min(u,f,d),x=Math.max(a,l,c),m=Math.max(u,f,d),p=Ef(h,g,e,t,n),M=Ef(x,m,e,t,n),_=r.prevZ,y=r.nextZ;for(;_&&_.z>=p&&y&&y.z<=M;){if(_.x>=h&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&no(a,u,l,f,c,d,_.x,_.y)&&Lt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&no(a,u,l,f,c,d,y.x,y.y)&&Lt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=h&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&no(a,u,l,f,c,d,_.x,_.y)&&Lt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&no(a,u,l,f,c,d,y.x,y.y)&&Lt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Jx(r,e){let t=r;do{let n=t.prev,i=t.next.next;!vs(n,i)&&ym(n,t,t.next,i)&&Lo(n,i)&&Lo(i,n)&&(e.push(n.i,t.i,i.i),Do(t),Do(t.next),t=r=i),t=t.next}while(t!==r);return xi(t)}function $x(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&a0(o,a)){let l=_m(o,a);o=xi(o,o.next),l=xi(l,l.next),Io(o,e,t,n,i,s,0),Io(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Qx(r,e,t,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=gm(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(o0(c))}i.sort(e0);for(let s=0;s<i.length;s++)t=t0(i[s],t);return t}function e0(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function t0(r,e){let t=n0(r,e);if(!t)return e;let n=_m(t,r);return xi(n,n.next),xi(t,t.next)}function n0(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;if(vs(r,t))return t;do{if(vs(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&xm(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let f=Math.abs(i-t.y)/(n-t.x);Lo(t,r)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&r0(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function r0(r,e){return Lt(r.prev,r,e.prev)<0&&Lt(e.next,r,r.next)<0}function i0(r,e,t,n){let i=r;do i.z===0&&(i.z=Ef(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,s0(i)}function s0(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function Ef(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function o0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function xm(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function no(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&xm(r,e,t,n,i,s,o,a)}function a0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!l0(r,e)&&(Lo(r,e)&&Lo(e,r)&&c0(r,e)&&(Lt(r.prev,r,e.prev)||Lt(r,e.prev,e))||vs(r,e)&&Lt(r.prev,r,r.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function vs(r,e){return r.x===e.x&&r.y===e.y}function ym(r,e,t,n){let i=Wa(Lt(r,e,t)),s=Wa(Lt(r,e,n)),o=Wa(Lt(t,n,r)),a=Wa(Lt(t,n,e));return!!(i!==s&&o!==a||i===0&&Ga(r,t,e)||s===0&&Ga(r,n,e)||o===0&&Ga(t,r,n)||a===0&&Ga(t,e,n))}function Ga(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Wa(r){return r>0?1:r<0?-1:0}function l0(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&ym(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Lo(r,e){return Lt(r.prev,r,r.next)<0?Lt(r,e,r.next)>=0&&Lt(r,r.prev,e)>=0:Lt(r,e,r.prev)<0||Lt(r,r.next,e)<0}function c0(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function _m(r,e){let t=Cf(r.i,r.x,r.y),n=Cf(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function pp(r,e,t,n){let i=Cf(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Do(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Cf(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u0(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Rf=class{static triangulate(e,t,n=2){return Kx(e,t,n)}},oi=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];mp(e),gp(n,e);let o=e.length;t.forEach(mp);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,gp(n,t[l]);let a=Rf.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function mp(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function gp(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Uo=class r extends Tt{constructor(e=new _s([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new lt(i,3)),this.setAttribute("uv",new lt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:f0,_,y=!1,E,A,I,U;p&&(_=p.getSpacedPoints(u),y=!0,d=!1,E=p.computeFrenetFrames(u,!1),A=new O,I=new O,U=new O),d||(m=0,h=0,g=0,x=0);let v=a.extractPoints(c),w=v.shape,D=v.holes;if(!oi.isClockWise(w)){w=w.reverse();for(let oe=0,se=D.length;oe<se;oe++){let Z=D[oe];oi.isClockWise(Z)&&(D[oe]=Z.reverse())}}function T(oe){let Z=10000000000000001e-36,ee=oe[0];for(let j=1;j<=oe.length;j++){let re=j%oe.length,le=oe[re],Ne=le.x-ee.x,Be=le.y-ee.y,L=Ne*Ne+Be*Be,b=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(ee.x),Math.abs(ee.y)),W=Z*b*b;if(L<=W){oe.splice(re,1),j--;continue}ee=le}}T(w),D.forEach(T);let N=D.length,z=w;for(let oe=0;oe<N;oe++){let se=D[oe];w=w.concat(se)}function S(oe,se,Z){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(se,Z)}let F=w.length;function C(oe,se,Z){let ee,j,re,le=oe.x-se.x,Ne=oe.y-se.y,Be=Z.x-oe.x,L=Z.y-oe.y,b=le*le+Ne*Ne,W=le*L-Ne*Be;if(Math.abs(W)>Number.EPSILON){let Q=Math.sqrt(b),de=Math.sqrt(Be*Be+L*L),te=se.x-Ne/Q,Te=se.y+le/Q,Se=Z.x-L/de,Fe=Z.y+Be/de,Ue=((Se-te)*L-(Fe-Te)*Be)/(le*L-Ne*Be);ee=te+le*Ue-oe.x,j=Te+Ne*Ue-oe.y;let ge=ee*ee+j*j;if(ge<=2)return new be(ee,j);re=Math.sqrt(ge/2)}else{let Q=!1;le>Number.EPSILON?Be>Number.EPSILON&&(Q=!0):le<-Number.EPSILON?Be<-Number.EPSILON&&(Q=!0):Math.sign(Ne)===Math.sign(L)&&(Q=!0),Q?(ee=-Ne,j=le,re=Math.sqrt(b)):(ee=le,j=Ne,re=Math.sqrt(b/2))}return new be(ee/re,j/re)}let k=[];for(let oe=0,se=z.length,Z=se-1,ee=oe+1;oe<se;oe++,Z++,ee++)Z===se&&(Z=0),ee===se&&(ee=0),k[oe]=C(z[oe],z[Z],z[ee]);let H=[],Y,ie=k.concat();for(let oe=0,se=N;oe<se;oe++){let Z=D[oe];Y=[];for(let ee=0,j=Z.length,re=j-1,le=ee+1;ee<j;ee++,re++,le++)re===j&&(re=0),le===j&&(le=0),Y[ee]=C(Z[ee],Z[re],Z[le]);H.push(Y),ie=ie.concat(Y)}let ue;if(m===0)ue=oi.triangulateShape(z,D);else{let oe=[],se=[];for(let Z=0;Z<m;Z++){let ee=Z/m,j=h*Math.cos(ee*Math.PI/2),re=g*Math.sin(ee*Math.PI/2)+x;for(let le=0,Ne=z.length;le<Ne;le++){let Be=S(z[le],k[le],re);fe(Be.x,Be.y,-j),ee===0&&oe.push(Be)}for(let le=0,Ne=N;le<Ne;le++){let Be=D[le];Y=H[le];let L=[];for(let b=0,W=Be.length;b<W;b++){let Q=S(Be[b],Y[b],re);fe(Q.x,Q.y,-j),ee===0&&L.push(Q)}ee===0&&se.push(L)}}ue=oi.triangulateShape(oe,se)}let he=ue.length,me=g+x;for(let oe=0;oe<F;oe++){let se=d?S(w[oe],ie[oe],me):w[oe];y?(I.copy(E.normals[0]).multiplyScalar(se.x),A.copy(E.binormals[0]).multiplyScalar(se.y),U.copy(_[0]).add(I).add(A),fe(U.x,U.y,U.z)):fe(se.x,se.y,0)}for(let oe=1;oe<=u;oe++)for(let se=0;se<F;se++){let Z=d?S(w[se],ie[se],me):w[se];y?(I.copy(E.normals[oe]).multiplyScalar(Z.x),A.copy(E.binormals[oe]).multiplyScalar(Z.y),U.copy(_[oe]).add(I).add(A),fe(U.x,U.y,U.z)):fe(Z.x,Z.y,f/u*oe)}for(let oe=m-1;oe>=0;oe--){let se=oe/m,Z=h*Math.cos(se*Math.PI/2),ee=g*Math.sin(se*Math.PI/2)+x;for(let j=0,re=z.length;j<re;j++){let le=S(z[j],k[j],ee);fe(le.x,le.y,f+Z)}for(let j=0,re=D.length;j<re;j++){let le=D[j];Y=H[j];for(let Ne=0,Be=le.length;Ne<Be;Ne++){let L=S(le[Ne],Y[Ne],ee);y?fe(L.x,L.y+_[u-1].y,_[u-1].x+Z):fe(L.x,L.y,f+Z)}}}K(),ce();function K(){let oe=i.length/3;if(d){let se=0,Z=F*se;for(let ee=0;ee<he;ee++){let j=ue[ee];_e(j[2]+Z,j[1]+Z,j[0]+Z)}se=u+m*2,Z=F*se;for(let ee=0;ee<he;ee++){let j=ue[ee];_e(j[0]+Z,j[1]+Z,j[2]+Z)}}else{for(let se=0;se<he;se++){let Z=ue[se];_e(Z[2],Z[1],Z[0])}for(let se=0;se<he;se++){let Z=ue[se];_e(Z[0]+F*u,Z[1]+F*u,Z[2]+F*u)}}n.addGroup(oe,i.length/3-oe,0)}function ce(){let oe=i.length/3,se=0;pe(z,se),se+=z.length;for(let Z=0,ee=D.length;Z<ee;Z++){let j=D[Z];pe(j,se),se+=j.length}n.addGroup(oe,i.length/3-oe,1)}function pe(oe,se){let Z=oe.length;for(;--Z>=0;){let ee=Z,j=Z-1;j<0&&(j=oe.length-1);for(let re=0,le=u+m*2;re<le;re++){let Ne=F*re,Be=F*(re+1),L=se+ee+Ne,b=se+j+Ne,W=se+j+Be,Q=se+ee+Be;Me(L,b,W,Q)}}}function fe(oe,se,Z){l.push(oe),l.push(se),l.push(Z)}function _e(oe,se,Z){He(oe),He(se),He(Z);let ee=i.length/3,j=M.generateTopUV(n,i,ee-3,ee-2,ee-1);B(j[0]),B(j[1]),B(j[2])}function Me(oe,se,Z,ee){He(oe),He(se),He(ee),He(se),He(Z),He(ee);let j=i.length/3,re=M.generateSideWallUV(n,i,j-6,j-3,j-2,j-1);B(re[0]),B(re[1]),B(re[3]),B(re[1]),B(re[2]),B(re[3])}function He(oe){i.push(l[oe*3+0]),i.push(l[oe*3+1]),i.push(l[oe*3+2])}function B(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return d0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Af[i.type]().fromJSON(i)),new r(n,e.options)}},f0={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new be(s,o),new be(a,l),new be(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[i*3],h=e[i*3+1],g=e[i*3+2],x=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-f),new be(d,1-g),new be(x,1-p)]:[new be(a,1-l),new be(u,1-f),new be(h,1-g),new be(m,1-p)]}};function d0(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fo=class r extends rl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var vn=class r extends Tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=e/a,d=t/l,h=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let M=p*d-o;for(let _=0;_<c;_++){let y=_*f-s;g.push(y,-M,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let _=M+c*p,y=M+c*(p+1),E=M+1+c*(p+1),A=M+1+c*p;h.push(_,y,A),h.push(y,E,A)}this.setIndex(h),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var rr=class r extends Tt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new O,d=new O,h=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],_=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let A=E/t;f.x=-e*Math.cos(i+A*s)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(i+A*s)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(A+y,1-_),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let _=u[p][M+1],y=u[p][M],E=u[p+1][M],A=u[p+1][M+1];(p!==0||o>0)&&h.push(_,y,A),(p!==n-1||l<Math.PI)&&h.push(y,E,A)}this.setIndex(h),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hr=class r extends Tt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new O,f=new O,d=new O;for(let h=0;h<=n;h++)for(let g=0;g<=i;g++){let x=g/i*s,m=h/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=i;g++){let x=(i+1)*h+g-1,m=(i+1)*(h-1)+g-1,p=(i+1)*(h-1)+g,M=(i+1)*h+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vt=class extends un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jf,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends Vt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ul=class extends un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qa(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function h0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function p0(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function xp(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function vm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var vr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{r:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dl=class extends vr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ii,endingEnd:ii}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case si:s=e,a=2*t-n;break;case ao:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case si:o=e,l=2*n-t;break;case ao:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-h)*m+(1.5+h)*x+.5*g,y=h*m-h*x;for(let E=0;E!==a;++E)s[E]=p*o[u+E]+M*o[c+E]+_*o[l+E]+y*o[f+E];return s}},No=class extends vr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},hl=class extends vr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qa(t,this.TimeBufferType),this.values=qa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qa(e.times,Array),values:qa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ci:t=this.InterpolantFactoryMethodDiscrete;break;case ui:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ci;case this.InterpolantFactoryMethodLinear:return ui;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&h0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xa,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let f=a*n,d=f-n,h=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[d+g]||x!==t[h+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)t[d+h]=t[f+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=ui;var Mr=class extends dn{constructor(e,t,n){super(e,t,n)}};Mr.prototype.ValueTypeName="bool";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=ci;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}};Oo.prototype.ValueTypeName="color";var ir=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}};ir.prototype.ValueTypeName="number";var pl=class extends vr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)rn.slerpFlat(s,0,o,c-a,o,c,l);return s}},sr=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends dn{constructor(e,t,n){super(e,t,n)}};Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=ci;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}};or.prototype.ValueTypeName="vector";var yi=class{constructor(e="",t=-1,n=[],i=fc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Cn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(g0(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(dn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=p0(l);l=xp(l,1,u),c=xp(c,1,u),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new ir(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let f=u[1],d=i[f];d||(i[f]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,d,h,g,x){if(h.length!==0){let m=[],p=[];vm(h,m,p,g),m.length!==0&&x.push(new f(d,m,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let f=0;f<c.length;f++){let d=c[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let h={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)h[d[g].morphTargets[x]]=-1;for(let x in h){let m=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){let _=d[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new ir(".morphTargetInfluence["+x+"]",m,p))}l=h.length*o}else{let h=".bones["+t[f].name+"]";n(or,h+".position",d,"pos",i),n(sr,h+".quaternion",d,"rot",i),n(or,h+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function m0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ir;case"vector":case"vector2":case"vector3":case"vector4":return or;case"color":return Oo;case"quaternion":return sr;case"bool":case"boolean":return Mr;case"string":return Sr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function g0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=m0(r.type);if(r.times===void 0){let t=[],n=[];vm(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Qn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},ml=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],g=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Mm=new ml,ar=class{constructor(e){this.manager=e!==void 0?e:Mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr={},Pf=class extends Error{constructor(e,t){super(e),this.response=t}},Ms=class extends ar{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Qn.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(yr[e]!==void 0){yr[e].push({onLoad:t,onProgress:n,onError:i});return}yr[e]=[],yr[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=yr[e],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=d?parseInt(d):0,g=h!==0,x=0,m=new ReadableStream({start(p){M();function M(){f.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:h});for(let A=0,I=u.length;A<I;A++){let U=u[A];U.onProgress&&U.onProgress(E)}p.enqueue(y),M()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Pf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,h=new TextDecoder(d);return c.arrayBuffer().then(g=>h.decode(g))}}}).then(c=>{Qn.add(`file:${e}`,c);let u=yr[e];delete yr[e];for(let f=0,d=u.length;f<d;f++){let h=u[f];h.onLoad&&h.onLoad(c)}}).catch(c=>{let u=yr[e];if(u===void 0)throw this.manager.itemError(e),c;delete yr[e];for(let f=0,d=u.length;f<d;f++){let h=u[f];h.onError&&h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var is=new WeakMap,gl=class extends ar{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Qn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=is.get(o);f===void 0&&(f=[],is.set(o,f)),f.push({onLoad:t,onError:i})}return o}let a=ls("img");function l(){u(),t&&t(this);let f=is.get(this)||[];for(let d=0;d<f.length;d++){let h=f[d];h.onLoad&&h.onLoad(this)}is.delete(this),s.manager.itemEnd(e)}function c(f){u(),i&&i(f),Qn.remove(`image:${e}`);let d=is.get(this)||[];for(let h=0;h<d.length;h++){let g=d[h];g.onError&&g.onError(f)}is.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qn.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var _i=class extends ar{constructor(e){super(e)}load(e,t,n,i){let s=new Xt,o=new gl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},vi=class extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vn=class extends vi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vf=new Je,yp=new O,_p=new O,Bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(yp),_p.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_p),t.updateMatrixWorld(),vf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},If=class extends Bo{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ko=class extends vi{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new If}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},vp=new Je,to=new O,Mf=new O,Lf=class extends Bo{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),to.setFromMatrixPosition(e.matrixWorld),n.position.copy(to),Mf.copy(n.position),Mf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Mf),n.updateMatrixWorld(),i.makeTranslation(-to.x,-to.y,-to.z),vp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vp,n.coordinateSystem,n.reversedDepth)}},Mi=class extends vi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Si=class extends mo{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Df=class extends Bo{constructor(){super(new Si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},on=class extends vi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Df}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var br=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Sf=new WeakMap,zo=class extends ar{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Qn.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{if(Sf.has(o)===!0)i&&i(Sf.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Qn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Sf.set(l,c),Qn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Qn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xl=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var yl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){rn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let o=this._workIndex*s;rn.multiplyQuaternionsFlat(e,o,e,t,e,n),rn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},id="\\[\\]\\.:\\/",x0=new RegExp("["+id+"]","g"),sd="[^"+id+"]",y0="[^"+id.replace("\\.","")+"]",_0=/((?:WC+[\/:])*)/.source.replace("WC",sd),v0=/(WCOD+)?/.source.replace("WCOD",y0),M0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sd),S0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sd),b0=new RegExp("^"+_0+v0+M0+S0+"$"),w0=["material","materials","bones","map"],Uf=class{constructor(e,t,n){let i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x0,"")}static parseTrackName(e){let t=b0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);w0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Uf;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _l=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:ii,endingEnd:ii};for(let c=0;c!==o;++c){let u=s[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Qp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case tm:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case fc:default:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,o=n===em;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===$p){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=si,i.endingEnd=si):(e?i.endingStart=this.zeroSlopeAtStart?si:ii:i.endingStart=ao,t?i.endingEnd=this.zeroSlopeAtEnd?si:ii:i.endingEnd=ao)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},T0=new Float32Array(1),wr=class extends tr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let f=0;f!==s;++f){let d=i[f],h=d.name,g=u[h];if(g!==void 0)++g.referenceCount,o[f]=g;else{if(g=o[f],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,h));continue}let x=t&&t._propertyBindings[f].binding.parsedPath;g=new yl(St.create(n,h,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,h),o[f]=g}a[f].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete f[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new No(new Float32Array(2),new Float32Array(2),1,T0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,o=typeof e=="string"?yi.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=fc),l!==void 0){let f=l.actionByRoot[s];if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new _l(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,s),u}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?yi.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function od(r,e,t,n){let i=A0(n);switch(t){case Xf:return r*e;case Dl:return r*e/i.components*i.byteLength;case Ul:return r*e/i.components*i.byteLength;case Kf:return r*e*2/i.components*i.byteLength;case Fl:return r*e*2/i.components*i.byteLength;case Yf:return r*e*3/i.components*i.byteLength;case Mn:return r*e*4/i.components*i.byteLength;case Nl:return r*e*4/i.components*i.byteLength;case Ho:case Go:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Wo:case qo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bl:case zl:return Math.max(r,16)*Math.max(e,8)/4;case Ol:case kl:return Math.max(r,8)*Math.max(e,8)/2;case Vl:case Hl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Gl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ec:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case tc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case nc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ic:case sc:case oc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case ac:case lc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case cc:case uc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A0(r){switch(r){case Gn:case Hf:return{byteLength:1,components:1};case bs:case Gf:case ws:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case Gr:case Pl:case Rn:return{byteLength:4,components:1};case Wf:case qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qm(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function C0(r){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=r.SHORT;else if(c instanceof Uint32Array)h=r.UNSIGNED_INT;else if(c instanceof Int32Array)h=r.INT;else if(c instanceof Int8Array)h=r.BYTE;else if(c instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(r.bindBuffer(c,a),f.length===0)r.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){let g=f[d],x=f[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){let x=f[h];r.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var R0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,H0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,G0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Q0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ey=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ry=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sy="gl_FragColor = linearToOutputTexel( gl_FragColor );",oy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ay=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,py=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,my=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,My=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,by=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ay=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ey=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Py=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,By=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ky=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,i_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,d_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,h_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,p_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,g_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,y_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,__=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,b_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,E_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,F_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,N_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,O_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,V_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,H_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,G_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Y_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Z_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,j_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Q_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ev=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,rv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ov=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,av=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:R0,alphahash_pars_fragment:P0,alphamap_fragment:I0,alphamap_pars_fragment:L0,alphatest_fragment:D0,alphatest_pars_fragment:U0,aomap_fragment:F0,aomap_pars_fragment:N0,batching_pars_vertex:O0,batching_vertex:B0,begin_vertex:k0,beginnormal_vertex:z0,bsdfs:V0,iridescence_fragment:H0,bumpmap_pars_fragment:G0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:Y0,color_fragment:K0,color_pars_fragment:Z0,color_pars_vertex:j0,color_vertex:J0,common:$0,cube_uv_reflection_fragment:Q0,defaultnormal_vertex:ey,displacementmap_pars_vertex:ty,displacementmap_vertex:ny,emissivemap_fragment:ry,emissivemap_pars_fragment:iy,colorspace_fragment:sy,colorspace_pars_fragment:oy,envmap_fragment:ay,envmap_common_pars_fragment:ly,envmap_pars_fragment:cy,envmap_pars_vertex:uy,envmap_physical_pars_fragment:My,envmap_vertex:fy,fog_vertex:dy,fog_pars_vertex:hy,fog_fragment:py,fog_pars_fragment:my,gradientmap_pars_fragment:gy,lightmap_pars_fragment:xy,lights_lambert_fragment:yy,lights_lambert_pars_fragment:_y,lights_pars_begin:vy,lights_toon_fragment:Sy,lights_toon_pars_fragment:by,lights_phong_fragment:wy,lights_phong_pars_fragment:Ty,lights_physical_fragment:Ay,lights_physical_pars_fragment:Ey,lights_fragment_begin:Cy,lights_fragment_maps:Ry,lights_fragment_end:Py,logdepthbuf_fragment:Iy,logdepthbuf_pars_fragment:Ly,logdepthbuf_pars_vertex:Dy,logdepthbuf_vertex:Uy,map_fragment:Fy,map_pars_fragment:Ny,map_particle_fragment:Oy,map_particle_pars_fragment:By,metalnessmap_fragment:ky,metalnessmap_pars_fragment:zy,morphinstance_vertex:Vy,morphcolor_vertex:Hy,morphnormal_vertex:Gy,morphtarget_pars_vertex:Wy,morphtarget_vertex:qy,normal_fragment_begin:Xy,normal_fragment_maps:Yy,normal_pars_fragment:Ky,normal_pars_vertex:Zy,normal_vertex:jy,normalmap_pars_fragment:Jy,clearcoat_normal_fragment_begin:$y,clearcoat_normal_fragment_maps:Qy,clearcoat_pars_fragment:e_,iridescence_pars_fragment:t_,opaque_fragment:n_,packing:r_,premultiplied_alpha_fragment:i_,project_vertex:s_,dithering_fragment:o_,dithering_pars_fragment:a_,roughnessmap_fragment:l_,roughnessmap_pars_fragment:c_,shadowmap_pars_fragment:u_,shadowmap_pars_vertex:f_,shadowmap_vertex:d_,shadowmask_pars_fragment:h_,skinbase_vertex:p_,skinning_pars_vertex:m_,skinning_vertex:g_,skinnormal_vertex:x_,specularmap_fragment:y_,specularmap_pars_fragment:__,tonemapping_fragment:v_,tonemapping_pars_fragment:M_,transmission_fragment:S_,transmission_pars_fragment:b_,uv_pars_fragment:w_,uv_pars_vertex:T_,uv_vertex:A_,worldpos_vertex:E_,background_vert:C_,background_frag:R_,backgroundCube_vert:P_,backgroundCube_frag:I_,cube_vert:L_,cube_frag:D_,depth_vert:U_,depth_frag:F_,distanceRGBA_vert:N_,distanceRGBA_frag:O_,equirect_vert:B_,equirect_frag:k_,linedashed_vert:z_,linedashed_frag:V_,meshbasic_vert:H_,meshbasic_frag:G_,meshlambert_vert:W_,meshlambert_frag:q_,meshmatcap_vert:X_,meshmatcap_frag:Y_,meshnormal_vert:K_,meshnormal_frag:Z_,meshphong_vert:j_,meshphong_frag:J_,meshphysical_vert:$_,meshphysical_frag:Q_,meshtoon_vert:ev,meshtoon_frag:tv,points_vert:nv,points_frag:rv,shadow_vert:iv,shadow_frag:sv,sprite_vert:ov,sprite_frag:av},Ee={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},cr={basic:{uniforms:en([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:en([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:en([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:en([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:en([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:en([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:en([Ee.points,Ee.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:en([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:en([Ee.common,Ee.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:en([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:en([Ee.sprite,Ee.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:en([Ee.common,Ee.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:en([Ee.lights,Ee.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};cr.physical={uniforms:en([cr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var dc={r:0,b:0,g:0},Ei=new kn,lv=new Je;function cv(r,e,t,n,i,s,o){let a=new Oe(0),l=s===!0?0:1,c,u,f=null,d=0,h=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,E=g(_);E===null?p(a,l):E&&E.isColor&&(p(E,1),y=!0);let A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(_,y){let E=g(y);E&&(E.isCubeTexture||E.mapping===Vo)?(u===void 0&&(u=new nt(new Br(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Ai(cr.backgroundCube.uniforms),vertexShader:cr.backgroundCube.vertexShader,fragmentShader:cr.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ei.copy(y.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lv.makeRotationFromEuler(Ei)),u.material.toneMapped=at.getTransfer(E.colorSpace)!==xt,(f!==E||d!==E.version||h!==r.toneMapping)&&(u.material.needsUpdate=!0,f=E,d=E.version,h=r.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new nt(new vn(2,2),new Yt({name:"BackgroundMaterial",uniforms:Ai(cr.background.uniforms),vertexShader:cr.background.vertexShader,fragmentShader:cr.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=at.getTransfer(E.colorSpace)!==xt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,f=E,d=E.version,h=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(dc,nd(r)),n.buffers.color.setClear(dc.r,dc.g,dc.b,y,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:m,dispose:M}}function uv(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(w,D,P,T,N){let z=!1,S=f(T,P,D);s!==S&&(s=S,c(s.object)),z=h(w,T,P,N),z&&g(w,T,P,N),N!==null&&e.update(N,r.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(w,D,P,T),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return r.createVertexArray()}function c(w){return r.bindVertexArray(w)}function u(w){return r.deleteVertexArray(w)}function f(w,D,P){let T=P.wireframe===!0,N=n[w.id];N===void 0&&(N={},n[w.id]=N);let z=N[D.id];z===void 0&&(z={},N[D.id]=z);let S=z[T];return S===void 0&&(S=d(l()),z[T]=S),S}function d(w){let D=[],P=[],T=[];for(let N=0;N<t;N++)D[N]=0,P[N]=0,T[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:T,object:w,attributes:{},index:null}}function h(w,D,P,T){let N=s.attributes,z=D.attributes,S=0,F=P.getAttributes();for(let C in F)if(F[C].location>=0){let H=N[C],Y=z[C];if(Y===void 0&&(C==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),C==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor)),H===void 0||H.attribute!==Y||Y&&H.data!==Y.data)return!0;S++}return s.attributesNum!==S||s.index!==T}function g(w,D,P,T){let N={},z=D.attributes,S=0,F=P.getAttributes();for(let C in F)if(F[C].location>=0){let H=z[C];H===void 0&&(C==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),C==="instanceColor"&&w.instanceColor&&(H=w.instanceColor));let Y={};Y.attribute=H,H&&H.data&&(Y.data=H.data),N[C]=Y,S++}s.attributes=N,s.attributesNum=S,s.index=T}function x(){let w=s.newAttributes;for(let D=0,P=w.length;D<P;D++)w[D]=0}function m(w){p(w,0)}function p(w,D){let P=s.newAttributes,T=s.enabledAttributes,N=s.attributeDivisors;P[w]=1,T[w]===0&&(r.enableVertexAttribArray(w),T[w]=1),N[w]!==D&&(r.vertexAttribDivisor(w,D),N[w]=D)}function M(){let w=s.newAttributes,D=s.enabledAttributes;for(let P=0,T=D.length;P<T;P++)D[P]!==w[P]&&(r.disableVertexAttribArray(P),D[P]=0)}function _(w,D,P,T,N,z,S){S===!0?r.vertexAttribIPointer(w,D,P,N,z):r.vertexAttribPointer(w,D,P,T,N,z)}function y(w,D,P,T){x();let N=T.attributes,z=P.getAttributes(),S=D.defaultAttributeValues;for(let F in z){let C=z[F];if(C.location>=0){let k=N[F];if(k===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(k=w.instanceColor)),k!==void 0){let H=k.normalized,Y=k.itemSize,ie=e.get(k);if(ie===void 0)continue;let ue=ie.buffer,he=ie.type,me=ie.bytesPerElement,K=he===r.INT||he===r.UNSIGNED_INT||k.gpuType===Pl;if(k.isInterleavedBufferAttribute){let ce=k.data,pe=ce.stride,fe=k.offset;if(ce.isInstancedInterleavedBuffer){for(let _e=0;_e<C.locationSize;_e++)p(C.location+_e,ce.meshPerAttribute);w.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let _e=0;_e<C.locationSize;_e++)m(C.location+_e);r.bindBuffer(r.ARRAY_BUFFER,ue);for(let _e=0;_e<C.locationSize;_e++)_(C.location+_e,Y/C.locationSize,he,H,pe*me,(fe+Y/C.locationSize*_e)*me,K)}else{if(k.isInstancedBufferAttribute){for(let ce=0;ce<C.locationSize;ce++)p(C.location+ce,k.meshPerAttribute);w.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ce=0;ce<C.locationSize;ce++)m(C.location+ce);r.bindBuffer(r.ARRAY_BUFFER,ue);for(let ce=0;ce<C.locationSize;ce++)_(C.location+ce,Y/C.locationSize,he,H,Y*me,Y/C.locationSize*ce*me,K)}}else if(S!==void 0){let H=S[F];if(H!==void 0)switch(H.length){case 2:r.vertexAttrib2fv(C.location,H);break;case 3:r.vertexAttrib3fv(C.location,H);break;case 4:r.vertexAttrib4fv(C.location,H);break;default:r.vertexAttrib1fv(C.location,H)}}}}M()}function E(){U();for(let w in n){let D=n[w];for(let P in D){let T=D[P];for(let N in T)u(T[N].object),delete T[N];delete D[P]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;let D=n[w.id];for(let P in D){let T=D[P];for(let N in T)u(T[N].object),delete T[N];delete D[P]}delete n[w.id]}function I(w){for(let D in n){let P=n[D];if(P[w.id]===void 0)continue;let T=P[w.id];for(let N in T)u(T[N].object),delete T[N];delete P[w.id]}}function U(){v(),o=!0,s!==i&&(s=i,c(s.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:U,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function fv(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(r.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];t.update(h,n,1)}function l(c,u,f,d){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function dv(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(I){return!(I!==Mn&&n.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let U=I===ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Gn&&n.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Rn&&!U)}function l(I){if(I==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:E,maxSamples:A}}function hv(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Jn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||i;return i=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=r.get(f);if(!i||g===null||g.length===0||s&&!m)s?u(null):c();else{let M=s?0:n,_=M*4,y=p.clippingState||null;l.value=y,y=u(g,d,_,h);for(let E=0;E!==_;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=h+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=h;_!==x;++_,y+=4)o.copy(f[_]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function pv(r){let e=new WeakMap;function t(o,a){return a===El?o.mapping=bi:a===Cl&&(o.mapping=wi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===El||a===Cl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new el(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Rs=4,Sm=[.125,.215,.35,.446,.526,.582],Pi=20,ad=new Si,bm=new Oe,ld=null,cd=0,ud=0,fd=!1,Ri=(1+Math.sqrt(5))/2,Cs=1/Ri,wm=[new O(-Ri,Cs,0),new O(Ri,Cs,0),new O(-Cs,0,Ri),new O(Cs,0,Ri),new O(0,Ri,-Cs),new O(0,Ri,Cs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],mv=new O,mc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=mv}=s;ld=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel(),fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Em(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ld,cd,ud),this._renderer.xr.enabled=fd,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bi||e.mapping===wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ld=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel(),fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:ws,format:Mn,colorSpace:jt,depthBuffer:!1},i=Tm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tm(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gv(s)),this._blurMaterial=xv(s,e,t)}return i}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,ad)}_sceneToCubeUV(e,t,n,i,s){let l=new At(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(bm),f.toneMapping=Ar,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null));let x=new mt({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),m=new nt(new Br,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(bm),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[_],s.y,s.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[_]));let E=this._cubeSize;hc(i,y*E,_>2?E:0,E,E),f.setRenderTarget(i),p&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===bi||e.mapping===wi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Em()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Am());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new nt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;hc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ad)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=wm[(i-s-1)%wm.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new nt(this._lodPlanes[i],c),d=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Pi-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):Pi;m>Pi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);let p=[],M=0;for(let I=0;I<Pi;++I){let U=I/x,v=Math.exp(-U*U/2);p.push(v),I===0?M+=v:I<m&&(M+=2*v)}for(let I=0;I<p.length;I++)p[I]=p[I]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let y=this._sizeLods[i],E=3*y*(i>_-Rs?i-_+Rs:0),A=4*(this._cubeSize-y);hc(t,E,A,3*y,2*y),l.setRenderTarget(t),l.render(f,ad)}};function gv(r){let e=[],t=[],n=[],i=r,s=r-Rs+1+Sm.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Rs?l=Sm[o-r+Rs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*h),_=new Float32Array(m*g*h),y=new Float32Array(p*g*h);for(let A=0;A<h;A++){let I=A%3*2/3-1,U=A>2?0:-1,v=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];M.set(v,x*g*A),_.set(d,m*g*A);let w=[A,A,A,A,A,A];y.set(w,p*g*A)}let E=new Tt;E.setAttribute("position",new Dt(M,x)),E.setAttribute("uv",new Dt(_,m)),E.setAttribute("faceIndex",new Dt(y,p)),e.push(E),i>Rs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Tm(r,e,t){let n=new nr(r,e,t);return n.texture.mapping=Vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hc(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function xv(r,e,t){let n=new Float32Array(Pi),i=new O(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function Am(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function Em(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function Md(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function yv(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===El||l===Cl,u=l===bi||l===wi;if(c||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new mc(r)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&i(h)?(t===null&&(t=new mc(r)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function _v(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&cs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function vv(r,e,t,n){let i={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let h=s.get(d);h&&(e.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let h in d)e.update(d[h],r.ARRAY_BUFFER)}function c(f){let d=[],h=f.index,g=f.attributes.position,x=0;if(h!==null){let M=h.array;x=h.version;for(let _=0,y=M.length;_<y;_+=3){let E=M[_+0],A=M[_+1],I=M[_+2];d.push(E,A,A,I,I,E)}}else if(g!==void 0){let M=g.array;x=g.version;for(let _=0,y=M.length/3-1;_<y;_+=3){let E=_+0,A=_+1,I=_+2;d.push(E,A,A,I,I,E)}}else return;let m=new(td(d)?po:ho)(d,1);m.version=x;let p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){let d=s.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Mv(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*o),t.update(h,n,1)}function c(d,h,g){g!==0&&(r.drawElementsInstanced(n,h,s,d*o,g),t.update(h,n,g))}function u(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,n,1)}function f(d,h,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,h[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=h[M]*x[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Sv(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function bv(r,e,t){let n=new WeakMap,i=new dt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let v=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;h===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*E*4*f),I=new uo(A,y,E,f);I.type=Rn,I.needsUpdate=!0;let U=_*4;for(let w=0;w<f;w++){let D=m[w],P=p[w],T=M[w],N=y*E*4*w;for(let z=0;z<D.count;z++){let S=z*U;h===!0&&(i.fromBufferAttribute(D,z),A[N+S+0]=i.x,A[N+S+1]=i.y,A[N+S+2]=i.z,A[N+S+3]=0),g===!0&&(i.fromBufferAttribute(P,z),A[N+S+4]=i.x,A[N+S+5]=i.y,A[N+S+6]=i.z,A[N+S+7]=0),x===!0&&(i.fromBufferAttribute(T,z),A[N+S+8]=i.x,A[N+S+9]=i.y,A[N+S+10]=i.z,A[N+S+11]=T.itemSize===4?i.w:1)}}d={count:f,texture:I,size:new be(y,E)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function wv(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(i.get(f)!==c&&(e.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return f}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Xm=new Xt,Cm=new bo(1,1),Ym=new uo,Km=new $a,Zm=new go,Rm=[],Pm=[],Im=new Float32Array(16),Lm=new Float32Array(9),Dm=new Float32Array(4);function Is(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Rm[i];if(s===void 0&&(s=new Float32Array(i),Rm[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Gt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Wt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function gc(r,e){let t=Pm[e];t===void 0&&(t=new Int32Array(e),Pm[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Tv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Av(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;r.uniform2fv(this.addr,e),Wt(t,e)}}function Ev(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;r.uniform3fv(this.addr,e),Wt(t,e)}}function Cv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;r.uniform4fv(this.addr,e),Wt(t,e)}}function Rv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Dm.set(n),r.uniformMatrix2fv(this.addr,!1,Dm),Wt(t,n)}}function Pv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Lm.set(n),r.uniformMatrix3fv(this.addr,!1,Lm),Wt(t,n)}}function Iv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Im.set(n),r.uniformMatrix4fv(this.addr,!1,Im),Wt(t,n)}}function Lv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Dv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;r.uniform2iv(this.addr,e),Wt(t,e)}}function Uv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;r.uniform3iv(this.addr,e),Wt(t,e)}}function Fv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;r.uniform4iv(this.addr,e),Wt(t,e)}}function Nv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ov(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;r.uniform2uiv(this.addr,e),Wt(t,e)}}function Bv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;r.uniform3uiv(this.addr,e),Wt(t,e)}}function kv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;r.uniform4uiv(this.addr,e),Wt(t,e)}}function zv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Cm.compareFunction=Jf,s=Cm):s=Xm,t.setTexture2D(e||s,i)}function Vv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Km,i)}function Hv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Zm,i)}function Gv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ym,i)}function Wv(r){switch(r){case 5126:return Tv;case 35664:return Av;case 35665:return Ev;case 35666:return Cv;case 35674:return Rv;case 35675:return Pv;case 35676:return Iv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Uv;case 35669:case 35673:return Fv;case 5125:return Nv;case 36294:return Ov;case 36295:return Bv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}function qv(r,e){r.uniform1fv(this.addr,e)}function Xv(r,e){let t=Is(e,this.size,2);r.uniform2fv(this.addr,t)}function Yv(r,e){let t=Is(e,this.size,3);r.uniform3fv(this.addr,t)}function Kv(r,e){let t=Is(e,this.size,4);r.uniform4fv(this.addr,t)}function Zv(r,e){let t=Is(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function jv(r,e){let t=Is(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Jv(r,e){let t=Is(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function $v(r,e){r.uniform1iv(this.addr,e)}function Qv(r,e){r.uniform2iv(this.addr,e)}function eM(r,e){r.uniform3iv(this.addr,e)}function tM(r,e){r.uniform4iv(this.addr,e)}function nM(r,e){r.uniform1uiv(this.addr,e)}function rM(r,e){r.uniform2uiv(this.addr,e)}function iM(r,e){r.uniform3uiv(this.addr,e)}function sM(r,e){r.uniform4uiv(this.addr,e)}function oM(r,e,t){let n=this.cache,i=e.length,s=gc(t,i);Gt(n,s)||(r.uniform1iv(this.addr,s),Wt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Xm,s[o])}function aM(r,e,t){let n=this.cache,i=e.length,s=gc(t,i);Gt(n,s)||(r.uniform1iv(this.addr,s),Wt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Km,s[o])}function lM(r,e,t){let n=this.cache,i=e.length,s=gc(t,i);Gt(n,s)||(r.uniform1iv(this.addr,s),Wt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Zm,s[o])}function cM(r,e,t){let n=this.cache,i=e.length,s=gc(t,i);Gt(n,s)||(r.uniform1iv(this.addr,s),Wt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ym,s[o])}function uM(r){switch(r){case 5126:return qv;case 35664:return Xv;case 35665:return Yv;case 35666:return Kv;case 35674:return Zv;case 35675:return jv;case 35676:return Jv;case 5124:case 35670:return $v;case 35667:case 35671:return Qv;case 35668:case 35672:return eM;case 35669:case 35673:return tM;case 5125:return nM;case 36294:return rM;case 36295:return iM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return aM;case 35680:case 36300:case 36308:case 36293:return lM;case 36289:case 36303:case 36311:case 36292:return cM}}var hd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wv(t.type)}},pd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uM(t.type)}},md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},dd=/(\w+)(\])?(\[|\.)?/g;function Um(r,e){r.seq.push(e),r.map[e.id]=e}function fM(r,e,t){let n=r.name,i=n.length;for(dd.lastIndex=0;;){let s=dd.exec(n),o=dd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Um(t,c===void 0?new hd(a,r,e):new pd(a,r,e));break}else{let f=t.map[a];f===void 0&&(f=new md(a),Um(t,f)),t=f}}}var Ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);fM(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Fm(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var dM=37297,hM=0;function pM(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Nm=new Qe;function mM(r){at._getMatrix(Nm,at.workingColorSpace,r);let e=`mat3( ${Nm.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(r)){case lo:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Om(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+pM(r.getShaderSource(e),a)}else return s}function gM(r,e){let t=mM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xM(r,e){let t;switch(e){case Wp:t="Linear";break;case qp:t="Reinhard";break;case Xp:t="Cineon";break;case Yp:t="ACESFilmic";break;case Zp:t="AgX";break;case jp:t="Neutral";break;case Kp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pc=new O;function yM(){at.getLuminanceCoefficients(pc);let r=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _M(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function vM(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function MM(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Yo(r){return r!==""}function Bm(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function km(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var SM=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(r){return r.replace(SM,wM)}var bM=new Map;function wM(r,e){let t=et[e];if(t===void 0){let n=bM.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gd(t)}var TM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zm(r){return r.replace(TM,AM)}function AM(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Vm(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function EM(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Nf?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===bp?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===lr&&(e="SHADOWMAP_TYPE_VSM"),e}function CM(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case bi:case wi:e="ENVMAP_TYPE_CUBE";break;case Vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function RM(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===wi&&(e="ENVMAP_MODE_REFRACTION"),e}function PM(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case zf:e="ENVMAP_BLENDING_MULTIPLY";break;case Hp:e="ENVMAP_BLENDING_MIX";break;case Gp:e="ENVMAP_BLENDING_ADD";break}return e}function IM(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function LM(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=EM(t),c=CM(t),u=RM(t),f=PM(t),d=IM(t),h=_M(t),g=vM(s),x=i.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yo).join(`
`),p.length>0&&(p+=`
`)):(m=[Vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),p=[Vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ar?"#define TONE_MAPPING":"",t.toneMapping!==Ar?et.tonemapping_pars_fragment:"",t.toneMapping!==Ar?xM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,gM("linearToOutputTexel",t.outputColorSpace),yM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yo).join(`
`)),o=gd(o),o=Bm(o,t),o=km(o,t),a=gd(a),a=Bm(a,t),a=km(a,t),o=zm(o),a=zm(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===$f?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$f?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=M+m+o,y=M+p+a,E=Fm(i,i.VERTEX_SHADER,_),A=Fm(i,i.FRAGMENT_SHADER,y);i.attachShader(x,E),i.attachShader(x,A),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function I(D){if(r.debug.checkShaderErrors){let P=i.getProgramInfoLog(x)||"",T=i.getShaderInfoLog(E)||"",N=i.getShaderInfoLog(A)||"",z=P.trim(),S=T.trim(),F=N.trim(),C=!0,k=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(C=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,E,A);else{let H=Om(i,E,"vertex"),Y=Om(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+H+`
`+Y)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(S===""||F==="")&&(k=!1);k&&(D.diagnostics={runnable:C,programLog:z,vertexShader:{log:S,prefix:m},fragmentShader:{log:F,prefix:p}})}i.deleteShader(E),i.deleteShader(A),U=new Ps(i,x),v=MM(i,x)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let v;this.getAttributes=function(){return v===void 0&&I(this),v};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,dM)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var DM=0,xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yd(e),t.set(e,n)),n}},yd=class{constructor(e){this.id=DM++,this.code=e,this.usedTimes=0}};function UM(r,e,t,n,i,s,o){let a=new fo,l=new xd,c=new Set,u=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures,h=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,w,D,P,T){let N=P.fog,z=T.geometry,S=v.isMeshStandardMaterial?P.environment:null,F=(v.isMeshStandardMaterial?t:e).get(v.envMap||S),C=F&&F.mapping===Vo?F.image.height:null,k=g[v.type];v.precision!==null&&(h=i.getMaxPrecision(v.precision),h!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));let H=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Y=H!==void 0?H.length:0,ie=0;z.morphAttributes.position!==void 0&&(ie=1),z.morphAttributes.normal!==void 0&&(ie=2),z.morphAttributes.color!==void 0&&(ie=3);let ue,he,me,K;if(k){let ct=cr[k];ue=ct.vertexShader,he=ct.fragmentShader}else ue=v.vertexShader,he=v.fragmentShader,l.update(v),me=l.getVertexShaderID(v),K=l.getFragmentShaderID(v);let ce=r.getRenderTarget(),pe=r.state.buffers.depth.getReversed(),fe=T.isInstancedMesh===!0,_e=T.isBatchedMesh===!0,Me=!!v.map,He=!!v.matcap,B=!!F,oe=!!v.aoMap,se=!!v.lightMap,Z=!!v.bumpMap,ee=!!v.normalMap,j=!!v.displacementMap,re=!!v.emissiveMap,le=!!v.metalnessMap,Ne=!!v.roughnessMap,Be=v.anisotropy>0,L=v.clearcoat>0,b=v.dispersion>0,W=v.iridescence>0,Q=v.sheen>0,de=v.transmission>0,te=Be&&!!v.anisotropyMap,Te=L&&!!v.clearcoatMap,Se=L&&!!v.clearcoatNormalMap,Fe=L&&!!v.clearcoatRoughnessMap,Ue=W&&!!v.iridescenceMap,ge=W&&!!v.iridescenceThicknessMap,Ce=Q&&!!v.sheenColorMap,We=Q&&!!v.sheenRoughnessMap,Ie=!!v.specularMap,Ae=!!v.specularColorMap,je=!!v.specularIntensityMap,V=de&&!!v.transmissionMap,ye=de&&!!v.thicknessMap,we=!!v.gradientMap,Le=!!v.alphaMap,xe=v.alphaTest>0,ae=!!v.alphaHash,Re=!!v.extensions,ze=Ar;v.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ze=r.toneMapping);let _t={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:ue,fragmentShader:he,defines:v.defines,customVertexShaderID:me,customFragmentShaderID:K,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:_e,batchingColor:_e&&T._colorsTexture!==null,instancing:fe,instancingColor:fe&&T.instanceColor!==null,instancingMorph:fe&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?r.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:jt,alphaToCoverage:!!v.alphaToCoverage,map:Me,matcap:He,envMap:B,envMapMode:B&&F.mapping,envMapCubeUVHeight:C,aoMap:oe,lightMap:se,bumpMap:Z,normalMap:ee,displacementMap:d&&j,emissiveMap:re,normalMapObjectSpace:ee&&v.normalMapType===im,normalMapTangentSpace:ee&&v.normalMapType===jf,metalnessMap:le,roughnessMap:Ne,anisotropy:Be,anisotropyMap:te,clearcoat:L,clearcoatMap:Te,clearcoatNormalMap:Se,clearcoatRoughnessMap:Fe,dispersion:b,iridescence:W,iridescenceMap:Ue,iridescenceThicknessMap:ge,sheen:Q,sheenColorMap:Ce,sheenRoughnessMap:We,specularMap:Ie,specularColorMap:Ae,specularIntensityMap:je,transmission:de,transmissionMap:V,thicknessMap:ye,gradientMap:we,opaque:v.transparent===!1&&v.blending===ai&&v.alphaToCoverage===!1,alphaMap:Le,alphaTest:xe,alphaHash:ae,combine:v.combine,mapUv:Me&&x(v.map.channel),aoMapUv:oe&&x(v.aoMap.channel),lightMapUv:se&&x(v.lightMap.channel),bumpMapUv:Z&&x(v.bumpMap.channel),normalMapUv:ee&&x(v.normalMap.channel),displacementMapUv:j&&x(v.displacementMap.channel),emissiveMapUv:re&&x(v.emissiveMap.channel),metalnessMapUv:le&&x(v.metalnessMap.channel),roughnessMapUv:Ne&&x(v.roughnessMap.channel),anisotropyMapUv:te&&x(v.anisotropyMap.channel),clearcoatMapUv:Te&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Se&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:We&&x(v.sheenRoughnessMap.channel),specularMapUv:Ie&&x(v.specularMap.channel),specularColorMapUv:Ae&&x(v.specularColorMap.channel),specularIntensityMapUv:je&&x(v.specularIntensityMap.channel),transmissionMapUv:V&&x(v.transmissionMap.channel),thicknessMapUv:ye&&x(v.thicknessMap.channel),alphaMapUv:Le&&x(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ee||Be),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!z.attributes.uv&&(Me||Le),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pe,skinning:T.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ie,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:ze,decodeVideoTexture:Me&&v.map.isVideoTexture===!0&&at.getTransfer(v.map.colorSpace)===xt,decodeVideoTextureEmissive:re&&v.emissiveMap.isVideoTexture===!0&&at.getTransfer(v.emissiveMap.colorSpace)===xt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ut,flipSided:v.side===Ht,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Re&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&v.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function p(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)w.push(D),w.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(M(w,v),_(w,v),w.push(r.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function M(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function _(v,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let w=g[v.type],D;if(w){let P=cr[w];D=mm.clone(P.uniforms)}else D=v.uniforms;return D}function E(v,w){let D;for(let P=0,T=u.length;P<T;P++){let N=u[P];if(N.cacheKey===w){D=N,++D.usedTimes;break}}return D===void 0&&(D=new LM(r,w,v,s),u.push(D)),D}function A(v){if(--v.usedTimes===0){let w=u.indexOf(v);u[w]=u[u.length-1],u.pop(),v.destroy()}}function I(v){l.remove(v)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:A,releaseShaderCache:I,programs:u,dispose:U}}function FM(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function NM(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Hm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Gm(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(f,d,h,g,x,m){let p=r[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},r[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function a(f,d,h,g,x,m){let p=o(f,d,h,g,x,m);h.transmission>0?n.push(p):h.transparent===!0?i.push(p):t.push(p)}function l(f,d,h,g,x,m){let p=o(f,d,h,g,x,m);h.transmission>0?n.unshift(p):h.transparent===!0?i.unshift(p):t.unshift(p)}function c(f,d){t.length>1&&t.sort(f||NM),n.length>1&&n.sort(d||Hm),i.length>1&&i.sort(d||Hm)}function u(){for(let f=e,d=r.length;f<d;f++){let h=r[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function OM(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new Gm,r.set(n,[o])):i>=s.length?(o=new Gm,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function BM(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Oe};break;case"SpotLight":t={position:new O,direction:new O,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new O,halfWidth:new O,halfHeight:new O};break}return r[e.id]=t,t}}}function kM(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var zM=0;function VM(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function HM(r){let e=new BM,t=kM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let i=new O,s=new Je,o=new Je;function a(c){let u=0,f=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let h=0,g=0,x=0,m=0,p=0,M=0,_=0,y=0,E=0,A=0,I=0;c.sort(VM);for(let v=0,w=c.length;v<w;v++){let D=c[v],P=D.color,T=D.intensity,N=D.distance,z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=P.r*T,f+=P.g*T,d+=P.b*T;else if(D.isLightProbe){for(let S=0;S<9;S++)n.probe[S].addScaledVector(D.sh.coefficients[S],T);I++}else if(D.isDirectionalLight){let S=e.get(D);if(S.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,C=t.get(D);C.shadowIntensity=F.intensity,C.shadowBias=F.bias,C.shadowNormalBias=F.normalBias,C.shadowRadius=F.radius,C.shadowMapSize=F.mapSize,n.directionalShadow[h]=C,n.directionalShadowMap[h]=z,n.directionalShadowMatrix[h]=D.shadow.matrix,M++}n.directional[h]=S,h++}else if(D.isSpotLight){let S=e.get(D);S.position.setFromMatrixPosition(D.matrixWorld),S.color.copy(P).multiplyScalar(T),S.distance=N,S.coneCos=Math.cos(D.angle),S.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),S.decay=D.decay,n.spot[x]=S;let F=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,F.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[x]=F.matrix,D.castShadow){let C=t.get(D);C.shadowIntensity=F.intensity,C.shadowBias=F.bias,C.shadowNormalBias=F.normalBias,C.shadowRadius=F.radius,C.shadowMapSize=F.mapSize,n.spotShadow[x]=C,n.spotShadowMap[x]=z,y++}x++}else if(D.isRectAreaLight){let S=e.get(D);S.color.copy(P).multiplyScalar(T),S.halfWidth.set(D.width*.5,0,0),S.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=S,m++}else if(D.isPointLight){let S=e.get(D);if(S.color.copy(D.color).multiplyScalar(D.intensity),S.distance=D.distance,S.decay=D.decay,D.castShadow){let F=D.shadow,C=t.get(D);C.shadowIntensity=F.intensity,C.shadowBias=F.bias,C.shadowNormalBias=F.normalBias,C.shadowRadius=F.radius,C.shadowMapSize=F.mapSize,C.shadowCameraNear=F.camera.near,C.shadowCameraFar=F.camera.far,n.pointShadow[g]=C,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=D.shadow.matrix,_++}n.point[g]=S,g++}else if(D.isHemisphereLight){let S=e.get(D);S.skyColor.copy(D.color).multiplyScalar(T),S.groundColor.copy(D.groundColor).multiplyScalar(T),n.hemi[p]=S,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==h||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==M||U.numPointShadows!==_||U.numSpotShadows!==y||U.numSpotMaps!==E||U.numLightProbes!==I)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,U.directionalLength=h,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=M,U.numPointShadows=_,U.numSpotShadows=y,U.numSpotMaps=E,U.numLightProbes=I,n.version=zM++)}function l(c,u){let f=0,d=0,h=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let _=c[p];if(_.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(_.isSpotLight){let y=n.spot[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Wm(r){let e=new HM(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function GM(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new Wm(r),e.set(i,[a])):s>=o.length?(a=new Wm(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var WM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function XM(r,e,t){let n=new ms,i=new be,s=new be,o=new dt,a=new ul({depthPacking:rm}),l=new fl,c={},u=t.maxTextureSize,f={[Bn]:Ht,[Ht]:Bn,[Ut]:Ut},d=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:WM,fragmentShader:qM}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nf;let p=this.type;this.render=function(A,I,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let v=r.getRenderTarget(),w=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),P=r.state;P.setBlending(Tr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let T=p!==lr&&this.type===lr,N=p===lr&&this.type!==lr;for(let z=0,S=A.length;z<S;z++){let F=A[z],C=F.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;i.copy(C.mapSize);let k=C.getFrameExtents();if(i.multiply(k),s.copy(C.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/k.x),i.x=s.x*k.x,C.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/k.y),i.y=s.y*k.y,C.mapSize.y=s.y)),C.map===null||T===!0||N===!0){let Y=this.type!==lr?{minFilter:Zt,magFilter:Zt}:{};C.map!==null&&C.map.dispose(),C.map=new nr(i.x,i.y,Y),C.map.texture.name=F.name+".shadowMap",C.camera.updateProjectionMatrix()}r.setRenderTarget(C.map),r.clear();let H=C.getViewportCount();for(let Y=0;Y<H;Y++){let ie=C.getViewport(Y);o.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),P.viewport(o),C.updateMatrices(F,Y),n=C.getFrustum(),y(I,U,C.camera,F,this.type)}C.isPointLightShadow!==!0&&this.type===lr&&M(C,U),C.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(v,w,D)};function M(A,I){let U=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new nr(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(I,null,U,d,x,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(I,null,U,h,x,null)}function _(A,I,U,v){let w=null,D=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)w=D;else if(w=U.isPointLight===!0?l:a,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let P=w.uuid,T=I.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let z=N[T];z===void 0&&(z=w.clone(),N[T]=z,I.addEventListener("dispose",E)),w=z}if(w.visible=I.visible,w.wireframe=I.wireframe,v===lr?w.side=I.shadowSide!==null?I.shadowSide:I.side:w.side=I.shadowSide!==null?I.shadowSide:f[I.side],w.alphaMap=I.alphaMap,w.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,w.map=I.map,w.clipShadows=I.clipShadows,w.clippingPlanes=I.clippingPlanes,w.clipIntersection=I.clipIntersection,w.displacementMap=I.displacementMap,w.displacementScale=I.displacementScale,w.displacementBias=I.displacementBias,w.wireframeLinewidth=I.wireframeLinewidth,w.linewidth=I.linewidth,U.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=r.properties.get(w);P.light=U}return w}function y(A,I,U,v,w){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===lr)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let T=e.update(A),N=A.material;if(Array.isArray(N)){let z=T.groups;for(let S=0,F=z.length;S<F;S++){let C=z[S],k=N[C.materialIndex];if(k&&k.visible){let H=_(A,k,v,w);A.onBeforeShadow(r,A,I,U,T,H,C),r.renderBufferDirect(U,null,T,H,A,C),A.onAfterShadow(r,A,I,U,T,H,C)}}}else if(N.visible){let z=_(A,N,v,w);A.onBeforeShadow(r,A,I,U,T,z,null),r.renderBufferDirect(U,null,T,z,A,null),A.onAfterShadow(r,A,I,U,T,z,null)}}let P=A.children;for(let T=0,N=P.length;T<N;T++)y(P[T],I,U,v,w)}function E(A){A.target.removeEventListener("dispose",E);for(let U in c){let v=c[U],w=A.target.uuid;w in v&&(v[w].dispose(),delete v[w])}}}var YM={[vl]:Ml,[Sl]:Tl,[bl]:Al,[li]:wl,[Ml]:vl,[Tl]:Sl,[Al]:bl,[wl]:li};function KM(r,e){function t(){let V=!1,ye=new dt,we=null,Le=new dt(0,0,0,0);return{setMask:function(xe){we!==xe&&!V&&(r.colorMask(xe,xe,xe,xe),we=xe)},setLocked:function(xe){V=xe},setClear:function(xe,ae,Re,ze,_t){_t===!0&&(xe*=ze,ae*=ze,Re*=ze),ye.set(xe,ae,Re,ze),Le.equals(ye)===!1&&(r.clearColor(xe,ae,Re,ze),Le.copy(ye))},reset:function(){V=!1,we=null,Le.set(-1,0,0,0)}}}function n(){let V=!1,ye=!1,we=null,Le=null,xe=null;return{setReversed:function(ae){if(ye!==ae){let Re=e.get("EXT_clip_control");ae?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ye=ae;let ze=xe;xe=null,this.setClear(ze)}},getReversed:function(){return ye},setTest:function(ae){ae?ce(r.DEPTH_TEST):pe(r.DEPTH_TEST)},setMask:function(ae){we!==ae&&!V&&(r.depthMask(ae),we=ae)},setFunc:function(ae){if(ye&&(ae=YM[ae]),Le!==ae){switch(ae){case vl:r.depthFunc(r.NEVER);break;case Ml:r.depthFunc(r.ALWAYS);break;case Sl:r.depthFunc(r.LESS);break;case li:r.depthFunc(r.LEQUAL);break;case bl:r.depthFunc(r.EQUAL);break;case wl:r.depthFunc(r.GEQUAL);break;case Tl:r.depthFunc(r.GREATER);break;case Al:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Le=ae}},setLocked:function(ae){V=ae},setClear:function(ae){xe!==ae&&(ye&&(ae=1-ae),r.clearDepth(ae),xe=ae)},reset:function(){V=!1,we=null,Le=null,xe=null,ye=!1}}}function i(){let V=!1,ye=null,we=null,Le=null,xe=null,ae=null,Re=null,ze=null,_t=null;return{setTest:function(ct){V||(ct?ce(r.STENCIL_TEST):pe(r.STENCIL_TEST))},setMask:function(ct){ye!==ct&&!V&&(r.stencilMask(ct),ye=ct)},setFunc:function(ct,Ln,wn){(we!==ct||Le!==Ln||xe!==wn)&&(r.stencilFunc(ct,Ln,wn),we=ct,Le=Ln,xe=wn)},setOp:function(ct,Ln,wn){(ae!==ct||Re!==Ln||ze!==wn)&&(r.stencilOp(ct,Ln,wn),ae=ct,Re=Ln,ze=wn)},setLocked:function(ct){V=ct},setClear:function(ct){_t!==ct&&(r.clearStencil(ct),_t=ct)},reset:function(){V=!1,ye=null,we=null,Le=null,xe=null,ae=null,Re=null,ze=null,_t=null}}}let s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,h=[],g=null,x=!1,m=null,p=null,M=null,_=null,y=null,E=null,A=null,I=new Oe(0,0,0),U=0,v=!1,w=null,D=null,P=null,T=null,N=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),S=!1,F=0,C=r.getParameter(r.VERSION);C.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(C)[1]),S=F>=1):C.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),S=F>=2);let k=null,H={},Y=r.getParameter(r.SCISSOR_BOX),ie=r.getParameter(r.VIEWPORT),ue=new dt().fromArray(Y),he=new dt().fromArray(ie);function me(V,ye,we,Le){let xe=new Uint8Array(4),ae=r.createTexture();r.bindTexture(V,ae),r.texParameteri(V,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(V,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Re=0;Re<we;Re++)V===r.TEXTURE_3D||V===r.TEXTURE_2D_ARRAY?r.texImage3D(ye,0,r.RGBA,1,1,Le,0,r.RGBA,r.UNSIGNED_BYTE,xe):r.texImage2D(ye+Re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xe);return ae}let K={};K[r.TEXTURE_2D]=me(r.TEXTURE_2D,r.TEXTURE_2D,1),K[r.TEXTURE_CUBE_MAP]=me(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[r.TEXTURE_2D_ARRAY]=me(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),K[r.TEXTURE_3D]=me(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(r.DEPTH_TEST),o.setFunc(li),Z(!1),ee(Ff),ce(r.CULL_FACE),oe(Tr);function ce(V){u[V]!==!0&&(r.enable(V),u[V]=!0)}function pe(V){u[V]!==!1&&(r.disable(V),u[V]=!1)}function fe(V,ye){return f[V]!==ye?(r.bindFramebuffer(V,ye),f[V]=ye,V===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=ye),V===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=ye),!0):!1}function _e(V,ye){let we=h,Le=!1;if(V){we=d.get(ye),we===void 0&&(we=[],d.set(ye,we));let xe=V.textures;if(we.length!==xe.length||we[0]!==r.COLOR_ATTACHMENT0){for(let ae=0,Re=xe.length;ae<Re;ae++)we[ae]=r.COLOR_ATTACHMENT0+ae;we.length=xe.length,Le=!0}}else we[0]!==r.BACK&&(we[0]=r.BACK,Le=!0);Le&&r.drawBuffers(we)}function Me(V){return g!==V?(r.useProgram(V),g=V,!0):!1}let He={[Or]:r.FUNC_ADD,[Tp]:r.FUNC_SUBTRACT,[Ap]:r.FUNC_REVERSE_SUBTRACT};He[Ep]=r.MIN,He[Cp]=r.MAX;let B={[Rp]:r.ZERO,[Pp]:r.ONE,[Ip]:r.SRC_COLOR,[Ya]:r.SRC_ALPHA,[Op]:r.SRC_ALPHA_SATURATE,[Fp]:r.DST_COLOR,[Dp]:r.DST_ALPHA,[Lp]:r.ONE_MINUS_SRC_COLOR,[Ka]:r.ONE_MINUS_SRC_ALPHA,[Np]:r.ONE_MINUS_DST_COLOR,[Up]:r.ONE_MINUS_DST_ALPHA,[Bp]:r.CONSTANT_COLOR,[kp]:r.ONE_MINUS_CONSTANT_COLOR,[zp]:r.CONSTANT_ALPHA,[Vp]:r.ONE_MINUS_CONSTANT_ALPHA};function oe(V,ye,we,Le,xe,ae,Re,ze,_t,ct){if(V===Tr){x===!0&&(pe(r.BLEND),x=!1);return}if(x===!1&&(ce(r.BLEND),x=!0),V!==wp){if(V!==m||ct!==v){if((p!==Or||y!==Or)&&(r.blendEquation(r.FUNC_ADD),p=Or,y=Or),ct)switch(V){case ai:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Of:r.blendFunc(r.ONE,r.ONE);break;case Bf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case kf:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ai:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Of:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Bf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,_=null,E=null,A=null,I.set(0,0,0),U=0,m=V,v=ct}return}xe=xe||ye,ae=ae||we,Re=Re||Le,(ye!==p||xe!==y)&&(r.blendEquationSeparate(He[ye],He[xe]),p=ye,y=xe),(we!==M||Le!==_||ae!==E||Re!==A)&&(r.blendFuncSeparate(B[we],B[Le],B[ae],B[Re]),M=we,_=Le,E=ae,A=Re),(ze.equals(I)===!1||_t!==U)&&(r.blendColor(ze.r,ze.g,ze.b,_t),I.copy(ze),U=_t),m=V,v=!1}function se(V,ye){V.side===Ut?pe(r.CULL_FACE):ce(r.CULL_FACE);let we=V.side===Ht;ye&&(we=!we),Z(we),V.blending===ai&&V.transparent===!1?oe(Tr):oe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let Le=V.stencilWrite;a.setTest(Le),Le&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),re(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ce(r.SAMPLE_ALPHA_TO_COVERAGE):pe(r.SAMPLE_ALPHA_TO_COVERAGE)}function Z(V){w!==V&&(V?r.frontFace(r.CW):r.frontFace(r.CCW),w=V)}function ee(V){V!==Mp?(ce(r.CULL_FACE),V!==D&&(V===Ff?r.cullFace(r.BACK):V===Sp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):pe(r.CULL_FACE),D=V}function j(V){V!==P&&(S&&r.lineWidth(V),P=V)}function re(V,ye,we){V?(ce(r.POLYGON_OFFSET_FILL),(T!==ye||N!==we)&&(r.polygonOffset(ye,we),T=ye,N=we)):pe(r.POLYGON_OFFSET_FILL)}function le(V){V?ce(r.SCISSOR_TEST):pe(r.SCISSOR_TEST)}function Ne(V){V===void 0&&(V=r.TEXTURE0+z-1),k!==V&&(r.activeTexture(V),k=V)}function Be(V,ye,we){we===void 0&&(k===null?we=r.TEXTURE0+z-1:we=k);let Le=H[we];Le===void 0&&(Le={type:void 0,texture:void 0},H[we]=Le),(Le.type!==V||Le.texture!==ye)&&(k!==we&&(r.activeTexture(we),k=we),r.bindTexture(V,ye||K[V]),Le.type=V,Le.texture=ye)}function L(){let V=H[k];V!==void 0&&V.type!==void 0&&(r.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function b(){try{r.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function W(){try{r.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{r.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{r.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{r.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Te(){try{r.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Se(){try{r.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Fe(){try{r.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ue(){try{r.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{r.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(V){ue.equals(V)===!1&&(r.scissor(V.x,V.y,V.z,V.w),ue.copy(V))}function We(V){he.equals(V)===!1&&(r.viewport(V.x,V.y,V.z,V.w),he.copy(V))}function Ie(V,ye){let we=c.get(ye);we===void 0&&(we=new WeakMap,c.set(ye,we));let Le=we.get(V);Le===void 0&&(Le=r.getUniformBlockIndex(ye,V.name),we.set(V,Le))}function Ae(V,ye){let Le=c.get(ye).get(V);l.get(ye)!==Le&&(r.uniformBlockBinding(ye,Le,V.__bindingPointIndex),l.set(ye,Le))}function je(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},k=null,H={},f={},d=new WeakMap,h=[],g=null,x=!1,m=null,p=null,M=null,_=null,y=null,E=null,A=null,I=new Oe(0,0,0),U=0,v=!1,w=null,D=null,P=null,T=null,N=null,ue.set(0,0,r.canvas.width,r.canvas.height),he.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:pe,bindFramebuffer:fe,drawBuffers:_e,useProgram:Me,setBlending:oe,setMaterial:se,setFlipSided:Z,setCullFace:ee,setLineWidth:j,setPolygonOffset:re,setScissorTest:le,activeTexture:Ne,bindTexture:Be,unbindTexture:L,compressedTexImage2D:b,compressedTexImage3D:W,texImage2D:Ue,texImage3D:ge,updateUBOMapping:Ie,uniformBlockBinding:Ae,texStorage2D:Se,texStorage3D:Fe,texSubImage2D:Q,texSubImage3D:de,compressedTexSubImage2D:te,compressedTexSubImage3D:Te,scissor:Ce,viewport:We,reset:je}}function ZM(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return h?new OffscreenCanvas(L,b):ls("canvas")}function x(L,b,W){let Q=1,de=Be(L);if((de.width>W||de.height>W)&&(Q=W/Math.max(de.width,de.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let te=Math.floor(Q*de.width),Te=Math.floor(Q*de.height);f===void 0&&(f=g(te,Te));let Se=b?g(te,Te):f;return Se.width=te,Se.height=Te,Se.getContext("2d").drawImage(L,0,0,te,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+te+"x"+Te+")."),Se}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){r.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(L,b,W,Q,de=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let te=b;if(b===r.RED&&(W===r.FLOAT&&(te=r.R32F),W===r.HALF_FLOAT&&(te=r.R16F),W===r.UNSIGNED_BYTE&&(te=r.R8)),b===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(te=r.R8UI),W===r.UNSIGNED_SHORT&&(te=r.R16UI),W===r.UNSIGNED_INT&&(te=r.R32UI),W===r.BYTE&&(te=r.R8I),W===r.SHORT&&(te=r.R16I),W===r.INT&&(te=r.R32I)),b===r.RG&&(W===r.FLOAT&&(te=r.RG32F),W===r.HALF_FLOAT&&(te=r.RG16F),W===r.UNSIGNED_BYTE&&(te=r.RG8)),b===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(te=r.RG8UI),W===r.UNSIGNED_SHORT&&(te=r.RG16UI),W===r.UNSIGNED_INT&&(te=r.RG32UI),W===r.BYTE&&(te=r.RG8I),W===r.SHORT&&(te=r.RG16I),W===r.INT&&(te=r.RG32I)),b===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(te=r.RGB8UI),W===r.UNSIGNED_SHORT&&(te=r.RGB16UI),W===r.UNSIGNED_INT&&(te=r.RGB32UI),W===r.BYTE&&(te=r.RGB8I),W===r.SHORT&&(te=r.RGB16I),W===r.INT&&(te=r.RGB32I)),b===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(te=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(te=r.RGBA16UI),W===r.UNSIGNED_INT&&(te=r.RGBA32UI),W===r.BYTE&&(te=r.RGBA8I),W===r.SHORT&&(te=r.RGBA16I),W===r.INT&&(te=r.RGBA32I)),b===r.RGB&&(W===r.UNSIGNED_INT_5_9_9_9_REV&&(te=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(te=r.R11F_G11F_B10F)),b===r.RGBA){let Te=de?lo:at.getTransfer(Q);W===r.FLOAT&&(te=r.RGBA32F),W===r.HALF_FLOAT&&(te=r.RGBA16F),W===r.UNSIGNED_BYTE&&(te=Te===xt?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(te=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(te=r.RGB5_A1)}return(te===r.R16F||te===r.R32F||te===r.RG16F||te===r.RG32F||te===r.RGBA16F||te===r.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function y(L,b){let W;return L?b===null||b===Gr||b===Ts?W=r.DEPTH24_STENCIL8:b===Rn?W=r.DEPTH32F_STENCIL8:b===bs&&(W=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Gr||b===Ts?W=r.DEPTH_COMPONENT24:b===Rn?W=r.DEPTH_COMPONENT32F:b===bs&&(W=r.DEPTH_COMPONENT16),W}function E(L,b){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Zt&&L.minFilter!==sn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function A(L){let b=L.target;b.removeEventListener("dispose",A),U(b),b.isVideoTexture&&u.delete(b)}function I(L){let b=L.target;b.removeEventListener("dispose",I),w(b)}function U(L){let b=n.get(L);if(b.__webglInit===void 0)return;let W=L.source,Q=d.get(W);if(Q){let de=Q[b.__cacheKey];de.usedTimes--,de.usedTimes===0&&v(L),Object.keys(Q).length===0&&d.delete(W)}n.remove(L)}function v(L){let b=n.get(L);r.deleteTexture(b.__webglTexture);let W=L.source,Q=d.get(W);delete Q[b.__cacheKey],o.memory.textures--}function w(L){let b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let de=0;de<b.__webglFramebuffer[Q].length;de++)r.deleteFramebuffer(b.__webglFramebuffer[Q][de]);else r.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)r.deleteFramebuffer(b.__webglFramebuffer[Q]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=L.textures;for(let Q=0,de=W.length;Q<de;Q++){let te=n.get(W[Q]);te.__webglTexture&&(r.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(W[Q])}n.remove(L)}let D=0;function P(){D=0}function T(){let L=D;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),D+=1,L}function N(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function z(L,b){let W=n.get(L);if(L.isVideoTexture&&le(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let Q=L.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,L,b);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+b)}function S(L,b){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){K(W,L,b);return}t.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+b)}function F(L,b){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){K(W,L,b);return}t.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+b)}function C(L,b){let W=n.get(L);if(L.version>0&&W.__version!==L.version){ce(W,L,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+b)}let k={[er]:r.REPEAT,[$n]:r.CLAMP_TO_EDGE,[os]:r.MIRRORED_REPEAT},H={[Zt]:r.NEAREST,[Rl]:r.NEAREST_MIPMAP_NEAREST,[Ti]:r.NEAREST_MIPMAP_LINEAR,[sn]:r.LINEAR,[Ss]:r.LINEAR_MIPMAP_NEAREST,[Hn]:r.LINEAR_MIPMAP_LINEAR},Y={[sm]:r.NEVER,[fm]:r.ALWAYS,[om]:r.LESS,[Jf]:r.LEQUAL,[am]:r.EQUAL,[um]:r.GEQUAL,[lm]:r.GREATER,[cm]:r.NOTEQUAL};function ie(L,b){if(b.type===Rn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===sn||b.magFilter===Ss||b.magFilter===Ti||b.magFilter===Hn||b.minFilter===sn||b.minFilter===Ss||b.minFilter===Ti||b.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,k[b.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,k[b.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,k[b.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,H[b.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,H[b.minFilter]),b.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Y[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Zt||b.minFilter!==Ti&&b.minFilter!==Hn||b.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ue(L,b){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",A));let Q=b.source,de=d.get(Q);de===void 0&&(de={},d.set(Q,de));let te=N(b);if(te!==L.__cacheKey){de[te]===void 0&&(de[te]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),de[te].usedTimes++;let Te=de[L.__cacheKey];Te!==void 0&&(de[L.__cacheKey].usedTimes--,Te.usedTimes===0&&v(b)),L.__cacheKey=te,L.__webglTexture=de[te].texture}return W}function he(L,b,W){return Math.floor(Math.floor(L/W)/b)}function me(L,b,W,Q){let te=L.updateRanges;if(te.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,W,Q,b.data);else{te.sort((ge,Ce)=>ge.start-Ce.start);let Te=0;for(let ge=1;ge<te.length;ge++){let Ce=te[Te],We=te[ge],Ie=Ce.start+Ce.count,Ae=he(We.start,b.width,4),je=he(Ce.start,b.width,4);We.start<=Ie+1&&Ae===je&&he(We.start+We.count-1,b.width,4)===Ae?Ce.count=Math.max(Ce.count,We.start+We.count-Ce.start):(++Te,te[Te]=We)}te.length=Te+1;let Se=r.getParameter(r.UNPACK_ROW_LENGTH),Fe=r.getParameter(r.UNPACK_SKIP_PIXELS),Ue=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let ge=0,Ce=te.length;ge<Ce;ge++){let We=te[ge],Ie=Math.floor(We.start/4),Ae=Math.ceil(We.count/4),je=Ie%b.width,V=Math.floor(Ie/b.width),ye=Ae,we=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,je),r.pixelStorei(r.UNPACK_SKIP_ROWS,V),t.texSubImage2D(r.TEXTURE_2D,0,je,V,ye,we,W,Q,b.data)}L.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Se),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Fe),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ue)}}function K(L,b,W){let Q=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=r.TEXTURE_3D);let de=ue(L,b),te=b.source;t.bindTexture(Q,L.__webglTexture,r.TEXTURE0+W);let Te=n.get(te);if(te.version!==Te.__version||de===!0){t.activeTexture(r.TEXTURE0+W);let Se=at.getPrimaries(at.workingColorSpace),Fe=b.colorSpace===Er?null:at.getPrimaries(b.colorSpace),Ue=b.colorSpace===Er||Se===Fe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ge=x(b.image,!1,i.maxTextureSize);ge=Ne(b,ge);let Ce=s.convert(b.format,b.colorSpace),We=s.convert(b.type),Ie=_(b.internalFormat,Ce,We,b.colorSpace,b.isVideoTexture);ie(Q,b);let Ae,je=b.mipmaps,V=b.isVideoTexture!==!0,ye=Te.__version===void 0||de===!0,we=te.dataReady,Le=E(b,ge);if(b.isDepthTexture)Ie=y(b.format===As,b.type),ye&&(V?t.texStorage2D(r.TEXTURE_2D,1,Ie,ge.width,ge.height):t.texImage2D(r.TEXTURE_2D,0,Ie,ge.width,ge.height,0,Ce,We,null));else if(b.isDataTexture)if(je.length>0){V&&ye&&t.texStorage2D(r.TEXTURE_2D,Le,Ie,je[0].width,je[0].height);for(let xe=0,ae=je.length;xe<ae;xe++)Ae=je[xe],V?we&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,Ae.width,Ae.height,Ce,We,Ae.data):t.texImage2D(r.TEXTURE_2D,xe,Ie,Ae.width,Ae.height,0,Ce,We,Ae.data);b.generateMipmaps=!1}else V?(ye&&t.texStorage2D(r.TEXTURE_2D,Le,Ie,ge.width,ge.height),we&&me(b,ge,Ce,We)):t.texImage2D(r.TEXTURE_2D,0,Ie,ge.width,ge.height,0,Ce,We,ge.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){V&&ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Le,Ie,je[0].width,je[0].height,ge.depth);for(let xe=0,ae=je.length;xe<ae;xe++)if(Ae=je[xe],b.format!==Mn)if(Ce!==null)if(V){if(we)if(b.layerUpdates.size>0){let Re=od(Ae.width,Ae.height,b.format,b.type);for(let ze of b.layerUpdates){let _t=Ae.data.subarray(ze*Re/Ae.data.BYTES_PER_ELEMENT,(ze+1)*Re/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,ze,Ae.width,Ae.height,1,Ce,_t)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,0,Ae.width,Ae.height,ge.depth,Ce,Ae.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,xe,Ie,Ae.width,Ae.height,ge.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?we&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,0,Ae.width,Ae.height,ge.depth,Ce,We,Ae.data):t.texImage3D(r.TEXTURE_2D_ARRAY,xe,Ie,Ae.width,Ae.height,ge.depth,0,Ce,We,Ae.data)}else{V&&ye&&t.texStorage2D(r.TEXTURE_2D,Le,Ie,je[0].width,je[0].height);for(let xe=0,ae=je.length;xe<ae;xe++)Ae=je[xe],b.format!==Mn?Ce!==null?V?we&&t.compressedTexSubImage2D(r.TEXTURE_2D,xe,0,0,Ae.width,Ae.height,Ce,Ae.data):t.compressedTexImage2D(r.TEXTURE_2D,xe,Ie,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?we&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,Ae.width,Ae.height,Ce,We,Ae.data):t.texImage2D(r.TEXTURE_2D,xe,Ie,Ae.width,Ae.height,0,Ce,We,Ae.data)}else if(b.isDataArrayTexture)if(V){if(ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Le,Ie,ge.width,ge.height,ge.depth),we)if(b.layerUpdates.size>0){let xe=od(ge.width,ge.height,b.format,b.type);for(let ae of b.layerUpdates){let Re=ge.data.subarray(ae*xe/ge.data.BYTES_PER_ELEMENT,(ae+1)*xe/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ae,ge.width,ge.height,1,Ce,We,Re)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ce,We,ge.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ie,ge.width,ge.height,ge.depth,0,Ce,We,ge.data);else if(b.isData3DTexture)V?(ye&&t.texStorage3D(r.TEXTURE_3D,Le,Ie,ge.width,ge.height,ge.depth),we&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ce,We,ge.data)):t.texImage3D(r.TEXTURE_3D,0,Ie,ge.width,ge.height,ge.depth,0,Ce,We,ge.data);else if(b.isFramebufferTexture){if(ye)if(V)t.texStorage2D(r.TEXTURE_2D,Le,Ie,ge.width,ge.height);else{let xe=ge.width,ae=ge.height;for(let Re=0;Re<Le;Re++)t.texImage2D(r.TEXTURE_2D,Re,Ie,xe,ae,0,Ce,We,null),xe>>=1,ae>>=1}}else if(je.length>0){if(V&&ye){let xe=Be(je[0]);t.texStorage2D(r.TEXTURE_2D,Le,Ie,xe.width,xe.height)}for(let xe=0,ae=je.length;xe<ae;xe++)Ae=je[xe],V?we&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,Ce,We,Ae):t.texImage2D(r.TEXTURE_2D,xe,Ie,Ce,We,Ae);b.generateMipmaps=!1}else if(V){if(ye){let xe=Be(ge);t.texStorage2D(r.TEXTURE_2D,Le,Ie,xe.width,xe.height)}we&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ce,We,ge)}else t.texImage2D(r.TEXTURE_2D,0,Ie,Ce,We,ge);m(b)&&p(Q),Te.__version=te.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ce(L,b,W){if(b.image.length!==6)return;let Q=ue(L,b),de=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+W);let te=n.get(de);if(de.version!==te.__version||Q===!0){t.activeTexture(r.TEXTURE0+W);let Te=at.getPrimaries(at.workingColorSpace),Se=b.colorSpace===Er?null:at.getPrimaries(b.colorSpace),Fe=b.colorSpace===Er||Te===Se?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Ue=b.isCompressedTexture||b.image[0].isCompressedTexture,ge=b.image[0]&&b.image[0].isDataTexture,Ce=[];for(let ae=0;ae<6;ae++)!Ue&&!ge?Ce[ae]=x(b.image[ae],!0,i.maxCubemapSize):Ce[ae]=ge?b.image[ae].image:b.image[ae],Ce[ae]=Ne(b,Ce[ae]);let We=Ce[0],Ie=s.convert(b.format,b.colorSpace),Ae=s.convert(b.type),je=_(b.internalFormat,Ie,Ae,b.colorSpace),V=b.isVideoTexture!==!0,ye=te.__version===void 0||Q===!0,we=de.dataReady,Le=E(b,We);ie(r.TEXTURE_CUBE_MAP,b);let xe;if(Ue){V&&ye&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Le,je,We.width,We.height);for(let ae=0;ae<6;ae++){xe=Ce[ae].mipmaps;for(let Re=0;Re<xe.length;Re++){let ze=xe[Re];b.format!==Mn?Ie!==null?V?we&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,0,0,ze.width,ze.height,Ie,ze.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,je,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,0,0,ze.width,ze.height,Ie,Ae,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,je,ze.width,ze.height,0,Ie,Ae,ze.data)}}}else{if(xe=b.mipmaps,V&&ye){xe.length>0&&Le++;let ae=Be(Ce[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Le,je,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(ge){V?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ce[ae].width,Ce[ae].height,Ie,Ae,Ce[ae].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,je,Ce[ae].width,Ce[ae].height,0,Ie,Ae,Ce[ae].data);for(let Re=0;Re<xe.length;Re++){let _t=xe[Re].image[ae].image;V?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,0,0,_t.width,_t.height,Ie,Ae,_t.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,je,_t.width,_t.height,0,Ie,Ae,_t.data)}}else{V?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ie,Ae,Ce[ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,je,Ie,Ae,Ce[ae]);for(let Re=0;Re<xe.length;Re++){let ze=xe[Re];V?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,0,0,Ie,Ae,ze.image[ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,je,Ie,Ae,ze.image[ae])}}}m(b)&&p(r.TEXTURE_CUBE_MAP),te.__version=de.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function pe(L,b,W,Q,de,te){let Te=s.convert(W.format,W.colorSpace),Se=s.convert(W.type),Fe=_(W.internalFormat,Te,Se,W.colorSpace),Ue=n.get(b),ge=n.get(W);if(ge.__renderTarget=b,!Ue.__hasExternalTextures){let Ce=Math.max(1,b.width>>te),We=Math.max(1,b.height>>te);de===r.TEXTURE_3D||de===r.TEXTURE_2D_ARRAY?t.texImage3D(de,te,Fe,Ce,We,b.depth,0,Te,Se,null):t.texImage2D(de,te,Fe,Ce,We,0,Te,Se,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),re(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,de,ge.__webglTexture,0,j(b)):(de===r.TEXTURE_2D||de>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,de,ge.__webglTexture,te),t.bindFramebuffer(r.FRAMEBUFFER,null)}function fe(L,b,W){if(r.bindRenderbuffer(r.RENDERBUFFER,L),b.depthBuffer){let Q=b.depthTexture,de=Q&&Q.isDepthTexture?Q.type:null,te=y(b.stencilBuffer,de),Te=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Se=j(b);re(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Se,te,b.width,b.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,Se,te,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,te,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Te,r.RENDERBUFFER,L)}else{let Q=b.textures;for(let de=0;de<Q.length;de++){let te=Q[de],Te=s.convert(te.format,te.colorSpace),Se=s.convert(te.type),Fe=_(te.internalFormat,Te,Se,te.colorSpace),Ue=j(b);W&&re(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ue,Fe,b.width,b.height):re(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ue,Fe,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Fe,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function _e(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);let de=Q.__webglTexture,te=j(b);if(b.depthTexture.format===as)re(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,de,0,te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,de,0);else if(b.depthTexture.format===As)re(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,de,0,te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Me(L){let b=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let Q=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){let de=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",de)};Q.addEventListener("dispose",de),b.__depthDisposeCallback=de}b.__boundDepthTexture=Q}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let Q=L.texture.mipmaps;Q&&Q.length>0?_e(b.__webglFramebuffer[0],L):_e(b.__webglFramebuffer,L)}else if(W){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=r.createRenderbuffer(),fe(b.__webglDepthbuffer[Q],L,!1);else{let de=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,te),r.framebufferRenderbuffer(r.FRAMEBUFFER,de,r.RENDERBUFFER,te)}}else{let Q=L.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),fe(b.__webglDepthbuffer,L,!1);else{let de=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,te),r.framebufferRenderbuffer(r.FRAMEBUFFER,de,r.RENDERBUFFER,te)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function He(L,b,W){let Q=n.get(L);b!==void 0&&pe(Q.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&Me(L)}function B(L){let b=L.texture,W=n.get(L),Q=n.get(b);L.addEventListener("dispose",I);let de=L.textures,te=L.isWebGLCubeRenderTarget===!0,Te=de.length>1;if(Te||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=b.version,o.memory.textures++),te){W.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[Se]=[];for(let Fe=0;Fe<b.mipmaps.length;Fe++)W.__webglFramebuffer[Se][Fe]=r.createFramebuffer()}else W.__webglFramebuffer[Se]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let Se=0;Se<b.mipmaps.length;Se++)W.__webglFramebuffer[Se]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(Te)for(let Se=0,Fe=de.length;Se<Fe;Se++){let Ue=n.get(de[Se]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&re(L)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Se=0;Se<de.length;Se++){let Fe=de[Se];W.__webglColorRenderbuffer[Se]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[Se]);let Ue=s.convert(Fe.format,Fe.colorSpace),ge=s.convert(Fe.type),Ce=_(Fe.internalFormat,Ue,ge,Fe.colorSpace,L.isXRRenderTarget===!0),We=j(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,We,Ce,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.RENDERBUFFER,W.__webglColorRenderbuffer[Se])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),fe(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(te){t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),ie(r.TEXTURE_CUBE_MAP,b);for(let Se=0;Se<6;Se++)if(b.mipmaps&&b.mipmaps.length>0)for(let Fe=0;Fe<b.mipmaps.length;Fe++)pe(W.__webglFramebuffer[Se][Fe],L,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Fe);else pe(W.__webglFramebuffer[Se],L,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);m(b)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let Se=0,Fe=de.length;Se<Fe;Se++){let Ue=de[Se],ge=n.get(Ue),Ce=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ce=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ce,ge.__webglTexture),ie(Ce,Ue),pe(W.__webglFramebuffer,L,Ue,r.COLOR_ATTACHMENT0+Se,Ce,0),m(Ue)&&p(Ce)}t.unbindTexture()}else{let Se=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Se=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Se,Q.__webglTexture),ie(Se,b),b.mipmaps&&b.mipmaps.length>0)for(let Fe=0;Fe<b.mipmaps.length;Fe++)pe(W.__webglFramebuffer[Fe],L,b,r.COLOR_ATTACHMENT0,Se,Fe);else pe(W.__webglFramebuffer,L,b,r.COLOR_ATTACHMENT0,Se,0);m(b)&&p(Se),t.unbindTexture()}L.depthBuffer&&Me(L)}function oe(L){let b=L.textures;for(let W=0,Q=b.length;W<Q;W++){let de=b[W];if(m(de)){let te=M(L),Te=n.get(de).__webglTexture;t.bindTexture(te,Te),p(te),t.unbindTexture()}}}let se=[],Z=[];function ee(L){if(L.samples>0){if(re(L)===!1){let b=L.textures,W=L.width,Q=L.height,de=r.COLOR_BUFFER_BIT,te=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Te=n.get(L),Se=b.length>1;if(Se)for(let Ue=0;Ue<b.length;Ue++)t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Fe=L.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ue=0;Ue<b.length;Ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(de|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(de|=r.STENCIL_BUFFER_BIT)),Se){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Te.__webglColorRenderbuffer[Ue]);let ge=n.get(b[Ue]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ge,0)}r.blitFramebuffer(0,0,W,Q,0,0,W,Q,de,r.NEAREST),l===!0&&(se.length=0,Z.length=0,se.push(r.COLOR_ATTACHMENT0+Ue),L.depthBuffer&&L.resolveDepthBuffer===!1&&(se.push(te),Z.push(te),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Z)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Se)for(let Ue=0;Ue<b.length;Ue++){t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.RENDERBUFFER,Te.__webglColorRenderbuffer[Ue]);let ge=n.get(b[Ue]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.TEXTURE_2D,ge,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let b=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function j(L){return Math.min(i.maxSamples,L.samples)}function re(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function le(L){let b=o.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function Ne(L,b){let W=L.colorSpace,Q=L.format,de=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==jt&&W!==Er&&(at.getTransfer(W)===xt?(Q!==Mn||de!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function Be(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=P,this.setTexture2D=z,this.setTexture2DArray=S,this.setTexture3D=F,this.setTextureCube=C,this.rebindTextures=He,this.setupRenderTarget=B,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=re}function jM(r,e){function t(n,i=Er){let s,o=at.getTransfer(i);if(n===Gn)return r.UNSIGNED_BYTE;if(n===Il)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Wf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===qf)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hf)return r.BYTE;if(n===Gf)return r.SHORT;if(n===bs)return r.UNSIGNED_SHORT;if(n===Pl)return r.INT;if(n===Gr)return r.UNSIGNED_INT;if(n===Rn)return r.FLOAT;if(n===ws)return r.HALF_FLOAT;if(n===Xf)return r.ALPHA;if(n===Yf)return r.RGB;if(n===Mn)return r.RGBA;if(n===as)return r.DEPTH_COMPONENT;if(n===As)return r.DEPTH_STENCIL;if(n===Dl)return r.RED;if(n===Ul)return r.RED_INTEGER;if(n===Kf)return r.RG;if(n===Fl)return r.RG_INTEGER;if(n===Nl)return r.RGBA_INTEGER;if(n===Ho||n===Go||n===Wo||n===qo)if(o===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ho)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ho)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===Bl||n===kl||n===zl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ol)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Hl||n===Gl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vl||n===Hl)return o===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Gl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wl||n===ql||n===Xl||n===Yl||n===Kl||n===Zl||n===jl||n===Jl||n===$l||n===Ql||n===ec||n===tc||n===nc||n===rc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Wl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===oc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ic)return o===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ac||n===lc||n===cc||n===uc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ac)return s.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var JM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$M=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:JM,fragmentShader:$M,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vd=class extends tr{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new _d,p={},M=t.getContextAttributes(),_=null,y=null,E=[],A=[],I=new be,U=null,v=new At;v.viewport=new dt;let w=new At;w.viewport=new dt;let D=[v,w],P=new xl,T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=E[K];return ce===void 0&&(ce=new fs,E[K]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=E[K];return ce===void 0&&(ce=new fs,E[K]=ce),ce.getGripSpace()},this.getHand=function(K){let ce=E[K];return ce===void 0&&(ce=new fs,E[K]=ce),ce.getHandSpace()};function z(K){let ce=A.indexOf(K.inputSource);if(ce===-1)return;let pe=E[ce];pe!==void 0&&(pe.update(K.inputSource,K.frame,c||o),pe.dispatchEvent({type:K.type,data:K.inputSource}))}function S(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",S),i.removeEventListener("inputsourceschange",F);for(let K=0;K<E.length;K++){let ce=A[K];ce!==null&&(A[K]=null,E[K].disconnect(ce))}T=null,N=null,m.reset();for(let K in p)delete p[K];e.setRenderTarget(_),h=null,d=null,f=null,i=null,y=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",S),i.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,fe=null,_e=null;M.depth&&(_e=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=M.stencil?As:as,fe=M.stencil?Ts:Gr);let Me={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Me),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new nr(d.textureWidth,d.textureHeight,{format:Mn,type:Gn,depthTexture:new bo(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new nr(h.framebufferWidth,h.framebufferHeight,{format:Mn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),me.setContext(i),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(K){for(let ce=0;ce<K.removed.length;ce++){let pe=K.removed[ce],fe=A.indexOf(pe);fe>=0&&(A[fe]=null,E[fe].disconnect(pe))}for(let ce=0;ce<K.added.length;ce++){let pe=K.added[ce],fe=A.indexOf(pe);if(fe===-1){for(let Me=0;Me<E.length;Me++)if(Me>=A.length){A.push(pe),fe=Me;break}else if(A[Me]===null){A[Me]=pe,fe=Me;break}if(fe===-1)break}let _e=E[fe];_e&&_e.connect(pe)}}let C=new O,k=new O;function H(K,ce,pe){C.setFromMatrixPosition(ce.matrixWorld),k.setFromMatrixPosition(pe.matrixWorld);let fe=C.distanceTo(k),_e=ce.projectionMatrix.elements,Me=pe.projectionMatrix.elements,He=_e[14]/(_e[10]-1),B=_e[14]/(_e[10]+1),oe=(_e[9]+1)/_e[5],se=(_e[9]-1)/_e[5],Z=(_e[8]-1)/_e[0],ee=(Me[8]+1)/Me[0],j=He*Z,re=He*ee,le=fe/(-Z+ee),Ne=le*-Z;if(ce.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ne),K.translateZ(le),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),_e[10]===-1)K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let Be=He+le,L=B+le,b=j-Ne,W=re+(fe-Ne),Q=oe*B/L*Be,de=se*B/L*Be;K.projectionMatrix.makePerspective(b,W,Q,de,Be,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Y(K,ce){ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ce=K.near,pe=K.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),P.near=w.near=v.near=ce,P.far=w.far=v.far=pe,(T!==P.near||N!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),T=P.near,N=P.far),P.layers.mask=K.layers.mask|6,v.layers.mask=P.layers.mask&3,w.layers.mask=P.layers.mask&5;let fe=K.parent,_e=P.cameras;Y(P,fe);for(let Me=0;Me<_e.length;Me++)Y(_e[Me],fe);_e.length===2?H(P,v,w):P.projectionMatrix.copy(v.projectionMatrix),ie(K,P,fe)};function ie(K,ce,pe){pe===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(pe.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=fi*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(K){return p[K]};let ue=null;function he(K,ce){if(u=ce.getViewerPose(c||o),g=ce,u!==null){let pe=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let fe=!1;pe.length!==P.cameras.length&&(P.cameras.length=0,fe=!0);for(let B=0;B<pe.length;B++){let oe=pe[B],se=null;if(h!==null)se=h.getViewport(oe);else{let ee=f.getViewSubImage(d,oe);se=ee.viewport,B===0&&(e.setRenderTargetTextures(y,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(y))}let Z=D[B];Z===void 0&&(Z=new At,Z.layers.enable(B),Z.viewport=new dt,D[B]=Z),Z.matrix.fromArray(oe.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(oe.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(se.x,se.y,se.width,se.height),B===0&&(P.matrix.copy(Z.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),fe===!0&&P.cameras.push(Z)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let B=f.getDepthInformation(pe[0]);B&&B.isValid&&B.texture&&m.init(B,i.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let B=0;B<pe.length;B++){let oe=pe[B].camera;if(oe){let se=p[oe];se||(se=new wo,p[oe]=se);let Z=f.getCameraImage(oe);se.sourceTexture=Z}}}}for(let pe=0;pe<E.length;pe++){let fe=A[pe],_e=E[pe];fe!==null&&_e!==void 0&&_e.update(fe,ce,c||o)}ue&&ue(K,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let me=new qm;me.setAnimationLoop(he),this.setAnimationLoop=function(K){ue=K},this.dispose=function(){}}},Ci=new kn,QM=new Je;function eS(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,nd(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ht&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ht&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),_=M.envMap,y=M.envMapRotation;_&&(m.envMap.value=_,Ci.copy(y),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(QM.makeRotationFromEuler(Ci)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function tS(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let y=_.program;n.uniformBlockBinding(M,y)}function c(M,_){let y=i[M.id];y===void 0&&(g(M),y=u(M),i[M.id]=y,M.addEventListener("dispose",m));let E=_.program;n.updateUBOMapping(M,E);let A=e.render.frame;s[M.id]!==A&&(d(M),s[M.id]=A)}function u(M){let _=f();M.__bindingPointIndex=_;let y=r.createBuffer(),E=M.__size,A=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,E,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,y),y}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let _=i[M.id],y=M.uniforms,E=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let A=0,I=y.length;A<I;A++){let U=Array.isArray(y[A])?y[A]:[y[A]];for(let v=0,w=U.length;v<w;v++){let D=U[v];if(h(D,A,v,E)===!0){let P=D.__offset,T=Array.isArray(D.value)?D.value:[D.value],N=0;for(let z=0;z<T.length;z++){let S=T[z],F=x(S);typeof S=="number"||typeof S=="boolean"?(D.__data[0]=S,r.bufferSubData(r.UNIFORM_BUFFER,P+N,D.__data)):S.isMatrix3?(D.__data[0]=S.elements[0],D.__data[1]=S.elements[1],D.__data[2]=S.elements[2],D.__data[3]=0,D.__data[4]=S.elements[3],D.__data[5]=S.elements[4],D.__data[6]=S.elements[5],D.__data[7]=0,D.__data[8]=S.elements[6],D.__data[9]=S.elements[7],D.__data[10]=S.elements[8],D.__data[11]=0):(S.toArray(D.__data,N),N+=F.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,P,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(M,_,y,E){let A=M.value,I=_+"_"+y;if(E[I]===void 0)return typeof A=="number"||typeof A=="boolean"?E[I]=A:E[I]=A.clone(),!0;{let U=E[I];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return E[I]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(M){let _=M.uniforms,y=0,E=16;for(let I=0,U=_.length;I<U;I++){let v=Array.isArray(_[I])?_[I]:[_[I]];for(let w=0,D=v.length;w<D;w++){let P=v[w],T=Array.isArray(P.value)?P.value:[P.value];for(let N=0,z=T.length;N<z;N++){let S=T[N],F=x(S),C=y%E,k=C%F.boundary,H=C+k;y+=k,H!==0&&E-H<F.storage&&(y+=E-H),P.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=F.storage}}}let A=y%E;return A>0&&(y+=E-A),M.__size=y,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(let M in i)r.deleteBuffer(i[M]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var ur=class{constructor(e={}){let{canvas:t=dm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=Nt;let A=0,I=0,U=null,v=-1,w=null,D=new dt,P=new dt,T=null,N=new Oe(0),z=0,S=t.width,F=t.height,C=1,k=null,H=null,Y=new dt(0,0,S,F),ie=new dt(0,0,S,F),ue=!1,he=new ms,me=!1,K=!1,ce=new Je,pe=new O,fe=new dt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function He(){return U===null?C:1}let B=n;function oe(R,G){return t.getContext(R,G)}try{let R={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",xe,!1),B===null){let G="webgl2";if(B=oe(G,R),B===null)throw oe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let se,Z,ee,j,re,le,Ne,Be,L,b,W,Q,de,te,Te,Se,Fe,Ue,ge,Ce,We,Ie,Ae,je;function V(){se=new _v(B),se.init(),Ie=new jM(B,se),Z=new dv(B,se,e,Ie),ee=new KM(B,se),Z.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),j=new Sv(B),re=new FM,le=new ZM(B,se,ee,re,Z,Ie,j),Ne=new pv(y),Be=new yv(y),L=new C0(B),Ae=new uv(B,L),b=new vv(B,L,j,Ae),W=new wv(B,b,L,j),ge=new bv(B,Z,le),Se=new hv(re),Q=new UM(y,Ne,Be,se,Z,Ae,Se),de=new eS(y,re),te=new OM,Te=new GM(se),Ue=new cv(y,Ne,Be,ee,W,h,l),Fe=new XM(y,W,Z),je=new tS(B,j,Z,ee),Ce=new fv(B,se,j),We=new Mv(B,se,j),j.programs=Q.programs,y.capabilities=Z,y.extensions=se,y.properties=re,y.renderLists=te,y.shadowMap=Fe,y.state=ee,y.info=j}V();let ye=new vd(y,B);this.xr=ye,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(R){R!==void 0&&(C=R,this.setSize(S,F,!1))},this.getSize=function(R){return R.set(S,F)},this.setSize=function(R,G,J=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}S=R,F=G,t.width=Math.floor(R*C),t.height=Math.floor(G*C),J===!0&&(t.style.width=R+"px",t.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(S*C,F*C).floor()},this.setDrawingBufferSize=function(R,G,J){S=R,F=G,C=J,t.width=Math.floor(R*J),t.height=Math.floor(G*J),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(Y)},this.setViewport=function(R,G,J,$){R.isVector4?Y.set(R.x,R.y,R.z,R.w):Y.set(R,G,J,$),ee.viewport(D.copy(Y).multiplyScalar(C).round())},this.getScissor=function(R){return R.copy(ie)},this.setScissor=function(R,G,J,$){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,G,J,$),ee.scissor(P.copy(ie).multiplyScalar(C).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(R){ee.setScissorTest(ue=R)},this.setOpaqueSort=function(R){k=R},this.setTransparentSort=function(R){H=R},this.getClearColor=function(R){return R.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,J=!0){let $=0;if(R){let q=!1;if(U!==null){let ve=U.texture.format;q=ve===Nl||ve===Fl||ve===Ul}if(q){let ve=U.texture.type,Pe=ve===Gn||ve===Gr||ve===bs||ve===Ts||ve===Il||ve===Ll,ke=Ue.getClearColor(),De=Ue.getClearAlpha(),qe=ke.r,Ke=ke.g,Ve=ke.b;Pe?(g[0]=qe,g[1]=Ke,g[2]=Ve,g[3]=De,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=qe,x[1]=Ke,x[2]=Ve,x[3]=De,B.clearBufferiv(B.COLOR,0,x))}else $|=B.COLOR_BUFFER_BIT}G&&($|=B.DEPTH_BUFFER_BIT),J&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ue.dispose(),te.dispose(),Te.dispose(),re.dispose(),Ne.dispose(),Be.dispose(),W.dispose(),Ae.dispose(),je.dispose(),Q.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",wn),ye.removeEventListener("sessionend",Ws),$e.stop()};function we(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=j.autoReset,G=Fe.enabled,J=Fe.autoUpdate,$=Fe.needsUpdate,q=Fe.type;V(),j.autoReset=R,Fe.enabled=G,Fe.autoUpdate=J,Fe.needsUpdate=$,Fe.type=q}function xe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ae(R){let G=R.target;G.removeEventListener("dispose",ae),Re(G)}function Re(R){ze(R),re.remove(R)}function ze(R){let G=re.get(R).programs;G!==void 0&&(G.forEach(function(J){Q.releaseProgram(J)}),R.isShaderMaterial&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,J,$,q,ve){G===null&&(G=_e);let Pe=q.isMesh&&q.matrixWorld.determinant()<0,ke=Hi(R,G,J,$,q);ee.setMaterial($,Pe);let De=J.index,qe=1;if($.wireframe===!0){if(De=b.getWireframeAttribute(J),De===void 0)return;qe=2}let Ke=J.drawRange,Ve=J.attributes.position,ot=Ke.start*qe,Mt=(Ke.start+Ke.count)*qe;ve!==null&&(ot=Math.max(ot,ve.start*qe),Mt=Math.min(Mt,(ve.start+ve.count)*qe)),De!==null?(ot=Math.max(ot,0),Mt=Math.min(Mt,De.count)):Ve!=null&&(ot=Math.max(ot,0),Mt=Math.min(Mt,Ve.count));let Ft=Mt-ot;if(Ft<0||Ft===1/0)return;Ae.setup(q,$,ke,J,De);let Ct,wt=Ce;if(De!==null&&(Ct=L.get(De),wt=We,wt.setIndex(Ct)),q.isMesh)$.wireframe===!0?(ee.setLineWidth($.wireframeLinewidth*He()),wt.setMode(B.LINES)):wt.setMode(B.TRIANGLES);else if(q.isLine){let Ge=$.linewidth;Ge===void 0&&(Ge=1),ee.setLineWidth(Ge*He()),q.isLineSegments?wt.setMode(B.LINES):q.isLineLoop?wt.setMode(B.LINE_LOOP):wt.setMode(B.LINE_STRIP)}else q.isPoints?wt.setMode(B.POINTS):q.isSprite&&wt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)cs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))wt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ge=q._multiDrawStarts,Pt=q._multiDrawCounts,ft=q._multiDrawCount,mn=De?L.get(De).bytesPerElement:1,Wi=re.get($).currentProgram.getUniforms();for(let gn=0;gn<ft;gn++)Wi.setValue(B,"_gl_DrawID",gn),wt.render(Ge[gn]/mn,Pt[gn])}else if(q.isInstancedMesh)wt.renderInstances(ot,Ft,q.count);else if(J.isInstancedBufferGeometry){let Ge=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pt=Math.min(J.instanceCount,Ge);wt.renderInstances(ot,Ft,Pt)}else wt.render(ot,Ft)};function _t(R,G,J){R.transparent===!0&&R.side===Ut&&R.forceSinglePass===!1?(R.side=Ht,R.needsUpdate=!0,jn(R,G,J),R.side=Bn,R.needsUpdate=!0,jn(R,G,J),R.side=Ut):jn(R,G,J)}this.compile=function(R,G,J=null){J===null&&(J=R),p=Te.get(J),p.init(G),_.push(p),J.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),R!==J&&R.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let $=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ve=q.material;if(ve)if(Array.isArray(ve))for(let Pe=0;Pe<ve.length;Pe++){let ke=ve[Pe];_t(ke,J,q),$.add(ke)}else _t(ve,J,q),$.add(ve)}),p=_.pop(),$},this.compileAsync=function(R,G,J=null){let $=this.compile(R,G,J);return new Promise(q=>{function ve(){if($.forEach(function(Pe){re.get(Pe).currentProgram.isReady()&&$.delete(Pe)}),$.size===0){q(R);return}setTimeout(ve,10)}se.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let ct=null;function Ln(R){ct&&ct(R)}function wn(){$e.stop()}function Ws(){$e.start()}let $e=new qm;$e.setAnimationLoop(Ln),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(R){ct=R,ye.setAnimationLoop(R),R===null?$e.stop():$e.start()},ye.addEventListener("sessionstart",wn),ye.addEventListener("sessionend",Ws),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(G),G=ye.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,G,U),p=Te.get(R,_.length),p.init(G),_.push(p),ce.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),he.setFromProjectionMatrix(ce,On,G.reversedDepth),K=this.localClippingEnabled,me=Se.init(this.clippingPlanes,K),m=te.get(R,M.length),m.init(),M.push(m),ye.enabled===!0&&ye.isPresenting===!0){let ve=y.xr.getDepthSensingMesh();ve!==null&&vt(ve,G,-1/0,y.sortObjects)}vt(R,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(k,H),Me=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Me&&Ue.addToRenderList(m,R),this.info.render.frame++,me===!0&&Se.beginShadows();let J=p.state.shadowsArray;Fe.render(J,R,G),me===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,q=m.transmissive;if(p.setupLights(),G.isArrayCamera){let ve=G.cameras;if(q.length>0)for(let Pe=0,ke=ve.length;Pe<ke;Pe++){let De=ve[Pe];pn($,q,R,De)}Me&&Ue.render(R);for(let Pe=0,ke=ve.length;Pe<ke;Pe++){let De=ve[Pe];Kt(m,R,De,De.viewport)}}else q.length>0&&pn($,q,R,G),Me&&Ue.render(R),Kt(m,R,G);U!==null&&I===0&&(le.updateMultisampleRenderTarget(U),le.updateRenderTargetMipmap(U)),R.isScene===!0&&R.onAfterRender(y,R,G),Ae.resetDefaultState(),v=-1,w=null,_.pop(),_.length>0?(p=_[_.length-1],me===!0&&Se.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function vt(R,G,J,$){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||he.intersectsSprite(R)){$&&fe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ce);let Pe=W.update(R),ke=R.material;ke.visible&&m.push(R,Pe,ke,J,fe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||he.intersectsObject(R))){let Pe=W.update(R),ke=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),fe.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),fe.copy(Pe.boundingSphere.center)),fe.applyMatrix4(R.matrixWorld).applyMatrix4(ce)),Array.isArray(ke)){let De=Pe.groups;for(let qe=0,Ke=De.length;qe<Ke;qe++){let Ve=De[qe],ot=ke[Ve.materialIndex];ot&&ot.visible&&m.push(R,Pe,ot,J,fe.z,Ve)}}else ke.visible&&m.push(R,Pe,ke,J,fe.z,null)}}let ve=R.children;for(let Pe=0,ke=ve.length;Pe<ke;Pe++)vt(ve[Pe],G,J,$)}function Kt(R,G,J,$){let q=R.opaque,ve=R.transmissive,Pe=R.transparent;p.setupLightsView(J),me===!0&&Se.setGlobalState(y.clippingPlanes,J),$&&ee.viewport(D.copy($)),q.length>0&&Vi(q,G,J),ve.length>0&&Vi(ve,G,J),Pe.length>0&&Vi(Pe,G,J),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function pn(R,G,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new nr(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ws:Gn,minFilter:Hn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let ve=p.state.transmissionRenderTarget[$.id],Pe=$.viewport||D;ve.setSize(Pe.z*y.transmissionResolutionScale,Pe.w*y.transmissionResolutionScale);let ke=y.getRenderTarget(),De=y.getActiveCubeFace(),qe=y.getActiveMipmapLevel();y.setRenderTarget(ve),y.getClearColor(N),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),Me&&Ue.render(J);let Ke=y.toneMapping;y.toneMapping=Ar;let Ve=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),me===!0&&Se.setGlobalState(y.clippingPlanes,$),Vi(R,J,$),le.updateMultisampleRenderTarget(ve),le.updateRenderTargetMipmap(ve),se.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Mt=0,Ft=G.length;Mt<Ft;Mt++){let Ct=G[Mt],wt=Ct.object,Ge=Ct.geometry,Pt=Ct.material,ft=Ct.group;if(Pt.side===Ut&&wt.layers.test($.layers)){let mn=Pt.side;Pt.side=Ht,Pt.needsUpdate=!0,Jr(wt,J,$,Ge,Pt,ft),Pt.side=mn,Pt.needsUpdate=!0,ot=!0}}ot===!0&&(le.updateMultisampleRenderTarget(ve),le.updateRenderTargetMipmap(ve))}y.setRenderTarget(ke,De,qe),y.setClearColor(N,z),Ve!==void 0&&($.viewport=Ve),y.toneMapping=Ke}function Vi(R,G,J){let $=G.isScene===!0?G.overrideMaterial:null;for(let q=0,ve=R.length;q<ve;q++){let Pe=R[q],ke=Pe.object,De=Pe.geometry,qe=Pe.group,Ke=Pe.material;Ke.allowOverride===!0&&$!==null&&(Ke=$),ke.layers.test(J.layers)&&Jr(ke,G,J,De,Ke,qe)}}function Jr(R,G,J,$,q,ve){R.onBeforeRender(y,G,J,$,q,ve),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(y,G,J,$,R,ve),q.transparent===!0&&q.side===Ut&&q.forceSinglePass===!1?(q.side=Ht,q.needsUpdate=!0,y.renderBufferDirect(J,G,$,q,R,ve),q.side=Bn,q.needsUpdate=!0,y.renderBufferDirect(J,G,$,q,R,ve),q.side=Ut):y.renderBufferDirect(J,G,$,q,R,ve),R.onAfterRender(y,G,J,$,q,ve)}function jn(R,G,J){G.isScene!==!0&&(G=_e);let $=re.get(R),q=p.state.lights,ve=p.state.shadowsArray,Pe=q.state.version,ke=Q.getParameters(R,q.state,ve,G,J),De=Q.getProgramCacheKey(ke),qe=$.programs;$.environment=R.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(R.isMeshStandardMaterial?Be:Ne).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,qe===void 0&&(R.addEventListener("dispose",ae),qe=new Map,$.programs=qe);let Ke=qe.get(De);if(Ke!==void 0){if($.currentProgram===Ke&&$.lightsStateVersion===Pe)return Xs(R,ke),Ke}else ke.uniforms=Q.getUniforms(R),R.onBeforeCompile(ke,y),Ke=Q.acquireProgram(ke,De),qe.set(De,Ke),$.uniforms=ke.uniforms;let Ve=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ve.clippingPlanes=Se.uniform),Xs(R,ke),$.needsLights=Wc(R),$.lightsStateVersion=Pe,$.needsLights&&(Ve.ambientLightColor.value=q.state.ambient,Ve.lightProbe.value=q.state.probe,Ve.directionalLights.value=q.state.directional,Ve.directionalLightShadows.value=q.state.directionalShadow,Ve.spotLights.value=q.state.spot,Ve.spotLightShadows.value=q.state.spotShadow,Ve.rectAreaLights.value=q.state.rectArea,Ve.ltc_1.value=q.state.rectAreaLTC1,Ve.ltc_2.value=q.state.rectAreaLTC2,Ve.pointLights.value=q.state.point,Ve.pointLightShadows.value=q.state.pointShadow,Ve.hemisphereLights.value=q.state.hemi,Ve.directionalShadowMap.value=q.state.directionalShadowMap,Ve.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ve.spotShadowMap.value=q.state.spotShadowMap,Ve.spotLightMatrix.value=q.state.spotLightMatrix,Ve.spotLightMap.value=q.state.spotLightMap,Ve.pointShadowMap.value=q.state.pointShadowMap,Ve.pointShadowMatrix.value=q.state.pointShadowMatrix),$.currentProgram=Ke,$.uniformsList=null,Ke}function qs(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Ps.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Xs(R,G){let J=re.get(R);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function Hi(R,G,J,$,q){G.isScene!==!0&&(G=_e),le.resetTextureUnits();let ve=G.fog,Pe=$.isMeshStandardMaterial?G.environment:null,ke=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:jt,De=($.isMeshStandardMaterial?Be:Ne).get($.envMap||Pe),qe=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ke=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ve=!!J.morphAttributes.position,ot=!!J.morphAttributes.normal,Mt=!!J.morphAttributes.color,Ft=Ar;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ft=y.toneMapping);let Ct=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,wt=Ct!==void 0?Ct.length:0,Ge=re.get($),Pt=p.state.lights;if(me===!0&&(K===!0||R!==w)){let tn=R===w&&$.id===v;Se.setState($,R,tn)}let ft=!1;$.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Pt.state.version||Ge.outputColorSpace!==ke||q.isBatchedMesh&&Ge.batching===!1||!q.isBatchedMesh&&Ge.batching===!0||q.isBatchedMesh&&Ge.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ge.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ge.instancing===!1||!q.isInstancedMesh&&Ge.instancing===!0||q.isSkinnedMesh&&Ge.skinning===!1||!q.isSkinnedMesh&&Ge.skinning===!0||q.isInstancedMesh&&Ge.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ge.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ge.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ge.instancingMorph===!1&&q.morphTexture!==null||Ge.envMap!==De||$.fog===!0&&Ge.fog!==ve||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Se.numPlanes||Ge.numIntersection!==Se.numIntersection)||Ge.vertexAlphas!==qe||Ge.vertexTangents!==Ke||Ge.morphTargets!==Ve||Ge.morphNormals!==ot||Ge.morphColors!==Mt||Ge.toneMapping!==Ft||Ge.morphTargetsCount!==wt)&&(ft=!0):(ft=!0,Ge.__version=$.version);let mn=Ge.currentProgram;ft===!0&&(mn=jn($,G,q));let Wi=!1,gn=!1,Ys=!1,It=mn.getUniforms(),Tn=Ge.uniforms;if(ee.useProgram(mn.program)&&(Wi=!0,gn=!0,Ys=!0),$.id!==v&&(v=$.id,gn=!0),Wi||w!==R){ee.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),It.setValue(B,"projectionMatrix",R.projectionMatrix),It.setValue(B,"viewMatrix",R.matrixWorldInverse);let ln=It.map.cameraPosition;ln!==void 0&&ln.setValue(B,pe.setFromMatrixPosition(R.matrixWorld)),Z.logarithmicDepthBuffer&&It.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&It.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,gn=!0,Ys=!0)}if(q.isSkinnedMesh){It.setOptional(B,q,"bindMatrix"),It.setOptional(B,q,"bindMatrixInverse");let tn=q.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),It.setValue(B,"boneTexture",tn.boneTexture,le))}q.isBatchedMesh&&(It.setOptional(B,q,"batchingTexture"),It.setValue(B,"batchingTexture",q._matricesTexture,le),It.setOptional(B,q,"batchingIdTexture"),It.setValue(B,"batchingIdTexture",q._indirectTexture,le),It.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&It.setValue(B,"batchingColorTexture",q._colorsTexture,le));let An=J.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&ge.update(q,J,mn),(gn||Ge.receiveShadow!==q.receiveShadow)&&(Ge.receiveShadow=q.receiveShadow,It.setValue(B,"receiveShadow",q.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Tn.envMap.value=De,Tn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Tn.envMapIntensity.value=G.environmentIntensity),gn&&(It.setValue(B,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&Gi(Tn,Ys),ve&&$.fog===!0&&de.refreshFogUniforms(Tn,ve),de.refreshMaterialUniforms(Tn,$,C,F,p.state.transmissionRenderTarget[R.id]),Ps.upload(B,qs(Ge),Tn,le)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ps.upload(B,qs(Ge),Tn,le),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&It.setValue(B,"center",q.center),It.setValue(B,"modelViewMatrix",q.modelViewMatrix),It.setValue(B,"normalMatrix",q.normalMatrix),It.setValue(B,"modelMatrix",q.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let tn=$.uniformsGroups;for(let ln=0,qc=tn.length;ln<qc;ln++){let $r=tn[ln];je.update($r,mn),je.bind($r,mn)}}return mn}function Gi(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Wc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(R,G,J){let $=re.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),re.get(R.texture).__webglTexture=G,re.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let J=re.get(R);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};let Jg=B.createFramebuffer();this.setRenderTarget=function(R,G=0,J=0){U=R,A=G,I=J;let $=!0,q=null,ve=!1,Pe=!1;if(R){let De=re.get(R);if(De.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(B.FRAMEBUFFER,null),$=!1;else if(De.__webglFramebuffer===void 0)le.setupRenderTarget(R);else if(De.__hasExternalTextures)le.rebindTextures(R,re.get(R.texture).__webglTexture,re.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ve=R.depthTexture;if(De.__boundDepthTexture!==Ve){if(Ve!==null&&re.has(Ve)&&(R.width!==Ve.image.width||R.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(R)}}let qe=R.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Pe=!0);let Ke=re.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[G])?q=Ke[G][J]:q=Ke[G],ve=!0):R.samples>0&&le.useMultisampledRTT(R)===!1?q=re.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?q=Ke[J]:q=Ke,D.copy(R.viewport),P.copy(R.scissor),T=R.scissorTest}else D.copy(Y).multiplyScalar(C).floor(),P.copy(ie).multiplyScalar(C).floor(),T=ue;if(J!==0&&(q=Jg),ee.bindFramebuffer(B.FRAMEBUFFER,q)&&$&&ee.drawBuffers(R,q),ee.viewport(D),ee.scissor(P),ee.setScissorTest(T),ve){let De=re.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,De.__webglTexture,J)}else if(Pe){let De=G;for(let qe=0;qe<R.textures.length;qe++){let Ke=re.get(R.textures[qe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+qe,Ke.__webglTexture,J,De)}}else if(R!==null&&J!==0){let De=re.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,De.__webglTexture,J)}v=-1},this.readRenderTargetPixels=function(R,G,J,$,q,ve,Pe,ke=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=re.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(De=De[Pe]),De){ee.bindFramebuffer(B.FRAMEBUFFER,De);try{let qe=R.textures[ke],Ke=qe.format,Ve=qe.type;if(!Z.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-$&&J>=0&&J<=R.height-q&&(R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ke),B.readPixels(G,J,$,q,Ie.convert(Ke),Ie.convert(Ve),ve))}finally{let qe=U!==null?re.get(U).__webglFramebuffer:null;ee.bindFramebuffer(B.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(R,G,J,$,q,ve,Pe,ke=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=re.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(De=De[Pe]),De)if(G>=0&&G<=R.width-$&&J>=0&&J<=R.height-q){ee.bindFramebuffer(B.FRAMEBUFFER,De);let qe=R.textures[ke],Ke=qe.format,Ve=qe.type;if(!Z.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ot),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ke),B.readPixels(G,J,$,q,Ie.convert(Ke),Ie.convert(Ve),0);let Mt=U!==null?re.get(U).__webglFramebuffer:null;ee.bindFramebuffer(B.FRAMEBUFFER,Mt);let Ft=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await hm(B,Ft,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ot),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.deleteBuffer(ot),B.deleteSync(Ft),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,J=0){let $=Math.pow(2,-J),q=Math.floor(R.image.width*$),ve=Math.floor(R.image.height*$),Pe=G!==null?G.x:0,ke=G!==null?G.y:0;le.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Pe,ke,q,ve),ee.unbindTexture()};let $g=B.createFramebuffer(),Qg=B.createFramebuffer();this.copyTextureToTexture=function(R,G,J=null,$=null,q=0,ve=null){ve===null&&(q!==0?(cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=q,q=0):ve=0);let Pe,ke,De,qe,Ke,Ve,ot,Mt,Ft,Ct=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(J!==null)Pe=J.max.x-J.min.x,ke=J.max.y-J.min.y,De=J.isBox3?J.max.z-J.min.z:1,qe=J.min.x,Ke=J.min.y,Ve=J.isBox3?J.min.z:0;else{let An=Math.pow(2,-q);Pe=Math.floor(Ct.width*An),ke=Math.floor(Ct.height*An),R.isDataArrayTexture?De=Ct.depth:R.isData3DTexture?De=Math.floor(Ct.depth*An):De=1,qe=0,Ke=0,Ve=0}$!==null?(ot=$.x,Mt=$.y,Ft=$.z):(ot=0,Mt=0,Ft=0);let wt=Ie.convert(G.format),Ge=Ie.convert(G.type),Pt;G.isData3DTexture?(le.setTexture3D(G,0),Pt=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(le.setTexture2DArray(G,0),Pt=B.TEXTURE_2D_ARRAY):(le.setTexture2D(G,0),Pt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let ft=B.getParameter(B.UNPACK_ROW_LENGTH),mn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Wi=B.getParameter(B.UNPACK_SKIP_PIXELS),gn=B.getParameter(B.UNPACK_SKIP_ROWS),Ys=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ct.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ct.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,qe),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ke),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ve);let It=R.isDataArrayTexture||R.isData3DTexture,Tn=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let An=re.get(R),tn=re.get(G),ln=re.get(An.__renderTarget),qc=re.get(tn.__renderTarget);ee.bindFramebuffer(B.READ_FRAMEBUFFER,ln.__webglFramebuffer),ee.bindFramebuffer(B.DRAW_FRAMEBUFFER,qc.__webglFramebuffer);for(let $r=0;$r<De;$r++)It&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,re.get(R).__webglTexture,q,Ve+$r),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,re.get(G).__webglTexture,ve,Ft+$r)),B.blitFramebuffer(qe,Ke,Pe,ke,ot,Mt,Pe,ke,B.DEPTH_BUFFER_BIT,B.NEAREST);ee.bindFramebuffer(B.READ_FRAMEBUFFER,null),ee.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||re.has(R)){let An=re.get(R),tn=re.get(G);ee.bindFramebuffer(B.READ_FRAMEBUFFER,$g),ee.bindFramebuffer(B.DRAW_FRAMEBUFFER,Qg);for(let ln=0;ln<De;ln++)It?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,An.__webglTexture,q,Ve+ln):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,An.__webglTexture,q),Tn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,tn.__webglTexture,ve,Ft+ln):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,tn.__webglTexture,ve),q!==0?B.blitFramebuffer(qe,Ke,Pe,ke,ot,Mt,Pe,ke,B.COLOR_BUFFER_BIT,B.NEAREST):Tn?B.copyTexSubImage3D(Pt,ve,ot,Mt,Ft+ln,qe,Ke,Pe,ke):B.copyTexSubImage2D(Pt,ve,ot,Mt,qe,Ke,Pe,ke);ee.bindFramebuffer(B.READ_FRAMEBUFFER,null),ee.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Tn?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Pt,ve,ot,Mt,Ft,Pe,ke,De,wt,Ge,Ct.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Pt,ve,ot,Mt,Ft,Pe,ke,De,wt,Ct.data):B.texSubImage3D(Pt,ve,ot,Mt,Ft,Pe,ke,De,wt,Ge,Ct):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,ot,Mt,Pe,ke,wt,Ge,Ct.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,ot,Mt,Ct.width,Ct.height,wt,Ct.data):B.texSubImage2D(B.TEXTURE_2D,ve,ot,Mt,Pe,ke,wt,Ge,Ct);B.pixelStorei(B.UNPACK_ROW_LENGTH,ft),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Wi),B.pixelStorei(B.UNPACK_SKIP_ROWS,gn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ys),ve===0&&G.generateMipmaps&&B.generateMipmap(Pt),ee.unbindTexture()},this.initRenderTarget=function(R){re.get(R).__webglFramebuffer===void 0&&le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?le.setTextureCube(R,0):R.isData3DTexture?le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?le.setTexture2DArray(R,0):le.setTexture2D(R,0),ee.unbindTexture()},this.resetState=function(){A=0,I=0,U=null,ee.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};function Jm(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Tt,c=0;for(let u=0;u<r.length;++u){let f=r[u],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(t){let u=0,f=[];for(let d=0;d<r.length;++d){let h=r[d].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=r[d].attributes.position.count}l.setIndex(f)}for(let u in s){let f=jm(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let x=0;x<o[u].length;++x)h.push(o[u][x][d]);let g=jm(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function jm(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Dt(o,t,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let d=0,h=u.count;d<h;d++)for(let g=0;g<t;g++){let x=u.getComponent(d,g);a.setComponent(d+f,g,x)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Sd(r,e){if(e===Zf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Es||e===Xo){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Es)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var dr=class extends ar{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Rd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Gd(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=br.extractUrlBase(e);o=br.resolveURL(c,this.path)}else o=br.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Ms(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ng){try{o[st.KHR_BINARY_GLTF]=new Wd(e)}catch(f){i&&i(f);return}s=JSON.parse(o[st.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Jd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let f=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(f){case st.KHR_MATERIALS_UNLIT:o[f]=new Ed;break;case st.KHR_DRACO_MESH_COMPRESSION:o[f]=new qd(s,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:o[f]=new Xd;break;case st.KHR_MESH_QUANTIZATION:o[f]=new Yd;break;default:d.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function nS(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ad=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Oe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],jt);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new on(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Mi(u),c.distance=f;break;case"spot":c=new ko(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),fr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ed=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return mt}extendParams(e,t,n){let i=[];e.color=new Oe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],jt),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Nt))}return Promise.all(i)}},Cd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Rd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(a,a)}return Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Id=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],jt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Nt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(a[0],a[1],a[2],jt),Promise.all(s)}},Fd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Nd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(a[0],a[1],a[2],jt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Nt)),Promise.all(s)}},Od=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},kd=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},zd=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Vd=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Hd=class{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,f=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,d,i.mode,i.filter).then(function(h){return h.buffer}):o.ready.then(function(){let h=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(h),u,f,d,i.mode,i.filter),h})})}else return null}},Gd=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Pn.TRIANGLES&&c.mode!==Pn.TRIANGLE_STRIP&&c.mode!==Pn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],d=c[0].count,h=[];for(let g of f){let x=new Je,m=new O,p=new rn,M=new O(1,1,1),_=new vo(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&M.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,x.compose(m,p,M));for(let y in l)if(y==="_COLOR_0"){let E=l[y];_.instanceColor=new kr(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);ut.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),h.push(_)}return u.isGroup?(u.clear(),u.add(...h),u):h[0]}))}},ng="glTF",Ko=12,$m={JSON:1313821514,BIN:5130562},Wd=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ko),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ng)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ko,s=new DataView(e,Ko),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===$m.JSON){let c=new Uint8Array(e,Ko+o,a);this.content=n.decode(c)}else if(l===$m.BIN){let c=Ko+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let f=Zd[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=Zd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],h=Ls[d.componentType];c[f]=h.name,l[f]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(f,d){i.decodeDracoFile(u,function(h){for(let g in h.attributes){let x=h.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}f(h)},a,c,jt,d)})})}},Xd=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Yd=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},xc=class extends vr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,f=(n-t)/u,d=f*f,h=d*f,g=e*c,x=g-c,m=-2*h+3*d,p=h-d,M=1-m,_=p-d+f;for(let y=0;y!==a;y++){let E=o[x+y+a],A=o[x+y+l]*u,I=o[g+y+a],U=o[g+y]*u;s[y]=M*E+_*A+m*I+p*U}return s}},rS=new rn,Kd=class extends xc{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return rS.fromArray(s).normalize().toArray(s),s}},Pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ls={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qm={9728:Zt,9729:sn,9984:Rl,9985:Ss,9986:Ti,9987:Hn},eg={33071:$n,33648:os,10497:er},bd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iS={CUBICSPLINE:void 0,LINEAR:ui,STEP:ci},wd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sS(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Vt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bn})),r.DefaultMaterial}function Ii(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function fr(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function oS(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):r.attributes.position;o.push(d)}if(i){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],d=c[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=f),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function aS(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lS(r){let e,t=r.extensions&&r.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Td(t.attributes):e=r.indices+":"+Td(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Td(r.targets[n]);return e}function Td(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function jd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cS(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uS=new Je,Jd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new _i(this.options.manager):this.textureLoader=new zo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ms(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ii(s,a,i),fr(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(br.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=bd[i.type],a=Ls[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Dt(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=bd[i.type],c=Ls[i.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,d=i.byteOffset||0,h=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(h&&h!==f){let p=Math.floor(d/h),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=t.cache.get(M);_||(x=new c(a,p*h,i.count*h/u),_=new ds(x,h/u),t.cache.add(M,_)),m=new hs(_,l,d%h/u,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),m=new Dt(x,l,g);if(i.sparse!==void 0){let p=bd.SCALAR,M=Ls[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,E=new M(o[1],_,i.sparse.count*p),A=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,U=E.length;I<U;I++){let v=E[I];if(m.setX(v,A[I*l]),l>=2&&m.setY(v,A[I*l+1]),l>=3&&m.setZ(v,A[I*l+2]),l>=4&&m.setW(v,A[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return u.magFilter=Qm[d.magFilter]||sn,u.minFilter=Qm[d.minFilter]||Hn,u.wrapS=eg[d.wrapS]||er,u.wrapT=eg[d.wrapT]||er,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Zt&&u.minFilter!==sn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(f){return new Promise(function(d,h){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Xt(x);m.needsUpdate=!0,d(m)}),t.load(br.resolveURL(f,s.path),g,void 0,h)})}).then(function(f){return c===!0&&a.revokeObjectURL(l),fr(f,o),f.userData.mimeType=o.mimeType||cS(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[st.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new zr,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new gs,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Vt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let f=i[st.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,s,t))}else{let f=s.pbrMetallicRoughness||{};if(a.color=new Oe(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],jt),a.opacity=d[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Nt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ut);let u=s.alphaMode||wd.OPAQUE;if(u===wd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===wd.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==mt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new be(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;a.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&o!==mt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==mt){let f=s.emissiveFactor;a.emissive=new Oe().setRGB(f[0],f[1],f[2],jt)}return s.emissiveTexture!==void 0&&o!==mt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Nt)),Promise.all(c).then(function(){let f=new o(a);return s.name&&(f.name=s.name),fr(f,s),t.associations.set(f,{materials:e}),s.extensions&&Ii(i,f,s),f})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return tg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=lS(c),f=i[u];if(f)o.push(f.promise);else{let d;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=tg(new Tt,c,t),i[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?sS(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let h=0,g=u.length;h<g;h++){let x=u[h],m=o[h],p,M=c[h];if(m.mode===Pn.TRIANGLES||m.mode===Pn.TRIANGLE_STRIP||m.mode===Pn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new xo(x,M):new nt(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Pn.TRIANGLE_STRIP?p.geometry=Sd(p.geometry,Xo):m.mode===Pn.TRIANGLE_FAN&&(p.geometry=Sd(p.geometry,Es));else if(m.mode===Pn.LINES)p=new Mo(x,M);else if(m.mode===Pn.LINE_STRIP)p=new mi(x,M);else if(m.mode===Pn.LINE_LOOP)p=new So(x,M);else if(m.mode===Pn.POINTS)p=new gi(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&aS(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),fr(p,s),m.extensions&&Ii(i,p,m),t.assignFinalMaterial(p),f.push(p)}for(let h=0,g=f.length;h<g;h++)t.associations.set(f[h],{meshes:e,primitives:h});if(f.length===1)return s.extensions&&Ii(i,f[0],s),f[0];let d=new zt;s.extensions&&Ii(i,d,s),t.associations.set(d,{meshes:e});for(let h=0,g=f.length;h<g;h++)d.add(f[h]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new At(ed.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Si(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),fr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let f=o[c];if(f){a.push(f);let d=new Je;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new _o(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,d=i.channels.length;f<d;f++){let h=i.channels[f],g=i.samplers[h.sampler],x=h.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,M=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let d=f[0],h=f[1],g=f[2],x=f[3],m=f[4],p=[];for(let _=0,y=d.length;_<y;_++){let E=d[_],A=h[_],I=g[_],U=x[_],v=m[_];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let w=n._createAnimationTracks(E,A,I,U,v);if(w)for(let D=0;D<w.length;D++)p.push(w[D])}let M=new yi(s,void 0,p);return fr(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],f=c[1],d=c[2];d!==null&&u.traverse(function(h){h.isSkinnedMesh&&h.bind(d,uS)});for(let h=0,g=f.length;h<g;h++)u.add(f[h]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new ps:c.length>1?u=new zt:c.length===1?u=c[0]:u=new ut,u!==c[0])for(let f=0,d=c.length;f<d;f++)u.add(c[f]);if(s.name&&(u.userData.name=s.name,u.name=o),fr(u,s),s.extensions&&Ii(n,u,s),s.matrix!==void 0){let f=new Je;f.fromArray(s.matrix),u.applyMatrix4(f)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let f=i.associations.get(u);i.associations.set(u,{...f})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new zt;n.name&&(s.name=i.createUniqueName(n.name)),fr(s,n),n.extensions&&Ii(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++)s.add(l[u]);let c=u=>{let f=new Map;for(let[d,h]of i.associations)(d instanceof un||d instanceof Xt)&&f.set(d,h);return u.traverse(d=>{let h=i.associations.get(d);h!=null&&f.set(d,h)}),f};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,l=[];Wr[s.path]===Wr.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Wr[s.path]){case Wr.weights:c=ir;break;case Wr.rotation:c=sr;break;case Wr.translation:case Wr.scale:c=or;break;default:n.itemSize===1?c=ir:c=or;break}let u=i.interpolation!==void 0?iS[i.interpolation]:ui,f=this._getArrayFromAccessor(n);for(let d=0,h=l.length;d<h;d++){let g=new c(l[d]+"."+Wr[s.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=jd(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof sr?Kd:xc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fS(r,e,t){let n=e.attributes,i=new Rt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){let u=jd(Ls[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new O,l=new O;for(let c=0,u=s.length;c<u;c++){let f=s[c];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],h=d.min,g=d.max;if(h!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(h[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(h[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(h[2]),Math.abs(g[2]))),d.normalized){let x=jd(Ls[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new cn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function tg(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=Zd[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return at.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),fr(r,e),fS(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?oS(r,e.targets,t):r})}var yc={house:2,cabin:2,tree:2,truck:2,boat:1.6,car:1.6,tent:1.5,horse:1.3,person:1.1,man:1.1,woman:1.1,wolf:.8,rock:.8,table:.8,campfire:.7,fire:.7,torch:.7,barrel:.65,dog:.65,chair:.65,chest:.6,sword:.6,crate:.55,box:.5,lantern:.45,cat:.45,bird:.35,bucket:.35,bottle:.35,candle:.3,book:.3,apple:.3,mushroom:.3,key:.25};function dS(r){if(r?.meters)return Math.min(3.6,Math.max(.6,r.meters))/1.7;if(!r?.source?.includes("sketchfab.com"))return 1;let t=(String(r.name).toLowerCase().replace(/\[.*?\]|\(.*?\)/g," ").match(/[a-z]+/g)??[]).reverse().find(n=>Object.hasOwn(yc,n)||Object.hasOwn(yc,n.replace(/s$/,"")));return t?yc[t]??yc[t.replace(/s$/,"")]:1}function Ds(r){let e=new Map,t=null,n=(i,s,o,a,l,c,u)=>{i.holder.visible=!0,i.holder.position.set(o,a,l),i.holder.scale.setScalar(c*i.size),i.holder.rotation.y=u,i.mixer.setTime(s)};return{has:i=>e.has(i),name:i=>e.get(i)?.name??"",spot:i=>e.get(i)?.spot,size:i=>e.get(i)?.size??1,extent:i=>{let s=e.get(i);return s?s.dims.clone().multiplyScalar(s.size):null},async load(i,s,o){let a=await new dr().parseAsync(s,""),l=a.scene,c=new wr(l);a.animations.length&&(c.clipAction(a.animations[0]).play(),c.setTime(0)),l.updateMatrixWorld(!0);let u=new Rt().setFromObject(l),f=u.getSize(new O),d=Math.max(...f.toArray());if(!Number.isFinite(d)||d<=0)throw Error("Empty geometry");let h=u.getCenter(new O),g=new zt;g.add(l),g.scale.setScalar(1/d),g.position.set(-h.x,-u.min.y,-h.z).multiplyScalar(1/d);let x=new zt;x.add(g),x.visible=!1,r.add(x),e.set(i,{holder:x,mixer:c,dims:f.clone().divideScalar(d),name:String(o?.name??""),size:dS(o),spot:Array.isArray(o?.spot)&&o.spot.every(Number.isFinite)?o.spot:null})},show(i,s,o,a,l,c,u=0){return t&&(t.holder.visible=!1),t=e.get(i)??null,t?(n(t,s,o,a,l,c,u),!0):!1},hideAll(){for(let i of e.values())i.holder.visible=!1},place(i,s,o,a,l,c,u=0){let f=e.get(i);f&&n(f,s,o,a,l,c,u)}}}var _c={Sunset:["#435a81","#d58e91","#ffb16f","#ffeea7","#3a939d","#0d506b","#ffd581","#ffc48c","#eb9f75","#9c6973"],Daylight:["#3f89c1","#83cbed","#fff3d2","#fffce7","#49bfd0","#1b7e94","#dcffff","#fffbe1","#b3dfeb","#609da9"],Moonlight:["#111632","#293567","#a07297","#ffedda","#324875","#101c38","#a2cdff","#99baff","#8782a3","#343858"]},rg=(r,e,t,n,i)=>(e.position.set(t,n,i),r.add(e),e);function Ze(r,e=0,t=0,n=0){return rg(r,new zt,e,t,n)}function Jt(r){return()=>(r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296)}var qr=Math.PI;function Sn(){let r=new Map;function e(l){return typeof l=="object"?l:(r.has(l)||r.set(l,new Vt({color:l,flatShading:!0,roughness:.9,side:Ut})),r.get(l))}let t=(l,c,u,f=0,d=0,h=0)=>rg(l,new nt(c,e(u)),f,d,h),n=(l,c,u,f,d,h,g,x)=>t(l,new Br(h,g,x),c,u,f,d),i=(l,c,u,f,d,h,g,x,m=12)=>t(l,new Vr(h,g,x,m),c,u,f,d);function s(l,c,u,f,d,h,g,x,m=0){let p=t(l,new Fo(1,m),c,u,f,d);return p.scale.set(h,g,x),p}function o(l,c,u,f,d,h=8){let g=new O(...u),x=new O(...f),m=i(l,c,...g.clone().lerp(x,.5).toArray(),d,d,g.distanceTo(x),h);return m.quaternion.setFromUnitVectors(new O(0,1,0),x.sub(g).normalize()),m}function a(l){l.updateWorldMatrix(!0,!0);let c=l.matrixWorld.clone().invert(),u=new Map;l.traverse(f=>{if(!f.isMesh)return;let d=f.geometry.index?f.geometry.toNonIndexed():f.geometry.clone();d.deleteAttribute("uv"),d.applyMatrix4(new Je().multiplyMatrices(c,f.matrixWorld)),u.has(f.material)||u.set(f.material,[]),u.get(f.material).push(d)}),l.clear();for(let[f,d]of u)t(l,Jm(d),f)}return{mesh:t,box:n,cyl:i,rock:s,line:o,merge:a}}function Zo({group:r,rand:e,cyl:t},n,i,s,o){let a=Ze(r,n,i,s);a.rotation.y=e()*qr,t(a,"#452e2c",0,o*.26,0,o*.019,o*.039,o*.52,6);let l=e()>.5?["#122d35","#1a4241","#285650","#397060"]:["#172c39","#1a3842","#245152","#36615a"];for(let c=0;c<4;c++){let u=o*(.214-.03*c);t(a,l[c],0,o*(.34+.15*c),0,0,u,o*(.46-.025*c),7).rotation.y=c*1.7}return a}function hS(r,{box:e,cyl:t,mesh:n}){let i=Ze(r,0,1.83,0),s="#ffebc6",o="#cf452a",a="#2c2633";for(let u=0;u<5;u++)t(i,u%2?o:s,0,.32+u*.64,0,.73-(u+1)*.063,.73-u*.063,.645,16),u%2===0&&e(i,a,0,.31+u*.64,.708-u*.063,.135,.24,.066);t(i,a,0,3.2,0,.645,.49,.16,16),t(i,s,0,3.31,0,.66,.66,.09,16);let l=new mt({color:16772505});t(i,l,0,3.69,0,.345,.35,.67);for(let u=0;u<12;u++){let f=qr*u/6;for(let d of[.62,.37])t(i,a,Math.cos(f)*d,3.35+(d===.62?.16:.34),Math.sin(f)*d,.022,.022,d===.62?.34:.7,5)}t(i,a,0,4.03,0,.46,.46,.08),t(i,o,0,4.24,0,.06,.52,.38),t(i,a,0,4.58,0,.017,.026,.48);for(let u of[3.64,3.48])n(i,new Hr(.62,.02,4,24),a,0,u,0).rotation.x=qr/2;let c=Ze(r,-1.29,1.28,.3);c.rotation.y=.4,e(c,"#cd5932",0,.54,0,1.31,1.08,1.05);for(let u of[-1,1])e(c,a,u*.382,1.23,0,.94,.1,1.32).rotation.z=-u*.53,e(c,s,u*.38,.59,.538,.32,.37,.03),e(c,l,u*.38,.59,.56,.26,.31,.03),e(c,a,u*.38,.59,.581,.024,.31,.02);e(c,"#493946",.34,1.48,-.26,.21,.8,.23);for(let u=0;u<15;u++){let f=u/14;e(r,"#955534",-1.25+f*.27,.2+.99*f,3.72-f*2.7,.68,.11,.24)}}function ig(r,e){let{mesh:t,box:n,cyl:i,rock:s,line:o,merge:a}=Sn(),l=Ze(r),c=Jt(e.seed),u=(p,M)=>p+c()*(M-p),f=["#534451","#785554","#5b4852","#463c49","#8a695f"],d=(p,M,_,y,E)=>Zo({group:p,rand:c,cyl:i},M,_,y,E);for(let p=0;p<3;p++){let M=-38+10*p,_=Ze(l,0,-.2,M),y=[["#a67074","#c88279"],["#805e72","#ae7470"],["#4e5066","#705665"]][p];for(let E=-8;E<=8;E++){let A=E*4.8+u(-1.6,1.6)+p*2,I=(p===0?u(6,11):p===1?u(3,7):u(1.7,4.2))*(A<0&&A>-13?.47:1),U=Ze(_,A,0,c()*2),v=p===0||I>5.1,w=u(6,10),D=i(U,y[E&1],0,I/2,0,0,w,I,7);if(D.rotation.y=c()*qr,v){let P=new To(w*.245,I*.25,7),T=P.attributes.position;for(let N=0;N<T.count;N++)T.getY(N)<0&&T.setY(N,T.getY(N)-.28*c());t(U,P,"#f6c4ac",0,I*.875,0).rotation.y=D.rotation.y}U.rotation.z=u(-.31,.27)}}for(let p of[-1,1])for(let M=0;M<51;M++){let _=u(-16,3),y=6.9+_*.17+(p===-1?.1:1),E=p*(y+u(0,9)),A=u(.45,1.4)+.07*(Math.abs(E)-y);s(l,f[M%5],E,0,_,u(1.35,3),A,u(1,2)).rotation.y=c()*qr;for(let I=0;I<e.trees;I++)d(l,E+c(),A*.6,_+c(),u(1.1,3.8))}for(let p=0;p<115;p++){let M=u(-23,23),_=u(-18,-14),y=u(.27,1.4)*Math.min(1,Math.abs(M+4)/6);s(l,"#293c48",M,0,_,2,.65*y,2),d(l,M,y*.39,_,u(.65,1.8))}let h=Ze(l,5.4,0,-6);for(let p=0;p<75;p++){let M=c()*2*qr,_=c()*3.3,y=_*Math.sin(M),E=_*Math.cos(M),A=2.04-_*.44+c()*.38,I=s(h,f[p%5],y,-.12,E,u(.45,1.45),A,u(.75,1.3));I.rotation.y=c()*qr,_>1.7&&E<1&&d(h,y,A*.62,E,u(1,2.45))}for(let p=0;p<45;p++){let M=c()*qr*2,_=u(2.9,4);s(h,f[p%5],Math.cos(M)*_,0,Math.sin(M)*_,.36,.14+c()*.27,.46)}hS(h,{box:n,cyl:i,mesh:t}),a(l);let g=Ze(r),x=new mt;for(let p=0;p<32;p++){let M=u(-30,30),_=u(5,14),y=u(-38,-24),E=u(.8,5);for(let A=0;A<4;A++)s(g,x,M+u(-2,2),_+A*.15,y,E*.74,u(.09,.28),.62)}a(g);let m=[];for(let p=0;p<6;p++){let M=Ze(r);for(let _ of[-1,1]){let y=Ze(M);o(y,"#352f37",[0,0,0],[_*.16,.095,0],.023),o(y,"#352f37",[_*.16,.095,0],[_*.29,.04,0],.015)}m.push(M)}return{clouds:x,sky:g,birds:m}}async function vc(r,e,t){let n=await new _i().loadAsync(e);n.wrapS=n.wrapT=er,n.repeat.set(t,t),n.colorSpace=Nt,n.anisotropy=16,r.map=n,r.needsUpdate=!0}var sg=[[0,0],[-2.7,.6],[2.7,.5],[-1.7,-2.3],[1.8,-2.4],[-4.2,-1.1],[4.2,-1.2],[0,-4]],$d=1.7,pS={Daylight:{top:"#4b98d6",low:"#d9f1f5",ground:"#6fa45a",path:"#c9ab7c",sun:"#fff3d6",key:2.6,hemi:1.5,fog:"#cfe8ea"},Sunset:{top:"#4a4f8c",low:"#ffb277",ground:"#7a8a4a",path:"#b98a5c",sun:"#ffc07a",key:2.4,hemi:1.15,fog:"#d99a86"},Moonlight:{top:"#070b22",low:"#2c3763",ground:"#2f4a46",path:"#5b5a63",sun:"#a9bcff",key:1.1,hemi:.75,fog:"#1d2546"}};function og(r,e){let t=new ur({canvas:r,antialias:!0,preserveDrawingBuffer:!0,alpha:!1}),n=new At(38,16/9,.05,200),i=new zn;i.fog=new pi("#cfe8ea",18,55);let{mesh:s,cyl:o,rock:a,merge:l}=Sn(),c=Jt((e.seed||1)>>>0),u=new nt(new rr(90,24,16),new Yt({side:Ht,depthWrite:!1,fog:!1,uniforms:{top:{value:new Oe},low:{value:new Oe}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 top,low;void main(){
      gl_FragColor=vec4(mix(low,top,smoothstep(0.,.45,normalize(p).y)),1.);
      #include <colorspace_fragment>
    }`}));i.add(u);let f=new Vt({flatShading:!0,roughness:1}),d=f.clone(),h=new nt(new xs(60,48),f);h.rotation.x=-Math.PI/2,i.add(h);let g=new nt(new xs(6.2,28),d);g.rotation.x=-Math.PI/2,g.position.set(0,.01,-1),g.scale.y=.75,i.add(g);let x=Ze(i),m=[0,28,60,95][e.trees??2];for(let T=0;T<m;T++){let N=Math.PI*(.9+c()*1.2),z=8+c()*17;Zo({group:x,rand:c,cyl:o},Math.cos(N)*z,0,Math.sin(N)*z-1,2+c()*3.2)}for(let T=0;T<34;T++){let N=c()*Math.PI*2,z=6.4+c()*5;Math.sin(N)>.55||a(x,T%2?"#6d6673":"#857a78",Math.cos(N)*z,0,Math.sin(N)*z-1,.25+c()*.55,.18+c()*.4,.3+c()*.5)}for(let T=0;T<90;T++){let N=(c()-.5)*20,z=(c()-.5)*16;N*N/38+(z+1)*(z+1)/22<1||o(x,T%3?"#4f7f46":"#b7c26a",N,.11,z,0,.07,.24,5)}l(x);let p=(T,N,z,S)=>{let F=new Float32Array(T*3);for(let H=0;H<T;H++)F.set(S(),H*3);let C=new Tt;C.setAttribute("position",new Dt(F,3));let k=new gi(C,new zr({color:N,size:z,fog:!1,transparent:!0,depthWrite:!1}));return i.add(k),k},M=p(380,"#ffffff",.32,()=>{let T=c()*Math.PI*2,N=.08+c()*.9,z=Math.sqrt(1-N*N);return[Math.cos(T)*z*80,N*80,Math.sin(T)*z*80]}),_=p(40,"#ffe98a",.07,()=>[(c()-.5)*13,.3+c()*2.3,(c()-.5)*9-1]),y=new nt(new rr(2.2,20,14),new mt({color:"#fff6d8",fog:!1}));y.position.set(-17,19,-45),i.add(y);let E=new Vn(16777215,5596740,1.2),A=new on(16777215,2);A.position.set(-5,8,5);let I=new Mi("#ffae4a",0,11,1.6);i.add(E,A,I);let U=Ds(i);function v(T,N){let z=new Rt;for(let he of T)z.union(he);let S=z.getCenter(new O),F=N.clone().normalize().negate(),C=new O().crossVectors(F,ut.DEFAULT_UP).normalize(),k=new O().crossVectors(C,F),H=Math.tan(n.fov*Math.PI/360),Y=H*n.aspect,ie=new O,ue=2.4;for(let he of T)for(let me=0;me<8;me++){ie.set(me&1?he.max.x:he.min.x,me&2?he.max.y:he.min.y,me&4?he.max.z:he.min.z).sub(S);let K=ie.dot(F);ue=Math.max(ue,Math.abs(ie.dot(C))/(Y*.8)-K,Math.abs(ie.dot(k))/(H*.66)-K)}return S.addScaledVector(k,-ue*H*.05),{target:S,pos:S.clone().addScaledVector(F,-ue)}}function w(T,N,z,S,F){(r.width!==S||r.height!==F)&&t.setSize(S,F,!1),n.aspect=S/F;let C=S<F,k=T.light==="Moonlight",H=pS[T.light];u.material.uniforms.top.value.set(H.top),u.material.uniforms.low.value.set(H.low),i.fog.color.set(H.fog),f.color.set(f.map?"#ffffff":H.ground),d.color.set(d.map?"#cdb795":H.path),E.intensity=H.hemi*T.brightness,A.color.set(H.sun),A.intensity=H.key*T.brightness,M.visible=k,y.visible=k,y.scale.setScalar(1),_.visible=k&&T.birds!==!1,_.position.set(Math.sin(z*.5)*.25,Math.sin(z*.9)*.18,0),U.hideAll();let Y=new O(0,0,0),ie=null,ue=1,he=null,me=[],K=T.cast.some(Me=>U.spot(Me)),ce=0;T.cast.forEach((Me,He)=>{let[B,oe]=U.spot(Me)??(K?[[2.7,.6],[-2.4,-.2],[2.4,-.2],[0,-.8]][ce++%4]:sg[He%sg.length]);C&&(B*=.48,oe*=oe>0?1.9:1);let se=U.extent(Me);if(se){let ee=Math.max(se.x,se.z)*$d/2,j=new Rt(new O(B-ee,0,oe-ee),new O(B+ee,se.y*$d,oe+ee));me.push(j),Me===T.focus&&(he=j)}let Z=1;if(Me===T.focus&&T.enter){let ee=Math.min(1,N*T.duration/.7);Z=1+2.2*Math.pow(ee-1,3)+1.2*Math.pow(ee-1,2)}U.place(Me,z,B,.02,oe,$d*Math.max(.001,Z),-B*.12),Me===T.focus&&(Y.set(B,0,oe),U.spot(Me)&&(ue=Math.min(1.5,Math.max(.55,U.size(Me))))),/campfire|fire|lantern|torch|candle/.test(Me+" "+U.name(Me).toLowerCase())&&!ie&&(ie=[B,oe])}),I.intensity=ie?(k?22:T.light==="Sunset"?10:2)*(1+.12*Math.sin(z*11)+.08*Math.sin(z*23)):0,ie&&I.position.set(ie[0],1.1,ie[1]+.4);let pe=new O,fe=new O;switch(T.camera){case"Close-up":fe.copy(Y).setY(.7*ue),pe.copy(Y).add(new O(Y.x<-.1?-1.3:1.3,2.7,3.5).multiplyScalar(ue));break;case"Push in":fe.copy(Y).multiplyScalar(.65).setY(.8),pe.set(Y.x*.5+1.2,3,8.6-N*2.4);break;case"Overhead":fe.set(0,0,-1),pe.set(.05,13,3.4);break;case"Orbit":{let Me=-.55+N*1.1;fe.set(0,.8,-1),pe.set(Math.sin(Me)*10,3.6,Math.cos(Me)*10-1);break}default:fe.set(0,.9,-1),pe.set(0,3.9,10.5)}let _e=me.length&&(C||K);if(_e){let Me=(oe,se,Z)=>new O(oe,se,Z),He=C?.32:0,B;switch(T.camera){case"Close-up":B=v([he??me.at(-1)],Me(Y.x<-.1?-.35:.35,.5+He,1));break;case"Push in":{let oe=v(me,Me(.15,.3+He,1)),se=v([he??me.at(-1)],Me(.15,.3+He,1));B={target:oe.target.lerp(se.target,N*.6),pos:oe.pos.lerp(se.pos,N*.6)};break}case"Overhead":B=v(me,Me(.005,1,.3));break;case"Orbit":{let oe=-.55+N*1.1;B=v(me,Me(Math.sin(oe),.34+He,Math.cos(oe)));break}default:B=v(me,Me(0,.32+He,1))}fe.copy(B.target),pe.copy(B.pos)}pe.sub(fe).multiplyScalar((1-T.motion*(N-.5)*.22)/T.zoom*(C&&!_e?T.camera==="Close-up"?1.3:1.75:1)),pe.applyAxisAngle(ut.DEFAULT_UP,T.pan*Math.PI/180),pe.y+=T.tilt,n.position.copy(pe.add(fe)),n.lookAt(fe),n.updateProjectionMatrix(),t.render(i,n)}function D(){i.traverse(T=>{T.geometry?.dispose();for(let N of[T.material].flat())N?.dispose()}),t.dispose()}return{dispose:D,draw:w,load:async()=>{throw Error("Add models from the Grab3D library in a model set")},props:U,setTexture:T=>vc(f,T,24).then(()=>{d.map=f.map.clone(),d.map.repeat.set(2.5,2.5),d.needsUpdate=!0}),exportables:{world:i}}}function ag(r,e){let t=e.kit,n=new ur({canvas:r,antialias:!0,preserveDrawingBuffer:!0,alpha:!1}),i=new At(38,16/9,.04,166),s=new zn,o=Qd(s),[a,l]=s.children;s.fog=new hi(15706755,.028);let c=new Vn(16772305,9531798,1.7),u=new on(16766104,2.7);u.position.set(-5,7,-4);let f=new on(16774112,1.05);f.position.set(2,4,6),s.add(c,u,f);let d=Jt((e.seed||1)>>>0),h=new Vt({color:"#6f8f55",roughness:1}),g=Ze(s),x=Ze(s),m=Ze(s),p=Ze(s),M=Ze(s),_=Ze(s),y=(S,F,C,k,H)=>{let Y=new nt(new Vr(1,1.15,H,28),h);Y.scale.set(C,1,k),Y.position.set(S,H/2-.08,F),g.add(Y)};y(4.6,-6,2.4,1.9,.5),y(-11,-14,8,4,.45),y(14,-15,7,4,.45);let E=new nt(new vn(60,30),new Vt({color:"#3d6a6c",roughness:1}));E.rotation.x=-Math.PI/2,E.position.set(0,-3.65,-8),x.add(E);let A=new Map,I=null;async function U(S){let F=await new dr().parseAsync(S,""),C=F.scene,k=new Rt().setFromObject(C),H=k.getSize(new O),Y=Math.max(...H.toArray());if(!Number.isFinite(Y)||Y<=0)throw Error("Empty geometry");let ie=k.getCenter(new O);return C.scale.multiplyScalar(1/Y),C.position.sub(new O(ie.x,k.min.y,ie.z).multiplyScalar(1/Y)),{model:C,animations:F.animations,size:H.divideScalar(Y)}}let v=(S,F,C,k,H,Y,ie=0)=>{let ue=new zt,he=F.model.clone(!0);return ue.add(he),ue.position.set(C,k,H),ue.scale.setScalar(Y),ue.rotation.y=ie,S.add(ue),ue},w=S=>(S||0)*Math.PI/180,D={boat:S=>{let F=S.size.z>S.size.x?Math.PI/2:0;v(m,S,0,-(t.boat.draft??.12),0,t.boat.length??3.4,F+w(t.boat.turn))},pilot:S=>{let F=t.pilot,C=v(m,S,F.x??-.4,F.y??.25,0,(F.height??1.25)/S.size.y,w(F.turn??90));C.name="pilot"},lighthouse:S=>v(g,S,4.6,.4,-6,(t.lighthouse.height??4.4)/S.size.y,w(t.lighthouse.turn)),tree:S=>{let F=[0,14,26,40][e.trees??2];for(let C=0;C<F;C++){let k=C%2===0,H=k?-17+d()*12:9+d()*11,Y=(k?-14:-15)+(d()-.5)*5;v(g,S,H,.35,Y,(1.8+d()*1.8)/S.size.y,d()*6.28)}for(let[C,k,H]of[[6.2,-6.6,1.7],[3.1,-6.9,1.3]])v(g,S,C,.4,k,H/S.size.y,d()*6.28)},rock:S=>{for(let F=0;F<9;F++){let C=F/9*6.28+d()*.3;v(g,S,4.6+Math.cos(C)*2.4,-.12,-6+Math.sin(C)*1.9,.55+d()*.6,d()*6.28)}for(let F=0;F<14;F++)v(g,S,(F%2?-1:1)*(5+d()*11),-.15,-10.5-d()*2,.6+d(),d()*6.28);for(let F=0;F<26;F++)v(x,S,(d()-.5)*18,-3.6,-1-d()*5,.7+d()*1.1,d()*6.28)},bird:S=>{for(let F=0;F<5;F++)v(p,S,0,0,0,.5,0)},buoy:S=>v(M,S,0,-.15,0,(t.buoy.height??1.1)/S.size.y)},P={has:S=>A.has(S),async load(S,F){let C=await U(F);A.set(S,C);for(let[k,H]of Object.entries(D))t[k]?.id===S&&H(C)}};function T(S,F,C,k,H){(r.width!==k||r.height!==H)&&n.setSize(k,H,!1),i.aspect=k/H;let Y=k<H,ie=_c[S.light],ue=S.light==="Moonlight",he=S.camera==="Below water";for(let Me=0;Me<7;Me++)o["c"+Me].value.set(ie[Me]);o.clock.value=C,o.wind.value=S.wind,s.fog.color.set(ue?"#544877":S.light==="Sunset"?"#bc8894":ie[8]),s.fog.density=he?.063:.028,s.background=he?s.fog.color:null,h.color.set(h.map?ue?"#7d83b5":"#ffffff":"#6f8f55"),c.intensity=(ue?.63:1.32)*S.brightness,u.color.set(ie[7]),u.intensity=(ue?.82:3.1)*S.brightness,f.intensity=(ue?.4:1.4)*S.brightness,a.visible=l.visible=g.visible=!he,x.visible=he;let me=S.x+(F-.5)*S.travel,K=S.z;m.position.set(me,.045+Math.sin(C*2.8)*.042*S.wind,K),m.rotation.set(.03*Math.sin(C*3)*S.wind,w(S.yaw),.031*Math.cos(C*2.4)*S.wind);let ce=m.getObjectByName("pilot");ce&&(ce.visible=S.actor),p.visible=S.birds,p.children.forEach((Me,He)=>{Me.position.set(-8+He*1.5+C*.4,3.8+Math.sin(He*2.7)*.5+Math.cos(C+He)*.2,-9+He*.5),Me.rotation.y=Math.PI/2}),M.visible=!he,M.position.set(-3.4,Math.sin(C*2)*.06*S.wind,-1.6),M.rotation.z=Math.sin(C*1.7)*.07*S.wind;let pe=new O,fe=new O;switch(S.camera){case"Tracking":pe.set(me+4.8,2.08,K+5),fe.set(me,.94,K);break;case"Close-up":pe.set(me+2.6,1.8,K+2.8),fe.set(me,.9,K);break;case"Overhead":pe.set(me+.05,10,K+1.1),fe.set(me,0,K);break;case"Below water":pe.set(me+.21,.3,K+6.1),fe.set(me-.48,-.5,K);break;case"Beacon":pe.set(1.1,3.05,3.85),fe.set(4.6,2.4,-6);break;default:pe.set(me*.32,2.85,10.3),fe.set(.23,1.5,0)}Y&&S.camera==="Wide"&&(pe.set(me+3.5,2.9,K+8.6),fe.set(me+.36,1.15,K));let _e=S.camera==="Tracking"||he;pe.sub(fe).multiplyScalar((1-S.motion*(F-.5)*.27)/S.zoom*(Y?_e?1.6:1.32:1)),pe.applyAxisAngle(ut.DEFAULT_UP,w(S.pan)),pe.y+=S.tilt,i.position.copy(pe.add(fe)),i.lookAt(fe),i.updateProjectionMatrix(),n.render(s,i)}function N(){s.traverse(S=>{S.geometry?.dispose();for(let F of[S.material].flat())F?.dispose()}),n.dispose()}return{dispose:N,draw:T,load:async()=>{throw Error("This scene is built from library models")},props:P,setTexture:S=>vc(h,S,5),exportables:{boat:m,world:s}}}function lg(r){let{mesh:e,cyl:t,line:n,box:i,rock:s,merge:o}=Sn(),a=Ze(r),l=Ze(a),c="#a55430",u="#512d2b",f="#ffdf9c",d="#13212d",h=new Vt({color:"#c03927",flatShading:!0,side:Ut}),g=new mt({color:"#fff9ae"}),x=[[-2,.57,.63],[-1.6,.74,.55],[-.5,.85,.51],[.64,.8,.56],[1.42,.54,.72],[1.94,.21,.9],[2.18,.018,1]];function m(T,N){let z=[],S=(k,H,Y)=>z.push(...k,...H,...Y),F=x.map(([k,H,Y])=>T(k,H,Y));for(let k=1;k<F.length;k++){let H=F[k-1],Y=F[k];for(let ie=0;ie<H.length-1;ie++)S(H[ie],H[ie+1],Y[ie]),S(Y[ie],H[ie+1],Y[ie+1])}for(let k of[F[0],F.at(-1)])for(let H=2;H<k.length;H++)S(k[0],k[H-1],k[H]);let C=new Tt;C.setAttribute("position",new lt(z,3)),C.computeVertexNormals(),e(l,C,N)}m((T,N,z)=>[[T,z,-N],[T*.95,.04,-N*.76],[T*.88,-.31,-N*.34],[T*.88,-.31,N*.34],[T*.95,.04,N*.76],[T,z,N]],h),m((T,N,z)=>[[T,z-.07,-N*.97],[T,z-.07,N*.97]],c);for(let T of[-1,1]){for(let N=1;N<x.length;N++){let[z,S,F]=x[N-1],[C,k,H]=x[N];for(let[Y,ie,ue]of[[u,0,.065],[f,-.117,.034],[d,-.39,.021]])n(l,Y,[z,F+ie,S*T],[C,H+ie,k*T],ue);n(l,"#f8b864",[z,F+.032,S*T],[C,H+.032,k*T],.038)}for(let N=0;N<3;N++)t(l,u,.45+N*.26,.31,.79*T,.063,.063,.025,10).rotation.x=Math.PI/2}for(let T=-6;T<=6;T++)i(l,T%2?c:"#b86a3e",T*.22,.49,0,.21,.052,1.2);for(let T of[-1.4,-.34,.82])i(l,"#65362b",T,.56,0,.24,.13,1.36);for(let T of[-1.18,.98]){i(l,"#824021",T,.76,0,.5,.42,.65);for(let N=-1;N<=1;N++)i(l,"#d07838",T,.78+N*.12,.33,.49,.095,.035);for(let N of[-1,1])i(l,u,T+N*.19,.77,.36,.06,.44,.04)}for(let T=0;T<8;T++)e(l,new Hr(.236,.067,7,6,Math.PI/4+.015),T%2?"#ff5e28":"#fff1c6",-.91,.42,.88).rotation.z=T*Math.PI/4;for(let T=0;T<3;T++)e(l,new Hr(.185,.023,6,16),f,1.38,.691+T*.042,0).rotation.x=Math.PI/2;i(l,d,-2.03,.26,0,.33,.68,.55),i(l,"#274257",-2.08,.61,0,.38,.27,.58),i(l,"#bb4132",-2.08,.57,0,.39,.06,.59),t(l,u,-1.65,1.52,-.5,.021,.037,2.02),t(l,f,-1.65,2.55,-.5,.057,.057,.067);let p=Ze(a,-1.65,2.51,-.5),M=new Tt;M.setAttribute("position",new lt([0,0,0,0,-.35,0,-.75,-.12,0],3)),e(p,M,new mt({color:"#ff4a20",side:Ut})),t(l,d,1.69,.99,0,.037,.052,.42),t(l,g,1.69,1.23,0,.095,.105,.22);for(let T=0;T<2;T++)t(l,d,1.69,1.11+T*.23,0,.12,.12,.047);i(l,"#7d432e",.4,.76,0,.23,.52,.55),i(l,d,.4,1.04,0,.26,.1,.61).rotation.z=.18;for(let T=0;T<2;T++)n(l,d,[.41,1.06,.17*T],[.21,1.17,.23*T],.025);o(l);let _=Ze(a,-.26,.56,0),y=new Vt({color:"#ffac19",flatShading:!0}),E="#d36915",A="#263445",I="#ec9564",U="#492b2d";for(let T of[-1,1])n(_,A,[0,.53,.15*T],[.28,.16,.17*T],.13),i(_,d,.32,.09,.17*T,.3,.15,.24),n(_,y,[0,.75,.23*T],[.04,.51,.34*T],.125),n(_,E,[.04,.51,.34*T],[.4,.59,.18*T],.1),s(_,I,.44,.61,.18*T,.1,.084,.09,1);t(_,y,0,.49,0,.265,.34,.73,9),t(_,"#ffdc6f",0,.32,0,.331,.34,.078,9),s(_,E,-.12,.82,0,.28,.15,.34,1),i(_,"#385363",-.31,.55,0,.25,.53,.43),i(_,"#6e8780",-.45,.59,0,.061,.18,.4);for(let T of[-1,1])i(_,u,-.45,.55,T*.138,.077,.48,.04);let v=Ze(_,0,.89,0);t(v,I,.05,.235,0,.244,.225,.463,10),s(v,I,.28,.25,0,.083,.072,.069),s(v,U,-.117,.29,0,.225,.285,.285,1);for(let T of[-1,1])s(v,I,-.018,.206,T*.217,.067,.078,.067,1),s(v,d,.207,.255,T*.157,.026,.045,.03,1),i(v,U,.201,.33,T*.16,.044,.026,.087),s(v,"#fb8050",.179,.168,T*.168,.04,.024,.038),s(v,U,-.058,.316,T*.209,.077,.111,.06,1);n(v,u,[.259,.124,-.044],[.26,.127,.047],.011),s(v,"#ec541c",0,.478,0,.313,.248,.317,2),t(v,"#f67223",0,.42,0,.327,.328,.14,16);for(let T=0;T<28;T++)t(v,"#eb5b18",.324*Math.sin(T*.2244),.42,.324*Math.cos(T*.2244),.01,.009,.123,5);i(v,f,.126,.423,.307,.12,.073,.017).rotation.y=.37,s(v,"#fe9927",0,.742,0,.093,.093,.093,1),t(v,"#aa3024",0,-.005,0,.27,.28,.125),t(v,"#e3482a",0,.044,0,.289,.29,.063);let w=Ze(_,-.22,.914,.06);for(let T=0;T<5;T++)i(w,"#c43324",-.108*T,0,0,.119,.053,.14);let D=Ze(r),P=Jt(43);for(let T=0;T<120;T++){let N=P(),z=T%2?1:-1,S=s(D,T%4?"#b2f2e8":"#edf9ea",0,0,0,.028+N*.093,.028+P()*.049,.039);S.userData={t:N,s:z,f:P()}}return{vessel:a,flag:p,person:_,head:v,scarf:w,wake:D,paint:h,coat:y}}var Mc=1.75,Us=4.8,Sc=.4;function bc(r,e=.5){let t=[r[0]];for(let n=0;n<r.length-1;n++){let i=r[n-1]||r[n],s=r[n],o=r[n+1],a=r[n+2]||o,l=Math.max(2,Math.ceil(Math.hypot(o[0]-s[0],o[1]-s[1])/e));for(let c=1;c<=l;c++){let u=c/l,f=u*u,d=f*u;t.push([0,1].map(h=>.5*(2*s[h]+(o[h]-i[h])*u+(2*i[h]-5*s[h]+4*o[h]-a[h])*f+(3*s[h]-i[h]-3*o[h]+a[h])*d)))}}return t}function Li(r){let e=[0];for(let t=1;t<r.length;t++)e.push(e[t-1]+Math.hypot(r[t][0]-r[t-1][0],r[t][1]-r[t-1][1]));return{points:r,length:e,total:e.at(-1)}}function Wn(r,e){let{points:t,length:n}=r,i=0,s=t.length-2;for(;i<s;){let u=i+s+1>>1;n[u]<=e?i=u:s=u-1}let o=t[i],a=t[i+1],l=n[i+1]-n[i]||1,c=(e-n[i])/l;return{x:o[0]+(a[0]-o[0])*c,z:o[1]+(a[1]-o[1])*c,dx:(a[0]-o[0])/l,dz:(a[1]-o[1])/l}}function cg(r){let e=Jt(Math.imul(r>>>0,2654435761)+97>>>0),t=(D,P)=>D+e()*(P-D),n=t(1.4,3),i=t(0,6),s=D=>17+n*Math.sin(D/24+i),o=(D,P)=>{let T=[];for(let N=D;N<P;N+=2)T.push([N,s(N)]);return T.push([P,s(P)]),T},a=t(-13,-5),l=s(a),c=t(36,42),u=[a+t(23,28),t(-24,-19)],f=[[a,l],[a+1.2,l-7],[a+t(-6,-1),t(1,5)],[a+t(6,12),t(-7,-3)],[a+t(10,15),t(-17,-13)],u],d=[[c-4,s(c-4)],[c,s(c)-5],[c+t(0,4),t(-4,4)],[c-2,t(-19,-14)],[c-9,u[1]-t(3,7)],u],h=[[a-24,s(a-24)],[a-t(22,28),2],[a-t(32,38),-14],[a-t(24,30),-30],[a-30,-55]],g=[u[0]+5.5,u[1]-4],x=o(-110,a-8).map(([D,P])=>[D,P+Mc]),m=bc([[a-8,s(a-8)+Mc],[a-2.6,s(a-2.6)+1.3],[a+.5,l-2.2],f[1],...f.slice(2)]),p=Li([...x.slice(0,-1),...m]),M=0;for(let D=0,P=1e9;D<p.points.length;D++){let T=Math.hypot(p.points[D][0]-a,p.points[D][1]-l);T<P&&(P=T,M=p.length[D])}let _=Li(o(-130,130)),y=Li(o(-110,130).map(([D,P])=>[D,P+Mc])),E=Li(o(-130,130).reverse().map(([D,P])=>[D,P-Mc])),A=0;for(;A<y.total&&Wn(y,A).x<a;)A+=.5;let I=[{kind:"highway",width:7.4,path:_},{kind:"track",width:3.3,path:Li(bc(f))},{kind:"road",width:4.6,path:Li(bc(d))},{kind:"road",width:4,path:Li(bc(h))}],U=D=>D<Sc?M-34*(1-D/Sc):M+(p.total-2.5-M)*(D-Sc)/(1-Sc),v=I.map(D=>({half:D.width/2,points:D.path.points.filter((P,T)=>T%3===0)})),w=(D,P)=>{let T=1e9;for(let{half:N,points:z}of v)for(let S of z){let F=Math.hypot(S[0]-D,S[1]-P)-N;F<T&&(T=F)}return Math.min(T,Math.hypot(D-g[0],P-g[1])-10)};return{jx:a,jz:l,gate:u,house:g,village:[c+9,s(c)-12],highwayZ:s,roads:I,route:p,turnAt:M,metres:U,clearance:w,eastLane:y,westLane:E,atJunction:A,rand:e}}var wc=["Van","Pickup","Sedan","Bus","Tractor","Truck"];function ug(){let{mesh:r,box:e,cyl:t,merge:n}=Sn(),i=new mt({color:"#fff3c4"}),s=new mt({color:"#e3362b"}),o="#1d2027",a="#2f4a63",l="#3a3f49",c="#c9ced6";function u(d,h,g,x){let m=Ze(d,h,x,g);t(m,o,0,0,0,x,x,.34,12).rotation.x=Math.PI/2;let p=Math.sign(g)*.18;return t(m,c,0,0,p,x*.42,x*.42,.04,8).rotation.x=Math.PI/2,e(m,l,0,0,p*1.12,x*.62,x*.13,.02),n(m),m.userData.radius=x,m}function f(d,h,{driver:g=!1}={}){let x=new zt,m=Ze(x),p=[],M=h,_=(A,I,U=.93)=>{for(let v of[-1,1])p.push(u(x,A,v*U,I))},y=(A,I,U,v=.62)=>{for(let w of[-1,1])e(m,i,A,U,w*v,.06,.18,.34),e(m,s,I,U,w*v,.06,.2,.3)},E=(A,I,U,v,w,D)=>{e(m,M,A,I+v+.07,0,U+.08,.14,w+.06);for(let P of[-U/2+.06,U/2-.06])for(let T of[-1,1])e(m,M,A+P,I+v/2,T*(w/2-.04),.12,v,.09);if(e(m,a,A+U/2-.03,I+v/2,0,.05,v-.06,w-.18),e(m,a,A-U/2+.03,I+v/2,0,.05,v-.06,w-.18),!D)for(let P of[-1,1])e(m,a,A,I+v/2,P*(w/2-.07),U-.2,v-.06,.05)};if(d==="Van"){e(m,M,0,.86,0,3.7,.74,1.86),e(m,M,-.85,1.55,0,1.95,.66,1.84),E(.6,1.23,.95,.62,1.82,g),e(m,M,1.6,1.28,0,.55,.12,1.7);for(let A of[-1,1])e(m,a,-.62,1.6,A*.93,.75,.38,.03);for(let A of[-1.45,-.95,-.45])e(m,l,A,1.95,0,.12,.08,1.6);e(m,l,1.88,.66,0,.12,.28,1.92),e(m,l,-1.88,.66,0,.12,.28,1.92),y(1.86,-1.86,.98),_(1.18,.43),_(-1.2,.43)}else if(d==="Pickup"){e(m,M,0,.82,0,3.8,.6,1.82),E(.35,1.12,1.3,.68,1.76,g),e(m,M,1.45,1.18,0,.9,.14,1.76);for(let A of[-1,1])e(m,M,-1.12,1.3,A*.86,1.55,.38,.1);e(m,M,-1.88,1.3,0,.1,.38,1.82),e(m,"#9a7650",-1.15,1.36,.1,.8,.45,.9),e(m,l,1.93,.66,0,.12,.26,1.9),y(1.91,-1.92,.92),_(1.25,.44),_(-1.22,.44)}else if(d==="Sedan")e(m,M,0,.7,0,3.5,.52,1.74),E(-.2,.96,1.6,.52,1.6,g),e(m,l,1.77,.54,0,.1,.2,1.8),e(m,l,-1.77,.54,0,.1,.2,1.8),y(1.76,-1.76,.76),_(1.12,.37,.86),_(-1.12,.37,.86);else if(d==="Bus"){e(m,M,0,1.05,0,5.4,.9,2.05),e(m,M,0,2.34,0,5.4,.16,2.05);for(let A=0;A<7;A++)for(let I of[-1,1])e(m,M,-2.64+A*.88,1.9,I*.98,.12,.82,.09);e(m,a,0,1.88,0,5.25,.74,1.9),e(m,"#f4efe2",0,1.36,0,5.42,.09,2.08),y(2.71,-2.71,.9,.7),_(1.75,.48,1.02),_(-1.7,.48,1.02)}else if(d==="Truck")e(m,M,1.65,1.12,0,1.4,.9,1.96),E(1.65,1.57,1.3,.7,1.9,g),e(m,"#d9d4c8",-.75,1.75,0,3.1,1.75,2.02),e(m,M,-.75,1.45,0,3.14,.24,2.06),e(m,l,0,.7,0,4.7,.22,1.3),y(2.37,-2.32,.92,.68),_(1.7,.48,1),_(-.7,.48,1),_(-1.8,.48,1);else{e(m,M,.65,1.05,0,1.55,.55,.9),e(m,M,-.55,.92,0,1.1,.4,1.25),E(-.55,1.15,1,.95,1.2,g),t(m,l,1.05,1.65,.28,.07,.07,.75);for(let A of[-1,1])e(m,M,-.65,1.42,A*.86,1.1,.12,.42);y(1.43,-1.14,1.1,.3),_(1,.38,.68),_(-.65,.72,.88)}if(g){let U=Ze(m,d==="Truck"?1.6:d==="Van"?.62:d==="Bus"?2.1:d==="Tractor"?-.55:d==="Sedan"?.05:.4,d==="Truck"?1.6:d==="Van"?1.2:d==="Bus"?1.5:d==="Sedan"?.86:1.1,.25);e(U,"#e9b13b",0,.14,0,.34,.34,.55),e(U,"#e7a073",0,.45,0,.3,.3,.3),e(U,"#3d2430",-.07,.62,0,.36,.12,.36),e(U,"#3d2430",-.17,.46,0,.1,.32,.36);for(let v of[-1,1])e(U,o,.16,.48,v*.08,.02,.05,.05)}return n(m),x.userData={wheels:p},x}return{build:f,lamps:i}}function jo(r,e){for(let t of r.userData.wheels)t.rotation.z=-e/t.userData.radius}function Tc(r,{wall:e="#e8d9b5",roof:t="#a4452f",scale:n=1}={}){let{mesh:i,box:s,cyl:o,merge:a}=Sn(),l=Ze(r),c="#4b3a35",u="#31485f",f="#fbf4e2";l.scale.setScalar(n);let d=(g,x,m,p,M)=>{let _=new _s([new be(-g/2,0),new be(g/2,0),new be(0,x)]),y=new Uo(_,{depth:m,bevelEnabled:!1});y.translate(0,0,-m/2),i(l,y,p,0,M,0)};s(l,"#8d8279",0,.2,0,6.2,.4,4.4),s(l,e,0,1.8,0,6,2.8,4.2),d(6.02,2,4.2,e,3.2);let h=Math.atan2(2,3);for(let g of[-1,1])s(l,t,g*1.68,4.27,0,4.05,.18,4.9).rotation.z=-g*h;s(l,"#8b4a3c",1.8,4.6,-.8,.6,1.7,.6),s(l,c,0,1.35,2.13,.95,1.9,.08);for(let g of[-2,2])for(let x of[1.75]){s(l,f,g,x,2.13,1.15,1.15,.06),s(l,u,g,x,2.17,.95,.95,.05),s(l,f,g,x,2.2,.07,.95,.03),s(l,f,g,x,2.2,.95,.07,.03);for(let m of[-1,1])s(l,"#3f6b5c",g+m*.73,x,2.16,.26,1.15,.07)}o(l,f,0,3.75,2.13,.42,.42,.08,12).rotation.x=Math.PI/2,o(l,u,0,3.75,2.19,.3,.3,.05,12).rotation.x=Math.PI/2,s(l,"#9b7653",0,.42,2.9,3.4,.12,1.5);for(let g of[-1.55,1.55])s(l,f,g,1.55,3.5,.14,2.2,.14);return s(l,t,0,2.75,2.95,3.7,.14,1.7).rotation.x=.22,a(l),l}var mS={Daylight:{top:"#3f7fc4",horizon:"#cfe8f5",sun:"#fff3d8",sky:"#e8f4ff",ground:"#6c7a4a",hemi:1.5,key:2.2},Sunset:{top:"#43558c",horizon:"#ffbd8a",sun:"#ffcc9a",sky:"#ffe3da",ground:"#8a7288",hemi:1.55,key:2.3},Moonlight:{top:"#10163a",horizon:"#3f4a7d",sun:"#a9bdfa",sky:"#8d9be0",ground:"#2b2d4a",hemi:.85,key:.9}},eh=(r,e,t)=>{let n=Math.min(1,Math.max(0,(t-r)/(e-r)));return n*n*(3-2*n)},fg=["#c94b3c","#e2a12f","#3f7d5c","#376ea8","#8a4d78","#d8d3c5","#c96f35","#56616f","#7c2f3b","#2f8d8a"];function In(r,e,t,n=0,i=r.total,s=0){let o=[],a=Math.max(1,Math.ceil((i-n)/.6)),l;for(let u=0;u<=a;u++){let f=Wn(r,n+(i-n)*u/a),d=-f.dz,h=f.dx,g=[f.x+d*(s-e/2),t,f.z+h*(s-e/2)],x=[f.x+d*(s+e/2),t,f.z+h*(s+e/2)];l&&o.push(...l[0],...l[1],...g,...g,...l[1],...x),l=[g,x]}let c=new Tt;return c.setAttribute("position",new lt(o,3)),c.computeVertexNormals(),c}function gS(r,e,t){let{mesh:n,cyl:i,box:s,rock:o,merge:a}=Sn(),l=Jt((t.seed^1597463007)>>>0),c=(S,F)=>S+l()*(F-S),u=c(0,6),f=c(0,6),d=c(0,6),h=(S,F,C=e.clearance(S,F))=>{let k=.55+.3*Math.sin(S*.09+u)*Math.cos(F*.11+f)+.2*Math.sin((S+F)*.17+d),H=eh(32,70,Math.hypot(S*.8,F));return eh(4,22,C)*k*(3.5+9*H)},g=[];for(let S=0;g.length<9&&S<200;S++){let F=c(-50,45),C=c(-42,8),k=c(8,15),H=c(6,11);e.clearance(F,C)<Math.hypot(k,H)/2-1||g.some(Y=>Math.abs(Y.x-F)<(Y.w+k)/2+1&&Math.abs(Y.z-C)<(Y.d+H)/2+1)||g.push({x:F,z:C,w:k,d:H,color:["#d9b44e","#9b7fc4","#a97f4f","#c9c558"][g.length%4]})}let x=(S,F)=>g.some(C=>Math.abs(S-C.x)<C.w/2+1&&Math.abs(F-C.z)<C.d/2+1),m=new vn(300,240,200,160);m.rotateX(-Math.PI/2);let p=m.attributes.position,M=[],_=["#6f9c46","#79a74b","#668f41","#82ab50"].map(S=>new Oe(S)),y=new Oe;for(let S=0;S<p.count;S++){let F=p.getX(S),C=p.getZ(S),k=e.clearance(F,C),H=x(F,C)?0:h(F,C,k);p.setY(S,H-.03);let Y=(Math.sin(F*.31+f)+Math.sin(C*.27+d)+2)*.75;y.copy(_[Math.floor(Y)%4]).lerp(new Oe("#a8bd68"),Math.min(1,H/11)),M.push(y.r,y.g,y.b)}m.setAttribute("color",new lt(M,3)),m.computeVertexNormals(),r.add(new nt(m,new Vt({vertexColors:!0,roughness:1,flatShading:!0})));let E=Ze(r);for(let S of g){s(E,S.color,S.x,.005,S.z,S.w,.03,S.d);let F=Math.floor(S.d/.9),C="#"+new Oe(S.color).multiplyScalar(.72).getHexString();for(let k=1;k<F;k++)s(E,C,S.x,.035,S.z-S.d/2+k*.9,S.w-.5,.02,.22)}e.roads.forEach((S,F)=>{let{path:C,width:k,kind:H}=S,Y=F*.004;if(H==="track"){n(E,In(C,k+.9,.03+Y),"#8f7c58"),n(E,In(C,k,.05+Y),"#b7a98d");for(let ie of[-.7,.7])n(E,In(C,.45,.06+Y,0,C.total,ie),"#9d8d71");for(let ie=0;ie<330;ie++){let ue=Wn(C,l()*C.total),he=c(-1.6,1.6);o(E,["#cfc3a8","#857660","#a7987c"][ie%3],ue.x-ue.dz*he,.06,ue.z+ue.dx*he,.09,.05,.11)}}else if(n(E,In(C,k+1.3,.04+Y),"#b9b3a4"),n(E,In(C,k,.07+Y),H==="highway"?"#40434d":"#4c4f58"),H==="highway"){for(let ie of[-.13,.13])n(E,In(C,.1,.09,0,C.total,ie),"#f0c33c");for(let ie of[-3.35,3.35])n(E,In(C,.12,.09,0,C.total,ie),"#e9e6da")}else for(let ie=1;ie<C.total-1;ie+=3)n(E,In(C,.12,.09+Y,ie,ie+1.4),"#e9e6da")});let[A,I]=e.house;s(E,"#c2ae86",A-1,.02,I+4.2,11,.05,5);for(let S=0;S<11;S++)s(E,"#f0e6cf",A-6.5+S*1.3,.45,I-5.2,.12,.9,.12),S<10&&s(E,"#f0e6cf",A-5.85+S*1.3,.65,I-5.2,1.3,.09,.06);Tc(E).position.set(A,0,I);let v=Tc(E,{wall:"#a9402f",roof:"#4a4f5c",scale:.72});v.position.set(A+8.2,0,I+1.5),v.rotation.y=-Math.PI/2;let[w,D]=e.village;for(let S=0;S<7;S++){let F=w+S%3*7+c(-1,1),C=D-Math.floor(S/3)*8+c(-1,1);if(e.clearance(F,C)<2.5)continue;let k=Tc(E,{wall:["#e6dcc4","#c9d3cf","#e3c29c"][S%3],roof:["#8d3f34","#4d5868","#6b5140"][S%3],scale:.6});k.position.set(F,0,C),k.rotation.y=c(-.5,.5)}let P=e.jx+3.4,T=e.jz-5.4;i(E,"#6b5140",P,1,T,.1,.1,2),s(E,"#f4ead2",P,2,T,1.7,.75,.14),s(E,"#3f6b5c",P-.1,2,T+.08,.9,.16,.03);let N=i(E,"#3f6b5c",P+.48,2,T+.08,0,.24,.3,3);N.rotation.z=-Math.PI/2;let z=[0,200,480,850][t.trees];for(let S=0,F=0;F<z&&S<z*4;S++){let C=c(-95,95),k=c(-80,70),H=e.clearance(C,k),Y=e.route.points.some((ie,ue)=>ue%4===0&&e.route.length[ue]>e.turnAt-40&&Math.hypot(ie[0]-C,ie[1]-k)<8.5);H<2.4||Y||x(C,k)||Math.abs(C-A)<14&&k>I-4&&k<I+18||(Zo({group:E,rand:l,cyl:i},C,h(C,k,H)-.1,k,c(1.7,4.6)),F++)}a(E)}function dg(r,e){let t=new ur({canvas:r,antialias:!0,preserveDrawingBuffer:!0,alpha:!1}),n=new At(38,16/9,.3,700),i=new zn,s=cg(e.seed),o=new nt(new rr(400,32,16),new Yt({side:Ht,depthWrite:!1,fog:!1,uniforms:{top:{value:new Oe},horizon:{value:new Oe}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,horizon;void main(){
      gl_FragColor=vec4(mix(horizon,top,smoothstep(0.,.35,d.y)),1.);
      #include <colorspace_fragment>
    }`}));o.renderOrder=-10,i.add(o);let a=new Vn(16777215,6710886,1.5),l=new on(16777215,2.2);l.position.set(-6,9,5),i.add(a,l),i.fog=new pi("#cfe8f5",70,240),gS(i,s,e);let{cyl:c,rock:u,box:f,merge:d}=Sn(),h=new mt({color:"#ffffff",fog:!1}),g=Ze(i),x=Jt(e.seed+5>>>0);for(let j=0;j<18;j++){let re=x()*260-130,le=30+x()*26,Ne=-135-x()*40;for(let Be=0;Be<4;Be++)u(g,h,re+x()*9-4,le+x(),Ne,4+x()*7,1+x()*1.4,2,1)}d(g);let m=[];for(let j=0;j<6;j++){let re=Ze(i);for(let le of[-1,1])f(Ze(re),"#3a3640",le*.34,0,0,.68,.04,.16);m.push(re)}let p=ug(),M=new mt({color:"#000000",transparent:!0,opacity:.26,depthWrite:!1}),_=new vn(1,1).rotateX(-Math.PI/2),y={Van:4,Pickup:4.1,Sedan:3.7,Bus:5.6,Tractor:2.8,Truck:4.9},E=(j,re,le)=>{let Ne=Ze(i),Be=p.build(j,re,le),L=new nt(_,M);return L.scale.set(y[j],1,2.3),L.position.y=.105,Ne.add(L,Be),Ne.userData={model:Be,shadow:L},Ne},A=Jt(e.seed+11>>>0),I=["Sedan","Van","Sedan","Pickup","Sedan","Truck","Van","Sedan","Bus","Pickup","Tractor","Sedan"],U=(j,re)=>Array.from({length:j},(le,Ne)=>{let Be=(Ne*5+re+Math.floor(A()*3))%I.length;return E(I[Be],fg[(Ne*3+re+Math.floor(A()*2))%fg.length],{driver:!1})}),v=U(14,0),w=U(5,4),D=U(16,7),P=U(9,2),T=new Vt({color:"#2aa7a1",flatShading:!0,roughness:.7,side:Ut}),N=Object.fromEntries(wc.map(j=>[j,E(j,T,{driver:!0})])),z=Ze(i),S=Ds(i),F,C;async function k(j){let re=await new dr().parseAsync(j,""),le=re.scene,Ne=new Rt().setFromObject(le),Be=Ne.getSize(new O);if(!Number.isFinite(Be.length())||Be.length()===0)throw Error("Empty geometry");let L=3.8/Math.max(...Be.toArray());le.scale.multiplyScalar(L);let b=Ne.getCenter(new O);le.position.sub(new O(b.x,Ne.min.y,b.z).multiplyScalar(L)),z.clear(),z.add(le),C=le,F=new wr(le),re.animations.length&&F.clipAction(re.animations[0]).play()}let H=(j,re)=>new mt({color:j,transparent:!0,opacity:re,depthWrite:!1,fog:!1,side:Ut}),Y=s.turnAt-34,ie=s.route.total,ue=H("#38d6ff",.9),he=H("#38d6ff",.28),me=H("#ff4d3d",.8),K=new nt(In(s.route,1,.16,Y,ie),ue),ce=new nt(In(s.route,2.4,.14,Y,ie),he),pe=Ze(i),fe=1.75,_e=s.roads[2].path;pe.add(new nt(In(s.roads[0].path,1,.13,130+s.jx,130+_e.points[0][0],fe),me),new nt(In(_e,1,.13),me)),i.add(K,ce);let Me=j=>{let re=Ze(i),le=new mt({color:j,fog:!1}),Ne=new mt({color:"#ffffff",fog:!1});return c(re,le,0,.75,0,.55,0,1.5,12),u(re,le,0,1.85,0,.72,.72,.72,2),u(re,Ne,0,2.45,0,.28,.2,.28,1),re},He=Me("#ff3d7f"),B=Me("#ffc93c"),oe=ut.DEFAULT_UP,se=(j,re,le=0)=>{j.position.set(re.x,.02,re.z),j.rotation.y=Math.atan2(-re.dz,re.dx),j.userData.model.position.y=.06+le};function Z(j,re,le,Ne,Be){(r.width!==Ne||r.height!==Be)&&t.setSize(Ne,Be,!1);let L=Ne/Be,b=L<1;n.aspect=L;let W=mS[j.light],Q=j.light==="Moonlight";o.material.uniforms.top.value.set(W.top),o.material.uniforms.horizon.value.set(W.horizon),i.fog.color.set(W.horizon),a.color.set(W.sky),a.groundColor.set(W.ground),a.intensity=W.hemi*j.brightness,l.color.set(W.sun),l.intensity=W.key*j.brightness,h.color.set(Q?"#46507f":j.light==="Sunset"?"#ffd3bd":"#ffffff"),p.lamps.color.set(Q?"#fff3c4":"#e9e4d2");let de=s.metres(Math.min(1,Math.max(0,j.at+(re-.5)*j.travel))),te=$e=>Math.sin(le*13+$e*1.9)*.008,Te=Wn(s.route,de),Se=j.subject==="Imported"&&!!C,Fe=wc.includes(j.subject)?j.subject:"Van";for(let $e of wc)N[$e].visible=$e===Fe&&!Se;T.color.set(j.color);let Ue=N[Fe];se(Ue,Te,Math.abs(j.travel)>.005?Math.sin(le*11)*.018:te(0)),jo(Ue.userData.model,de),Ue.userData.model.visible=!0,z.visible=Se,Se&&(z.position.set(Te.x,.1,Te.z),z.rotation.y=Math.atan2(-Te.dz,Te.dx),F.setTime(le));let ge=b?4.2:5.2;S.show(j.prop,le,Te.x-Te.dz*ge+Te.dx*2,.1,Te.z+Te.dx*ge+Te.dz*2,2.4,Math.atan2(-Te.dz,Te.dx)),v.forEach(($e,vt)=>{let Kt=vt+1,pn=de-Us*Kt-(Kt>1?.3:0);j.follow||(pn=Math.min(pn,s.turnAt-6-Us*vt)),$e.visible=vt<j.followers&&pn>0,$e.visible&&(se($e,Wn(s.route,pn),te(Kt)),jo($e.userData.model,pn))});let Ce=Math.max(0,s.turnAt-de),We=s.atJunction-Ce;w.forEach(($e,vt)=>{let Kt=Math.min(We,s.atJunction-.5)+Us*(vt+1)+1;se($e,Wn(s.eastLane,Kt),te(20+vt)),jo($e.userData.model,Kt)}),D.forEach(($e,vt)=>se($e,Wn(s.eastLane,s.atJunction+Us*(w.length+1)+2+vt*(Us+.5)+vt%3*.3),te(40+vt))),P.forEach(($e,vt)=>{$e.visible=j.oncoming;let Kt=s.westLane.total,pn=(vt*Kt/P.length+vt%3*5+le*7.5)%Kt;$e.visible&&(se($e,Wn(s.westLane,pn)),jo($e.userData.model,pn))}),m.forEach(($e,vt)=>{$e.visible=j.birds,$e.position.set(s.house[0]-22+vt*1.7+le*1.3%40,8+Math.sin(vt*2.7)+Math.sin(le+vt)*.3,s.house[1]+vt*.9),$e.children[0].rotation.z=Math.sin(le*6+vt)*.55,$e.children[1].rotation.z=-$e.children[0].rotation.z});let Ie=j.camera==="Route map",Ae=Wn(s.route,de-5),je=Wn(s.route,de+5),V=je.x-Ae.x,ye=je.z-Ae.z,we=Math.hypot(V,ye)||1;V/=we,ye/=we;let Le=new O(V,0,ye),xe=new O(-ye,0,V),ae=new O(Te.x,0,Te.z),Re=new O,ze=new O,_t=new O(0,0,-1),ct=38;switch(n.up.set(0,1,0),j.camera){case"Tracking":ze.copy(ae).addScaledVector(Le,-1.5).setY(1.1),Re.copy(ae).addScaledVector(Le,-10).addScaledVector(xe,6.5).setY(5.6);break;case"Close-up":ze.copy(ae).addScaledVector(Le,.5).setY(1.4),Re.copy(ae).addScaledVector(Le,4.6).addScaledVector(xe,3.9).setY(2.5);break;case"Overhead":ze.copy(ae).addScaledVector(Le,3),Re.copy(ze).add(new O(0,34,13));break;case"Roadside":{let $e=new O(s.jx,1,s.jz);ze.copy($e).lerp(ae,.55).setY(1),Re.set(s.jx+9,5.2,s.jz+13.5);break}case"Destination":ze.set(s.house[0],2,s.house[1]).lerp(ae.clone().setY(1.2),.45),Re.copy(ze).add(new O(-11,8,19));break;default:{let $e=[...s.route.points.filter((Gi,Wc)=>s.route.length[Wc]>=s.turnAt-20),..._e.points,s.house,s.village],vt=$e.map(Gi=>Gi[0]),Kt=$e.map(Gi=>Gi[1]),pn=(Math.min(...vt)+Math.max(...vt))/2,Vi=(Math.min(...Kt)+Math.max(...Kt))/2,Jr=Math.max(...vt)-Math.min(...vt)+9,jn=Math.max(...Kt)-Math.min(...Kt)+11;ct=34;let qs=b&&Jr>jn;qs&&([Jr,jn]=[jn,Jr]);let Xs=Math.max(jn*1.18,Jr/L)/(2*Math.tan(ct*Math.PI/360)),Hi=qs?new O(1,0,0):new O(0,0,-1);ze.set(pn,0,Vi).addScaledVector(Hi,-jn*.07),Re.copy(ze).addScaledVector(Hi,-Xs*.14).setY(Xs),_t.copy(Hi),n.up.copy(Hi)}}let Ln=b&&!Ie?j.camera==="Destination"?1.6:j.camera==="Close-up"?1.2:1.35:1;Re.sub(ze).multiplyScalar((1-j.motion*(re-.5)*.2)/j.zoom*Ln),Re.applyAxisAngle(oe,j.pan*Math.PI/180),Ie&&n.up.applyAxisAngle(oe,j.pan*Math.PI/180),Re.y=Math.max(1.2,Re.y+j.tilt*(Ie?6:j.camera==="Overhead"?3:1.2)),n.fov=ct,n.position.copy(Re.add(ze)),n.lookAt(ze),n.updateProjectionMatrix(),i.fog.near=Ie?600:j.camera==="Overhead"?90:55,i.fog.far=Ie?900:230;let wn=Ie?.25+.75*eh(.05,.6,re):1;for(let $e of[K,ce])$e.visible=j.route,$e.geometry.setDrawRange(0,Math.ceil($e.geometry.attributes.position.count/6*wn)*6);ue.color.set(j.routeColor),he.color.set(j.routeColor),he.opacity=Ie?.4+.12*Math.sin(le*5):.2,ue.opacity=Ie?.95:.6,pe.visible=j.route&&Ie;let Ws=n.position.distanceTo(ae)/(Ie?44:52)*(b?.8:1);He.visible=Ie||j.camera==="Overhead",He.position.set(Te.x,2.2+Math.abs(Math.sin(le*3))*.5,Te.z),He.scale.setScalar(Ws),B.visible=Ie,B.position.set(s.house[0],5.2,s.house[1]),B.scale.setScalar(Ws*1.15),o.position.copy(n.position),t.render(i,n)}function ee(){i.traverse(j=>{j.geometry?.dispose();for(let re of[j.material].flat())re?.dispose()}),t.dispose()}return{dispose:ee,draw:Z,load:k,props:S,map:s,exportables:{world:i}}}function Qd(r){let e={clock:{value:0},wind:{value:1}};for(let s=0;s<7;s++)e["c"+s]={value:new Oe};let t=s=>new Yt({uniforms:e,side:Ut,depthWrite:!1,vertexShader:`varying vec3 wp;
    void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`varying vec3 wp;
    uniform vec3 c0,c1,c2,c3,c4,c5,c6;
    uniform float clock,wind;
    float hash(vec2 p){return fract(sin(dot(p,vec2(43.38,78.2)))*4339.26);}
    void main(){
    vec3 ray=normalize(wp-cameraPosition);
    vec3 sun=normalize(vec3(-.21,.129,-1.));
    float d=distance(sun.xz,ray.xz);
    ${s}
    #include <colorspace_fragment>
    }`}),n=new nt(new rr(88,32,20),t(`
    float h=clamp(ray.y*2.7,0.,1.);
    vec3 col=mix(c2,c1,smoothstep(.0,.48,h));
    col=mix(col,c0,smoothstep(.31,1.,h));
    float sd=distance(ray,sun);
    col=mix(col,c3,.52*exp(-sd*6.));
    col+=c3*(.64*exp(-sd*18.)+1.85*(1.-smoothstep(.058,.059,sd)));
    gl_FragColor=vec4(col,1.);`));n.renderOrder=-10,r.add(n);let i=new nt(new vn(160,160),t(`
    vec2 uv=wp.xz;
    float t=clock*wind;
    vec2 cell=vec2(uv.x*2.,uv.y*9.);
    cell.x+=.25*sin(floor(cell.y)*7.+t*1.7)+t*.6;
    float l=hash(floor(cell));
    float rip=sin(uv.y*12.+uv.x*2.8+t*1.4)*.045+sin(uv.y*22.-uv.x*1.9-t)*.029;
    float wave=smoothstep(.78,.98,l)*(1.-smoothstep(.15,.46,abs(fract(cell.y)-.5)));
    float f=smoothstep(.012,.34,-ray.y);
    vec3 col=mix(c4,c5,f)+vec3(.03,.095,.1)*(rip*3.+l*.45);
    float glint=abs(ray.x-sun.x+rip*.65);
    float path=exp(-glint*17.)*(1.-smoothstep(.12,.52,-ray.y));
    col=mix(col,c6,path*(.27+.57*l));
    col+=c6*wave*(path*3.+.018);
    col=mix(col,c2,.26*exp(8.*ray.y));
    gl_FragColor=vec4(col,1.);`));return i.renderOrder=-5,i.material.depthWrite=!0,i.rotation.x=-Math.PI/2,r.add(i),e}function hg(r,e){if(e.scene==="traffic")return dg(r,e);if(e.scene==="set")return og(r,e);if(e.kit)return ag(r,e);let t=new ur({canvas:r,antialias:!0,preserveDrawingBuffer:!0,alpha:!1}),n=new At(38,16/9,.04,166),i=new zn,s=Qd(i),{sky:o,clouds:a,birds:l}=ig(i,e),c=lg(i),{rock:u,box:f,line:d,cyl:h,mesh:g,merge:x}=Sn(),m=new Vn(16772305,9531798,1.7),p=new on(16766104,2.7);p.position.set(-5,7,-4);let M=new on(16774112,1.05);M.position.set(2,4,6),i.add(m,p,M),i.fog=new hi(15706755,.046);let _=Ze(i),y=[],E="#153347";for(let S=0;S<68;S++){let F=-2-Math.cos(S*1.8),C=Math.sin(S*9.97)*12;u(_,S%2?"#29575a":"#416468",C,-3.4,F,.85,.55,.72);for(let k=0;k<4;k++)d(_,"#16665b",[C+.07*k,-3.3,F],[C+Math.sin(k*3)*.4,-2.42-Math.cos(S+k)*.35,F+.23*k],.043)}x(_);let A=Ze(c.vessel,-1.13,-.22,0);d(A,E,[0,.33,0],[0,-1.12,0],.047),f(A,"#bb6c38",-.18,-.83,0,.47,.88,.099);for(let S=0;S<5;S++)f(A,"#763d29",-.18,-.52-.15*S,.055,.45,.01,.015);for(let S=0;S<4;S++){let F=Ze(i);for(let[C,k]of[[0,0],[.12,-.12],[.12,.12]])d(F,new mt({color:"#8deeff"}),[-.55,0,0],[C||.5,k,0],.027);for(let C of[1,-1])d(F,"#90f7ff",[.48,0,0],[.28,.14*C,0],.035);y.push(F)}let I=new nt(new vn(46,6),new Yt({uniforms:s,transparent:!0,depthWrite:!1,side:Ut,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float clock;void main(){
      float h=1.-p.y+.002*sin(p.x*550.+clock*3.)+.004*sin(p.x*130.+clock);
      if(h<0.)discard;
      float rim=1.-smoothstep(0.,.009,h);
      gl_FragColor=vec4(mix(mix(vec3(.1,.67,.76),vec3(.03,.23,.41),smoothstep(0.,.6,h)),vec3(.78,1.,.98),rim),.5+rim*.41);
    }`}));i.add(I);let U=Ze(i),v=Ds(i),w=Ze(i);h(w,"#8a5a36",0,-.02,0,.95,.95,.16,14),h(w,"#5d3a26",0,-.1,0,1.02,1.02,.08,14);let D,P;async function T(S){let F=await new dr().parseAsync(S,""),C=F.scene,k=new Rt().setFromObject(C),H=k.getSize(new O);if(!Number.isFinite(H.length())||H.length()===0)throw Error("Empty geometry");let Y=3.8/Math.max(...H.toArray());C.scale.multiplyScalar(Y);let ie=k.getCenter(new O);C.position.sub(new O(ie.x,k.min.y,ie.z).multiplyScalar(Y)),U.clear(),U.add(C),P=C,D=new wr(C),F.animations.length&&D.clipAction(F.animations[0]).play()}function N(S,F,C,k,H){(r.width!==k||r.height!==H)&&t.setSize(k,H,!1),n.aspect=k/H;let Y=k/H<1,ie=_c[S.light];for(let Z=0;Z<7;Z++)s["c"+Z].value.set(ie[Z]);a.color.set(ie[7]),i.fog.color.set(S.light==="Moonlight"?"#544877":S.light==="Sunset"?"#bc8894":ie[8]),i.fog.density=.028,s.clock.value=C,s.wind.value=S.wind;let ue=S.light==="Moonlight";m.intensity=(ue?.63:1.32)*S.brightness,p.color.set(ie[7]),p.intensity=(ue?.82:3.1)*S.brightness,M.intensity=(ue?.4:1.4)*S.brightness,o.position.x=Math.sin(C*.09)*2;for(let Z=0;Z<l.length;Z++){let ee=l[Z];ee.visible=S.birds,ee.position.set(-9+Z*.91+C*.4,4.2+Math.sin(Z*2.7)*.51+Math.cos(C+Z)*.2,-12+Z*.42),ee.children[0].rotation.z=Math.sin(C*5+Z)*.53,ee.children[1].rotation.z=-ee.children[0].rotation.z}let he=S.x+(F-.5)*S.travel,me=S.z,K=S.camera==="Below water";c.vessel.position.set(he,.045+Math.sin(C*2.8)*.042*S.wind,me),c.vessel.rotation.set(.03*Math.sin(C*3)*S.wind,S.yaw*.0174533,.031*Math.cos(C*2.4)*S.wind),c.paint.color.set(S.color),c.person.visible=S.actor,c.head.rotation.y=-.51-.36*Math.sin(C*1.5),c.head.rotation.z=.12*Math.sin(C*2.4),c.person.rotation.z=.044*Math.cos(C*2.7),c.flag.rotation.y=Math.sin(C*8)*.22,c.scarf.rotation.z=Math.sin(C*5)*.14,c.wake.position.set(he,0,me),c.wake.rotation.y=c.vessel.rotation.y,c.wake.visible=S.wake&&!K;for(let Z of c.wake.children){let{t:ee,s:j,f:re}=Z.userData,le=(ee+C*.53)%1;Z.position.set(1.9-5.6*le,.023+Math.sin(le*8+re)*.08,j*(.13+Math.min(.7,le*2.35)+re*le*.81)),Z.scale.y=.015+Math.abs(Math.sin(le*7+re))*S.wind*.061}_.visible=K,y.forEach((Z,ee)=>{Z.visible=K&&S.wake,Z.position.set(he-2.8+(C*1.3+ee*.14)%1.5,-.53-ee*.213,me+.29),Z.rotation.y=.2}),A.rotation.y=.43*Math.sin(C*2.4),U.visible=S.subject==="Imported"&&!!P,c.vessel.visible=!U.visible,U.visible&&(U.position.set(he,-.4,me),U.rotation.y=S.yaw*.01745,D.setTime(C));let ce=S.x+(Y?1.2:2.9),pe=S.z-(Y?2.6:1.4);w.visible=v.show(S.prop,C,ce,.08,pe,1.5,-.4)&&!K,w.position.set(ce,0,pe);let fe=S.motion*(F-.5),_e=new O,Me=new O;switch(S.camera){case"Tracking":_e.set(he+4.8,2.08,me+5),Me.set(he,.94,me);break;case"Close-up":_e.set(he+2.6,1.8,me+2.8),Me.set(he,1.4,me);break;case"Overhead":_e.set(he+.05,10,me+1.1),Me.set(he,0,me);break;case"Below water":_e.set(he+.21,.66,me+6.12),Me.set(he-.48,.19,me),i.fog.density=.063;break;case"Beacon":_e.set(1.1,3.05,3.85),Me.set(4.6,3,-6);break;default:_e.set(he*.32,2.85,10.3),Me.set(.23,1.82,0)}I.visible=K;let He=S.pan*Math.PI/180,B=He-S.yaw*Math.PI/180,oe=1.11*Math.abs(Math.cos(B))+2.35*Math.abs(Math.sin(B));I.position.set(he+Math.sin(He)*oe,-3,me+Math.cos(He)*oe),I.rotation.y=He,K?i.background=i.fog.color:i.background=null;for(let Z of i.children)Z.isMesh&&Z.material.uniforms===s&&Z.geometry.type==="SphereGeometry"&&(Z.visible=!K);for(let Z of i.children)Z.geometry?.type==="PlaneGeometry"&&Z.material.uniforms===s&&Z!==I&&(Z.visible=!K);Y&&S.camera==="Wide"&&(_e.set(he+3.5,2.9,me+8.6),Me.set(he+.36,1.15,me));let se=S.camera==="Tracking"||S.camera==="Below water";_e.sub(Me).multiplyScalar((1-fe*.27)/S.zoom*(Y?se?1.6:1.32:1)),_e.applyAxisAngle(ut.DEFAULT_UP,S.pan*Math.PI/180),_e.y+=S.tilt,n.position.copy(_e.add(Me)),n.lookAt(Me),n.updateProjectionMatrix(),t.render(i,n)}function z(){i.traverse(S=>{S.geometry?.dispose();for(let F of[S.material].flat())F?.dispose()}),t.dispose()}return{dispose:z,draw:N,load:T,props:v,exportables:{boat:c.vessel,world:i}}}var pg=["Wide","Tracking","Close-up","Overhead","Below water","Beacon"],mg=["Tracking","Overhead","Route map","Roadside","Close-up","Destination"],Ac=["Van","Pickup","Sedan","Bus","Tractor","Truck"],gg=["Wide","Push in","Close-up","Overhead","Orbit"],an=r=>r?.scene==="traffic"?"traffic":r?.scene==="set"?"set":"harbor",Ec=r=>({traffic:mg,set:gg,harbor:pg})[an(r)],Xr=r=>r.shots.reduce((e,t)=>e+t.duration,0);function th(r,e){let t=0;for(let[n,i]of r.shots.entries()){if(e<t+i.duration||n===r.shots.length-1)return{index:n,start:t,shot:i,progress:Math.min(1,Math.max(0,(e-t)/i.duration))};t+=i.duration}}function nh(r){let e=r.split(/\n+/).map(t=>t.trim()).filter(Boolean);if(!e.length||e.length>20)throw Error("Use 1 to 20 lines, one shot per line.");return e}function rh(r,e){let t=r.match(/^\[([^\]]+)\]/)?.[1],n=r.replace(/^\[.*?\]\s*/,"").trim();if(!n)throw Error("Each shot needs a line of text.");let i=e.find(s=>s.toLowerCase()===t?.toLowerCase());if(t&&!i)throw Error("Unknown camera: "+t);return{line:n,camera:i}}var ih=(r,e)=>r.replace(/^\[.*?\]\s*/,"").split(" ").slice(0,6).join(" ").slice(0,55)||e,sh=r=>Math.min(14,Math.max(2.5,Math.round((1+r.split(/\s+/).length*.4)*2)/2));function xS(r,e,t,n){let i=nh(r),s=structuredClone(e);s.title=ih(i[0],"New road trip"),s.aspect=t;let o=i.map(u=>rh(u,mg)),a=u=>/\b(home|arriv\w*|house|door|porch|farm|doorstep|parked)\b/i.test(u)?.95:/\b(follow\w*|everyone|everybody|behind|convoy)\b/i.test(u)?null:/\b(turn\w*|spott\w*|track|sign|swerv\w*|veer\w*|junction|pulled off)\b/i.test(u)?.42:/\b(stuck|jam|traffic|standstill|waiting|highway|crawl\w*|honk\w*)\b/i.test(u)?.14:null,l=o.map(u=>a(u.line));l[0]??=.14,l[l.length-1]??=i.length>1?.93:.14;for(let u=1;u<l.length;u++){if(l[u]===null){let f=u;for(;l[f]===null;)f++;l[u]=l[u-1]+(Math.max(l[u-1],l[f])-l[u-1])/(f-u+1)}l[u]=Math.max(l[u],l[u-1])}let c=!1;return s.shots=o.map(({line:u,camera:f},d)=>{let h=structuredClone(e.shots[d%e.shots.length]);return c||=/\b(follow\w*|everyone|everybody|behind|convoy|all of them)\b/i.test(u),h.camera=f||(/\b(map|route|shortcut|way round|miles)\b/i.test(u)?"Route map":/\b(above|overhead|aerial|queue|line of)\b/i.test(u)?"Overhead":a(u)===.95?"Destination":a(u)===.42?"Roadside":/\b(face|eyes|smile\w*|grin\w*|mirror|hands|wheel)\b/i.test(u)?"Close-up":/\b(dr[io]ve\w*|speed\w*|follow\w*|behind|bounc\w*|rumbl\w*)\b/i.test(u)?"Tracking":h.camera),h.name=h.camera+" "+String(d+1).padStart(2,"0"),h.line=u.slice(0,220),h.duration=sh(u),h.id=crypto.randomUUID(),h.at=Math.round(l[d]*1e3)/1e3,h.travel=l[d]<.3?.05:l[d]>.9?.07:.16,h.follow=c,h.followers=c?14:9,h.route=h.camera==="Route map"||/\b(route|map|shortcut|way)\b/i.test(u),h.transition=d&&/\b(night|later|fade\w*|evening)\b/i.test(u)?"Fade":"Cut",h.light=n,h.title="",h.callout="",h.pan=0,h.tilt=0,h.zoom=1,h}),delete s.model,s.recipe={source:"script",script:r,lighting:n,ratio:t,template:"traffic-v1"},s}function yS(r,e,t,n){let i=nh(r),s=structuredClone(e);return s.title=ih(i[0],"New set story"),s.aspect=t,s.shots=i.map((o,a)=>{let{line:l,camera:c}=rh(o,gg),u=structuredClone(e.shots[0]);return u.camera=c||(/\b(look\w*|inside|open\w*|small|tiny|finds?|spots?)\b/i.test(l)?"Close-up":/\b(above|map|everything|whole)\b/i.test(l)?"Overhead":/\b(around|gather\w*|together)\b/i.test(l)?"Orbit":a?a===i.length-1?"Orbit":a%2?"Push in":"Close-up":"Wide"),Object.assign(u,{id:crypto.randomUUID(),name:u.camera+" "+String(a+1).padStart(2,"0"),line:l.slice(0,220),duration:Math.max(3.5,sh(l)),light:n,transition:"Cut",cast:[],focus:"",enter:!1,title:"",callout:""}),u}),delete s.model,s.recipe={source:"script",script:r,lighting:n,ratio:t,template:"model-set-v1"},s}function xg(r,e,t,n){if(an(e)==="set")return yS(r,e,t,n);if(an(e)==="traffic")return xS(r,e,t,n);let i=nh(r),s=structuredClone(e);return s.title=ih(i[0],"New crossing"),s.aspect=t,s.shots=i.map((o,a)=>{let l=structuredClone(e.shots[a%e.shots.length]),{line:c,camera:u}=rh(o,pg);return l.camera=u||(/underwater|rudder|below|current|beneath/i.test(c)?"Below water":/above|overhead|aerial|route|map/i.test(c)?"Overhead":/beacon|lighthouse|shore|home/i.test(c)?"Beacon":/hands|face|eye|look|smile/i.test(c)?"Close-up":/speed|steer|ride|pilot|sail/i.test(c)?"Tracking":l.camera),l.name=l.camera+" "+String(a+1).padStart(2,"0"),l.line=c.slice(0,220),l.duration=sh(c),l.id=crypto.randomUUID(),l.travel=/rush|fast|race/i.test(c)?3.8:1.7,l.transition=a&&/disappear|fade|night/i.test(c)?"Fade":"Cut",l.light=n,l.yaw=l.camera==="Below water"?0:10,l}),s.recipe={source:"script",script:r,lighting:n,ratio:t,template:"harbor-v1"},s}function Jo(r){let e=new Set([...r.shots.flatMap(i=>[i.prop,...i.cast??[]]),...Object.values(r.kit??{}).map(i=>i?.id)]),t=[...Object.entries(r.props??{}).filter(([i])=>e.has(i)).map(([,i])=>i),...r.texture?[r.texture]:[],...r.model&&r.shots.some(i=>i.subject==="Imported")?[r.model]:[]].filter(i=>i.license),n=t.map(i=>'"'+i.name+'"'+(i.author?" by "+i.author:"")+" \xB7 "+i.license+(i.licenseUrl?" ("+i.licenseUrl+")":"")+(i.source?" \xB7 "+i.source:""));return t.some(i=>i.source?.includes("sketchfab.com"))&&n.push("Downloadable models provided by Sketchfab (https://sketchfab.com)."),t.some(i=>i.source?.includes("polyhaven.com"))&&n.push("Powered by Poly Haven (https://polyhaven.com)."),[...new Set(n)]}function $o(r){if(r?.version!==1||typeof r.title!="string"||!["16:9","9:16","1:1"].includes(r.aspect)||!Number.isInteger(r.seed)||![0,1,2,3].includes(r.trees)||!Array.isArray(r.shots)||!r.shots.length||r.shots.length>20)throw Error("Invalid 3DMaker project.");if(r.model!==void 0&&(typeof r.model?.name!="string"||typeof r.model.data!="string"||!r.model.data.startsWith("data:")))throw Error("Invalid model data.");if(r.clips!==void 0&&(!r.clips||typeof r.clips!="object"||Object.values(r.clips).some(o=>typeof o!="string"||!o.startsWith("data:audio/wav;base64,"))))throw Error("Invalid voice audio.");if(r.props!==void 0&&(!r.props||typeof r.props!="object"||Object.values(r.props).some(o=>typeof o?.name!="string"||typeof o.data!="string"||!o.data.startsWith("data:"))))throw Error("Invalid prop data.");if(r.scene!==void 0&&!["harbor","traffic","set"].includes(r.scene))throw Error("Unknown scene type.");let e=r.scene==="traffic",t=r.scene==="set",n=e?["captions","follow","route","oncoming","birds"]:t?["birds","captions","enter"]:["actor","wake","birds","captions"],i=[["duration",.5,30],["zoom",.4,3],["motion",-3,3],["tilt",-5,5],["pan",-180,180],["brightness",0,3],...t?[["travel",-8,8],["x",-9,9]]:e?[["at",-.5,1.5],["travel",-1,1],["followers",0,14]]:[["travel",-8,8],["yaw",-360,360],["x",-9,9],["z",-8,7],["wind",0,4]]],s=new Set;for(let o of r.shots){if(!(t?["Set"]:e?[...Ac,"Imported"]:["Launch","Imported"]).includes(o.subject))throw Error("Invalid subject.");if(r.kit!==void 0&&!Object.values(r.kit).every(l=>typeof r.props?.[l?.id]?.data=="string"))throw Error("Invalid model kit.");if(r.texture!==void 0&&!String(r.texture?.data).startsWith("data:image/"))throw Error("Invalid texture.");if(t&&(!Array.isArray(o.cast)||o.cast.length>8||!o.cast.every(l=>typeof r.props?.[l]?.data=="string")||typeof o.focus!="string"))throw Error("Invalid set.");for(let l of n)if(typeof o[l]!="boolean")throw Error("Invalid "+l);if(!Ec(r).includes(o.camera)||!["Daylight","Sunset","Moonlight"].includes(o.light)||!["Cut","Fade"].includes(o.transition)||typeof o.name!="string"||typeof o.line!="string"||typeof o.id!="string"||s.has(o.id))throw Error("Invalid shot data.");if(s.add(o.id),o.prop!==void 0&&typeof r.props?.[o.prop]?.data!="string")throw Error("Invalid prop.");let a=o.voice;if(a!==void 0&&(typeof a?.clip!="string"||typeof r.clips?.[a.clip]!="string"||typeof a.text!="string"||typeof a.name!="string"||typeof a.direction!="string"||!Number.isFinite(a.duration)||!Array.isArray(a.words)||!a.words.length||!a.words.every(l=>Array.isArray(l)&&l.length===2&&l.every(Number.isFinite))))throw Error("Invalid voiceover.");for(let l of["title","callout"])if(o[l]!==void 0&&(typeof o[l]!="string"||o[l].length>60))throw Error("Invalid "+l);for(let l of["calloutX","calloutY"])if(o[l]!==void 0&&!(o[l]>=0&&o[l]<=1))throw Error("Invalid "+l);for(let[l,c,u]of i)if(!Number.isFinite(o[l])||o[l]<c||o[l]>u)throw Error("Invalid "+l);for(let l of e?["color","emphasis","routeColor"]:["color","emphasis"])if(!/^#[\da-f]{6}$/i.test(o[l]))throw Error("Invalid color")}return r}var Fs=["af_heart","af_bella","af_aoede","af_nova","af_sky","am_adam","am_eric","am_michael","bf_emma","bm_daniel"],ah=["neutral","warm","bright","bass"];function _S(r){let e=r instanceof Uint8Array?r:new Uint8Array(r),t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=l=>String.fromCharCode(...e.subarray(l,l+4));if(e.length<44||n(0)!=="RIFF"||n(8)!=="WAVE")throw Error("Not a WAV file");let i,s,o,a;for(let l=12;l+8<=e.length;){let c=n(l),u=t.getUint32(l+4,!0),f=l+8,d=Math.min(u,e.length-f);if(c==="fmt ")i=t.getUint16(f,!0),s=t.getUint16(f+2,!0),o=t.getUint32(f+4,!0),a=t.getUint16(f+14,!0);else if(c==="data"){let h=i===3&&a===32;if(!s||!o||!(h||a===16))throw Error("Unsupported WAV encoding");let g=s*a/8,x=new Float32Array(Math.floor(d/g));for(let m=0;m<x.length;m++){let p=0;for(let M=0;M<s;M++){let _=f+m*g+M*a/8;p+=h?t.getFloat32(_,!0):t.getInt16(_,!0)/32768}x[m]=p/s}return{samples:x,sampleRate:o}}l=f+d+(d&1)}throw Error("WAV has no audio data")}var Qo=r=>r.voice&&r.voice.text===r.line.trim()?r.voice:null;function yg(r,e){let t=0;for(let n=0;n<r.words.length;n++)r.words[n][0]<=e-.2&&(t=n);return t}var oh=new Map;function vS(r,e,t){let n=r+"@"+t;if(!oh.has(n)){let i=atob(e.slice(e.indexOf(",")+1)),{samples:s,sampleRate:o}=_S(Uint8Array.from(i,l=>l.charCodeAt(0))),a=new Float32Array(Math.floor(s.length*t/o));for(let l=0;l<a.length;l++){let c=l*o/t,u=Math.floor(c),f=c-u;a[l]=s[u]*(1-f)+(s[u+1]??s[u])*f}oh.set(n,a)}return oh.get(n)}function _g(r,e,t){let n=0;for(let i of e.shots){let s=Qo(i),o=s&&e.clips?.[s.clip];if(o){let a=vS(s.clip,o,t),l=Math.round((n+.2)*t),c=Math.min(r.length,Math.round((n+i.duration)*t)),u=t*.15;for(let f=Math.max(0,l-u|0);f<c;f++){let d=f-l,h=d<0?1+d/u:d>a.length?Math.max(0,1-(d-a.length)/u):1,g=Math.min(1,(c-f)/(t*.02));r[f]=Math.max(-1,Math.min(1,r[f]*(1-.65*h)+(d>=0&&d<a.length?a[d]*.95*g:0)))}}n+=i.duration}return r}function vg(r){let{$:e,escape:t,say:n,opts:i}=r,s=Fs[0],o="standard";async function a(P,T,N){let z=await fetch("api/"+P,T===void 0?{signal:N}:{method:"POST",body:JSON.stringify(T),signal:N}),S=await z.json().catch(()=>({}));if(!z.ok)throw Error(S.error||"Request failed");return S}let l=(P,T)=>a(P.source==="sketchfab"?"sketchfab/model/"+P.id:"grab3d/model/"+P.id,void 0,T),c=P=>(P.source==="sketchfab"?"api/sketchfab/thumb/":"api/grab3d/thumb/")+t(P.id),u=P=>P.source==="sketchfab"?"sf-"+P.id:P.id,f=P=>Math.min(30,Math.max(2.5,Math.ceil((P+.2+.4)*10)/10)),d={small:[[-1.4,1.3],[1.5,1.2],[0,.7],[-3,.9],[3,.9]],medium:[[-2.4,-.2],[2.4,-.2],[0,-.8]],large:[[0,-3],[-3.4,-2.2],[3.4,-2.2],[1.6,-4.6]]};function h(P,T){let z=(P>1.8?["large","medium","small"]:P>.9?["medium","large","small"]:["small","medium","large"]).flatMap(S=>d[S]).find(S=>!T.has(String(S)))??[0,-6];return T.add(String(z)),z}function g(P){let T=r.desktop();return T?T.writer?T.voice?P==="high"&&!T.sketchfab?"High quality needs your Sketchfab API token (project menu).":"":"Add your EasyVoice API key (project menu) for the narration.":"Add your Groq API key (project menu) to plan the video.":"This needs the desktop app."}async function x(P,T){let N=e("modal"),z=new AbortController;N.open&&N.close(),N.className="",N.innerHTML="<h2>"+P+'</h2><progress id=oneBar style="width:100%"></progress><p id=oneStatus>Starting\u2026</p><div class=row><div class=push></div><button class=outline id=cancel>Cancel</button></div>',e("cancel").onclick=()=>z.abort(),N.oncancel=F=>{F.preventDefault(),z.abort()},N.showModal();let S=(F,C,k)=>{e("oneStatus").textContent=F,k?(e("oneBar").max=k,e("oneBar").value=C):e("oneBar").removeAttribute("value")};try{return await T(S,z.signal)}finally{N.oncancel=null,N.close()}}async function m(P,T,N,z,S,F,C=new Set){let k={},H={},Y=[],ie=0;for(let[ue,he]of P.entries()){z("Downloading "+he.name+"\u2026",ue,P.length);let me=T[he.id]??{order:[],candidates:[]},K=null;for(let ce of me.order){let pe=me.candidates.find(fe=>fe.id===ce);if(!(!pe||S.has(u(pe))))try{let fe=await l(pe,N);if(ie+fe.data.length>F)continue;ie+=fe.data.length,K=fe.slug,S.add(K),k[K]={...r.propOf(fe),meters:he.size,spot:h(he.size,C)};break}catch(fe){if(N.aborted)throw fe}}K||Y.push(he.name),H[he.id]={prop:K,candidates:me.candidates}}return{props:k,casting:H,notes:Y}}let p=(P,T,N)=>a("voice",{text:P,voice:T,direction:"neutral"},N),M=P=>({clip:P.id,text:P.text,name:P.voice,direction:P.direction,duration:P.duration,words:P.words,synced:P.synced});async function _(P){return x("Making your video",async(T,N)=>{T("Planning the story with Groq\u2026");let z=await a("oneshot/plan",{prompt:P.prompt,seconds:P.seconds},N);T("Finding models for "+z.objects.map(fe=>fe.name).join(", ")+"\u2026");let S=await a("oneshot/cast",{plan:z,objects:z.objects,quality:P.quality},N),F=await m(z.objects,S,N,T,new Set,62e6);if(!Object.keys(F.props).length)throw Error("No suitable model was found for any object. Try naming different things.");T("Fetching the ground texture\u2026");let C,k="";try{let[fe]=await a("sources/search?source=polyhaven-texture&q="+encodeURIComponent(r.grounds[z.ground]??"grass"),void 0,N);fe&&(C=r.propOf(await a("sources/asset?source=polyhaven-texture&id="+encodeURIComponent(fe.id),void 0,N)))}catch(fe){if(N.aborted)throw fe;k=" \xB7 plain ground ("+fe.message+")"}let H={},Y=[];for(let[fe,_e]of z.shots.entries()){T("Recording line "+(fe+1)+" of "+z.shots.length+"\u2026",fe,z.shots.length);let Me=await p(_e.line,P.voice,N);H[Me.id]=Me.audio,Y.push(Me)}let ie=Y.map(fe=>f(fe.duration)),ue=Math.min(1.5,Math.max(0,(z.seconds-ie.reduce((fe,_e)=>fe+_e,0))/ie.length)),he=r.template(),me=[],K="",ce=z.shots.map((fe,_e)=>{let Me=fe.objects.map(B=>F.casting[B]?.prop).filter(Boolean),He=Me.filter(B=>!me.includes(B)).slice(0,8-me.length);return me.push(...He),K=He[0]??Me.find(B=>me.includes(B))??K,{...he,id:fe.id,name:fe.camera+" "+String(_e+1).padStart(2,"0"),line:fe.line,camera:fe.camera,light:z.lighting,transition:"Cut",zoom:1,title:_e?"":z.title,callout:"",duration:Math.min(30,Math.round((ie[_e]+ue)*10)/10),cast:[...me],focus:K,enter:!!He.length,voice:M(Y[_e])}}),pe=$o({version:1,scene:"set",id:crypto.randomUUID(),title:z.title,aspect:P.format,seed:1+Math.floor(Math.random()*9999),trees:2,sound:!0,shots:ce,props:F.props,clips:H,...C?{texture:C}:{},plan:z,casting:F.casting,quality:P.quality,narrator:P.voice});return N.throwIfAborted(),{project:pe,note:(F.notes.length?" \xB7 no model for "+F.notes.join(", "):"")+k}})}function y(){let P=e("modal");P.className="",P.innerHTML='<h2>New project from one prompt</h2><label>Describe the video<textarea id=onePrompt rows=3 maxlength=1000 placeholder="A quiet night at a mountain campsite, told like a bedtime story"></textarea></label><label>Length<select id=oneLength>'+[15,30,45,60,90].map(T=>"<option value="+T+(T===30?" selected":"")+">About "+T+" seconds</option>").join("")+"</select></label><label>Format<select id=oneFormat>"+i(["16:9","9:16","1:1"],"16:9")+"</select></label><label>Quality<select id=oneQuality><option value=standard"+(o==="standard"?" selected":"")+">Standard (Grab3D models)</option><option value=high"+(o==="high"?" selected":"")+">High (Sketchfab models)</option></select></label><label>Narrator<select id=oneVoice>"+i(Fs,s)+"</select></label><p>Scenes are an outdoor clearing with models placed in it. Characters cannot walk or act, and people are not shown.</p><p id=oneError></p><div class=row><div class=push></div><button class=outline id=cancel>Cancel</button><button class=primary id=accept>Create</button></div>",e("cancel").onclick=()=>P.close(),e("accept").onclick=async()=>{let T={prompt:e("onePrompt").value.trim(),seconds:Number(e("oneLength").value),format:e("oneFormat").value,quality:e("oneQuality").value,voice:e("oneVoice").value},N=T.prompt?g(T.quality):"Describe the video first.";if(N){e("oneError").textContent=N;return}s=T.voice,o=T.quality;try{let{project:z,note:S}=await _(T);r.replace(z),n("Ready to review"+S),await D()}catch(z){y(),e("onePrompt").value=T.prompt,e("oneError").textContent=z.name==="AbortError"?"Cancelled. Downloads and recordings made so far are reused next time.":z.message}},P.open||P.showModal()}let E=(P,T)=>P.plan.shots.find(N=>N.id===T.id)??{id:T.id,line:T.line,camera:T.camera,objects:[]};function A(P,T,N){P.props={...P.props,...T},P.clips={...P.clips,...N}}function I(P){r.prune(P),P.clips=Object.fromEntries(P.shots.filter(T=>T.voice).map(T=>[T.voice.clip,P.clips[T.voice.clip]]))}async function U(P,T){let N=r.project(),z=N.plan.objects.find(k=>k.id===P),S=N.casting[P],F=S.candidates.find(k=>k.id===T),C=await x("Changing one model",async(k,H)=>(k("Downloading "+F.name+"\u2026"),l(F,H)));if(r.weight(N)+C.data.length>r.budget)throw Error("That model is too large to add to this project");r.edit(k=>{let H=k.casting[P].prop,Y=C.slug,ie=k.props[H]?.spot??h(z.size,new Set(Object.values(k.props).map(ue=>String(ue.spot))));A(k,{[Y]:{...r.propOf(C),meters:z.size,spot:ie}},{});for(let ue of k.shots){let he=!H&&E(k,ue).objects.includes(P);H&&ue.cast.includes(H)?ue.cast=[...new Set(ue.cast.map(me=>me===H?Y:me))]:he&&!ue.cast.includes(Y)&&ue.cast.length<8&&(ue.cast=[...ue.cast,Y]),(H&&ue.focus===H||he&&!ue.focus)&&(ue.focus=Y)}k.casting={...k.casting,[P]:{...S,prop:Y}},I(k)})}async function v(P,T){let N=r.project();if(T=T.replace(/\s+/g," ").trim().slice(0,200),!T)throw Error("A shot needs a line");let z=await x("Recording one line",async(S,F)=>(S("Recording\u2026"),p(T,N.narrator??s,F)));r.edit(S=>{let F=S.shots.find(C=>C.id===P);F.line=T,F.voice=M(z),F.duration=f(z.duration),S.plan={...S.plan,shots:S.plan.shots.map(C=>C.id===P?{...C,line:T}:C)},A(S,{},{[z.id]:z.audio}),I(S)})}async function w(P,T){let N=r.project(),z=await x("Redoing one shot",async(S,F)=>{S("Asking Groq for a new version of this shot\u2026");let{shot:C,objects:k}=await a("oneshot/shot",{plan:N.plan,id:P,instruction:T},F),H={props:{},casting:{},notes:[]};if(k.length){S("Finding models for "+k.map(ie=>ie.name).join(", ")+"\u2026");let Y=await a("oneshot/cast",{plan:N.plan,objects:k,quality:N.quality},F);H=await m(k,Y,F,S,new Set(Object.keys(N.props)),Math.max(0,r.budget-r.weight(N)),new Set(Object.values(N.props).map(ie=>String(ie.spot))))}return S("Recording the new line\u2026"),{shot:C,objects:k,got:H,voice:await p(C.line,N.narrator??s,F)}});r.edit(S=>{let{shot:F,objects:C,got:k,voice:H}=z,Y=S.shots.find(he=>he.id===P);S.casting={...S.casting,...k.casting},S.plan={...S.plan,objects:[...S.plan.objects,...C],shots:S.plan.shots.map(he=>he.id===P?F:he)},A(S,k.props,{[H.id]:H.audio});let ie=F.objects.map(he=>S.casting[he]?.prop).filter(Boolean),ue=ie.filter(he=>!Y.cast.includes(he)).slice(0,8-Y.cast.length);Y.cast=[...Y.cast,...ue],Y.focus=ie.find(he=>Y.cast.includes(he))??Y.focus,Object.assign(Y,{line:F.line,camera:F.camera,name:F.camera+" "+Y.name.split(" ").at(-1),enter:!!ue.length,voice:M(H),duration:f(H.duration)}),I(S)}),z.got.notes.length&&n("No model found for "+z.got.notes.join(", "))}async function D(){if(!r.project().plan)return n("Make a project from one prompt first");await r.ready();let P=e("modal"),T=r.project(),N=F=>async()=>{let C=[...P.querySelectorAll("article textarea,article input")].map(k=>k.value);try{await F()}catch(k){(!P.open||!P.querySelector("article"))&&(await D(),P.querySelectorAll("article textarea,article input").forEach((H,Y)=>H.value=C[Y]??H.value)),n(k.name==="AbortError"?"Cancelled":k.message);return}await D()},z=T.shots.reduce((F,C)=>F+C.duration,0),S=T.shots.map((F,C)=>{let H=E(T,F).objects.map(Y=>{let ie=T.plan.objects.find(me=>me.id===Y),ue=T.casting[Y];if(!ie||!ue)return"";let he=T.props[ue.prop];return'<button class=outline data-swap="'+t(Y)+'" data-shot="'+C+'">'+t(ie.name)+": "+t(he?.name??"no model")+" \xB7 Swap</button>"}).join("");return'<article class=review data-shot="'+t(F.id)+'"><img alt="Shot '+(C+1)+'" src="'+r.thumb(F,C)+'"><div><small>Shot '+(C+1)+" \xB7 "+t(F.camera)+" \xB7 "+F.duration.toFixed(1)+" s"+(F.voice?.text===F.line?"":" \xB7 not voiced")+'</small><textarea rows=2 maxlength=200 aria-label="Line of shot '+(C+1)+'">'+t(F.line)+"</textarea><div class=choices>"+H+'</div><div class=picker></div><div class=choices><button class=outline data-do=rewrite>Re-record edited line</button><input maxlength=200 aria-label="How to redo shot '+(C+1)+'" placeholder="How should it change? (optional)"><button class=outline data-do=redo>Redo this shot</button></div></div></article>'}).join("");P.className="wide",P.innerHTML="<h2>"+t(T.title)+"</h2><p>"+T.shots.length+" shots \xB7 "+z.toFixed(1)+" s \xB7 "+t(T.aspect)+" \xB7 outdoor clearing only, no character actions. Changes here touch only the shot or model you pick, and can be undone.</p><div id=reviewList>"+S+"</div><div class=row><div class=push></div><button class=outline id=cancel>Open in editor</button><button class=primary id=accept>Approve and export\u2026</button></div>",e("cancel").onclick=()=>P.close(),e("accept").onclick=()=>{P.close(),r.exportDialog()},P.querySelectorAll("article").forEach(F=>{let C=F.dataset.shot;F.querySelector("[data-do=rewrite]").onclick=N(()=>v(C,F.querySelector("textarea").value)),F.querySelector("[data-do=redo]").onclick=N(()=>w(C,F.querySelector("input").value)),F.querySelectorAll("[data-swap]").forEach(k=>k.onclick=()=>{let H=k.dataset.swap,Y=T.casting[H],ie=F.querySelector(".picker");ie.innerHTML=Y.candidates.length?Y.candidates.filter(ue=>u(ue)!==Y.prop).map(ue=>'<button class=choice data-id="'+t(ue.id)+'"><img alt="" loading=lazy src="'+c(ue)+'"><span>'+t(ue.name)+"</span><small>"+t((ue.author?ue.author+" \xB7 ":"")+ue.license)+"</small></button>").join(""):"<p class=hint>The search found no other models.</p>",ie.querySelectorAll("[data-id]").forEach(ue=>ue.onclick=N(()=>U(H,ue.dataset.id)))})}),P.open||P.showModal()}return{start:y,review:D}}var lh=r=>1-Math.pow(1-Math.min(1,Math.max(0,r)),3);function Mg(r,e,t,n,i,s,o){let a=Math.min(s*.085,o*.085),l=lh(t/.6),c=Math.min(l,Math.max(0,(Math.min(2.6,n)-t)/.4));if(c<=0)return;r.save(),r.globalAlpha=c,r.textAlign="center",r.textBaseline="middle",r.font="900 "+a+"px DM,Arial";let u=Math.min(1,s*.86/r.measureText(e).width);r.translate(s*.5,o*.2+(1-l)*a*.6),r.scale(u,u),r.shadowColor="#000a",r.shadowBlur=a*.25,r.shadowOffsetY=a*.06,r.fillStyle="white",r.fillText(e,0,0);let f=r.measureText(e).width*.45*lh((t-.2)/.6);r.fillStyle=i,r.fillRect(-f/2,a*.72,f,a*.11),r.restore()}function Sg(r,e,t,n,i,s,o,a){let l=Math.min(o*.04,a*.042),c=lh((i-.25)/.55);if(c<=0)return;let u=t*o,f=n*a,d=t<.5?1:-1,h=u+d*l*4,g=f+(n<.3?1:-1)*l*3.4,x=h+(u-h)*c,m=g+(f-g)*c,p=Math.atan2(f-g,u-h),M=l*.75;r.save(),r.lineCap="round",r.lineJoin="round";for(let[A,I]of[["#13151c",l*.34],[s,l*.17]]){r.strokeStyle=A,r.lineWidth=I,r.beginPath(),r.moveTo(h,g),r.lineTo(x,m);for(let U of[-.6,.6])r.moveTo(x,m),r.lineTo(x-M*Math.cos(p+U),m-M*Math.sin(p+U));r.stroke()}r.font="800 "+l+"px DM,Arial",r.textAlign="center",r.textBaseline="middle";let _=Math.min(o*.6,r.measureText(e).width)+l,y=Math.min(o-_/2-4,Math.max(_/2+4,h)),E=g+(n<.3?1:-1)*l;r.globalAlpha=c,r.fillStyle="#13151ce6",r.beginPath(),r.roundRect(y-_/2,E-l*.82,_,l*1.64,l*.4),r.fill(),r.fillStyle="white",r.fillText(e,y,E,o*.6),r.restore()}function ta(r,e){return _g(MS(r,e),r,e)}function MS(r,e){if(r.scene==="traffic")return SS(r,e);if(r.scene==="set")return CS(r,e);let t=new Float32Array(Math.ceil(Xr(r)*e)),n=Jt(r.seed+1>>>0),i=()=>n()*2-1,s=Math.PI*2,o=M=>1-Math.exp(-s*M/e),a=o(520),l=o(170),c=o(1300),u=o(240),f=0,d=0,h=0,g=0,x=0,m=0,p=0;for(let[M,_]of r.shots.entries()){m+=_.duration;let y=M===r.shots.length-1?t.length:Math.min(t.length,Math.round(m*e)),E=y-p,A=_.camera==="Below water",I=[];if(_.birds&&!A)for(let v=.4+n();v<_.duration-.3;v+=1.1+n()*2.2)I.push({t:v,f:2100+n()*1300,a:.025+n()*.035});let U=[];if(A)for(let v=.15;v<_.duration-.1;v+=.09+n()*.35)U.push({t:v,f:320+n()*520,a:.02+n()*.05});for(let v=0;v<E;v++){let w=p+v,D=w/e,P=v/e,T=i();f+=a*(T-f),d+=l*(T-d),h+=c*(T-h),g+=u*(T-g);let N=.62+.38*Math.sin(s*.27*D+Math.sin(D*.9)),z=A?d*.75:f*.2*N*(.55+_.wind*.35);if(A||(z+=(h-g)*.055*_.wind*(.6+.4*Math.sin(s*.11*D+2))),Math.abs(_.travel)>.05){x+=s*(46+Math.min(8,Math.abs(_.travel))*4)/e;let C=Math.sin(x)+.45*Math.sin(x*2)+.2*Math.sin(x*3.02);z+=C*(A?.022:.034)*(.8+.2*Math.sin(s*7*D))}for(let C of I){let k=P-C.t;k>0&&k<.16&&(z+=Math.sin(s*(C.f*k+2600*k*k))*C.a*Math.sin(Math.PI*k/.16))}for(let C of U){let k=P-C.t;k>0&&k<.08&&(z+=Math.sin(s*(C.f*k+2200*k*k))*C.a*Math.sin(Math.PI*k/.08))}M&&_.transition==="Fade"&&P<.6&&(z+=(h-d)*.3*Math.sin(Math.PI*P/.6));let S=Math.min(1,v/(e*.025),(E-1-v)/(e*.025)),F=Math.min(1,D/.35,(t.length-1-w)/(e*.5));t[w]=Math.tanh(z*1.35*Math.max(0,S)*Math.max(0,F))}p=y}return t}function SS(r,e){let t=new Float32Array(Math.ceil(Xr(r)*e)),n=Jt(r.seed+2>>>0),i=()=>n()*2-1,s=Math.PI*2,o=m=>1-Math.exp(-s*m/e),a=o(260),l=o(1500),c=o(3200),u=0,f=0,d=0,h=0,g=0,x=0;for(let[m,p]of r.shots.entries()){g+=p.duration;let M=m===r.shots.length-1?t.length:Math.min(t.length,Math.round(g*e)),_=M-x,y=p.camera==="Route map"||p.camera==="Overhead",E=p.at<.4,A=Math.min(1,Math.abs(p.travel)*5),I=[],U=[];if(E)for(let v=.3+n()*1.2;v<p.duration-.5;v+=1.4+n()*2.4)I.push({t:v,f:310+n()*150,a:.035+n()*.035,d:.16+n()*.22});if(p.birds&&!y)for(let v=.5+n();v<p.duration-.3;v+=1.6+n()*2.6)U.push({t:v,f:2200+n()*1100,a:.02+n()*.025});for(let v=0;v<_;v++){let w=x+v,D=w/e,P=v/e,T=i();u+=a*(T-u),f+=l*(T-f),d+=c*(T-d);let N=u*(.24+.2*A)+(f-u)*.035*(.6+.4*Math.sin(s*.13*D));h+=s*(52+A*44)/e,N+=(Math.sin(h)+.5*Math.sin(h*2.01)+.25*Math.sin(h*3))*(y?.022:.042)*(.8+.2*Math.sin(s*(9+A*8)*D)),!E&&A>0&&n()<.004&&(N+=(d-f)*.5*A);for(let F of I){let C=P-F.t;C>0&&C<F.d&&(N+=(Math.sin(s*F.f*C)+Math.sin(s*F.f*1.26*C))*F.a*Math.min(1,C*60,(F.d-C)*60))}for(let F of U){let C=P-F.t;C>0&&C<.14&&(N+=Math.sin(s*(F.f*C+2400*C*C))*F.a*Math.sin(Math.PI*C/.14))}if(p.camera==="Route map")for(let[F,C]of[[.1,660],[.32,880]]){let k=P-F;k>0&&k<.5&&(N+=Math.sin(s*C*k)*.08*Math.exp(-k*9)*Math.min(1,k*200))}m&&p.transition==="Fade"&&P<.6&&(N+=(f-u)*.3*Math.sin(Math.PI*P/.6));let z=Math.min(1,v/(e*.025),(_-1-v)/(e*.025)),S=Math.min(1,D/.35,(t.length-1-w)/(e*.5));t[w]=Math.tanh(N*1.35*Math.max(0,z)*Math.max(0,S))}x=M}return t}function bS(r,e){let t=new ArrayBuffer(44+r.length*2),n=new DataView(t),i=(s,o)=>{for(let a=0;a<o.length;a++)n.setUint8(s+a,o.charCodeAt(a))};i(0,"RIFF"),n.setUint32(4,36+r.length*2,!0),i(8,"WAVE"),i(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,e,!0),n.setUint32(28,e*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),i(36,"data"),n.setUint32(40,r.length*2,!0);for(let s=0;s<r.length;s++)n.setInt16(44+s*2,Math.max(-1,Math.min(1,r[s]))*32767,!0);return new Blob([t],{type:"audio/wav"})}var wS=[["video/mp4;codecs=avc1.640028,mp4a.40.2","MP4 (browser recording)","mp4"],["video/webm;codecs=vp9,opus","WebM VP9 (browser recording)","webm"],["video/webm","WebM (browser recording)","webm"]];function wg(r){return r?[{id:"mp4",label:"MP4 \xB7 H.264 + AAC"}]:typeof MediaRecorder>"u"?[]:wS.filter(([e])=>MediaRecorder.isTypeSupported(e)).map(([e,t,n])=>({id:e,label:t,ext:n}))}function Tg(r,e,t,n){let i=document.createElement("canvas");i.width=t,i.height=n;let s=i.getContext("2d",{alpha:!1});return{out:i,compose(){s.drawImage(r,0,0,t,n),s.drawImage(e,0,0,t,n)}}}var Ag=()=>new DOMException("Export cancelled","AbortError");async function Eg(r){return r.format==="mp4"?AS(r):ES(r)}async function Cc(r,e){let t=await fetch(r,e),n=await t.json().catch(()=>({}));if(!t.ok)throw Error(n.error||"Server error "+t.status);return n}var bg={low:{threads:.3,duty:.5},balanced:{threads:.5,duty:.85},full:{threads:1,duty:1}},TS=r=>new Promise(e=>setTimeout(e,r));async function AS({project:r,render:e,canvas:t,captions:n,width:i,height:s,fps:o,name:a,signal:l,onProgress:c,cpu:u="balanced"}){let f=bg[u]??bg.balanced,d=Math.max(1,Math.round(Xr(r)*o)),{id:h}=await Cc("api/export",{method:"POST",body:JSON.stringify({width:i,height:s,fps:o,frames:d,name:a,sound:!!r.sound,cpu:f.threads,credits:Jo(r).join(`
`)}),signal:l});try{r.sound&&(c(0,"Synthesizing audio\u2026"),await Cc("api/export/"+h+"/audio",{method:"POST",body:bS(ta(r,48e3),48e3),signal:l}));let{out:g,compose:x}=Tg(t,n,i,s);for(let m=0;m<d;m++){if(l.aborted)throw Ag();let p=performance.now();e(m/o,i,s),x();let M=await new Promise(_=>g.toBlob(_,"image/jpeg",.95));if(!M)throw Error("Could not read the rendered frame");await Cc("api/export/"+h+"/frame?n="+m,{method:"POST",body:M,signal:l}),c((m+1)/d*.97,"Rendering frame "+(m+1)+" of "+d),f.duty<1&&await TS((performance.now()-p)*(1/f.duty-1))}return c(.98,"Encoding MP4\u2026"),await Cc("api/export/"+h+"/finish",{method:"POST",signal:l})}catch(g){throw await fetch("api/export/"+h,{method:"DELETE"}).catch(()=>{}),g}}async function ES({project:r,render:e,canvas:t,captions:n,width:i,height:s,fps:o,format:a,name:l,signal:c,onProgress:u}){let{out:f,compose:d}=Tg(t,n,i,s),h=Xr(r);e(0,i,s),d();let g=f.captureStream(o),x,m;try{if(r.sound){x=new AudioContext,await x.resume();let A=ta(r,x.sampleRate),I=x.createBuffer(1,A.length,x.sampleRate);I.copyToChannel(A,0),m=x.createBufferSource(),m.buffer=I;let U=x.createMediaStreamDestination();m.connect(U),g.addTrack(U.stream.getAudioTracks()[0])}let p=new MediaRecorder(g,{mimeType:a,videoBitsPerSecond:1e7}),M=[];p.ondataavailable=A=>A.data.size&&M.push(A.data);let _=new Promise((A,I)=>{p.onstop=A,p.onerror=U=>I(U.error||Error("Recording failed"))});p.start(500),m?.start();let y=performance.now();await new Promise((A,I)=>{let U=()=>{if(c.aborted)return p.stop(),I(Ag());let v=(performance.now()-y)/1e3;if(v>=h)return A();e(v,i,s),d(),u(v/h,"Recording "+v.toFixed(1)+" of "+h.toFixed(1)+" s"),requestAnimationFrame(U)};U()}),p.stop(),await _;let E=a.startsWith("video/mp4")?"mp4":"webm";return{blob:new Blob(M,{type:a.split(";")[0]}),name:l+"."+E}}finally{g.getTracks().forEach(p=>p.stop()),await x?.close()}}function CS(r,e){let t=new Float32Array(Math.ceil(Xr(r)*e)),n=Jt(r.seed+3>>>0),i=Math.PI*2,s=1-Math.exp(-i*420/e),o=0,a=0,l=0;for(let c of r.shots){let u=Math.round(c.duration*e),f=c.light==="Moonlight",d=c.cast.some(g=>/campfire|fire|torch/.test(g)),h=[];if(!f)for(let g=.4+n();g<c.duration-.3;g+=1+n()*2)h.push({t:g,f:2e3+n()*1400,a:.03+n()*.03});for(let g=0;g<u&&l<t.length;g++,l++){let x=l/e,m=g/e,p=n()*2-1;o+=s*(p-o);let M=o*.09*(.7+.3*Math.sin(i*.13*x));f&&x*1.7%1<.45&&(M+=Math.sin(i*4100*x)*(Math.sin(i*31*x)>0?.012:0)),d&&(n()<9/e&&(a=.16+n()*.2),a*=1-Math.min(1,260/e),M+=p*a+o*.05);for(let _ of h){let y=m-_.t;y>0&&y<.16&&(M+=Math.sin(i*(_.f*y+2500*y*y))*_.a*Math.sin(Math.PI*y/.16))}t[l]=Math.tanh(M*1.4*Math.min(1,x/.35,(t.length-1-l)/(e*.5)))}}return t}var RS={PanelsTopLeft:ma,LayoutList:hu,Layers:ha,Plus:wu,Library:pu,BookOpen:Jc,Box:$c,Mountain:xu,Camera:Qc,ChevronDown:eu,ChevronRight:tu,Sparkles:ga,Save:Ru,Upload:zu,CloudCheck:ru,Undo2:ku,Redo2:Au,Video:Vu,RectangleHorizontal:Tu,Orbit:yu,Scan:Pu,Maximize:mu,SkipBack:Du,SkipForward:Uu,Play:bu,Pause:Su,Repeat2:Eu,Volume2:Hu,VolumeX:Gu,SlidersHorizontal:Fu,PanelRightClose:vu,PanelRightOpen:Mu,Scissors:Iu,Copy:iu,Trash2:xa,Minus:gu,FoldHorizontal:fa,AudioLines:jc,Type:Bu,Clapperboard:nu,Eye:au,EyeOff:ou,Film:cu,Sun:Nu,Move3d:pa,Sunset:Ou,Wind:Wu,Settings2:Lu,Waves:ya,Palette:_u,ArrowUp:Zc,ArrowDown:Kc,RotateCcw:Cu,FolderOpen:uu,Download:su,FilePlus:lu,Image:du,FileCode2:da,GripVertical:fu},X=r=>document.getElementById(r),yt=r=>'<i data-lucide="'+r+'"></i>',ki=()=>qu({icons:RS}),rt=r=>String(r).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Fi=r=>String(r).padStart(2,"0"),Vc=r=>Fi(Math.floor(r/60))+":"+Fi(Math.floor(r%60))+"."+Fi(Math.floor(r*100+.001)%100),_h=()=>crypto.randomUUID(),jr=(r,e)=>r.map(t=>"<option "+(t===e?"selected":"")+">"+t+"</option>").join(""),Rr=(r,e)=>X(r).innerHTML=e,Xe=(r,e)=>X(r).onclick=e,qn,bt,ne,vh=[],Yr="Scene",oa="Shots",ht=0,it=0,Zr=!1,Ic=!0,ra=1,Ot,Cg,Ui,hh=0,ch,aa=!1,Mh,Os=[],Nc=[],Xn={},pt=()=>ne.shots[it],hn=r=>ne.shots.slice(0,r).reduce((e,t)=>e+t.duration,0),ia=()=>th(ne,ht),ph=()=>qn[an(ne)],Bs=()=>an(ne)==="traffic",Ni=()=>an(ne)==="set",Oc=()=>Ec(ne),Yn=()=>Xr(ne);function Ye(r){clearTimeout(Cg),Ui??=X("toast"),(X("modal").open?X("modal"):document.body).append(Ui),Ui.hidden=!1,Ui.textContent=r,Cg=setTimeout(()=>Ui.hidden=!0,Math.max(3e3,String(r).length*70))}function zi(r,e,t,n){let i=X("modal");i.className="",i.innerHTML="<h2>"+r+"</h2>"+e+"<div class=row><div class=push></div><button class=outline id=cancel>Cancel</button><button class=primary id=accept>"+t+"</button></div>",Xe("cancel",()=>i.close()),Xe("accept",async()=>{X("accept").disabled=!0;try{await n(),i.close()}catch(s){Ye(s.message),X("accept").disabled=!1}}),ki(),i.showModal()}function Rc(r,e){let t=X("menu"),n=r.getBoundingClientRect();t.replaceChildren();for(let[i,s]of e){let o=document.createElement("button");o.textContent=i,o.onclick=()=>{t.hidden=!0,s()},t.append(o)}t.hidden=!1,t.style.left=Math.max(5,Math.min(innerWidth-t.offsetWidth-8,n.left))+"px",t.style.top=Math.min(innerHeight-t.offsetHeight-10,n.bottom+6)+"px"}document.addEventListener("pointerdown",r=>{X("menu").contains(r.target)||(X("menu").hidden=!0)});function Bc(r,e){let t=document.createElement("a");t.href=URL.createObjectURL(r),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}function Sh(){return ne.title.replace(/[^\w -]/g,"").trim().slice(0,65)||"3DMaker"}var mh=()=>JSON.stringify(ne,null,2);function PS(){return new Promise((r,e)=>{let t=indexedDB.open("3DMaker-Studio",1);t.onupgradeneeded=()=>t.result.createObjectStore("studio"),t.onsuccess=()=>{Mh=t.result,r()},t.onerror=()=>e(t.error)})}function zg(r,e){return new Promise((t,n)=>{let i=Mh.transaction("studio",e?"readwrite":"readonly"),s=i.objectStore("studio"),o=e?s.put(e,r):s.get(r);i.oncomplete=()=>t(o.result),i.onabort=()=>n(i.error)})}function Vg(){Mh&&(X("saved").lastElementChild.textContent="Saving\u2026",zg("last",ne).then(()=>X("saved").lastElementChild.textContent="Saved locally").catch(()=>X("saved").lastElementChild.textContent="Save to file"))}async function IS(){if(ne.id??=_h(),Vg(),bt){let r=await fetch("api/save",{method:"POST",body:mh()});if(!r.ok)throw Error("Could not save the project");Ye("Saved \xB7 "+(await r.json()).path)}else Bc(new Blob([mh()],{type:"application/json"}),Sh()+".maker")}function Hg(){Os.push([ne,it,ht]),Os.length>45&&Os.shift(),Nc.length=0,ne={...ne,shots:ne.shots.map(r=>({...r}))}}function Rg(r,e){r.length&&(Zn(),e.push([ne,it,ht]),[ne,it,ht]=r.pop(),bh())}function bh(){Vg(),Gs(),Bt()}function Et(r){Zn(),Hg(),r(),bh()}function Oi(r){$o(r),Et(()=>{ne=r,it=0,ht=0,Yr="Scene",oa="Shots"})}function LS(r){Et(()=>ne.aspect=r)}function ks(r){Et(()=>Object.assign(pt(),r))}var DS=r=>{let e=ne.shots[r];return hn(r)+(e.camera==="Route map"?e.duration*.8:e.title||e.callout?Math.min(1,e.duration/2):e.transition==="Fade"?e.duration*.15:.01)};function US(r,e){it=Math.max(0,Math.min(r,ne.shots.length-1)),ht=e??hn(it),Gs(),Bt()}function Pg(r=!1){if(ne.shots.length>=20)return Ye("This prototype supports 20 shots per project");let e=ht-hn(it);if(r&&Qo(pt())&&e<pt().voice.duration+.2)return Ye("Split after the voiceover ends, or edit the caption first.");if(r&&(e<.5||pt().duration-e<.5))return Ye("Leave at least half a second on both sides of the cut.");Et(()=>{let t={...pt(),id:_h(),name:pt().name+" copy"};if(r){let n=Bs()?"at":"x",i=pt()[n]+(e/pt().duration-.5)*pt().travel;t.duration=pt().duration-e,t.travel=pt().travel*t.duration/pt().duration,t[n]=i+t.travel/2,pt().duration=e,pt().travel-=t.travel,pt()[n]=i-pt().travel/2,t.transition="Cut",t.title="",delete t.voice}ne.shots.splice(++it,0,t),ht=hn(it)})}function uh(r){let e=it+r;ne.shots[e]&&Et(()=>{let[t]=ne.shots.splice(it,1);ne.shots.splice(e,0,t),it=e,ht=hn(e)})}var Gg=(r,e)=>r==="16:9"?[e,Math.round(e*9/16)]:r==="9:16"?[Math.round(e*9/16),e]:[e,e];function wh(){let r=X("stage").getBoundingClientRect(),[e,t]=Gg(ne.aspect,1920),n=Math.min(r.width/e,r.height/t);X("frame").style.width=e*n+"px",X("frame").style.height=t*n+"px"}function Wg(r,e,t,n,i){r.clearRect(0,0,n,i);let s=t*e.duration;e.title&&Mg(r,e.title,s,e.duration,e.emphasis,n,i),e.callout&&Sg(r,e.callout,e.calloutX??.5,e.calloutY??.5,s,e.emphasis,n,i);let o=e.line.trim().split(/\s+/);if(e.captions&&e.line.trim()){let a=Math.min(n*.061,i*.054);r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.font="900 "+a+"px DM,Arial";let l=[""];for(let m of o)r.measureText(l.at(-1)+m).width>n*.81&&l.at(-1)&&l.push(""),l[l.length-1]+=m+" ";let c=Qo(e),u=c?yg(c,t*e.duration):Math.min(o.length-1,Math.floor(t*o.length)),f=0,d=i*.856-(l.length-1)*a*.6,h=l.find(m=>(f+=m.trim().split(" ").length,f>u)),g=l.length>2?[h]:l,x=l.length>2?f-h.trim().split(" ").length:0;g.length===1&&(d=i*.856);for(let m of g){let p=m.trim().split(" "),M=Math.min(1,.86*n/r.measureText(m.trim()).width);r.save(),r.translate(n*.5,d),r.scale(M,1);let _=-r.measureText(m.trim()).width*.5;for(let y of p){let E=r.measureText(y).width,A=x===u;r.shadowColor="#000b",r.shadowBlur=a*.16,r.shadowOffsetY=a*.055,r.lineWidth=a*.117,r.strokeStyle="#13151c",r.strokeText(y,_+E/2,0),r.shadowColor="transparent",r.fillStyle=A?e.emphasis:"white",r.fillText(y,_+E/2,0),_+=E+r.measureText(" ").width,x++}r.restore(),d+=a*1.18}}e.transition==="Fade"&&t<.14&&(r.fillStyle="rgba(7,9,14,"+(1-t/.14)+")",r.fillRect(0,0,n,i))}function qg(r,e,t){let{shot:n,progress:i}=th(ne,r);Ot.draw(n,i,r,e,t);let s=X("subtitles");(s.width!==e||s.height!==t)&&(s.width=e,s.height=t),Wg(s.getContext("2d"),n,i,e,t)}function Bt(){if(!Ot||aa)return;let r=X("frame"),e=Math.min(2,window.devicePixelRatio*1.25,1500/Math.max(r.clientWidth,r.clientHeight));qg(ht,Math.max(2,Math.round(r.clientWidth*e)),Math.max(2,Math.round(r.clientHeight*e))),FS()}function FS(){X("now").textContent=Vc(ht);let r=X("needle");if(r&&(r.style.left="min(calc(100% - 2px),"+100*ht/Yn()+"%)"),Zr&&r){let e=X("scroller"),t=ht/Yn()*X("strip").clientWidth;(t>e.scrollLeft+e.clientWidth||t<e.scrollLeft)&&(e.scrollLeft=t-20)}}function la(r,e,t){let n={...r,light:t||r.light},{id:i,name:s,line:o,title:a,callout:l,calloutX:c,calloutY:u,captions:f,emphasis:d,transition:h,duration:g,...x}=n,m=JSON.stringify([x,an(ne),ne.seed,ne.trees,ne.model?.name,e]);return Xn[m]||(Ot.draw(n,.5,e+1,224,126),Xn[m]=X("view").toDataURL("image/jpeg",.86)),Xn[m]}var Di,Kr;function Xg(){Kr&&(Kr.stop(),Kr=null)}function Ig(){if(Xg(),!ne.sound||!Zr)return;Di??=new AudioContext,Di.resume();let r=ta(ne,Di.sampleRate),e=Di.createBuffer(1,r.length,Di.sampleRate);e.copyToChannel(r,0),Kr=Di.createBufferSource(),Kr.buffer=e,Kr.playbackRate.value=ra,Kr.connect(Di.destination),Kr.start(0,ht)}function Zn(){Zr=!1,cancelAnimationFrame(hh),Xg(),Rr("play",yt("play")),ki()}function Lg(){if(Zr){Zn();return}ht>=Yn()&&(ht=0),Zr=!0,Rr("play",yt("pause")),ki(),ch=performance.now()-ht*1e3/ra,Ig();let r=-1;function e(t){ht=Math.max(0,(t-ch)*ra/1e3),ht>=Yn()&&(Ic?(ht=ht%Yn(),ch=t-ht*1e3/ra,Ig()):(ht=Yn(),Zn()));let n=ia().index;it!==n&&(it=n,Gs());let i=Math.floor(ht*24);(i!==r||!Zr)&&(r=i,Bt()),Zr&&(hh=requestAnimationFrame(e))}hh=requestAnimationFrame(e)}function na(r,e=!1){Zn(),ht=Math.max(0,Math.min(Yn(),r));let t=ia().index;(t!==it||e)&&(it=t,Gs()),Bt()}var NS={harbor:[["Harbor launch",1,"Tracking"],["Island beacon",3,"Beacon"],["Water cutaway",2,"Below water"],["Pine channel",0,"Wide"]],set:[],traffic:[["Stuck in the jam",0,"Tracking"],["The turn-off",2,"Roadside"],["Route map",3,"Route map"],["Arrival",6,"Destination"]]};function OS(){Rr("sections",["Shots","Script","Assets"].map((r,e)=>'<button data-section="'+r+'" class="'+(oa===r?"on":"")+'">'+yt(["clapperboard","book-open","layers"][e])+r+"</button>").join("")),X("sections").querySelectorAll("button").forEach(r=>r.onclick=()=>{oa=r.dataset.section,Kn(),Bt()})}function Dg(r,e){let t=vh.filter(n=>n.type===r);return t.length?"<div class=headerline><strong>"+e+"</strong></div>"+t.map(n=>'<button class=asset data-library="'+rt(n.id)+'">'+(n.preview?'<img alt="" src="library/'+rt(n.preview)+'">':yt("film"))+rt(n.name)+"</button>").join(""):""}async function BS(r){let e=await fetch("library/"+r.path);if(!e.ok)throw Error("Missing library file: "+r.path);r.type==="model"?Gc(new File([await e.blob()],r.path.split("/").pop())):Oi(await e.json())}var Th=Fs[0],Ah=ah[0];function kS(){let r=pt(),e=Qo(r),t=r.voice?e?e.name+" \xB7 "+e.duration.toFixed(1)+" s \xB7 "+(e.synced?"word timing from the audio":"estimated word timing, generate again to retry"):"The caption changed, so the old voice is muted. Generate it again.":"No voiceover yet.";e&&e.duration+.2>r.duration+.01&&(t+=" \xB7 The shot is too short and cuts the voice off.");let n=bt?.voice?"<label class=row>Voice<select id=voiceName>"+jr(Fs,Th)+"</select></label><label class=row>Tone<select id=voiceStyle>"+jr(ah,Ah)+"</select></label><div class=row><button class=outline id=voiceOne>This shot</button><button class=outline id=voiceAll>All shots</button></div><p class=hint>EasyVoice speaks the caption text; Groq listens to the audio to time each word.</p>":"<p class=hint>"+(bt?"Import your EasyVoice key to generate voice.":"Generating voice needs the desktop app. Saved voiceovers still play here.")+"</p>";return"<div class=block><h3>"+yt("audio-lines")+"Voiceover</h3><p class=hint>"+rt(t)+"</p>"+n+(bt?'<button class="outline wide" id=voiceKey>Import EasyVoice key</button>':"")+"</div>"}var zS={groq:{name:"Groq",hint:"gsk_\u2026",use:"writes scripts and times the spoken words"},easyvoice:{name:"EasyVoice",hint:"ev_\u2026",use:"speaks the captions"},sketchfab:{name:"Sketchfab",hint:"API token from sketchfab.com/settings/password",use:"downloads the high-quality models",word:"API token"}};async function gh(r,e){let t=await fetch("api/key",{method:"POST",body:JSON.stringify({provider:r,key:e})}),n=await t.json();if(!t.ok)throw Error(n.error||"Could not save the key");Object.assign(bt,n)}function sa(r){let e=zS[r],t={imported:"A key imported here is in use.",environment:"Using the key from your environment variables. A key imported here replaces it.",none:"No key yet."}[bt.keys?.[r]]??"";zi(e.name+" "+(e.word??"API key"),"<p>"+e.name+" "+e.use+". "+t+'</p><label>Paste it here<input id=apiKey type=password autocomplete=off spellcheck=false placeholder="'+e.hint+'"></label><p>Saved on this computer only. It is not stored in projects or shown again. Saving an empty box removes the imported key.</p>',"Save key",async()=>{await gh(r,X("apiKey").value),Gs(),Bt(),Ye(bt.keys[r]==="imported"?e.name+" key saved":"Imported key removed")})}function VS(){X("voiceKey")&&Xe("voiceKey",()=>sa("easyvoice")),X("voiceName")&&(X("voiceName").onchange=r=>Th=r.target.value,X("voiceStyle").onchange=r=>Ah=r.target.value,Xe("voiceOne",()=>xh([it])),Xe("voiceAll",()=>xh(ne.shots.map((r,e)=>e))))}async function xh(r){Zn();let e=r.filter(a=>ne.shots[a].line.trim());if(!e.length)return Ye("There is no caption text to voice");let t=new AbortController,n=X("modal"),i=[],s="";n.innerHTML='<h2>Generating voiceover</h2><progress id=voiceBar max="'+e.length+'" value=0 style="width:100%"></progress><p id=voiceStatus></p><div class=row><div class=push></div><button class=outline id=cancel>Stop</button></div>',Xe("cancel",()=>t.abort()),n.oncancel=a=>a.preventDefault(),n.showModal();try{for(let a of e){X("voiceStatus").textContent="Shot "+(i.length+1)+" of "+e.length+" \xB7 rate limits can add a short wait";let l=await fetch("api/voice",{method:"POST",signal:t.signal,body:JSON.stringify({text:ne.shots[a].line.trim(),voice:Th,direction:Ah})}),c=await l.json();if(!l.ok)throw Error(c.error||"Voice generation failed");i.push({i:a,data:c}),X("voiceBar").value=i.length}}catch(a){s=a.name==="AbortError"?"Stopped":a.message}n.oncancel=null,n.close(),i.length&&Et(()=>{let a={...ne.clips};for(let{i:l,data:c}of i){let u=ne.shots[l];u.voice={clip:c.id,text:c.text,name:c.voice,direction:c.direction,duration:c.duration,words:c.words,synced:c.synced},a[c.id]=c.audio,u.duration=Math.max(u.duration,Math.min(30,Math.ceil((c.duration+.2+.3)*10)/10))}ne.clips=Object.fromEntries(ne.shots.filter(l=>l.voice).map(l=>[l.voice.clip,a[l.voice.clip]])),ne.sound=!0,ht=hn(it)});let o=i.find(a=>!a.data.synced);Ye(s?i.length+" of "+e.length+" voiced \xB7 "+s:o?"Voiced, but word timing is estimated"+(o.data.warning?" \xB7 "+o.data.warning:""):"Voiceover added to "+i.length+" shot"+(i.length>1?"s":""))}var Lc="",Dc=null;function HS(){if(!bt)return"";let r=(Dc??[]).map(e=>'<div class=grab><img alt="" loading=lazy src="api/grab3d/thumb/'+rt(e.slug)+'"><span><strong>'+rt(e.name)+"</strong><small>"+rt(e.license)+" \xB7 "+(e.bytes/1048576).toFixed(1)+" MB"+(e.ai?" \xB7 AI-assisted":"")+'</small><span><button class=outline data-grab="'+rt(e.slug)+'" data-use=prop title="Place beside the subject in this shot">Add prop</button><button class=outline data-grab="'+rt(e.slug)+'" data-use=subject title="Replace the subject of this shot">Use</button></span></span></div>').join("");return'<div class=headerline><strong>Grab3D library</strong></div><form id=grabForm class=grabsearch><input id=grabQuery aria-label="Search Grab3D" maxlength=60 placeholder="barrel, crate, dog\u2026" value="'+rt(Lc)+'"><button class=outline>Search</button></form>'+r+(Dc&&!Dc.length?"<p class=hint>No matching models.</p>":"")+"<p class=hint>Free CC0 models from grab3d.com. A library of existing models, not a generator.</p>"}async function kc(r,e){let t=await fetch("api/grab3d/"+r,e),n=await t.json().catch(()=>({}));if(!t.ok)throw Error(n.error||"Grab3D request failed");return n}var Eh=75e6,Yg=r=>[...Object.values(r.props??{}).map(e=>e.data),...Object.values(r.clips??{}),r.texture?.data,r.model?.data].reduce((e,t)=>e+(t?.length??0),0),Bi=r=>({name:r.name,data:r.data,license:r.license,source:r.page,...r.author?{author:r.author,licenseUrl:r.licenseUrl??""}:{}});function Kg(r){let e=new Set([...r.shots.flatMap(t=>[t.prop,...t.cast??[]]),...Object.values(r.kit??{}).map(t=>t?.id)]);r.props=Object.fromEntries(Object.entries(r.props??{}).filter(([t])=>e.has(t)))}var Zg=(r,e)=>!!r.props?.[e.slug]||Yg(r)+e.data.length<=Eh;function Hc(r,e,t){if(Kg(r),!Zg(r,t))return Ye("The project is full: "+t.name+" is too large to add");if(r.props={...r.props,[t.slug]:Bi(t)},r.scene!=="set"){r.shots[e].prop=t.slug;return}let n=r.shots[e].cast.includes(t.slug);if(!n&&r.shots[e].cast.length>=8)return Ye("A set holds 8 models");for(let[i,s]of r.shots.slice(e).entries())!s.cast.includes(t.slug)&&s.cast.length<8&&(s.cast=[...s.cast,t.slug]),i||(s.focus=t.slug,s.enter=!n)}function GS(){X("grabForm")&&(X("grabForm").onsubmit=async r=>{if(r.preventDefault(),Lc=X("grabQuery").value.trim(),!!Lc){Ye("Searching Grab3D\u2026");try{Dc=await kc("search?q="+encodeURIComponent(Lc)),Kn(),Bt()}catch(e){Ye(e.message)}}},X("side").querySelectorAll("[data-grab]").forEach(r=>r.onclick=async()=>{r.disabled=!0;try{let e=it,t=await kc("model/"+r.dataset.grab);if(r.dataset.use==="subject"&&!Ni()){let n=await(await fetch(t.data)).blob();Gc(new File([n],t.slug+".glb"),Bi(t))}else Et(()=>Hc(ne,e,t))}catch(e){Ye(e.message),r.disabled=!1}}))}var WS={"shep-model":"3d.shep.bot models","shep-texture":"3d.shep.bot textures","grab3d-texture":"Grab3D textures"},Ns="shep-model",yh="",zs=null;function qS(){if(!bt)return"";let r=Ns!=="shep-model",e=(zs??[]).map((t,n)=>"<div class=grab>"+(t.thumb?'<img alt="" loading=lazy src="api/sources/thumb/'+t.thumb+'">':"")+"<span><strong>"+rt(t.name)+"</strong><small>"+rt(t.license)+" \xB7 "+rt(t.provider)+'</small><span><button class=outline data-source="'+n+'">'+(r?"Use on ground":"Add to shot")+"</button></span></span></div>").join("");return'<div class=headerline><strong>More sources</strong></div><form id=sourceForm class=grabsearch><select id=sourceKind aria-label="Source">'+Object.entries(WS).map(([t,n])=>"<option value="+t+(t===Ns?" selected":"")+">"+n+"</option>").join("")+'</select><input id=sourceQuery aria-label="Search sources" maxlength=60 placeholder="rowboat, grass\u2026" value="'+rt(yh)+'"><button class=outline>Search</button></form>'+e+(zs&&!zs.length?"<p class=hint>Nothing found.</p>":"")+"<p class=hint>Licences differ per asset; check before publishing. Ground textures show in model sets and library-model harbors.</p>"}async function Hs(r){let e=await fetch("api/sources/"+r),t=await e.json().catch(()=>({}));if(!e.ok)throw Error(t.error||"Source request failed");return t}function XS(){X("sourceForm")&&(X("sourceKind").onchange=()=>{Ns=X("sourceKind").value,zs=null,Kn(),Bt()},X("sourceForm").onsubmit=async r=>{r.preventDefault(),yh=X("sourceQuery").value.trim(),Ye("Searching\u2026");try{zs=await Hs("search?source="+Ns+"&q="+encodeURIComponent(yh)),Kn(),Bt()}catch(e){Ye(e.message)}},X("side").querySelectorAll("[data-source]").forEach(r=>r.onclick=async()=>{r.disabled=!0;try{let e=it,t=zs[r.dataset.source],n=await Hs("asset?source="+Ns+"&id="+encodeURIComponent(t.id));Ns!=="shep-model"?(!Ni()&&!ne.kit&&Ye("Saved. This scene has no textured ground to show it."),Et(()=>ne.texture={name:n.name,data:n.data,license:n.license,source:n.page})):ne.kit?Ye("This scene is already built from a model kit"):Et(()=>Hc(ne,e,n))}catch(e){Ye(e.message),r.disabled=!1}}))}var bn=!1,Uc="model",Fc="",Vs=null;async function zc(r,e){let t=await fetch("api/sketchfab/"+r,e),n=await t.json().catch(()=>({}));if(!t.ok)throw Error(n.error||"Sketchfab request failed");return n}var YS=()=>bt?"<label class=row>High quality assets<input type=checkbox id=hqMode"+(bn?" checked":"")+"></label>":"";function KS(){let r=Uc==="texture",e=(Vs??[]).map((t,n)=>'<div class=grab><img alt="" loading=lazy src="'+(r?"api/sources/thumb/"+t.thumb:"api/sketchfab/thumb/"+t.uid)+'"><span><strong>'+rt(t.name)+"</strong><small>"+rt((t.author?t.author+" \xB7 ":"")+t.license)+(r?"":" \xB7 "+(t.bytes/1048576).toFixed(1)+" MB"+(t.resolution?" \xB7 "+t.resolution+" px":""))+"</small><span>"+(r?'<button class=outline data-hq="'+n+'">Use on ground</button>':'<button class=outline data-hq="'+n+'" data-use=prop title="Place beside the subject in this shot">Add prop</button><button class=outline data-hq="'+n+'" data-use=subject title="Replace the subject of this shot">Use</button>')+"</span></span></div>").join("");return"<div class=headerline><strong>High quality</strong></div>"+(bt.sketchfab?"":'<button class="outline wide" id=hqToken>Add Sketchfab API token</button>')+'<form id=hqForm class=grabsearch><select id=hqKind aria-label="Asset type"><option value=model'+(r?"":" selected")+">Sketchfab models</option><option value=texture"+(r?" selected":"")+'>Poly Haven 4K textures</option></select><input id=hqQuery aria-label="Search high quality assets" maxlength=60 placeholder="'+(r?"grass, sand, snow\u2026":"barrel, tent, dog\u2026")+'" value="'+rt(Fc)+'"><button class=outline>Search</button></form>'+e+(Vs&&!Vs.length?"<p class=hint>Nothing found.</p>":"")+"<p class=hint>Downloadable models are provided by Sketchfab (CC0 and CC Attribution only). Textures are CC0, powered by Poly Haven. Authors are listed under Asset credits in the project menu.</p>"}function ZS(){X("hqMode")&&(X("hqMode").onchange=r=>{bn=r.target.checked,Kn(),Bt()}),X("hqToken")&&Xe("hqToken",()=>sa("sketchfab")),X("hqForm")&&(X("hqKind").onchange=()=>{Uc=X("hqKind").value,Vs=null,Kn(),Bt()},X("hqForm").onsubmit=async r=>{r.preventDefault(),Fc=X("hqQuery").value.trim(),Ye("Searching\u2026");try{Vs=Uc==="texture"?await Hs("search?source=polyhaven-texture&q="+encodeURIComponent(Fc)):await zc("search?q="+encodeURIComponent(Fc)),Kn(),Bt()}catch(e){Ye(e.message)}},X("side").querySelectorAll("[data-hq]").forEach(r=>r.onclick=async()=>{r.disabled=!0;try{let e=it,t=Vs[r.dataset.hq];if(Ye("Downloading "+t.name+"\u2026"),Uc==="texture"){let n=await Hs("asset?source=polyhaven-texture&id="+encodeURIComponent(t.id));!Ni()&&!ne.kit&&Ye("Saved. This scene has no textured ground to show it."),Et(()=>ne.texture=Bi(n))}else{let n=await zc("model/"+t.uid);if(r.dataset.use==="subject"&&!Ni()){let i=await(await fetch(n.data)).blob();Gc(new File([i],n.slug+".glb"),Bi(n))}else ne.kit?Ye("This scene is already built from a model kit"):Et(()=>Hc(ne,e,n))}}catch(e){Ye(e.message),r.disabled=!1}}))}function jS(){let r=Jo(ne).join(`
`);zi("Asset credits",'<p>CC Attribution assets must be credited wherever the video is shown. MP4 export writes this list beside the video.</p><textarea rows=10 readonly id=creditText aria-label="Asset credits">'+rt(r||"No downloaded assets are used in this project.")+"</textarea>","Copy",async()=>navigator.clipboard.writeText(r))}function Kn(){OS();let r=ne.shots;if(oa==="Shots")Rr("side","<div class=headerline><strong>Storyboard</strong><span class=count>"+r.length+'</span><div class=push></div><button id=add class=add aria-label="Add shot" title="Add shot">'+yt("plus")+"</button></div>"+r.map((e,t)=>'<button class="shot '+(t===it?"active":"")+'" data-index="'+t+'" draggable=true><span class=pic><img alt="" src="'+la(e,t)+'"><b>'+Fi(t+1)+"</b></span><span class=summary><strong>"+rt(e.name)+"</strong><span>"+e.duration.toFixed(1)+"s &nbsp;\xB7&nbsp; "+rt(e.camera)+"</span></span></button>").join("")+'<div class="row" style="justify-content:center"><button id=up title="Move shot up" aria-label="Move shot up">'+yt("arrow-up")+'</button><button id=down title="Move shot down" aria-label="Move shot down">'+yt("arrow-down")+"</button></div>"),Xe("add",eb),Xe("up",()=>uh(-1)),Xe("down",()=>uh(1)),X("side").querySelectorAll(".shot").forEach(e=>{let t=Number(e.dataset.index);e.onclick=()=>{Zn(),US(t,DS(t))},e.ondragstart=n=>n.dataTransfer.setData("text/plain",String(t)),e.ondragover=n=>n.preventDefault(),e.ondrop=n=>{n.preventDefault();let i=Number(n.dataTransfer.getData("text/plain"));Number.isInteger(i)&&r[i]&&(it=i,uh(t-i))}}),Zr&&X("side").querySelector(".active")?.scrollIntoView({block:"nearest"});else if(oa==="Script")Rr("side","<div class=headerline><strong>Screenplay</strong></div>"+r.map((e,t)=>"<label class=slider>"+Fi(t+1)+" &nbsp; "+rt(e.name)+'<textarea rows=3 data-i="'+t+'">'+rt(e.line)+"</textarea></label>").join("")+"<p class=hint>Each line is linked to a caption clip.</p>"+(bt?.voice?'<button class="outline wide" id=voiceScript>'+yt("audio-lines")+"Voice all shots</button>":"")),X("voiceScript")&&Xe("voiceScript",()=>xh(ne.shots.map((e,t)=>t))),X("side").querySelectorAll("textarea").forEach(e=>e.onchange=()=>Et(()=>ne.shots[Number(e.dataset.i)].line=e.value.slice(0,220)));else{let e=NS[an(ne)];Rr("side",'<div class=headerline><strong>Project library</strong></div><button class="outline wide" id=loadAsset>'+yt("upload")+"Import GLB</button>"+e.map(([t,n],i)=>'<button class=asset data-asset="'+i+'"><img alt="" src="'+la({...ph().shots[n],light:pt().light},i)+'">'+t+"</button>").join("")+(ne.model?"<button class=asset id=custom>"+yt("box")+rt(ne.model.name)+"</button>":"")+Dg("template","Templates")+Dg("model","Saved models")+YS()+(bn?KS():HS()+qS())+"<p class=hint>Shot presets restage the current shot. A template replaces the sequence (undo restores it). "+(Ni()?"Grab3D models join the set from this shot on.":"Models travel along the "+(Bs()?"road route":"boat path")+".")+"</p>"),Xe("loadAsset",()=>X("glb").click()),GS(),XS(),ZS(),X("side").querySelectorAll("[data-library]").forEach(t=>t.onclick=()=>BS(vh.find(n=>n.id===t.dataset.library)).catch(n=>Ye(n.message))),X("custom")&&Xe("custom",()=>ks({subject:"Imported",camera:Bs()?"Tracking":"Wide"})),X("side").querySelectorAll("[data-asset]").forEach(t=>t.onclick=()=>{let[,n,i]=e[t.dataset.asset],s=ph().shots[n];ks(Bs()?{camera:i,at:s.at,travel:s.travel,follow:s.follow,followers:s.followers,route:s.route}:{camera:i,subject:"Launch"})})}ki()}function Ch(){let r=pt(),e=f=>' data-key="'+f+'"',t=(f,d)=>"<label class=row>"+f+d+"</label>",n=(f,d)=>t(d,"<input type=checkbox "+e(f)+(r[f]?" checked":"")+">"),i=(f,d)=>t(d,'<input type=color value="'+r[f]+'"'+e(f)+">"),s=(f,d,h)=>t(d,"<select"+e(f)+">"+jr(h,r[f])+"</select>"),o=(f,d,h,g,x,m="")=>"<label class=slider><span>"+d+"<output>"+(r[f]??.5)+m+"</output></span><input type=range "+e(f)+' data-suffix="'+m+'" min="'+h+'" max="'+g+'" step="'+x+'" value="'+(r[f]??.5)+'"></label>',a=(f,d)=>"<div class=block><h3>"+f+"</h3>"+d+"</div>";Rr("tabs",["Scene","Camera","Captions"].map(f=>'<button class="'+(f===Yr?"on":"")+'">'+f+"</button>").join(""));for(let f of X("tabs").children)f.onclick=()=>{Yr=f.textContent,Ch(),Bt()};let l=a("Shot "+Fi(it+1)+"<div class=push></div>",'<input aria-label="Shot name" maxlength=44 value="'+rt(r.name)+'" data-key=name>'+t("Duration (s)",'<input type=number data-key=duration min=.5 max=30 step=.5 value="'+r.duration+'">')+s("transition","Transition",["Cut","Fade"])),c=l,u=t("Pines","<select id=trees>"+jr(["Bare","Sparse","Natural","Dense"],["Bare","Sparse","Natural","Dense"][ne.trees])+"</select>");Yr==="Scene"?(c+=a(yt("sun")+"Sky & lighting","<div class=lights>"+["Daylight","Sunset","Moonlight"].map(f=>'<button class="swatch '+(f===r.light?"on":"")+'" data-light="'+f+'"><img alt="" src="'+la({...ph().shots[0],color:r.color},0,f)+'">'+f+"</button>").join("")+"</div>"+o("brightness","Exposure",.15,2,.05,"\xD7")),Ni()?(c+=a(yt("box")+"On set",r.cast.map(f=>'<button class="outline wide" data-off="'+rt(f)+'" title="Remove from this and later shots">'+rt(ne.props[f].name)+" \u2715</button>").join("")||"<p class=hint>No models yet. Add them under Assets.</p>"),c+=a(yt("mountain")+"Environment",n("birds","Fireflies at night")+u+'<button class="outline wide" id=regen>'+yt("rotate-ccw")+"Regrow forest</button>")):Bs()?(c+=a(yt("box")+"Hero vehicle",s("subject","Model",ne.model?[...Ac,"Imported"]:Ac)+(r.subject!=="Imported"?i("color","Paint"):"")+o("at","Position on route",0,1,.01)+o("travel","Distance this shot",-.5,.5,.01)),c+=a(yt("move-3d")+"Traffic & route",o("followers","Cars queued behind",0,14,1)+n("follow","They follow the turn-off")+n("oncoming","Oncoming traffic")+n("route","Highlight route")+i("routeColor","Route color")),c+=a(yt("mountain")+"Environment",n("birds","Birds")+u+'<button class="outline wide" id=regen>'+yt("rotate-ccw")+"Generate new map</button>")):(c+=a(yt("box")+"Subject",s("subject","Model",ne.model?["Launch","Imported"]:["Launch"])+(r.subject==="Launch"?i("color","Hull paint")+n("actor","Pilot"):"")+o("travel","Travel distance",-6,6,.1," m")+o("yaw","Rotation",-180,180,1,"\xB0")+o("x","Position X",-4,4,.05)+o("z","Position Z",-3,4,.05)),c+=a(yt("mountain")+"Environment",n("birds","Birds")+n("wake",r.camera==="Below water"?"Flow arrows":"Wake")+o("wind","Wind",0,3,.1)+u+'<button class="outline wide" id=regen>'+yt("rotate-ccw")+"Rebuild shoreline</button>"))):Yr==="Camera"?c+=a(yt("video")+"Framing",s("camera","Angle",Oc())+o("zoom","Zoom",.5,2,.01,"\xD7")+o("pan","Orbit",-180,180,1,"\xB0")+o("tilt","Camera height",-2,4,.05," m"))+a("Movement",o("motion","Dolly in / out",-2,2,.05)+'<p class=hint>Positive values push in. Negative values pull back.</p><button id=neutral class="outline wide">Reset camera</button>'):c+=a(yt("type")+"Animated text",n("captions","Show captions")+'<textarea rows=4 aria-label="Caption" maxlength=220 data-key=line>'+rt(r.line)+"</textarea>"+i("emphasis","Active word")+'<p class=hint>Word timing follows the length of the shot.</p><button id=all class="outline wide">Apply style to all shots</button>')+kS()+a(yt("clapperboard")+"Overlays",'<label>Title card<input data-key=title maxlength=60 placeholder="Intro title" value="'+rt(r.title||"")+'"></label><label class=slider>Callout label<input data-key=callout maxlength=40 placeholder="Explain something" value="'+rt(r.callout||"")+'"></label>'+(r.callout?o("calloutX","Arrow tip across",0,1,.01)+o("calloutY","Arrow tip down",0,1,.01):"")),Yr==="Scene"&&r.prop&&(c=l+"<div class=block><h3>"+yt("box")+"Prop</h3><p class=hint>"+rt(ne.props[r.prop].name)+'</p><button class="outline wide" id=dropProp>Remove from shot</button></div>'+c.slice(l.length)),X("properties").innerHTML=c,X("dropProp")&&Xe("dropProp",()=>Et(()=>delete pt().prop)),X("properties").querySelectorAll("[data-off]").forEach(f=>f.onclick=()=>Et(()=>{for(let d of ne.shots.slice(it))d.cast=d.cast.filter(h=>h!==f.dataset.off),d.focus===f.dataset.off&&(d.focus="")})),X("properties").querySelectorAll("[data-key]").forEach(f=>{let d=f.dataset.key,h=()=>f.type==="checkbox"?f.checked:["number","range"].includes(f.type)?Number(f.value):f.value;["range","color"].includes(f.type)&&(f.oninput=()=>{Zn(),f.type==="range"&&(f.parentElement.querySelector("output").textContent=f.value+f.dataset.suffix);let g={...r,[d]:h()};Ot.draw(g,ia().progress,ht,X("view").width,X("view").height),Wg(X("subtitles").getContext("2d"),g,ia().progress,X("view").width,X("view").height)}),f.onchange=()=>{if(!f.checkValidity()||!f.value.trim()&&d==="name")return f.value=r[d],Ye("Enter a valid value");let g=h();if(d==="duration"){let x=ia().progress;Et(()=>{pt().duration=g,ht=hn(it)+x*g})}else ks({[d]:g})}}),X("properties").querySelectorAll("[data-light]").forEach(f=>f.onclick=()=>ks({light:f.dataset.light})),VS(),X("all")&&Xe("all",()=>Et(()=>ne.shots.forEach(f=>{f.emphasis=r.emphasis,f.captions=r.captions}))),X("neutral")&&Xe("neutral",()=>ks({pan:0,tilt:0,motion:.65,zoom:1})),X("trees")&&(X("trees").onchange=f=>Et(()=>ne.trees=f.target.selectedIndex)),X("regen")&&Xe("regen",()=>Et(()=>ne.seed=Math.floor(Math.random()*999999))),ki()}var Pc=[62,39,41],Ug,Fg;function JS(){let r=JSON.stringify([ne.shots.map(e=>[e.voice?.clip,e.line]),an(ne),ne.seed,ne.shots.map(e=>[e.camera,e.duration,e.travel,e.wind,e.birds,e.transition,e.at])]);return r!==Ug&&(Ug=r,Fg=ta(ne,8e3)),Fg}function ca(){let r=X("strip");r.style.width=X("scale").value+"%";let e=[["film","Video","#a38bff","videoTrack"],["type","Captions","#cba5ff","textTrack"],["audio-lines","Audio","#55c4b1","audioTrack"]],t=ne.shots.some(d=>d.captions);Rr("labels","<div class=ruler></div>"+e.map(([d,h,g,x],m)=>'<div class=row style="height:'+Pc[m]+"px;--hue:"+g+'">'+yt(d)+h+(m?'<button id="'+x+'" title="Toggle '+h+'">'+yt(m===1?t?"eye":"eye-off":ne.sound?"volume-2":"volume-x")+"</button>":"")+"</div>").join("")),Xe("textTrack",()=>Et(()=>ne.shots.forEach(d=>d.captions=!t))),Xe("audioTrack",()=>Et(()=>ne.sound=!ne.sound));let n=Yn(),i=n/Number(X("scale").value)*100,s=[.25,.5,1,2,4,5,10,15,30,60,120].find(d=>i/d<Math.max(3,X("scroller").clientWidth/76))||120,o="";for(let d=0;d<n;d+=s/4){let h=d/n*100+"%";o+='<i class=tick style="left:'+h+'"></i>',d%s===0&&(o+='<span style="left:calc('+h+' + 5px)">'+Vc(d).slice(0,s<1?8:5)+"</span>")}let a=(d,h,g)=>'<div class="lane '+d+'" style="height:'+g+'px">'+ne.shots.map((x,m)=>{let p="width:calc("+x.duration/n*100+"% - 2px);";return h(x,m,p)}).join("")+"</div>",l=a("",(d,h,g)=>'<button aria-label="Jump to '+rt(d.name)+'" class="film '+(h===it?"current":"")+'" data-idx="'+h+'" style="'+g+"background-image:url("+la(d,h)+')"><b>'+Fi(h+1)+" &nbsp; "+rt(d.name)+"</b></button>",Pc[0]),c=a(t?"":"dim",(d,h,g)=>'<button class=word data-idx="'+h+'" style="'+g+'">'+(d.captions?rt(d.line):"Hidden")+"</button>",Pc[1]),u=JS(),f=a(ne.sound?"":"dim",(d,h,g)=>{let x=Math.ceil(d.duration*22),m=Math.round(hn(h)*8e3),p=Math.round(d.duration*8e3)/x,M="";for(let _=0;_<x;_++){let y=0;for(let A=Math.floor(m+_*p);A<m+(_+1)*p&&A<u.length;A++)y=Math.max(y,Math.abs(u[A]));let E=Math.min(14,.5+y*70);M+="M"+(_*2+1)+" "+(16-E)+"v"+E*2}return'<div class=sound style="'+g+'height:calc(100% - 6px)"><svg viewBox="0 0 '+x*2+' 32" preserveAspectRatio="none"><path d="'+M+'"/></svg></div>'},Pc[2]);r.innerHTML="<div class=ruler>"+o+"</div>"+l+c+f+"<div id=needle></div>",ki()}function $S(){if(!ne.model||ne.model===Ot.activeModel)return;let r=Ot;r.activeModel=ne.model,r.ready=fetch(ne.model.data).then(e=>e.arrayBuffer()).then(e=>r.load(e)).then(()=>{if(Ot===r){for(let e of Object.keys(Xn))delete Xn[e];Kn(),ca(),Bt()}}).catch(()=>Ye("The imported model could not be loaded"))}function QS(){let r=Ot;ne.texture&&r.setTexture&&(r.loadingProps??=new Map,r.loadingProps.has("texture")||r.loadingProps.set("texture",r.setTexture(ne.texture.data).then(()=>{if(Ot===r){for(let e of Object.keys(Xn))delete Xn[e];Kn(),ca(),Bt()}}).catch(()=>Ye("Could not load the texture "+ne.texture.name))));for(let[e,t]of Object.entries(ne.props??{}))r.loadingProps??=new Map,!r.loadingProps.has(e)&&r.loadingProps.set(e,fetch(t.data).then(n=>n.arrayBuffer()).then(n=>r.props.load(e,n,t)).then(()=>{if(Ot===r){for(let n of Object.keys(Xn))delete Xn[n];Kn(),ca(),Bt()}}).catch(()=>Ye("Could not load the model "+t.name)))}function Gs(){let r=an(ne)+"/"+ne.seed+"/"+ne.trees+"/"+Object.values(ne.kit??{}).map(e=>e.id).join()+"/"+(ne.texture?.name??"");(!Ot||Ot.key!==r)&&(Ot?.dispose(),Ot=hg(X("view"),ne),Ot.key=r),$S(),QS(),X("name").textContent=ne.title,X("undo").disabled=!Os.length,X("redo").disabled=!Nc.length,X("remove").disabled=ne.shots.length===1,X("camera").querySelector("span").textContent=pt().camera+" camera",X("aspect").querySelector("span").textContent=ne.aspect,X("end").textContent=Vc(Yn()),Rr("mute",yt(ne.sound?"volume-2":"volume-x")),Kn(),Ch(),ca(),wh(),ki()}function eb(){zi("Add shot",'<label>Shot name<input id=newName maxlength=44 value="New shot"></label><label>Camera<select id=newCamera>'+jr(Oc(),Oc()[0])+"</select></label>","Add shot",()=>{if(ne.shots.length>=20)throw Error("20 shot limit reached");Et(()=>{let r={...pt(),id:_h(),name:X("newName").value.trim()||"New shot",camera:X("newCamera").value,duration:3,title:"",callout:"",voice:void 0};ne.shots.splice(++it,0,r),ht=hn(it)})})}var tb={harbor:"Harbor crossing",traffic:"Traffic story",set:"Model set (from Grab3D)"},Ng=r=>r.shots.map(e=>"["+e.camera+"] "+e.line).join(`
`);function nb(){let r=Object.entries(tb).map(([i,s])=>"<option value="+i+(i===an(ne)?" selected":"")+">"+s+"</option>").join("");zi("Script to scene","<p>Shots are staged by a local rule-based planner (not AI).</p><label>Scene type<select id=sceneType>"+r+"</select></label>"+(bt?'<label>Ask AI to write or change the script (Groq)<input id=aiPrompt maxlength=1000 placeholder="a spooky night hunt for treasure"></label><div class=row><button type=button class=outline id=aiWrite>Write new</button><button type=button class=outline id=aiRevise>Change current</button></div>'+(bt.writer?"":'<label>Groq API key (saved on this computer only)<input id=aiKey type=password autocomplete=off placeholder="gsk_\u2026"></label>'):"")+'<label>One line per shot<textarea id=script rows=6 maxlength=3000 placeholder="Write your script\u2026">'+rt(Ng(ne))+"</textarea></label><label>Lighting<select id=lighting>"+jr(["Sunset","Daylight","Moonlight"],pt().light)+"</select></label><label>Format<select id=format>"+jr(["16:9","9:16","1:1"],ne.aspect)+"</select></label>"+(bt?"<label class=row>Add matching Grab3D models<input type=checkbox id=useGrab></label><label class=row>High quality (Sketchfab models, 4K ground texture)<input type=checkbox id=useHq"+(bn?" checked":"")+"></label>"+(bt.sketchfab?"":"<label id=sfRow"+(bn?"":" hidden")+">Sketchfab API token (saved on this computer only)<input id=sfKey type=password autocomplete=off spellcheck=false></label>"):"")+"<p id=cues></p><p>The new sequence replaces the current edit. You can undo it.</p>","Generate shots",async()=>{let i=X("sceneType").value,s=i===an(ne)?{...qn[i],seed:ne.seed,trees:ne.trees,sound:ne.sound}:qn[i],o=xg(X("script").value,s,X("format").value,X("lighting").value);if(delete o.props,delete o.clips,delete o.texture,bn=!!X("useHq")?.checked,bn&&!bt.sketchfab){if(!X("sfKey").value)throw Error("Paste your Sketchfab API token for high quality mode");await gh("sketchfab",X("sfKey").value)}for(let c of o.shots)delete c.prop,delete c.voice;if(bt&&!(await fetch("api/presets",{method:"POST",body:JSON.stringify(o)})).ok)throw Error("Could not store generated preset");let a=0,l="";if(i==="set"){if(!bt)throw Error("Model sets need the desktop app");if(a=await ib(o,bn?Bg:Og),!a)throw Error("No model matches this script. Name objects such as barrel, campfire or tent.")}else if(bn||X("useGrab")?.checked)try{let c=bn?Bg:Og,u=await c.match(o.shots.map(d=>d.line)),f={};for(let[d,h]of u.entries())if(h){f[c.id(h)]??=await c.load(h);let g=f[c.id(h)];if(!Zg(o,g)){l=" \xB7 some models were too large to include";continue}Hc(o,d,g),a++}}catch(c){l=" \xB7 "+c.message}if(bn&&i==="set")try{o.texture=await rb(X("script").value)}catch(c){l+=" \xB7 "+c.message}Oi(o),Ye("Storyboard generated \xB7 "+o.shots.length+" shots"+(bn||X("useGrab")?.checked?" \xB7 "+a+" with "+(bn?"Sketchfab":"Grab3D")+" models":"")+l)}),X("useHq")&&(X("useHq").onchange=i=>{X("sfRow")&&(X("sfRow").hidden=!i.target.checked)});let e=()=>X("cues").textContent="Camera cues override automatic framing: "+Ec(qn[X("sceneType").value]).map(i=>"["+i+"]").join(" "),t=async i=>{let s=X("aiPrompt").value.trim();if(!s)return Ye("Describe what you want first");if(!bt.writer){if(!X("aiKey").value)return Ye("Paste your Groq API key first");try{await gh("groq",X("aiKey").value)}catch(o){return Ye(o.message)}}X("aiWrite").disabled=X("aiRevise").disabled=!0,Ye("Groq is writing\u2026");try{let o=await fetch("api/script",{method:"POST",body:JSON.stringify({prompt:s,scene:X("sceneType").value,current:i?X("script").value:""})}),a=await o.json();if(!o.ok)throw Error(a.error||"Script writing failed");X("script").value=a.script,Ye("Script ready. Edit it, then Generate shots.")}catch(o){Ye(o.message)}X("aiWrite")&&(X("aiWrite").disabled=X("aiRevise").disabled=!1)};X("aiWrite")&&(Xe("aiWrite",()=>t(!1)),Xe("aiRevise",()=>t(!0)));let n=X("script").value;X("sceneType").onchange=()=>{let i=X("sceneType").value;X("script").value===n&&(n=X("script").value=Ng(i===an(ne)?ne:qn[i])),X("lighting").value=i===an(ne)?pt().light:qn[i].shots[0].light,e()},e()}var Og={id:r=>r.slug,load:r=>kc("model/"+r.slug),match:r=>kc("match",{method:"POST",body:JSON.stringify({lines:r})})},Bg={id:r=>r.uid,load:r=>(Ye("Downloading "+r.name+"\u2026"),zc("model/"+r.uid)),match:r=>zc("match",{method:"POST",body:JSON.stringify({lines:r})})};async function rb(r){let e=[[/snow|ice|winter|frozen/i,"snow"],[/sand|beach|desert|dune/i,"sand"],[/street|city|road|pavement/i,"asphalt"],[/cave|mountain|rock|cliff/i,"rock"],[/mud|swamp|marsh/i,"mud"]].find(([n])=>n.test(r))?.[1]??"forest ground",[t]=await Hs("search?source=polyhaven-texture&q="+encodeURIComponent(e));if(!t)throw Error("No ground texture found");return Bi(await Hs("asset?source=polyhaven-texture&id="+encodeURIComponent(t.id)))}async function ib(r,e){let t=r.shots.map(f=>f.line.split(/,|\band\b|\bbeside\b|\bnear\b|\bby\b/i).filter(d=>d.trim()).slice(0,3)),n=t.flat(),i=[];for(let f=0;f<n.length;f+=20)i.push(...await e.match(n.slice(f,f+20)));let s=[],o={},a=new Map,l=0,c=0,u="";for(let[f,d]of r.shots.entries()){let h=i.slice(c,c+=t[f].length).filter(Boolean);d.enter=!1;for(let g of h){if(a.get(e.id(g))||s.length>=8)continue;let m=await e.load(g);l+m.data.length>Eh*.9||(l+=m.data.length,a.set(e.id(g),m.slug),o[m.slug]=m,s.push(m.slug),d.enter||(u=m.slug,d.enter=!0))}!d.enter&&h.length&&a.has(e.id(h[0]))&&(u=a.get(e.id(h[0]))),d.cast=[...s],d.focus=u}return r.props=Object.fromEntries(s.map(f=>[f,Bi(o[f])])),s.length}async function kg(r){let e=await fetch("api/"+r).then(t=>t.ok?t.json():Promise.reject(Error("Could not list "+r))).catch(t=>Ye(t.message));if(e){if(!e.length)return Ye(r==="projects"?"No saved projects yet":"No generated presets yet");zi(r==="projects"?"Saved projects":"Generated presets","<label>Choose<select id=stored>"+e.map(t=>'<option value="'+rt(t.id)+'">'+rt(t.title)+" \xB7 "+rt(t.modified.slice(0,16).replace("T"," "))+"</option>").join("")+"</select></label>","Open",async()=>{let t=await fetch("api/"+r+"/"+encodeURIComponent(X("stored").value));if(!t.ok)throw Error("Could not open that file");Oi(await t.json())})}}function sb(r){r&&r.text().then(e=>Oi(JSON.parse(e))).catch(e=>Ye(e.message))}function Gc(r,e){if(!r)return;if(Ni())return Ye("In a model set, add models from the Grab3D library");if(r.size>55*1024*1024)return Ye("The import limit is 55 MB.");let t=new FileReader;t.onload=async()=>{try{let n=await r.arrayBuffer();if(new DataView(n).getUint32(0,!0)!==1179937895)throw Error("Choose a binary GLB file");await Ot.load(n);for(let i of Object.keys(Xn))delete Xn[i];Et(()=>{ne.model={name:r.name,...e,data:t.result},pt().subject="Imported",pt().camera=Bs()?"Tracking":"Wide",Ot.activeModel=ne.model})}catch(n){Ye("GLB import failed: "+n.message)}},t.readAsDataURL(r)}var fh=vg({$:X,escape:rt,say:Ye,opts:jr,propOf:Bi,prune:Kg,weight:Yg,thumb:la,exportDialog:()=>jg(),budget:Eh,grounds:{forest:"forest ground",grass:"grass",snow:"snow",sand:"sand",rock:"rock",mud:"mud",asphalt:"asphalt"},desktop:()=>bt,project:()=>ne,template:()=>structuredClone(qn.set.shots[0]),replace:r=>Oi(r),edit:r=>Et(()=>r(ne)),async ready(){await Ot.ready,await Promise.all(Ot.loadingProps?.values()??[])}});function ob(){Xe("newProject",fh.start),Xe("undo",()=>Rg(Os,Nc)),Xe("redo",()=>Rg(Nc,Os)),Xe("director",nb),Xe("project",()=>Rc(X("project"),[...bt?[["New project from one prompt\u2026",fh.start],...ne.plan?[["Review shots\u2026",fh.review]]:[]]:[],["Rename project",()=>zi("Rename project",'<label>Project name<input id=newTitle maxlength=70 value="'+rt(ne.title)+'"></label>',"Rename",()=>Et(()=>ne.title=X("newTitle").value.trim()||"New project"))],["Open project\u2026",()=>X("openFile").click()],...bt?[["Groq API key\u2026",()=>sa("groq")],["EasyVoice API key\u2026",()=>sa("easyvoice")],["Sketchfab API token\u2026",()=>sa("sketchfab")]]:[],["Asset credits\u2026",jS],...bt?[["Open saved project\u2026",()=>kg("projects")],["Open generated preset\u2026",()=>kg("presets")]]:[],["Download project",()=>Bc(new Blob([mh()],{type:"application/json"}),Sh()+".maker")],["Load example",()=>Oi(structuredClone(qn.harbor))],["Load traffic example",()=>Oi(structuredClone(qn.traffic))]])),X("openFile").onchange=o=>{sb(o.target.files[0]),o.target.value=""},X("glb").onchange=o=>{Gc(o.target.files[0]),o.target.value=""},Xe("save",()=>IS().catch(o=>Ye(o.message))),Xe("export",jg),Xe("camera",()=>Rc(X("camera"),Oc().map(o=>[o,()=>ks({camera:o})]))),Xe("aspect",()=>Rc(X("aspect"),["16:9","9:16","1:1"].map(o=>[o,()=>LS(o)]))),Xe("back",()=>na(hn(ht-hn(it)>.22?it:Math.max(0,it-1)))),Xe("next",()=>na(hn(Math.min(ne.shots.length-1,it+1)))),Xe("play",Lg),Xe("loop",()=>{Ic=!Ic,X("loop").classList.toggle("on",Ic)}),Xe("rate",()=>Rc(X("rate"),[.5,1,1.5,2].map(o=>[o+"\xD7",()=>{Zn(),ra=o,X("rate").textContent=o+"\xD7"}]))),Xe("mute",()=>Et(()=>ne.sound=!ne.sound)),Xe("safe",()=>{let o=X("guides");o.hidden=!o.hidden,X("safe").classList.toggle("on",!o.hidden)}),Xe("maximize",()=>document.body.classList.toggle("large"));let r=o=>{document.body.classList.toggle("collapsed",o),X("openPanel").hidden=!o};Xe("closePanel",()=>r(!0)),Xe("openPanel",()=>r(!1)),Xe("copy",()=>Pg()),Xe("scissors",()=>Pg(!0)),Xe("remove",()=>{ne.shots.length>1&&Et(()=>{ne.shots.splice(it,1),it=Math.max(0,it-1),ht=hn(it)})});let e=o=>{X("scale").value=o,ca()};X("scale").oninput=o=>e(o.target.value),Xe("fit",()=>e(100)),Xe("grow",()=>e(Number(X("scale").value)+25)),Xe("shrink",()=>e(Number(X("scale").value)-25));let t=X("strip"),n=o=>{let a=t.getBoundingClientRect();na((o.clientX-a.left)/a.width*Yn())};t.onpointerdown=o=>{o.button===0&&(o.target.closest(".word")&&(Yr="Captions"),t.setPointerCapture(o.pointerId),n(o))},t.onpointermove=o=>{t.hasPointerCapture(o.pointerId)&&n(o)},t.onkeydown=o=>{o.key==="Enter"&&o.target.dataset.idx&&na(hn(+o.target.dataset.idx))};let i=X("frame");Xe("orbit",()=>{Yr="Camera",X("orbit").classList.toggle("on"),Ch(),Bt()});let s;i.onpointerdown=o=>{X("orbit").classList.contains("on")&&(Zn(),Hg(),i.setPointerCapture(o.pointerId),s={x:o.clientX,y:o.clientY,pan:pt().pan,tilt:pt().tilt})},i.onpointermove=o=>{s&&(pt().pan=Math.min(180,Math.max(-180,s.pan+(o.clientX-s.x)*.35)),pt().tilt=Math.min(5,Math.max(-3,s.tilt+(o.clientY-s.y)*.012)),Bt())},i.onlostpointercapture=()=>{s&&(s=null,bh())},window.addEventListener("keydown",o=>{aa||X("modal").open||o.target.matches("input,textarea,select")||(o.code==="Space"&&(o.preventDefault(),Lg()),o.code==="Escape"&&document.body.classList.remove("large"),(o.code==="ArrowRight"||o.code==="ArrowLeft")&&(o.preventDefault(),na(ht+(o.code==="ArrowLeft"?-1:1)/24)),o.ctrlKey&&o.code==="KeyZ"&&(o.preventDefault(),X("undo").click()),o.ctrlKey&&o.code==="KeyY"&&(o.preventDefault(),X("redo").click()),o.ctrlKey&&o.code==="KeyS"&&(o.preventDefault(),X("save").click()))}),new ResizeObserver(()=>{aa||(wh(),Bt())}).observe(X("stage"))}var dh;function jg(){Zn();let r=wg(!!bt);if(!r.length)return Ye("This browser cannot record video. Use the desktop app.");zi("Export video","<p>"+(bt?"Frames are rendered one by one and encoded to MP4 with FFmpeg.":"The browser records in real time. Keep this tab visible. Use the desktop app for frame-exact MP4.")+"</p><label>Resolution<select id=res><option value=1280>720p</option><option value=1920 selected>1080p</option><option value=640>360p draft</option></select></label><label>Format<select id=container>"+r.map(e=>'<option value="'+e.id+'">'+e.label+"</option>").join("")+"</select></label>"+(bt?"<label>CPU use<select id=cpu><option value=low>Low (slowest)</option><option value=balanced selected>Balanced</option><option value=full>Full (fastest)</option></select></label>":"")+"<p>"+ne.aspect+" \xB7 "+Vc(Yn())+" \xB7 24 FPS \xB7 audio "+(ne.sound?"on":"off")+"</p>","Start export",()=>{let e=Number(X("res").value),t=X("container").value,n=X("cpu")?.value;setTimeout(()=>ab(e,t,n),0)})}async function ab(r,e,t){let[n,i]=Gg(ne.aspect,r);aa=!0,dh=new AbortController;let s=X("modal");s.innerHTML='<h2>Exporting video</h2><progress id=bar2 max=1 value=0 style="width:100%"></progress><p id=status>Preparing\u2026</p><div class=row><div class=push></div><button class=outline id=cancel>Cancel</button></div>',Xe("cancel",()=>dh.abort()),s.oncancel=o=>o.preventDefault(),s.showModal();try{await Ot.ready,await Promise.all(Ot.loadingProps?.values()??[]),await document.fonts.load("900 40px DM");let o=await Eg({project:ne,render:qg,canvas:X("view"),captions:X("subtitles"),width:n,height:i,fps:24,format:e,cpu:t,name:Sh(),signal:dh.signal,onProgress:(a,l)=>{X("bar2").value=a,X("status").textContent=l}});if(o.blob){Bc(o.blob,o.name);let a=Jo(ne);a.length&&Bc(new Blob([a.join(`
`)],{type:"text/plain"}),o.name+".credits.txt"),Ye("Downloaded "+o.name),s.close()}else s.innerHTML="<h2>Export complete</h2><p id=done></p><div class=row><div class=push></div><a id=dl class=outline download>Download a copy</a><button class=primary id=cancel>Done</button></div>",X("done").textContent=o.path,X("dl").href=o.url,Xe("cancel",()=>s.close())}catch(o){s.close(),Ye(o.name==="AbortError"?"Export cancelled":"Export failed: "+o.message)}finally{s.oncancel=null,aa=!1,wh(),Bt()}}async function lb(){X("modal").addEventListener("close",()=>{Ui&&document.body.append(Ui)});let[r,e,t]=await Promise.all(["library/harbor.json","library/traffic.json","library/set.json"].map(async n=>{let i=await fetch(n);if(!i.ok)throw Error("The starter project is missing: "+n);return i.json()}));qn={harbor:r,traffic:e,set:t},bt=await fetch("api/status").then(n=>n.ok?n.json():null).catch(()=>null),ne=structuredClone(qn.harbor),vh=await fetch("library/catalog.json").then(n=>n.ok?n.json():null).then(n=>n?.assets??[]).catch(()=>[]),ob();try{await PS();let n=await zg("last");n&&(ne=$o(n))}catch(n){Ye("Could not restore the last project: "+n.message)}await document.fonts.load("900 40px DM").catch(()=>{}),Gs(),Bt(),X("wait").hidden=!0}lb().catch(r=>{X("wait").hidden=!1,X("wait").textContent="3DMaker could not start: "+r.message,console.error(r)});
/*! Bundled license information:

lucide/dist/esm/defaultAttributes.mjs:
lucide/dist/esm/createElement.mjs:
lucide/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide/dist/esm/replaceElement.mjs:
lucide/dist/esm/icons/arrow-down.mjs:
lucide/dist/esm/icons/arrow-up.mjs:
lucide/dist/esm/icons/arrows-to-axis-dashed-vertical.mjs:
lucide/dist/esm/icons/audio-lines.mjs:
lucide/dist/esm/icons/book-open.mjs:
lucide/dist/esm/icons/box.mjs:
lucide/dist/esm/icons/camera.mjs:
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/clapperboard.mjs:
lucide/dist/esm/icons/cloud-check.mjs:
lucide/dist/esm/icons/copy.mjs:
lucide/dist/esm/icons/download.mjs:
lucide/dist/esm/icons/eye-off.mjs:
lucide/dist/esm/icons/eye.mjs:
lucide/dist/esm/icons/file-code-corner.mjs:
lucide/dist/esm/icons/file-plus.mjs:
lucide/dist/esm/icons/film.mjs:
lucide/dist/esm/icons/folder-open.mjs:
lucide/dist/esm/icons/grip-vertical.mjs:
lucide/dist/esm/icons/image.mjs:
lucide/dist/esm/icons/layers.mjs:
lucide/dist/esm/icons/layout-list.mjs:
lucide/dist/esm/icons/library.mjs:
lucide/dist/esm/icons/maximize.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/mountain.mjs:
lucide/dist/esm/icons/move-3d.mjs:
lucide/dist/esm/icons/orbit.mjs:
lucide/dist/esm/icons/palette.mjs:
lucide/dist/esm/icons/panel-right-close.mjs:
lucide/dist/esm/icons/panel-right-open.mjs:
lucide/dist/esm/icons/panels-top-left.mjs:
lucide/dist/esm/icons/pause.mjs:
lucide/dist/esm/icons/play.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/rectangle-horizontal.mjs:
lucide/dist/esm/icons/redo-2.mjs:
lucide/dist/esm/icons/repeat-2.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
lucide/dist/esm/icons/save.mjs:
lucide/dist/esm/icons/scan.mjs:
lucide/dist/esm/icons/scissors.mjs:
lucide/dist/esm/icons/settings-2.mjs:
lucide/dist/esm/icons/skip-back.mjs:
lucide/dist/esm/icons/skip-forward.mjs:
lucide/dist/esm/icons/sliders-horizontal.mjs:
lucide/dist/esm/icons/sparkles.mjs:
lucide/dist/esm/icons/sun.mjs:
lucide/dist/esm/icons/sunset.mjs:
lucide/dist/esm/icons/trash.mjs:
lucide/dist/esm/icons/type.mjs:
lucide/dist/esm/icons/undo-2.mjs:
lucide/dist/esm/icons/upload.mjs:
lucide/dist/esm/icons/video.mjs:
lucide/dist/esm/icons/volume-2.mjs:
lucide/dist/esm/icons/volume-x.mjs:
lucide/dist/esm/icons/waves-horizontal.mjs:
lucide/dist/esm/icons/wind.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.96.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
