import * as T from 'three'
// Puts a downloaded colour map on a material, tiled. Resolves once the image is ready to draw.
export async function applyTexture(material,dataUrl,repeat){
  const map=await new T.TextureLoader().loadAsync(dataUrl)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.repeat.set(repeat,repeat)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=16
  material.map=map
  material.needsUpdate=true
}
