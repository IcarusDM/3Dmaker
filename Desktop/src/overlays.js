// Reusable animated overlays drawn on the caption layer, so preview and export match.
// local = seconds since the shot started; duration = shot length.
const ease=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),3)

export function drawTitleCard(ctx,text,local,duration,accent,w,h){
  const size=Math.min(w*.085,h*.085),enter=ease(local/.6)
  const alpha=Math.min(enter,Math.max(0,(Math.min(2.6,duration)-local)/.4))
  if(alpha<=0)return
  ctx.save()
  ctx.globalAlpha=alpha
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='900 '+size+'px DM,Arial'
  const fit=Math.min(1,w*.86/ctx.measureText(text).width)
  ctx.translate(w*.5,h*.2+(1-enter)*size*.6)
  ctx.scale(fit,fit)
  ctx.shadowColor='#000a';ctx.shadowBlur=size*.25;ctx.shadowOffsetY=size*.06
  ctx.fillStyle='white';ctx.fillText(text,0,0)
  const bar=ctx.measureText(text).width*.45*ease((local-.2)/.6)
  ctx.fillStyle=accent;ctx.fillRect(-bar/2,size*.72,bar,size*.11)
  ctx.restore()
}

// Label with an arrow pointing at (x, y), both 0..1 of the frame.
export function drawCallout(ctx,text,x,y,local,accent,w,h){
  const size=Math.min(w*.04,h*.042),grow=ease((local-.25)/.55)
  if(grow<=0)return
  const tipX=x*w,tipY=y*h,side=x<.5?1:-1
  const fromX=tipX+side*size*4,fromY=tipY+(y<.3?1:-1)*size*3.4
  const endX=fromX+(tipX-fromX)*grow,endY=fromY+(tipY-fromY)*grow
  const angle=Math.atan2(tipY-fromY,tipX-fromX),head=size*.75
  ctx.save()
  ctx.lineCap='round';ctx.lineJoin='round'
  for(const [color,width] of [['#13151c',size*.34],[accent,size*.17]]){
    ctx.strokeStyle=color;ctx.lineWidth=width
    ctx.beginPath();ctx.moveTo(fromX,fromY);ctx.lineTo(endX,endY)
    for(const s of [-.6,.6]){ctx.moveTo(endX,endY);ctx.lineTo(endX-head*Math.cos(angle+s),endY-head*Math.sin(angle+s))}
    ctx.stroke()
  }
  ctx.font='800 '+size+'px DM,Arial'
  ctx.textAlign='center';ctx.textBaseline='middle'
  const width=Math.min(w*.6,ctx.measureText(text).width)+size
  const cx=Math.min(w-width/2-4,Math.max(width/2+4,fromX)),cy=fromY+(y<.3?1:-1)*size
  ctx.globalAlpha=grow
  ctx.fillStyle='#13151ce6';ctx.beginPath();ctx.roundRect(cx-width/2,cy-size*.82,width,size*1.64,size*.4);ctx.fill()
  ctx.fillStyle='white';ctx.fillText(text,cx,cy,w*.6)
  ctx.restore()
}
