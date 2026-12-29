import {newStage} from '../src/stage.js'
const stage=newStage(document.querySelector('canvas'),{seed:27,trees:2})
window.draw=(camera='Wide')=>stage.draw({camera,light:'Sunset',wind:1,birds:true,brightness:1,x:-1.13,z:1.65,travel:2,color:'#c63219',yaw:12,wake:true,actor:true,motion:.7,zoom:1,pan:0,tilt:0},.5,1,960,540)
draw()
