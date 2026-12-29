var Ta={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Hh=([r,e,t])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",r);return Object.keys(e).forEach(i=>{e[i]!=null&&n.setAttribute(i,String(e[i]))}),t?.length&&t.forEach(i=>{let s=Hh(i);n.appendChild(s)}),n},Gh=(r,e={})=>{let n={...Ta,...e};return Hh(["svg",n,r])};var Wh=(...r)=>{let e=new Set;for(let t of r)if(typeof t=="string")for(let n of t.split(/\s+/))n&&e.add(n);return[...e].join(" ")};var iu=r=>{if(r==null||typeof r!="object")return!1;for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&r[e]!=null)return!0;return!1};var qh=r=>{let e="",t=!1;for(let n of r){if(n==="-"||n==="_"||n<=" "){t=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=t?n.toUpperCase():n,t=!1}return e};var Xh=r=>{let e=qh(r);return e.charAt(0).toUpperCase()+e.slice(1)};var yx=r=>Array.from(r.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),Yh=r=>typeof r=="string"?r.split(" ").filter(Boolean):!r||!r.class?[]:r.class&&typeof r.class=="string"?r.class.split(" ").filter(Boolean):r.class&&Array.isArray(r.class)?r.class.filter(Boolean):[],su=(r,{nameAttr:e,icons:t,attrs:n})=>{let i=r.getAttribute(e);if(i==null)return;let s=Xh(i),o=t[s];if(!o)return console.warn(`${r.outerHTML} icon name was not found in the provided icons object.`);let a=yx(r),l=iu(a)||iu(n)?{}:{"aria-hidden":"true"},c={...Ta,"data-lucide":i,...l,...n,...a},f=Yh(a),u=Yh(n),d=Wh("lucide",`lucide-${i}`,...f,...u);d&&Object.assign(c,{class:d});let h=Gh(o,c);return r.parentNode?.replaceChild(h,r)};var ou=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];var au=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];var Aa=[["path",{d:"M12 10V8"}],["path",{d:"M12 16v-2"}],["path",{d:"M12 22v-2"}],["path",{d:"M12 4V2"}],["path",{d:"M16 12h6"}],["path",{d:"m19 15-3-3 3-3"}],["path",{d:"M2 12h6"}],["path",{d:"m5 15 3-3-3-3"}]];var lu=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];var cu=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];var uu=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var fu=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var du=[["path",{d:"m6 9 6 6 6-6"}]];var hu=[["path",{d:"m9 18 6-6-6-6"}]];var pu=[["path",{d:"m12.296 3.464 3.02 3.956"}],["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"m6.18 5.276 3.1 3.899"}]];var mu=[["path",{d:"m17 15-5.5 5.5L9 18"}],["path",{d:"M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327"}]];var gu=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];var xu=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var yu=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];var _u=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Ea=[["path",{d:"M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m5 16-3 3 3 3"}],["path",{d:"m9 22 3-3-3-3"}]];var vu=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M9 15h6"}],["path",{d:"M12 18v-6"}]];var Mu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];var Su=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];var bu=[["circle",{cx:"9",cy:"12",r:"1"}],["circle",{cx:"9",cy:"5",r:"1"}],["circle",{cx:"9",cy:"19",r:"1"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"15",cy:"5",r:"1"}],["circle",{cx:"15",cy:"19",r:"1"}]];var wu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]];var Ca=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var Tu=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}],["path",{d:"M14 4h7"}],["path",{d:"M14 9h7"}],["path",{d:"M14 15h7"}],["path",{d:"M14 20h7"}]];var Au=[["path",{d:"m16 6 4 14"}],["path",{d:"M12 6v14"}],["path",{d:"M8 8v12"}],["path",{d:"M4 4v16"}]];var Eu=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var Cu=[["path",{d:"M5 12h14"}]];var Ru=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]];var Ra=[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]];var Pu=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];var Iu=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];var Lu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}],["path",{d:"m8 9 3 3-3 3"}]];var Du=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}],["path",{d:"m10 15-3-3 3-3"}]];var Pa=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M9 21V9"}]];var Uu=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var Fu=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var Nu=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Ou=[["rect",{x:"2",y:"5",width:"20",height:"14",rx:"2"}]];var Bu=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];var ku=[["path",{d:"m2 9 3-3 3 3"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6"}],["path",{d:"m22 15-3 3-3-3"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10"}]];var zu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var Vu=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];var Hu=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var Gu=[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M8.12 8.12 12 12"}],["path",{d:"M20 4 8.12 15.88"}],["circle",{cx:"6",cy:"18",r:"3"}],["path",{d:"M14.8 14.8 20 20"}]];var Wu=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];var qu=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];var Xu=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];var Yu=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var Ia=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];var ju=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var Ku=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];var La=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];var Zu=[["path",{d:"M12 4v16"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}],["path",{d:"M9 20h6"}]];var Ju=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];var $u=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];var Qu=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];var ef=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];var tf=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];var Da=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];var nf=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];var rf=({icons:r={},nameAttr:e="data-lucide",attrs:t={},root:n=document,inTemplates:i}={})=>{if(!Object.values(r).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${e}]`)).forEach(o=>su(o,{nameAttr:e,icons:r,attrs:t})),i&&Array.from(n.querySelectorAll("template")).forEach(a=>rf({icons:r,nameAttr:e,attrs:t,root:a.content,inTemplates:i})),e==="data-lucide"){let o=n.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(a=>su(a,{nameAttr:"icon-name",icons:r,attrs:t})))}};var Up=0,Yf=1,Fp=2;var jf=1,Np=2,cr=3,Vn=0,Gt=1,Nt=2,Er=0,pi=1,Kf=2,Zf=3,Jf=4,Op=5,Vr=100,Bp=101,kp=102,zp=103,Vp=104,Hp=200,Gp=201,Wp=202,qp=203,ll=204,cl=205,Xp=206,Yp=207,jp=208,Kp=209,Zp=210,Jp=211,$p=212,Qp=213,em=214,Fl=0,Nl=1,Ol=2,mi=3,Bl=4,kl=5,zl=6,Vl=7,$f=0,tm=1,nm=2,Cr=0,rm=1,im=2,sm=3,om=4,am=5,lm=6,cm=7,Ff="attached",um="detached",Qf=300,Pi=301,Ii=302,Hl=303,Gl=304,$o=306,tr=1e3,Qn=1001,Ms=1002,Zt=1003,Wl=1004;var Li=1005;var on=1006,Os=1007;var qn=1008;var Xn=1009,ed=1010,td=1011,Bs=1012,ql=1013,Yr=1014,Pn=1015,ks=1016,Xl=1017,Yl=1018,zs=1020,nd=35902,rd=35899,id=1021,sd=1022,Sn=1023,Ss=1026,Vs=1027,jl=1028,Kl=1029,od=1030,Zl=1031;var Jl=1033,Qo=33776,ea=33777,ta=33778,na=33779,$l=35840,Ql=35841,ec=35842,tc=35843,nc=36196,rc=37492,ic=37496,sc=37808,oc=37809,ac=37810,lc=37811,cc=37812,uc=37813,fc=37814,dc=37815,hc=37816,pc=37817,mc=37818,gc=37819,xc=37820,yc=37821,_c=36492,vc=36494,Mc=36495,Sc=36283,bc=36284,wc=36285,Tc=36286,fm=2200,dm=2201,hm=2202,gi=2300,xi=2301,al=2302,fi=2400,di=2401,_o=2402,Ac=2500,pm=2501,ad=0,ra=1,Hs=2,mm=3200,gm=3201;var ld=0,xm=1,Rr="",kt="srgb",Jt="srgb-linear",vo="linear",yt="srgb";var ui=7680;var Nf=519,ym=512,_m=513,vm=514,cd=515,Mm=516,Sm=517,bm=518,wm=519,ul=35044;var ud="300 es",zn=2e3,Mo=2001;var nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jh=1234567,mo=Math.PI/180,yi=180/Math.PI;function Rn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[r&255]+Qt[r>>8&255]+Qt[r>>16&255]+Qt[r>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function nt(r,e,t){return Math.max(e,Math.min(t,r))}function fd(r,e){return(r%e+e)%e}function _x(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function vx(r,e,t){return r!==e?(t-r)/(e-r):0}function go(r,e,t){return(1-t)*r+t*e}function Mx(r,e,t,n){return go(r,e,1-Math.exp(-t*n))}function Sx(r,e=1){return e-Math.abs(fd(r,e*2)-e)}function bx(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function wx(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Tx(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Ax(r,e){return r+Math.random()*(e-r)}function Ex(r){return r*(.5-Math.random())}function Cx(r){r!==void 0&&(jh=r);let e=jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rx(r){return r*mo}function Px(r){return r*yi}function Ix(r){return(r&r-1)===0&&r!==0}function Lx(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Dx(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ux(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),f=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),h=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*f,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*f,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*f,a*c);break;case"XZX":r.set(a*f,l*g,l*h,a*c);break;case"YXY":r.set(l*h,a*f,l*g,a*c);break;case"ZYZ":r.set(l*g,l*h,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function kn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function xt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var dd={DEG2RAD:mo,RAD2DEG:yi,generateUUID:Rn,clamp:nt,euclideanModulo:fd,mapLinear:_x,inverseLerp:vx,lerp:go,damp:Mx,pingpong:Sx,smoothstep:bx,smootherstep:wx,randInt:Tx,randFloat:Ax,randFloatSpread:Ex,seededRandom:Cx,degToRad:Rx,radToDeg:Px,isPowerOfTwo:Ix,ceilPowerOfTwo:Lx,floorPowerOfTwo:Dx,setQuaternionFromProperEuler:Ux,normalize:xt,denormalize:kn},Te=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],f=n[i+2],u=n[i+3],d=s[o+0],h=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==h||f!==g){let m=1-a,p=l*d+c*h+f*g+u*x,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let P=Math.sqrt(y),E=Math.atan2(P,p*S);m=Math.sin(m*E)/P,a=Math.sin(a*E)/P}let _=a*S;if(l=l*m+d*_,c=c*m+h*_,f=f*m+g*_,u=u*m+x*_,m===1-a){let P=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=P,c*=P,f*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],f=n[i+3],u=s[o],d=s[o+1],h=s[o+2],g=s[o+3];return e[t]=a*g+f*u+l*h-c*d,e[t+1]=l*g+f*d+c*u-a*h,e[t+2]=c*g+f*h+a*d-l*u,e[t+3]=f*g-a*u-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(i/2),u=a(s/2),d=l(n/2),h=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*f*u+c*h*g,this._y=c*h*u-d*f*g,this._z=c*f*g+d*h*u,this._w=c*f*u-d*h*g;break;case"YXZ":this._x=d*f*u+c*h*g,this._y=c*h*u-d*f*g,this._z=c*f*g-d*h*u,this._w=c*f*u+d*h*g;break;case"ZXY":this._x=d*f*u-c*h*g,this._y=c*h*u+d*f*g,this._z=c*f*g+d*h*u,this._w=c*f*u-d*h*g;break;case"ZYX":this._x=d*f*u-c*h*g,this._y=c*h*u+d*f*g,this._z=c*f*g-d*h*u,this._w=c*f*u+d*h*g;break;case"YZX":this._x=d*f*u+c*h*g,this._y=c*h*u+d*f*g,this._z=c*f*g-d*h*u,this._w=c*f*u-d*h*g;break;case"XZY":this._x=d*f*u-c*h*g,this._y=c*h*u-d*f*g,this._z=c*f*g+d*h*u,this._w=c*f*u+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],u=t[10],d=n+a+u;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(s-c)*h,this._z=(o-i)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(f-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+c)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(s-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(o-i)/h,this._x=(s+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+i*c-s*l,this._y=i*f+o*l+s*a-n*c,this._z=s*f+o*c+n*l-i*a,this._w=o*f-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*i+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),u=Math.sin((1-t)*f)/c,d=Math.sin(t*f)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),f=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*f,this.y=n+l*f+a*c-s*u,this.z=i+l*u+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sf.copy(this).projectOnVector(e),this.sub(sf)}reflect(e){return this.sub(sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sf=new z,Kh=new sn,Qe=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=i,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],u=n[7],d=n[2],h=n[5],g=n[8],x=i[0],m=i[3],p=i[6],S=i[1],y=i[4],_=i[7],P=i[2],E=i[5],D=i[8];return s[0]=o*x+a*S+l*P,s[3]=o*m+a*y+l*E,s[6]=o*p+a*_+l*D,s[1]=c*x+f*S+u*P,s[4]=c*m+f*y+u*E,s[7]=c*p+f*_+u*D,s[2]=d*x+h*S+g*P,s[5]=d*m+h*y+g*E,s[8]=d*p+h*_+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*s*f+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=f*o-a*c,d=a*l-f*s,h=c*s-o*l,g=t*u+n*d+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*c-f*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(f*t-i*l)*x,e[5]=(i*s-a*t)*x,e[6]=h*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(of.makeScale(e,t)),this}rotate(e){return this.premultiply(of.makeRotation(-e)),this}translate(e,t){return this.premultiply(of.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},of=new Qe;function hd(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function bs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Tm(){let r=bs("canvas");return r.style.display="block",r}var Zh={};function ws(r){r in Zh||(Zh[r]=!0,console.warn(r))}function Am(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Jh=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fx(){let r={enabled:!0,workingColorSpace:Jt,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===yt&&(i.r=Mr(i.r),i.g=Mr(i.g),i.b=Mr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rr?vo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ws("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ws("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Jt]:{primaries:e,whitePoint:n,transfer:vo,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),r}var at=Fx();function Mr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function vs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var os,fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=bs("canvas")),os.width=e.width,os.height=e.height;let i=os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Mr(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mr(t[n]/255)*255):t[n]=Mr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nx=0,Ts=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(af(i[o].image)):s.push(af(i[o]))}else s=af(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function af(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?fl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ox=0,lf=new z,Yt=class r extends nr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Qn,i=Qn,s=on,o=qn,a=Sn,l=Xn,c=r.DEFAULT_ANISOTROPY,f=Rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Rn(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lf).x}get height(){return this.source.getSize(lf).y}get depth(){return this.source.getSize(lf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Ms:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Ms:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Qf;Yt.DEFAULT_ANISOTROPY=1;var ht=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],h=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(h+1)/2,P=(p+1)/2,E=(f+d)/4,D=(u+x)/4,O=(g+m)/4;return y>_&&y>P?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=E/n,s=D/n):_>P?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=E/i,s=O/i):P<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),n=D/s,i=O/s),this.set(n,i,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-f)*(d-f));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(d-f)/S,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends nr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Yt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ts(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rr=class extends dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},So=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pt=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(s,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(so),Fa.subVectors(this.max,so),as.subVectors(e.a,so),ls.subVectors(e.b,so),cs.subVectors(e.c,so),Ur.subVectors(ls,as),Fr.subVectors(cs,ls),oi.subVectors(as,cs);let t=[0,-Ur.z,Ur.y,0,-Fr.z,Fr.y,0,-oi.z,oi.y,Ur.z,0,-Ur.x,Fr.z,0,-Fr.x,oi.z,0,-oi.x,-Ur.y,Ur.x,0,-Fr.y,Fr.x,0,-oi.y,oi.x,0];return!cf(t,as,ls,cs,Fa)||(t=[1,0,0,0,1,0,0,0,1],!cf(t,as,ls,cs,Fa))?!1:(Na.crossVectors(Ur,Fr),t=[Na.x,Na.y,Na.z],cf(t,as,ls,cs,Fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mr=[new z,new z,new z,new z,new z,new z,new z,new z],Nn=new z,Ua=new Pt,as=new z,ls=new z,cs=new z,Ur=new z,Fr=new z,oi=new z,so=new z,Fa=new z,Na=new z,ai=new z;function cf(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ai.fromArray(r,s);let a=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),l=e.dot(ai),c=t.dot(ai),f=n.dot(ai);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Bx=new Pt,oo=new z,uf=new z,fn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bx.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(oo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(uf)),this.expandByPoint(oo.copy(e.center).sub(uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gr=new z,ff=new z,Oa=new z,Nr=new z,df=new z,Ba=new z,hf=new z,_i=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gr.copy(this.origin).addScaledVector(this.direction,t),gr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ff.copy(e).add(t).multiplyScalar(.5),Oa.copy(t).sub(e).normalize(),Nr.copy(this.origin).sub(ff);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Oa),a=Nr.dot(this.direction),l=-Nr.dot(Oa),c=Nr.lengthSq(),f=Math.abs(1-o*o),u,d,h,g;if(f>0)if(u=o*l-a,d=o*a-l,g=s*f,u>=0)if(d>=-g)if(d<=g){let x=1/f;u*=x,d*=x,h=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),h=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),h=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ff).addScaledVector(Oa,d),h}intersectSphere(e,t){gr.subVectors(e.center,this.origin);let n=gr.dot(this.direction),i=gr.dot(gr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),f>=0?(s=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,t,n,i,s){df.subVectors(t,e),Ba.subVectors(n,e),hf.crossVectors(df,Ba);let o=this.direction.dot(hf),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Nr.subVectors(this.origin,e);let l=a*this.direction.dot(Ba.crossVectors(Nr,Ba));if(l<0)return null;let c=a*this.direction.dot(df.cross(Nr));if(c<0||l+c>o)return null;let f=-a*Nr.dot(hf);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class r{constructor(e,t,n,i,s,o,a,l,c,f,u,d,h,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,f,u,d,h,g,x,m)}set(e,t,n,i,s,o,a,l,c,f,u,d,h,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=u,p[14]=d,p[3]=h,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/us.setFromMatrixColumn(e,0).length(),s=1/us.setFromMatrixColumn(e,1).length(),o=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*f,h=o*u,g=a*f,x=a*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=h+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+h*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*f,h=l*u,g=c*f,x=c*u;t[0]=d+x*a,t[4]=g*a-h,t[8]=o*c,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=h*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*f,h=l*u,g=c*f,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*f,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*f,h=o*u,g=a*f,x=a*u;t[0]=l*f,t[4]=g*c-h,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=h*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,h=o*c,g=a*l,x=a*c;t[0]=l*f,t[4]=x-d*u,t[8]=g*u+h,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=h*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,h=o*c,g=a*l,x=a*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=d*u+x,t[5]=o*f,t[9]=h*u-g,t[2]=g*u-h,t[6]=a*f,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kx,e,zx)}lookAt(e,t,n){let i=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Or.crossVectors(n,yn),Or.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Or.crossVectors(n,yn)),Or.normalize(),ka.crossVectors(yn,Or),i[0]=Or.x,i[4]=ka.x,i[8]=yn.x,i[1]=Or.y,i[5]=ka.y,i[9]=yn.y,i[2]=Or.z,i[6]=ka.z,i[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],u=n[5],d=n[9],h=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],y=n[7],_=n[11],P=n[15],E=i[0],D=i[4],O=i[8],M=i[12],A=i[1],N=i[5],F=i[9],C=i[13],k=i[2],G=i[6],w=i[10],B=i[14],R=i[3],W=i[7],Y=i[11],Q=i[15];return s[0]=o*E+a*A+l*k+c*R,s[4]=o*D+a*N+l*G+c*W,s[8]=o*O+a*F+l*w+c*Y,s[12]=o*M+a*C+l*B+c*Q,s[1]=f*E+u*A+d*k+h*R,s[5]=f*D+u*N+d*G+h*W,s[9]=f*O+u*F+d*w+h*Y,s[13]=f*M+u*C+d*B+h*Q,s[2]=g*E+x*A+m*k+p*R,s[6]=g*D+x*N+m*G+p*W,s[10]=g*O+x*F+m*w+p*Y,s[14]=g*M+x*C+m*B+p*Q,s[3]=S*E+y*A+_*k+P*R,s[7]=S*D+y*N+_*G+P*W,s[11]=S*O+y*F+_*w+P*Y,s[15]=S*M+y*C+_*B+P*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],h=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*h-n*l*h)+x*(+t*l*h-t*c*d+s*o*d-i*o*h+i*c*f-s*l*f)+m*(+t*c*u-t*a*h-s*o*u+n*o*h+s*a*f-n*c*f)+p*(-i*a*f-t*l*u+t*a*d+i*o*u-n*o*d+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],h=e[11],g=e[12],x=e[13],m=e[14],p=e[15],S=u*m*c-x*d*c+x*l*h-a*m*h-u*l*p+a*d*p,y=g*d*c-f*m*c-g*l*h+o*m*h+f*l*p-o*d*p,_=f*x*c-g*u*c+g*a*h-o*x*h-f*a*p+o*u*p,P=g*u*l-f*x*l-g*a*d+o*x*d+f*a*m-o*u*m,E=t*S+n*y+i*_+s*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/E;return e[0]=S*D,e[1]=(x*d*s-u*m*s-x*i*h+n*m*h+u*i*p-n*d*p)*D,e[2]=(a*m*s-x*l*s+x*i*c-n*m*c-a*i*p+n*l*p)*D,e[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*h-n*l*h)*D,e[4]=y*D,e[5]=(f*m*s-g*d*s+g*i*h-t*m*h-f*i*p+t*d*p)*D,e[6]=(g*l*s-o*m*s-g*i*c+t*m*c+o*i*p-t*l*p)*D,e[7]=(o*d*s-f*l*s+f*i*c-t*d*c-o*i*h+t*l*h)*D,e[8]=_*D,e[9]=(g*u*s-f*x*s-g*n*h+t*x*h+f*n*p-t*u*p)*D,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*p+t*a*p)*D,e[11]=(f*a*s-o*u*s-f*n*c+t*u*c+o*n*h-t*a*h)*D,e[12]=P*D,e[13]=(f*x*i-g*u*i+g*n*d-t*x*d-f*n*m+t*u*m)*D,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*m-t*a*m)*D,e[15]=(o*u*i-f*a*i+f*n*l-t*u*l-o*n*d+t*a*d)*D,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,f*a+n,f*l-i*o,0,c*l-i*a,f*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,f=o+o,u=a+a,d=s*c,h=s*f,g=s*u,x=o*f,m=o*u,p=a*u,S=l*c,y=l*f,_=l*u,P=n.x,E=n.y,D=n.z;return i[0]=(1-(x+p))*P,i[1]=(h+_)*P,i[2]=(g-y)*P,i[3]=0,i[4]=(h-_)*E,i[5]=(1-(d+p))*E,i[6]=(m+S)*E,i[7]=0,i[8]=(g+y)*D,i[9]=(m-S)*D,i[10]=(1-(d+x))*D,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=us.set(i[0],i[1],i[2]).length(),o=us.set(i[4],i[5],i[6]).length(),a=us.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],On.copy(this);let c=1/s,f=1/o,u=1/a;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=f,On.elements[5]*=f,On.elements[6]*=f,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,t.setFromRotationMatrix(On),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=zn,l=!1){let c=this.elements,f=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===zn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Mo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=zn,l=!1){let c=this.elements,f=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),h=-(n+i)/(n-i),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===zn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Mo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},us=new z,On=new Je,kx=new z(0,0,0),zx=new z(1,1,1),Or=new z,ka=new z,yn=new z,Qh=new Je,ep=new sn,Hn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],f=i[9],u=i[2],d=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ep.setFromEuler(this),this.setFromQuaternion(ep,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vx=0,tp=new z,fs=new sn,xr=new Je,za=new z,ao=new z,Hx=new z,Gx=new sn,np=new z(1,0,0),rp=new z(0,1,0),ip=new z(0,0,1),sp={type:"added"},Wx={type:"removed"},ds={type:"childadded",child:null},pf={type:"childremoved",child:null},ft=class r extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new z,t=new Hn,n=new sn,i=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new Qe}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(np,e)}rotateY(e){return this.rotateOnAxis(rp,e)}rotateZ(e){return this.rotateOnAxis(ip,e)}translateOnAxis(e,t){return tp.copy(e).applyQuaternion(this.quaternion),this.position.add(tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(np,e)}translateY(e){return this.translateOnAxis(rp,e)}translateZ(e){return this.translateOnAxis(ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?za.copy(e):za.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(ao,za,this.up):xr.lookAt(za,ao,this.up),this.quaternion.setFromRotationMatrix(xr),i&&(xr.extractRotation(i.matrixWorld),fs.setFromRotationMatrix(xr),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sp),ds.child=e,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wx),pf.child=e,this.dispatchEvent(pf),pf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sp),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,Hx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,Gx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),u=o(e.shapes),d=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ft.DEFAULT_UP=new z(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new z,yr=new z,mf=new z,_r=new z,hs=new z,ps=new z,op=new z,gf=new z,xf=new z,yf=new z,_f=new ht,vf=new ht,Mf=new ht,zr=class r{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Bn.subVectors(e,t),i.cross(Bn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Bn.subVectors(i,t),yr.subVectors(n,t),mf.subVectors(e,t);let o=Bn.dot(Bn),a=Bn.dot(yr),l=Bn.dot(mf),c=yr.dot(yr),f=yr.dot(mf),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,h=(c*l-a*f)*d,g=(o*f-a*l)*d;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,_r)===null?!1:_r.x>=0&&_r.y>=0&&_r.x+_r.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,_r)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,_r.x),l.addScaledVector(o,_r.y),l.addScaledVector(a,_r.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return _f.setScalar(0),vf.setScalar(0),Mf.setScalar(0),_f.fromBufferAttribute(e,t),vf.fromBufferAttribute(e,n),Mf.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(_f,s.x),o.addScaledVector(vf,s.y),o.addScaledVector(Mf,s.z),o}static isFrontFacing(e,t,n,i){return Bn.subVectors(n,t),yr.subVectors(e,t),Bn.cross(yr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),yr.subVectors(this.a,this.b),Bn.cross(yr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;hs.subVectors(i,n),ps.subVectors(s,n),gf.subVectors(e,n);let l=hs.dot(gf),c=ps.dot(gf);if(l<=0&&c<=0)return t.copy(n);xf.subVectors(e,i);let f=hs.dot(xf),u=ps.dot(xf);if(f>=0&&u<=f)return t.copy(i);let d=l*u-f*c;if(d<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(hs,o);yf.subVectors(e,s);let h=hs.dot(yf),g=ps.dot(yf);if(g>=0&&h<=g)return t.copy(s);let x=h*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ps,a);let m=f*g-h*u;if(m<=0&&u-f>=0&&h-g>=0)return op.subVectors(s,i),a=(u-f)/(u-f+(h-g)),t.copy(i).addScaledVector(op,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(hs,o).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Br={h:0,s:0,l:0},Va={h:0,s:0,l:0};function Sf(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=fd(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Sf(o,s,e+1/3),this.g=Sf(o,s,e),this.b=Sf(o,s,e-1/3)}return at.colorSpaceToWorking(this,i),this}setStyle(e,t=kt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=Em[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return at.workingToColorSpace(en.copy(this),e),Math.round(nt(en.r*255,0,255))*65536+Math.round(nt(en.g*255,0,255))*256+Math.round(nt(en.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(en.copy(this),t);let n=en.r,i=en.g,s=en.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=kt){at.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,i=en.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Br),this.setHSL(Br.h+e,Br.s+t,Br.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Br),e.getHSL(Va);let n=go(Br.h,Va.h,t),i=go(Br.s,Va.s,t),s=go(Br.l,Va.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Be;Be.NAMES=Em;var qx=0,dn=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=pi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ll&&(n.blendSrc=this.blendSrc),this.blendDst!==cl&&(n.blendDst=this.blendDst),this.blendEquation!==Vr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mt=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=$f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new z,Ha=new Te,Xx=0,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ul,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ul&&(e.usage=this.usage),e}};var wo=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var To=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yx=0,Cn=new Je,bf=new ft,ms=new z,_n=new Pt,lo=new Pt,Xt=new z,Tt=class r extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hd(e)?To:wo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return bf.lookAt(e),bf.updateMatrix(),this.applyMatrix4(bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(_n.min,lo.min),_n.expandByPoint(Xt),Xt.addVectors(_n.max,lo.max),_n.expandByPoint(Xt)):(_n.expandByPoint(lo.min),_n.expandByPoint(lo.max))}_n.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Xt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Xt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Xt.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(e,c),Xt.add(ms)),i=Math.max(i,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let O=0;O<n.count;O++)a[O]=new z,l[O]=new z;let c=new z,f=new z,u=new z,d=new Te,h=new Te,g=new Te,x=new z,m=new z;function p(O,M,A){c.fromBufferAttribute(n,O),f.fromBufferAttribute(n,M),u.fromBufferAttribute(n,A),d.fromBufferAttribute(s,O),h.fromBufferAttribute(s,M),g.fromBufferAttribute(s,A),f.sub(c),u.sub(c),h.sub(d),g.sub(d);let N=1/(h.x*g.y-g.x*h.y);isFinite(N)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(u,-h.y).multiplyScalar(N),m.copy(u).multiplyScalar(h.x).addScaledVector(f,-g.x).multiplyScalar(N),a[O].add(x),a[M].add(x),a[A].add(x),l[O].add(m),l[M].add(m),l[A].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let O=0,M=S.length;O<M;++O){let A=S[O],N=A.start,F=A.count;for(let C=N,k=N+F;C<k;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new z,_=new z,P=new z,E=new z;function D(O){P.fromBufferAttribute(i,O),E.copy(P);let M=a[O];y.copy(M),y.sub(P.multiplyScalar(P.dot(M))).normalize(),_.crossVectors(E,M);let N=_.dot(l[O])<0?-1:1;o.setXYZW(O,y.x,y.y,y.z,N)}for(let O=0,M=S.length;O<M;++O){let A=S[O],N=A.start,F=A.count;for(let C=N,k=N+F;C<k;C+=3)D(e.getX(C+0)),D(e.getX(C+1)),D(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new z,s=new z,o=new z,a=new z,l=new z,c=new z,f=new z,u=new z;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),f.subVectors(o,s),u.subVectors(i,s),f.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,s),u.subVectors(i,s),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,u=a.normalized,d=new c.constructor(l.length*f),h=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?h=l[x]*a.data.stride+a.offset:h=l[x]*f;for(let p=0;p<f;p++)d[g++]=c[h++]}return new Ft(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let f=0,u=c.length;f<u;f++){let d=c[f],h=e(d,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){let h=c[u];f.push(h.toJSON(e.data))}f.length>0&&(i[l]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],u=s[c];for(let d=0,h=u.length;d<h;d++)f.push(u[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ap=new Je,li=new _i,Ga=new fn,lp=new z,Wa=new z,qa=new z,Xa=new z,wf=new z,Ya=new z,cp=new z,ja=new z,rt=class extends ft{constructor(e=new Tt,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Ya.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=a[l],u=s[l];f!==0&&(wf.fromBufferAttribute(u,e),o?Ya.addScaledVector(wf,f):Ya.addScaledVector(wf.sub(t),f))}t.add(Ya)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),li.copy(e.ray).recast(e.near),!(Ga.containsPoint(li.origin)===!1&&(li.intersectSphere(Ga,lp)===null||li.origin.distanceToSquared(lp)>(e.far-e.near)**2))&&(ap.copy(s).invert(),li.copy(e.ray).applyMatrix4(ap),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,h.start),y=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let _=S,P=y;_<P;_+=3){let E=a.getX(_),D=a.getX(_+1),O=a.getX(_+2);i=Ka(this,p,e,n,c,f,u,E,D,O),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);i=Ka(this,o,e,n,c,f,u,S,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,h.start),y=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let _=S,P=y;_<P;_+=3){let E=_,D=_+1,O=_+2;i=Ka(this,p,e,n,c,f,u,E,D,O),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let S=m,y=m+1,_=m+2;i=Ka(this,o,e,n,c,f,u,S,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function jx(r,e,t,n,i,s,o,a){let l;if(e.side===Gt?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Vn,a),l===null)return null;ja.copy(a),ja.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(ja);return c<t.near||c>t.far?null:{distance:c,point:ja.clone(),object:r}}function Ka(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Wa),r.getVertexPosition(l,qa),r.getVertexPosition(c,Xa);let f=jx(r,e,t,n,Wa,qa,Xa,cp);if(f){let u=new z;zr.getBarycoord(cp,Wa,qa,Xa,u),i&&(f.uv=zr.getInterpolatedAttribute(i,a,l,c,u,new Te)),s&&(f.uv1=zr.getInterpolatedAttribute(s,a,l,c,u,new Te)),o&&(f.normal=zr.getInterpolatedAttribute(o,a,l,c,u,new z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};zr.getNormal(Wa,qa,Xa,d.normal),f.face=d,f.barycoord=u}return f}var Hr=class r extends Tt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],f=[],u=[],d=0,h=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(u,2));function g(x,m,p,S,y,_,P,E,D,O,M){let A=_/D,N=P/O,F=_/2,C=P/2,k=E/2,G=D+1,w=O+1,B=0,R=0,W=new z;for(let Y=0;Y<w;Y++){let Q=Y*N-C;for(let ie=0;ie<G;ie++){let ce=ie*A-F;W[x]=ce*S,W[m]=Q*y,W[p]=k,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=E>0?1:-1,f.push(W.x,W.y,W.z),u.push(ie/D),u.push(1-Y/O),B+=1}}for(let Y=0;Y<O;Y++)for(let Q=0;Q<D;Q++){let ie=d+Q+G*Y,ce=d+Q+G*(Y+1),ye=d+(Q+1)+G*(Y+1),pe=d+(Q+1)+G*Y;l.push(ie,ce,pe),l.push(ce,ye,pe),R+=6}a.addGroup(h,R,M),h+=R,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Di(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function tn(r){let e={};for(let t=0;t<r.length;t++){let n=Di(r[t]);for(let i in n)e[i]=n[i]}return e}function Kx(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function pd(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Cm={clone:Di,merge:tn},Zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zx,this.fragmentShader=Jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Di(e.uniforms),this.uniformsGroups=Kx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ao=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},kr=new z,up=new Te,fp=new Te,Et=class extends Ao{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yi*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kr.x,kr.y).multiplyScalar(-e/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kr.x,kr.y).multiplyScalar(-e/kr.z)}getViewSize(e,t){return this.getViewBounds(e,up,fp),t.subVectors(fp,up)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gs=-90,xs=1,pl=class extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Et(gs,xs,e,t);i.layers=this.layers,this.add(i);let s=new Et(gs,xs,e,t);s.layers=this.layers,this.add(s);let o=new Et(gs,xs,e,t);o.layers=this.layers,this.add(o);let a=new Et(gs,xs,e,t);a.layers=this.layers,this.add(a);let l=new Et(gs,xs,e,t);l.layers=this.layers,this.add(l);let c=new Et(gs,xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,f),e.setRenderTarget(u,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Eo=class extends Yt{constructor(e=[],t=Pi,n,i,s,o,a,l,c,f){super(e,t,n,i,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Eo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Hr(5,5,5),s=new jt({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Er});s.uniforms.tEquirect.value=t;let o=new rt(i,s),a=t.minFilter;return t.minFilter===qn&&(t.minFilter=on),new pl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Vt=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},$x={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($x)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vi=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Mi=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gn=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Es=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ul,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new z,Cs=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var dp=new z,hp=new ht,pp=new ht,Qx=new z,mp=new Je,Za=new z,Tf=new fn,gp=new Je,Af=new _i,Co=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ff,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingSphere.expandByPoint(Za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tf.copy(this.boundingSphere),Tf.applyMatrix4(i),e.ray.intersectsSphere(Tf)!==!1&&(gp.copy(i).invert(),Af.copy(e.ray).applyMatrix4(gp),!(this.boundingBox!==null&&Af.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Af)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ff?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===um?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;hp.fromBufferAttribute(i.attributes.skinIndex,e),pp.fromBufferAttribute(i.attributes.skinWeight,e),dp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=pp.getComponent(s);if(o!==0){let a=hp.getComponent(s);mp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Qx.copy(dp).applyMatrix4(mp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Rs=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ro=class extends Yt{constructor(e=null,t=1,n=1,i,s,o,a,l,c=Zt,f=Zt,u,d){super(null,o,a,l,c,f,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xp=new Je,e0=new Je,Po=class r{constructor(e=[],t=[]){this.uuid=Rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:e0;xp.multiplyMatrices(a,t[s]),xp.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ro(t,e,e,Sn,Pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Rs),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Gr=class extends Ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ys=new Je,yp=new Je,Ja=[],_p=new Pt,t0=new Je,co=new rt,uo=new fn,Io=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,t0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),_p.copy(e.boundingBox).applyMatrix4(ys),this.boundingBox.union(_p)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),uo.copy(e.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),e.ray.intersectsSphere(uo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ys),yp.multiplyMatrices(n,ys),co.matrixWorld=yp,co.raycast(e,Ja);for(let o=0,a=Ja.length;o<a;o++){let l=Ja[o];l.instanceId=s,l.object=this,t.push(l)}Ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ro(new Float32Array(i*this.count),i,this.count,jl,Pn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ef=new z,n0=new z,r0=new Qe,$n=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ef.subVectors(n,t).cross(n0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ef),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||r0.getNormalMatrix(e),i=this.coplanarPoint(Ef).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ci=new fn,i0=new Te(.5,.5),$a=new z,Ps=class{constructor(e=new $n,t=new $n,n=new $n,i=new $n,s=new $n,o=new $n){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],u=s[5],d=s[6],h=s[7],g=s[8],x=s[9],m=s[10],p=s[11],S=s[12],y=s[13],_=s[14],P=s[15];if(i[0].setComponents(c-o,h-f,p-g,P-S).normalize(),i[1].setComponents(c+o,h+f,p+g,P+S).normalize(),i[2].setComponents(c+a,h+u,p+x,P+y).normalize(),i[3].setComponents(c-a,h-u,p-x,P-y).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,h-d,p-m,P-_).normalize();else if(i[4].setComponents(c-l,h-d,p-m,P-_).normalize(),t===zn)i[5].setComponents(c+l,h+d,p+m,P+_).normalize();else if(t===Mo)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);let t=i0.distanceTo(e.center);return ci.radius=.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if($a.x=i.normal.x>0?e.max.x:e.min.x,$a.y=i.normal.y>0?e.max.y:e.min.y,$a.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Is=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new z,xl=new z,vp=new Je,fo=new _i,Qa=new fn,Cf=new z,Mp=new z,Si=class extends ft{constructor(e=new Tt,t=new Is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)gl.fromBufferAttribute(t,i-1),xl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=gl.distanceTo(xl);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(i),Qa.radius+=s,e.ray.intersectsSphere(Qa)===!1)return;vp.copy(i).invert(),fo.copy(e.ray).applyMatrix4(vp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let h=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=h,m=g-1;x<m;x+=c){let p=f.getX(x),S=f.getX(x+1),y=el(this,e,fo,l,p,S,x);y&&t.push(y)}if(this.isLineLoop){let x=f.getX(g-1),m=f.getX(h),p=el(this,e,fo,l,x,m,g-1);p&&t.push(p)}}else{let h=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=h,m=g-1;x<m;x+=c){let p=el(this,e,fo,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=el(this,e,fo,l,g-1,h,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function el(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(gl.fromBufferAttribute(a,i),xl.fromBufferAttribute(a,s),t.distanceSqToSegment(gl,xl,Cf,Mp)>n)return;Cf.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Cf);if(!(c<e.near||c>e.far))return{distance:c,point:Mp.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Sp=new z,bp=new z,Lo=class extends Si{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Sp.fromBufferAttribute(t,i),bp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Sp.distanceTo(bp);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Do=class extends Si{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wr=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wp=new Je,Of=new _i,tl=new fn,nl=new z,bi=class extends ft{constructor(e=new Tt,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(i),tl.radius+=s,e.ray.intersectsSphere(tl)===!1)return;wp.copy(i).invert(),Of.copy(e.ray).applyMatrix4(wp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=d,x=h;g<x;g++){let m=c.getX(g);nl.fromBufferAttribute(u,m),Tp(nl,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let g=d,x=h;g<x;g++)nl.fromBufferAttribute(u,g),Tp(nl,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Tp(r,e,t,n,i,s,o){let a=Of.distanceSqToPoint(r);if(a<t){let l=new z;Of.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Uo=class extends Yt{constructor(e,t,n=Yr,i,s,o,a=Zt,l=Zt,c,f=Ss,u=1){if(f!==Ss&&f!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fo=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ls=class r extends Tt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new z,f=new Te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let h=n+u/t*i;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qr=class r extends Tt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let f=[],u=[],d=[],h=[],g=0,x=[],m=n/2,p=0;S(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(h,2));function S(){let _=new z,P=new z,E=0,D=(t-e)/n;for(let O=0;O<=s;O++){let M=[],A=O/s,N=A*(t-e)+e;for(let F=0;F<=i;F++){let C=F/i,k=C*l+a,G=Math.sin(k),w=Math.cos(k);P.x=N*G,P.y=-A*n+m,P.z=N*w,u.push(P.x,P.y,P.z),_.set(G,D,w).normalize(),d.push(_.x,_.y,_.z),h.push(C,1-A),M.push(g++)}x.push(M)}for(let O=0;O<i;O++)for(let M=0;M<s;M++){let A=x[M][O],N=x[M+1][O],F=x[M+1][O+1],C=x[M][O+1];(e>0||M!==0)&&(f.push(A,N,C),E+=3),(t>0||M!==s-1)&&(f.push(N,F,C),E+=3)}c.addGroup(p,E,0),p+=E}function y(_){let P=g,E=new Te,D=new z,O=0,M=_===!0?e:t,A=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*A,0),d.push(0,A,0),h.push(.5,.5),g++;let N=g;for(let F=0;F<=i;F++){let k=F/i*l+a,G=Math.cos(k),w=Math.sin(k);D.x=M*w,D.y=m*A,D.z=M*G,u.push(D.x,D.y,D.z),d.push(0,A,0),E.x=G*.5+.5,E.y=w*.5*A+.5,h.push(E.x,E.y),g++}for(let F=0;F<i;F++){let C=P+F,k=N+F;_===!0?f.push(k,k+1,C):f.push(k+1,k,C),O+=3}c.addGroup(p,O,_===!0?1:2),p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},No=class r extends qr{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yl=class r extends Tt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),c(n),f(),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(s.slice(),3)),this.setAttribute("uv",new lt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let y=new z,_=new z,P=new z;for(let E=0;E<t.length;E+=3)h(t[E+0],y),h(t[E+1],_),h(t[E+2],P),l(y,_,P,S)}function l(S,y,_,P){let E=P+1,D=[];for(let O=0;O<=E;O++){D[O]=[];let M=S.clone().lerp(_,O/E),A=y.clone().lerp(_,O/E),N=E-O;for(let F=0;F<=N;F++)F===0&&O===E?D[O][F]=M:D[O][F]=M.clone().lerp(A,F/N)}for(let O=0;O<E;O++)for(let M=0;M<2*(E-O)-1;M++){let A=Math.floor(M/2);M%2===0?(d(D[O][A+1]),d(D[O+1][A]),d(D[O][A])):(d(D[O][A+1]),d(D[O+1][A+1]),d(D[O+1][A]))}}function c(S){let y=new z;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(S),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function f(){let S=new z;for(let y=0;y<s.length;y+=3){S.x=s[y+0],S.y=s[y+1],S.z=s[y+2];let _=m(S)/2/Math.PI+.5,P=p(S)/Math.PI+.5;o.push(_,1-P)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let y=o[S+0],_=o[S+2],P=o[S+4],E=Math.max(y,_,P),D=Math.min(y,_,P);E>.9&&D<.1&&(y<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),P<.2&&(o[S+4]+=1))}}function d(S){s.push(S.x,S.y,S.z)}function h(S,y){let _=S*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){let S=new z,y=new z,_=new z,P=new z,E=new Te,D=new Te,O=new Te;for(let M=0,A=0;M<s.length;M+=9,A+=6){S.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),E.set(o[A+0],o[A+1]),D.set(o[A+2],o[A+3]),O.set(o[A+4],o[A+5]),P.copy(S).add(y).add(_).divideScalar(3);let N=m(P);x(E,A+0,S,N),x(D,A+2,y,N),x(O,A+4,_,N)}}function x(S,y,_,P){P<0&&S.x===1&&(o[y]=S.x-1),_.x===0&&_.z===0&&(o[y]=P/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let f=n[i],d=n[i+1]-f,h=(o-f)/d;return(i+h)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new Te:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,i=[],s=[],o=[],a=new z,l=new Je;for(let h=0;h<=e;h++){let g=h/e;i[h]=this.getTangentAt(g,new z)}s[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,f=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nt(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(nt(s[0].dot(s[e]),-1,1));h/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],h*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ds=class extends vn{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*f-h*u+this.aX,c=d*u+h*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_l=class extends Ds{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function md(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,f,u){let d=(o-s)/c-(a-s)/(c+f)+(a-o)/f,h=(a-o)/f-(l-o)/(f+u)+(l-a)/u;d*=f,h*=f,i(o,a,d,h)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var rl=new z,Rf=new md,Pf=new md,If=new md,vl=class extends vn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,f;this.closed||a>0?c=i[(a-1)%s]:(rl.subVectors(i[0],i[1]).add(i[0]),c=rl);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?f=i[(a+2)%s]:(rl.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=rl),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),h),x=Math.pow(u.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(f),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Rf.initNonuniformCatmullRom(c.x,u.x,d.x,f.x,g,x,m),Pf.initNonuniformCatmullRom(c.y,u.y,d.y,f.y,g,x,m),If.initNonuniformCatmullRom(c.z,u.z,d.z,f.z,g,x,m)}else this.curveType==="catmullrom"&&(Rf.initCatmullRom(c.x,u.x,d.x,f.x,this.tension),Pf.initCatmullRom(c.y,u.y,d.y,f.y,this.tension),If.initCatmullRom(c.z,u.z,d.z,f.z,this.tension));return n.set(Rf.calc(l),Pf.calc(l),If.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ap(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function s0(r,e){let t=1-r;return t*t*e}function o0(r,e){return 2*(1-r)*r*e}function a0(r,e){return r*r*e}function xo(r,e,t,n){return s0(r,e)+o0(r,t)+a0(r,n)}function l0(r,e){let t=1-r;return t*t*t*e}function c0(r,e){let t=1-r;return 3*t*t*r*e}function u0(r,e){return 3*(1-r)*r*r*e}function f0(r,e){return r*r*r*e}function yo(r,e,t,n,i){return l0(r,e)+c0(r,t)+u0(r,n)+f0(r,i)}var Oo=class extends vn{constructor(e=new Te,t=new Te,n=new Te,i=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Te){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(yo(e,i.x,s.x,o.x,a.x),yo(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ml=class extends vn{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(yo(e,i.x,s.x,o.x,a.x),yo(e,i.y,s.y,o.y,a.y),yo(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends vn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends vn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends vn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(xo(e,i.x,s.x,o.x),xo(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends vn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(xo(e,i.x,s.x,o.x),xo(e,i.y,s.y,o.y),xo(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],f=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Ap(a,l.x,c.x,f.x,u.x),Ap(a,l.y,c.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Te().fromArray(i))}return this}},Bf=Object.freeze({__proto__:null,ArcCurve:_l,CatmullRomCurve3:vl,CubicBezierCurve:Oo,CubicBezierCurve3:Ml,EllipseCurve:Ds,LineCurve:Bo,LineCurve3:Sl,QuadraticBezierCurve:ko,QuadraticBezierCurve3:bl,SplineCurve:zo}),wl=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Bf[i.type]().fromJSON(i))}return this}},Vo=class extends wl{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bo(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ko(this.currentPoint.clone(),new Te(e,t),new Te(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new Oo(this.currentPoint.clone(),new Te(e,t),new Te(n,i),new Te(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new zo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new Ds(e,t,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Us=class extends Vo{constructor(e){super(e),this.uuid=Rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Vo().fromJSON(i))}return this}};function d0(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Rm(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=x0(r,e,s,t)),r.length>80*t){a=1/0,l=1/0;let f=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let h=r[d],g=r[d+1];h<a&&(a=h),g<l&&(l=g),h>f&&(f=h),g>u&&(u=g)}c=Math.max(f-a,u-l),c=c!==0?32767/c:0}return Ho(s,o,t,a,l,c,0),o}function Rm(r,e,t,n,i){let s;if(i===C0(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=Ep(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Ep(o/n|0,r[o],r[o+1],s);return s&&Fs(s,s.next)&&(Wo(s),s=s.next),s}function wi(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Fs(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Wo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ho(r,e,t,n,i,s,o){if(!r)return;!o&&s&&S0(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?p0(r,n,i,s):h0(r)){e.push(l.i,r.i,c.i),Wo(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=m0(wi(r),e),Ho(r,e,t,n,i,s,2)):o===2&&g0(r,e,t,n,i,s):Ho(wi(r),e,t,n,i,s,1);break}}}function h0(r){let e=r.prev,t=r,n=r.next;if(Ut(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,f=Math.min(i,s,o),u=Math.min(a,l,c),d=Math.max(i,s,o),h=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=f&&g.x<=d&&g.y>=u&&g.y<=h&&po(i,a,s,l,o,c,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function p0(r,e,t,n){let i=r.prev,s=r,o=r.next;if(Ut(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,f=i.y,u=s.y,d=o.y,h=Math.min(a,l,c),g=Math.min(f,u,d),x=Math.max(a,l,c),m=Math.max(f,u,d),p=kf(h,g,e,t,n),S=kf(x,m,e,t,n),y=r.prevZ,_=r.nextZ;for(;y&&y.z>=p&&_&&_.z<=S;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&po(a,f,l,u,c,d,y.x,y.y)&&Ut(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=h&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&po(a,f,l,u,c,d,_.x,_.y)&&Ut(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&po(a,f,l,u,c,d,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=S;){if(_.x>=h&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&po(a,f,l,u,c,d,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function m0(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Fs(n,i)&&Im(n,t,t.next,i)&&Go(n,i)&&Go(i,n)&&(e.push(n.i,t.i,i.i),Wo(t),Wo(t.next),t=r=i),t=t.next}while(t!==r);return wi(t)}function g0(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&T0(o,a)){let l=Lm(o,a);o=wi(o,o.next),l=wi(l,l.next),Ho(o,e,t,n,i,s,0),Ho(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function x0(r,e,t,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=Rm(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(w0(c))}i.sort(y0);for(let s=0;s<i.length;s++)t=_0(i[s],t);return t}function y0(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function _0(r,e){let t=v0(r,e);if(!t)return e;let n=Lm(t,r);return wi(n,n.next),wi(t,t.next)}function v0(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;if(Fs(r,t))return t;do{if(Fs(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pm(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Go(t,r)&&(u<f||u===f&&(t.x>o.x||t.x===o.x&&M0(o,t)))&&(o=t,f=u)}t=t.next}while(t!==a);return o}function M0(r,e){return Ut(r.prev,r,e.prev)<0&&Ut(e.next,r,r.next)<0}function S0(r,e,t,n){let i=r;do i.z===0&&(i.z=kf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,b0(i)}function b0(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function kf(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function w0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Pm(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function po(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&Pm(r,e,t,n,i,s,o,a)}function T0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!A0(r,e)&&(Go(r,e)&&Go(e,r)&&E0(r,e)&&(Ut(r.prev,r,e.prev)||Ut(r,e.prev,e))||Fs(r,e)&&Ut(r.prev,r,r.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Fs(r,e){return r.x===e.x&&r.y===e.y}function Im(r,e,t,n){let i=sl(Ut(r,e,t)),s=sl(Ut(r,e,n)),o=sl(Ut(t,n,r)),a=sl(Ut(t,n,e));return!!(i!==s&&o!==a||i===0&&il(r,t,e)||s===0&&il(r,n,e)||o===0&&il(t,r,n)||a===0&&il(t,e,n))}function il(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function sl(r){return r>0?1:r<0?-1:0}function A0(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Im(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Go(r,e){return Ut(r.prev,r,r.next)<0?Ut(r,e,r.next)>=0&&Ut(r,r.prev,e)>=0:Ut(r,e,r.prev)<0||Ut(r,r.next,e)<0}function E0(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Lm(r,e){let t=zf(r.i,r.x,r.y),n=zf(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ep(r,e,t,n){let i=zf(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Wo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function zf(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C0(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Vf=class{static triangulate(e,t,n=2){return d0(e,t,n)}},hi=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Cp(e),Rp(n,e);let o=e.length;t.forEach(Cp);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Rp(n,t[l]);let a=Vf.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Cp(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Rp(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var qo=class r extends Tt{constructor(e=new Us([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new lt(i,3)),this.setAttribute("uv",new lt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:R0,y,_=!1,P,E,D,O;p&&(y=p.getSpacedPoints(f),_=!0,d=!1,P=p.computeFrenetFrames(f,!1),E=new z,D=new z,O=new z),d||(m=0,h=0,g=0,x=0);let M=a.extractPoints(c),A=M.shape,N=M.holes;if(!hi.isClockWise(A)){A=A.reverse();for(let ae=0,v=N.length;ae<v;ae++){let b=N[ae];hi.isClockWise(b)&&(N[ae]=b.reverse())}}function C(ae){let b=10000000000000001e-36,U=ae[0];for(let V=1;V<=ae.length;V++){let q=V%ae.length,K=ae[q],ge=K.x-U.x,fe=K.y-U.y,I=ge*ge+fe*fe,T=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(U.x),Math.abs(U.y)),j=b*T*T;if(I<=j){ae.splice(q,1),V--;continue}U=K}}C(A),N.forEach(C);let k=N.length,G=A;for(let ae=0;ae<k;ae++){let v=N[ae];A=A.concat(v)}function w(ae,v,b){return v||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(v,b)}let B=A.length;function R(ae,v,b){let U,V,q,K=ae.x-v.x,ge=ae.y-v.y,fe=b.x-ae.x,I=b.y-ae.y,T=K*K+ge*ge,j=K*I-ge*fe;if(Math.abs(j)>Number.EPSILON){let te=Math.sqrt(T),he=Math.sqrt(fe*fe+I*I),oe=v.x-ge/te,Ee=v.y+K/te,we=b.x-I/he,Oe=b.y+fe/he,Ne=((we-oe)*I-(Oe-Ee)*fe)/(K*I-ge*fe);U=oe+K*Ne-ae.x,V=Ee+ge*Ne-ae.y;let ve=U*U+V*V;if(ve<=2)return new Te(U,V);q=Math.sqrt(ve/2)}else{let te=!1;K>Number.EPSILON?fe>Number.EPSILON&&(te=!0):K<-Number.EPSILON?fe<-Number.EPSILON&&(te=!0):Math.sign(ge)===Math.sign(I)&&(te=!0),te?(U=-ge,V=K,q=Math.sqrt(T)):(U=K,V=ge,q=Math.sqrt(T/2))}return new Te(U/q,V/q)}let W=[];for(let ae=0,v=G.length,b=v-1,U=ae+1;ae<v;ae++,b++,U++)b===v&&(b=0),U===v&&(U=0),W[ae]=R(G[ae],G[b],G[U]);let Y=[],Q,ie=W.concat();for(let ae=0,v=k;ae<v;ae++){let b=N[ae];Q=[];for(let U=0,V=b.length,q=V-1,K=U+1;U<V;U++,q++,K++)q===V&&(q=0),K===V&&(K=0),Q[U]=R(b[U],b[q],b[K]);Y.push(Q),ie=ie.concat(Q)}let ce;if(m===0)ce=hi.triangulateShape(G,N);else{let ae=[],v=[];for(let b=0;b<m;b++){let U=b/m,V=h*Math.cos(U*Math.PI/2),q=g*Math.sin(U*Math.PI/2)+x;for(let K=0,ge=G.length;K<ge;K++){let fe=w(G[K],W[K],q);_e(fe.x,fe.y,-V),U===0&&ae.push(fe)}for(let K=0,ge=k;K<ge;K++){let fe=N[K];Q=Y[K];let I=[];for(let T=0,j=fe.length;T<j;T++){let te=w(fe[T],Q[T],q);_e(te.x,te.y,-V),U===0&&I.push(te)}U===0&&v.push(I)}}ce=hi.triangulateShape(ae,v)}let ye=ce.length,pe=g+x;for(let ae=0;ae<B;ae++){let v=d?w(A[ae],ie[ae],pe):A[ae];_?(D.copy(P.normals[0]).multiplyScalar(v.x),E.copy(P.binormals[0]).multiplyScalar(v.y),O.copy(y[0]).add(D).add(E),_e(O.x,O.y,O.z)):_e(v.x,v.y,0)}for(let ae=1;ae<=f;ae++)for(let v=0;v<B;v++){let b=d?w(A[v],ie[v],pe):A[v];_?(D.copy(P.normals[ae]).multiplyScalar(b.x),E.copy(P.binormals[ae]).multiplyScalar(b.y),O.copy(y[ae]).add(D).add(E),_e(O.x,O.y,O.z)):_e(b.x,b.y,u/f*ae)}for(let ae=m-1;ae>=0;ae--){let v=ae/m,b=h*Math.cos(v*Math.PI/2),U=g*Math.sin(v*Math.PI/2)+x;for(let V=0,q=G.length;V<q;V++){let K=w(G[V],W[V],U);_e(K.x,K.y,u+b)}for(let V=0,q=N.length;V<q;V++){let K=N[V];Q=Y[V];for(let ge=0,fe=K.length;ge<fe;ge++){let I=w(K[ge],Q[ge],U);_?_e(I.x,I.y+y[f-1].y,y[f-1].x+b):_e(I.x,I.y,u+b)}}}ee(),le();function ee(){let ae=i.length/3;if(d){let v=0,b=B*v;for(let U=0;U<ye;U++){let V=ce[U];de(V[2]+b,V[1]+b,V[0]+b)}v=f+m*2,b=B*v;for(let U=0;U<ye;U++){let V=ce[U];de(V[0]+b,V[1]+b,V[2]+b)}}else{for(let v=0;v<ye;v++){let b=ce[v];de(b[2],b[1],b[0])}for(let v=0;v<ye;v++){let b=ce[v];de(b[0]+B*f,b[1]+B*f,b[2]+B*f)}}n.addGroup(ae,i.length/3-ae,0)}function le(){let ae=i.length/3,v=0;me(G,v),v+=G.length;for(let b=0,U=N.length;b<U;b++){let V=N[b];me(V,v),v+=V.length}n.addGroup(ae,i.length/3-ae,1)}function me(ae,v){let b=ae.length;for(;--b>=0;){let U=b,V=b-1;V<0&&(V=ae.length-1);for(let q=0,K=f+m*2;q<K;q++){let ge=B*q,fe=B*(q+1),I=v+U+ge,T=v+V+ge,j=v+V+fe,te=v+U+fe;xe(I,T,j,te)}}}function _e(ae,v,b){l.push(ae),l.push(v),l.push(b)}function de(ae,v,b){ze(ae),ze(v),ze(b);let U=i.length/3,V=S.generateTopUV(n,i,U-3,U-2,U-1);H(V[0]),H(V[1]),H(V[2])}function xe(ae,v,b,U){ze(ae),ze(v),ze(U),ze(v),ze(b),ze(U);let V=i.length/3,q=S.generateSideWallUV(n,i,V-6,V-3,V-2,V-1);H(q[0]),H(q[1]),H(q[3]),H(q[1]),H(q[2]),H(q[3])}function ze(ae){i.push(l[ae*3+0]),i.push(l[ae*3+1]),i.push(l[ae*3+2])}function H(ae){s.push(ae.x),s.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return P0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Bf[i.type]().fromJSON(i)),new r(n,e.options)}},R0={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],f=e[i*3+1];return[new Te(s,o),new Te(a,l),new Te(c,f)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],f=e[n*3+1],u=e[n*3+2],d=e[i*3],h=e[i*3+1],g=e[i*3+2],x=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-u),new Te(d,1-g),new Te(x,1-p)]:[new Te(a,1-l),new Te(f,1-u),new Te(h,1-g),new Te(m,1-p)]}};function P0(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Xo=class r extends yl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Mn=class r extends Tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,f=l+1,u=e/a,d=t/l,h=[],g=[],x=[],m=[];for(let p=0;p<f;p++){let S=p*d-o;for(let y=0;y<c;y++){let _=y*u-s;g.push(_,-S,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let y=S+c*p,_=S+c*(p+1),P=S+1+c*(p+1),E=S+1+c*p;h.push(y,_,E),h.push(_,P,E)}this.setIndex(h),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var ir=class r extends Tt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],u=new z,d=new z,h=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let S=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let P=0;P<=t;P++){let E=P/t;u.x=-e*Math.cos(i+E*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+E*s)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+_,1-y),S.push(c++)}f.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let y=f[p][S+1],_=f[p][S],P=f[p+1][S],E=f[p+1][S+1];(p!==0||o>0)&&h.push(y,_,E),(p!==n-1||l<Math.PI)&&h.push(_,P,E)}this.setIndex(h),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xr=class r extends Tt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],f=new z,u=new z,d=new z;for(let h=0;h<=n;h++)for(let g=0;g<=i;g++){let x=g/i*s,m=h/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),d.subVectors(u,f).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=i;g++){let x=(i+1)*h+g-1,m=(i+1)*(h-1)+g-1,p=(i+1)*(h-1)+g,S=(i+1)*h+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ht=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ld,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hn=class extends Ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Tl=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Al=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ol(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function I0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function L0(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Pp(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function Dm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var Sr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{r:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},El=class extends Sr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fi,endingEnd:fi}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case di:s=e,a=2*t-n;break;case _o:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case di:o=e,l=2*n-t;break;case _o:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-h)*m+(1.5+h)*x+.5*g,_=h*m-h*x;for(let P=0;P!==a;++P)s[P]=p*o[f+P]+S*o[c+P]+y*o[l+P]+_*o[u+P];return s}},Yo=class extends Sr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(n-t)/(i-t),u=1-f;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*f;return s}},Cl=class extends Sr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},pn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ol(t,this.TimeBufferType),this.values=ol(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ol(e.times,Array),values:ol(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new El(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case gi:t=this.InterpolantFactoryMethodDiscrete;break;case xi:t=this.InterpolantFactoryMethodLinear;break;case al:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gi;case this.InterpolantFactoryMethodLinear:return xi;case this.InterpolantFactoryMethodSmooth:return al}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&I0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===al,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,h=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[h+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let h=0;h!==n;++h)t[d+h]=t[u+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=xi;var br=class extends pn{constructor(e,t,n){super(e,t,n)}};br.prototype.ValueTypeName="bool";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=gi;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};jo.prototype.ValueTypeName="color";var sr=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};sr.prototype.ValueTypeName="number";var Rl=class extends Sr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let f=c+a;c!==f;c+=4)sn.slerpFlat(s,0,o,c-a,o,c,l);return s}},or=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};or.prototype.ValueTypeName="quaternion";or.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends pn{constructor(e,t,n){super(e,t,n)}};wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=gi;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};ar.prototype.ValueTypeName="vector";var Ti=class{constructor(e="",t=-1,n=[],i=Ac){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Rn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(U0(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(pn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let f=L0(l);l=Pp(l,1,f),c=Pp(c,1,f),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new sr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],f=c.name.match(s);if(f&&f.length>1){let u=f[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,h,g,x){if(h.length!==0){let m=[],p=[];Dm(h,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let h={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)h[d[g].morphTargets[x]]=-1;for(let x in h){let m=[],p=[];for(let S=0;S!==d[g].morphTargets.length;++S){let y=d[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new sr(".morphTargetInfluence["+x+"]",m,p))}l=h.length*o}else{let h=".bones["+t[u].name+"]";n(ar,h+".position",d,"pos",i),n(or,h+".quaternion",d,"rot",i),n(ar,h+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function D0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return sr;case"vector":case"vector2":case"vector3":case"vector4":return ar;case"color":return jo;case"quaternion":return or;case"bool":case"boolean":return br;case"string":return wr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function U0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=D0(r.type);if(r.times===void 0){let t=[],n=[];Dm(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var er={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Pl=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,s===!1&&i.onStart!==void 0&&i.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=c.length;u<d;u+=2){let h=c[u],g=c[u+1];if(h.global&&(h.lastIndex=0),h.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Um=new Pl,lr=class{constructor(e){this.manager=e!==void 0?e:Um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr={},Hf=class extends Error{constructor(e,t){super(e),this.response=t}},Ns=class extends lr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=er.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(vr[e]!==void 0){vr[e].push({onLoad:t,onProgress:n,onError:i});return}vr[e]=[],vr[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let f=vr[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=d?parseInt(d):0,g=h!==0,x=0,m=new ReadableStream({start(p){S();function S(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let P=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:h});for(let E=0,D=f.length;E<D;E++){let O=f[E];O.onProgress&&O.onProgress(P)}p.enqueue(_),S()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Hf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(d);return c.arrayBuffer().then(g=>h.decode(g))}}}).then(c=>{er.add(`file:${e}`,c);let f=vr[e];delete vr[e];for(let u=0,d=f.length;u<d;u++){let h=f[u];h.onLoad&&h.onLoad(c)}}).catch(c=>{let f=vr[e];if(f===void 0)throw this.manager.itemError(e),c;delete vr[e];for(let u=0,d=f.length;u<d;u++){let h=f[u];h.onError&&h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _s=new WeakMap,Il=class extends lr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=er.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=_s.get(o);u===void 0&&(u=[],_s.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=bs("img");function l(){f(),t&&t(this);let u=_s.get(this)||[];for(let d=0;d<u.length;d++){let h=u[d];h.onLoad&&h.onLoad(this)}_s.delete(this),s.manager.itemEnd(e)}function c(u){f(),i&&i(u),er.remove(`image:${e}`);let d=_s.get(this)||[];for(let h=0;h<d.length;h++){let g=d[h];g.onError&&g.onError(u)}_s.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),er.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Ai=class extends lr{constructor(e){super(e)}load(e,t,n,i){let s=new Yt,o=new Il(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Ei=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wn=class extends Ei{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lf=new Je,Ip=new z,Lp=new z,Ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ip),Lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lp),t.updateMatrixWorld(),Lf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gf=class extends Ko{constructor(){super(new Et(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=yi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Zo=class extends Ei{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Gf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Dp=new Je,ho=new z,Df=new z,Wf=class extends Ko{constructor(){super(new Et(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ho.setFromMatrixPosition(e.matrixWorld),n.position.copy(ho),Df.copy(n.position),Df.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Df),n.updateMatrixWorld(),i.makeTranslation(-ho.x,-ho.y,-ho.z),Dp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dp,n.coordinateSystem,n.reversedDepth)}},Ci=class extends Ei{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ri=class extends Ao{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qf=class extends Ko{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},an=class extends Ei{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new qf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Tr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Uf=new WeakMap,Jo=class extends lr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=er.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{if(Uf.has(o)===!0)i&&i(Uf.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return er.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Uf.set(l,c),er.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});er.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ll=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Dl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){sn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let o=this._workIndex*s;sn.multiplyQuaternionsFlat(e,o,e,t,e,n),sn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},gd="\\[\\]\\.:\\/",F0=new RegExp("["+gd+"]","g"),xd="[^"+gd+"]",N0="[^"+gd.replace("\\.","")+"]",O0=/((?:WC+[\/:])*)/.source.replace("WC",xd),B0=/(WCOD+)?/.source.replace("WCOD",N0),k0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),V0=new RegExp("^"+O0+B0+k0+z0+"$"),H0=["material","materials","bones","map"],Xf=class{constructor(e,t,n){let i=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(e){let t=V0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);H0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Xf;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ul=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:fi,endingEnd:fi};for(let c=0;c!==o;++c){let f=s[c].createInterpolant(null);a[c]=f,f.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=dm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case pm:for(let f=0,u=l.length;f!==u;++f)l[f].evaluate(o),c[f].accumulateAdditive(a);break;case Ac:default:for(let f=0,u=l.length;f!==u;++f)l[f].evaluate(o),c[f].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,o=n===hm;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===fm){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=di,i.endingEnd=di):(e?i.endingStart=this.zeroSlopeAtStart?di:fi:i.endingStart=_o,t?i.endingEnd=this.zeroSlopeAtEnd?di:fi:i.endingEnd=_o)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},G0=new Float32Array(1),Ar=class extends nr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,f=c[l];f===void 0&&(f={},c[l]=f);for(let u=0;u!==s;++u){let d=i[u],h=d.name,g=f[h];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,h));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new Dl(bt.create(n,h,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,h),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],f=e._byClipCacheIndex;c._byClipCacheIndex=f,l[f]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Yo(new Float32Array(2),new Float32Array(2),1,G0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,o=typeof e=="string"?Ti.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ac),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let f=new Ul(this,o,t,n);return this._bindAction(f,c),this._addInactiveAction(f,a,s),f}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?Ti.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let f=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=f,t[f]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function yd(r,e,t,n){let i=W0(n);switch(t){case id:return r*e;case jl:return r*e/i.components*i.byteLength;case Kl:return r*e/i.components*i.byteLength;case od:return r*e*2/i.components*i.byteLength;case Zl:return r*e*2/i.components*i.byteLength;case sd:return r*e*3/i.components*i.byteLength;case Sn:return r*e*4/i.components*i.byteLength;case Jl:return r*e*4/i.components*i.byteLength;case Qo:case ea:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(r,16)*Math.max(e,8)/4;case $l:case ec:return Math.max(r,8)*Math.max(e,8)/2;case nc:case rc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ic:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case _c:case vc:case Mc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Sc:case bc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case wc:case Tc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W0(r){switch(r){case Xn:case ed:return{byteLength:1,components:1};case Bs:case td:case ks:return{byteLength:2,components:1};case Xl:case Yl:return{byteLength:2,components:4};case Yr:case ql:case Pn:return{byteLength:4,components:1};case nd:case rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ig(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function X0(r){let e=new WeakMap;function t(a,l){let c=a.array,f=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,f),a.onUploadCallback();let h;if(c instanceof Float32Array)h=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=r.SHORT;else if(c instanceof Uint32Array)h=r.UNSIGNED_INT;else if(c instanceof Int32Array)h=r.INT;else if(c instanceof Int8Array)h=r.BYTE;else if(c instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let f=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,f);else{u.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<u.length;h++){let g=u[d],x=u[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let h=0,g=u.length;h<g;h++){let x=u[h];r.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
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
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q0=`#ifdef USE_AOMAP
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
#endif`,ey=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ty=`#ifdef USE_BATCHING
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
#endif`,ny=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ry=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oy=`#ifdef USE_IRIDESCENCE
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
#endif`,ay=`#ifdef USE_BUMPMAP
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
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,py=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,my=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gy=`#define PI 3.141592653589793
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
} // validated`,xy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yy=`vec3 transformedNormal = objectNormal;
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
#endif`,_y=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,My=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,by="gl_FragColor = linearToOutputTexel( gl_FragColor );",wy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ey=`#ifdef USE_ENVMAP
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
#endif`,Cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ry=`#ifdef USE_ENVMAP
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
#endif`,Py=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ly=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uy=`#ifdef USE_GRADIENTMAP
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
}`,Fy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ny=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,By=`uniform bool receiveShadow;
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
#endif`,ky=`#ifdef USE_ENVMAP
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
#endif`,zy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wy=`PhysicalMaterial material;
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
#endif`,qy=`struct PhysicalMaterial {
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
}`,Xy=`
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
#endif`,Yy=`#if defined( RE_IndirectDiffuse )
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
#endif`,jy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$y=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n_=`#if defined( USE_POINTS_UV )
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
#endif`,r_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`#ifdef USE_MORPHTARGETS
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
#endif`,c_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m_=`#ifdef USE_NORMALMAP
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
#endif`,g_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,__=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I_=`float getShadowMask() {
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
}`,L_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,U_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,N_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y_=`uniform sampler2D t2D;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`#include <common>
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
}`,Q_=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`uniform float scale;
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
}`,sv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,uv=`#define MATCAP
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
}`,fv=`#define MATCAP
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
}`,dv=`#define NORMAL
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
}`,hv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,xv=`#define STANDARD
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
}`,yv=`#define TOON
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
}`,_v=`#define TOON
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
}`,vv=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,bv=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Y0,alphahash_pars_fragment:j0,alphamap_fragment:K0,alphamap_pars_fragment:Z0,alphatest_fragment:J0,alphatest_pars_fragment:$0,aomap_fragment:Q0,aomap_pars_fragment:ey,batching_pars_vertex:ty,batching_vertex:ny,begin_vertex:ry,beginnormal_vertex:iy,bsdfs:sy,iridescence_fragment:oy,bumpmap_pars_fragment:ay,clipping_planes_fragment:ly,clipping_planes_pars_fragment:cy,clipping_planes_pars_vertex:uy,clipping_planes_vertex:fy,color_fragment:dy,color_pars_fragment:hy,color_pars_vertex:py,color_vertex:my,common:gy,cube_uv_reflection_fragment:xy,defaultnormal_vertex:yy,displacementmap_pars_vertex:_y,displacementmap_vertex:vy,emissivemap_fragment:My,emissivemap_pars_fragment:Sy,colorspace_fragment:by,colorspace_pars_fragment:wy,envmap_fragment:Ty,envmap_common_pars_fragment:Ay,envmap_pars_fragment:Ey,envmap_pars_vertex:Cy,envmap_physical_pars_fragment:ky,envmap_vertex:Ry,fog_vertex:Py,fog_pars_vertex:Iy,fog_fragment:Ly,fog_pars_fragment:Dy,gradientmap_pars_fragment:Uy,lightmap_pars_fragment:Fy,lights_lambert_fragment:Ny,lights_lambert_pars_fragment:Oy,lights_pars_begin:By,lights_toon_fragment:zy,lights_toon_pars_fragment:Vy,lights_phong_fragment:Hy,lights_phong_pars_fragment:Gy,lights_physical_fragment:Wy,lights_physical_pars_fragment:qy,lights_fragment_begin:Xy,lights_fragment_maps:Yy,lights_fragment_end:jy,logdepthbuf_fragment:Ky,logdepthbuf_pars_fragment:Zy,logdepthbuf_pars_vertex:Jy,logdepthbuf_vertex:$y,map_fragment:Qy,map_pars_fragment:e_,map_particle_fragment:t_,map_particle_pars_fragment:n_,metalnessmap_fragment:r_,metalnessmap_pars_fragment:i_,morphinstance_vertex:s_,morphcolor_vertex:o_,morphnormal_vertex:a_,morphtarget_pars_vertex:l_,morphtarget_vertex:c_,normal_fragment_begin:u_,normal_fragment_maps:f_,normal_pars_fragment:d_,normal_pars_vertex:h_,normal_vertex:p_,normalmap_pars_fragment:m_,clearcoat_normal_fragment_begin:g_,clearcoat_normal_fragment_maps:x_,clearcoat_pars_fragment:y_,iridescence_pars_fragment:__,opaque_fragment:v_,packing:M_,premultiplied_alpha_fragment:S_,project_vertex:b_,dithering_fragment:w_,dithering_pars_fragment:T_,roughnessmap_fragment:A_,roughnessmap_pars_fragment:E_,shadowmap_pars_fragment:C_,shadowmap_pars_vertex:R_,shadowmap_vertex:P_,shadowmask_pars_fragment:I_,skinbase_vertex:L_,skinning_pars_vertex:D_,skinning_vertex:U_,skinnormal_vertex:F_,specularmap_fragment:N_,specularmap_pars_fragment:O_,tonemapping_fragment:B_,tonemapping_pars_fragment:k_,transmission_fragment:z_,transmission_pars_fragment:V_,uv_pars_fragment:H_,uv_pars_vertex:G_,uv_vertex:W_,worldpos_vertex:q_,background_vert:X_,background_frag:Y_,backgroundCube_vert:j_,backgroundCube_frag:K_,cube_vert:Z_,cube_frag:J_,depth_vert:$_,depth_frag:Q_,distanceRGBA_vert:ev,distanceRGBA_frag:tv,equirect_vert:nv,equirect_frag:rv,linedashed_vert:iv,linedashed_frag:sv,meshbasic_vert:ov,meshbasic_frag:av,meshlambert_vert:lv,meshlambert_frag:cv,meshmatcap_vert:uv,meshmatcap_frag:fv,meshnormal_vert:dv,meshnormal_frag:hv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:xv,meshtoon_vert:yv,meshtoon_frag:_v,points_vert:vv,points_frag:Mv,shadow_vert:Sv,shadow_frag:bv,sprite_vert:wv,sprite_frag:Tv},Re={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ur={basic:{uniforms:tn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:tn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Be(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:tn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:tn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:tn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Be(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:tn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:tn([Re.points,Re.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:tn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:tn([Re.common,Re.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:tn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:tn([Re.sprite,Re.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:tn([Re.common,Re.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:tn([Re.lights,Re.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ur.physical={uniforms:tn([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Ec={r:0,b:0,g:0},Ui=new Hn,Av=new Je;function Ev(r,e,t,n,i,s,o){let a=new Be(0),l=s===!0?0:1,c,f,u=null,d=0,h=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,P=g(y);P===null?p(a,l):P&&P.isColor&&(p(P,1),_=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,_){let P=g(_);P&&(P.isCubeTexture||P.mapping===$o)?(f===void 0&&(f=new rt(new Hr(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Di(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,D,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),Ui.copy(_.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),f.material.uniforms.envMap.value=P,f.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(Ui)),f.material.toneMapped=at.getTransfer(P.colorSpace)!==yt,(u!==P||d!==P.version||h!==r.toneMapping)&&(f.material.needsUpdate=!0,u=P,d=P.version,h=r.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new rt(new Mn(2,2),new jt({name:"BackgroundMaterial",uniforms:Di(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=at.getTransfer(P.colorSpace)!==yt,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=P,d=P.version,h=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Ec,pd(r)),n.buffers.color.setClear(Ec.r,Ec.g,Ec.b,_,o)}function S(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:S}}function Cv(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(A,N,F,C,k){let G=!1,w=u(C,F,N);s!==w&&(s=w,c(s.object)),G=h(A,C,F,k),G&&g(A,C,F,k),k!==null&&e.update(k,r.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(A,N,F,C),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return r.createVertexArray()}function c(A){return r.bindVertexArray(A)}function f(A){return r.deleteVertexArray(A)}function u(A,N,F){let C=F.wireframe===!0,k=n[A.id];k===void 0&&(k={},n[A.id]=k);let G=k[N.id];G===void 0&&(G={},k[N.id]=G);let w=G[C];return w===void 0&&(w=d(l()),G[C]=w),w}function d(A){let N=[],F=[],C=[];for(let k=0;k<t;k++)N[k]=0,F[k]=0,C[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:C,object:A,attributes:{},index:null}}function h(A,N,F,C){let k=s.attributes,G=N.attributes,w=0,B=F.getAttributes();for(let R in B)if(B[R].location>=0){let Y=k[R],Q=G[R];if(Q===void 0&&(R==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),R==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor)),Y===void 0||Y.attribute!==Q||Q&&Y.data!==Q.data)return!0;w++}return s.attributesNum!==w||s.index!==C}function g(A,N,F,C){let k={},G=N.attributes,w=0,B=F.getAttributes();for(let R in B)if(B[R].location>=0){let Y=G[R];Y===void 0&&(R==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),R==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor));let Q={};Q.attribute=Y,Y&&Y.data&&(Q.data=Y.data),k[R]=Q,w++}s.attributes=k,s.attributesNum=w,s.index=C}function x(){let A=s.newAttributes;for(let N=0,F=A.length;N<F;N++)A[N]=0}function m(A){p(A,0)}function p(A,N){let F=s.newAttributes,C=s.enabledAttributes,k=s.attributeDivisors;F[A]=1,C[A]===0&&(r.enableVertexAttribArray(A),C[A]=1),k[A]!==N&&(r.vertexAttribDivisor(A,N),k[A]=N)}function S(){let A=s.newAttributes,N=s.enabledAttributes;for(let F=0,C=N.length;F<C;F++)N[F]!==A[F]&&(r.disableVertexAttribArray(F),N[F]=0)}function y(A,N,F,C,k,G,w){w===!0?r.vertexAttribIPointer(A,N,F,k,G):r.vertexAttribPointer(A,N,F,C,k,G)}function _(A,N,F,C){x();let k=C.attributes,G=F.getAttributes(),w=N.defaultAttributeValues;for(let B in G){let R=G[B];if(R.location>=0){let W=k[B];if(W===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(W=A.instanceColor)),W!==void 0){let Y=W.normalized,Q=W.itemSize,ie=e.get(W);if(ie===void 0)continue;let ce=ie.buffer,ye=ie.type,pe=ie.bytesPerElement,ee=ye===r.INT||ye===r.UNSIGNED_INT||W.gpuType===ql;if(W.isInterleavedBufferAttribute){let le=W.data,me=le.stride,_e=W.offset;if(le.isInstancedInterleavedBuffer){for(let de=0;de<R.locationSize;de++)p(R.location+de,le.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let de=0;de<R.locationSize;de++)m(R.location+de);r.bindBuffer(r.ARRAY_BUFFER,ce);for(let de=0;de<R.locationSize;de++)y(R.location+de,Q/R.locationSize,ye,Y,me*pe,(_e+Q/R.locationSize*de)*pe,ee)}else{if(W.isInstancedBufferAttribute){for(let le=0;le<R.locationSize;le++)p(R.location+le,W.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let le=0;le<R.locationSize;le++)m(R.location+le);r.bindBuffer(r.ARRAY_BUFFER,ce);for(let le=0;le<R.locationSize;le++)y(R.location+le,Q/R.locationSize,ye,Y,Q*pe,Q/R.locationSize*le*pe,ee)}}else if(w!==void 0){let Y=w[B];if(Y!==void 0)switch(Y.length){case 2:r.vertexAttrib2fv(R.location,Y);break;case 3:r.vertexAttrib3fv(R.location,Y);break;case 4:r.vertexAttrib4fv(R.location,Y);break;default:r.vertexAttrib1fv(R.location,Y)}}}}S()}function P(){O();for(let A in n){let N=n[A];for(let F in N){let C=N[F];for(let k in C)f(C[k].object),delete C[k];delete N[F]}delete n[A]}}function E(A){if(n[A.id]===void 0)return;let N=n[A.id];for(let F in N){let C=N[F];for(let k in C)f(C[k].object),delete C[k];delete N[F]}delete n[A.id]}function D(A){for(let N in n){let F=n[N];if(F[A.id]===void 0)continue;let C=F[A.id];for(let k in C)f(C[k].object),delete C[k];delete F[A.id]}}function O(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:O,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Rv(r,e,t){let n;function i(c){n=c}function s(c,f){r.drawArrays(n,c,f),t.update(f,n,1)}function o(c,f,u){u!==0&&(r.drawArraysInstanced(n,c,f,u),t.update(f,n,u))}function a(c,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,u);let h=0;for(let g=0;g<u;g++)h+=f[g];t.update(h,n,1)}function l(c,f,u,d){if(u===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],f[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,f,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=f[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Pv(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(D){return!(D!==Sn&&n.convert(D)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let O=D===ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Xn&&n.convert(D)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Pn&&!O)}function l(D){if(D==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:P,maxSamples:E}}function Iv(r){let e=this,t=null,n=0,i=!1,s=!1,o=new $n,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||n!==0||i;return i=d,n=u.length,h},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,h){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?f(null):c();else{let S=s?0:n,y=S*4,_=p.clippingState||null;l.value=_,_=f(g,d,y,h);for(let P=0;P!==y;++P)_[P]=t[P];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,d,h,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=h+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=h;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Lv(r){let e=new WeakMap;function t(o,a){return a===Hl?o.mapping=Pi:a===Gl&&(o.mapping=Ii),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Hl||a===Gl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ml(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ws=4,Fm=[.125,.215,.35,.446,.526,.582],Oi=20,_d=new Ri,Nm=new Be,vd=null,Md=0,Sd=0,bd=!1,Ni=(1+Math.sqrt(5))/2,Gs=1/Ni,Om=[new z(-Ni,Gs,0),new z(Ni,Gs,0),new z(-Gs,0,Ni),new z(Gs,0,Ni),new z(0,Ni,-Gs),new z(0,Ni,Gs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Dv=new z,Pc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=Dv}=s;vd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vd,Md,Sd),this._renderer.xr.enabled=bd,e.scissorTest=!1,Cc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pi||e.mapping===Ii?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:ks,format:Sn,colorSpace:Jt,depthBuffer:!1},i=Bm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bm(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uv(s)),this._blurMaterial=Fv(s,e,t)}return i}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,_d)}_sceneToCubeUV(e,t,n,i,s){let l=new Et(90,1,t,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Nm),u.toneMapping=Cr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new mt({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),m=new rt(new Hr,x),p=!1,S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,p=!0):(x.color.copy(Nm),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[y],s.y,s.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[y]));let P=this._cubeSize;Cc(i,_*P,y>2?P:0,P,P),u.setRenderTarget(i),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Pi||e.mapping===Ii;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=km());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Cc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,_d)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Om[(i-s-1)%Om.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new rt(this._lodPlanes[i],c),d=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Oi-1),x=s/g,m=isFinite(s)?1+Math.floor(f*x):Oi;m>Oi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);let p=[],S=0;for(let D=0;D<Oi;++D){let O=D/x,M=Math.exp(-O*O/2);p.push(M),D===0?S+=M:D<m&&(S+=2*M)}for(let D=0;D<p.length;D++)p[D]=p[D]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let _=this._sizeLods[i],P=3*_*(i>y-Ws?i-y+Ws:0),E=4*(this._cubeSize-_);Cc(t,P,E,3*_,2*_),l.setRenderTarget(t),l.render(u,_d)}};function Uv(r){let e=[],t=[],n=[],i=r,s=r-Ws+1+Fm.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Ws?l=Fm[o-r+Ws-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),f=-c,u=1+c,d=[f,f,u,f,u,u,f,f,u,u,f,u],h=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*h),y=new Float32Array(m*g*h),_=new Float32Array(p*g*h);for(let E=0;E<h;E++){let D=E%3*2/3-1,O=E>2?0:-1,M=[D,O,0,D+2/3,O,0,D+2/3,O+1,0,D,O,0,D+2/3,O+1,0,D,O+1,0];S.set(M,x*g*E),y.set(d,m*g*E);let A=[E,E,E,E,E,E];_.set(A,p*g*E)}let P=new Tt;P.setAttribute("position",new Ft(S,x)),P.setAttribute("uv",new Ft(y,m)),P.setAttribute("faceIndex",new Ft(_,p)),e.push(P),i>Ws&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Bm(r,e,t){let n=new rr(r,e,t);return n.texture.mapping=$o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cc(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Fv(r,e,t){let n=new Float32Array(Oi),i=new z(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function km(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function zm(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Dd(){return`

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
	`}function Nv(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Hl||l===Gl,f=l===Pi||l===Ii;if(c||f){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Pc(r)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let h=a.image;return c&&h&&h.height>0||f&&h&&i(h)?(t===null&&(t=new Pc(r)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ov(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ws("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Bv(r,e,t,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let h=s.get(d);h&&(e.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let h in d)e.update(d[h],r.ARRAY_BUFFER)}function c(u){let d=[],h=u.index,g=u.attributes.position,x=0;if(h!==null){let S=h.array;x=h.version;for(let y=0,_=S.length;y<_;y+=3){let P=S[y+0],E=S[y+1],D=S[y+2];d.push(P,E,E,D,D,P)}}else if(g!==void 0){let S=g.array;x=g.version;for(let y=0,_=S.length/3-1;y<_;y+=3){let P=y+0,E=y+1,D=y+2;d.push(P,E,E,D,D,P)}}else return;let m=new(hd(d)?To:wo)(d,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function f(u){let d=s.get(u);if(d){let h=u.index;h!==null&&d.version<h.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:f}}function kv(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*o),t.update(h,n,1)}function c(d,h,g){g!==0&&(r.drawElementsInstanced(n,h,s,d*o,g),t.update(h,n,g))}function f(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,n,1)}function u(d,h,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,h[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=h[S]*x[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function zv(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Vv(r,e,t){let n=new WeakMap,i=new ht;function s(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;h===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,P=1;_>e.maxTextureSize&&(P=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*P*4*u),D=new So(E,_,P,u);D.type=Pn,D.needsUpdate=!0;let O=y*4;for(let A=0;A<u;A++){let N=m[A],F=p[A],C=S[A],k=_*P*4*A;for(let G=0;G<N.count;G++){let w=G*O;h===!0&&(i.fromBufferAttribute(N,G),E[k+w+0]=i.x,E[k+w+1]=i.y,E[k+w+2]=i.z,E[k+w+3]=0),g===!0&&(i.fromBufferAttribute(F,G),E[k+w+4]=i.x,E[k+w+5]=i.y,E[k+w+6]=i.z,E[k+w+7]=0),x===!0&&(i.fromBufferAttribute(C,G),E[k+w+8]=i.x,E[k+w+9]=i.y,E[k+w+10]=i.z,E[k+w+11]=C.itemSize===4?i.w:1)}}d={count:u,texture:D,size:new Te(_,P)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Hv(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,f=l.geometry,u=e.get(l,f);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var sg=new Yt,Vm=new Uo(1,1),og=new So,ag=new hl,lg=new Eo,Hm=[],Gm=[],Wm=new Float32Array(16),qm=new Float32Array(9),Xm=new Float32Array(4);function Xs(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Hm[i];if(s===void 0&&(s=new Float32Array(i),Hm[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Wt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function qt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ic(r,e){let t=Gm[e];t===void 0&&(t=new Int32Array(e),Gm[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Gv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Wv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;r.uniform2fv(this.addr,e),qt(t,e)}}function qv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;r.uniform3fv(this.addr,e),qt(t,e)}}function Xv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;r.uniform4fv(this.addr,e),qt(t,e)}}function Yv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;Xm.set(n),r.uniformMatrix2fv(this.addr,!1,Xm),qt(t,n)}}function jv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;qm.set(n),r.uniformMatrix3fv(this.addr,!1,qm),qt(t,n)}}function Kv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;Wm.set(n),r.uniformMatrix4fv(this.addr,!1,Wm),qt(t,n)}}function Zv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Jv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;r.uniform2iv(this.addr,e),qt(t,e)}}function $v(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;r.uniform3iv(this.addr,e),qt(t,e)}}function Qv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;r.uniform4iv(this.addr,e),qt(t,e)}}function eM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function tM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;r.uniform2uiv(this.addr,e),qt(t,e)}}function nM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;r.uniform3uiv(this.addr,e),qt(t,e)}}function rM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;r.uniform4uiv(this.addr,e),qt(t,e)}}function iM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Vm.compareFunction=cd,s=Vm):s=sg,t.setTexture2D(e||s,i)}function sM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ag,i)}function oM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||lg,i)}function aM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||og,i)}function lM(r){switch(r){case 5126:return Gv;case 35664:return Wv;case 35665:return qv;case 35666:return Xv;case 35674:return Yv;case 35675:return jv;case 35676:return Kv;case 5124:case 35670:return Zv;case 35667:case 35671:return Jv;case 35668:case 35672:return $v;case 35669:case 35673:return Qv;case 5125:return eM;case 36294:return tM;case 36295:return nM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return iM;case 35679:case 36299:case 36307:return sM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return aM}}function cM(r,e){r.uniform1fv(this.addr,e)}function uM(r,e){let t=Xs(e,this.size,2);r.uniform2fv(this.addr,t)}function fM(r,e){let t=Xs(e,this.size,3);r.uniform3fv(this.addr,t)}function dM(r,e){let t=Xs(e,this.size,4);r.uniform4fv(this.addr,t)}function hM(r,e){let t=Xs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function pM(r,e){let t=Xs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function mM(r,e){let t=Xs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function gM(r,e){r.uniform1iv(this.addr,e)}function xM(r,e){r.uniform2iv(this.addr,e)}function yM(r,e){r.uniform3iv(this.addr,e)}function _M(r,e){r.uniform4iv(this.addr,e)}function vM(r,e){r.uniform1uiv(this.addr,e)}function MM(r,e){r.uniform2uiv(this.addr,e)}function SM(r,e){r.uniform3uiv(this.addr,e)}function bM(r,e){r.uniform4uiv(this.addr,e)}function wM(r,e,t){let n=this.cache,i=e.length,s=Ic(t,i);Wt(n,s)||(r.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||sg,s[o])}function TM(r,e,t){let n=this.cache,i=e.length,s=Ic(t,i);Wt(n,s)||(r.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ag,s[o])}function AM(r,e,t){let n=this.cache,i=e.length,s=Ic(t,i);Wt(n,s)||(r.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||lg,s[o])}function EM(r,e,t){let n=this.cache,i=e.length,s=Ic(t,i);Wt(n,s)||(r.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||og,s[o])}function CM(r){switch(r){case 5126:return cM;case 35664:return uM;case 35665:return fM;case 35666:return dM;case 35674:return hM;case 35675:return pM;case 35676:return mM;case 5124:case 35670:return gM;case 35667:case 35671:return xM;case 35668:case 35672:return yM;case 35669:case 35673:return _M;case 5125:return vM;case 36294:return MM;case 36295:return SM;case 36296:return bM;case 35678:case 36198:case 36298:case 36306:case 35682:return wM;case 35679:case 36299:case 36307:return TM;case 35680:case 36300:case 36308:case 36293:return AM;case 36289:case 36303:case 36311:case 36292:return EM}}var Td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lM(t.type)}},Ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=CM(t.type)}},Ed=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},wd=/(\w+)(\])?(\[|\.)?/g;function Ym(r,e){r.seq.push(e),r.map[e.id]=e}function RM(r,e,t){let n=r.name,i=n.length;for(wd.lastIndex=0;;){let s=wd.exec(n),o=wd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ym(t,c===void 0?new Td(a,r,e):new Ad(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new Ed(a),Ym(t,u)),t=u}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);RM(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function jm(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var PM=37297,IM=0;function LM(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Km=new Qe;function DM(r){at._getMatrix(Km,at.workingColorSpace,r);let e=`mat3( ${Km.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(r)){case vo:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Zm(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+LM(r.getShaderSource(e),a)}else return s}function UM(r,e){let t=DM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function FM(r,e){let t;switch(e){case rm:t="Linear";break;case im:t="Reinhard";break;case sm:t="Cineon";break;case om:t="ACESFilmic";break;case lm:t="AgX";break;case cm:t="Neutral";break;case am:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rc=new z;function NM(){at.getLuminanceCoefficients(Rc);let r=Rc.x.toFixed(4),e=Rc.y.toFixed(4),t=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function BM(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kM(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function ia(r){return r!==""}function Jm(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $m(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(r){return r.replace(zM,HM)}var VM=new Map;function HM(r,e){let t=et[e];if(t===void 0){let n=VM.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cd(t)}var GM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qm(r){return r.replace(GM,WM)}function WM(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function eg(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function qM(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===jf?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Np?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===cr&&(e="SHADOWMAP_TYPE_VSM"),e}function XM(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Pi:case Ii:e="ENVMAP_TYPE_CUBE";break;case $o:e="ENVMAP_TYPE_CUBE_UV";break}return e}function YM(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Ii&&(e="ENVMAP_MODE_REFRACTION"),e}function jM(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case $f:e="ENVMAP_BLENDING_MULTIPLY";break;case tm:e="ENVMAP_BLENDING_MIX";break;case nm:e="ENVMAP_BLENDING_ADD";break}return e}function KM(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ZM(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=qM(t),c=XM(t),f=YM(t),u=jM(t),d=KM(t),h=OM(t),g=BM(s),x=i.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ia).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ia).join(`
`),p.length>0&&(p+=`
`)):(m=[eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),p=[eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cr?"#define TONE_MAPPING":"",t.toneMapping!==Cr?et.tonemapping_pars_fragment:"",t.toneMapping!==Cr?FM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,UM("linearToOutputTexel",t.outputColorSpace),NM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ia).join(`
`)),o=Cd(o),o=Jm(o,t),o=$m(o,t),a=Cd(a),a=Jm(a,t),a=$m(a,t),o=Qm(o),a=Qm(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=S+m+o,_=S+p+a,P=jm(i,i.VERTEX_SHADER,y),E=jm(i,i.FRAGMENT_SHADER,_);i.attachShader(x,P),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function D(N){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(x)||"",C=i.getShaderInfoLog(P)||"",k=i.getShaderInfoLog(E)||"",G=F.trim(),w=C.trim(),B=k.trim(),R=!0,W=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(R=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,P,E);else{let Y=Zm(i,P,"vertex"),Q=Zm(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+G+`
`+Y+`
`+Q)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(w===""||B==="")&&(W=!1);W&&(N.diagnostics={runnable:R,programLog:G,vertexShader:{log:w,prefix:m},fragmentShader:{log:B,prefix:p}})}i.deleteShader(P),i.deleteShader(E),O=new qs(i,x),M=kM(i,x)}let O;this.getUniforms=function(){return O===void 0&&D(this),O};let M;this.getAttributes=function(){return M===void 0&&D(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(x,PM)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=IM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}var JM=0,Rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pd(e),t.set(e,n)),n}},Pd=class{constructor(e){this.id=JM++,this.code=e,this.usedTimes=0}};function $M(r,e,t,n,i,s,o){let a=new bo,l=new Rd,c=new Set,f=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,h=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,A,N,F,C){let k=F.fog,G=C.geometry,w=M.isMeshStandardMaterial?F.environment:null,B=(M.isMeshStandardMaterial?t:e).get(M.envMap||w),R=B&&B.mapping===$o?B.image.height:null,W=g[M.type];M.precision!==null&&(h=i.getMaxPrecision(M.precision),h!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));let Y=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Q=Y!==void 0?Y.length:0,ie=0;G.morphAttributes.position!==void 0&&(ie=1),G.morphAttributes.normal!==void 0&&(ie=2),G.morphAttributes.color!==void 0&&(ie=3);let ce,ye,pe,ee;if(W){let ct=ur[W];ce=ct.vertexShader,ye=ct.fragmentShader}else ce=M.vertexShader,ye=M.fragmentShader,l.update(M),pe=l.getVertexShaderID(M),ee=l.getFragmentShaderID(M);let le=r.getRenderTarget(),me=r.state.buffers.depth.getReversed(),_e=C.isInstancedMesh===!0,de=C.isBatchedMesh===!0,xe=!!M.map,ze=!!M.matcap,H=!!B,ae=!!M.aoMap,v=!!M.lightMap,b=!!M.bumpMap,U=!!M.normalMap,V=!!M.displacementMap,q=!!M.emissiveMap,K=!!M.metalnessMap,ge=!!M.roughnessMap,fe=M.anisotropy>0,I=M.clearcoat>0,T=M.dispersion>0,j=M.iridescence>0,te=M.sheen>0,he=M.transmission>0,oe=fe&&!!M.anisotropyMap,Ee=I&&!!M.clearcoatMap,we=I&&!!M.clearcoatNormalMap,Oe=I&&!!M.clearcoatRoughnessMap,Ne=j&&!!M.iridescenceMap,ve=j&&!!M.iridescenceThicknessMap,Pe=te&&!!M.sheenColorMap,qe=te&&!!M.sheenRoughnessMap,De=!!M.specularMap,Ce=!!M.specularColorMap,Ze=!!M.specularIntensityMap,X=he&&!!M.transmissionMap,Se=he&&!!M.thicknessMap,Ae=!!M.gradientMap,Ue=!!M.alphaMap,Me=M.alphaTest>0,ue=!!M.alphaHash,Ie=!!M.extensions,Ve=Cr;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ve=r.toneMapping);let vt={shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:ce,fragmentShader:ye,defines:M.defines,customVertexShaderID:pe,customFragmentShaderID:ee,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:de,batchingColor:de&&C._colorsTexture!==null,instancing:_e,instancingColor:_e&&C.instanceColor!==null,instancingMorph:_e&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?r.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Jt,alphaToCoverage:!!M.alphaToCoverage,map:xe,matcap:ze,envMap:H,envMapMode:H&&B.mapping,envMapCubeUVHeight:R,aoMap:ae,lightMap:v,bumpMap:b,normalMap:U,displacementMap:d&&V,emissiveMap:q,normalMapObjectSpace:U&&M.normalMapType===xm,normalMapTangentSpace:U&&M.normalMapType===ld,metalnessMap:K,roughnessMap:ge,anisotropy:fe,anisotropyMap:oe,clearcoat:I,clearcoatMap:Ee,clearcoatNormalMap:we,clearcoatRoughnessMap:Oe,dispersion:T,iridescence:j,iridescenceMap:Ne,iridescenceThicknessMap:ve,sheen:te,sheenColorMap:Pe,sheenRoughnessMap:qe,specularMap:De,specularColorMap:Ce,specularIntensityMap:Ze,transmission:he,transmissionMap:X,thicknessMap:Se,gradientMap:Ae,opaque:M.transparent===!1&&M.blending===pi&&M.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Me,alphaHash:ue,combine:M.combine,mapUv:xe&&x(M.map.channel),aoMapUv:ae&&x(M.aoMap.channel),lightMapUv:v&&x(M.lightMap.channel),bumpMapUv:b&&x(M.bumpMap.channel),normalMapUv:U&&x(M.normalMap.channel),displacementMapUv:V&&x(M.displacementMap.channel),emissiveMapUv:q&&x(M.emissiveMap.channel),metalnessMapUv:K&&x(M.metalnessMap.channel),roughnessMapUv:ge&&x(M.roughnessMap.channel),anisotropyMapUv:oe&&x(M.anisotropyMap.channel),clearcoatMapUv:Ee&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:we&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(M.sheenRoughnessMap.channel),specularMapUv:De&&x(M.specularMap.channel),specularColorMapUv:Ce&&x(M.specularColorMap.channel),specularIntensityMapUv:Ze&&x(M.specularIntensityMap.channel),transmissionMapUv:X&&x(M.transmissionMap.channel),thicknessMapUv:Se&&x(M.thicknessMap.channel),alphaMapUv:Ue&&x(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(U||fe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!G.attributes.uv&&(xe||Ue),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:C.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ie,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&N.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ve,decodeVideoTexture:xe&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===yt,decodeVideoTextureEmissive:q&&M.emissiveMap.isVideoTexture===!0&&at.getTransfer(M.emissiveMap.colorSpace)===yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Nt,flipSided:M.side===Gt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ie&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&M.extensions.multiDraw===!0||de)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt}function p(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)A.push(N),A.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(S(A,M),y(A,M),A.push(r.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function S(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function y(M,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let A=g[M.type],N;if(A){let F=ur[A];N=Cm.clone(F.uniforms)}else N=M.uniforms;return N}function P(M,A){let N;for(let F=0,C=f.length;F<C;F++){let k=f[F];if(k.cacheKey===A){N=k,++N.usedTimes;break}}return N===void 0&&(N=new ZM(r,A,M,s),f.push(N)),N}function E(M){if(--M.usedTimes===0){let A=f.indexOf(M);f[A]=f[f.length-1],f.pop(),M.destroy()}}function D(M){l.remove(M)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:E,releaseShaderCache:D,programs:f,dispose:O}}function QM(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function eS(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function tg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ng(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,h,g,x,m){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:h,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,h,g,x,m){let p=o(u,d,h,g,x,m);h.transmission>0?n.push(p):h.transparent===!0?i.push(p):t.push(p)}function l(u,d,h,g,x,m){let p=o(u,d,h,g,x,m);h.transmission>0?n.unshift(p):h.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||eS),n.length>1&&n.sort(d||tg),i.length>1&&i.sort(d||tg)}function f(){for(let u=e,d=r.length;u<d;u++){let h=r[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:f,sort:c}}function tS(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new ng,r.set(n,[o])):i>=s.length?(o=new ng,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function nS(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Be};break;case"SpotLight":t={position:new z,direction:new z,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new z,halfWidth:new z,halfHeight:new z};break}return r[e.id]=t,t}}}function rS(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var iS=0;function sS(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function oS(r){let e=new nS,t=rS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let i=new z,s=new Je,o=new Je;function a(c){let f=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let h=0,g=0,x=0,m=0,p=0,S=0,y=0,_=0,P=0,E=0,D=0;c.sort(sS);for(let M=0,A=c.length;M<A;M++){let N=c[M],F=N.color,C=N.intensity,k=N.distance,G=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=F.r*C,u+=F.g*C,d+=F.b*C;else if(N.isLightProbe){for(let w=0;w<9;w++)n.probe[w].addScaledVector(N.sh.coefficients[w],C);D++}else if(N.isDirectionalLight){let w=e.get(N);if(w.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let B=N.shadow,R=t.get(N);R.shadowIntensity=B.intensity,R.shadowBias=B.bias,R.shadowNormalBias=B.normalBias,R.shadowRadius=B.radius,R.shadowMapSize=B.mapSize,n.directionalShadow[h]=R,n.directionalShadowMap[h]=G,n.directionalShadowMatrix[h]=N.shadow.matrix,S++}n.directional[h]=w,h++}else if(N.isSpotLight){let w=e.get(N);w.position.setFromMatrixPosition(N.matrixWorld),w.color.copy(F).multiplyScalar(C),w.distance=k,w.coneCos=Math.cos(N.angle),w.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),w.decay=N.decay,n.spot[x]=w;let B=N.shadow;if(N.map&&(n.spotLightMap[P]=N.map,P++,B.updateMatrices(N),N.castShadow&&E++),n.spotLightMatrix[x]=B.matrix,N.castShadow){let R=t.get(N);R.shadowIntensity=B.intensity,R.shadowBias=B.bias,R.shadowNormalBias=B.normalBias,R.shadowRadius=B.radius,R.shadowMapSize=B.mapSize,n.spotShadow[x]=R,n.spotShadowMap[x]=G,_++}x++}else if(N.isRectAreaLight){let w=e.get(N);w.color.copy(F).multiplyScalar(C),w.halfWidth.set(N.width*.5,0,0),w.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=w,m++}else if(N.isPointLight){let w=e.get(N);if(w.color.copy(N.color).multiplyScalar(N.intensity),w.distance=N.distance,w.decay=N.decay,N.castShadow){let B=N.shadow,R=t.get(N);R.shadowIntensity=B.intensity,R.shadowBias=B.bias,R.shadowNormalBias=B.normalBias,R.shadowRadius=B.radius,R.shadowMapSize=B.mapSize,R.shadowCameraNear=B.camera.near,R.shadowCameraFar=B.camera.far,n.pointShadow[g]=R,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=N.shadow.matrix,y++}n.point[g]=w,g++}else if(N.isHemisphereLight){let w=e.get(N);w.skyColor.copy(N.color).multiplyScalar(C),w.groundColor.copy(N.groundColor).multiplyScalar(C),n.hemi[p]=w,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;let O=n.hash;(O.directionalLength!==h||O.pointLength!==g||O.spotLength!==x||O.rectAreaLength!==m||O.hemiLength!==p||O.numDirectionalShadows!==S||O.numPointShadows!==y||O.numSpotShadows!==_||O.numSpotMaps!==P||O.numLightProbes!==D)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=D,O.directionalLength=h,O.pointLength=g,O.spotLength=x,O.rectAreaLength=m,O.hemiLength=p,O.numDirectionalShadows=S,O.numPointShadows=y,O.numSpotShadows=_,O.numSpotMaps=P,O.numLightProbes=D,n.version=iS++)}function l(c,f){let u=0,d=0,h=0,g=0,x=0,m=f.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[h];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),h++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function rg(r){let e=new oS(r),t=[],n=[];function i(f){c.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function aS(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new rg(r),e.set(i,[a])):s>=o.length?(a=new rg(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var lS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cS=`uniform sampler2D shadow_pass;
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
}`;function uS(r,e,t){let n=new Ps,i=new Te,s=new Te,o=new ht,a=new Tl({depthPacking:gm}),l=new Al,c={},f=t.maxTextureSize,u={[Vn]:Gt,[Gt]:Vn,[Nt]:Nt},d=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:lS,fragmentShader:cS}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jf;let p=this.type;this.render=function(E,D,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=r.getRenderTarget(),A=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Er),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let C=p!==cr&&this.type===cr,k=p===cr&&this.type!==cr;for(let G=0,w=E.length;G<w;G++){let B=E[G],R=B.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;i.copy(R.mapSize);let W=R.getFrameExtents();if(i.multiply(W),s.copy(R.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/W.x),i.x=s.x*W.x,R.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/W.y),i.y=s.y*W.y,R.mapSize.y=s.y)),R.map===null||C===!0||k===!0){let Q=this.type!==cr?{minFilter:Zt,magFilter:Zt}:{};R.map!==null&&R.map.dispose(),R.map=new rr(i.x,i.y,Q),R.map.texture.name=B.name+".shadowMap",R.camera.updateProjectionMatrix()}r.setRenderTarget(R.map),r.clear();let Y=R.getViewportCount();for(let Q=0;Q<Y;Q++){let ie=R.getViewport(Q);o.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),F.viewport(o),R.updateMatrices(B,Q),n=R.getFrustum(),_(D,O,R.camera,B,this.type)}R.isPointLightShadow!==!0&&this.type===cr&&S(R,O),R.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,A,N)};function S(E,D){let O=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new rr(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(D,null,O,d,x,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(D,null,O,h,x,null)}function y(E,D,O,M){let A=null,N=O.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)A=N;else if(A=O.isPointLight===!0?l:a,r.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let F=A.uuid,C=D.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let G=k[C];G===void 0&&(G=A.clone(),k[C]=G,D.addEventListener("dispose",P)),A=G}if(A.visible=D.visible,A.wireframe=D.wireframe,M===cr?A.side=D.shadowSide!==null?D.shadowSide:D.side:A.side=D.shadowSide!==null?D.shadowSide:u[D.side],A.alphaMap=D.alphaMap,A.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,A.map=D.map,A.clipShadows=D.clipShadows,A.clippingPlanes=D.clippingPlanes,A.clipIntersection=D.clipIntersection,A.displacementMap=D.displacementMap,A.displacementScale=D.displacementScale,A.displacementBias=D.displacementBias,A.wireframeLinewidth=D.wireframeLinewidth,A.linewidth=D.linewidth,O.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=r.properties.get(A);F.light=O}return A}function _(E,D,O,M,A){if(E.visible===!1)return;if(E.layers.test(D.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===cr)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,E.matrixWorld);let C=e.update(E),k=E.material;if(Array.isArray(k)){let G=C.groups;for(let w=0,B=G.length;w<B;w++){let R=G[w],W=k[R.materialIndex];if(W&&W.visible){let Y=y(E,W,M,A);E.onBeforeShadow(r,E,D,O,C,Y,R),r.renderBufferDirect(O,null,C,Y,E,R),E.onAfterShadow(r,E,D,O,C,Y,R)}}}else if(k.visible){let G=y(E,k,M,A);E.onBeforeShadow(r,E,D,O,C,G,null),r.renderBufferDirect(O,null,C,G,E,null),E.onAfterShadow(r,E,D,O,C,G,null)}}let F=E.children;for(let C=0,k=F.length;C<k;C++)_(F[C],D,O,M,A)}function P(E){E.target.removeEventListener("dispose",P);for(let O in c){let M=c[O],A=E.target.uuid;A in M&&(M[A].dispose(),delete M[A])}}}var fS={[Fl]:Nl,[Ol]:zl,[Bl]:Vl,[mi]:kl,[Nl]:Fl,[zl]:Ol,[Vl]:Bl,[kl]:mi};function dS(r,e){function t(){let X=!1,Se=new ht,Ae=null,Ue=new ht(0,0,0,0);return{setMask:function(Me){Ae!==Me&&!X&&(r.colorMask(Me,Me,Me,Me),Ae=Me)},setLocked:function(Me){X=Me},setClear:function(Me,ue,Ie,Ve,vt){vt===!0&&(Me*=Ve,ue*=Ve,Ie*=Ve),Se.set(Me,ue,Ie,Ve),Ue.equals(Se)===!1&&(r.clearColor(Me,ue,Ie,Ve),Ue.copy(Se))},reset:function(){X=!1,Ae=null,Ue.set(-1,0,0,0)}}}function n(){let X=!1,Se=!1,Ae=null,Ue=null,Me=null;return{setReversed:function(ue){if(Se!==ue){let Ie=e.get("EXT_clip_control");ue?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Se=ue;let Ve=Me;Me=null,this.setClear(Ve)}},getReversed:function(){return Se},setTest:function(ue){ue?le(r.DEPTH_TEST):me(r.DEPTH_TEST)},setMask:function(ue){Ae!==ue&&!X&&(r.depthMask(ue),Ae=ue)},setFunc:function(ue){if(Se&&(ue=fS[ue]),Ue!==ue){switch(ue){case Fl:r.depthFunc(r.NEVER);break;case Nl:r.depthFunc(r.ALWAYS);break;case Ol:r.depthFunc(r.LESS);break;case mi:r.depthFunc(r.LEQUAL);break;case Bl:r.depthFunc(r.EQUAL);break;case kl:r.depthFunc(r.GEQUAL);break;case zl:r.depthFunc(r.GREATER);break;case Vl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ue=ue}},setLocked:function(ue){X=ue},setClear:function(ue){Me!==ue&&(Se&&(ue=1-ue),r.clearDepth(ue),Me=ue)},reset:function(){X=!1,Ae=null,Ue=null,Me=null,Se=!1}}}function i(){let X=!1,Se=null,Ae=null,Ue=null,Me=null,ue=null,Ie=null,Ve=null,vt=null;return{setTest:function(ct){X||(ct?le(r.STENCIL_TEST):me(r.STENCIL_TEST))},setMask:function(ct){Se!==ct&&!X&&(r.stencilMask(ct),Se=ct)},setFunc:function(ct,Fn,Tn){(Ae!==ct||Ue!==Fn||Me!==Tn)&&(r.stencilFunc(ct,Fn,Tn),Ae=ct,Ue=Fn,Me=Tn)},setOp:function(ct,Fn,Tn){(ue!==ct||Ie!==Fn||Ve!==Tn)&&(r.stencilOp(ct,Fn,Tn),ue=ct,Ie=Fn,Ve=Tn)},setLocked:function(ct){X=ct},setClear:function(ct){vt!==ct&&(r.clearStencil(ct),vt=ct)},reset:function(){X=!1,Se=null,Ae=null,Ue=null,Me=null,ue=null,Ie=null,Ve=null,vt=null}}}let s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,f={},u={},d=new WeakMap,h=[],g=null,x=!1,m=null,p=null,S=null,y=null,_=null,P=null,E=null,D=new Be(0,0,0),O=0,M=!1,A=null,N=null,F=null,C=null,k=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),w=!1,B=0,R=r.getParameter(r.VERSION);R.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(R)[1]),w=B>=1):R.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),w=B>=2);let W=null,Y={},Q=r.getParameter(r.SCISSOR_BOX),ie=r.getParameter(r.VIEWPORT),ce=new ht().fromArray(Q),ye=new ht().fromArray(ie);function pe(X,Se,Ae,Ue){let Me=new Uint8Array(4),ue=r.createTexture();r.bindTexture(X,ue),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ie=0;Ie<Ae;Ie++)X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?r.texImage3D(Se,0,r.RGBA,1,1,Ue,0,r.RGBA,r.UNSIGNED_BYTE,Me):r.texImage2D(Se+Ie,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Me);return ue}let ee={};ee[r.TEXTURE_2D]=pe(r.TEXTURE_2D,r.TEXTURE_2D,1),ee[r.TEXTURE_CUBE_MAP]=pe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[r.TEXTURE_2D_ARRAY]=pe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ee[r.TEXTURE_3D]=pe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(r.DEPTH_TEST),o.setFunc(mi),b(!1),U(Yf),le(r.CULL_FACE),ae(Er);function le(X){f[X]!==!0&&(r.enable(X),f[X]=!0)}function me(X){f[X]!==!1&&(r.disable(X),f[X]=!1)}function _e(X,Se){return u[X]!==Se?(r.bindFramebuffer(X,Se),u[X]=Se,X===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=Se),X===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=Se),!0):!1}function de(X,Se){let Ae=h,Ue=!1;if(X){Ae=d.get(Se),Ae===void 0&&(Ae=[],d.set(Se,Ae));let Me=X.textures;if(Ae.length!==Me.length||Ae[0]!==r.COLOR_ATTACHMENT0){for(let ue=0,Ie=Me.length;ue<Ie;ue++)Ae[ue]=r.COLOR_ATTACHMENT0+ue;Ae.length=Me.length,Ue=!0}}else Ae[0]!==r.BACK&&(Ae[0]=r.BACK,Ue=!0);Ue&&r.drawBuffers(Ae)}function xe(X){return g!==X?(r.useProgram(X),g=X,!0):!1}let ze={[Vr]:r.FUNC_ADD,[Bp]:r.FUNC_SUBTRACT,[kp]:r.FUNC_REVERSE_SUBTRACT};ze[zp]=r.MIN,ze[Vp]=r.MAX;let H={[Hp]:r.ZERO,[Gp]:r.ONE,[Wp]:r.SRC_COLOR,[ll]:r.SRC_ALPHA,[Zp]:r.SRC_ALPHA_SATURATE,[jp]:r.DST_COLOR,[Xp]:r.DST_ALPHA,[qp]:r.ONE_MINUS_SRC_COLOR,[cl]:r.ONE_MINUS_SRC_ALPHA,[Kp]:r.ONE_MINUS_DST_COLOR,[Yp]:r.ONE_MINUS_DST_ALPHA,[Jp]:r.CONSTANT_COLOR,[$p]:r.ONE_MINUS_CONSTANT_COLOR,[Qp]:r.CONSTANT_ALPHA,[em]:r.ONE_MINUS_CONSTANT_ALPHA};function ae(X,Se,Ae,Ue,Me,ue,Ie,Ve,vt,ct){if(X===Er){x===!0&&(me(r.BLEND),x=!1);return}if(x===!1&&(le(r.BLEND),x=!0),X!==Op){if(X!==m||ct!==M){if((p!==Vr||_!==Vr)&&(r.blendEquation(r.FUNC_ADD),p=Vr,_=Vr),ct)switch(X){case pi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Kf:r.blendFunc(r.ONE,r.ONE);break;case Zf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Jf:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case pi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Kf:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Zf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}S=null,y=null,P=null,E=null,D.set(0,0,0),O=0,m=X,M=ct}return}Me=Me||Se,ue=ue||Ae,Ie=Ie||Ue,(Se!==p||Me!==_)&&(r.blendEquationSeparate(ze[Se],ze[Me]),p=Se,_=Me),(Ae!==S||Ue!==y||ue!==P||Ie!==E)&&(r.blendFuncSeparate(H[Ae],H[Ue],H[ue],H[Ie]),S=Ae,y=Ue,P=ue,E=Ie),(Ve.equals(D)===!1||vt!==O)&&(r.blendColor(Ve.r,Ve.g,Ve.b,vt),D.copy(Ve),O=vt),m=X,M=!1}function v(X,Se){X.side===Nt?me(r.CULL_FACE):le(r.CULL_FACE);let Ae=X.side===Gt;Se&&(Ae=!Ae),b(Ae),X.blending===pi&&X.transparent===!1?ae(Er):ae(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);let Ue=X.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),q(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?le(r.SAMPLE_ALPHA_TO_COVERAGE):me(r.SAMPLE_ALPHA_TO_COVERAGE)}function b(X){A!==X&&(X?r.frontFace(r.CW):r.frontFace(r.CCW),A=X)}function U(X){X!==Up?(le(r.CULL_FACE),X!==N&&(X===Yf?r.cullFace(r.BACK):X===Fp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):me(r.CULL_FACE),N=X}function V(X){X!==F&&(w&&r.lineWidth(X),F=X)}function q(X,Se,Ae){X?(le(r.POLYGON_OFFSET_FILL),(C!==Se||k!==Ae)&&(r.polygonOffset(Se,Ae),C=Se,k=Ae)):me(r.POLYGON_OFFSET_FILL)}function K(X){X?le(r.SCISSOR_TEST):me(r.SCISSOR_TEST)}function ge(X){X===void 0&&(X=r.TEXTURE0+G-1),W!==X&&(r.activeTexture(X),W=X)}function fe(X,Se,Ae){Ae===void 0&&(W===null?Ae=r.TEXTURE0+G-1:Ae=W);let Ue=Y[Ae];Ue===void 0&&(Ue={type:void 0,texture:void 0},Y[Ae]=Ue),(Ue.type!==X||Ue.texture!==Se)&&(W!==Ae&&(r.activeTexture(Ae),W=Ae),r.bindTexture(X,Se||ee[X]),Ue.type=X,Ue.texture=Se)}function I(){let X=Y[W];X!==void 0&&X.type!==void 0&&(r.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function j(){try{r.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function te(){try{r.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{r.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function oe(){try{r.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ee(){try{r.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function we(){try{r.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Oe(){try{r.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(){try{r.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{r.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(X){ce.equals(X)===!1&&(r.scissor(X.x,X.y,X.z,X.w),ce.copy(X))}function qe(X){ye.equals(X)===!1&&(r.viewport(X.x,X.y,X.z,X.w),ye.copy(X))}function De(X,Se){let Ae=c.get(Se);Ae===void 0&&(Ae=new WeakMap,c.set(Se,Ae));let Ue=Ae.get(X);Ue===void 0&&(Ue=r.getUniformBlockIndex(Se,X.name),Ae.set(X,Ue))}function Ce(X,Se){let Ue=c.get(Se).get(X);l.get(Se)!==Ue&&(r.uniformBlockBinding(Se,Ue,X.__bindingPointIndex),l.set(Se,Ue))}function Ze(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),f={},W=null,Y={},u={},d=new WeakMap,h=[],g=null,x=!1,m=null,p=null,S=null,y=null,_=null,P=null,E=null,D=new Be(0,0,0),O=0,M=!1,A=null,N=null,F=null,C=null,k=null,ce.set(0,0,r.canvas.width,r.canvas.height),ye.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:le,disable:me,bindFramebuffer:_e,drawBuffers:de,useProgram:xe,setBlending:ae,setMaterial:v,setFlipSided:b,setCullFace:U,setLineWidth:V,setPolygonOffset:q,setScissorTest:K,activeTexture:ge,bindTexture:fe,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:j,texImage2D:Ne,texImage3D:ve,updateUBOMapping:De,uniformBlockBinding:Ce,texStorage2D:we,texStorage3D:Oe,texSubImage2D:te,texSubImage3D:he,compressedTexSubImage2D:oe,compressedTexSubImage3D:Ee,scissor:Pe,viewport:qe,reset:Ze}}function hS(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,f=new WeakMap,u,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return h?new OffscreenCanvas(I,T):bs("canvas")}function x(I,T,j){let te=1,he=fe(I);if((he.width>j||he.height>j)&&(te=j/Math.max(he.width,he.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let oe=Math.floor(te*he.width),Ee=Math.floor(te*he.height);u===void 0&&(u=g(oe,Ee));let we=T?g(oe,Ee):u;return we.width=oe,we.height=Ee,we.getContext("2d").drawImage(I,0,0,oe,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+oe+"x"+Ee+")."),we}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){r.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(I,T,j,te,he=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let oe=T;if(T===r.RED&&(j===r.FLOAT&&(oe=r.R32F),j===r.HALF_FLOAT&&(oe=r.R16F),j===r.UNSIGNED_BYTE&&(oe=r.R8)),T===r.RED_INTEGER&&(j===r.UNSIGNED_BYTE&&(oe=r.R8UI),j===r.UNSIGNED_SHORT&&(oe=r.R16UI),j===r.UNSIGNED_INT&&(oe=r.R32UI),j===r.BYTE&&(oe=r.R8I),j===r.SHORT&&(oe=r.R16I),j===r.INT&&(oe=r.R32I)),T===r.RG&&(j===r.FLOAT&&(oe=r.RG32F),j===r.HALF_FLOAT&&(oe=r.RG16F),j===r.UNSIGNED_BYTE&&(oe=r.RG8)),T===r.RG_INTEGER&&(j===r.UNSIGNED_BYTE&&(oe=r.RG8UI),j===r.UNSIGNED_SHORT&&(oe=r.RG16UI),j===r.UNSIGNED_INT&&(oe=r.RG32UI),j===r.BYTE&&(oe=r.RG8I),j===r.SHORT&&(oe=r.RG16I),j===r.INT&&(oe=r.RG32I)),T===r.RGB_INTEGER&&(j===r.UNSIGNED_BYTE&&(oe=r.RGB8UI),j===r.UNSIGNED_SHORT&&(oe=r.RGB16UI),j===r.UNSIGNED_INT&&(oe=r.RGB32UI),j===r.BYTE&&(oe=r.RGB8I),j===r.SHORT&&(oe=r.RGB16I),j===r.INT&&(oe=r.RGB32I)),T===r.RGBA_INTEGER&&(j===r.UNSIGNED_BYTE&&(oe=r.RGBA8UI),j===r.UNSIGNED_SHORT&&(oe=r.RGBA16UI),j===r.UNSIGNED_INT&&(oe=r.RGBA32UI),j===r.BYTE&&(oe=r.RGBA8I),j===r.SHORT&&(oe=r.RGBA16I),j===r.INT&&(oe=r.RGBA32I)),T===r.RGB&&(j===r.UNSIGNED_INT_5_9_9_9_REV&&(oe=r.RGB9_E5),j===r.UNSIGNED_INT_10F_11F_11F_REV&&(oe=r.R11F_G11F_B10F)),T===r.RGBA){let Ee=he?vo:at.getTransfer(te);j===r.FLOAT&&(oe=r.RGBA32F),j===r.HALF_FLOAT&&(oe=r.RGBA16F),j===r.UNSIGNED_BYTE&&(oe=Ee===yt?r.SRGB8_ALPHA8:r.RGBA8),j===r.UNSIGNED_SHORT_4_4_4_4&&(oe=r.RGBA4),j===r.UNSIGNED_SHORT_5_5_5_1&&(oe=r.RGB5_A1)}return(oe===r.R16F||oe===r.R32F||oe===r.RG16F||oe===r.RG32F||oe===r.RGBA16F||oe===r.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function _(I,T){let j;return I?T===null||T===Yr||T===zs?j=r.DEPTH24_STENCIL8:T===Pn?j=r.DEPTH32F_STENCIL8:T===Bs&&(j=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yr||T===zs?j=r.DEPTH_COMPONENT24:T===Pn?j=r.DEPTH_COMPONENT32F:T===Bs&&(j=r.DEPTH_COMPONENT16),j}function P(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Zt&&I.minFilter!==on?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function E(I){let T=I.target;T.removeEventListener("dispose",E),O(T),T.isVideoTexture&&f.delete(T)}function D(I){let T=I.target;T.removeEventListener("dispose",D),A(T)}function O(I){let T=n.get(I);if(T.__webglInit===void 0)return;let j=I.source,te=d.get(j);if(te){let he=te[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&M(I),Object.keys(te).length===0&&d.delete(j)}n.remove(I)}function M(I){let T=n.get(I);r.deleteTexture(T.__webglTexture);let j=I.source,te=d.get(j);delete te[T.__cacheKey],o.memory.textures--}function A(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let he=0;he<T.__webglFramebuffer[te].length;he++)r.deleteFramebuffer(T.__webglFramebuffer[te][he]);else r.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)r.deleteFramebuffer(T.__webglFramebuffer[te]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let j=I.textures;for(let te=0,he=j.length;te<he;te++){let oe=n.get(j[te]);oe.__webglTexture&&(r.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(j[te])}n.remove(I)}let N=0;function F(){N=0}function C(){let I=N;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),N+=1,I}function k(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function G(I,T){let j=n.get(I);if(I.isVideoTexture&&K(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&j.__version!==I.version){let te=I.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(j,I,T);return}}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,j.__webglTexture,r.TEXTURE0+T)}function w(I,T){let j=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){ee(j,I,T);return}t.bindTexture(r.TEXTURE_2D_ARRAY,j.__webglTexture,r.TEXTURE0+T)}function B(I,T){let j=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){ee(j,I,T);return}t.bindTexture(r.TEXTURE_3D,j.__webglTexture,r.TEXTURE0+T)}function R(I,T){let j=n.get(I);if(I.version>0&&j.__version!==I.version){le(j,I,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture,r.TEXTURE0+T)}let W={[tr]:r.REPEAT,[Qn]:r.CLAMP_TO_EDGE,[Ms]:r.MIRRORED_REPEAT},Y={[Zt]:r.NEAREST,[Wl]:r.NEAREST_MIPMAP_NEAREST,[Li]:r.NEAREST_MIPMAP_LINEAR,[on]:r.LINEAR,[Os]:r.LINEAR_MIPMAP_NEAREST,[qn]:r.LINEAR_MIPMAP_LINEAR},Q={[ym]:r.NEVER,[wm]:r.ALWAYS,[_m]:r.LESS,[cd]:r.LEQUAL,[vm]:r.EQUAL,[bm]:r.GEQUAL,[Mm]:r.GREATER,[Sm]:r.NOTEQUAL};function ie(I,T){if(T.type===Pn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===on||T.magFilter===Os||T.magFilter===Li||T.magFilter===qn||T.minFilter===on||T.minFilter===Os||T.minFilter===Li||T.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,W[T.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,W[T.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,W[T.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,Y[T.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,Y[T.minFilter]),T.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,Q[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Zt||T.minFilter!==Li&&T.minFilter!==qn||T.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ce(I,T){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",E));let te=T.source,he=d.get(te);he===void 0&&(he={},d.set(te,he));let oe=k(T);if(oe!==I.__cacheKey){he[oe]===void 0&&(he[oe]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,j=!0),he[oe].usedTimes++;let Ee=he[I.__cacheKey];Ee!==void 0&&(he[I.__cacheKey].usedTimes--,Ee.usedTimes===0&&M(T)),I.__cacheKey=oe,I.__webglTexture=he[oe].texture}return j}function ye(I,T,j){return Math.floor(Math.floor(I/j)/T)}function pe(I,T,j,te){let oe=I.updateRanges;if(oe.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,j,te,T.data);else{oe.sort((ve,Pe)=>ve.start-Pe.start);let Ee=0;for(let ve=1;ve<oe.length;ve++){let Pe=oe[Ee],qe=oe[ve],De=Pe.start+Pe.count,Ce=ye(qe.start,T.width,4),Ze=ye(Pe.start,T.width,4);qe.start<=De+1&&Ce===Ze&&ye(qe.start+qe.count-1,T.width,4)===Ce?Pe.count=Math.max(Pe.count,qe.start+qe.count-Pe.start):(++Ee,oe[Ee]=qe)}oe.length=Ee+1;let we=r.getParameter(r.UNPACK_ROW_LENGTH),Oe=r.getParameter(r.UNPACK_SKIP_PIXELS),Ne=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let ve=0,Pe=oe.length;ve<Pe;ve++){let qe=oe[ve],De=Math.floor(qe.start/4),Ce=Math.ceil(qe.count/4),Ze=De%T.width,X=Math.floor(De/T.width),Se=Ce,Ae=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ze),r.pixelStorei(r.UNPACK_SKIP_ROWS,X),t.texSubImage2D(r.TEXTURE_2D,0,Ze,X,Se,Ae,j,te,T.data)}I.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,we),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Oe),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ne)}}function ee(I,T,j){let te=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=r.TEXTURE_3D);let he=ce(I,T),oe=T.source;t.bindTexture(te,I.__webglTexture,r.TEXTURE0+j);let Ee=n.get(oe);if(oe.version!==Ee.__version||he===!0){t.activeTexture(r.TEXTURE0+j);let we=at.getPrimaries(at.workingColorSpace),Oe=T.colorSpace===Rr?null:at.getPrimaries(T.colorSpace),Ne=T.colorSpace===Rr||we===Oe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ve=x(T.image,!1,i.maxTextureSize);ve=ge(T,ve);let Pe=s.convert(T.format,T.colorSpace),qe=s.convert(T.type),De=y(T.internalFormat,Pe,qe,T.colorSpace,T.isVideoTexture);ie(te,T);let Ce,Ze=T.mipmaps,X=T.isVideoTexture!==!0,Se=Ee.__version===void 0||he===!0,Ae=oe.dataReady,Ue=P(T,ve);if(T.isDepthTexture)De=_(T.format===Vs,T.type),Se&&(X?t.texStorage2D(r.TEXTURE_2D,1,De,ve.width,ve.height):t.texImage2D(r.TEXTURE_2D,0,De,ve.width,ve.height,0,Pe,qe,null));else if(T.isDataTexture)if(Ze.length>0){X&&Se&&t.texStorage2D(r.TEXTURE_2D,Ue,De,Ze[0].width,Ze[0].height);for(let Me=0,ue=Ze.length;Me<ue;Me++)Ce=Ze[Me],X?Ae&&t.texSubImage2D(r.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,Pe,qe,Ce.data):t.texImage2D(r.TEXTURE_2D,Me,De,Ce.width,Ce.height,0,Pe,qe,Ce.data);T.generateMipmaps=!1}else X?(Se&&t.texStorage2D(r.TEXTURE_2D,Ue,De,ve.width,ve.height),Ae&&pe(T,ve,Pe,qe)):t.texImage2D(r.TEXTURE_2D,0,De,ve.width,ve.height,0,Pe,qe,ve.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){X&&Se&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ue,De,Ze[0].width,Ze[0].height,ve.depth);for(let Me=0,ue=Ze.length;Me<ue;Me++)if(Ce=Ze[Me],T.format!==Sn)if(Pe!==null)if(X){if(Ae)if(T.layerUpdates.size>0){let Ie=yd(Ce.width,Ce.height,T.format,T.type);for(let Ve of T.layerUpdates){let vt=Ce.data.subarray(Ve*Ie/Ce.data.BYTES_PER_ELEMENT,(Ve+1)*Ie/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Me,0,0,Ve,Ce.width,Ce.height,1,Pe,vt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Me,0,0,0,Ce.width,Ce.height,ve.depth,Pe,Ce.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Me,De,Ce.width,Ce.height,ve.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ae&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Me,0,0,0,Ce.width,Ce.height,ve.depth,Pe,qe,Ce.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Me,De,Ce.width,Ce.height,ve.depth,0,Pe,qe,Ce.data)}else{X&&Se&&t.texStorage2D(r.TEXTURE_2D,Ue,De,Ze[0].width,Ze[0].height);for(let Me=0,ue=Ze.length;Me<ue;Me++)Ce=Ze[Me],T.format!==Sn?Pe!==null?X?Ae&&t.compressedTexSubImage2D(r.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,Pe,Ce.data):t.compressedTexImage2D(r.TEXTURE_2D,Me,De,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ae&&t.texSubImage2D(r.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,Pe,qe,Ce.data):t.texImage2D(r.TEXTURE_2D,Me,De,Ce.width,Ce.height,0,Pe,qe,Ce.data)}else if(T.isDataArrayTexture)if(X){if(Se&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ue,De,ve.width,ve.height,ve.depth),Ae)if(T.layerUpdates.size>0){let Me=yd(ve.width,ve.height,T.format,T.type);for(let ue of T.layerUpdates){let Ie=ve.data.subarray(ue*Me/ve.data.BYTES_PER_ELEMENT,(ue+1)*Me/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ue,ve.width,ve.height,1,Pe,qe,Ie)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Pe,qe,ve.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,De,ve.width,ve.height,ve.depth,0,Pe,qe,ve.data);else if(T.isData3DTexture)X?(Se&&t.texStorage3D(r.TEXTURE_3D,Ue,De,ve.width,ve.height,ve.depth),Ae&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Pe,qe,ve.data)):t.texImage3D(r.TEXTURE_3D,0,De,ve.width,ve.height,ve.depth,0,Pe,qe,ve.data);else if(T.isFramebufferTexture){if(Se)if(X)t.texStorage2D(r.TEXTURE_2D,Ue,De,ve.width,ve.height);else{let Me=ve.width,ue=ve.height;for(let Ie=0;Ie<Ue;Ie++)t.texImage2D(r.TEXTURE_2D,Ie,De,Me,ue,0,Pe,qe,null),Me>>=1,ue>>=1}}else if(Ze.length>0){if(X&&Se){let Me=fe(Ze[0]);t.texStorage2D(r.TEXTURE_2D,Ue,De,Me.width,Me.height)}for(let Me=0,ue=Ze.length;Me<ue;Me++)Ce=Ze[Me],X?Ae&&t.texSubImage2D(r.TEXTURE_2D,Me,0,0,Pe,qe,Ce):t.texImage2D(r.TEXTURE_2D,Me,De,Pe,qe,Ce);T.generateMipmaps=!1}else if(X){if(Se){let Me=fe(ve);t.texStorage2D(r.TEXTURE_2D,Ue,De,Me.width,Me.height)}Ae&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Pe,qe,ve)}else t.texImage2D(r.TEXTURE_2D,0,De,Pe,qe,ve);m(T)&&p(te),Ee.__version=oe.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function le(I,T,j){if(T.image.length!==6)return;let te=ce(I,T),he=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+j);let oe=n.get(he);if(he.version!==oe.__version||te===!0){t.activeTexture(r.TEXTURE0+j);let Ee=at.getPrimaries(at.workingColorSpace),we=T.colorSpace===Rr?null:at.getPrimaries(T.colorSpace),Oe=T.colorSpace===Rr||Ee===we?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Ne=T.isCompressedTexture||T.image[0].isCompressedTexture,ve=T.image[0]&&T.image[0].isDataTexture,Pe=[];for(let ue=0;ue<6;ue++)!Ne&&!ve?Pe[ue]=x(T.image[ue],!0,i.maxCubemapSize):Pe[ue]=ve?T.image[ue].image:T.image[ue],Pe[ue]=ge(T,Pe[ue]);let qe=Pe[0],De=s.convert(T.format,T.colorSpace),Ce=s.convert(T.type),Ze=y(T.internalFormat,De,Ce,T.colorSpace),X=T.isVideoTexture!==!0,Se=oe.__version===void 0||te===!0,Ae=he.dataReady,Ue=P(T,qe);ie(r.TEXTURE_CUBE_MAP,T);let Me;if(Ne){X&&Se&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ue,Ze,qe.width,qe.height);for(let ue=0;ue<6;ue++){Me=Pe[ue].mipmaps;for(let Ie=0;Ie<Me.length;Ie++){let Ve=Me[Ie];T.format!==Sn?De!==null?X?Ae&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ie,0,0,Ve.width,Ve.height,De,Ve.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ie,Ze,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ie,0,0,Ve.width,Ve.height,De,Ce,Ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ie,Ze,Ve.width,Ve.height,0,De,Ce,Ve.data)}}}else{if(Me=T.mipmaps,X&&Se){Me.length>0&&Ue++;let ue=fe(Pe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ue,Ze,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ve){X?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Pe[ue].width,Pe[ue].height,De,Ce,Pe[ue].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ze,Pe[ue].width,Pe[ue].height,0,De,Ce,Pe[ue].data);for(let Ie=0;Ie<Me.length;Ie++){let vt=Me[Ie].image[ue].image;X?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ie+1,0,0,vt.width,vt.height,De,Ce,vt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ie+1,Ze,vt.width,vt.height,0,De,Ce,vt.data)}}else{X?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,De,Ce,Pe[ue]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ze,De,Ce,Pe[ue]);for(let Ie=0;Ie<Me.length;Ie++){let Ve=Me[Ie];X?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ie+1,0,0,De,Ce,Ve.image[ue]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ie+1,Ze,De,Ce,Ve.image[ue])}}}m(T)&&p(r.TEXTURE_CUBE_MAP),oe.__version=he.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function me(I,T,j,te,he,oe){let Ee=s.convert(j.format,j.colorSpace),we=s.convert(j.type),Oe=y(j.internalFormat,Ee,we,j.colorSpace),Ne=n.get(T),ve=n.get(j);if(ve.__renderTarget=T,!Ne.__hasExternalTextures){let Pe=Math.max(1,T.width>>oe),qe=Math.max(1,T.height>>oe);he===r.TEXTURE_3D||he===r.TEXTURE_2D_ARRAY?t.texImage3D(he,oe,Oe,Pe,qe,T.depth,0,Ee,we,null):t.texImage2D(he,oe,Oe,Pe,qe,0,Ee,we,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),q(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,te,he,ve.__webglTexture,0,V(T)):(he===r.TEXTURE_2D||he>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,te,he,ve.__webglTexture,oe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function _e(I,T,j){if(r.bindRenderbuffer(r.RENDERBUFFER,I),T.depthBuffer){let te=T.depthTexture,he=te&&te.isDepthTexture?te.type:null,oe=_(T.stencilBuffer,he),Ee=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,we=V(T);q(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,we,oe,T.width,T.height):j?r.renderbufferStorageMultisample(r.RENDERBUFFER,we,oe,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,oe,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ee,r.RENDERBUFFER,I)}else{let te=T.textures;for(let he=0;he<te.length;he++){let oe=te[he],Ee=s.convert(oe.format,oe.colorSpace),we=s.convert(oe.type),Oe=y(oe.internalFormat,Ee,we,oe.colorSpace),Ne=V(T);j&&q(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ne,Oe,T.width,T.height):q(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ne,Oe,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Oe,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function de(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(T.depthTexture);te.__renderTarget=T,(!te.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);let he=te.__webglTexture,oe=V(T);if(T.depthTexture.format===Ss)q(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,he,0,oe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,he,0);else if(T.depthTexture.format===Vs)q(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,he,0,oe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function xe(I){let T=n.get(I),j=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let te=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){let he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",he)};te.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=te}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let te=I.texture.mipmaps;te&&te.length>0?de(T.__webglFramebuffer[0],I):de(T.__webglFramebuffer,I)}else if(j){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=r.createRenderbuffer(),_e(T.__webglDepthbuffer[te],I,!1);else{let he=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer[te];r.bindRenderbuffer(r.RENDERBUFFER,oe),r.framebufferRenderbuffer(r.FRAMEBUFFER,he,r.RENDERBUFFER,oe)}}else{let te=I.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),_e(T.__webglDepthbuffer,I,!1);else{let he=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,oe),r.framebufferRenderbuffer(r.FRAMEBUFFER,he,r.RENDERBUFFER,oe)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ze(I,T,j){let te=n.get(I);T!==void 0&&me(te.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),j!==void 0&&xe(I)}function H(I){let T=I.texture,j=n.get(I),te=n.get(T);I.addEventListener("dispose",D);let he=I.textures,oe=I.isWebGLCubeRenderTarget===!0,Ee=he.length>1;if(Ee||(te.__webglTexture===void 0&&(te.__webglTexture=r.createTexture()),te.__version=T.version,o.memory.textures++),oe){j.__webglFramebuffer=[];for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer[we]=[];for(let Oe=0;Oe<T.mipmaps.length;Oe++)j.__webglFramebuffer[we][Oe]=r.createFramebuffer()}else j.__webglFramebuffer[we]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer=[];for(let we=0;we<T.mipmaps.length;we++)j.__webglFramebuffer[we]=r.createFramebuffer()}else j.__webglFramebuffer=r.createFramebuffer();if(Ee)for(let we=0,Oe=he.length;we<Oe;we++){let Ne=n.get(he[we]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&q(I)===!1){j.__webglMultisampledFramebuffer=r.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let we=0;we<he.length;we++){let Oe=he[we];j.__webglColorRenderbuffer[we]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,j.__webglColorRenderbuffer[we]);let Ne=s.convert(Oe.format,Oe.colorSpace),ve=s.convert(Oe.type),Pe=y(Oe.internalFormat,Ne,ve,Oe.colorSpace,I.isXRRenderTarget===!0),qe=V(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,qe,Pe,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.RENDERBUFFER,j.__webglColorRenderbuffer[we])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=r.createRenderbuffer(),_e(j.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(oe){t.bindTexture(r.TEXTURE_CUBE_MAP,te.__webglTexture),ie(r.TEXTURE_CUBE_MAP,T);for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0)for(let Oe=0;Oe<T.mipmaps.length;Oe++)me(j.__webglFramebuffer[we][Oe],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+we,Oe);else me(j.__webglFramebuffer[we],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);m(T)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let we=0,Oe=he.length;we<Oe;we++){let Ne=he[we],ve=n.get(Ne),Pe=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Pe=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ve.__webglTexture),ie(Pe,Ne),me(j.__webglFramebuffer,I,Ne,r.COLOR_ATTACHMENT0+we,Pe,0),m(Ne)&&p(Pe)}t.unbindTexture()}else{let we=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(we,te.__webglTexture),ie(we,T),T.mipmaps&&T.mipmaps.length>0)for(let Oe=0;Oe<T.mipmaps.length;Oe++)me(j.__webglFramebuffer[Oe],I,T,r.COLOR_ATTACHMENT0,we,Oe);else me(j.__webglFramebuffer,I,T,r.COLOR_ATTACHMENT0,we,0);m(T)&&p(we),t.unbindTexture()}I.depthBuffer&&xe(I)}function ae(I){let T=I.textures;for(let j=0,te=T.length;j<te;j++){let he=T[j];if(m(he)){let oe=S(I),Ee=n.get(he).__webglTexture;t.bindTexture(oe,Ee),p(oe),t.unbindTexture()}}}let v=[],b=[];function U(I){if(I.samples>0){if(q(I)===!1){let T=I.textures,j=I.width,te=I.height,he=r.COLOR_BUFFER_BIT,oe=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ee=n.get(I),we=T.length>1;if(we)for(let Ne=0;Ne<T.length;Ne++)t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Oe=I.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ne=0;Ne<T.length;Ne++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=r.STENCIL_BUFFER_BIT)),we){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ne]);let ve=n.get(T[Ne]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ve,0)}r.blitFramebuffer(0,0,j,te,0,0,j,te,he,r.NEAREST),l===!0&&(v.length=0,b.length=0,v.push(r.COLOR_ATTACHMENT0+Ne),I.depthBuffer&&I.resolveDepthBuffer===!1&&(v.push(oe),b.push(oe),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,b)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,v))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),we)for(let Ne=0;Ne<T.length;Ne++){t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ne]);let ve=n.get(T[Ne]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.TEXTURE_2D,ve,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function V(I){return Math.min(i.maxSamples,I.samples)}function q(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function K(I){let T=o.render.frame;f.get(I)!==T&&(f.set(I,T),I.update())}function ge(I,T){let j=I.colorSpace,te=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==Jt&&j!==Rr&&(at.getTransfer(j)===yt?(te!==Sn||he!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),T}function fe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=w,this.setTexture3D=B,this.setTextureCube=R,this.rebindTextures=ze,this.setupRenderTarget=H,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=U,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=q}function pS(r,e){function t(n,i=Rr){let s,o=at.getTransfer(i);if(n===Xn)return r.UNSIGNED_BYTE;if(n===Xl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===nd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===rd)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===ed)return r.BYTE;if(n===td)return r.SHORT;if(n===Bs)return r.UNSIGNED_SHORT;if(n===ql)return r.INT;if(n===Yr)return r.UNSIGNED_INT;if(n===Pn)return r.FLOAT;if(n===ks)return r.HALF_FLOAT;if(n===id)return r.ALPHA;if(n===sd)return r.RGB;if(n===Sn)return r.RGBA;if(n===Ss)return r.DEPTH_COMPONENT;if(n===Vs)return r.DEPTH_STENCIL;if(n===jl)return r.RED;if(n===Kl)return r.RED_INTEGER;if(n===od)return r.RG;if(n===Zl)return r.RG_INTEGER;if(n===Jl)return r.RGBA_INTEGER;if(n===Qo||n===ea||n===ta||n===na)if(o===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===Ql||n===ec||n===tc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$l)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ql)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===rc||n===ic)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nc||n===rc)return o===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ic)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===oc||n===ac||n===lc||n===cc||n===uc||n===fc||n===dc||n===hc||n===pc||n===mc||n===gc||n===xc||n===yc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===sc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===vc||n===Mc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===_c)return o===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sc||n===bc||n===wc||n===Tc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Sc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var mS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gS=`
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

}`,Id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:mS,fragmentShader:gS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ld=class extends nr{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,d=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new Id,p={},S=t.getContextAttributes(),y=null,_=null,P=[],E=[],D=new Te,O=null,M=new Et;M.viewport=new ht;let A=new Et;A.viewport=new ht;let N=[M,A],F=new Ll,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let le=P[ee];return le===void 0&&(le=new As,P[ee]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ee){let le=P[ee];return le===void 0&&(le=new As,P[ee]=le),le.getGripSpace()},this.getHand=function(ee){let le=P[ee];return le===void 0&&(le=new As,P[ee]=le),le.getHandSpace()};function G(ee){let le=E.indexOf(ee.inputSource);if(le===-1)return;let me=P[le];me!==void 0&&(me.update(ee.inputSource,ee.frame,c||o),me.dispatchEvent({type:ee.type,data:ee.inputSource}))}function w(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",w),i.removeEventListener("inputsourceschange",B);for(let ee=0;ee<P.length;ee++){let le=E[ee];le!==null&&(E[ee]=null,P[ee].disconnect(le))}C=null,k=null,m.reset();for(let ee in p)delete p[ee];e.setRenderTarget(y),h=null,d=null,u=null,i=null,_=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",w),i.addEventListener("inputsourceschange",B),S.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,_e=null,de=null;S.depth&&(de=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=S.stencil?Vs:Ss,_e=S.stencil?zs:Yr);let xe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(xe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new rr(d.textureWidth,d.textureHeight,{format:Sn,type:Xn,depthTexture:new Uo(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new rr(h.framebufferWidth,h.framebufferHeight,{format:Sn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),pe.setContext(i),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(ee){for(let le=0;le<ee.removed.length;le++){let me=ee.removed[le],_e=E.indexOf(me);_e>=0&&(E[_e]=null,P[_e].disconnect(me))}for(let le=0;le<ee.added.length;le++){let me=ee.added[le],_e=E.indexOf(me);if(_e===-1){for(let xe=0;xe<P.length;xe++)if(xe>=E.length){E.push(me),_e=xe;break}else if(E[xe]===null){E[xe]=me,_e=xe;break}if(_e===-1)break}let de=P[_e];de&&de.connect(me)}}let R=new z,W=new z;function Y(ee,le,me){R.setFromMatrixPosition(le.matrixWorld),W.setFromMatrixPosition(me.matrixWorld);let _e=R.distanceTo(W),de=le.projectionMatrix.elements,xe=me.projectionMatrix.elements,ze=de[14]/(de[10]-1),H=de[14]/(de[10]+1),ae=(de[9]+1)/de[5],v=(de[9]-1)/de[5],b=(de[8]-1)/de[0],U=(xe[8]+1)/xe[0],V=ze*b,q=ze*U,K=_e/(-b+U),ge=K*-b;if(le.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(ge),ee.translateZ(K),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),de[10]===-1)ee.projectionMatrix.copy(le.projectionMatrix),ee.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let fe=ze+K,I=H+K,T=V-ge,j=q+(_e-ge),te=ae*H/I*fe,he=v*H/I*fe;ee.projectionMatrix.makePerspective(T,j,te,he,fe,I),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function Q(ee,le){le===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(le.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let le=ee.near,me=ee.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(me=m.depthFar)),F.near=A.near=M.near=le,F.far=A.far=M.far=me,(C!==F.near||k!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,k=F.far),F.layers.mask=ee.layers.mask|6,M.layers.mask=F.layers.mask&3,A.layers.mask=F.layers.mask&5;let _e=ee.parent,de=F.cameras;Q(F,_e);for(let xe=0;xe<de.length;xe++)Q(de[xe],_e);de.length===2?Y(F,M,A):F.projectionMatrix.copy(M.projectionMatrix),ie(ee,F,_e)};function ie(ee,le,me){me===null?ee.matrix.copy(le.matrixWorld):(ee.matrix.copy(me.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(le.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(le.projectionMatrix),ee.projectionMatrixInverse.copy(le.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=yi*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(ee){return p[ee]};let ce=null;function ye(ee,le){if(f=le.getViewerPose(c||o),g=le,f!==null){let me=f.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let _e=!1;me.length!==F.cameras.length&&(F.cameras.length=0,_e=!0);for(let H=0;H<me.length;H++){let ae=me[H],v=null;if(h!==null)v=h.getViewport(ae);else{let U=u.getViewSubImage(d,ae);v=U.viewport,H===0&&(e.setRenderTargetTextures(_,U.colorTexture,U.depthStencilTexture),e.setRenderTarget(_))}let b=N[H];b===void 0&&(b=new Et,b.layers.enable(H),b.viewport=new ht,N[H]=b),b.matrix.fromArray(ae.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.projectionMatrix.fromArray(ae.projectionMatrix),b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),b.viewport.set(v.x,v.y,v.width,v.height),H===0&&(F.matrix.copy(b.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),_e===!0&&F.cameras.push(b)}let de=i.enabledFeatures;if(de&&de.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let H=u.getDepthInformation(me[0]);H&&H.isValid&&H.texture&&m.init(H,i.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let H=0;H<me.length;H++){let ae=me[H].camera;if(ae){let v=p[ae];v||(v=new Fo,p[ae]=v);let b=u.getCameraImage(ae);v.sourceTexture=b}}}}for(let me=0;me<P.length;me++){let _e=E[me],de=P[me];_e!==null&&de!==void 0&&de.update(_e,le,c||o)}ce&&ce(ee,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),g=null}let pe=new ig;pe.setAnimationLoop(ye),this.setAnimationLoop=function(ee){ce=ee},this.dispose=function(){}}},Fi=new Hn,xS=new Je;function yS(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,pd(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),f(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Gt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Gt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),y=S.envMap,_=S.envMapRotation;y&&(m.envMap.value=y,Fi.copy(_),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),m.envMapRotation.value.setFromMatrix4(xS.makeRotationFromEuler(Fi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function _S(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let _=y.program;n.uniformBlockBinding(S,_)}function c(S,y){let _=i[S.id];_===void 0&&(g(S),_=f(S),i[S.id]=_,S.addEventListener("dispose",m));let P=y.program;n.updateUBOMapping(S,P);let E=e.render.frame;s[S.id]!==E&&(d(S),s[S.id]=E)}function f(S){let y=u();S.__bindingPointIndex=y;let _=r.createBuffer(),P=S.__size,E=S.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,P,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let y=i[S.id],_=S.uniforms,P=S.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let E=0,D=_.length;E<D;E++){let O=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,A=O.length;M<A;M++){let N=O[M];if(h(N,E,M,P)===!0){let F=N.__offset,C=Array.isArray(N.value)?N.value:[N.value],k=0;for(let G=0;G<C.length;G++){let w=C[G],B=x(w);typeof w=="number"||typeof w=="boolean"?(N.__data[0]=w,r.bufferSubData(r.UNIFORM_BUFFER,F+k,N.__data)):w.isMatrix3?(N.__data[0]=w.elements[0],N.__data[1]=w.elements[1],N.__data[2]=w.elements[2],N.__data[3]=0,N.__data[4]=w.elements[3],N.__data[5]=w.elements[4],N.__data[6]=w.elements[5],N.__data[7]=0,N.__data[8]=w.elements[6],N.__data[9]=w.elements[7],N.__data[10]=w.elements[8],N.__data[11]=0):(w.toArray(N.__data,k),k+=B.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,N.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(S,y,_,P){let E=S.value,D=y+"_"+_;if(P[D]===void 0)return typeof E=="number"||typeof E=="boolean"?P[D]=E:P[D]=E.clone(),!0;{let O=P[D];if(typeof E=="number"||typeof E=="boolean"){if(O!==E)return P[D]=E,!0}else if(O.equals(E)===!1)return O.copy(E),!0}return!1}function g(S){let y=S.uniforms,_=0,P=16;for(let D=0,O=y.length;D<O;D++){let M=Array.isArray(y[D])?y[D]:[y[D]];for(let A=0,N=M.length;A<N;A++){let F=M[A],C=Array.isArray(F.value)?F.value:[F.value];for(let k=0,G=C.length;k<G;k++){let w=C[k],B=x(w),R=_%P,W=R%B.boundary,Y=R+W;_+=W,Y!==0&&P-Y<B.storage&&(_+=P-Y),F.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=B.storage}}}let E=_%P;return E>0&&(_+=P-E),S.__size=_,S.__cache={},this}function x(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){let y=S.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(let S in i)r.deleteBuffer(i[S]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var fr=class{constructor(e={}){let{canvas:t=Tm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,P=!1;this._outputColorSpace=kt;let E=0,D=0,O=null,M=-1,A=null,N=new ht,F=new ht,C=null,k=new Be(0),G=0,w=t.width,B=t.height,R=1,W=null,Y=null,Q=new ht(0,0,w,B),ie=new ht(0,0,w,B),ce=!1,ye=new Ps,pe=!1,ee=!1,le=new Je,me=new z,_e=new ht,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function ze(){return O===null?R:1}let H=n;function ae(L,Z){return t.getContext(L,Z)}try{let L={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Me,!1),H===null){let Z="webgl2";if(H=ae(Z,L),H===null)throw ae(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let v,b,U,V,q,K,ge,fe,I,T,j,te,he,oe,Ee,we,Oe,Ne,ve,Pe,qe,De,Ce,Ze;function X(){v=new Ov(H),v.init(),De=new pS(H,v),b=new Pv(H,v,e,De),U=new dS(H,v),b.reversedDepthBuffer&&d&&U.buffers.depth.setReversed(!0),V=new zv(H),q=new QM,K=new hS(H,v,U,q,b,De,V),ge=new Lv(_),fe=new Nv(_),I=new X0(H),Ce=new Cv(H,I),T=new Bv(H,I,V,Ce),j=new Hv(H,T,I,V),ve=new Vv(H,b,K),we=new Iv(q),te=new $M(_,ge,fe,v,b,Ce,we),he=new yS(_,q),oe=new tS,Ee=new aS(v),Ne=new Ev(_,ge,fe,U,j,h,l),Oe=new uS(_,j,b),Ze=new _S(H,V,b,U),Pe=new Rv(H,v,V),qe=new kv(H,v,V),V.programs=te.programs,_.capabilities=b,_.extensions=v,_.properties=q,_.renderLists=oe,_.shadowMap=Oe,_.state=U,_.info=V}X();let Se=new Ld(_,H);this.xr=Se,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let L=v.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=v.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(L){L!==void 0&&(R=L,this.setSize(w,B,!1))},this.getSize=function(L){return L.set(w,B)},this.setSize=function(L,Z,ne=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}w=L,B=Z,t.width=Math.floor(L*R),t.height=Math.floor(Z*R),ne===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(w*R,B*R).floor()},this.setDrawingBufferSize=function(L,Z,ne){w=L,B=Z,R=ne,t.width=Math.floor(L*ne),t.height=Math.floor(Z*ne),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(N)},this.getViewport=function(L){return L.copy(Q)},this.setViewport=function(L,Z,ne,re){L.isVector4?Q.set(L.x,L.y,L.z,L.w):Q.set(L,Z,ne,re),U.viewport(N.copy(Q).multiplyScalar(R).round())},this.getScissor=function(L){return L.copy(ie)},this.setScissor=function(L,Z,ne,re){L.isVector4?ie.set(L.x,L.y,L.z,L.w):ie.set(L,Z,ne,re),U.scissor(F.copy(ie).multiplyScalar(R).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(L){U.setScissorTest(ce=L)},this.setOpaqueSort=function(L){W=L},this.setTransparentSort=function(L){Y=L},this.getClearColor=function(L){return L.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,ne=!0){let re=0;if(L){let J=!1;if(O!==null){let be=O.texture.format;J=be===Jl||be===Zl||be===Kl}if(J){let be=O.texture.type,Le=be===Xn||be===Yr||be===Bs||be===zs||be===Xl||be===Yl,ke=Ne.getClearColor(),Fe=Ne.getClearAlpha(),Xe=ke.r,je=ke.g,He=ke.b;Le?(g[0]=Xe,g[1]=je,g[2]=He,g[3]=Fe,H.clearBufferuiv(H.COLOR,0,g)):(x[0]=Xe,x[1]=je,x[2]=He,x[3]=Fe,H.clearBufferiv(H.COLOR,0,x))}else re|=H.COLOR_BUFFER_BIT}Z&&(re|=H.DEPTH_BUFFER_BIT),ne&&(re|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ne.dispose(),oe.dispose(),Ee.dispose(),q.dispose(),ge.dispose(),fe.dispose(),j.dispose(),Ce.dispose(),Ze.dispose(),te.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Tn),Se.removeEventListener("sessionend",to),$e.stop()};function Ae(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let L=V.autoReset,Z=Oe.enabled,ne=Oe.autoUpdate,re=Oe.needsUpdate,J=Oe.type;X(),V.autoReset=L,Oe.enabled=Z,Oe.autoUpdate=ne,Oe.needsUpdate=re,Oe.type=J}function Me(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ue(L){let Z=L.target;Z.removeEventListener("dispose",ue),Ie(Z)}function Ie(L){Ve(L),q.remove(L)}function Ve(L){let Z=q.get(L).programs;Z!==void 0&&(Z.forEach(function(ne){te.releaseProgram(ne)}),L.isShaderMaterial&&te.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,ne,re,J,be){Z===null&&(Z=de);let Le=J.isMesh&&J.matrixWorld.determinant()<0,ke=rs(L,Z,ne,re,J);U.setMaterial(re,Le);let Fe=ne.index,Xe=1;if(re.wireframe===!0){if(Fe=T.getWireframeAttribute(ne),Fe===void 0)return;Xe=2}let je=ne.drawRange,He=ne.attributes.position,ot=je.start*Xe,St=(je.start+je.count)*Xe;be!==null&&(ot=Math.max(ot,be.start*Xe),St=Math.min(St,(be.start+be.count)*Xe)),Fe!==null?(ot=Math.max(ot,0),St=Math.min(St,Fe.count)):He!=null&&(ot=Math.max(ot,0),St=Math.min(St,He.count));let Bt=St-ot;if(Bt<0||Bt===1/0)return;Ce.setup(J,re,ke,ne,Fe);let Ct,wt=Pe;if(Fe!==null&&(Ct=I.get(Fe),wt=qe,wt.setIndex(Ct)),J.isMesh)re.wireframe===!0?(U.setLineWidth(re.wireframeLinewidth*ze()),wt.setMode(H.LINES)):wt.setMode(H.TRIANGLES);else if(J.isLine){let We=re.linewidth;We===void 0&&(We=1),U.setLineWidth(We*ze()),J.isLineSegments?wt.setMode(H.LINES):J.isLineLoop?wt.setMode(H.LINE_LOOP):wt.setMode(H.LINE_STRIP)}else J.isPoints?wt.setMode(H.POINTS):J.isSprite&&wt.setMode(H.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)ws("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(v.get("WEBGL_multi_draw"))wt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let We=J._multiDrawStarts,Lt=J._multiDrawCounts,dt=J._multiDrawCount,gn=Fe?I.get(Fe).bytesPerElement:1,ss=q.get(re).currentProgram.getUniforms();for(let xn=0;xn<dt;xn++)ss.setValue(H,"_gl_DrawID",xn),wt.render(We[xn]/gn,Lt[xn])}else if(J.isInstancedMesh)wt.renderInstances(ot,Bt,J.count);else if(ne.isInstancedBufferGeometry){let We=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Lt=Math.min(ne.instanceCount,We);wt.renderInstances(ot,Bt,Lt)}else wt.render(ot,Bt)};function vt(L,Z,ne){L.transparent===!0&&L.side===Nt&&L.forceSinglePass===!1?(L.side=Gt,L.needsUpdate=!0,Jn(L,Z,ne),L.side=Vn,L.needsUpdate=!0,Jn(L,Z,ne),L.side=Nt):Jn(L,Z,ne)}this.compile=function(L,Z,ne=null){ne===null&&(ne=L),p=Ee.get(ne),p.init(Z),y.push(p),ne.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),L!==ne&&L.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let re=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let be=J.material;if(be)if(Array.isArray(be))for(let Le=0;Le<be.length;Le++){let ke=be[Le];vt(ke,ne,J),re.add(ke)}else vt(be,ne,J),re.add(be)}),p=y.pop(),re},this.compileAsync=function(L,Z,ne=null){let re=this.compile(L,Z,ne);return new Promise(J=>{function be(){if(re.forEach(function(Le){q.get(Le).currentProgram.isReady()&&re.delete(Le)}),re.size===0){J(L);return}setTimeout(be,10)}v.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let ct=null;function Fn(L){ct&&ct(L)}function Tn(){$e.stop()}function to(){$e.start()}let $e=new ig;$e.setAnimationLoop(Fn),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(L){ct=L,Se.setAnimationLoop(L),L===null?$e.stop():$e.start()},Se.addEventListener("sessionstart",Tn),Se.addEventListener("sessionend",to),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(Z),Z=Se.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,Z,O),p=Ee.get(L,y.length),p.init(Z),y.push(p),le.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ye.setFromProjectionMatrix(le,zn,Z.reversedDepth),ee=this.localClippingEnabled,pe=we.init(this.clippingPlanes,ee),m=oe.get(L,S.length),m.init(),S.push(m),Se.enabled===!0&&Se.isPresenting===!0){let be=_.xr.getDepthSensingMesh();be!==null&&Mt(be,Z,-1/0,_.sortObjects)}Mt(L,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(W,Y),xe=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,xe&&Ne.addToRenderList(m,L),this.info.render.frame++,pe===!0&&we.beginShadows();let ne=p.state.shadowsArray;Oe.render(ne,L,Z),pe===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=m.opaque,J=m.transmissive;if(p.setupLights(),Z.isArrayCamera){let be=Z.cameras;if(J.length>0)for(let Le=0,ke=be.length;Le<ke;Le++){let Fe=be[Le];mn(re,J,L,Fe)}xe&&Ne.render(L);for(let Le=0,ke=be.length;Le<ke;Le++){let Fe=be[Le];Kt(m,L,Fe,Fe.viewport)}}else J.length>0&&mn(re,J,L,Z),xe&&Ne.render(L),Kt(m,L,Z);O!==null&&D===0&&(K.updateMultisampleRenderTarget(O),K.updateRenderTargetMipmap(O)),L.isScene===!0&&L.onAfterRender(_,L,Z),Ce.resetDefaultState(),M=-1,A=null,y.pop(),y.length>0?(p=y[y.length-1],pe===!0&&we.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Mt(L,Z,ne,re){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)ne=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ye.intersectsSprite(L)){re&&_e.setFromMatrixPosition(L.matrixWorld).applyMatrix4(le);let Le=j.update(L),ke=L.material;ke.visible&&m.push(L,Le,ke,ne,_e.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ye.intersectsObject(L))){let Le=j.update(L),ke=L.material;if(re&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),_e.copy(L.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),_e.copy(Le.boundingSphere.center)),_e.applyMatrix4(L.matrixWorld).applyMatrix4(le)),Array.isArray(ke)){let Fe=Le.groups;for(let Xe=0,je=Fe.length;Xe<je;Xe++){let He=Fe[Xe],ot=ke[He.materialIndex];ot&&ot.visible&&m.push(L,Le,ot,ne,_e.z,He)}}else ke.visible&&m.push(L,Le,ke,ne,_e.z,null)}}let be=L.children;for(let Le=0,ke=be.length;Le<ke;Le++)Mt(be[Le],Z,ne,re)}function Kt(L,Z,ne,re){let J=L.opaque,be=L.transmissive,Le=L.transparent;p.setupLightsView(ne),pe===!0&&we.setGlobalState(_.clippingPlanes,ne),re&&U.viewport(N.copy(re)),J.length>0&&ns(J,Z,ne),be.length>0&&ns(be,Z,ne),Le.length>0&&ns(Le,Z,ne),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function mn(L,Z,ne,re){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[re.id]===void 0&&(p.state.transmissionRenderTarget[re.id]=new rr(1,1,{generateMipmaps:!0,type:v.has("EXT_color_buffer_half_float")||v.has("EXT_color_buffer_float")?ks:Xn,minFilter:qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let be=p.state.transmissionRenderTarget[re.id],Le=re.viewport||N;be.setSize(Le.z*_.transmissionResolutionScale,Le.w*_.transmissionResolutionScale);let ke=_.getRenderTarget(),Fe=_.getActiveCubeFace(),Xe=_.getActiveMipmapLevel();_.setRenderTarget(be),_.getClearColor(k),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),xe&&Ne.render(ne);let je=_.toneMapping;_.toneMapping=Cr;let He=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),p.setupLightsView(re),pe===!0&&we.setGlobalState(_.clippingPlanes,re),ns(L,ne,re),K.updateMultisampleRenderTarget(be),K.updateRenderTargetMipmap(be),v.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let St=0,Bt=Z.length;St<Bt;St++){let Ct=Z[St],wt=Ct.object,We=Ct.geometry,Lt=Ct.material,dt=Ct.group;if(Lt.side===Nt&&wt.layers.test(re.layers)){let gn=Lt.side;Lt.side=Gt,Lt.needsUpdate=!0,ii(wt,ne,re,We,Lt,dt),Lt.side=gn,Lt.needsUpdate=!0,ot=!0}}ot===!0&&(K.updateMultisampleRenderTarget(be),K.updateRenderTargetMipmap(be))}_.setRenderTarget(ke,Fe,Xe),_.setClearColor(k,G),He!==void 0&&(re.viewport=He),_.toneMapping=je}function ns(L,Z,ne){let re=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,be=L.length;J<be;J++){let Le=L[J],ke=Le.object,Fe=Le.geometry,Xe=Le.group,je=Le.material;je.allowOverride===!0&&re!==null&&(je=re),ke.layers.test(ne.layers)&&ii(ke,Z,ne,Fe,je,Xe)}}function ii(L,Z,ne,re,J,be){L.onBeforeRender(_,Z,ne,re,J,be),L.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(_,Z,ne,re,L,be),J.transparent===!0&&J.side===Nt&&J.forceSinglePass===!1?(J.side=Gt,J.needsUpdate=!0,_.renderBufferDirect(ne,Z,re,J,L,be),J.side=Vn,J.needsUpdate=!0,_.renderBufferDirect(ne,Z,re,J,L,be),J.side=Nt):_.renderBufferDirect(ne,Z,re,J,L,be),L.onAfterRender(_,Z,ne,re,J,be)}function Jn(L,Z,ne){Z.isScene!==!0&&(Z=de);let re=q.get(L),J=p.state.lights,be=p.state.shadowsArray,Le=J.state.version,ke=te.getParameters(L,J.state,be,Z,ne),Fe=te.getProgramCacheKey(ke),Xe=re.programs;re.environment=L.isMeshStandardMaterial?Z.environment:null,re.fog=Z.fog,re.envMap=(L.isMeshStandardMaterial?fe:ge).get(L.envMap||re.environment),re.envMapRotation=re.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,Xe===void 0&&(L.addEventListener("dispose",ue),Xe=new Map,re.programs=Xe);let je=Xe.get(Fe);if(je!==void 0){if(re.currentProgram===je&&re.lightsStateVersion===Le)return ro(L,ke),je}else ke.uniforms=te.getUniforms(L),L.onBeforeCompile(ke,_),je=te.acquireProgram(ke,Fe),Xe.set(Fe,je),re.uniforms=ke.uniforms;let He=re.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(He.clippingPlanes=we.uniform),ro(L,ke),re.needsLights=nu(L),re.lightsStateVersion=Le,re.needsLights&&(He.ambientLightColor.value=J.state.ambient,He.lightProbe.value=J.state.probe,He.directionalLights.value=J.state.directional,He.directionalLightShadows.value=J.state.directionalShadow,He.spotLights.value=J.state.spot,He.spotLightShadows.value=J.state.spotShadow,He.rectAreaLights.value=J.state.rectArea,He.ltc_1.value=J.state.rectAreaLTC1,He.ltc_2.value=J.state.rectAreaLTC2,He.pointLights.value=J.state.point,He.pointLightShadows.value=J.state.pointShadow,He.hemisphereLights.value=J.state.hemi,He.directionalShadowMap.value=J.state.directionalShadowMap,He.directionalShadowMatrix.value=J.state.directionalShadowMatrix,He.spotShadowMap.value=J.state.spotShadowMap,He.spotLightMatrix.value=J.state.spotLightMatrix,He.spotLightMap.value=J.state.spotLightMap,He.pointShadowMap.value=J.state.pointShadowMap,He.pointShadowMatrix.value=J.state.pointShadowMatrix),re.currentProgram=je,re.uniformsList=null,je}function no(L){if(L.uniformsList===null){let Z=L.currentProgram.getUniforms();L.uniformsList=qs.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function ro(L,Z){let ne=q.get(L);ne.outputColorSpace=Z.outputColorSpace,ne.batching=Z.batching,ne.batchingColor=Z.batchingColor,ne.instancing=Z.instancing,ne.instancingColor=Z.instancingColor,ne.instancingMorph=Z.instancingMorph,ne.skinning=Z.skinning,ne.morphTargets=Z.morphTargets,ne.morphNormals=Z.morphNormals,ne.morphColors=Z.morphColors,ne.morphTargetsCount=Z.morphTargetsCount,ne.numClippingPlanes=Z.numClippingPlanes,ne.numIntersection=Z.numClipIntersection,ne.vertexAlphas=Z.vertexAlphas,ne.vertexTangents=Z.vertexTangents,ne.toneMapping=Z.toneMapping}function rs(L,Z,ne,re,J){Z.isScene!==!0&&(Z=de),K.resetTextureUnits();let be=Z.fog,Le=re.isMeshStandardMaterial?Z.environment:null,ke=O===null?_.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Jt,Fe=(re.isMeshStandardMaterial?fe:ge).get(re.envMap||Le),Xe=re.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,je=!!ne.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),He=!!ne.morphAttributes.position,ot=!!ne.morphAttributes.normal,St=!!ne.morphAttributes.color,Bt=Cr;re.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Bt=_.toneMapping);let Ct=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,wt=Ct!==void 0?Ct.length:0,We=q.get(re),Lt=p.state.lights;if(pe===!0&&(ee===!0||L!==A)){let nn=L===A&&re.id===M;we.setState(re,L,nn)}let dt=!1;re.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Lt.state.version||We.outputColorSpace!==ke||J.isBatchedMesh&&We.batching===!1||!J.isBatchedMesh&&We.batching===!0||J.isBatchedMesh&&We.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&We.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&We.instancing===!1||!J.isInstancedMesh&&We.instancing===!0||J.isSkinnedMesh&&We.skinning===!1||!J.isSkinnedMesh&&We.skinning===!0||J.isInstancedMesh&&We.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&We.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&We.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&We.instancingMorph===!1&&J.morphTexture!==null||We.envMap!==Fe||re.fog===!0&&We.fog!==be||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==we.numPlanes||We.numIntersection!==we.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==je||We.morphTargets!==He||We.morphNormals!==ot||We.morphColors!==St||We.toneMapping!==Bt||We.morphTargetsCount!==wt)&&(dt=!0):(dt=!0,We.__version=re.version);let gn=We.currentProgram;dt===!0&&(gn=Jn(re,Z,J));let ss=!1,xn=!1,io=!1,Dt=gn.getUniforms(),An=We.uniforms;if(U.useProgram(gn.program)&&(ss=!0,xn=!0,io=!0),re.id!==M&&(M=re.id,xn=!0),ss||A!==L){U.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Dt.setValue(H,"projectionMatrix",L.projectionMatrix),Dt.setValue(H,"viewMatrix",L.matrixWorldInverse);let un=Dt.map.cameraPosition;un!==void 0&&un.setValue(H,me.setFromMatrixPosition(L.matrixWorld)),b.logarithmicDepthBuffer&&Dt.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Dt.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),A!==L&&(A=L,xn=!0,io=!0)}if(J.isSkinnedMesh){Dt.setOptional(H,J,"bindMatrix"),Dt.setOptional(H,J,"bindMatrixInverse");let nn=J.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Dt.setValue(H,"boneTexture",nn.boneTexture,K))}J.isBatchedMesh&&(Dt.setOptional(H,J,"batchingTexture"),Dt.setValue(H,"batchingTexture",J._matricesTexture,K),Dt.setOptional(H,J,"batchingIdTexture"),Dt.setValue(H,"batchingIdTexture",J._indirectTexture,K),Dt.setOptional(H,J,"batchingColorTexture"),J._colorsTexture!==null&&Dt.setValue(H,"batchingColorTexture",J._colorsTexture,K));let En=ne.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&ve.update(J,ne,gn),(xn||We.receiveShadow!==J.receiveShadow)&&(We.receiveShadow=J.receiveShadow,Dt.setValue(H,"receiveShadow",J.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(An.envMap.value=Fe,An.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Z.environment!==null&&(An.envMapIntensity.value=Z.environmentIntensity),xn&&(Dt.setValue(H,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&is(An,io),be&&re.fog===!0&&he.refreshFogUniforms(An,be),he.refreshMaterialUniforms(An,re,R,B,p.state.transmissionRenderTarget[L.id]),qs.upload(H,no(We),An,K)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(qs.upload(H,no(We),An,K),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Dt.setValue(H,"center",J.center),Dt.setValue(H,"modelViewMatrix",J.modelViewMatrix),Dt.setValue(H,"normalMatrix",J.normalMatrix),Dt.setValue(H,"modelMatrix",J.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let nn=re.uniformsGroups;for(let un=0,ru=nn.length;un<ru;un++){let si=nn[un];Ze.update(si,gn),Ze.bind(si,gn)}}return gn}function is(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function nu(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(L,Z,ne){let re=q.get(L);re.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),q.get(L.texture).__webglTexture=Z,q.get(L.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ne,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Z){let ne=q.get(L);ne.__webglFramebuffer=Z,ne.__useDefaultFramebuffer=Z===void 0};let mx=H.createFramebuffer();this.setRenderTarget=function(L,Z=0,ne=0){O=L,E=Z,D=ne;let re=!0,J=null,be=!1,Le=!1;if(L){let Fe=q.get(L);if(Fe.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(H.FRAMEBUFFER,null),re=!1;else if(Fe.__webglFramebuffer===void 0)K.setupRenderTarget(L);else if(Fe.__hasExternalTextures)K.rebindTextures(L,q.get(L.texture).__webglTexture,q.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let He=L.depthTexture;if(Fe.__boundDepthTexture!==He){if(He!==null&&q.has(He)&&(L.width!==He.image.width||L.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(L)}}let Xe=L.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Le=!0);let je=q.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(je[Z])?J=je[Z][ne]:J=je[Z],be=!0):L.samples>0&&K.useMultisampledRTT(L)===!1?J=q.get(L).__webglMultisampledFramebuffer:Array.isArray(je)?J=je[ne]:J=je,N.copy(L.viewport),F.copy(L.scissor),C=L.scissorTest}else N.copy(Q).multiplyScalar(R).floor(),F.copy(ie).multiplyScalar(R).floor(),C=ce;if(ne!==0&&(J=mx),U.bindFramebuffer(H.FRAMEBUFFER,J)&&re&&U.drawBuffers(L,J),U.viewport(N),U.scissor(F),U.setScissorTest(C),be){let Fe=q.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Fe.__webglTexture,ne)}else if(Le){let Fe=Z;for(let Xe=0;Xe<L.textures.length;Xe++){let je=q.get(L.textures[Xe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Xe,je.__webglTexture,ne,Fe)}}else if(L!==null&&ne!==0){let Fe=q.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Fe.__webglTexture,ne)}M=-1},this.readRenderTargetPixels=function(L,Z,ne,re,J,be,Le,ke=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=q.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){U.bindFramebuffer(H.FRAMEBUFFER,Fe);try{let Xe=L.textures[ke],je=Xe.format,He=Xe.type;if(!b.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!b.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-re&&ne>=0&&ne<=L.height-J&&(L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ke),H.readPixels(Z,ne,re,J,De.convert(je),De.convert(He),be))}finally{let Xe=O!==null?q.get(O).__webglFramebuffer:null;U.bindFramebuffer(H.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(L,Z,ne,re,J,be,Le,ke=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=q.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe)if(Z>=0&&Z<=L.width-re&&ne>=0&&ne<=L.height-J){U.bindFramebuffer(H.FRAMEBUFFER,Fe);let Xe=L.textures[ke],je=Xe.format,He=Xe.type;if(!b.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!b.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ot),H.bufferData(H.PIXEL_PACK_BUFFER,be.byteLength,H.STREAM_READ),L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ke),H.readPixels(Z,ne,re,J,De.convert(je),De.convert(He),0);let St=O!==null?q.get(O).__webglFramebuffer:null;U.bindFramebuffer(H.FRAMEBUFFER,St);let Bt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Am(H,Bt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ot),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,be),H.deleteBuffer(ot),H.deleteSync(Bt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Z=null,ne=0){let re=Math.pow(2,-ne),J=Math.floor(L.image.width*re),be=Math.floor(L.image.height*re),Le=Z!==null?Z.x:0,ke=Z!==null?Z.y:0;K.setTexture2D(L,0),H.copyTexSubImage2D(H.TEXTURE_2D,ne,0,0,Le,ke,J,be),U.unbindTexture()};let gx=H.createFramebuffer(),xx=H.createFramebuffer();this.copyTextureToTexture=function(L,Z,ne=null,re=null,J=0,be=null){be===null&&(J!==0?(ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=J,J=0):be=0);let Le,ke,Fe,Xe,je,He,ot,St,Bt,Ct=L.isCompressedTexture?L.mipmaps[be]:L.image;if(ne!==null)Le=ne.max.x-ne.min.x,ke=ne.max.y-ne.min.y,Fe=ne.isBox3?ne.max.z-ne.min.z:1,Xe=ne.min.x,je=ne.min.y,He=ne.isBox3?ne.min.z:0;else{let En=Math.pow(2,-J);Le=Math.floor(Ct.width*En),ke=Math.floor(Ct.height*En),L.isDataArrayTexture?Fe=Ct.depth:L.isData3DTexture?Fe=Math.floor(Ct.depth*En):Fe=1,Xe=0,je=0,He=0}re!==null?(ot=re.x,St=re.y,Bt=re.z):(ot=0,St=0,Bt=0);let wt=De.convert(Z.format),We=De.convert(Z.type),Lt;Z.isData3DTexture?(K.setTexture3D(Z,0),Lt=H.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(K.setTexture2DArray(Z,0),Lt=H.TEXTURE_2D_ARRAY):(K.setTexture2D(Z,0),Lt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Z.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Z.unpackAlignment);let dt=H.getParameter(H.UNPACK_ROW_LENGTH),gn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),ss=H.getParameter(H.UNPACK_SKIP_PIXELS),xn=H.getParameter(H.UNPACK_SKIP_ROWS),io=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ct.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ct.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Xe),H.pixelStorei(H.UNPACK_SKIP_ROWS,je),H.pixelStorei(H.UNPACK_SKIP_IMAGES,He);let Dt=L.isDataArrayTexture||L.isData3DTexture,An=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){let En=q.get(L),nn=q.get(Z),un=q.get(En.__renderTarget),ru=q.get(nn.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,un.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,ru.__webglFramebuffer);for(let si=0;si<Fe;si++)Dt&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,q.get(L).__webglTexture,J,He+si),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,q.get(Z).__webglTexture,be,Bt+si)),H.blitFramebuffer(Xe,je,Le,ke,ot,St,Le,ke,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(J!==0||L.isRenderTargetTexture||q.has(L)){let En=q.get(L),nn=q.get(Z);U.bindFramebuffer(H.READ_FRAMEBUFFER,gx),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,xx);for(let un=0;un<Fe;un++)Dt?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,En.__webglTexture,J,He+un):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,En.__webglTexture,J),An?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,nn.__webglTexture,be,Bt+un):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,nn.__webglTexture,be),J!==0?H.blitFramebuffer(Xe,je,Le,ke,ot,St,Le,ke,H.COLOR_BUFFER_BIT,H.NEAREST):An?H.copyTexSubImage3D(Lt,be,ot,St,Bt+un,Xe,je,Le,ke):H.copyTexSubImage2D(Lt,be,ot,St,Xe,je,Le,ke);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else An?L.isDataTexture||L.isData3DTexture?H.texSubImage3D(Lt,be,ot,St,Bt,Le,ke,Fe,wt,We,Ct.data):Z.isCompressedArrayTexture?H.compressedTexSubImage3D(Lt,be,ot,St,Bt,Le,ke,Fe,wt,Ct.data):H.texSubImage3D(Lt,be,ot,St,Bt,Le,ke,Fe,wt,We,Ct):L.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,be,ot,St,Le,ke,wt,We,Ct.data):L.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,be,ot,St,Ct.width,Ct.height,wt,Ct.data):H.texSubImage2D(H.TEXTURE_2D,be,ot,St,Le,ke,wt,We,Ct);H.pixelStorei(H.UNPACK_ROW_LENGTH,dt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,gn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ss),H.pixelStorei(H.UNPACK_SKIP_ROWS,xn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,io),be===0&&Z.generateMipmaps&&H.generateMipmap(Lt),U.unbindTexture()},this.initRenderTarget=function(L){q.get(L).__webglFramebuffer===void 0&&K.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?K.setTextureCube(L,0):L.isData3DTexture?K.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?K.setTexture2DArray(L,0):K.setTexture2D(L,0),U.unbindTexture()},this.resetState=function(){E=0,D=0,O=null,U.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};function ug(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Tt,c=0;for(let f=0;f<r.length;++f){let u=r[f],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in u.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(u.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in u.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(u.morphAttributes[h])}if(e){let h;if(t)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,f),c+=h}}if(t){let f=0,u=[];for(let d=0;d<r.length;++d){let h=r[d].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+f);f+=r[d].attributes.position.count}l.setIndex(u)}for(let f in s){let u=cg(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in o){let u=o[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<u;++d){let h=[];for(let x=0;x<o[f].length;++x)h.push(o[f][x][d]);let g=cg(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}return l}function cg(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let f=r[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=f.gpuType),i!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let o=new e(s),a=new Ft(o,t,n),l=0;for(let c=0;c<r.length;++c){let f=r[c];if(f.isInterleavedBufferAttribute){let u=l/t;for(let d=0,h=f.count;d<h;d++)for(let g=0;g<t;g++){let x=f.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(f.array,l);l+=f.count*t}return i!==void 0&&(a.gpuType=i),a}function Ud(r,e){if(e===ad)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Hs||e===ra){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Hs)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var hr=class extends lr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Tr.extractUrlBase(e);o=Tr.resolveURL(c,this.path)}else o=Tr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Ns(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(f){t(f),s.manager.itemEnd(e)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===mg){try{o[st.KHR_BINARY_GLTF]=new nh(e)}catch(u){i&&i(u);return}s=JSON.parse(o[st.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ch(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let u=this.pluginCallbacks[f](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){let u=s.extensionsUsed[f],d=s.extensionsRequired||[];switch(u){case st.KHR_MATERIALS_UNLIT:o[u]=new kd;break;case st.KHR_DRACO_MESH_COMPRESSION:o[u]=new rh(s,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:o[u]=new ih;break;case st.KHR_MESH_QUANTIZATION:o[u]=new sh;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function vS(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bd=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,f=new Be(16777215);l.color!==void 0&&f.setRGB(l.color[0],l.color[1],l.color[2],Jt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new an(f),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ci(f),c.distance=u;break;case"spot":c=new Zo(f),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),dr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},kd=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return mt}extendParams(e,t,n){let i=[];e.color=new Be(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Jt),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,kt))}return Promise.all(i)}},zd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Vd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(a,a)}return Promise.all(s)}},Hd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Gd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Wd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Jt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,kt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},qd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(a[0],a[1],a[2],Jt),Promise.all(s)}},Yd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},jd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(a[0],a[1],a[2],Jt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,kt)),Promise.all(s)}},Kd=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Zd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Jd=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},$d=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Qd=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},eh=class{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,f=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,u,d,i.mode,i.filter).then(function(h){return h.buffer}):o.ready.then(function(){let h=new ArrayBuffer(f*u);return o.decodeGltfBuffer(new Uint8Array(h),f,u,d,i.mode,i.filter),h})})}else return null}},th=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==In.TRIANGLES&&c.mode!==In.TRIANGLE_STRIP&&c.mode!==In.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(f=>(l[c]=f,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let f=c.pop(),u=f.isGroup?f.children:[f],d=c[0].count,h=[];for(let g of u){let x=new Je,m=new z,p=new sn,S=new z(1,1,1),y=new Io(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&S.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(m,p,S));for(let _ in l)if(_==="_COLOR_0"){let P=l[_];y.instanceColor=new Gr(P.array,P.itemSize,P.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);ft.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),h.push(y)}return f.isGroup?(f.clear(),f.add(...h),f):h[0]}))}},mg="glTF",sa=12,fg={JSON:1313821514,BIN:5130562},nh=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,sa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-sa,s=new DataView(e,sa),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===fg.JSON){let c=new Uint8Array(e,sa+o,a);this.content=n.decode(c)}else if(l===fg.BIN){let c=sa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let f in o){let u=ah[f]||f.toLowerCase();a[u]=o[f]}for(let f in e.attributes){let u=ah[f]||f.toLowerCase();if(o[f]!==void 0){let d=n.accessors[e.attributes[f]],h=Ys[d.componentType];c[u]=h.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(u,d){i.decodeDracoFile(f,function(h){for(let g in h.attributes){let x=h.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(h)},a,c,Jt,d)})})}},ih=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},sh=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},Lc=class extends Sr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,f=i-t,u=(n-t)/f,d=u*u,h=d*u,g=e*c,x=g-c,m=-2*h+3*d,p=h-d,S=1-m,y=p-d+u;for(let _=0;_!==a;_++){let P=o[x+_+a],E=o[x+_+l]*f,D=o[g+_+a],O=o[g+_]*f;s[_]=S*P+y*E+m*D+p*O}return s}},MS=new sn,oh=class extends Lc{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return MS.fromArray(s).normalize().toArray(s),s}},In={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dg={9728:Zt,9729:on,9984:Wl,9985:Os,9986:Li,9987:qn},hg={33071:Qn,33648:Ms,10497:tr},Fd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},jr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},SS={CUBICSPLINE:void 0,LINEAR:xi,STEP:gi},Nd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function bS(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ht({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vn})),r.DefaultMaterial}function Bi(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function dr(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function wS(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,f=e.length;c<f;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,f=e.length;c<f;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let f=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=f),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function TS(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function AS(r){let e,t=r.extensions&&r.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Od(t.attributes):e=r.indices+":"+Od(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Od(r.targets[n]);return e}function Od(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function lh(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ES(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var CS=new Je,ch=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Ai(this.options.manager):this.textureLoader=new Jo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ns(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Bi(s,a,i),dr(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,f]of o.children.entries())s(f,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Tr.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Fd[i.type],a=Ys[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ft(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Fd[i.type],c=Ys[i.componentType],f=c.BYTES_PER_ELEMENT,u=f*l,d=i.byteOffset||0,h=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(h&&h!==u){let p=Math.floor(d/h),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(S);y||(x=new c(a,p*h,i.count*h/f),y=new Es(x,h/f),t.cache.add(S,y)),m=new Cs(y,l,d%h/f,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),m=new Ft(x,l,g);if(i.sparse!==void 0){let p=Fd.SCALAR,S=Ys[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,P=new S(o[1],y,i.sparse.count*p),E=new c(o[2],_,i.sparse.count*l);a!==null&&(m=new Ft(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let D=0,O=P.length;D<O;D++){let M=P[D];if(m.setX(M,E[D*l]),l>=2&&m.setY(M,E[D*l+1]),l>=3&&m.setZ(M,E[D*l+2]),l>=4&&m.setW(M,E[D*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return f.magFilter=dg[d.magFilter]||on,f.minFilter=dg[d.minFilter]||qn,f.wrapS=hg[d.wrapS]||tr,f.wrapT=hg[d.wrapT]||tr,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Zt&&f.minFilter!==on,i.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let f=Promise.resolve(l).then(function(u){return new Promise(function(d,h){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Yt(x);m.needsUpdate=!0,d(m)}),t.load(Tr.resolveURL(u,s.path),g,void 0,h)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),dr(u,o),u.userData.mimeType=o.mimeType||ES(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[st.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Wr,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Is,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ht}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let u=i[st.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Jt),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,kt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Nt);let f=s.alphaMode||Nd.OPAQUE;if(f===Nd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===Nd.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==mt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Te(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==mt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==mt){let u=s.emissiveFactor;a.emissive=new Be().setRGB(u[0],u[1],u[2],Jt)}return s.emissiveTexture!==void 0&&o!==mt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,kt)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),dr(u,s),t.associations.set(u,{materials:e}),s.extensions&&Bi(i,u,s),u})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return pg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],f=AS(c),u=i[f];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=pg(new Tt,c,t),i[f]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let f=o[l].material===void 0?bS(this.cache):this.getDependency("material",o[l].material);a.push(f)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),f=l[l.length-1],u=[];for(let h=0,g=f.length;h<g;h++){let x=f[h],m=o[h],p,S=c[h];if(m.mode===In.TRIANGLES||m.mode===In.TRIANGLE_STRIP||m.mode===In.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Co(x,S):new rt(x,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===In.TRIANGLE_STRIP?p.geometry=Ud(p.geometry,ra):m.mode===In.TRIANGLE_FAN&&(p.geometry=Ud(p.geometry,Hs));else if(m.mode===In.LINES)p=new Lo(x,S);else if(m.mode===In.LINE_STRIP)p=new Si(x,S);else if(m.mode===In.LINE_LOOP)p=new Do(x,S);else if(m.mode===In.POINTS)p=new bi(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&TS(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),dr(p,s),m.extensions&&Bi(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let h=0,g=u.length;h<g;h++)t.associations.set(u[h],{meshes:e,primitives:h});if(u.length===1)return s.extensions&&Bi(i,u[0],s),u[0];let d=new Vt;s.extensions&&Bi(i,d,s),t.associations.set(d,{meshes:e});for(let h=0,g=u.length;h<g;h++)d.add(u[h]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Et(dd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ri(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),dr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,f=o.length;c<f;c++){let u=o[c];if(u){a.push(u);let d=new Je;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Po(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],f=[];for(let u=0,d=i.channels.length;u<d;u++){let h=i.channels[u],g=i.samplers[h.sampler],x=h.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,S=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",S)),c.push(g),f.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(f)]).then(function(u){let d=u[0],h=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,_=d.length;y<_;y++){let P=d[y],E=h[y],D=g[y],O=x[y],M=m[y];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();let A=n._createAnimationTracks(P,E,D,O,M);if(A)for(let N=0;N<A.length;N++)p.push(A[N])}let S=new Ti(s,void 0,p);return dr(S,i),S})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,f=a.length;c<f;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let f=c[0],u=c[1],d=c[2];d!==null&&f.traverse(function(h){h.isSkinnedMesh&&h.bind(d,CS)});for(let h=0,g=u.length;h<g;h++)f.add(u[h]);return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let f;if(s.isBone===!0?f=new Rs:c.length>1?f=new Vt:c.length===1?f=c[0]:f=new ft,f!==c[0])for(let u=0,d=c.length;u<d;u++)f.add(c[u]);if(s.name&&(f.userData.name=s.name,f.name=o),dr(f,s),s.extensions&&Bi(n,f,s),s.matrix!==void 0){let u=new Je;u.fromArray(s.matrix),f.applyMatrix4(u)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!i.associations.has(f))i.associations.set(f,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(f);i.associations.set(f,{...u})}return i.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Vt;n.name&&(s.name=i.createUniqueName(n.name)),dr(s,n),n.extensions&&Bi(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let f=0,u=l.length;f<u;f++)s.add(l[f]);let c=f=>{let u=new Map;for(let[d,h]of i.associations)(d instanceof dn||d instanceof Yt)&&u.set(d,h);return f.traverse(d=>{let h=i.associations.get(d);h!=null&&u.set(d,h)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,l=[];jr[s.path]===jr.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(jr[s.path]){case jr.weights:c=sr;break;case jr.rotation:c=or;break;case jr.translation:case jr.scale:c=ar;break;default:n.itemSize===1?c=sr:c=ar;break}let f=i.interpolation!==void 0?SS[i.interpolation]:xi,u=this._getArrayFromAccessor(n);for(let d=0,h=l.length;d<h;d++){let g=new c(l[d]+"."+jr[s.path],t.array,u,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=lh(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof or?oh:Lc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function RS(r,e,t){let n=e.attributes,i=new Pt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),a.normalized){let f=lh(Ys[a.componentType]);i.min.multiplyScalar(f),i.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new z,l=new z;for(let c=0,f=s.length;c<f;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],h=d.min,g=d.max;if(h!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(h[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(h[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(h[2]),Math.abs(g[2]))),d.normalized){let x=lh(Ys[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new fn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function pg(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=ah[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return at.workingColorSpace!==Jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),dr(r,e),RS(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?wS(r,e.targets,t):r})}var Dc={house:2,cabin:2,tree:2,truck:2,boat:1.6,car:1.6,tent:1.5,horse:1.3,person:1.1,man:1.1,woman:1.1,wolf:.8,rock:.8,table:.8,campfire:.7,fire:.7,torch:.7,barrel:.65,dog:.65,chair:.65,chest:.6,sword:.6,crate:.55,box:.5,lantern:.45,cat:.45,bird:.35,bucket:.35,bottle:.35,candle:.3,book:.3,apple:.3,mushroom:.3,key:.25};function PS(r){if(r?.meters)return Math.min(3.6,Math.max(.6,r.meters))/1.7;if(!r?.source?.includes("sketchfab.com"))return 1;let t=(String(r.name).toLowerCase().replace(/\[.*?\]|\(.*?\)/g," ").match(/[a-z]+/g)??[]).reverse().find(n=>Object.hasOwn(Dc,n)||Object.hasOwn(Dc,n.replace(/s$/,"")));return t?Dc[t]??Dc[t.replace(/s$/,"")]:1}function js(r){let e=new Map,t=null,n=(i,s,o,a,l,c,f)=>{i.holder.visible=!0,i.holder.position.set(o,a,l),i.holder.scale.setScalar(c*i.size),i.holder.rotation.y=f,i.mixer.setTime(s)};return{has:i=>e.has(i),name:i=>e.get(i)?.name??"",spot:i=>e.get(i)?.spot,size:i=>e.get(i)?.size??1,extent:i=>{let s=e.get(i);return s?s.dims.clone().multiplyScalar(s.size):null},async load(i,s,o){let a=await new hr().parseAsync(s,""),l=a.scene,c=new Ar(l);a.animations.length&&(c.clipAction(a.animations[0]).play(),c.setTime(0)),l.updateMatrixWorld(!0);let f=new Pt().setFromObject(l),u=f.getSize(new z),d=Math.max(...u.toArray());if(!Number.isFinite(d)||d<=0)throw Error("Empty geometry");let h=f.getCenter(new z),g=new Vt;g.add(l),g.scale.setScalar(1/d),g.position.set(-h.x,-f.min.y,-h.z).multiplyScalar(1/d);let x=new Vt;x.add(g),x.visible=!1,r.add(x),e.set(i,{holder:x,mixer:c,dims:u.clone().divideScalar(d),name:String(o?.name??""),size:PS(o),spot:Array.isArray(o?.spot)&&o.spot.every(Number.isFinite)?o.spot:null})},show(i,s,o,a,l,c,f=0){return t&&(t.holder.visible=!1),t=e.get(i)??null,t?(n(t,s,o,a,l,c,f),!0):!1},hideAll(){for(let i of e.values())i.holder.visible=!1},place(i,s,o,a,l,c,f=0){let u=e.get(i);u&&n(u,s,o,a,l,c,f)}}}var Uc={Sunset:["#435a81","#d58e91","#ffb16f","#ffeea7","#3a939d","#0d506b","#ffd581","#ffc48c","#eb9f75","#9c6973"],Daylight:["#3f89c1","#83cbed","#fff3d2","#fffce7","#49bfd0","#1b7e94","#dcffff","#fffbe1","#b3dfeb","#609da9"],Moonlight:["#111632","#293567","#a07297","#ffedda","#324875","#101c38","#a2cdff","#99baff","#8782a3","#343858"]},gg=(r,e,t,n,i)=>(e.position.set(t,n,i),r.add(e),e);function Ke(r,e=0,t=0,n=0){return gg(r,new Vt,e,t,n)}function $t(r){return()=>(r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296)}var Kr=Math.PI;function bn(){let r=new Map;function e(l){return typeof l=="object"?l:(r.has(l)||r.set(l,new Ht({color:l,flatShading:!0,roughness:.9,side:Nt})),r.get(l))}let t=(l,c,f,u=0,d=0,h=0)=>gg(l,new rt(c,e(f)),u,d,h),n=(l,c,f,u,d,h,g,x)=>t(l,new Hr(h,g,x),c,f,u,d),i=(l,c,f,u,d,h,g,x,m=12)=>t(l,new qr(h,g,x,m),c,f,u,d);function s(l,c,f,u,d,h,g,x,m=0){let p=t(l,new Xo(1,m),c,f,u,d);return p.scale.set(h,g,x),p}function o(l,c,f,u,d,h=8){let g=new z(...f),x=new z(...u),m=i(l,c,...g.clone().lerp(x,.5).toArray(),d,d,g.distanceTo(x),h);return m.quaternion.setFromUnitVectors(new z(0,1,0),x.sub(g).normalize()),m}function a(l){l.updateWorldMatrix(!0,!0);let c=l.matrixWorld.clone().invert(),f=new Map;l.traverse(u=>{if(!u.isMesh)return;let d=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();d.deleteAttribute("uv"),d.applyMatrix4(new Je().multiplyMatrices(c,u.matrixWorld)),f.has(u.material)||f.set(u.material,[]),f.get(u.material).push(d)}),l.clear();for(let[u,d]of f)t(l,ug(d),u)}return{mesh:t,box:n,cyl:i,rock:s,line:o,merge:a}}function oa({group:r,rand:e,cyl:t},n,i,s,o){let a=Ke(r,n,i,s);a.rotation.y=e()*Kr,t(a,"#452e2c",0,o*.26,0,o*.019,o*.039,o*.52,6);let l=e()>.5?["#122d35","#1a4241","#285650","#397060"]:["#172c39","#1a3842","#245152","#36615a"];for(let c=0;c<4;c++){let f=o*(.214-.03*c);t(a,l[c],0,o*(.34+.15*c),0,0,f,o*(.46-.025*c),7).rotation.y=c*1.7}return a}function IS(r,{box:e,cyl:t,mesh:n}){let i=Ke(r,0,1.83,0),s="#ffebc6",o="#cf452a",a="#2c2633";for(let f=0;f<5;f++)t(i,f%2?o:s,0,.32+f*.64,0,.73-(f+1)*.063,.73-f*.063,.645,16),f%2===0&&e(i,a,0,.31+f*.64,.708-f*.063,.135,.24,.066);t(i,a,0,3.2,0,.645,.49,.16,16),t(i,s,0,3.31,0,.66,.66,.09,16);let l=new mt({color:16772505});t(i,l,0,3.69,0,.345,.35,.67);for(let f=0;f<12;f++){let u=Kr*f/6;for(let d of[.62,.37])t(i,a,Math.cos(u)*d,3.35+(d===.62?.16:.34),Math.sin(u)*d,.022,.022,d===.62?.34:.7,5)}t(i,a,0,4.03,0,.46,.46,.08),t(i,o,0,4.24,0,.06,.52,.38),t(i,a,0,4.58,0,.017,.026,.48);for(let f of[3.64,3.48])n(i,new Xr(.62,.02,4,24),a,0,f,0).rotation.x=Kr/2;let c=Ke(r,-1.29,1.28,.3);c.rotation.y=.4,e(c,"#cd5932",0,.54,0,1.31,1.08,1.05);for(let f of[-1,1])e(c,a,f*.382,1.23,0,.94,.1,1.32).rotation.z=-f*.53,e(c,s,f*.38,.59,.538,.32,.37,.03),e(c,l,f*.38,.59,.56,.26,.31,.03),e(c,a,f*.38,.59,.581,.024,.31,.02);e(c,"#493946",.34,1.48,-.26,.21,.8,.23);for(let f=0;f<15;f++){let u=f/14;e(r,"#955534",-1.25+u*.27,.2+.99*u,3.72-u*2.7,.68,.11,.24)}}function xg(r,e){let{mesh:t,box:n,cyl:i,rock:s,line:o,merge:a}=bn(),l=Ke(r),c=$t(e.seed),f=(p,S)=>p+c()*(S-p),u=["#534451","#785554","#5b4852","#463c49","#8a695f"],d=(p,S,y,_,P)=>oa({group:p,rand:c,cyl:i},S,y,_,P);for(let p=0;p<3;p++){let S=-38+10*p,y=Ke(l,0,-.2,S),_=[["#a67074","#c88279"],["#805e72","#ae7470"],["#4e5066","#705665"]][p];for(let P=-8;P<=8;P++){let E=P*4.8+f(-1.6,1.6)+p*2,D=(p===0?f(6,11):p===1?f(3,7):f(1.7,4.2))*(E<0&&E>-13?.47:1),O=Ke(y,E,0,c()*2),M=p===0||D>5.1,A=f(6,10),N=i(O,_[P&1],0,D/2,0,0,A,D,7);if(N.rotation.y=c()*Kr,M){let F=new No(A*.245,D*.25,7),C=F.attributes.position;for(let k=0;k<C.count;k++)C.getY(k)<0&&C.setY(k,C.getY(k)-.28*c());t(O,F,"#f6c4ac",0,D*.875,0).rotation.y=N.rotation.y}O.rotation.z=f(-.31,.27)}}for(let p of[-1,1])for(let S=0;S<51;S++){let y=f(-16,3),_=6.9+y*.17+(p===-1?.1:1),P=p*(_+f(0,9)),E=f(.45,1.4)+.07*(Math.abs(P)-_);s(l,u[S%5],P,0,y,f(1.35,3),E,f(1,2)).rotation.y=c()*Kr;for(let D=0;D<e.trees;D++)d(l,P+c(),E*.6,y+c(),f(1.1,3.8))}for(let p=0;p<115;p++){let S=f(-23,23),y=f(-18,-14),_=f(.27,1.4)*Math.min(1,Math.abs(S+4)/6);s(l,"#293c48",S,0,y,2,.65*_,2),d(l,S,_*.39,y,f(.65,1.8))}let h=Ke(l,5.4,0,-6);for(let p=0;p<75;p++){let S=c()*2*Kr,y=c()*3.3,_=y*Math.sin(S),P=y*Math.cos(S),E=2.04-y*.44+c()*.38,D=s(h,u[p%5],_,-.12,P,f(.45,1.45),E,f(.75,1.3));D.rotation.y=c()*Kr,y>1.7&&P<1&&d(h,_,E*.62,P,f(1,2.45))}for(let p=0;p<45;p++){let S=c()*Kr*2,y=f(2.9,4);s(h,u[p%5],Math.cos(S)*y,0,Math.sin(S)*y,.36,.14+c()*.27,.46)}IS(h,{box:n,cyl:i,mesh:t}),a(l);let g=Ke(r),x=new mt;for(let p=0;p<32;p++){let S=f(-30,30),y=f(5,14),_=f(-38,-24),P=f(.8,5);for(let E=0;E<4;E++)s(g,x,S+f(-2,2),y+E*.15,_,P*.74,f(.09,.28),.62)}a(g);let m=[];for(let p=0;p<6;p++){let S=Ke(r);for(let y of[-1,1]){let _=Ke(S);o(_,"#352f37",[0,0,0],[y*.16,.095,0],.023),o(_,"#352f37",[y*.16,.095,0],[y*.29,.04,0],.015)}m.push(S)}return{clouds:x,sky:g,birds:m}}async function Fc(r,e,t){let n=await new Ai().loadAsync(e);n.wrapS=n.wrapT=tr,n.repeat.set(t,t),n.colorSpace=kt,n.anisotropy=16,r.map=n,r.needsUpdate=!0}var yg=[[0,0],[-2.7,.6],[2.7,.5],[-1.7,-2.3],[1.8,-2.4],[-4.2,-1.1],[4.2,-1.2],[0,-4]],uh=1.7,LS={Daylight:{top:"#4b98d6",low:"#d9f1f5",ground:"#6fa45a",path:"#c9ab7c",sun:"#fff3d6",key:2.6,hemi:1.5,fog:"#cfe8ea"},Sunset:{top:"#4a4f8c",low:"#ffb277",ground:"#7a8a4a",path:"#b98a5c",sun:"#ffc07a",key:2.4,hemi:1.15,fog:"#d99a86"},Moonlight:{top:"#070b22",low:"#2c3763",ground:"#2f4a46",path:"#5b5a63",sun:"#a9bcff",key:1.1,hemi:.75,fog:"#1d2546"}};function _g(r,e){let t=new fr({canvas:r,antialias:!0,preserveDrawingBuffer:!0,alpha:!1}),n=new Et(38,16/9,.05,200),i=new Gn;i.fog=new Mi("#cfe8ea",18,55);let{mesh:s,cyl:o,rock:a,merge:l}=bn(),c=$t((e.seed||1)>>>0),f=new rt(new ir(90,24,16),new jt({side:Gt,depthWrite:!1,fog:!1,uniforms:{top:{value:new Be},low:{value:new Be}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 top,low;void main(){
      gl_FragColor=vec4(mix(low,top,smoothstep(0.,.45,normalize(p).y)),1.);
      #include <colorspace_fragment>
    }`}));i.add(f);let u=new Ht({flatShading:!0,roughness:1}),d=u.clone(),h=new rt(new Ls(60,48),u);h.rotation.x=-Math.PI/2,i.add(h);let g=new rt(new Ls(6.2,28),d);g.rotation.x=-Math.PI/2,g.position.set(0,.01,-1),g.scale.y=.75,i.add(g);let x=Ke(i),m=[0,28,60,95][e.trees??2];for(let C=0;C<m;C++){let k=Math.PI*(.9+c()*1.2),G=8+c()*17;oa({group:x,rand:c,cyl:o},Math.cos(k)*G,0,Math.sin(k)*G-1,2+c()*3.2)}for(let C=0;C<34;C++){let k=c()*Math.PI*2,G=6.4+c()*5;Math.sin(k)>.55||a(x,C%2?"#6d6673":"#857a78",Math.cos(k)*G,0,Math.sin(k)*G-1,.25+c()*.55,.18+c()*.4,.3+c()*.5)}for(let C=0;C<90;C++){let k=(c()-.5)*20,G=(c()-.5)*16;k*k/38+(G+1)*(G+1)/22<1||o(x,C%3?"#4f7f46":"#b7c26a",k,.11,G,0,.07,.24,5)}l(x);let p=(C,k,G,w)=>{let B=new Float32Array(C*3);for(let Y=0;Y<C;Y++)B.set(w(),Y*3);let R=new Tt;R.setAttribute("position",new Ft(B,3));let W=new bi(R,new Wr({color:k,size:G,fog:!1,transparent:!0,depthWrite:!1}));return i.add(W),W},S=p(380,"#ffffff",.32,()=>{let C=c()*Math.PI*2,k=.08+c()*.9,G=Math.sqrt(1-k*k);return[Math.cos(C)*G*80,k*80,Math.sin(C)*G*80]}),y=p(40,"#ffe98a",.07,()=>[(c()-.5)*13,.3+c()*2.3,(c()-.5)*9-1]),_=new rt(new ir(2.2,20,14),new mt({color:"#fff6d8",fog:!1}));_.position.set(-17,19,-45),i.add(_);let P=new Wn(16777215,5596740,1.2),E=new an(16777215,2);E.position.set(-5,8,5);let D=new Ci("#ffae4a",0,11,1.6);i.add(P,E,D);let O=js(i);function M(C,k){let G=new Pt;for(let ye of C)G.union(ye);let w=G.getCenter(new z),B=k.clone().normalize().negate(),R=new z().crossVectors(B,ft.DEFAULT_UP).normalize(),W=new z().crossVectors(R,B),Y=Math.tan(n.fov*Math.PI/360),Q=Y*n.aspect,ie=new z,ce=2.4;for(let ye of C)for(let pe=0;pe<8;pe++){ie.set(pe&1?ye.max.x:ye.min.x,pe&2?ye.max.y:ye.min.y,pe&4?ye.max.z:ye.min.z).sub(w);let ee=ie.dot(B);ce=Math.max(ce,Math.abs(ie.dot(R))/(Q*.8)-ee,Math.abs(ie.dot(W))/(Y*.66)-ee)}return w.addScaledVector(W,-ce*Y*.05),{target:w,pos:w.clone().addScaledVector(B,-ce)}}function A(C,k,G,w,B){(r.width!==w||r.height!==B)&&t.setSize(w,B,!1),n.aspect=w/B;let R=w<B,W=C.light==="Moonlight",Y=LS[C.light];f.material.uniforms.top.value.set(Y.top),f.material.uniforms.low.value.set(Y.low),i.fog.color.set(Y.fog),u.color.set(u.map?"#ffffff":Y.ground),d.color.set(d.map?"#cdb795":Y.path),P.intensity=Y.hemi*C.brightness,E.color.set(Y.sun),E.intensity=Y.key*C.brightness,S.visible=W,_.visible=W,_.scale.setScalar(1),y.visible=W&&C.birds!==!1,y.position.set(Math.sin(G*.5)*.25,Math.sin(G*.9)*.18,0),O.hideAll();let Q=new z(0,0,0),ie=null,ce=1,ye=null,pe=[],ee=C.cast.some(xe=>O.spot(xe)),le=0;C.cast.forEach((xe,ze)=>{let[H,ae]=O.spot(xe)??(ee?[[2.7,.6],[-2.4,-.2],[2.4,-.2],[0,-.8]][le++%4]:yg[ze%yg.length]);R&&(H*=.48,ae*=ae>0?1.9:1);let v=O.extent(xe);if(v){let U=Math.max(v.x,v.z)*uh/2,V=new Pt(new z(H-U,0,ae-U),new z(H+U,v.y*uh,ae+U));pe.push(V),xe===C.focus&&(ye=V)}let b=1;if(xe===C.focus&&C.enter){let U=Math.min(1,k*C.duration/.7);b=1+2.2*Math.pow(U-1,3)+1.2*Math.pow(U-1,2)}O.place(xe,G,H,.02,ae,uh*Math.max(.001,b),-H*.12),xe===C.focus&&(Q.set(H,0,ae),O.spot(xe)&&(ce=Math.min(1.5,Math.max(.55,O.size(xe))))),/campfire|fire|lantern|torch|candle/.test(xe+" "+O.name(xe).toLowerCase())&&!ie&&(ie=[H,ae])}),D.intensity=ie?(W?22:C.light==="Sunset"?10:2)*(1+.12*Math.sin(G*11)+.08*Math.sin(G*23)):0,ie&&D.position.set(ie[0],1.1,ie[1]+.4);let me=new z,_e=new z;switch(C.camera){case"Close-up":_e.copy(Q).setY(.7*ce),me.copy(Q).add(new z(Q.x<-.1?-1.3:1.3,2.7,3.5).multiplyScalar(ce));break;case"Push in":_e.copy(Q).multiplyScalar(.65).setY(.8),me.set(Q.x*.5+1.2,3,8.6-k*2.4);break;case"Overhead":_e.set(0,0,-1),me.set(.05,13,3.4);break;case"Orbit":{let xe=-.55+k*1.1;_e.set(0,.8,-1),me.set(Math.sin(xe)*10,3.6,Math.cos(xe)*10-1);break}default:_e.set(0,.9,-1),me.set(0,3.9,10.5)}let de=pe.length&&(R||ee);if(de){let xe=(ae,v,b)=>new z(ae,v,b),ze=R?.32:0,H;switch(C.camera){case"Close-up":H=M([ye??pe.at(-1)],xe(Q.x<-.1?-.35:.35,.5+ze,1));break;case"Push in":{let ae=M(pe,xe(.15,.3+ze,1)),v=M([ye??pe.at(-1)],xe(.15,.3+ze,1));H={target:ae.target.lerp(v.target,k*.6),pos:ae.pos.lerp(v.pos,k*.6)};break}case"Overhead":H=M(pe,xe(.005,1,.3));break;case"Orbit":{let ae=-.55+k*1.1;H=M(pe,xe(Math.sin(ae),.34+ze,Math.cos(ae)));break}default:H=M(pe,xe(0,.32+ze,1))}_e.copy(H.target),me.copy(H.pos)}me.sub(_e).multiplyScalar((1-C.motion*(k-.5)*.22)/C.zoom*(R&&!de?C.camera==="Close-up"?1.3:1.75:1)),me.applyAxisAngle(ft.DEFAULT_UP,C.pan*Math.PI/180),me.y+=C.tilt,n.position.copy(me.add(_e)),n.lookAt(_e),n.updateProjectionMatrix(),t.render(i,n)}function N(){i.traverse(C=>{C.geometry?.dispose();for(let k of[C.material].flat())k?.dispose()}),t.dispose()}return{dispose:N,draw:A,load:async()=>{throw Error("Add models from the Grab3D library in a model set")},props:O,setTexture:C=>Fc(u,C,24).then(()=>{d.map=u.map.clone(),d.map.repeat.set(2.5,2.5),d.needsUpdate=!0}),exportables:{world:i}}}function vg(r,e){let t=e.kit,n=new fr({canvas:r,antialias:!0,preserveDrawingBuffer:!0,alpha:!1}),i=new Et(38,16/9,.04,166),s=new Gn,o=fh(s),[a,l]=s.children;s.fog=new vi(15706755,.028);let c=new Wn(16772305,9531798,1.7),f=new an(16766104,2.7);f.position.set(-5,7,-4);let u=new an(16774112,1.05);u.position.set(2,4,6),s.add(c,f,u);let d=$t((e.seed||1)>>>0),h=new Ht({color:"#6f8f55",roughness:1}),g=Ke(s),x=Ke(s),m=Ke(s),p=Ke(s),S=Ke(s),y=Ke(s),_=(w,B,R,W,Y)=>{let Q=new rt(new qr(1,1.15,Y,28),h);Q.scale.set(R,1,W),Q.position.set(w,Y/2-.08,B),g.add(Q)};_(4.6,-6,2.4,1.9,.5),_(-11,-14,8,4,.45),_(14,-15,7,4,.45);let P=new rt(new Mn(60,30),new Ht({color:"#3d6a6c",roughness:1}));P.rotation.x=-Math.PI/2,P.position.set(0,-3.65,-8),x.add(P);let E=new Map,D=null;async function O(w){let B=await new hr().parseAsync(w,""),R=B.scene,W=new Pt().setFromObject(R),Y=W.getSize(new z),Q=Math.max(...Y.toArray());if(!Number.isFinite(Q)||Q<=0)throw Error("Empty geometry");let ie=W.getCenter(new z);return R.scale.multiplyScalar(1/Q),R.position.sub(new z(ie.x,W.min.y,ie.z).multiplyScalar(1/Q)),{model:R,animations:B.animations,size:Y.divideScalar(Q)}}let M=(w,B,R,W,Y,Q,ie=0)=>{let ce=new Vt,ye=B.model.clone(!0);return ce.add(ye),ce.position.set(R,W,Y),ce.scale.setScalar(Q),ce.rotation.y=ie,w.add(ce),ce},A=w=>(w||0)*Math.PI/180,N={boat:w=>{let B=w.size.z>w.size.x?Math.PI/2:0;M(m,w,0,-(t.boat.draft??.12),0,t.boat.length??3.4,B+A(t.boat.turn))},pilot:w=>{let B=t.pilot,R=M(m,w,B.x??-.4,B.y??.25,0,(B.height??1.25)/w.size.y,A(B.turn??90));R.name="pilot"},lighthouse:w=>M(g,w,4.6,.4,-6,(t.lighthouse.height??4.4)/w.size.y,A(t.lighthouse.turn)),tree:w=>{let B=[0,14,26,40][e.trees??2];for(let R=0;R<B;R++){let W=R%2===0,Y=W?-17+d()*12:9+d()*11,Q=(W?-14:-15)+(d()-.5)*5;M(g,w,Y,.35,Q,(1.8+d()*1.8)/w.size.y,d()*6.28)}for(let[R,W,Y]of[[6.2,-6.6,1.7],[3.1,-6.9,1.3]])M(g,w,R,.4,W,Y/w.size.y,d()*6.28)},rock:w=>{for(let B=0;B<9;B++){let R=B/9*6.28+d()*.3;M(g,w,4.6+Math.cos(R)*2.4,-.12,-6+Math.sin(R)*1.9,.55+d()*.6,d()*6.28)}for(let B=0;B<14;B++)M(g,w,(B%2?-1:1)*(5+d()*11),-.15,-10.5-d()*2,.6+d(),d()*6.28);for(let B=0;B<26;B++)M(x,w,(d()-.5)*18,-3.6,-1-d()*5,.7+d()*1.1,d()*6.28)},bird:w=>{for(let B=0;B<5;B++)M(p,w,0,0,0,.5,0)},buoy:w=>M(S,w,0,-.15,0,(t.buoy.height??1.1)/w.size.y)},F={has:w=>E.has(w),async load(w,B){let R=await O(B);E.set(w,R);for(let[W,Y]of Object.entries(N))t[W]?.id===w&&Y(R)}};function C(w,B,R,W,Y){(r.width!==W||r.height!==Y)&&n.setSize(W,Y,!1),i.aspect=W/Y;let Q=W<Y,ie=Uc[w.light],ce=w.light==="Moonlight",ye=w.camera==="Below water";for(let xe=0;xe<7;xe++)o["c"+xe].value.set(ie[xe]);o.clock.value=R,o.wind.value=w.wind,s.fog.color.set(ce?"#544877":w.light==="Sunset"?"#bc8894":ie[8]),s.fog.density=ye?.063:.028,s.background=ye?s.fog.color:null,h.color.set(h.map?ce?"#7d83b5":"#ffffff":"#6f8f55"),c.intensity=(ce?.63:1.32)*w.brightness,f.color.set(ie[7]),f.intensity=(ce?.82:3.1)*w.brightness,u.intensity=(ce?.4:1.4)*w.brightness,a.visible=l.visible=g.visible=!ye,x.visible=ye;let pe=w.x+(B-.5)*w.travel,ee=w.z;m.position.set(pe,.045+Math.sin(R*2.8)*.042*w.wind,ee),m.rotation.set(.03*Math.sin(R*3)*w.wind,A(w.yaw),.031*Math.cos(R*2.4)*w.wind);let le=m.getObjectByName("pilot");le&&(le.visible=w.actor),p.visible=w.birds,p.children.forEach((xe,ze)=>{xe.position.set(-8+ze*1.5+R*.4,3.8+Math.sin(ze*2.7)*.5+Math.cos(R+ze)*.2,-9+ze*.5),xe.rotation.y=Math.PI/2}),S.visible=!ye,S.position.set(-3.4,Math.sin(R*2)*.06*w.wind,-1.6),S.rotation.z=Math.sin(R*1.7)*.07*w.wind;let me=new z,_e=new z;switch(w.camera){case"Tracking":me.set(pe+4.8,2.08,ee+5),_e.set(pe,.94,ee);break;case"Close-up":me.set(pe+2.6,1.8,ee+2.8),_e.set(pe,.9,ee);break;case"Overhead":me.set(pe+.05,10,ee+1.1),_e.set(pe,0,ee);break;case"Below water":me.set(pe+.21,.3,ee+6.1),_e.set(pe-.48,-.5,ee);break;case"Beacon":me.set(1.1,3.05,3.85),_e.set(4.6,2.4,-6);break;default:me.set(pe*.32,2.85,10.3),_e.set(.23,1.5,0)}Q&&w.camera==="Wide"&&(me.set(pe+3.5,2.9,ee+8.6),_e.set(pe+.36,1.15,ee));let de=w.camera==="Tracking"||ye;me.sub(_e).multiplyScalar((1-w.motion*(B-.5)*.27)/w.zoom*(Q?de?1.6:1.32:1)),me.applyAxisAngle(ft.DEFAULT_UP,A(w.pan)),me.y+=w.tilt,i.position.copy(me.add(_e)),i.lookAt(_e),i.updateProjectionMatrix(),n.render(s,i)}function k(){s.traverse(w=>{w.geometry?.dispose();for(let B of[w.material].flat())B?.dispose()}),n.dispose()}return{dispose:k,draw:C,load:async()=>{throw Error("This scene is built from library models")},props:F,setTexture:w=>Fc(h,w,5),exportables:{boat:m,world:s}}}function Mg(r){let{mesh:e,cyl:t,line:n,box:i,rock:s,merge:o}=bn(),a=Ke(r),l=Ke(a),c="#a55430",f="#512d2b",u="#ffdf9c",d="#13212d",h=new Ht({color:"#c03927",flatShading:!0,side:Nt}),g=new mt({color:"#fff9ae"}),x=[[-2,.57,.63],[-1.6,.74,.55],[-.5,.85,.51],[.64,.8,.56],[1.42,.54,.72],[1.94,.21,.9],[2.18,.018,1]];function m(C,k){let G=[],w=(W,Y,Q)=>G.push(...W,...Y,...Q),B=x.map(([W,Y,Q])=>C(W,Y,Q));for(let W=1;W<B.length;W++){let Y=B[W-1],Q=B[W];for(let ie=0;ie<Y.length-1;ie++)w(Y[ie],Y[ie+1],Q[ie]),w(Q[ie],Y[ie+1],Q[ie+1])}for(let W of[B[0],B.at(-1)])for(let Y=2;Y<W.length;Y++)w(W[0],W[Y-1],W[Y]);let R=new Tt;R.setAttribute("position",new lt(G,3)),R.computeVertexNormals(),e(l,R,k)}m((C,k,G)=>[[C,G,-k],[C*.95,.04,-k*.76],[C*.88,-.31,-k*.34],[C*.88,-.31,k*.34],[C*.95,.04,k*.76],[C,G,k]],h),m((C,k,G)=>[[C,G-.07,-k*.97],[C,G-.07,k*.97]],c);for(let C of[-1,1]){for(let k=1;k<x.length;k++){let[G,w,B]=x[k-1],[R,W,Y]=x[k];for(let[Q,ie,ce]of[[f,0,.065],[u,-.117,.034],[d,-.39,.021]])n(l,Q,[G,B+ie,w*C],[R,Y+ie,W*C],ce);n(l,"#f8b864",[G,B+.032,w*C],[R,Y+.032,W*C],.038)}for(let k=0;k<3;k++)t(l,f,.45+k*.26,.31,.79*C,.063,.063,.025,10).rotation.x=Math.PI/2}for(let C=-6;C<=6;C++)i(l,C%2?c:"#b86a3e",C*.22,.49,0,.21,.052,1.2);for(let C of[-1.4,-.34,.82])i(l,"#65362b",C,.56,0,.24,.13,1.36);for(let C of[-1.18,.98]){i(l,"#824021",C,.76,0,.5,.42,.65);for(let k=-1;k<=1;k++)i(l,"#d07838",C,.78+k*.12,.33,.49,.095,.035);for(let k of[-1,1])i(l,f,C+k*.19,.77,.36,.06,.44,.04)}for(let C=0;C<8;C++)e(l,new Xr(.236,.067,7,6,Math.PI/4+.015),C%2?"#ff5e28":"#fff1c6",-.91,.42,.88).rotation.z=C*Math.PI/4;for(let C=0;C<3;C++)e(l,new Xr(.185,.023,6,16),u,1.38,.691+C*.042,0).rotation.x=Math.PI/2;i(l,d,-2.03,.26,0,.33,.68,.55),i(l,"#274257",-2.08,.61,0,.38,.27,.58),i(l,"#bb4132",-2.08,.57,0,.39,.06,.59),t(l,f,-1.65,1.52,-.5,.021,.037,2.02),t(l,u,-1.65,2.55,-.5,.057,.057,.067);let p=Ke(a,-1.65,2.51,-.5),S=new Tt;S.setAttribute("position",new lt([0,0,0,0,-.35,0,-.75,-.12,0],3)),e(p,S,new mt({color:"#ff4a20",side:Nt})),t(l,d,1.69,.99,0,.037,.052,.42),t(l,g,1.69,1.23,0,.095,.105,.22);for(let C=0;C<2;C++)t(l,d,1.69,1.11+C*.23,0,.12,.12,.047);i(l,"#7d432e",.4,.76,0,.23,.52,.55),i(l,d,.4,1.04,0,.26,.1,.61).rotation.z=.18;for(let C=0;C<2;C++)n(l,d,[.41,1.06,.17*C],[.21,1.17,.23*C],.025);o(l);let y=Ke(a,-.26,.56,0),_=new Ht({color:"#ffac19",flatShading:!0}),P="#d36915",E="#263445",D="#ec9564",O="#492b2d";for(let C of[-1,1])n(y,E,[0,.53,.15*C],[.28,.16,.17*C],.13),i(y,d,.32,.09,.17*C,.3,.15,.24),n(y,_,[0,.75,.23*C],[.04,.51,.34*C],.125),n(y,P,[.04,.51,.34*C],[.4,.59,.18*C],.1),s(y,D,.44,.61,.18*C,.1,.084,.09,1);t(y,_,0,.49,0,.265,.34,.73,9),t(y,"#ffdc6f",0,.32,0,.331,.34,.078,9),s(y,P,-.12,.82,0,.28,.15,.34,1),i(y,"#385363",-.31,.55,0,.25,.53,.43),i(y,"#6e8780",-.45,.59,0,.061,.18,.4);for(let C of[-1,1])i(y,f,-.45,.55,C*.138,.077,.48,.04);let M=Ke(y,0,.89,0);t(M,D,.05,.235,0,.244,.225,.463,10),s(M,D,.28,.25,0,.083,.072,.069),s(M,O,-.117,.29,0,.225,.285,.285,1);for(let C of[-1,1])s(M,D,-.018,.206,C*.217,.067,.078,.067,1),s(M,d,.207,.255,C*.157,.026,.045,.03,1),i(M,O,.201,.33,C*.16,.044,.026,.087),s(M,"#fb8050",.179,.168,C*.168,.04,.024,.038),s(M,O,-.058,.316,C*.209,.077,.111,.06,1);n(M,f,[.259,.124,-.044],[.26,.127,.047],.011),s(M,"#ec541c",0,.478,0,.313,.248,.317,2),t(M,"#f67223",0,.42,0,.327,.328,.14,16);for(let C=0;C<28;C++)t(M,"#eb5b18",.324*Math.sin(C*.2244),.42,.324*Math.cos(C*.2244),.01,.009,.123,5);i(M,u,.126,.423,.307,.12,.073,.017).rotation.y=.37,s(M,"#fe9927",0,.742,0,.093,.093,.093,1),t(M,"#aa3024",0,-.005,0,.27,.28,.125),t(M,"#e3482a",0,.044,0,.289,.29,.063);let A=Ke(y,-.22,.914,.06);for(let C=0;C<5;C++)i(A,"#c43324",-.108*C,0,0,.119,.053,.14);let N=Ke(r),F=$t(43);for(let C=0;C<120;C++){let k=F(),G=C%2?1:-1,w=s(N,C%4?"#b2f2e8":"#edf9ea",0,0,0,.028+k*.093,.028+F()*.049,.039);w.userData={t:k,s:G,f:F()}}return{vessel:a,flag:p,person:y,head:M,scarf:A,wake:N,paint:h,coat:_}}var Nc=1.75,Ks=4.8,Oc=.4;function Bc(r,e=.5){let t=[r[0]];for(let n=0;n<r.length-1;n++){let i=r[n-1]||r[n],s=r[n],o=r[n+1],a=r[n+2]||o,l=Math.max(2,Math.ceil(Math.hypot(o[0]-s[0],o[1]-s[1])/e));for(let c=1;c<=l;c++){let f=c/l,u=f*f,d=u*f;t.push([0,1].map(h=>.5*(2*s[h]+(o[h]-i[h])*f+(2*i[h]-5*s[h]+4*o[h]-a[h])*u+(3*s[h]-i[h]-3*o[h]+a[h])*d)))}}return t}function ki(r){let e=[0];for(let t=1;t<r.length;t++)e.push(e[t-1]+Math.hypot(r[t][0]-r[t-1][0],r[t][1]-r[t-1][1]));return{points:r,length:e,total:e.at(-1)}}function Yn(r,e){let{points:t,length:n}=r,i=0,s=t.length-2;for(;i<s;){let f=i+s+1>>1;n[f]<=e?i=f:s=f-1}let o=t[i],a=t[i+1],l=n[i+1]-n[i]||1,c=(e-n[i])/l;return{x:o[0]+(a[0]-o[0])*c,z:o[1]+(a[1]-o[1])*c,dx:(a[0]-o[0])/l,dz:(a[1]-o[1])/l}}function Sg(r){let e=$t(Math.imul(r>>>0,2654435761)+97>>>0),t=(N,F)=>N+e()*(F-N),n=t(1.4,3),i=t(0,6),s=N=>17+n*Math.sin(N/24+i),o=(N,F)=>{let C=[];for(let k=N;k<F;k+=2)C.push([k,s(k)]);return C.push([F,s(F)]),C},a=t(-13,-5),l=s(a),c=t(36,42),f=[a+t(23,28),t(-24,-19)],u=[[a,l],[a+1.2,l-7],[a+t(-6,-1),t(1,5)],[a+t(6,12),t(-7,-3)],[a+t(10,15),t(-17,-13)],f],d=[[c-4,s(c-4)],[c,s(c)-5],[c+t(0,4),t(-4,4)],[c-2,t(-19,-14)],[c-9,f[1]-t(3,7)],f],h=[[a-24,s(a-24)],[a-t(22,28),2],[a-t(32,38),-14],[a-t(24,30),-30],[a-30,-55]],g=[f[0]+5.5,f[1]-4],x=o(-110,a-8).map(([N,F])=>[N,F+Nc]),m=Bc([[a-8,s(a-8)+Nc],[a-2.6,s(a-2.6)+1.3],[a+.5,l-2.2],u[1],...u.slice(2)]),p=ki([...x.slice(0,-1),...m]),S=0;for(let N=0,F=1e9;N<p.points.length;N++){let C=Math.hypot(p.points[N][0]-a,p.points[N][1]-l);C<F&&(F=C,S=p.length[N])}let y=ki(o(-130,130)),_=ki(o(-110,130).map(([N,F])=>[N,F+Nc])),P=ki(o(-130,130).reverse().map(([N,F])=>[N,F-Nc])),E=0;for(;E<_.total&&Yn(_,E).x<a;)E+=.5;let D=[{kind:"highway",width:7.4,path:y},{kind:"track",width:3.3,path:ki(Bc(u))},{kind:"road",width:4.6,path:ki(Bc(d))},{kind:"road",width:4,path:ki(Bc(h))}],O=N=>N<Oc?S-34*(1-N/Oc):S+(p.total-2.5-S)*(N-Oc)/(1-Oc),M=D.map(N=>({half:N.width/2,points:N.path.points.filter((F,C)=>C%3===0)})),A=(N,F)=>{let C=1e9;for(let{half:k,points:G}of M)for(let w of G){let B=Math.hypot(w[0]-N,w[1]-F)-k;B<C&&(C=B)}return Math.min(C,Math.hypot(N-g[0],F-g[1])-10)};return{jx:a,jz:l,gate:f,house:g,village:[c+9,s(c)-12],highwayZ:s,roads:D,route:p,turnAt:S,metres:O,clearance:A,eastLane:_,westLane:P,atJunction:E,rand:e}}var kc=["Van","Pickup","Sedan","Bus","Tractor","Truck"];function bg(){let{mesh:r,box:e,cyl:t,merge:n}=bn(),i=new mt({color:"#fff3c4"}),s=new mt({color:"#e3362b"}),o="#1d2027",a="#2f4a63",l="#3a3f49",c="#c9ced6";function f(d,h,g,x){let m=Ke(d,h,x,g);t(m,o,0,0,0,x,x,.34,12).rotation.x=Math.PI/2;let p=Math.sign(g)*.18;return t(m,c,0,0,p,x*.42,x*.42,.04,8).rotation.x=Math.PI/2,e(m,l,0,0,p*1.12,x*.62,x*.13,.02),n(m),m.userData.radius=x,m}function u(d,h,{driver:g=!1}={}){let x=new Vt,m=Ke(x),p=[],S=h,y=(E,D,O=.93)=>{for(let M of[-1,1])p.push(f(x,E,M*O,D))},_=(E,D,O,M=.62)=>{for(let A of[-1,1])e(m,i,E,O,A*M,.06,.18,.34),e(m,s,D,O,A*M,.06,.2,.3)},P=(E,D,O,M,A,N)=>{e(m,S,E,D+M+.07,0,O+.08,.14,A+.06);for(let F of[-O/2+.06,O/2-.06])for(let C of[-1,1])e(m,S,E+F,D+M/2,C*(A/2-.04),.12,M,.09);if(e(m,a,E+O/2-.03,D+M/2,0,.05,M-.06,A-.18),e(m,a,E-O/2+.03,D+M/2,0,.05,M-.06,A-.18),!N)for(let F of[-1,1])e(m,a,E,D+M/2,F*(A/2-.07),O-.2,M-.06,.05)};if(d==="Van"){e(m,S,0,.86,0,3.7,.74,1.86),e(m,S,-.85,1.55,0,1.95,.66,1.84),P(.6,1.23,.95,.62,1.82,g),e(m,S,1.6,1.28,0,.55,.12,1.7);for(let E of[-1,1])e(m,a,-.62,1.6,E*.93,.75,.38,.03);for(let E of[-1.45,-.95,-.45])e(m,l,E,1.95,0,.12,.08,1.6);e(m,l,1.88,.66,0,.12,.28,1.92),e(m,l,-1.88,.66,0,.12,.28,1.92),_(1.86,-1.86,.98),y(1.18,.43),y(-1.2,.43)}else if(d==="Pickup"){e(m,S,0,.82,0,3.8,.6,1.82),P(.35,1.12,1.3,.68,1.76,g),e(m,S,1.45,1.18,0,.9,.14,1.76);for(let E of[-1,1])e(m,S,-1.12,1.3,E*.86,1.55,.38,.1);e(m,S,-1.88,1.3,0,.1,.38,1.82),e(m,"#9a7650",-1.15,1.36,.1,.8,.45,.9),e(m,l,1.93,.66,0,.12,.26,1.9),_(1.91,-1.92,.92),y(1.25,.44),y(-1.22,.44)}else if(d==="Sedan")e(m,S,0,.7,0,3.5,.52,1.74),P(-.2,.96,1.6,.52,1.6,g),e(m,l,1.77,.54,0,.1,.2,1.8),e(m,l,-1.77,.54,0,.1,.2,1.8),_(1.76,-1.76,.76),y(1.12,.37,.86),y(-1.12,.37,.86);else if(d==="Bus"){e(m,S,0,1.05,0,5.4,.9,2.05),e(m,S,0,2.34,0,5.4,.16,2.05);for(let E=0;E<7;E++)for(let D of[-1,1])e(m,S,-2.64+E*.88,1.9,D*.98,.12,.82,.09);e(m,a,0,1.88,0,5.25,.74,1.9),e(m,"#f4efe2",0,1.36,0,5.42,.09,2.08),_(2.71,-2.71,.9,.7),y(1.75,.48,1.02),y(-1.7,.48,1.02)}else if(d==="Truck")e(m,S,1.65,1.12,0,1.4,.9,1.96),P(1.65,1.57,1.3,.7,1.9,g),e(m,"#d9d4c8",-.75,1.75,0,3.1,1.75,2.02),e(m,S,-.75,1.45,0,3.14,.24,2.06),e(m,l,0,.7,0,4.7,.22,1.3),_(2.37,-2.32,.92,.68),y(1.7,.48,1),y(-.7,.48,1),y(-1.8,.48,1);else{e(m,S,.65,1.05,0,1.55,.55,.9),e(m,S,-.55,.92,0,1.1,.4,1.25),P(-.55,1.15,1,.95,1.2,g),t(m,l,1.05,1.65,.28,.07,.07,.75);for(let E of[-1,1])e(m,S,-.65,1.42,E*.86,1.1,.12,.42);_(1.43,-1.14,1.1,.3),y(1,.38,.68),y(-.65,.72,.88)}if(g){let O=Ke(m,d==="Truck"?1.6:d==="Van"?.62:d==="Bus"?2.1:d==="Tractor"?-.55:d==="Sedan"?.05:.4,d==="Truck"?1.6:d==="Van"?1.2:d==="Bus"?1.5:d==="Sedan"?.86:1.1,.25);e(O,"#e9b13b",0,.14,0,.34,.34,.55),e(O,"#e7a073",0,.45,0,.3,.3,.3),e(O,"#3d2430",-.07,.62,0,.36,.12,.36),e(O,"#3d2430",-.17,.46,0,.1,.32,.36);for(let M of[-1,1])e(O,o,.16,.48,M*.08,.02,.05,.05)}return n(m),x.userData={wheels:p},x}return{build:u,lamps:i}}function aa(r,e){for(let t of r.userData.wheels)t.rotation.z=-e/t.userData.radius}function zc(r,{wall:e="#e8d9b5",roof:t="#a4452f",scale:n=1}={}){let{mesh:i,box:s,cyl:o,merge:a}=bn(),l=Ke(r),c="#4b3a35",f="#31485f",u="#fbf4e2";l.scale.setScalar(n);let d=(g,x,m,p,S)=>{let y=new Us([new Te(-g/2,0),new Te(g/2,0),new Te(0,x)]),_=new qo(y,{depth:m,bevelEnabled:!1});_.translate(0,0,-m/2),i(l,_,p,0,S,0)};s(l,"#8d8279",0,.2,0,6.2,.4,4.4),s(l,e,0,1.8,0,6,2.8,4.2),d(6.02,2,4.2,e,3.2);let h=Math.atan2(2,3);for(let g of[-1,1])s(l,t,g*1.68,4.27,0,4.05,.18,4.9).rotation.z=-g*h;s(l,"#8b4a3c",1.8,4.6,-.8,.6,1.7,.6),s(l,c,0,1.35,2.13,.95,1.9,.08);for(let g of[-2,2])for(let x of[1.75]){s(l,u,g,x,2.13,1.15,1.15,.06),s(l,f,g,x,2.17,.95,.95,.05),s(l,u,g,x,2.2,.07,.95,.03),s(l,u,g,x,2.2,.95,.07,.03);for(let m of[-1,1])s(l,"#3f6b5c",g+m*.73,x,2.16,.26,1.15,.07)}o(l,u,0,3.75,2.13,.42,.42,.08,12).rotation.x=Math.PI/2,o(l,f,0,3.75,2.19,.3,.3,.05,12).rotation.x=Math.PI/2,s(l,"#9b7653",0,.42,2.9,3.4,.12,1.5);for(let g of[-1.55,1.55])s(l,u,g,1.55,3.5,.14,2.2,.14);return s(l,t,0,2.75,2.95,3.7,.14,1.7).rotation.x=.22,a(l),l}var DS={Daylight:{top:"#3f7fc4",horizon:"#cfe8f5",sun:"#fff3d8",sky:"#e8f4ff",ground:"#6c7a4a",hemi:1.5,key:2.2},Sunset:{top:"#43558c",horizon:"#ffbd8a",sun:"#ffcc9a",sky:"#ffe3da",ground:"#8a7288",hemi:1.55,key:2.3},Moonlight:{top:"#10163a",horizon:"#3f4a7d",sun:"#a9bdfa",sky:"#8d9be0",ground:"#2b2d4a",hemi:.85,key:.9}},dh=(r,e,t)=>{let n=Math.min(1,Math.max(0,(t-r)/(e-r)));return n*n*(3-2*n)},wg=["#c94b3c","#e2a12f","#3f7d5c","#376ea8","#8a4d78","#d8d3c5","#c96f35","#56616f","#7c2f3b","#2f8d8a"];function Ln(r,e,t,n=0,i=r.total,s=0){let o=[],a=Math.max(1,Math.ceil((i-n)/.6)),l;for(let f=0;f<=a;f++){let u=Yn(r,n+(i-n)*f/a),d=-u.dz,h=u.dx,g=[u.x+d*(s-e/2),t,u.z+h*(s-e/2)],x=[u.x+d*(s+e/2),t,u.z+h*(s+e/2)];l&&o.push(...l[0],...l[1],...g,...g,...l[1],...x),l=[g,x]}let c=new Tt;return c.setAttribute("position",new lt(o,3)),c.computeVertexNormals(),c}function US(r,e,t){let{mesh:n,cyl:i,box:s,rock:o,merge:a}=bn(),l=$t((t.seed^1597463007)>>>0),c=(w,B)=>w+l()*(B-w),f=c(0,6),u=c(0,6),d=c(0,6),h=(w,B,R=e.clearance(w,B))=>{let W=.55+.3*Math.sin(w*.09+f)*Math.cos(B*.11+u)+.2*Math.sin((w+B)*.17+d),Y=dh(32,70,Math.hypot(w*.8,B));return dh(4,22,R)*W*(3.5+9*Y)},g=[];for(let w=0;g.length<9&&w<200;w++){let B=c(-50,45),R=c(-42,8),W=c(8,15),Y=c(6,11);e.clearance(B,R)<Math.hypot(W,Y)/2-1||g.some(Q=>Math.abs(Q.x-B)<(Q.w+W)/2+1&&Math.abs(Q.z-R)<(Q.d+Y)/2+1)||g.push({x:B,z:R,w:W,d:Y,color:["#d9b44e","#9b7fc4","#a97f4f","#c9c558"][g.length%4]})}let x=(w,B)=>g.some(R=>Math.abs(w-R.x)<R.w/2+1&&Math.abs(B-R.z)<R.d/2+1),m=new Mn(300,240,200,160);m.rotateX(-Math.PI/2);let p=m.attributes.position,S=[],y=["#6f9c46","#79a74b","#668f41","#82ab50"].map(w=>new Be(w)),_=new Be;for(let w=0;w<p.count;w++){let B=p.getX(w),R=p.getZ(w),W=e.clearance(B,R),Y=x(B,R)?0:h(B,R,W);p.setY(w,Y-.03);let Q=(Math.sin(B*.31+u)+Math.sin(R*.27+d)+2)*.75;_.copy(y[Math.floor(Q)%4]).lerp(new Be("#a8bd68"),Math.min(1,Y/11)),S.push(_.r,_.g,_.b)}m.setAttribute("color",new lt(S,3)),m.computeVertexNormals(),r.add(new rt(m,new Ht({vertexColors:!0,roughness:1,flatShading:!0})));let P=Ke(r);for(let w of g){s(P,w.color,w.x,.005,w.z,w.w,.03,w.d);let B=Math.floor(w.d/.9),R="#"+new Be(w.color).multiplyScalar(.72).getHexString();for(let W=1;W<B;W++)s(P,R,w.x,.035,w.z-w.d/2+W*.9,w.w-.5,.02,.22)}e.roads.forEach((w,B)=>{let{path:R,width:W,kind:Y}=w,Q=B*.004;if(Y==="track"){n(P,Ln(R,W+.9,.03+Q),"#8f7c58"),n(P,Ln(R,W,.05+Q),"#b7a98d");for(let ie of[-.7,.7])n(P,Ln(R,.45,.06+Q,0,R.total,ie),"#9d8d71");for(let ie=0;ie<330;ie++){let ce=Yn(R,l()*R.total),ye=c(-1.6,1.6);o(P,["#cfc3a8","#857660","#a7987c"][ie%3],ce.x-ce.dz*ye,.06,ce.z+ce.dx*ye,.09,.05,.11)}}else if(n(P,Ln(R,W+1.3,.04+Q),"#b9b3a4"),n(P,Ln(R,W,.07+Q),Y==="highway"?"#40434d":"#4c4f58"),Y==="highway"){for(let ie of[-.13,.13])n(P,Ln(R,.1,.09,0,R.total,ie),"#f0c33c");for(let ie of[-3.35,3.35])n(P,Ln(R,.12,.09,0,R.total,ie),"#e9e6da")}else for(let ie=1;ie<R.total-1;ie+=3)n(P,Ln(R,.12,.09+Q,ie,ie+1.4),"#e9e6da")});let[E,D]=e.house;s(P,"#c2ae86",E-1,.02,D+4.2,11,.05,5);for(let w=0;w<11;w++)s(P,"#f0e6cf",E-6.5+w*1.3,.45,D-5.2,.12,.9,.12),w<10&&s(P,"#f0e6cf",E-5.85+w*1.3,.65,D-5.2,1.3,.09,.06);zc(P).position.set(E,0,D);let M=zc(P,{wall:"#a9402f",roof:"#4a4f5c",scale:.72});M.position.set(E+8.2,0,D+1.5),M.rotation.y=-Math.PI/2;let[A,N]=e.village;for(let w=0;w<7;w++){let B=A+w%3*7+c(-1,1),R=N-Math.floor(w/3)*8+c(-1,1);if(e.clearance(B,R)<2.5)continue;let W=zc(P,{wall:["#e6dcc4","#c9d3cf","#e3c29c"][w%3],roof:["#8d3f34","#4d5868","#6b5140"][w%3],scale:.6});W.position.set(B,0,R),W.rotation.y=c(-.5,.5)}let F=e.jx+3.4,C=e.jz-5.4;i(P,"#6b5140",F,1,C,.1,.1,2),s(P,"#f4ead2",F,2,C,1.7,.75,.14),s(P,"#3f6b5c",F-.1,2,C+.08,.9,.16,.03);let k=i(P,"#3f6b5c",F+.48,2,C+.08,0,.24,.3,3);k.rotation.z=-Math.PI/2;let G=[0,200,480,850][t.trees];for(let w=0,B=0;B<G&&w<G*4;w++){let R=c(-95,95),W=c(-80,70),Y=e.clearance(R,W),Q=e.route.points.some((ie,ce)=>ce%4===0&&e.route.length[ce]>e.turnAt-40&&Math.hypot(ie[0]-R,ie[1]-W)<8.5);Y<2.4||Q||x(R,W)||Math.abs(R-E)<14&&W>D-4&&W<D+18||(oa({group:P,rand:l,cyl:i},R,h(R,W,Y)-.1,W,c(1.7,4.6)),B++)}a(P)}function Tg(r,e){let t=new fr({canvas:r,antialias:!0,preserveDrawingBuffer:!0,alpha:!1}),n=new Et(38,16/9,.3,700),i=new Gn,s=Sg(e.seed),o=new rt(new ir(400,32,16),new jt({side:Gt,depthWrite:!1,fog:!1,uniforms:{top:{value:new Be},horizon:{value:new Be}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,horizon;void main(){
      gl_FragColor=vec4(mix(horizon,top,smoothstep(0.,.35,d.y)),1.);
      #include <colorspace_fragment>
    }`}));o.renderOrder=-10,i.add(o);let a=new Wn(16777215,6710886,1.5),l=new an(16777215,2.2);l.position.set(-6,9,5),i.add(a,l),i.fog=new Mi("#cfe8f5",70,240),US(i,s,e);let{cyl:c,rock:f,box:u,merge:d}=bn(),h=new mt({color:"#ffffff",fog:!1}),g=Ke(i),x=$t(e.seed+5>>>0);for(let V=0;V<18;V++){let q=x()*260-130,K=30+x()*26,ge=-135-x()*40;for(let fe=0;fe<4;fe++)f(g,h,q+x()*9-4,K+x(),ge,4+x()*7,1+x()*1.4,2,1)}d(g);let m=[];for(let V=0;V<6;V++){let q=Ke(i);for(let K of[-1,1])u(Ke(q),"#3a3640",K*.34,0,0,.68,.04,.16);m.push(q)}let p=bg(),S=new mt({color:"#000000",transparent:!0,opacity:.26,depthWrite:!1}),y=new Mn(1,1).rotateX(-Math.PI/2),_={Van:4,Pickup:4.1,Sedan:3.7,Bus:5.6,Tractor:2.8,Truck:4.9},P=(V,q,K)=>{let ge=Ke(i),fe=p.build(V,q,K),I=new rt(y,S);return I.scale.set(_[V],1,2.3),I.position.y=.105,ge.add(I,fe),ge.userData={model:fe,shadow:I},ge},E=$t(e.seed+11>>>0),D=["Sedan","Van","Sedan","Pickup","Sedan","Truck","Van","Sedan","Bus","Pickup","Tractor","Sedan"],O=(V,q)=>Array.from({length:V},(K,ge)=>{let fe=(ge*5+q+Math.floor(E()*3))%D.length;return P(D[fe],wg[(ge*3+q+Math.floor(E()*2))%wg.length],{driver:!1})}),M=O(14,0),A=O(5,4),N=O(16,7),F=O(9,2),C=new Ht({color:"#2aa7a1",flatShading:!0,roughness:.7,side:Nt}),k=Object.fromEntries(kc.map(V=>[V,P(V,C,{driver:!0})])),G=Ke(i),w=js(i),B,R;async function W(V){let q=await new hr().parseAsync(V,""),K=q.scene,ge=new Pt().setFromObject(K),fe=ge.getSize(new z);if(!Number.isFinite(fe.length())||fe.length()===0)throw Error("Empty geometry");let I=3.8/Math.max(...fe.toArray());K.scale.multiplyScalar(I);let T=ge.getCenter(new z);K.position.sub(new z(T.x,ge.min.y,T.z).multiplyScalar(I)),G.clear(),G.add(K),R=K,B=new Ar(K),q.animations.length&&B.clipAction(q.animations[0]).play()}let Y=(V,q)=>new mt({color:V,transparent:!0,opacity:q,depthWrite:!1,fog:!1,side:Nt}),Q=s.turnAt-34,ie=s.route.total,ce=Y("#38d6ff",.9),ye=Y("#38d6ff",.28),pe=Y("#ff4d3d",.8),ee=new rt(Ln(s.route,1,.16,Q,ie),ce),le=new rt(Ln(s.route,2.4,.14,Q,ie),ye),me=Ke(i),_e=1.75,de=s.roads[2].path;me.add(new rt(Ln(s.roads[0].path,1,.13,130+s.jx,130+de.points[0][0],_e),pe),new rt(Ln(de,1,.13),pe)),i.add(ee,le);let xe=V=>{let q=Ke(i),K=new mt({color:V,fog:!1}),ge=new mt({color:"#ffffff",fog:!1});return c(q,K,0,.75,0,.55,0,1.5,12),f(q,K,0,1.85,0,.72,.72,.72,2),f(q,ge,0,2.45,0,.28,.2,.28,1),q},ze=xe("#ff3d7f"),H=xe("#ffc93c"),ae=ft.DEFAULT_UP,v=(V,q,K=0)=>{V.position.set(q.x,.02,q.z),V.rotation.y=Math.atan2(-q.dz,q.dx),V.userData.model.position.y=.06+K};function b(V,q,K,ge,fe){(r.width!==ge||r.height!==fe)&&t.setSize(ge,fe,!1);let I=ge/fe,T=I<1;n.aspect=I;let j=DS[V.light],te=V.light==="Moonlight";o.material.uniforms.top.value.set(j.top),o.material.uniforms.horizon.value.set(j.horizon),i.fog.color.set(j.horizon),a.color.set(j.sky),a.groundColor.set(j.ground),a.intensity=j.hemi*V.brightness,l.color.set(j.sun),l.intensity=j.key*V.brightness,h.color.set(te?"#46507f":V.light==="Sunset"?"#ffd3bd":"#ffffff"),p.lamps.color.set(te?"#fff3c4":"#e9e4d2");let he=s.metres(Math.min(1,Math.max(0,V.at+(q-.5)*V.travel))),oe=$e=>Math.sin(K*13+$e*1.9)*.008,Ee=Yn(s.route,he),we=V.subject==="Imported"&&!!R,Oe=kc.includes(V.subject)?V.subject:"Van";for(let $e of kc)k[$e].visible=$e===Oe&&!we;C.color.set(V.color);let Ne=k[Oe];v(Ne,Ee,Math.abs(V.travel)>.005?Math.sin(K*11)*.018:oe(0)),aa(Ne.userData.model,he),Ne.userData.model.visible=!0,G.visible=we,we&&(G.position.set(Ee.x,.1,Ee.z),G.rotation.y=Math.atan2(-Ee.dz,Ee.dx),B.setTime(K));let ve=T?4.2:5.2;w.show(V.prop,K,Ee.x-Ee.dz*ve+Ee.dx*2,.1,Ee.z+Ee.dx*ve+Ee.dz*2,2.4,Math.atan2(-Ee.dz,Ee.dx)),M.forEach(($e,Mt)=>{let Kt=Mt+1,mn=he-Ks*Kt-(Kt>1?.3:0);V.follow||(mn=Math.min(mn,s.turnAt-6-Ks*Mt)),$e.visible=Mt<V.followers&&mn>0,$e.visible&&(v($e,Yn(s.route,mn),oe(Kt)),aa($e.userData.model,mn))});let Pe=Math.max(0,s.turnAt-he),qe=s.atJunction-Pe;A.forEach(($e,Mt)=>{let Kt=Math.min(qe,s.atJunction-.5)+Ks*(Mt+1)+1;v($e,Yn(s.eastLane,Kt),oe(20+Mt)),aa($e.userData.model,Kt)}),N.forEach(($e,Mt)=>v($e,Yn(s.eastLane,s.atJunction+Ks*(A.length+1)+2+Mt*(Ks+.5)+Mt%3*.3),oe(40+Mt))),F.forEach(($e,Mt)=>{$e.visible=V.oncoming;let Kt=s.westLane.total,mn=(Mt*Kt/F.length+Mt%3*5+K*7.5)%Kt;$e.visible&&(v($e,Yn(s.westLane,mn)),aa($e.userData.model,mn))}),m.forEach(($e,Mt)=>{$e.visible=V.birds,$e.position.set(s.house[0]-22+Mt*1.7+K*1.3%40,8+Math.sin(Mt*2.7)+Math.sin(K+Mt)*.3,s.house[1]+Mt*.9),$e.children[0].rotation.z=Math.sin(K*6+Mt)*.55,$e.children[1].rotation.z=-$e.children[0].rotation.z});let De=V.camera==="Route map",Ce=Yn(s.route,he-5),Ze=Yn(s.route,he+5),X=Ze.x-Ce.x,Se=Ze.z-Ce.z,Ae=Math.hypot(X,Se)||1;X/=Ae,Se/=Ae;let Ue=new z(X,0,Se),Me=new z(-Se,0,X),ue=new z(Ee.x,0,Ee.z),Ie=new z,Ve=new z,vt=new z(0,0,-1),ct=38;switch(n.up.set(0,1,0),V.camera){case"Tracking":Ve.copy(ue).addScaledVector(Ue,-1.5).setY(1.1),Ie.copy(ue).addScaledVector(Ue,-10).addScaledVector(Me,6.5).setY(5.6);break;case"Close-up":Ve.copy(ue).addScaledVector(Ue,.5).setY(1.4),Ie.copy(ue).addScaledVector(Ue,4.6).addScaledVector(Me,3.9).setY(2.5);break;case"Overhead":Ve.copy(ue).addScaledVector(Ue,3),Ie.copy(Ve).add(new z(0,34,13));break;case"Roadside":{let $e=new z(s.jx,1,s.jz);Ve.copy($e).lerp(ue,.55).setY(1),Ie.set(s.jx+9,5.2,s.jz+13.5);break}case"Destination":Ve.set(s.house[0],2,s.house[1]).lerp(ue.clone().setY(1.2),.45),Ie.copy(Ve).add(new z(-11,8,19));break;default:{let $e=[...s.route.points.filter((is,nu)=>s.route.length[nu]>=s.turnAt-20),...de.points,s.house,s.village],Mt=$e.map(is=>is[0]),Kt=$e.map(is=>is[1]),mn=(Math.min(...Mt)+Math.max(...Mt))/2,ns=(Math.min(...Kt)+Math.max(...Kt))/2,ii=Math.max(...Mt)-Math.min(...Mt)+9,Jn=Math.max(...Kt)-Math.min(...Kt)+11;ct=34;let no=T&&ii>Jn;no&&([ii,Jn]=[Jn,ii]);let ro=Math.max(Jn*1.18,ii/I)/(2*Math.tan(ct*Math.PI/360)),rs=no?new z(1,0,0):new z(0,0,-1);Ve.set(mn,0,ns).addScaledVector(rs,-Jn*.07),Ie.copy(Ve).addScaledVector(rs,-ro*.14).setY(ro),vt.copy(rs),n.up.copy(rs)}}let Fn=T&&!De?V.camera==="Destination"?1.6:V.camera==="Close-up"?1.2:1.35:1;Ie.sub(Ve).multiplyScalar((1-V.motion*(q-.5)*.2)/V.zoom*Fn),Ie.applyAxisAngle(ae,V.pan*Math.PI/180),De&&n.up.applyAxisAngle(ae,V.pan*Math.PI/180),Ie.y=Math.max(1.2,Ie.y+V.tilt*(De?6:V.camera==="Overhead"?3:1.2)),n.fov=ct,n.position.copy(Ie.add(Ve)),n.lookAt(Ve),n.updateProjectionMatrix(),i.fog.near=De?600:V.camera==="Overhead"?90:55,i.fog.far=De?900:230;let Tn=De?.25+.75*dh(.05,.6,q):1;for(let $e of[ee,le])$e.visible=V.route,$e.geometry.setDrawRange(0,Math.ceil($e.geometry.attributes.position.count/6*Tn)*6);ce.color.set(V.routeColor),ye.color.set(V.routeColor),ye.opacity=De?.4+.12*Math.sin(K*5):.2,ce.opacity=De?.95:.6,me.visible=V.route&&De;let to=n.position.distanceTo(ue)/(De?44:52)*(T?.8:1);ze.visible=De||V.camera==="Overhead",ze.position.set(Ee.x,2.2+Math.abs(Math.sin(K*3))*.5,Ee.z),ze.scale.setScalar(to),H.visible=De,H.position.set(s.house[0],5.2,s.house[1]),H.scale.setScalar(to*1.15),o.position.copy(n.position),t.render(i,n)}function U(){i.traverse(V=>{V.geometry?.dispose();for(let q of[V.material].flat())q?.dispose()}),t.dispose()}return{dispose:U,draw:b,load:W,props:w,map:s,exportables:{world:i}}}function fh(r){let e={clock:{value:0},wind:{value:1}};for(let s=0;s<7;s++)e["c"+s]={value:new Be};let t=s=>new jt({uniforms:e,side:Nt,depthWrite:!1,vertexShader:`varying vec3 wp;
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
    }`}),n=new rt(new ir(88,32,20),t(`
    float h=clamp(ray.y*2.7,0.,1.);
    vec3 col=mix(c2,c1,smoothstep(.0,.48,h));
    col=mix(col,c0,smoothstep(.31,1.,h));
    float sd=distance(ray,sun);
    col=mix(col,c3,.52*exp(-sd*6.));
    col+=c3*(.64*exp(-sd*18.)+1.85*(1.-smoothstep(.058,.059,sd)));
    gl_FragColor=vec4(col,1.);`));n.renderOrder=-10,r.add(n);let i=new rt(new Mn(160,160),t(`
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
    gl_FragColor=vec4(col,1.);`));return i.renderOrder=-5,i.material.depthWrite=!0,i.rotation.x=-Math.PI/2,r.add(i),e}function Ag(r,e){if(e.scene==="traffic")return Tg(r,e);if(e.scene==="set")return _g(r,e);if(e.kit)return vg(r,e);let t=new fr({canvas:r,antialias:!0,preserveDrawingBuffer:!0,alpha:!1}),n=new Et(38,16/9,.04,166),i=new Gn,s=fh(i),{sky:o,clouds:a,birds:l}=xg(i,e),c=Mg(i),{rock:f,box:u,line:d,cyl:h,mesh:g,merge:x}=bn(),m=new Wn(16772305,9531798,1.7),p=new an(16766104,2.7);p.position.set(-5,7,-4);let S=new an(16774112,1.05);S.position.set(2,4,6),i.add(m,p,S),i.fog=new vi(15706755,.046);let y=Ke(i),_=[],P="#153347";for(let w=0;w<68;w++){let B=-2-Math.cos(w*1.8),R=Math.sin(w*9.97)*12;f(y,w%2?"#29575a":"#416468",R,-3.4,B,.85,.55,.72);for(let W=0;W<4;W++)d(y,"#16665b",[R+.07*W,-3.3,B],[R+Math.sin(W*3)*.4,-2.42-Math.cos(w+W)*.35,B+.23*W],.043)}x(y);let E=Ke(c.vessel,-1.13,-.22,0);d(E,P,[0,.33,0],[0,-1.12,0],.047),u(E,"#bb6c38",-.18,-.83,0,.47,.88,.099);for(let w=0;w<5;w++)u(E,"#763d29",-.18,-.52-.15*w,.055,.45,.01,.015);for(let w=0;w<4;w++){let B=Ke(i);for(let[R,W]of[[0,0],[.12,-.12],[.12,.12]])d(B,new mt({color:"#8deeff"}),[-.55,0,0],[R||.5,W,0],.027);for(let R of[1,-1])d(B,"#90f7ff",[.48,0,0],[.28,.14*R,0],.035);_.push(B)}let D=new rt(new Mn(46,6),new jt({uniforms:s,transparent:!0,depthWrite:!1,side:Nt,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float clock;void main(){
      float h=1.-p.y+.002*sin(p.x*550.+clock*3.)+.004*sin(p.x*130.+clock);
      if(h<0.)discard;
      float rim=1.-smoothstep(0.,.009,h);
      gl_FragColor=vec4(mix(mix(vec3(.1,.67,.76),vec3(.03,.23,.41),smoothstep(0.,.6,h)),vec3(.78,1.,.98),rim),.5+rim*.41);
    }`}));i.add(D);let O=Ke(i),M=js(i),A=Ke(i);h(A,"#8a5a36",0,-.02,0,.95,.95,.16,14),h(A,"#5d3a26",0,-.1,0,1.02,1.02,.08,14);let N,F;async function C(w){let B=await new hr().parseAsync(w,""),R=B.scene,W=new Pt().setFromObject(R),Y=W.getSize(new z);if(!Number.isFinite(Y.length())||Y.length()===0)throw Error("Empty geometry");let Q=3.8/Math.max(...Y.toArray());R.scale.multiplyScalar(Q);let ie=W.getCenter(new z);R.position.sub(new z(ie.x,W.min.y,ie.z).multiplyScalar(Q)),O.clear(),O.add(R),F=R,N=new Ar(R),B.animations.length&&N.clipAction(B.animations[0]).play()}function k(w,B,R,W,Y){(r.width!==W||r.height!==Y)&&t.setSize(W,Y,!1),n.aspect=W/Y;let Q=W/Y<1,ie=Uc[w.light];for(let b=0;b<7;b++)s["c"+b].value.set(ie[b]);a.color.set(ie[7]),i.fog.color.set(w.light==="Moonlight"?"#544877":w.light==="Sunset"?"#bc8894":ie[8]),i.fog.density=.028,s.clock.value=R,s.wind.value=w.wind;let ce=w.light==="Moonlight";m.intensity=(ce?.63:1.32)*w.brightness,p.color.set(ie[7]),p.intensity=(ce?.82:3.1)*w.brightness,S.intensity=(ce?.4:1.4)*w.brightness,o.position.x=Math.sin(R*.09)*2;for(let b=0;b<l.length;b++){let U=l[b];U.visible=w.birds,U.position.set(-9+b*.91+R*.4,4.2+Math.sin(b*2.7)*.51+Math.cos(R+b)*.2,-12+b*.42),U.children[0].rotation.z=Math.sin(R*5+b)*.53,U.children[1].rotation.z=-U.children[0].rotation.z}let ye=w.x+(B-.5)*w.travel,pe=w.z,ee=w.camera==="Below water";c.vessel.position.set(ye,.045+Math.sin(R*2.8)*.042*w.wind,pe),c.vessel.rotation.set(.03*Math.sin(R*3)*w.wind,w.yaw*.0174533,.031*Math.cos(R*2.4)*w.wind),c.paint.color.set(w.color),c.person.visible=w.actor,c.head.rotation.y=-.51-.36*Math.sin(R*1.5),c.head.rotation.z=.12*Math.sin(R*2.4),c.person.rotation.z=.044*Math.cos(R*2.7),c.flag.rotation.y=Math.sin(R*8)*.22,c.scarf.rotation.z=Math.sin(R*5)*.14,c.wake.position.set(ye,0,pe),c.wake.rotation.y=c.vessel.rotation.y,c.wake.visible=w.wake&&!ee;for(let b of c.wake.children){let{t:U,s:V,f:q}=b.userData,K=(U+R*.53)%1;b.position.set(1.9-5.6*K,.023+Math.sin(K*8+q)*.08,V*(.13+Math.min(.7,K*2.35)+q*K*.81)),b.scale.y=.015+Math.abs(Math.sin(K*7+q))*w.wind*.061}y.visible=ee,_.forEach((b,U)=>{b.visible=ee&&w.wake,b.position.set(ye-2.8+(R*1.3+U*.14)%1.5,-.53-U*.213,pe+.29),b.rotation.y=.2}),E.rotation.y=.43*Math.sin(R*2.4),O.visible=w.subject==="Imported"&&!!F,c.vessel.visible=!O.visible,O.visible&&(O.position.set(ye,-.4,pe),O.rotation.y=w.yaw*.01745,N.setTime(R));let le=w.x+(Q?1.2:2.9),me=w.z-(Q?2.6:1.4);A.visible=M.show(w.prop,R,le,.08,me,1.5,-.4)&&!ee,A.position.set(le,0,me);let _e=w.motion*(B-.5),de=new z,xe=new z;switch(w.camera){case"Tracking":de.set(ye+4.8,2.08,pe+5),xe.set(ye,.94,pe);break;case"Close-up":de.set(ye+2.6,1.8,pe+2.8),xe.set(ye,1.4,pe);break;case"Overhead":de.set(ye+.05,10,pe+1.1),xe.set(ye,0,pe);break;case"Below water":de.set(ye+.21,.66,pe+6.12),xe.set(ye-.48,.19,pe),i.fog.density=.063;break;case"Beacon":de.set(1.1,3.05,3.85),xe.set(4.6,3,-6);break;default:de.set(ye*.32,2.85,10.3),xe.set(.23,1.82,0)}D.visible=ee;let ze=w.pan*Math.PI/180,H=ze-w.yaw*Math.PI/180,ae=1.11*Math.abs(Math.cos(H))+2.35*Math.abs(Math.sin(H));D.position.set(ye+Math.sin(ze)*ae,-3,pe+Math.cos(ze)*ae),D.rotation.y=ze,ee?i.background=i.fog.color:i.background=null;for(let b of i.children)b.isMesh&&b.material.uniforms===s&&b.geometry.type==="SphereGeometry"&&(b.visible=!ee);for(let b of i.children)b.geometry?.type==="PlaneGeometry"&&b.material.uniforms===s&&b!==D&&(b.visible=!ee);Q&&w.camera==="Wide"&&(de.set(ye+3.5,2.9,pe+8.6),xe.set(ye+.36,1.15,pe));let v=w.camera==="Tracking"||w.camera==="Below water";de.sub(xe).multiplyScalar((1-_e*.27)/w.zoom*(Q?v?1.6:1.32:1)),de.applyAxisAngle(ft.DEFAULT_UP,w.pan*Math.PI/180),de.y+=w.tilt,n.position.copy(de.add(xe)),n.lookAt(xe),n.updateProjectionMatrix(),t.render(i,n)}function G(){i.traverse(w=>{w.geometry?.dispose();for(let B of[w.material].flat())B?.dispose()}),t.dispose()}return{dispose:G,draw:k,load:C,props:M,exportables:{boat:c.vessel,world:i}}}var Eg=["Wide","Tracking","Close-up","Overhead","Below water","Beacon"],Cg=["Tracking","Overhead","Route map","Roadside","Close-up","Destination"],Vc=["Van","Pickup","Sedan","Bus","Tractor","Truck"],Rg=["Wide","Push in","Close-up","Overhead","Orbit"],Rt=r=>r?.scene==="traffic"?"traffic":r?.scene==="set"?"set":"harbor",Zr=r=>({traffic:Cg,set:Rg,harbor:Eg})[Rt(r)],jn=r=>r.shots.reduce((e,t)=>e+t.duration,0);function hh(r,e){let t=0;for(let[n,i]of r.shots.entries()){if(e<t+i.duration||n===r.shots.length-1)return{index:n,start:t,shot:i,progress:Math.min(1,Math.max(0,(e-t)/i.duration))};t+=i.duration}}function ph(r){let e=r.split(/\n+/).map(t=>t.trim()).filter(Boolean);if(!e.length||e.length>20)throw Error("Use 1 to 20 lines, one shot per line.");return e}function mh(r,e){let t=r.match(/^\[([^\]]+)\]/)?.[1],n=r.replace(/^\[.*?\]\s*/,"").trim();if(!n)throw Error("Each shot needs a line of text.");let i=e.find(s=>s.toLowerCase()===t?.toLowerCase());if(t&&!i)throw Error("Unknown camera: "+t);return{line:n,camera:i}}var gh=(r,e)=>r.replace(/^\[.*?\]\s*/,"").split(" ").slice(0,6).join(" ").slice(0,55)||e,zi=r=>Math.min(14,Math.max(2.5,Math.round((1+r.split(/\s+/).length*.4)*2)/2));function FS(r,e,t,n){let i=ph(r),s=structuredClone(e);s.title=gh(i[0],"New road trip"),s.aspect=t;let o=i.map(f=>mh(f,Cg)),a=f=>/\b(home|arriv\w*|house|door|porch|farm|doorstep|parked)\b/i.test(f)?.95:/\b(follow\w*|everyone|everybody|behind|convoy)\b/i.test(f)?null:/\b(turn\w*|spott\w*|track|sign|swerv\w*|veer\w*|junction|pulled off)\b/i.test(f)?.42:/\b(stuck|jam|traffic|standstill|waiting|highway|crawl\w*|honk\w*)\b/i.test(f)?.14:null,l=o.map(f=>a(f.line));l[0]??=.14,l[l.length-1]??=i.length>1?.93:.14;for(let f=1;f<l.length;f++){if(l[f]===null){let u=f;for(;l[u]===null;)u++;l[f]=l[f-1]+(Math.max(l[f-1],l[u])-l[f-1])/(u-f+1)}l[f]=Math.max(l[f],l[f-1])}let c=!1;return s.shots=o.map(({line:f,camera:u},d)=>{let h=structuredClone(e.shots[d%e.shots.length]);return c||=/\b(follow\w*|everyone|everybody|behind|convoy|all of them)\b/i.test(f),h.camera=u||(/\b(map|route|shortcut|way round|miles)\b/i.test(f)?"Route map":/\b(above|overhead|aerial|queue|line of)\b/i.test(f)?"Overhead":a(f)===.95?"Destination":a(f)===.42?"Roadside":/\b(face|eyes|smile\w*|grin\w*|mirror|hands|wheel)\b/i.test(f)?"Close-up":/\b(dr[io]ve\w*|speed\w*|follow\w*|behind|bounc\w*|rumbl\w*)\b/i.test(f)?"Tracking":h.camera),h.name=h.camera+" "+String(d+1).padStart(2,"0"),h.line=f.slice(0,220),h.duration=zi(f),h.id=crypto.randomUUID(),h.at=Math.round(l[d]*1e3)/1e3,h.travel=l[d]<.3?.05:l[d]>.9?.07:.16,h.follow=c,h.followers=c?14:9,h.route=h.camera==="Route map"||/\b(route|map|shortcut|way)\b/i.test(f),h.transition=d&&/\b(night|later|fade\w*|evening)\b/i.test(f)?"Fade":"Cut",h.light=n,h.title="",h.callout="",h.pan=0,h.tilt=0,h.zoom=1,h}),delete s.model,s.recipe={source:"script",script:r,lighting:n,ratio:t,template:"traffic-v1"},s}function NS(r,e,t,n){let i=ph(r),s=structuredClone(e);return s.title=gh(i[0],"New set story"),s.aspect=t,s.shots=i.map((o,a)=>{let{line:l,camera:c}=mh(o,Rg),f=structuredClone(e.shots[0]);return f.camera=c||(/\b(look\w*|inside|open\w*|small|tiny|finds?|spots?)\b/i.test(l)?"Close-up":/\b(above|map|everything|whole)\b/i.test(l)?"Overhead":/\b(around|gather\w*|together)\b/i.test(l)?"Orbit":a?a===i.length-1?"Orbit":a%2?"Push in":"Close-up":"Wide"),Object.assign(f,{id:crypto.randomUUID(),name:f.camera+" "+String(a+1).padStart(2,"0"),line:l.slice(0,220),duration:Math.max(3.5,zi(l)),light:n,transition:"Cut",cast:[],focus:"",enter:!1,title:"",callout:""}),f}),delete s.model,s.recipe={source:"script",script:r,lighting:n,ratio:t,template:"model-set-v1"},s}function Hc(r,e,t,n){if(Rt(e)==="set")return NS(r,e,t,n);if(Rt(e)==="traffic")return FS(r,e,t,n);let i=ph(r),s=structuredClone(e);return s.title=gh(i[0],"New crossing"),s.aspect=t,s.shots=i.map((o,a)=>{let l=structuredClone(e.shots[a%e.shots.length]),{line:c,camera:f}=mh(o,Eg);return l.camera=f||(/underwater|rudder|below|current|beneath/i.test(c)?"Below water":/above|overhead|aerial|route|map/i.test(c)?"Overhead":/beacon|lighthouse|shore|home/i.test(c)?"Beacon":/hands|face|eye|look|smile/i.test(c)?"Close-up":/speed|steer|ride|pilot|sail/i.test(c)?"Tracking":l.camera),l.name=l.camera+" "+String(a+1).padStart(2,"0"),l.line=c.slice(0,220),l.duration=zi(c),l.id=crypto.randomUUID(),l.travel=/rush|fast|race/i.test(c)?3.8:1.7,l.transition=a&&/disappear|fade|night/i.test(c)?"Fade":"Cut",l.light=n,l.yaw=l.camera==="Below water"?0:10,l}),s.recipe={source:"script",script:r,lighting:n,ratio:t,template:"harbor-v1"},s}function Vi(r){let e=new Set([...r.shots.flatMap(i=>[i.prop,...i.cast??[]]),...Object.values(r.kit??{}).map(i=>i?.id)]),t=[...Object.entries(r.props??{}).filter(([i])=>e.has(i)).map(([,i])=>i),...r.texture?[r.texture]:[],...r.model&&r.shots.some(i=>i.subject==="Imported")?[r.model]:[]].filter(i=>i.license),n=t.map(i=>'"'+i.name+'"'+(i.author?" by "+i.author:"")+" \xB7 "+i.license+(i.licenseUrl?" ("+i.licenseUrl+")":"")+(i.source?" \xB7 "+i.source:""));return t.some(i=>i.source?.includes("sketchfab.com"))&&n.push("Downloadable models provided by Sketchfab (https://sketchfab.com)."),t.some(i=>i.source?.includes("polyhaven.com"))&&n.push("Powered by Poly Haven (https://polyhaven.com)."),[...new Set(n)]}function Jr(r){if(r?.version!==1||typeof r.title!="string"||!["16:9","9:16","1:1"].includes(r.aspect)||!Number.isInteger(r.seed)||![0,1,2,3].includes(r.trees)||!Array.isArray(r.shots)||!r.shots.length||r.shots.length>20)throw Error("Invalid 3DMaker project.");if(r.model!==void 0&&(typeof r.model?.name!="string"||typeof r.model.data!="string"||!r.model.data.startsWith("data:")))throw Error("Invalid model data.");if(r.clips!==void 0&&(!r.clips||typeof r.clips!="object"||Object.values(r.clips).some(o=>typeof o!="string"||!o.startsWith("data:audio/wav;base64,"))))throw Error("Invalid voice audio.");if(r.props!==void 0&&(!r.props||typeof r.props!="object"||Object.values(r.props).some(o=>typeof o?.name!="string"||typeof o.data!="string"||!o.data.startsWith("data:"))))throw Error("Invalid prop data.");if(r.scene!==void 0&&!["harbor","traffic","set"].includes(r.scene))throw Error("Unknown scene type.");let e=r.scene==="traffic",t=r.scene==="set",n=e?["captions","follow","route","oncoming","birds"]:t?["birds","captions","enter"]:["actor","wake","birds","captions"],i=[["duration",.5,30],["zoom",.4,3],["motion",-3,3],["tilt",-5,5],["pan",-180,180],["brightness",0,3],...t?[["travel",-8,8],["x",-9,9]]:e?[["at",-.5,1.5],["travel",-1,1],["followers",0,14]]:[["travel",-8,8],["yaw",-360,360],["x",-9,9],["z",-8,7],["wind",0,4]]],s=new Set;for(let o of r.shots){if(!(t?["Set"]:e?[...Vc,"Imported"]:["Launch","Imported"]).includes(o.subject))throw Error("Invalid subject.");if(r.kit!==void 0&&!Object.values(r.kit).every(l=>typeof r.props?.[l?.id]?.data=="string"))throw Error("Invalid model kit.");if(r.texture!==void 0&&!String(r.texture?.data).startsWith("data:image/"))throw Error("Invalid texture.");if(t&&(!Array.isArray(o.cast)||o.cast.length>8||!o.cast.every(l=>typeof r.props?.[l]?.data=="string")||typeof o.focus!="string"))throw Error("Invalid set.");for(let l of n)if(typeof o[l]!="boolean")throw Error("Invalid "+l);if(!Zr(r).includes(o.camera)||!["Daylight","Sunset","Moonlight"].includes(o.light)||!["Cut","Fade"].includes(o.transition)||typeof o.name!="string"||typeof o.line!="string"||typeof o.id!="string"||s.has(o.id))throw Error("Invalid shot data.");if(s.add(o.id),o.prop!==void 0&&typeof r.props?.[o.prop]?.data!="string")throw Error("Invalid prop.");let a=o.voice;if(a!==void 0&&(typeof a?.clip!="string"||typeof r.clips?.[a.clip]!="string"||typeof a.text!="string"||typeof a.name!="string"||typeof a.direction!="string"||!Number.isFinite(a.duration)||!Array.isArray(a.words)||!a.words.length||!a.words.every(l=>Array.isArray(l)&&l.length===2&&l.every(Number.isFinite))))throw Error("Invalid voiceover.");for(let l of["title","callout"])if(o[l]!==void 0&&(typeof o[l]!="string"||o[l].length>60))throw Error("Invalid "+l);for(let l of["calloutX","calloutY"])if(o[l]!==void 0&&!(o[l]>=0&&o[l]<=1))throw Error("Invalid "+l);for(let[l,c,f]of i)if(!Number.isFinite(o[l])||o[l]<c||o[l]>f)throw Error("Invalid "+l);for(let l of e?["color","emphasis","routeColor"]:["color","emphasis"])if(!/^#[\da-f]{6}$/i.test(o[l]))throw Error("Invalid color")}return r}var Zs=["af_heart","af_bella","af_aoede","af_nova","af_sky","am_adam","am_eric","am_michael","bf_emma","bm_daniel"],yh=["neutral","warm","bright","bass"];function OS(r){let e=r instanceof Uint8Array?r:new Uint8Array(r),t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=l=>String.fromCharCode(...e.subarray(l,l+4));if(e.length<44||n(0)!=="RIFF"||n(8)!=="WAVE")throw Error("Not a WAV file");let i,s,o,a;for(let l=12;l+8<=e.length;){let c=n(l),f=t.getUint32(l+4,!0),u=l+8,d=Math.min(f,e.length-u);if(c==="fmt ")i=t.getUint16(u,!0),s=t.getUint16(u+2,!0),o=t.getUint32(u+4,!0),a=t.getUint16(u+14,!0);else if(c==="data"){let h=i===3&&a===32;if(!s||!o||!(h||a===16))throw Error("Unsupported WAV encoding");let g=s*a/8,x=new Float32Array(Math.floor(d/g));for(let m=0;m<x.length;m++){let p=0;for(let S=0;S<s;S++){let y=u+m*g+S*a/8;p+=h?t.getFloat32(y,!0):t.getInt16(y,!0)/32768}x[m]=p/s}return{samples:x,sampleRate:o}}l=u+d+(d&1)}throw Error("WAV has no audio data")}var la=r=>r.voice&&r.voice.text===r.line.trim()?r.voice:null;function Pg(r,e){let t=0;for(let n=0;n<r.words.length;n++)r.words[n][0]<=e-.2&&(t=n);return t}var xh=new Map;function BS(r,e,t){let n=r+"@"+t;if(!xh.has(n)){let i=atob(e.slice(e.indexOf(",")+1)),{samples:s,sampleRate:o}=OS(Uint8Array.from(i,l=>l.charCodeAt(0))),a=new Float32Array(Math.floor(s.length*t/o));for(let l=0;l<a.length;l++){let c=l*o/t,f=Math.floor(c),u=c-f;a[l]=s[f]*(1-u)+(s[f+1]??s[f])*u}xh.set(n,a)}return xh.get(n)}function Ig(r,e,t){let n=0;for(let i of e.shots){let s=la(i),o=s&&e.clips?.[s.clip];if(o){let a=BS(s.clip,o,t),l=Math.round((n+.2)*t),c=Math.min(r.length,Math.round((n+i.duration)*t)),f=t*.15;for(let u=Math.max(0,l-f|0);u<c;u++){let d=u-l,h=d<0?1+d/f:d>a.length?Math.max(0,1-(d-a.length)/f):1,g=Math.min(1,(c-u)/(t*.02));r[u]=Math.max(-1,Math.min(1,r[u]*(1-.65*h)+(d>=0&&d<a.length?a[d]*.95*g:0)))}}n+=i.duration}return r}function Lg(r){let{$:e,escape:t,say:n,opts:i}=r,s=Zs[0],o="standard";async function a(F,C,k){let G=await fetch("api/"+F,C===void 0?{signal:k}:{method:"POST",body:JSON.stringify(C),signal:k}),w=await G.json().catch(()=>({}));if(!G.ok)throw Error(w.error||"Request failed");return w}let l=(F,C)=>a(F.source==="sketchfab"?"sketchfab/model/"+F.id:"grab3d/model/"+F.id,void 0,C),c=F=>(F.source==="sketchfab"?"api/sketchfab/thumb/":"api/grab3d/thumb/")+t(F.id),f=F=>F.source==="sketchfab"?"sf-"+F.id:F.id,u=F=>Math.min(30,Math.max(2.5,Math.ceil((F+.2+.4)*10)/10)),d={small:[[-1.4,1.3],[1.5,1.2],[0,.7],[-3,.9],[3,.9]],medium:[[-2.4,-.2],[2.4,-.2],[0,-.8]],large:[[0,-3],[-3.4,-2.2],[3.4,-2.2],[1.6,-4.6]]};function h(F,C){let G=(F>1.8?["large","medium","small"]:F>.9?["medium","large","small"]:["small","medium","large"]).flatMap(w=>d[w]).find(w=>!C.has(String(w)))??[0,-6];return C.add(String(G)),G}function g(F){let C=r.desktop();return C?C.writer?C.voice?F==="high"&&!C.sketchfab?"High quality needs your Sketchfab API token (project menu).":"":"Add your EasyVoice API key (project menu) for the narration.":"Add your Groq API key (project menu) to plan the video.":"This needs the desktop app."}async function x(F,C){let k=e("modal"),G=new AbortController;k.open&&k.close(),k.className="",k.innerHTML="<h2>"+F+'</h2><progress id=oneBar style="width:100%"></progress><p id=oneStatus>Starting\u2026</p><div class=row><div class=push></div><button class=outline id=cancel>Cancel</button></div>',e("cancel").onclick=()=>G.abort(),k.oncancel=B=>{B.preventDefault(),G.abort()},k.showModal();let w=(B,R,W)=>{e("oneStatus").textContent=B,r.step?.(B),W?(e("oneBar").max=W,e("oneBar").value=R):e("oneBar").removeAttribute("value")};try{return await C(w,G.signal)}finally{k.oncancel=null,k.close()}}async function m(F,C,k,G,w,B,R=new Set){let W={},Y={},Q=[],ie=0;for(let[ce,ye]of F.entries()){G("Downloading "+ye.name+"\u2026",ce,F.length);let pe=C[ye.id]??{order:[],candidates:[]},ee=null;for(let le of pe.order){let me=pe.candidates.find(_e=>_e.id===le);if(!(!me||w.has(f(me))))try{let _e=await l(me,k);if(ie+_e.data.length>B)continue;ie+=_e.data.length,ee=_e.slug,w.add(ee),W[ee]={...r.propOf(_e),meters:ye.size,spot:h(ye.size,R)};break}catch(_e){if(k.aborted)throw _e}}ee||Q.push(ye.name),Y[ye.id]={prop:ee,candidates:pe.candidates}}return{props:W,casting:Y,notes:Q}}let p=(F,C,k)=>r.silent()?Promise.resolve(null):a("voice",{text:F,voice:C,direction:"neutral"},k),S=F=>({clip:F.id,text:F.text,name:F.voice,direction:F.direction,duration:F.duration,words:F.words,synced:F.synced});async function y(F,C={}){return x("Making your video",async(k,G)=>{k("Planning the story with Groq\u2026");let w=C.plan??await a("oneshot/plan",{prompt:F.prompt,seconds:F.seconds},G);k("Finding models for "+w.objects.map(de=>de.name).join(", ")+"\u2026");let B=C.cast??await a("oneshot/cast",{plan:w,objects:w.objects,quality:F.quality},G),R=await m(w.objects,B,G,k,new Set,62e6);if(!Object.keys(R.props).length)throw Error("No suitable model was found for any object. Try naming different things.");k("Fetching the ground texture\u2026");let W,Y="";try{let[de]=await a("sources/search?source=polyhaven-texture&q="+encodeURIComponent(r.grounds[w.ground]??"grass"),void 0,G);de&&(W=r.propOf(await a("sources/asset?source=polyhaven-texture&id="+encodeURIComponent(de.id),void 0,G)))}catch(de){if(G.aborted)throw de;Y=" \xB7 plain ground ("+de.message+")"}let Q={},ie=[];for(let[de,xe]of w.shots.entries()){if(r.silent())break;k("Recording line "+(de+1)+" of "+w.shots.length+"\u2026",de,w.shots.length);let ze=await p(xe.line,F.voice,G);Q[ze.id]=ze.audio,ie.push(ze)}let ce=w.shots.map((de,xe)=>ie[xe]?u(ie[xe].duration):zi(de.line)),ye=Math.min(1.5,Math.max(0,(w.seconds-ce.reduce((de,xe)=>de+xe,0))/ce.length)),pe=r.template(),ee=[],le="",me=w.shots.map((de,xe)=>{let ze=de.objects.map(ae=>R.casting[ae]?.prop).filter(Boolean),H=ze.filter(ae=>!ee.includes(ae)).slice(0,8-ee.length);return ee.push(...H),le=H[0]??ze.find(ae=>ee.includes(ae))??le,{...pe,id:de.id,name:de.camera+" "+String(xe+1).padStart(2,"0"),line:de.line,camera:de.camera,light:w.lighting,transition:"Cut",zoom:1,title:xe?"":w.title,callout:"",duration:Math.min(30,Math.round((ce[xe]+ye)*10)/10),cast:[...ee],focus:le,enter:!!H.length,voice:ie[xe]?S(ie[xe]):void 0}}),_e=Jr({version:1,scene:"set",id:crypto.randomUUID(),title:w.title,aspect:F.format,seed:1+Math.floor(Math.random()*9999),trees:2,sound:!0,shots:me,props:R.props,clips:Q,...W?{texture:W}:{},plan:w,casting:R.casting,quality:F.quality,narrator:F.voice});return G.throwIfAborted(),{project:_e,note:(R.notes.length?" \xB7 no model for "+R.notes.join(", "):"")+Y}})}function _(){let F=e("modal");F.className="",F.innerHTML='<h2>New project from one prompt</h2><label>Describe the video<textarea id=onePrompt rows=3 maxlength=1000 placeholder="A quiet night at a mountain campsite, told like a bedtime story"></textarea></label><label>Length<select id=oneLength>'+[15,30,45,60,90].map(C=>"<option value="+C+(C===30?" selected":"")+">About "+C+" seconds</option>").join("")+"</select></label><label>Format<select id=oneFormat>"+i(["16:9","9:16","1:1"],"16:9")+"</select></label><label>Quality<select id=oneQuality><option value=standard"+(o==="standard"?" selected":"")+">Standard (Grab3D models)</option><option value=high"+(o==="high"?" selected":"")+">High (Sketchfab models)</option></select></label><label>Narrator<select id=oneVoice>"+i(Zs,s)+"</select></label><p>Scenes are an outdoor clearing with models placed in it. Characters cannot walk or act, and people are not shown.</p><p id=oneError></p><div class=row><div class=push></div><button class=outline id=cancel>Cancel</button><button class=primary id=accept>Create</button></div>",e("cancel").onclick=()=>F.close(),e("accept").onclick=async()=>{let C={prompt:e("onePrompt").value.trim(),seconds:Number(e("oneLength").value),format:e("oneFormat").value,quality:e("oneQuality").value,voice:e("oneVoice").value},k=C.prompt?g(C.quality):"Describe the video first.";if(k){e("oneError").textContent=k;return}s=C.voice,o=C.quality;try{let{project:G,note:w}=await y(C);r.replace(G),n("Ready to review"+w),await N()}catch(G){_(),e("onePrompt").value=C.prompt,e("oneError").textContent=G.name==="AbortError"?"Cancelled. Downloads and recordings made so far are reused next time.":G.message}},F.open||F.showModal()}let P=(F,C)=>F.plan.shots.find(k=>k.id===C.id)??{id:C.id,line:C.line,camera:C.camera,objects:[]};function E(F,C,k){F.props={...F.props,...C},F.clips={...F.clips,...k}}function D(F){r.prune(F),F.clips=Object.fromEntries(F.shots.filter(C=>C.voice).map(C=>[C.voice.clip,F.clips[C.voice.clip]]))}async function O(F,C){let k=r.project(),G=k.plan.objects.find(W=>W.id===F),w=k.casting[F],B=w.candidates.find(W=>W.id===C),R=await x("Changing one model",async(W,Y)=>(W("Downloading "+B.name+"\u2026"),l(B,Y)));if(r.weight(k)+R.data.length>r.budget)throw Error("That model is too large to add to this project");r.edit(W=>{let Y=W.casting[F].prop,Q=R.slug,ie=W.props[Y]?.spot??h(G.size,new Set(Object.values(W.props).map(ce=>String(ce.spot))));E(W,{[Q]:{...r.propOf(R),meters:G.size,spot:ie}},{});for(let ce of W.shots){let ye=!Y&&P(W,ce).objects.includes(F);Y&&ce.cast.includes(Y)?ce.cast=[...new Set(ce.cast.map(pe=>pe===Y?Q:pe))]:ye&&!ce.cast.includes(Q)&&ce.cast.length<8&&(ce.cast=[...ce.cast,Q]),(Y&&ce.focus===Y||ye&&!ce.focus)&&(ce.focus=Q)}W.casting={...W.casting,[F]:{...w,prop:Q}},D(W)})}async function M(F,C){let k=r.project();if(C=C.replace(/\s+/g," ").trim().slice(0,200),!C)throw Error("A shot needs a line");let G=await x("Recording one line",async(w,B)=>(w("Recording\u2026"),p(C,k.narrator??s,B)));r.edit(w=>{let B=w.shots.find(R=>R.id===F);B.line=C,B.voice=G?S(G):void 0,B.duration=G?u(G.duration):zi(C),w.plan={...w.plan,shots:w.plan.shots.map(R=>R.id===F?{...R,line:C}:R)},E(w,{},G?{[G.id]:G.audio}:{}),D(w)})}async function A(F,C,k){let G=r.project(),w=await x("Redoing one shot",async(B,R)=>{B(k?"Applying the new version of this shot\u2026":"Asking Groq for a new version of this shot\u2026");let{shot:W,objects:Y}=k??await a("oneshot/shot",{plan:G.plan,id:F,instruction:C},R),Q={props:{},casting:{},notes:[]};if(Y.length){B("Finding models for "+Y.map(ce=>ce.name).join(", ")+"\u2026");let ie=k?.cast??await a("oneshot/cast",{plan:G.plan,objects:Y,quality:G.quality},R);Q=await m(Y,ie,R,B,new Set(Object.keys(G.props)),Math.max(0,r.budget-r.weight(G)),new Set(Object.values(G.props).map(ce=>String(ce.spot))))}return B("Recording the new line\u2026"),{shot:W,objects:Y,got:Q,voice:await p(W.line,G.narrator??s,R)}});r.edit(B=>{let{shot:R,objects:W,got:Y,voice:Q}=w,ie=B.shots.find(pe=>pe.id===F);B.casting={...B.casting,...Y.casting},B.plan={...B.plan,objects:[...B.plan.objects,...W],shots:B.plan.shots.map(pe=>pe.id===F?R:pe)},E(B,Y.props,Q?{[Q.id]:Q.audio}:{});let ce=R.objects.map(pe=>B.casting[pe]?.prop).filter(Boolean),ye=ce.filter(pe=>!ie.cast.includes(pe)).slice(0,8-ie.cast.length);ie.cast=[...ie.cast,...ye],ie.focus=ce.find(pe=>ie.cast.includes(pe))??ie.focus,Object.assign(ie,{line:R.line,camera:R.camera,name:R.camera+" "+ie.name.split(" ").at(-1),enter:!!ye.length,voice:Q?S(Q):void 0,duration:Q?u(Q.duration):zi(R.line)}),D(B)}),w.got.notes.length&&n("No model found for "+w.got.notes.join(", "))}async function N(){if(!r.project().plan)return n("Make a project from one prompt first");await r.ready();let F=e("modal"),C=r.project(),k=B=>async()=>{let R=[...F.querySelectorAll("article textarea,article input")].map(W=>W.value);try{await B()}catch(W){(!F.open||!F.querySelector("article"))&&(await N(),F.querySelectorAll("article textarea,article input").forEach((Y,Q)=>Y.value=R[Q]??Y.value)),n(W.name==="AbortError"?"Cancelled":W.message);return}await N()},G=C.shots.reduce((B,R)=>B+R.duration,0),w=C.shots.map((B,R)=>{let Y=P(C,B).objects.map(Q=>{let ie=C.plan.objects.find(pe=>pe.id===Q),ce=C.casting[Q];if(!ie||!ce)return"";let ye=C.props[ce.prop];return'<button class=outline data-swap="'+t(Q)+'" data-shot="'+R+'">'+t(ie.name)+": "+t(ye?.name??"no model")+" \xB7 Swap</button>"}).join("");return'<article class=review data-shot="'+t(B.id)+'"><img alt="Shot '+(R+1)+'" src="'+r.thumb(B,R)+'"><div><small>Shot '+(R+1)+" \xB7 "+t(B.camera)+" \xB7 "+B.duration.toFixed(1)+" s"+(B.voice?.text===B.line?"":" \xB7 not voiced")+'</small><textarea rows=2 maxlength=200 aria-label="Line of shot '+(R+1)+'">'+t(B.line)+"</textarea><div class=choices>"+Y+'</div><div class=picker></div><div class=choices><button class=outline data-do=rewrite>Re-record edited line</button><input maxlength=200 aria-label="How to redo shot '+(R+1)+'" placeholder="How should it change? (optional)"><button class=outline data-do=redo>Redo this shot</button></div></div></article>'}).join("");F.className="wide",F.innerHTML="<h2>"+t(C.title)+"</h2><p>"+C.shots.length+" shots \xB7 "+G.toFixed(1)+" s \xB7 "+t(C.aspect)+" \xB7 outdoor clearing only, no character actions. Changes here touch only the shot or model you pick, and can be undone.</p><div id=reviewList>"+w+"</div><div class=row><div class=push></div><button class=outline id=cancel>Open in editor</button><button class=primary id=accept>Approve and export\u2026</button></div>",e("cancel").onclick=()=>F.close(),e("accept").onclick=()=>{F.close(),r.exportDialog()},F.querySelectorAll("article").forEach(B=>{let R=B.dataset.shot;B.querySelector("[data-do=rewrite]").onclick=k(()=>M(R,B.querySelector("textarea").value)),B.querySelector("[data-do=redo]").onclick=k(()=>A(R,B.querySelector("input").value)),B.querySelectorAll("[data-swap]").forEach(W=>W.onclick=()=>{let Y=W.dataset.swap,Q=C.casting[Y],ie=B.querySelector(".picker");ie.innerHTML=Q.candidates.length?Q.candidates.filter(ce=>f(ce)!==Q.prop).map(ce=>'<button class=choice data-id="'+t(ce.id)+'"><img alt="" loading=lazy src="'+c(ce)+'"><span>'+t(ce.name)+"</span><small>"+t((ce.author?ce.author+" \xB7 ":"")+ce.license)+"</small></button>").join(""):"<p class=hint>The search found no other models.</p>",ie.querySelectorAll("[data-id]").forEach(ce=>ce.onclick=k(()=>O(Y,ce.dataset.id)))})}),F.open||F.showModal()}return{start:_,review:N,build:y,swap:O,rewrite:M,redo:A}}var _h=r=>1-Math.pow(1-Math.min(1,Math.max(0,r)),3);function Dg(r,e,t,n,i,s,o){let a=Math.min(s*.085,o*.085),l=_h(t/.6),c=Math.min(l,Math.max(0,(Math.min(2.6,n)-t)/.4));if(c<=0)return;r.save(),r.globalAlpha=c,r.textAlign="center",r.textBaseline="middle",r.font="900 "+a+"px DM,Arial";let f=Math.min(1,s*.86/r.measureText(e).width);r.translate(s*.5,o*.2+(1-l)*a*.6),r.scale(f,f),r.shadowColor="#000a",r.shadowBlur=a*.25,r.shadowOffsetY=a*.06,r.fillStyle="white",r.fillText(e,0,0);let u=r.measureText(e).width*.45*_h((t-.2)/.6);r.fillStyle=i,r.fillRect(-u/2,a*.72,u,a*.11),r.restore()}function Ug(r,e,t,n,i,s,o,a){let l=Math.min(o*.04,a*.042),c=_h((i-.25)/.55);if(c<=0)return;let f=t*o,u=n*a,d=t<.5?1:-1,h=f+d*l*4,g=u+(n<.3?1:-1)*l*3.4,x=h+(f-h)*c,m=g+(u-g)*c,p=Math.atan2(u-g,f-h),S=l*.75;r.save(),r.lineCap="round",r.lineJoin="round";for(let[E,D]of[["#13151c",l*.34],[s,l*.17]]){r.strokeStyle=E,r.lineWidth=D,r.beginPath(),r.moveTo(h,g),r.lineTo(x,m);for(let O of[-.6,.6])r.moveTo(x,m),r.lineTo(x-S*Math.cos(p+O),m-S*Math.sin(p+O));r.stroke()}r.font="800 "+l+"px DM,Arial",r.textAlign="center",r.textBaseline="middle";let y=Math.min(o*.6,r.measureText(e).width)+l,_=Math.min(o-y/2-4,Math.max(y/2+4,h)),P=g+(n<.3?1:-1)*l;r.globalAlpha=c,r.fillStyle="#13151ce6",r.beginPath(),r.roundRect(_-y/2,P-l*.82,y,l*1.64,l*.4),r.fill(),r.fillStyle="white",r.fillText(e,_,P,o*.6),r.restore()}var Fg=["Daylight","Sunset","Moonlight"],Gc=["16:9","9:16","1:1"],vh=["Bare","Sparse","Natural","Dense"],Ng=["shep-texture","grab3d-texture","polyhaven-texture"];function Og(r){let{$:e}=r,t=new Map,n=[],i="",s,o,a=!0,l=null,c="",f=()=>r.state(),u=()=>r.state().project,d=(v,b,U)=>{let V=U??(t.size===1?[...t.values()][0]:null);n.push({type:v,text:b,agent:V?.agent,command:V?.command}),h()};function h(){o??=setTimeout(()=>{o=null,x()},120)}let g=Promise.resolve();function x(v){return g=g.then(async()=>{let b={page:i,signals:n.splice(0)};(a||v)&&(b.state=m(),a=!1),v&&(b.result=v),await fetch("api/test/report",{method:"POST",body:JSON.stringify(b)})}).catch(b=>console.error("Test mode report failed",b)),g}function m(){let v=f(),b=v.project;return{title:b.title,id:b.id,scene:Rt(b),aspect:b.aspect,seed:b.seed,trees:vh[b.trees],sound:!!b.sound,duration:Math.round(jn(b)*100)/100,selected:v.selected+1,time:Math.round(v.time*100)/100,playing:v.playing,canUndo:v.canUndo,canRedo:v.canRedo,exporting:v.exporting,shots:b.shots.map((U,V)=>({n:V+1,id:U.id,name:U.name,camera:U.camera,light:U.light,duration:U.duration,line:U.line,captions:U.captions,...U.title?{title:U.title}:{},...U.callout?{callout:U.callout}:{},...U.cast?{cast:U.cast,focus:U.focus}:{},...U.prop?{prop:U.prop}:{},...U.voice?{voiced:!0}:{}})),models:Object.entries(b.props??{}).map(([U,V])=>({id:U,name:V.name})),...b.model?{imported:b.model.name}:{},...b.texture?{texture:b.texture.name}:{},...b.plan?{plan:{objects:b.plan.objects.map(U=>({id:U.id,name:U.name,model:b.casting?.[U.id]?.prop??null}))}}:{},...l?{pipeline:{planned:l.plan.title,objects:l.plan.objects.map(U=>({id:U.id,name:U.name,picks:l.cast?.[U.id]?.order??[],candidates:l.cast?.[U.id]?.candidates.length??null}))}}:{}}}let p=v=>v.command+(v.agent==="main"?"":" ["+v.agent+"]");function S(){return t.size&&r.hold("Doing "+[...t.values()].map(p).join(" \xB7 ")),"Doing "+[...t.values()].map(p).join(" \xB7 ")}let y=v=>{throw Error(v)},_=(v,b)=>{let U=Number(v);return(v===void 0||v===""||!Number.isFinite(U))&&y(b+" must be a number"),U},P=v=>{if(v===!0||["on","true","yes","1"].includes(String(v)))return!0;if(v===!1||["off","false","no","0"].includes(String(v)))return!1;y("Use on or off")},E=(v,b,U)=>b.find(V=>String(V).toLowerCase()===String(v).toLowerCase())??y(U+" must be one of: "+b.join(", ")),D=(v,b=0)=>v._.slice(b).join(" ");function O(v){let b=u();if(v===void 0||v===!0)return f().selected;let U=/^\d+$/.test(v)?Number(v)-1:b.shots.findIndex(V=>V.id===v);return b.shots[U]||y("No shot "+v+" (the project has "+b.shots.length+")"),U}function M(v,b){let U=O(v);return r.pause(),b&&r.show({tab:b}),r.selectShot(U,r.preview(U)),U}async function A(v,b){let U=u();await v(),u()===U&&y(b.messages.at(-1)??"Nothing changed")}function N(v,b){let U=M(v),V=u();return Jr({...V,shots:V.shots.map((q,K)=>K===U?{...q,...b}:q)}),r.updateShot(b),U}let F=["duration","zoom","pan","tilt","motion","brightness","travel","yaw","x","z","wind","at","followers","calloutX","calloutY"],C=["captions","follow","route","oncoming","birds","actor","wake","enter"],k={name:44,line:220,title:60,callout:40,color:7,emphasis:7,routeColor:7,camera:20,light:12,transition:8,subject:20,focus:80};function G(v,b){return F.includes(v)?_(b,v):C.includes(v)?P(b):(Object.hasOwn(k,v)||y("Unknown shot setting: "+v),b=String(b===!0?"":b),b.length>k[v]&&y(v+" holds at most "+k[v]+" characters"),v==="camera"?E(b,Zr(u()),"camera"):v==="light"?E(b,Fg,"light"):v==="transition"?E(b,["Cut","Fade"],"transition"):b)}async function w(v,b){let U=await fetch("api/"+v,b===void 0?void 0:{method:"POST",body:JSON.stringify(b)}),V=await U.json().catch(()=>({}));return U.ok||y(V.error||"Request failed"),V}async function B(v,b){let U=await w(v),V=String(b).toLowerCase(),q=U.find(K=>K.id.toLowerCase()===V)??U.find(K=>K.id.toLowerCase().replace(/\.(maker|json)$/,"")===V)??U.find(K=>K.title.toLowerCase()===V);return q||y("Not found in "+v+": "+b),w(v+"/"+encodeURIComponent(q.id))}let R=v=>r.replaceProject(v),W=(v,b)=>v.source??(/^[0-9a-f]{32}$/i.test(b)?"sketchfab":"grab3d");async function Y(v,b){return v==="grab3d"?r.grab3d("model/"+encodeURIComponent(b)):v==="sketchfab"?r.sketchfab("model/"+encodeURIComponent(b)):(v!=="shep-model"&&y("Models come from grab3d, sketchfab or shep-model"),r.fromSources("asset?source=shep-model&id="+encodeURIComponent(b)))}let Q=v=>new Set(Object.keys(v.props??{}));async function ie(v,b){let U=v._[0]??y("Give a model id (see search)"),V=W(v,U),q=O(v.shot),K=u().shots[q].id;r.say("Downloading "+U+"\u2026");let ge=await Y(V,U),fe=u().shots.findIndex(I=>I.id===K);if(fe<0&&y("That shot was removed while downloading"),M(K),b&&Rt(u())!=="set"){let I=await(await fetch(ge.data)).blob();await r.loadModel(new File([I],ge.slug+".glb"),r.propOf(ge))||y("The model could not be imported")}else{u().kit&&y("This scene is already built from a model kit"),r.fits(u(),ge)||y("The project is full: "+ge.name+" is too large to add"),r.edit(()=>r.withProp(u(),fe,ge));let I=u().shots[fe];(Rt(u())==="set"?!I.cast.includes(ge.slug):I.prop!==ge.slug)&&y("A set holds 8 models")}return{model:ge.slug,name:ge.name,license:ge.license}}let ce=(v,b)=>v==="sketchfab"&&!b.startsWith("sf-")?"sf-"+b:b,ye=()=>l??y("Run plan first");async function pe(v,b){let U=v?.plan??v;(!U?.shots||!U?.objects)&&y('The plan file needs "objects" and "shots"');let V=Number(b.seconds??v.seconds)||U.shots.length*4.5,q=String(b.prompt??v.prompt??U.title??"Test mode"),K=await w("test/plan",{plan:U,prompt:q,seconds:V});l={plan:K,cast:null,quality:"standard",format:v.format??"16:9"};let ge=U.shots.length-K.shots.length;return r.say("Plan ready \xB7 "+K.shots.length+" shots, "+K.objects.length+" objects"+(ge>0?" \xB7 "+ge+" shots over the limit of 20":"")),{title:K.title,objects:K.objects,shots:K.shots.map((fe,I)=>({n:I+1,...fe}))}}async function ee(v){let b=ye();return b.quality=E(v??"standard",["standard","high"],"quality"),b.quality==="high"&&!r.desktop().sketchfab&&y("High quality needs the Sketchfab API token"),r.say("Searching models for "+b.plan.objects.map(U=>U.name).join(", ")+"\u2026"),b.cast=await w("test/candidates",{objects:b.plan.objects,quality:b.quality}),Object.fromEntries(b.plan.objects.map(U=>[U.id,{object:U.name,candidates:b.cast[U.id].candidates.map(V=>({id:V.id,name:V.name,license:V.license,author:V.author,bytes:V.bytes}))}]))}function le(v,b,U){for(let[V,q]of Object.entries(U??{})){let K=v.find(I=>I.id===V||I.name.toLowerCase()===V.toLowerCase())??y("No planned object "+V),ge=[q].flat().map(String),fe=b[K.id]??y("No search results for "+K.name);if(ge[0]==="none"){fe.order=[],fe.none=!0;continue}for(let I of ge)fe.candidates.some(T=>T.id===I)||y(I+" is not a candidate for "+K.name);fe.order=ge,fe.none=!1}}function me(v,b,U){let V=v.filter(q=>!b[q.id]?.order.length&&!b[q.id]?.none&&b[q.id]?.candidates.length);V.length&&!U&&y("Pick a model for: "+V.map(q=>q.id+" ("+q.name+")").join(", ")+". Or use --auto to take the first result.");for(let q of V)b[q.id].order=b[q.id].candidates.slice(0,4).map(K=>K.id)}async function _e(v){let b=ye();b.cast||y("Run cast first"),me(b.plan.objects,b.cast,!!v.auto);let U=E(v.aspect??b.format,Gc,"aspect"),{project:V,note:q}=await r.onePrompt.build({prompt:b.plan.prompt,seconds:b.plan.seconds,format:U,quality:b.quality,voice:"af_heart"},{plan:b.plan,cast:b.cast});return R(V),l=null,r.say("Ready to review"+q),{shots:V.shots.length,seconds:Math.round(jn(V)*10)/10,models:Object.values(V.props).map(K=>K.name),note:q.replace(/^ · /,"")}}function de(){let v=u();return v.plan||y("This project was not made from a plan (run stage first)"),v.shots.map((b,U)=>({n:U+1,id:b.id,camera:b.camera,duration:b.duration,line:b.line,objects:(v.plan.shots.find(V=>V.id===b.id)?.objects??[]).map(V=>({id:V,name:v.plan.objects.find(q=>q.id===V)?.name,model:v.casting[V]?.prop??null,others:(v.casting[V]?.candidates??[]).filter(q=>ce(q.source,q.id)!==v.casting[V].prop).map(q=>q.id)}))}))}async function xe(v){let b={360:640,720:1280,1080:1920}[v.res??1080]??y("res is 360, 720 or 1080"),U=E(v.cpu??"balanced",["low","balanced","full"],"cpu");r.pause();let V=await r.runExport(b,"mp4",U);V?.path||y(c||"Export failed"),e("modal").open&&e("modal").close(),r.say("Exported \xB7 "+V.path);let q=V.probe.streams.find(K=>K.codec_type==="video");return{path:V.path,url:V.url,seconds:Number(V.probe.format.duration),bytes:Number(V.probe.format.size),width:q.width,height:q.height,audio:V.probe.streams.some(K=>K.codec_type==="audio")}}let ze={async new(v){let b=E(v.scene??"set",["set","harbor","traffic"],"scene"),U=structuredClone(r.bases()[b]);U.id=crypto.randomUUID(),U.title=(D(v)||(typeof v.title=="string"?v.title:"")||"New project").slice(0,70),U.aspect=E(v.aspect??"16:9",Gc,"aspect"),U.shots=[{...U.shots[0],id:crypto.randomUUID()}];for(let V of["plan","casting","recipe","quality","narrator"])delete U[V];l=null,R(U)},async example(v){let b=E(v._[0],["harbor","traffic","set"],"example");R(structuredClone(r.bases()[b]))},async open(v){R(v.data??await B("projects",D(v)||y("Give a project title or file")))},async preset(v){R(await B("presets",D(v)||y("Give a preset name")))},async template(v){let b=r.catalog().find(V=>V.id===v._[0]&&["template","model"].includes(V.type)&&V.path)??y("No template or model "+v._[0]+" (see catalog)");if(b.type==="template")return r.useAsset(b);let U=await fetch("library/"+b.path);U.ok||y("Missing library file: "+b.path),await r.loadModel(new File([await U.blob()],b.path.split("/").pop()))||y("The model could not be imported")},async undo(v,b){for(let U=_(v._[0]??1,"count");U>0;U--)await A(r.undo,b)},async redo(v,b){for(let U=_(v._[0]??1,"count");U>0;U--)await A(r.redo,b)},async projects(){return w("projects")},async presets(){return w("presets")},async catalog(){return{assets:r.catalog().filter(v=>["template","model"].includes(v.type)).map(v=>({id:v.id,type:v.type,name:v.name})),shotPresets:r.presets().map(([v])=>v)}},async rename(v){let b=D(v).trim().slice(0,70)||y("Give a title");r.edit(()=>u().title=b)},async save(v,b){return await r.save(),{message:b.messages.at(-1)}},async dump(){return u()},async credits(){return Vi(u())},async aspect(v){r.setAspect(E(v._[0],Gc,"aspect"))},async select(v){M(v._[0])},async"add-shot"(v){v.after!==void 0&&M(v.after);let b=E(v.camera??Zr(u())[0],Zr(u()),"camera"),U=v.line!==void 0?G("line",v.line):void 0,V=v.duration!==void 0?_(v.duration,"duration"):void 0;V!==void 0&&!(V>=.5&&V<=30)&&y("duration is 0.5 to 30"),r.insertShot(String(v.name??"New shot").slice(0,44),b);let q={...U!==void 0?{line:U}:{},...V!==void 0?{duration:V}:{}};return Object.keys(q).length&&N(void 0,q),{shot:f().selected+1}},async delete(v,b){M(v._[0]),u().shots.length===1&&y("A project keeps at least one shot"),await A(r.removeShot,b)},async move(v,b){let U=O(v._[0]),V=O(v._[1]??y("Give the new position"));M(v._[0]),U!==V&&await A(()=>r.move(V-U),b)},async duplicate(v,b){M(v._[0]),await A(()=>r.duplicate(),b)},async split(v,b){let U=O(v._[0]),V=u().shots[U];M(v._[0]),r.seek(r.startOf(U)+(v.at!==void 0?_(v.at,"at"):V.duration/2)),f().selected!==U&&y("--at is past the end of the shot"),await A(()=>r.duplicate(!0),b)},async set(v){let b=[...v._],U=b[0]&&!b[0].includes("=")?b.shift():v.shot,V=b.map(fe=>{let I=fe.indexOf("=");return I<1&&y("Write settings as key=value"),[fe.slice(0,I),fe.slice(I+1)]});V.length||y("Give at least one key=value");let q=Object.fromEntries(V.map(([fe,I])=>[fe,G(fe,I)])),K=["camera","zoom","pan","tilt","motion"],ge=["line","captions","emphasis","title","callout","calloutX","calloutY"];r.show({tab:Object.keys(q).some(fe=>K.includes(fe))?"Camera":Object.keys(q).some(fe=>ge.includes(fe))?"Captions":"Scene"}),N(U,q)},async line(v){let b=G("line",D(v,1).trim()||y("Give the new text"));r.show({section:"Script"}),N(v._[0],{line:b})},async camera(v){r.show({tab:"Camera"}),N(v.shot,{camera:G("camera",D(v))})},async"reset-camera"(v){r.show({tab:"Camera"}),N(v.shot,{pan:0,tilt:0,motion:.65,zoom:1})},async light(v){r.show({tab:"Scene"}),N(v.shot,{light:G("light",v._[0])})},async title(v){r.show({tab:"Captions"}),N(v.shot,{title:G("title",D(v))})},async callout(v){r.show({tab:"Captions"});let b={callout:G("callout",D(v))};v.x!==void 0&&(b.calloutX=_(v.x,"x")),v.y!==void 0&&(b.calloutY=_(v.y,"y")),N(v.shot,b)},async captions(v){let b=P(v._[0]);r.show({tab:"Captions"}),v.shot!==void 0?N(v.shot,{captions:b}):r.edit(()=>u().shots.forEach(U=>U.captions=b))},async"caption-style"(v){r.show({tab:"Captions"}),v.color!==void 0&&N(v.shot,{emphasis:G("emphasis",v.color)});let b=M(v.shot),{emphasis:U,captions:V}=u().shots[b];Jr({...u(),shots:u().shots.map(q=>({...q,emphasis:U,captions:V}))}),r.edit(()=>u().shots.forEach(q=>Object.assign(q,{emphasis:U,captions:V})))},async"shot-preset"(v,b){let U=M(v.shot),V=r.presets(),q=E(D(v),V.map(I=>I[0]),"preset");r.show({section:"Assets"});let[,K,ge]=V.find(I=>I[0]===q),fe=r.starter().shots[K];r.selectShot(U,r.preview(U)),await A(()=>r.updateShot(Rt(u())==="traffic"?{camera:ge,at:fe.at,travel:fe.travel,follow:fe.follow,followers:fe.followers,route:fe.route}:{camera:ge,subject:"Launch"}),b)},async sound(v){let b=P(v._[0]);r.edit(()=>u().sound=b)},async trees(v){let b=vh.indexOf(E(v._[0],vh,"trees"));r.show({tab:"Scene"}),r.edit(()=>u().trees=b)},async regen(v){let b=v.seed!==void 0?Math.floor(_(v.seed,"seed")):Math.floor(Math.random()*999999);r.edit(()=>u().seed=b)},async script(v){let b=typeof v.data=="string"?v.data:y("Give --file with one line per shot"),U=E(v.scene??Rt(u()),["set","harbor","traffic"],"scene"),V=E(v.models??(U==="set"?"grab3d":"none"),["none","grab3d","high"],"models"),q=E(v.light??(U===Rt(u())?u().shots[f().selected].light:r.bases()[U].shots[0].light),Fg,"light"),K=E(v.aspect??u().aspect,Gc,"aspect");Hc(b,structuredClone(r.bases()[U]),K,q),r.say("Staging the script\u2026"),await r.generate({type:U,script:b,format:K,lighting:q,hq:V==="high",grab:V==="grab3d"})},async search(v){let b=D(v),U=E(v.source??"grab3d",["grab3d","sketchfab","shep-model",...Ng],"source");r.say("Searching "+U+"\u2026");let V=U==="grab3d"?await r.grab3d("search?q="+encodeURIComponent(b)):U==="sketchfab"?await r.sketchfab("search?q="+encodeURIComponent(b)):await r.fromSources("search?source="+U+"&q="+encodeURIComponent(b));return r.results(U,b,V),V.slice(0,24).map(q=>({id:q.slug??q.uid??q.id,name:q.name,license:q.license,...q.author?{author:q.author}:{},...q.bytes?{bytes:q.bytes}:{}}))},async add(v){return ie(v,!1)},async use(v){return ie(v,!0)},async"remove-model"(v,b){let U=v._[0]??y("Give a model id"),V=M(v.shot),q=u(),K=q.props?.[U]?U:"sf-"+U;Rt(q)==="set"?(q.shots.slice(V).some(ge=>ge.cast.includes(K))||y(U+" is not on set from this shot on"),r.edit(()=>{for(let ge of u().shots.slice(V))ge.cast=ge.cast.filter(fe=>fe!==K),ge.focus===K&&(ge.focus="")})):(q.shots[V].prop!==K&&y("That shot does not hold "+U),r.edit(()=>delete u().shots[V].prop))},async swap(v){let[b,U]=v._;(!b||!U)&&y("swap <object or model id> <new id>");let V=u(),q=V.plan?.objects.find(I=>I.id===b||I.name.toLowerCase()===b.toLowerCase()),K=q?V.casting[q.id].prop:V.props?.[b]?b:"sf-"+b;if(q&&V.casting[q.id].candidates.find(j=>j.id===U))return await r.onePrompt.swap(q.id,U),{model:u().casting[q.id].prop};V.props?.[K]||y("No model "+b+" in this project");let ge=W(v,U),fe=await Y(ge,U);return r.fits(u(),fe)||y("That model is too large to add to this project"),r.edit(()=>{let I=u(),T=I.props[K]??y(b+" was removed while downloading");I.props={...I.props,[fe.slug]:{...r.propOf(fe),...T.meters?{meters:T.meters,spot:T.spot}:{}}};for(let j of I.shots)j.prop===K&&(j.prop=fe.slug),j.cast&&(j.cast=[...new Set(j.cast.map(te=>te===K?fe.slug:te))]),j.focus===K&&(j.focus=fe.slug);if(q&&(I.casting={...I.casting,[q.id]:{...I.casting[q.id],prop:fe.slug}}),fe.slug!==K){let{[K]:j,...te}=I.props;I.props=te}}),{model:fe.slug,name:fe.name}},async"import-glb"(v){typeof v.data!="string"&&y("Give a .glb file");let b=await(await fetch(v.data)).blob();M(v.shot),await r.loadModel(new File([b],String(v.filename??"model.glb")))||y("The model could not be imported")},async texture(v){let b=v._[0]??y("Give a texture id (see search --source polyhaven-texture)"),U=E(v.source??"polyhaven-texture",Ng,"source"),V=await r.fromSources("asset?source="+U+"&id="+encodeURIComponent(b));r.edit(()=>u().texture=r.propOf(V));let q=Rt(u())==="set"||u().kit;return{texture:V.name,...q?{}:{note:"This scene has no textured ground to show it"}}},async plan(v){return pe(v.data??y("Give --file plan.json"),v)},async cast(v){return ee(v.quality)},async pick(v){let b=ye();return b.cast||y("Run cast first"),le(b.plan.objects,b.cast,v.data??(v._.length>1?{[v._[0]]:v._.slice(1)}:y("pick <object> <model id>, or --file picks.json"))),Object.fromEntries(b.plan.objects.map(U=>[U.id,{object:U.name,picks:b.cast[U.id].none?"none":b.cast[U.id].order}]))},async stage(v){return _e(v)},async review(v){let b=de();return v._[0]==="close"?e("modal").open&&e("modal").close():await r.onePrompt.review(),b},async rewrite(v){de();let b=M(v._[0]??y("Give a shot"));return await r.onePrompt.rewrite(u().shots[b].id,D(v,1)),de()[b]},async"redo-shot"(v){de();let b=v.data??y('Give --file shot.json with "shot" and "new_objects"'),U=M(v._[0]??y("Give a shot")),V=u(),q=V.shots[U].id,K=await w("test/shot",{plan:V.plan,id:q,shot:b});if(K.objects.length){K.cast=await w("test/candidates",{objects:K.objects,quality:V.quality??"standard"});let ge=Object.fromEntries(Object.entries(b.picks??{}).map(([fe,I])=>[b.new_objects?.find(T=>T.key===fe)?.name??fe,I]));le(K.objects,K.cast,ge),me(K.objects,K.cast,!!v.auto)}return await r.onePrompt.redo(q,"",K),de()[U]},async export(v){return xe(v)},async pipeline(v){let b=v.data??y("Give --file with plan and picks"),U=async(fe,I)=>(r.say("Pipeline: "+fe+"\u2026"),I());await U("plan",()=>pe(b,v));let V=await U("cast",()=>ee(v.quality??b.quality));le(l.plan.objects,l.cast,b.picks);let q=l.plan.objects.filter(fe=>!l.cast[fe.id].order.length&&!l.cast[fe.id].none&&l.cast[fe.id].candidates.length);if(q.length&&!v.auto)return{stopped:"after cast",needPicks:q.map(fe=>fe.id),candidates:V,next:"pick, then stage"};let K=await U("stage",()=>_e(v)),ge=de();return v.export?{staged:K,export:await U("export",()=>xe(v))}:(await r.onePrompt.review(),{staged:K,review:ge})},async play(){f().playing||r.play()},async pause(){r.pause()},async seek(v){r.seek(_(v._[0],"seconds"))},async rate(v){r.show({rate:E(v._[0],[.5,1,1.5,2],"rate")})},async loop(v){P(v._[0])!==f().looping&&e("loop").click()},async tab(v){r.show({tab:E(v._[0],["Scene","Camera","Captions"],"tab")})},async section(v){r.show({section:E(v._[0],["Shots","Script","Assets"],"section")})},async view(v){let b=E(v._[0],["safe","expand","orbit","panel"],"view"),U=P(v._[1]),V={safe:()=>!e("guides").hidden,expand:()=>document.body.classList.contains("large"),orbit:()=>e("orbit").classList.contains("on"),panel:()=>!document.body.classList.contains("collapsed")}[b]();U!==V&&e(b==="panel"?U?"openPanel":"closePanel":{safe:"safe",expand:"maximize",orbit:"orbit"}[b]).click()},async"timeline-zoom"(v){let b=_(v._[0],"zoom");b>=100&&b<=400||y("zoom is 100 to 400"),r.show({zoom:b})}},H=new Set(["review","projects","presets","catalog","dump","credits"]);async function ae(v){v.messages=[],t.set(v.id,v),S();let b;try{!H.has(v.command)&&e("modal").open&&!f().exporting&&t.size===1&&e("modal").close();let U={...v.args,_:(v.args._??[]).map(String)},V=ze[v.command]??y("Unknown command: "+v.command);c="";let q=await V(U,v);await r.ready(),b={id:v.id,ok:!0,message:v.command+" done",result:q,messages:v.messages}}catch(U){console.error(U),b={id:v.id,ok:!1,message:U.name==="AbortError"?"Cancelled":U.message,messages:v.messages}}t.delete(v.id),a=!0,t.size?S():(r.hold(""),r.say((b.ok?"Done \xB7 ":"Failed \xB7 ")+p(v)+(b.ok?"":" \xB7 "+b.message))),await x(b)}return{connect(){s=new EventSource("api/test/events"),s.addEventListener("hello",b=>{i=JSON.parse(b.data).page,a=!0,x(),r.say("Test mode \xB7 waiting for commands")}),s.addEventListener("command",b=>ae(JSON.parse(b.data))),s.addEventListener("replaced",()=>{s.close(),r.say("Test mode moved to another tab")}),window.addEventListener("error",b=>d("error",b.message)),window.addEventListener("unhandledrejection",b=>d("error",String(b.reason?.message??b.reason)));let v="";setInterval(()=>{let b=f(),U=b.selected+"/"+b.playing+"/"+(b.playing?0:b.time);U!==v&&(v=U,a=!0,h())},500)},said(v){for(let b of t.values())b.messages.push(v);d("message",v)},step(v){c=v,r.say(v)},progress(v,b){c=b;let U=Math.floor(v*10);b!==this.seen&&(!b.startsWith("Rendering")||U!==this.tenth)&&(this.seen=b,this.tenth=U,d("step",b)),t.size&&r.hold(S()+" \u2014 "+b)},changed(){a=!0,d("change",u().title+" \xB7 "+u().shots.length+" shots")}}}function ua(r,e){return Ig(kS(r,e),r,e)}function kS(r,e){if(r.scene==="traffic")return zS(r,e);if(r.scene==="set")return XS(r,e);let t=new Float32Array(Math.ceil(jn(r)*e)),n=$t(r.seed+1>>>0),i=()=>n()*2-1,s=Math.PI*2,o=S=>1-Math.exp(-s*S/e),a=o(520),l=o(170),c=o(1300),f=o(240),u=0,d=0,h=0,g=0,x=0,m=0,p=0;for(let[S,y]of r.shots.entries()){m+=y.duration;let _=S===r.shots.length-1?t.length:Math.min(t.length,Math.round(m*e)),P=_-p,E=y.camera==="Below water",D=[];if(y.birds&&!E)for(let M=.4+n();M<y.duration-.3;M+=1.1+n()*2.2)D.push({t:M,f:2100+n()*1300,a:.025+n()*.035});let O=[];if(E)for(let M=.15;M<y.duration-.1;M+=.09+n()*.35)O.push({t:M,f:320+n()*520,a:.02+n()*.05});for(let M=0;M<P;M++){let A=p+M,N=A/e,F=M/e,C=i();u+=a*(C-u),d+=l*(C-d),h+=c*(C-h),g+=f*(C-g);let k=.62+.38*Math.sin(s*.27*N+Math.sin(N*.9)),G=E?d*.75:u*.2*k*(.55+y.wind*.35);if(E||(G+=(h-g)*.055*y.wind*(.6+.4*Math.sin(s*.11*N+2))),Math.abs(y.travel)>.05){x+=s*(46+Math.min(8,Math.abs(y.travel))*4)/e;let R=Math.sin(x)+.45*Math.sin(x*2)+.2*Math.sin(x*3.02);G+=R*(E?.022:.034)*(.8+.2*Math.sin(s*7*N))}for(let R of D){let W=F-R.t;W>0&&W<.16&&(G+=Math.sin(s*(R.f*W+2600*W*W))*R.a*Math.sin(Math.PI*W/.16))}for(let R of O){let W=F-R.t;W>0&&W<.08&&(G+=Math.sin(s*(R.f*W+2200*W*W))*R.a*Math.sin(Math.PI*W/.08))}S&&y.transition==="Fade"&&F<.6&&(G+=(h-d)*.3*Math.sin(Math.PI*F/.6));let w=Math.min(1,M/(e*.025),(P-1-M)/(e*.025)),B=Math.min(1,N/.35,(t.length-1-A)/(e*.5));t[A]=Math.tanh(G*1.35*Math.max(0,w)*Math.max(0,B))}p=_}return t}function zS(r,e){let t=new Float32Array(Math.ceil(jn(r)*e)),n=$t(r.seed+2>>>0),i=()=>n()*2-1,s=Math.PI*2,o=m=>1-Math.exp(-s*m/e),a=o(260),l=o(1500),c=o(3200),f=0,u=0,d=0,h=0,g=0,x=0;for(let[m,p]of r.shots.entries()){g+=p.duration;let S=m===r.shots.length-1?t.length:Math.min(t.length,Math.round(g*e)),y=S-x,_=p.camera==="Route map"||p.camera==="Overhead",P=p.at<.4,E=Math.min(1,Math.abs(p.travel)*5),D=[],O=[];if(P)for(let M=.3+n()*1.2;M<p.duration-.5;M+=1.4+n()*2.4)D.push({t:M,f:310+n()*150,a:.035+n()*.035,d:.16+n()*.22});if(p.birds&&!_)for(let M=.5+n();M<p.duration-.3;M+=1.6+n()*2.6)O.push({t:M,f:2200+n()*1100,a:.02+n()*.025});for(let M=0;M<y;M++){let A=x+M,N=A/e,F=M/e,C=i();f+=a*(C-f),u+=l*(C-u),d+=c*(C-d);let k=f*(.24+.2*E)+(u-f)*.035*(.6+.4*Math.sin(s*.13*N));h+=s*(52+E*44)/e,k+=(Math.sin(h)+.5*Math.sin(h*2.01)+.25*Math.sin(h*3))*(_?.022:.042)*(.8+.2*Math.sin(s*(9+E*8)*N)),!P&&E>0&&n()<.004&&(k+=(d-u)*.5*E);for(let B of D){let R=F-B.t;R>0&&R<B.d&&(k+=(Math.sin(s*B.f*R)+Math.sin(s*B.f*1.26*R))*B.a*Math.min(1,R*60,(B.d-R)*60))}for(let B of O){let R=F-B.t;R>0&&R<.14&&(k+=Math.sin(s*(B.f*R+2400*R*R))*B.a*Math.sin(Math.PI*R/.14))}if(p.camera==="Route map")for(let[B,R]of[[.1,660],[.32,880]]){let W=F-B;W>0&&W<.5&&(k+=Math.sin(s*R*W)*.08*Math.exp(-W*9)*Math.min(1,W*200))}m&&p.transition==="Fade"&&F<.6&&(k+=(u-f)*.3*Math.sin(Math.PI*F/.6));let G=Math.min(1,M/(e*.025),(y-1-M)/(e*.025)),w=Math.min(1,N/.35,(t.length-1-A)/(e*.5));t[A]=Math.tanh(k*1.35*Math.max(0,G)*Math.max(0,w))}x=S}return t}function VS(r,e){let t=new ArrayBuffer(44+r.length*2),n=new DataView(t),i=(s,o)=>{for(let a=0;a<o.length;a++)n.setUint8(s+a,o.charCodeAt(a))};i(0,"RIFF"),n.setUint32(4,36+r.length*2,!0),i(8,"WAVE"),i(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,e,!0),n.setUint32(28,e*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),i(36,"data"),n.setUint32(40,r.length*2,!0);for(let s=0;s<r.length;s++)n.setInt16(44+s*2,Math.max(-1,Math.min(1,r[s]))*32767,!0);return new Blob([t],{type:"audio/wav"})}var HS=[["video/mp4;codecs=avc1.640028,mp4a.40.2","MP4 (browser recording)","mp4"],["video/webm;codecs=vp9,opus","WebM VP9 (browser recording)","webm"],["video/webm","WebM (browser recording)","webm"]];function kg(r){return r?[{id:"mp4",label:"MP4 \xB7 H.264 + AAC"}]:typeof MediaRecorder>"u"?[]:HS.filter(([e])=>MediaRecorder.isTypeSupported(e)).map(([e,t,n])=>({id:e,label:t,ext:n}))}function zg(r,e,t,n){let i=document.createElement("canvas");i.width=t,i.height=n;let s=i.getContext("2d",{alpha:!1});return{out:i,compose(){s.drawImage(r,0,0,t,n),s.drawImage(e,0,0,t,n)}}}var Vg=()=>new DOMException("Export cancelled","AbortError");async function Hg(r){return r.format==="mp4"?WS(r):qS(r)}async function Wc(r,e){let t=await fetch(r,e),n=await t.json().catch(()=>({}));if(!t.ok)throw Error(n.error||"Server error "+t.status);return n}var Bg={low:{threads:.3,duty:.5},balanced:{threads:.5,duty:.85},full:{threads:1,duty:1}},GS=r=>new Promise(e=>setTimeout(e,r));async function WS({project:r,render:e,canvas:t,captions:n,width:i,height:s,fps:o,name:a,signal:l,onProgress:c,cpu:f="balanced"}){let u=Bg[f]??Bg.balanced,d=Math.max(1,Math.round(jn(r)*o)),{id:h}=await Wc("api/export",{method:"POST",body:JSON.stringify({width:i,height:s,fps:o,frames:d,name:a,sound:!!r.sound,cpu:u.threads,credits:Vi(r).join(`
`)}),signal:l});try{r.sound&&(c(0,"Synthesizing audio\u2026"),await Wc("api/export/"+h+"/audio",{method:"POST",body:VS(ua(r,48e3),48e3),signal:l}));let{out:g,compose:x}=zg(t,n,i,s);for(let m=0;m<d;m++){if(l.aborted)throw Vg();let p=performance.now();e(m/o,i,s),x();let S=await new Promise(y=>g.toBlob(y,"image/jpeg",.95));if(!S)throw Error("Could not read the rendered frame");await Wc("api/export/"+h+"/frame?n="+m,{method:"POST",body:S,signal:l}),c((m+1)/d*.97,"Rendering frame "+(m+1)+" of "+d),u.duty<1&&await GS((performance.now()-p)*(1/u.duty-1))}return c(.98,"Encoding MP4\u2026"),await Wc("api/export/"+h+"/finish",{method:"POST",signal:l})}catch(g){throw await fetch("api/export/"+h,{method:"DELETE"}).catch(()=>{}),g}}async function qS({project:r,render:e,canvas:t,captions:n,width:i,height:s,fps:o,format:a,name:l,signal:c,onProgress:f}){let{out:u,compose:d}=zg(t,n,i,s),h=jn(r);e(0,i,s),d();let g=u.captureStream(o),x,m;try{if(r.sound){x=new AudioContext,await x.resume();let E=ua(r,x.sampleRate),D=x.createBuffer(1,E.length,x.sampleRate);D.copyToChannel(E,0),m=x.createBufferSource(),m.buffer=D;let O=x.createMediaStreamDestination();m.connect(O),g.addTrack(O.stream.getAudioTracks()[0])}let p=new MediaRecorder(g,{mimeType:a,videoBitsPerSecond:1e7}),S=[];p.ondataavailable=E=>E.data.size&&S.push(E.data);let y=new Promise((E,D)=>{p.onstop=E,p.onerror=O=>D(O.error||Error("Recording failed"))});p.start(500),m?.start();let _=performance.now();await new Promise((E,D)=>{let O=()=>{if(c.aborted)return p.stop(),D(Vg());let M=(performance.now()-_)/1e3;if(M>=h)return E();e(M,i,s),d(),f(M/h,"Recording "+M.toFixed(1)+" of "+h.toFixed(1)+" s"),requestAnimationFrame(O)};O()}),p.stop(),await y;let P=a.startsWith("video/mp4")?"mp4":"webm";return{blob:new Blob(S,{type:a.split(";")[0]}),name:l+"."+P}}finally{g.getTracks().forEach(p=>p.stop()),await x?.close()}}function XS(r,e){let t=new Float32Array(Math.ceil(jn(r)*e)),n=$t(r.seed+3>>>0),i=Math.PI*2,s=1-Math.exp(-i*420/e),o=0,a=0,l=0;for(let c of r.shots){let f=Math.round(c.duration*e),u=c.light==="Moonlight",d=c.cast.some(g=>/campfire|fire|torch/.test(g)),h=[];if(!u)for(let g=.4+n();g<c.duration-.3;g+=1+n()*2)h.push({t:g,f:2e3+n()*1400,a:.03+n()*.03});for(let g=0;g<f&&l<t.length;g++,l++){let x=l/e,m=g/e,p=n()*2-1;o+=s*(p-o);let S=o*.09*(.7+.3*Math.sin(i*.13*x));u&&x*1.7%1<.45&&(S+=Math.sin(i*4100*x)*(Math.sin(i*31*x)>0?.012:0)),d&&(n()<9/e&&(a=.16+n()*.2),a*=1-Math.min(1,260/e),S+=p*a+o*.05);for(let y of h){let _=m-y.t;_>0&&_<.16&&(S+=Math.sin(i*(y.f*_+2500*_*_))*y.a*Math.sin(Math.PI*_/.16))}t[l]=Math.tanh(S*1.4*Math.min(1,x/.35,(t.length-1-l)/(e*.5)))}}return t}var YS={PanelsTopLeft:Pa,LayoutList:Tu,Layers:Ca,Plus:Nu,Library:Au,BookOpen:cu,Box:uu,Mountain:Ru,Camera:fu,ChevronDown:du,ChevronRight:hu,Sparkles:Ia,Save:Vu,Upload:$u,CloudCheck:mu,Undo2:Ju,Redo2:Bu,Video:Qu,RectangleHorizontal:Ou,Orbit:Pu,Scan:Hu,Maximize:Eu,SkipBack:qu,SkipForward:Xu,Play:Fu,Pause:Uu,Repeat2:ku,Volume2:ef,VolumeX:tf,SlidersHorizontal:Yu,PanelRightClose:Lu,PanelRightOpen:Du,Scissors:Gu,Copy:gu,Trash2:La,Minus:Cu,FoldHorizontal:Aa,AudioLines:lu,Type:Zu,Clapperboard:pu,Eye:_u,EyeOff:yu,Film:Mu,Sun:ju,Move3d:Ra,Sunset:Ku,Wind:nf,Settings2:Wu,Waves:Da,Palette:Iu,ArrowUp:au,ArrowDown:ou,RotateCcw:zu,FolderOpen:Su,Download:xu,FilePlus:vu,Image:wu,FileCode2:Ea,GripVertical:bu},$=r=>document.getElementById(r),_t=r=>'<i data-lucide="'+r+'"></i>',Qi=()=>rf({icons:YS}),it=r=>String(r).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),qi=r=>String(r).padStart(2,"0"),eu=r=>qi(Math.floor(r/60))+":"+qi(Math.floor(r%60))+"."+qi(Math.floor(r*100+.001)%100),Ph=()=>crypto.randomUUID(),ti=(r,e)=>r.map(t=>"<option "+(t===e?"selected":"")+">"+t+"</option>").join(""),Lr=(r,e)=>$(r).innerHTML=e,Ye=(r,e)=>$(r).onclick=e,Dn,gt,se,tu=[],pr="Scene",Qr="Shots",ut=0,tt=0,Ir=!1,fa=!0,ei=1,Ot,bh,Gi,wh=0,Mh,Qs=!1,Ih,Dr=[],Xi=[],Kn={},pt=()=>se.shots[tt],cn=r=>se.shots.slice(0,r).reduce((e,t)=>e+t.duration,0),da=()=>hh(se,ut),Kc=()=>Dn[Rt(se)],$s=()=>Rt(se)==="traffic",Zi=()=>Rt(se)==="set",Zc=()=>Zr(se),Zn=()=>jn(se),eo,ha="",Ji=()=>!!gt?.test;function jS(r){ha="",r&&(Ge(r,!0),clearTimeout(bh),ha=r)}function Ge(r,e){clearTimeout(bh),Gi??=$("toast"),($("modal").open?$("modal"):document.body).append(Gi),Gi.hidden=!1,Gi.textContent=ha?ha+" \u2014 "+r:r,e||eo?.said(String(r)),ha||(bh=setTimeout(()=>Gi.hidden=!0,Math.max(3e3,String(r).length*70)))}function es(r,e,t,n){let i=$("modal");i.className="",i.innerHTML="<h2>"+r+"</h2>"+e+"<div class=row><div class=push></div><button class=outline id=cancel>Cancel</button><button class=primary id=accept>"+t+"</button></div>",Ye("cancel",()=>i.close()),Ye("accept",async()=>{$("accept").disabled=!0;try{await n(),i.close()}catch(s){Ge(s.message),$("accept").disabled=!1}}),Qi(),i.showModal()}function qc(r,e){let t=$("menu"),n=r.getBoundingClientRect();t.replaceChildren();for(let[i,s]of e){let o=document.createElement("button");o.textContent=i,o.onclick=()=>{t.hidden=!0,s()},t.append(o)}t.hidden=!1,t.style.left=Math.max(5,Math.min(innerWidth-t.offsetWidth-8,n.left))+"px",t.style.top=Math.min(innerHeight-t.offsetHeight-10,n.bottom+6)+"px"}document.addEventListener("pointerdown",r=>{$("menu").contains(r.target)||($("menu").hidden=!0)});function Jc(r,e){let t=document.createElement("a");t.href=URL.createObjectURL(r),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}function Lh(){return se.title.replace(/[^\w -]/g,"").trim().slice(0,65)||"3DMaker"}var Th=()=>JSON.stringify(se,null,2);function KS(){return new Promise((r,e)=>{let t=indexedDB.open("3DMaker-Studio",1);t.onupgradeneeded=()=>t.result.createObjectStore("studio"),t.onsuccess=()=>{Ih=t.result,r()},t.onerror=()=>e(t.error)})}function Jg(r,e){return new Promise((t,n)=>{let i=Ih.transaction("studio",e?"readwrite":"readonly"),s=i.objectStore("studio"),o=e?s.put(e,r):s.get(r);i.oncomplete=()=>t(o.result),i.onabort=()=>n(i.error)})}function $g(){Ih&&($("saved").lastElementChild.textContent="Saving\u2026",Jg(Ji()?"test":"last",se).then(()=>$("saved").lastElementChild.textContent="Saved locally").catch(()=>$("saved").lastElementChild.textContent="Save to file"))}async function Qg(){if(se.id??=Ph(),$g(),gt){let r=await fetch("api/save",{method:"POST",body:Th()});if(!r.ok)throw Error("Could not save the project");Ge("Saved \xB7 "+(await r.json()).path)}else Jc(new Blob([Th()],{type:"application/json"}),Lh()+".maker")}function ex(){Dr.push([se,tt,ut]),Dr.length>45&&Dr.shift(),Xi.length=0,se={...se,shots:se.shots.map(r=>({...r}))}}function $c(r,e){r.length&&(wn(),e.push([se,tt,ut]),[se,tt,ut]=r.pop(),Dh())}function Dh(){$g(),ts(),It(),eo?.changed()}function At(r){wn(),ex(),r(),Dh()}function ni(r){Jr(r),At(()=>{se=r,tt=0,ut=0,pr="Scene",Qr="Shots"})}function tx(r){At(()=>se.aspect=r)}function Yi(r){At(()=>Object.assign(pt(),r))}var Ah=r=>{let e=se.shots[r];return cn(r)+(e.camera==="Route map"?e.duration*.8:e.title||e.callout?Math.min(1,e.duration/2):e.transition==="Fade"?e.duration*.15:.01)};function nx(r,e){tt=Math.max(0,Math.min(r,se.shots.length-1)),ut=e??cn(tt),ts(),It()}function Eh(r=!1){if(se.shots.length>=20)return Ge("This prototype supports 20 shots per project");let e=ut-cn(tt);if(r&&la(pt())&&e<pt().voice.duration+.2)return Ge("Split after the voiceover ends, or edit the caption first.");if(r&&(e<.5||pt().duration-e<.5))return Ge("Leave at least half a second on both sides of the cut.");At(()=>{let t={...pt(),id:Ph(),name:pt().name+" copy"};if(r){let n=$s()?"at":"x",i=pt()[n]+(e/pt().duration-.5)*pt().travel;t.duration=pt().duration-e,t.travel=pt().travel*t.duration/pt().duration,t[n]=i+t.travel/2,pt().duration=e,pt().travel-=t.travel,pt()[n]=i-pt().travel/2,t.transition="Cut",t.title="",delete t.voice}se.shots.splice(++tt,0,t),ut=cn(tt)})}function Yc(r){let e=tt+r;se.shots[e]&&At(()=>{let[t]=se.shots.splice(tt,1);se.shots.splice(e,0,t),tt=e,ut=cn(e)})}var Uh=(r,e)=>r==="16:9"?[e,Math.round(e*9/16)]:r==="9:16"?[Math.round(e*9/16),e]:[e,e];function Fh(){let r=$("stage").getBoundingClientRect(),[e,t]=Uh(se.aspect,1920),n=Math.min(r.width/e,r.height/t);$("frame").style.width=e*n+"px",$("frame").style.height=t*n+"px"}function rx(r,e,t,n,i){r.clearRect(0,0,n,i);let s=t*e.duration;e.title&&Dg(r,e.title,s,e.duration,e.emphasis,n,i),e.callout&&Ug(r,e.callout,e.calloutX??.5,e.calloutY??.5,s,e.emphasis,n,i);let o=e.line.trim().split(/\s+/);if(e.captions&&e.line.trim()){let a=Math.min(n*.061,i*.054);r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.font="900 "+a+"px DM,Arial";let l=[""];for(let m of o)r.measureText(l.at(-1)+m).width>n*.81&&l.at(-1)&&l.push(""),l[l.length-1]+=m+" ";let c=la(e),f=c?Pg(c,t*e.duration):Math.min(o.length-1,Math.floor(t*o.length)),u=0,d=i*.856-(l.length-1)*a*.6,h=l.find(m=>(u+=m.trim().split(" ").length,u>f)),g=l.length>2?[h]:l,x=l.length>2?u-h.trim().split(" ").length:0;g.length===1&&(d=i*.856);for(let m of g){let p=m.trim().split(" "),S=Math.min(1,.86*n/r.measureText(m.trim()).width);r.save(),r.translate(n*.5,d),r.scale(S,1);let y=-r.measureText(m.trim()).width*.5;for(let _ of p){let P=r.measureText(_).width,E=x===f;r.shadowColor="#000b",r.shadowBlur=a*.16,r.shadowOffsetY=a*.055,r.lineWidth=a*.117,r.strokeStyle="#13151c",r.strokeText(_,y+P/2,0),r.shadowColor="transparent",r.fillStyle=E?e.emphasis:"white",r.fillText(_,y+P/2,0),y+=P+r.measureText(" ").width,x++}r.restore(),d+=a*1.18}}e.transition==="Fade"&&t<.14&&(r.fillStyle="rgba(7,9,14,"+(1-t/.14)+")",r.fillRect(0,0,n,i))}function ix(r,e,t){let{shot:n,progress:i}=hh(se,r);Ot.draw(n,i,r,e,t);let s=$("subtitles");(s.width!==e||s.height!==t)&&(s.width=e,s.height=t),rx(s.getContext("2d"),n,i,e,t)}function It(){if(!Ot||Qs)return;let r=$("frame"),e=Math.min(2,window.devicePixelRatio*1.25,1500/Math.max(r.clientWidth,r.clientHeight));ix(ut,Math.max(2,Math.round(r.clientWidth*e)),Math.max(2,Math.round(r.clientHeight*e))),ZS()}function ZS(){$("now").textContent=eu(ut);let r=$("needle");if(r&&(r.style.left="min(calc(100% - 2px),"+100*ut/Zn()+"%)"),Ir&&r){let e=$("scroller"),t=ut/Zn()*$("strip").clientWidth;(t>e.scrollLeft+e.clientWidth||t<e.scrollLeft)&&(e.scrollLeft=t-20)}}function _a(r,e,t){let n={...r,light:t||r.light},{id:i,name:s,line:o,title:a,callout:l,calloutX:c,calloutY:f,captions:u,emphasis:d,transition:h,duration:g,...x}=n,m=JSON.stringify([x,Rt(se),se.seed,se.trees,se.model?.name,e]);return Kn[m]||(Ot.draw(n,.5,e+1,224,126),Kn[m]=$("view").toDataURL("image/jpeg",.86)),Kn[m]}var Hi,$r;function sx(){$r&&($r.stop(),$r=null)}function Gg(){if(sx(),!se.sound||!Ir||Ji())return;Hi??=new AudioContext,Hi.resume();let r=ua(se,Hi.sampleRate),e=Hi.createBuffer(1,r.length,Hi.sampleRate);e.copyToChannel(r,0),$r=Hi.createBufferSource(),$r.buffer=e,$r.playbackRate.value=ei,$r.connect(Hi.destination),$r.start(0,ut)}function wn(){Ir=!1,cancelAnimationFrame(wh),sx(),Lr("play",_t("play")),Qi()}function Ch(){if(Ir){wn();return}ut>=Zn()&&(ut=0),Ir=!0,Lr("play",_t("pause")),Qi(),Mh=performance.now()-ut*1e3/ei,Gg();let r=-1;function e(t){ut=Math.max(0,(t-Mh)*ei/1e3),ut>=Zn()&&(fa?(ut=ut%Zn(),Mh=t-ut*1e3/ei,Gg()):(ut=Zn(),wn()));let n=da().index;tt!==n&&(tt=n,ts());let i=Math.floor(ut*24);(i!==r||!Ir)&&(r=i,It()),Ir&&(wh=requestAnimationFrame(e))}wh=requestAnimationFrame(e)}function Js(r,e=!1){wn(),ut=Math.max(0,Math.min(Zn(),r));let t=da().index;(t!==tt||e)&&(tt=t,ts()),It()}var ox={harbor:[["Harbor launch",1,"Tracking"],["Island beacon",3,"Beacon"],["Water cutaway",2,"Below water"],["Pine channel",0,"Wide"]],set:[],traffic:[["Stuck in the jam",0,"Tracking"],["The turn-off",2,"Roadside"],["Route map",3,"Route map"],["Arrival",6,"Destination"]]};function JS(){Lr("sections",["Shots","Script","Assets"].map((r,e)=>'<button data-section="'+r+'" class="'+(Qr===r?"on":"")+'">'+_t(["clapperboard","book-open","layers"][e])+r+"</button>").join("")),$("sections").querySelectorAll("button").forEach(r=>r.onclick=()=>{Qr=r.dataset.section,Un(),It()})}function Wg(r,e){let t=tu.filter(n=>n.type===r);return t.length?"<div class=headerline><strong>"+e+"</strong></div>"+t.map(n=>'<button class=asset data-library="'+it(n.id)+'">'+(n.preview?'<img alt="" src="library/'+it(n.preview)+'">':_t("film"))+it(n.name)+"</button>").join(""):""}async function ax(r){let e=await fetch("library/"+r.path);if(!e.ok)throw Error("Missing library file: "+r.path);r.type==="model"?wa(new File([await e.blob()],r.path.split("/").pop())):ni(await e.json())}var Nh=Zs[0],Oh=yh[0];function $S(){let r=pt(),e=la(r),t=r.voice?e?e.name+" \xB7 "+e.duration.toFixed(1)+" s \xB7 "+(e.synced?"word timing from the audio":"estimated word timing, generate again to retry"):"The caption changed, so the old voice is muted. Generate it again.":"No voiceover yet.";e&&e.duration+.2>r.duration+.01&&(t+=" \xB7 The shot is too short and cuts the voice off.");let n=gt?.voice?"<label class=row>Voice<select id=voiceName>"+ti(Zs,Nh)+"</select></label><label class=row>Tone<select id=voiceStyle>"+ti(yh,Oh)+"</select></label><div class=row><button class=outline id=voiceOne>This shot</button><button class=outline id=voiceAll>All shots</button></div><p class=hint>EasyVoice speaks the caption text; Groq listens to the audio to time each word.</p>":"<p class=hint>"+(gt?"Import your EasyVoice key to generate voice.":"Generating voice needs the desktop app. Saved voiceovers still play here.")+"</p>";return"<div class=block><h3>"+_t("audio-lines")+"Voiceover</h3><p class=hint>"+it(t)+"</p>"+n+(gt?'<button class="outline wide" id=voiceKey>Import EasyVoice key</button>':"")+"</div>"}var QS={groq:{name:"Groq",hint:"gsk_\u2026",use:"writes scripts and times the spoken words"},easyvoice:{name:"EasyVoice",hint:"ev_\u2026",use:"speaks the captions"},sketchfab:{name:"Sketchfab",hint:"API token from sketchfab.com/settings/password",use:"downloads the high-quality models",word:"API token"}};async function Bh(r,e){let t=await fetch("api/key",{method:"POST",body:JSON.stringify({provider:r,key:e})}),n=await t.json();if(!t.ok)throw Error(n.error||"Could not save the key");Object.assign(gt,n)}function pa(r){let e=QS[r],t={imported:"A key imported here is in use.",environment:"Using the key from your environment variables. A key imported here replaces it.",none:"No key yet."}[gt.keys?.[r]]??"";es(e.name+" "+(e.word??"API key"),"<p>"+e.name+" "+e.use+". "+t+'</p><label>Paste it here<input id=apiKey type=password autocomplete=off spellcheck=false placeholder="'+e.hint+'"></label><p>Saved on this computer only. It is not stored in projects or shown again. Saving an empty box removes the imported key.</p>',"Save key",async()=>{await Bh(r,$("apiKey").value),ts(),It(),Ge(gt.keys[r]==="imported"?e.name+" key saved":"Imported key removed")})}function eb(){$("voiceKey")&&Ye("voiceKey",()=>pa("easyvoice")),$("voiceName")&&($("voiceName").onchange=r=>Nh=r.target.value,$("voiceStyle").onchange=r=>Oh=r.target.value,Ye("voiceOne",()=>Rh([tt])),Ye("voiceAll",()=>Rh(se.shots.map((r,e)=>e))))}async function Rh(r){if(wn(),Ji())return Ge("Test mode: voice is off");let e=r.filter(a=>se.shots[a].line.trim());if(!e.length)return Ge("There is no caption text to voice");let t=new AbortController,n=$("modal"),i=[],s="";n.innerHTML='<h2>Generating voiceover</h2><progress id=voiceBar max="'+e.length+'" value=0 style="width:100%"></progress><p id=voiceStatus></p><div class=row><div class=push></div><button class=outline id=cancel>Stop</button></div>',Ye("cancel",()=>t.abort()),n.oncancel=a=>a.preventDefault(),n.showModal();try{for(let a of e){$("voiceStatus").textContent="Shot "+(i.length+1)+" of "+e.length+" \xB7 rate limits can add a short wait";let l=await fetch("api/voice",{method:"POST",signal:t.signal,body:JSON.stringify({text:se.shots[a].line.trim(),voice:Nh,direction:Oh})}),c=await l.json();if(!l.ok)throw Error(c.error||"Voice generation failed");i.push({i:a,data:c}),$("voiceBar").value=i.length}}catch(a){s=a.name==="AbortError"?"Stopped":a.message}n.oncancel=null,n.close(),i.length&&At(()=>{let a={...se.clips};for(let{i:l,data:c}of i){let f=se.shots[l];f.voice={clip:c.id,text:c.text,name:c.voice,direction:c.direction,duration:c.duration,words:c.words,synced:c.synced},a[c.id]=c.audio,f.duration=Math.max(f.duration,Math.min(30,Math.ceil((c.duration+.2+.3)*10)/10))}se.clips=Object.fromEntries(se.shots.filter(l=>l.voice).map(l=>[l.voice.clip,a[l.voice.clip]])),se.sound=!0,ut=cn(tt)});let o=i.find(a=>!a.data.synced);Ge(s?i.length+" of "+e.length+" voiced \xB7 "+s:o?"Voiced, but word timing is estimated"+(o.data.warning?" \xB7 "+o.data.warning:""):"Voiceover added to "+i.length+" shot"+(i.length>1?"s":""))}var ma="",ga=null;function tb(){if(!gt)return"";let r=(ga??[]).map(e=>'<div class=grab><img alt="" loading=lazy src="api/grab3d/thumb/'+it(e.slug)+'"><span><strong>'+it(e.name)+"</strong><small>"+it(e.license)+" \xB7 "+(e.bytes/1048576).toFixed(1)+" MB"+(e.ai?" \xB7 AI-assisted":"")+'</small><span><button class=outline data-grab="'+it(e.slug)+'" data-use=prop title="Place beside the subject in this shot">Add prop</button><button class=outline data-grab="'+it(e.slug)+'" data-use=subject title="Replace the subject of this shot">Use</button></span></span></div>').join("");return'<div class=headerline><strong>Grab3D library</strong></div><form id=grabForm class=grabsearch><input id=grabQuery aria-label="Search Grab3D" maxlength=60 placeholder="barrel, crate, dog\u2026" value="'+it(ma)+'"><button class=outline>Search</button></form>'+r+(ga&&!ga.length?"<p class=hint>No matching models.</p>":"")+"<p class=hint>Free CC0 models from grab3d.com. A library of existing models, not a generator.</p>"}async function va(r,e){let t=await fetch("api/grab3d/"+r,e),n=await t.json().catch(()=>({}));if(!t.ok)throw Error(n.error||"Grab3D request failed");return n}var kh=75e6,lx=r=>[...Object.values(r.props??{}).map(e=>e.data),...Object.values(r.clips??{}),r.texture?.data,r.model?.data].reduce((e,t)=>e+(t?.length??0),0),ri=r=>({name:r.name,data:r.data,license:r.license,source:r.page,...r.author?{author:r.author,licenseUrl:r.licenseUrl??""}:{}});function cx(r){let e=new Set([...r.shots.flatMap(t=>[t.prop,...t.cast??[]]),...Object.values(r.kit??{}).map(t=>t?.id)]);r.props=Object.fromEntries(Object.entries(r.props??{}).filter(([t])=>e.has(t)))}var zh=(r,e)=>!!r.props?.[e.slug]||lx(r)+e.data.length<=kh;function ba(r,e,t){if(cx(r),!zh(r,t))return Ge("The project is full: "+t.name+" is too large to add");if(r.props={...r.props,[t.slug]:ri(t)},r.scene!=="set"){r.shots[e].prop=t.slug;return}let n=r.shots[e].cast.includes(t.slug);if(!n&&r.shots[e].cast.length>=8)return Ge("A set holds 8 models");for(let[i,s]of r.shots.slice(e).entries())!s.cast.includes(t.slug)&&s.cast.length<8&&(s.cast=[...s.cast,t.slug]),i||(s.focus=t.slug,s.enter=!n)}function nb(){$("grabForm")&&($("grabForm").onsubmit=async r=>{if(r.preventDefault(),ma=$("grabQuery").value.trim(),!!ma){Ge("Searching Grab3D\u2026");try{ga=await va("search?q="+encodeURIComponent(ma)),Un(),It()}catch(e){Ge(e.message)}}},$("side").querySelectorAll("[data-grab]").forEach(r=>r.onclick=async()=>{r.disabled=!0;try{let e=tt,t=await va("model/"+r.dataset.grab);if(r.dataset.use==="subject"&&!Zi()){let n=await(await fetch(t.data)).blob();wa(new File([n],t.slug+".glb"),ri(t))}else At(()=>ba(se,e,t))}catch(e){Ge(e.message),r.disabled=!1}}))}var rb={"shep-model":"3d.shep.bot models","shep-texture":"3d.shep.bot textures","grab3d-texture":"Grab3D textures"},Wi="shep-model",Qc="",ji=null;function ib(){if(!gt)return"";let r=Wi!=="shep-model",e=(ji??[]).map((t,n)=>"<div class=grab>"+(t.thumb?'<img alt="" loading=lazy src="api/sources/thumb/'+t.thumb+'">':"")+"<span><strong>"+it(t.name)+"</strong><small>"+it(t.license)+" \xB7 "+it(t.provider)+'</small><span><button class=outline data-source="'+n+'">'+(r?"Use on ground":"Add to shot")+"</button></span></span></div>").join("");return'<div class=headerline><strong>More sources</strong></div><form id=sourceForm class=grabsearch><select id=sourceKind aria-label="Source">'+Object.entries(rb).map(([t,n])=>"<option value="+t+(t===Wi?" selected":"")+">"+n+"</option>").join("")+'</select><input id=sourceQuery aria-label="Search sources" maxlength=60 placeholder="rowboat, grass\u2026" value="'+it(Qc)+'"><button class=outline>Search</button></form>'+e+(ji&&!ji.length?"<p class=hint>Nothing found.</p>":"")+"<p class=hint>Licences differ per asset; check before publishing. Ground textures show in model sets and library-model harbors.</p>"}async function $i(r){let e=await fetch("api/sources/"+r),t=await e.json().catch(()=>({}));if(!e.ok)throw Error(t.error||"Source request failed");return t}function sb(){$("sourceForm")&&($("sourceKind").onchange=()=>{Wi=$("sourceKind").value,ji=null,Un(),It()},$("sourceForm").onsubmit=async r=>{r.preventDefault(),Qc=$("sourceQuery").value.trim(),Ge("Searching\u2026");try{ji=await $i("search?source="+Wi+"&q="+encodeURIComponent(Qc)),Un(),It()}catch(e){Ge(e.message)}},$("side").querySelectorAll("[data-source]").forEach(r=>r.onclick=async()=>{r.disabled=!0;try{let e=tt,t=ji[r.dataset.source],n=await $i("asset?source="+Wi+"&id="+encodeURIComponent(t.id));Wi!=="shep-model"?(!Zi()&&!se.kit&&Ge("Saved. This scene has no textured ground to show it."),At(()=>se.texture={name:n.name,data:n.data,license:n.license,source:n.page})):se.kit?Ge("This scene is already built from a model kit"):At(()=>ba(se,e,n))}catch(e){Ge(e.message),r.disabled=!1}}))}var ln=!1,xa="model",ya="",Ki=null;async function Ma(r,e){let t=await fetch("api/sketchfab/"+r,e),n=await t.json().catch(()=>({}));if(!t.ok)throw Error(n.error||"Sketchfab request failed");return n}var ob=()=>gt?"<label class=row>High quality assets<input type=checkbox id=hqMode"+(ln?" checked":"")+"></label>":"";function ab(){let r=xa==="texture",e=(Ki??[]).map((t,n)=>'<div class=grab><img alt="" loading=lazy src="'+(r?"api/sources/thumb/"+t.thumb:"api/sketchfab/thumb/"+t.uid)+'"><span><strong>'+it(t.name)+"</strong><small>"+it((t.author?t.author+" \xB7 ":"")+t.license)+(r?"":" \xB7 "+(t.bytes/1048576).toFixed(1)+" MB"+(t.resolution?" \xB7 "+t.resolution+" px":""))+"</small><span>"+(r?'<button class=outline data-hq="'+n+'">Use on ground</button>':'<button class=outline data-hq="'+n+'" data-use=prop title="Place beside the subject in this shot">Add prop</button><button class=outline data-hq="'+n+'" data-use=subject title="Replace the subject of this shot">Use</button>')+"</span></span></div>").join("");return"<div class=headerline><strong>High quality</strong></div>"+(gt.sketchfab?"":'<button class="outline wide" id=hqToken>Add Sketchfab API token</button>')+'<form id=hqForm class=grabsearch><select id=hqKind aria-label="Asset type"><option value=model'+(r?"":" selected")+">Sketchfab models</option><option value=texture"+(r?" selected":"")+'>Poly Haven 4K textures</option></select><input id=hqQuery aria-label="Search high quality assets" maxlength=60 placeholder="'+(r?"grass, sand, snow\u2026":"barrel, tent, dog\u2026")+'" value="'+it(ya)+'"><button class=outline>Search</button></form>'+e+(Ki&&!Ki.length?"<p class=hint>Nothing found.</p>":"")+"<p class=hint>Downloadable models are provided by Sketchfab (CC0 and CC Attribution only). Textures are CC0, powered by Poly Haven. Authors are listed under Asset credits in the project menu.</p>"}function lb(){$("hqMode")&&($("hqMode").onchange=r=>{ln=r.target.checked,Un(),It()}),$("hqToken")&&Ye("hqToken",()=>pa("sketchfab")),$("hqForm")&&($("hqKind").onchange=()=>{xa=$("hqKind").value,Ki=null,Un(),It()},$("hqForm").onsubmit=async r=>{r.preventDefault(),ya=$("hqQuery").value.trim(),Ge("Searching\u2026");try{Ki=xa==="texture"?await $i("search?source=polyhaven-texture&q="+encodeURIComponent(ya)):await Ma("search?q="+encodeURIComponent(ya)),Un(),It()}catch(e){Ge(e.message)}},$("side").querySelectorAll("[data-hq]").forEach(r=>r.onclick=async()=>{r.disabled=!0;try{let e=tt,t=Ki[r.dataset.hq];if(Ge("Downloading "+t.name+"\u2026"),xa==="texture"){let n=await $i("asset?source=polyhaven-texture&id="+encodeURIComponent(t.id));!Zi()&&!se.kit&&Ge("Saved. This scene has no textured ground to show it."),At(()=>se.texture=ri(n))}else{let n=await Ma("model/"+t.uid);if(r.dataset.use==="subject"&&!Zi()){let i=await(await fetch(n.data)).blob();wa(new File([i],n.slug+".glb"),ri(n))}else se.kit?Ge("This scene is already built from a model kit"):At(()=>ba(se,e,n))}}catch(e){Ge(e.message),r.disabled=!1}}))}function cb(){let r=Vi(se).join(`
`);es("Asset credits",'<p>CC Attribution assets must be credited wherever the video is shown. MP4 export writes this list beside the video.</p><textarea rows=10 readonly id=creditText aria-label="Asset credits">'+it(r||"No downloaded assets are used in this project.")+"</textarea>","Copy",async()=>navigator.clipboard.writeText(r))}function Un(){JS();let r=se.shots;if(Qr==="Shots")Lr("side","<div class=headerline><strong>Storyboard</strong><span class=count>"+r.length+'</span><div class=push></div><button id=add class=add aria-label="Add shot" title="Add shot">'+_t("plus")+"</button></div>"+r.map((e,t)=>'<button class="shot '+(t===tt?"active":"")+'" data-index="'+t+'" draggable=true><span class=pic><img alt="" src="'+_a(e,t)+'"><b>'+qi(t+1)+"</b></span><span class=summary><strong>"+it(e.name)+"</strong><span>"+e.duration.toFixed(1)+"s &nbsp;\xB7&nbsp; "+it(e.camera)+"</span></span></button>").join("")+'<div class="row" style="justify-content:center"><button id=up title="Move shot up" aria-label="Move shot up">'+_t("arrow-up")+'</button><button id=down title="Move shot down" aria-label="Move shot down">'+_t("arrow-down")+"</button></div>"),Ye("add",hb),Ye("up",()=>Yc(-1)),Ye("down",()=>Yc(1)),$("side").querySelectorAll(".shot").forEach(e=>{let t=Number(e.dataset.index);e.onclick=()=>{wn(),nx(t,Ah(t))},e.ondragstart=n=>n.dataTransfer.setData("text/plain",String(t)),e.ondragover=n=>n.preventDefault(),e.ondrop=n=>{n.preventDefault();let i=Number(n.dataTransfer.getData("text/plain"));Number.isInteger(i)&&r[i]&&(tt=i,Yc(t-i))}}),Ir&&$("side").querySelector(".active")?.scrollIntoView({block:"nearest"});else if(Qr==="Script")Lr("side","<div class=headerline><strong>Screenplay</strong></div>"+r.map((e,t)=>"<label class=slider>"+qi(t+1)+" &nbsp; "+it(e.name)+'<textarea rows=3 data-i="'+t+'">'+it(e.line)+"</textarea></label>").join("")+"<p class=hint>Each line is linked to a caption clip.</p>"+(gt?.voice?'<button class="outline wide" id=voiceScript>'+_t("audio-lines")+"Voice all shots</button>":"")),$("voiceScript")&&Ye("voiceScript",()=>Rh(se.shots.map((e,t)=>t))),$("side").querySelectorAll("textarea").forEach(e=>e.onchange=()=>At(()=>se.shots[Number(e.dataset.i)].line=e.value.slice(0,220)));else{let e=ox[Rt(se)];Lr("side",'<div class=headerline><strong>Project library</strong></div><button class="outline wide" id=loadAsset>'+_t("upload")+"Import GLB</button>"+e.map(([t,n],i)=>'<button class=asset data-asset="'+i+'"><img alt="" src="'+_a({...Kc().shots[n],light:pt().light},i)+'">'+t+"</button>").join("")+(se.model?"<button class=asset id=custom>"+_t("box")+it(se.model.name)+"</button>":"")+Wg("template","Templates")+Wg("model","Saved models")+ob()+(ln?ab():tb()+ib())+"<p class=hint>Shot presets restage the current shot. A template replaces the sequence (undo restores it). "+(Zi()?"Grab3D models join the set from this shot on.":"Models travel along the "+($s()?"road route":"boat path")+".")+"</p>"),Ye("loadAsset",()=>$("glb").click()),nb(),sb(),lb(),$("side").querySelectorAll("[data-library]").forEach(t=>t.onclick=()=>ax(tu.find(n=>n.id===t.dataset.library)).catch(n=>Ge(n.message))),$("custom")&&Ye("custom",()=>Yi({subject:"Imported",camera:$s()?"Tracking":"Wide"})),$("side").querySelectorAll("[data-asset]").forEach(t=>t.onclick=()=>{let[,n,i]=e[t.dataset.asset],s=Kc().shots[n];Yi($s()?{camera:i,at:s.at,travel:s.travel,follow:s.follow,followers:s.followers,route:s.route}:{camera:i,subject:"Launch"})})}Qi()}function Vh(){let r=pt(),e=u=>' data-key="'+u+'"',t=(u,d)=>"<label class=row>"+u+d+"</label>",n=(u,d)=>t(d,"<input type=checkbox "+e(u)+(r[u]?" checked":"")+">"),i=(u,d)=>t(d,'<input type=color value="'+r[u]+'"'+e(u)+">"),s=(u,d,h)=>t(d,"<select"+e(u)+">"+ti(h,r[u])+"</select>"),o=(u,d,h,g,x,m="")=>"<label class=slider><span>"+d+"<output>"+(r[u]??.5)+m+"</output></span><input type=range "+e(u)+' data-suffix="'+m+'" min="'+h+'" max="'+g+'" step="'+x+'" value="'+(r[u]??.5)+'"></label>',a=(u,d)=>"<div class=block><h3>"+u+"</h3>"+d+"</div>";Lr("tabs",["Scene","Camera","Captions"].map(u=>'<button class="'+(u===pr?"on":"")+'">'+u+"</button>").join(""));for(let u of $("tabs").children)u.onclick=()=>{pr=u.textContent,Vh(),It()};let l=a("Shot "+qi(tt+1)+"<div class=push></div>",'<input aria-label="Shot name" maxlength=44 value="'+it(r.name)+'" data-key=name>'+t("Duration (s)",'<input type=number data-key=duration min=.5 max=30 step=.5 value="'+r.duration+'">')+s("transition","Transition",["Cut","Fade"])),c=l,f=t("Pines","<select id=trees>"+ti(["Bare","Sparse","Natural","Dense"],["Bare","Sparse","Natural","Dense"][se.trees])+"</select>");pr==="Scene"?(c+=a(_t("sun")+"Sky & lighting","<div class=lights>"+["Daylight","Sunset","Moonlight"].map(u=>'<button class="swatch '+(u===r.light?"on":"")+'" data-light="'+u+'"><img alt="" src="'+_a({...Kc().shots[0],color:r.color},0,u)+'">'+u+"</button>").join("")+"</div>"+o("brightness","Exposure",.15,2,.05,"\xD7")),Zi()?(c+=a(_t("box")+"On set",r.cast.map(u=>'<button class="outline wide" data-off="'+it(u)+'" title="Remove from this and later shots">'+it(se.props[u].name)+" \u2715</button>").join("")||"<p class=hint>No models yet. Add them under Assets.</p>"),c+=a(_t("mountain")+"Environment",n("birds","Fireflies at night")+f+'<button class="outline wide" id=regen>'+_t("rotate-ccw")+"Regrow forest</button>")):$s()?(c+=a(_t("box")+"Hero vehicle",s("subject","Model",se.model?[...Vc,"Imported"]:Vc)+(r.subject!=="Imported"?i("color","Paint"):"")+o("at","Position on route",0,1,.01)+o("travel","Distance this shot",-.5,.5,.01)),c+=a(_t("move-3d")+"Traffic & route",o("followers","Cars queued behind",0,14,1)+n("follow","They follow the turn-off")+n("oncoming","Oncoming traffic")+n("route","Highlight route")+i("routeColor","Route color")),c+=a(_t("mountain")+"Environment",n("birds","Birds")+f+'<button class="outline wide" id=regen>'+_t("rotate-ccw")+"Generate new map</button>")):(c+=a(_t("box")+"Subject",s("subject","Model",se.model?["Launch","Imported"]:["Launch"])+(r.subject==="Launch"?i("color","Hull paint")+n("actor","Pilot"):"")+o("travel","Travel distance",-6,6,.1," m")+o("yaw","Rotation",-180,180,1,"\xB0")+o("x","Position X",-4,4,.05)+o("z","Position Z",-3,4,.05)),c+=a(_t("mountain")+"Environment",n("birds","Birds")+n("wake",r.camera==="Below water"?"Flow arrows":"Wake")+o("wind","Wind",0,3,.1)+f+'<button class="outline wide" id=regen>'+_t("rotate-ccw")+"Rebuild shoreline</button>"))):pr==="Camera"?c+=a(_t("video")+"Framing",s("camera","Angle",Zc())+o("zoom","Zoom",.5,2,.01,"\xD7")+o("pan","Orbit",-180,180,1,"\xB0")+o("tilt","Camera height",-2,4,.05," m"))+a("Movement",o("motion","Dolly in / out",-2,2,.05)+'<p class=hint>Positive values push in. Negative values pull back.</p><button id=neutral class="outline wide">Reset camera</button>'):c+=a(_t("type")+"Animated text",n("captions","Show captions")+'<textarea rows=4 aria-label="Caption" maxlength=220 data-key=line>'+it(r.line)+"</textarea>"+i("emphasis","Active word")+'<p class=hint>Word timing follows the length of the shot.</p><button id=all class="outline wide">Apply style to all shots</button>')+$S()+a(_t("clapperboard")+"Overlays",'<label>Title card<input data-key=title maxlength=60 placeholder="Intro title" value="'+it(r.title||"")+'"></label><label class=slider>Callout label<input data-key=callout maxlength=40 placeholder="Explain something" value="'+it(r.callout||"")+'"></label>'+(r.callout?o("calloutX","Arrow tip across",0,1,.01)+o("calloutY","Arrow tip down",0,1,.01):"")),pr==="Scene"&&r.prop&&(c=l+"<div class=block><h3>"+_t("box")+"Prop</h3><p class=hint>"+it(se.props[r.prop].name)+'</p><button class="outline wide" id=dropProp>Remove from shot</button></div>'+c.slice(l.length)),$("properties").innerHTML=c,$("dropProp")&&Ye("dropProp",()=>At(()=>delete pt().prop)),$("properties").querySelectorAll("[data-off]").forEach(u=>u.onclick=()=>At(()=>{for(let d of se.shots.slice(tt))d.cast=d.cast.filter(h=>h!==u.dataset.off),d.focus===u.dataset.off&&(d.focus="")})),$("properties").querySelectorAll("[data-key]").forEach(u=>{let d=u.dataset.key,h=()=>u.type==="checkbox"?u.checked:["number","range"].includes(u.type)?Number(u.value):u.value;["range","color"].includes(u.type)&&(u.oninput=()=>{wn(),u.type==="range"&&(u.parentElement.querySelector("output").textContent=u.value+u.dataset.suffix);let g={...r,[d]:h()};Ot.draw(g,da().progress,ut,$("view").width,$("view").height),rx($("subtitles").getContext("2d"),g,da().progress,$("view").width,$("view").height)}),u.onchange=()=>{if(!u.checkValidity()||!u.value.trim()&&d==="name")return u.value=r[d],Ge("Enter a valid value");let g=h();if(d==="duration"){let x=da().progress;At(()=>{pt().duration=g,ut=cn(tt)+x*g})}else Yi({[d]:g})}}),$("properties").querySelectorAll("[data-light]").forEach(u=>u.onclick=()=>Yi({light:u.dataset.light})),eb(),$("all")&&Ye("all",()=>At(()=>se.shots.forEach(u=>{u.emphasis=r.emphasis,u.captions=r.captions}))),$("neutral")&&Ye("neutral",()=>Yi({pan:0,tilt:0,motion:.65,zoom:1})),$("trees")&&($("trees").onchange=u=>At(()=>se.trees=u.target.selectedIndex)),$("regen")&&Ye("regen",()=>At(()=>se.seed=Math.floor(Math.random()*999999))),Qi()}var Xc=[62,39,41],qg,Xg;function ub(){let r=JSON.stringify([se.shots.map(e=>[e.voice?.clip,e.line]),Rt(se),se.seed,se.shots.map(e=>[e.camera,e.duration,e.travel,e.wind,e.birds,e.transition,e.at])]);return r!==qg&&(qg=r,Xg=ua(se,8e3)),Xg}function Sa(){let r=$("strip");r.style.width=$("scale").value+"%";let e=[["film","Video","#a38bff","videoTrack"],["type","Captions","#cba5ff","textTrack"],["audio-lines","Audio","#55c4b1","audioTrack"]],t=se.shots.some(d=>d.captions);Lr("labels","<div class=ruler></div>"+e.map(([d,h,g,x],m)=>'<div class=row style="height:'+Xc[m]+"px;--hue:"+g+'">'+_t(d)+h+(m?'<button id="'+x+'" title="Toggle '+h+'">'+_t(m===1?t?"eye":"eye-off":se.sound?"volume-2":"volume-x")+"</button>":"")+"</div>").join("")),Ye("textTrack",()=>At(()=>se.shots.forEach(d=>d.captions=!t))),Ye("audioTrack",()=>At(()=>se.sound=!se.sound));let n=Zn(),i=n/Number($("scale").value)*100,s=[.25,.5,1,2,4,5,10,15,30,60,120].find(d=>i/d<Math.max(3,$("scroller").clientWidth/76))||120,o="";for(let d=0;d<n;d+=s/4){let h=d/n*100+"%";o+='<i class=tick style="left:'+h+'"></i>',d%s===0&&(o+='<span style="left:calc('+h+' + 5px)">'+eu(d).slice(0,s<1?8:5)+"</span>")}let a=(d,h,g)=>'<div class="lane '+d+'" style="height:'+g+'px">'+se.shots.map((x,m)=>{let p="width:calc("+x.duration/n*100+"% - 2px);";return h(x,m,p)}).join("")+"</div>",l=a("",(d,h,g)=>'<button aria-label="Jump to '+it(d.name)+'" class="film '+(h===tt?"current":"")+'" data-idx="'+h+'" style="'+g+"background-image:url("+_a(d,h)+')"><b>'+qi(h+1)+" &nbsp; "+it(d.name)+"</b></button>",Xc[0]),c=a(t?"":"dim",(d,h,g)=>'<button class=word data-idx="'+h+'" style="'+g+'">'+(d.captions?it(d.line):"Hidden")+"</button>",Xc[1]),f=ub(),u=a(se.sound?"":"dim",(d,h,g)=>{let x=Math.ceil(d.duration*22),m=Math.round(cn(h)*8e3),p=Math.round(d.duration*8e3)/x,S="";for(let y=0;y<x;y++){let _=0;for(let E=Math.floor(m+y*p);E<m+(y+1)*p&&E<f.length;E++)_=Math.max(_,Math.abs(f[E]));let P=Math.min(14,.5+_*70);S+="M"+(y*2+1)+" "+(16-P)+"v"+P*2}return'<div class=sound style="'+g+'height:calc(100% - 6px)"><svg viewBox="0 0 '+x*2+' 32" preserveAspectRatio="none"><path d="'+S+'"/></svg></div>'},Xc[2]);r.innerHTML="<div class=ruler>"+o+"</div>"+l+c+u+"<div id=needle></div>",Qi()}function fb(){if(!se.model||se.model===Ot.activeModel)return;let r=Ot;r.activeModel=se.model,r.ready=fetch(se.model.data).then(e=>e.arrayBuffer()).then(e=>r.load(e)).then(()=>{if(Ot===r){for(let e of Object.keys(Kn))delete Kn[e];Un(),Sa(),It()}}).catch(()=>Ge("The imported model could not be loaded"))}function db(){let r=Ot;se.texture&&r.setTexture&&(r.loadingProps??=new Map,r.loadingProps.has("texture")||r.loadingProps.set("texture",r.setTexture(se.texture.data).then(()=>{if(Ot===r){for(let e of Object.keys(Kn))delete Kn[e];Un(),Sa(),It()}}).catch(()=>Ge("Could not load the texture "+se.texture.name))));for(let[e,t]of Object.entries(se.props??{}))r.loadingProps??=new Map,!r.loadingProps.has(e)&&r.loadingProps.set(e,fetch(t.data).then(n=>n.arrayBuffer()).then(n=>r.props.load(e,n,t)).then(()=>{if(Ot===r){for(let n of Object.keys(Kn))delete Kn[n];Un(),Sa(),It()}}).catch(()=>Ge("Could not load the model "+t.name)))}function ts(){let r=Rt(se)+"/"+se.seed+"/"+se.trees+"/"+Object.values(se.kit??{}).map(e=>e.id).join()+"/"+(se.texture?.name??"");(!Ot||Ot.key!==r)&&(Ot?.dispose(),Ot=Ag($("view"),se),Ot.key=r),fb(),db(),$("name").textContent=se.title,$("undo").disabled=!Dr.length,$("redo").disabled=!Xi.length,$("remove").disabled=se.shots.length===1,$("camera").querySelector("span").textContent=pt().camera+" camera",$("aspect").querySelector("span").textContent=se.aspect,$("end").textContent=eu(Zn()),Lr("mute",_t(se.sound?"volume-2":"volume-x")),Un(),Vh(),Sa(),Fh(),Qi()}function hb(){es("Add shot",'<label>Shot name<input id=newName maxlength=44 value="New shot"></label><label>Camera<select id=newCamera>'+ti(Zc(),Zc()[0])+"</select></label>","Add shot",()=>ux($("newName").value,$("newCamera").value))}function ux(r,e){if(se.shots.length>=20)throw Error("20 shot limit reached");At(()=>{let t={...pt(),id:Ph(),name:r.trim()||"New shot",camera:e,duration:3,title:"",callout:"",voice:void 0};se.shots.splice(++tt,0,t),ut=cn(tt)})}function fx(){se.shots.length>1&&At(()=>{se.shots.splice(tt,1),tt=Math.max(0,tt-1),ut=cn(tt)})}var pb={harbor:"Harbor crossing",traffic:"Traffic story",set:"Model set (from Grab3D)"},Yg=r=>r.shots.map(e=>"["+e.camera+"] "+e.line).join(`
`);function mb(){let r=Object.entries(pb).map(([i,s])=>"<option value="+i+(i===Rt(se)?" selected":"")+">"+s+"</option>").join("");es("Script to scene","<p>Shots are staged by a local rule-based planner (not AI).</p><label>Scene type<select id=sceneType>"+r+"</select></label>"+(gt?'<label>Ask AI to write or change the script (Groq)<input id=aiPrompt maxlength=1000 placeholder="a spooky night hunt for treasure"></label><div class=row><button type=button class=outline id=aiWrite>Write new</button><button type=button class=outline id=aiRevise>Change current</button></div>'+(gt.writer?"":'<label>Groq API key (saved on this computer only)<input id=aiKey type=password autocomplete=off placeholder="gsk_\u2026"></label>'):"")+'<label>One line per shot<textarea id=script rows=6 maxlength=3000 placeholder="Write your script\u2026">'+it(Yg(se))+"</textarea></label><label>Lighting<select id=lighting>"+ti(["Sunset","Daylight","Moonlight"],pt().light)+"</select></label><label>Format<select id=format>"+ti(["16:9","9:16","1:1"],se.aspect)+"</select></label>"+(gt?"<label class=row>Add matching Grab3D models<input type=checkbox id=useGrab></label><label class=row>High quality (Sketchfab models, 4K ground texture)<input type=checkbox id=useHq"+(ln?" checked":"")+"></label>"+(gt.sketchfab?"":"<label id=sfRow"+(ln?"":" hidden")+">Sketchfab API token (saved on this computer only)<input id=sfKey type=password autocomplete=off spellcheck=false></label>"):"")+"<p id=cues></p><p>The new sequence replaces the current edit. You can undo it.</p>","Generate shots",()=>dx({type:$("sceneType").value,script:$("script").value,format:$("format").value,lighting:$("lighting").value,hq:!!$("useHq")?.checked,grab:!!$("useGrab")?.checked,token:$("sfKey")?.value})),$("useHq")&&($("useHq").onchange=i=>{$("sfRow")&&($("sfRow").hidden=!i.target.checked)});let e=()=>$("cues").textContent="Camera cues override automatic framing: "+Zr(Dn[$("sceneType").value]).map(i=>"["+i+"]").join(" "),t=async i=>{let s=$("aiPrompt").value.trim();if(!s)return Ge("Describe what you want first");if(!gt.writer){if(!$("aiKey").value)return Ge("Paste your Groq API key first");try{await Bh("groq",$("aiKey").value)}catch(o){return Ge(o.message)}}$("aiWrite").disabled=$("aiRevise").disabled=!0,Ge("Groq is writing\u2026");try{let o=await fetch("api/script",{method:"POST",body:JSON.stringify({prompt:s,scene:$("sceneType").value,current:i?$("script").value:""})}),a=await o.json();if(!o.ok)throw Error(a.error||"Script writing failed");$("script").value=a.script,Ge("Script ready. Edit it, then Generate shots.")}catch(o){Ge(o.message)}$("aiWrite")&&($("aiWrite").disabled=$("aiRevise").disabled=!1)};$("aiWrite")&&(Ye("aiWrite",()=>t(!1)),Ye("aiRevise",()=>t(!0)));let n=$("script").value;$("sceneType").onchange=()=>{let i=$("sceneType").value;$("script").value===n&&(n=$("script").value=Yg(i===Rt(se)?se:Dn[i])),$("lighting").value=i===Rt(se)?pt().light:Dn[i].shots[0].light,e()},e()}async function dx({type:r,script:e,format:t,lighting:n,hq:i,grab:s,token:o}){let a=r===Rt(se)?{...Dn[r],seed:se.seed,trees:se.trees,sound:se.sound}:Dn[r],l=Hc(e,a,t,n);if(delete l.props,delete l.clips,delete l.texture,ln=i,ln&&!gt.sketchfab){if(!o)throw Error("Paste your Sketchfab API token for high quality mode");await Bh("sketchfab",o)}for(let u of l.shots)delete u.prop,delete u.voice;if(gt&&!(await fetch("api/presets",{method:"POST",body:JSON.stringify(l)})).ok)throw Error("Could not store generated preset");let c=0,f="";if(r==="set"){if(!gt)throw Error("Model sets need the desktop app");if(c=await xb(l,ln?Kg:jg),!c)throw Error("No model matches this script. Name objects such as barrel, campfire or tent.")}else if(ln||s)try{let u=ln?Kg:jg,d=await u.match(l.shots.map(g=>g.line)),h={};for(let[g,x]of d.entries())if(x){h[u.id(x)]??=await u.load(x);let m=h[u.id(x)];if(!zh(l,m)){f=" \xB7 some models were too large to include";continue}ba(l,g,m),c++}}catch(u){f=" \xB7 "+u.message}if(ln&&r==="set")try{l.texture=await gb(e)}catch(u){f+=" \xB7 "+u.message}ni(l),Ge("Storyboard generated \xB7 "+l.shots.length+" shots"+(ln||s?" \xB7 "+c+" with "+(ln?"Sketchfab":"Grab3D")+" models":"")+f)}var jg={id:r=>r.slug,load:r=>va("model/"+r.slug),match:r=>va("match",{method:"POST",body:JSON.stringify({lines:r})})},Kg={id:r=>r.uid,load:r=>(Ge("Downloading "+r.name+"\u2026"),Ma("model/"+r.uid)),match:r=>Ma("match",{method:"POST",body:JSON.stringify({lines:r})})};async function gb(r){let e=[[/snow|ice|winter|frozen/i,"snow"],[/sand|beach|desert|dune/i,"sand"],[/street|city|road|pavement/i,"asphalt"],[/cave|mountain|rock|cliff/i,"rock"],[/mud|swamp|marsh/i,"mud"]].find(([n])=>n.test(r))?.[1]??"forest ground",[t]=await $i("search?source=polyhaven-texture&q="+encodeURIComponent(e));if(!t)throw Error("No ground texture found");return ri(await $i("asset?source=polyhaven-texture&id="+encodeURIComponent(t.id)))}async function xb(r,e){let t=r.shots.map(u=>u.line.split(/,|\band\b|\bbeside\b|\bnear\b|\bby\b/i).filter(d=>d.trim()).slice(0,3)),n=t.flat(),i=[];for(let u=0;u<n.length;u+=20)i.push(...await e.match(n.slice(u,u+20)));let s=[],o={},a=new Map,l=0,c=0,f="";for(let[u,d]of r.shots.entries()){let h=i.slice(c,c+=t[u].length).filter(Boolean);d.enter=!1;for(let g of h){if(a.get(e.id(g))||s.length>=8)continue;let m=await e.load(g);l+m.data.length>kh*.9||(l+=m.data.length,a.set(e.id(g),m.slug),o[m.slug]=m,s.push(m.slug),d.enter||(f=m.slug,d.enter=!0))}!d.enter&&h.length&&a.has(e.id(h[0]))&&(f=a.get(e.id(h[0]))),d.cast=[...s],d.focus=f}return r.props=Object.fromEntries(s.map(u=>[u,ri(o[u])])),s.length}async function Zg(r){let e=await fetch("api/"+r).then(t=>t.ok?t.json():Promise.reject(Error("Could not list "+r))).catch(t=>Ge(t.message));if(e){if(!e.length)return Ge(r==="projects"?"No saved projects yet":"No generated presets yet");es(r==="projects"?"Saved projects":"Generated presets","<label>Choose<select id=stored>"+e.map(t=>'<option value="'+it(t.id)+'">'+it(t.title)+" \xB7 "+it(t.modified.slice(0,16).replace("T"," "))+"</option>").join("")+"</select></label>","Open",async()=>{let t=await fetch("api/"+r+"/"+encodeURIComponent($("stored").value));if(!t.ok)throw Error("Could not open that file");ni(await t.json())})}}function yb(r){r&&r.text().then(e=>ni(JSON.parse(e))).catch(e=>Ge(e.message))}function wa(r,e){if(!r)return;if(Zi())return Ge("In a model set, add models from the Grab3D library");if(r.size>55*1024*1024)return Ge("The import limit is 55 MB.");let t=new FileReader;return new Promise(n=>{t.onload=async()=>{try{let i=await r.arrayBuffer();if(new DataView(i).getUint32(0,!0)!==1179937895)throw Error("Choose a binary GLB file");await Ot.load(i);for(let s of Object.keys(Kn))delete Kn[s];At(()=>{se.model={name:r.name,...e,data:t.result},pt().subject="Imported",pt().camera=$s()?"Tracking":"Wide",Ot.activeModel=se.model}),n(!0)}catch(i){Ge("GLB import failed: "+i.message),n(!1)}},t.readAsDataURL(r)})}var jc=Lg({$,escape:it,say:Ge,opts:ti,propOf:ri,prune:cx,weight:lx,thumb:_a,exportDialog:()=>hx(),budget:kh,grounds:{forest:"forest ground",grass:"grass",snow:"snow",sand:"sand",rock:"rock",mud:"mud",asphalt:"asphalt"},silent:Ji,step:r=>eo?.step(r),desktop:()=>gt,project:()=>se,template:()=>structuredClone(Dn.set.shots[0]),replace:r=>ni(r),edit:r=>At(()=>r(se)),async ready(){await Ot.ready,await Promise.all(Ot.loadingProps?.values()??[])}});function _b(){Ye("newProject",jc.start),Ye("undo",()=>$c(Dr,Xi)),Ye("redo",()=>$c(Xi,Dr)),Ye("director",mb),Ye("project",()=>qc($("project"),[...gt?[["New project from one prompt\u2026",jc.start],...se.plan?[["Review shots\u2026",jc.review]]:[]]:[],["Rename project",()=>es("Rename project",'<label>Project name<input id=newTitle maxlength=70 value="'+it(se.title)+'"></label>',"Rename",()=>At(()=>se.title=$("newTitle").value.trim()||"New project"))],["Open project\u2026",()=>$("openFile").click()],...gt?[["Groq API key\u2026",()=>pa("groq")],["EasyVoice API key\u2026",()=>pa("easyvoice")],["Sketchfab API token\u2026",()=>pa("sketchfab")]]:[],["Asset credits\u2026",cb],...gt?[["Open saved project\u2026",()=>Zg("projects")],["Open generated preset\u2026",()=>Zg("presets")]]:[],["Download project",()=>Jc(new Blob([Th()],{type:"application/json"}),Lh()+".maker")],["Load example",()=>ni(structuredClone(Dn.harbor))],["Load traffic example",()=>ni(structuredClone(Dn.traffic))]])),$("openFile").onchange=o=>{yb(o.target.files[0]),o.target.value=""},$("glb").onchange=o=>{wa(o.target.files[0]),o.target.value=""},Ye("save",()=>Qg().catch(o=>Ge(o.message))),Ye("export",hx),Ye("camera",()=>qc($("camera"),Zc().map(o=>[o,()=>Yi({camera:o})]))),Ye("aspect",()=>qc($("aspect"),["16:9","9:16","1:1"].map(o=>[o,()=>tx(o)]))),Ye("back",()=>Js(cn(ut-cn(tt)>.22?tt:Math.max(0,tt-1)))),Ye("next",()=>Js(cn(Math.min(se.shots.length-1,tt+1)))),Ye("play",Ch),Ye("loop",()=>{fa=!fa,$("loop").classList.toggle("on",fa)}),Ye("rate",()=>qc($("rate"),[.5,1,1.5,2].map(o=>[o+"\xD7",()=>{wn(),ei=o,$("rate").textContent=o+"\xD7"}]))),Ye("mute",()=>At(()=>se.sound=!se.sound)),Ye("safe",()=>{let o=$("guides");o.hidden=!o.hidden,$("safe").classList.toggle("on",!o.hidden)}),Ye("maximize",()=>document.body.classList.toggle("large"));let r=o=>{document.body.classList.toggle("collapsed",o),$("openPanel").hidden=!o};Ye("closePanel",()=>r(!0)),Ye("openPanel",()=>r(!1)),Ye("copy",()=>Eh()),Ye("scissors",()=>Eh(!0)),Ye("remove",fx);let e=o=>{$("scale").value=o,Sa()};$("scale").oninput=o=>e(o.target.value),Ye("fit",()=>e(100)),Ye("grow",()=>e(Number($("scale").value)+25)),Ye("shrink",()=>e(Number($("scale").value)-25));let t=$("strip"),n=o=>{let a=t.getBoundingClientRect();Js((o.clientX-a.left)/a.width*Zn())};t.onpointerdown=o=>{o.button===0&&(o.target.closest(".word")&&(pr="Captions"),t.setPointerCapture(o.pointerId),n(o))},t.onpointermove=o=>{t.hasPointerCapture(o.pointerId)&&n(o)},t.onkeydown=o=>{o.key==="Enter"&&o.target.dataset.idx&&Js(cn(+o.target.dataset.idx))};let i=$("frame");Ye("orbit",()=>{pr="Camera",$("orbit").classList.toggle("on"),Vh(),It()});let s;i.onpointerdown=o=>{$("orbit").classList.contains("on")&&(wn(),ex(),i.setPointerCapture(o.pointerId),s={x:o.clientX,y:o.clientY,pan:pt().pan,tilt:pt().tilt})},i.onpointermove=o=>{s&&(pt().pan=Math.min(180,Math.max(-180,s.pan+(o.clientX-s.x)*.35)),pt().tilt=Math.min(5,Math.max(-3,s.tilt+(o.clientY-s.y)*.012)),It())},i.onlostpointercapture=()=>{s&&(s=null,Dh())},window.addEventListener("keydown",o=>{Qs||$("modal").open||o.target.matches("input,textarea,select")||(o.code==="Space"&&(o.preventDefault(),Ch()),o.code==="Escape"&&document.body.classList.remove("large"),(o.code==="ArrowRight"||o.code==="ArrowLeft")&&(o.preventDefault(),Js(ut+(o.code==="ArrowLeft"?-1:1)/24)),o.ctrlKey&&o.code==="KeyZ"&&(o.preventDefault(),$("undo").click()),o.ctrlKey&&o.code==="KeyY"&&(o.preventDefault(),$("redo").click()),o.ctrlKey&&o.code==="KeyS"&&(o.preventDefault(),$("save").click()))}),new ResizeObserver(()=>{Qs||(Fh(),It())}).observe($("stage"))}var Sh;function hx(){wn();let r=kg(!!gt);if(!r.length)return Ge("This browser cannot record video. Use the desktop app.");es("Export video","<p>"+(gt?"Frames are rendered one by one and encoded to MP4 with FFmpeg.":"The browser records in real time. Keep this tab visible. Use the desktop app for frame-exact MP4.")+"</p><label>Resolution<select id=res><option value=1280>720p</option><option value=1920 selected>1080p</option><option value=640>360p draft</option></select></label><label>Format<select id=container>"+r.map(e=>'<option value="'+e.id+'">'+e.label+"</option>").join("")+"</select></label>"+(gt?"<label>CPU use<select id=cpu><option value=low>Low (slowest)</option><option value=balanced selected>Balanced</option><option value=full>Full (fastest)</option></select></label>":"")+"<p>"+se.aspect+" \xB7 "+eu(Zn())+" \xB7 24 FPS \xB7 audio "+(se.sound?"on":"off")+"</p>","Start export",()=>{let e=Number($("res").value),t=$("container").value,n=$("cpu")?.value;setTimeout(()=>px(e,t,n),0)})}async function px(r,e,t){let[n,i]=Uh(se.aspect,r);Qs=!0,Sh=new AbortController;let s=$("modal");s.innerHTML='<h2>Exporting video</h2><progress id=bar2 max=1 value=0 style="width:100%"></progress><p id=status>Preparing\u2026</p><div class=row><div class=push></div><button class=outline id=cancel>Cancel</button></div>',Ye("cancel",()=>Sh.abort()),s.oncancel=o=>o.preventDefault(),s.showModal();try{await Ot.ready,await Promise.all(Ot.loadingProps?.values()??[]),await document.fonts.load("900 40px DM");let o=await Hg({project:Ji()?{...se,sound:!1}:se,render:ix,canvas:$("view"),captions:$("subtitles"),width:n,height:i,fps:24,format:e,cpu:t,name:Lh(),signal:Sh.signal,onProgress:(a,l)=>{$("bar2").value=a,$("status").textContent=l,eo?.progress(a,l)}});if(o.blob){Jc(o.blob,o.name);let a=Vi(se);a.length&&Jc(new Blob([a.join(`
`)],{type:"text/plain"}),o.name+".credits.txt"),Ge("Downloaded "+o.name),s.close()}else s.innerHTML="<h2>Export complete</h2><p id=done></p><div class=row><div class=push></div><a id=dl class=outline download>Download a copy</a><button class=primary id=cancel>Done</button></div>",$("done").textContent=o.path,$("dl").href=o.url,Ye("cancel",()=>s.close());return o}catch(o){s.close(),Ge(o.name==="AbortError"?"Export cancelled":"Export failed: "+o.message)}finally{s.oncancel=null,Qs=!1,Fh(),It()}}async function vb(){$("modal").addEventListener("close",()=>{Gi&&document.body.append(Gi)});let[r,e,t]=await Promise.all(["library/harbor.json","library/traffic.json","library/set.json"].map(async n=>{let i=await fetch(n);if(!i.ok)throw Error("The starter project is missing: "+n);return i.json()}));Dn={harbor:r,traffic:e,set:t},gt=await fetch("api/status").then(n=>n.ok?n.json():null).catch(()=>null),se=structuredClone(Dn.harbor),tu=await fetch("library/catalog.json").then(n=>n.ok?n.json():null).then(n=>n?.assets??[]).catch(()=>[]),_b();try{await KS();let n=await Jg(Ji()?"test":"last");n&&(se=Jr(n))}catch(n){Ge("Could not restore the last project: "+n.message)}await document.fonts.load("900 40px DM").catch(()=>{}),ts(),It(),$("wait").hidden=!0,Ji()&&location.pathname==="/test"&&(eo=Og(Mb),eo.connect())}var Mb={$,say:Ge,hold:jS,dims:Uh,state:()=>({project:se,selected:tt,time:ut,playing:Ir,looping:fa,rate:ei,tab:pr,section:Qr,canUndo:!!Dr.length,canRedo:!!Xi.length,exporting:Qs}),desktop:()=>gt,bases:()=>Dn,catalog:()=>tu,startOf:cn,preview:Ah,selectShot:nx,seek:Js,play:Ch,pause:wn,edit:At,replaceProject:ni,updateShot:Yi,insertShot:ux,removeShot:fx,duplicate:Eh,move:Yc,setAspect:tx,save:Qg,undo:()=>$c(Dr,Xi),redo:()=>$c(Xi,Dr),select(r){tt=r,ut=Ah(r)},show(r){"tab"in r&&(pr=r.tab),"section"in r&&(Qr=r.section),"rate"in r&&(wn(),ei=r.rate,$("rate").textContent=ei+"\xD7"),"zoom"in r&&($("scale").value=r.zoom),ts(),It()},results(r,e,t){Qr="Assets",ln=r==="sketchfab"||r==="polyhaven-texture",r==="grab3d"?(ma=e,ga=t):ln?(xa=r==="sketchfab"?"model":"texture",ya=e,Ki=t):(Wi=r,Qc=e,ji=t),Un(),It()},presets:()=>ox[Rt(se)],starter:Kc,generate:dx,useAsset:ax,loadModel:wa,withProp:ba,fits:zh,propOf:ri,grab3d:va,sketchfab:Ma,fromSources:$i,onePrompt:jc,runExport:px,async ready(){await Ot.ready,await Promise.all(Ot.loadingProps?.values()??[]),It()}};vb().catch(r=>{$("wait").hidden=!1,$("wait").textContent="3DMaker could not start: "+r.message,console.error(r)});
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
