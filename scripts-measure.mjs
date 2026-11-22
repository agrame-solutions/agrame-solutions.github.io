import sharp from "sharp";
const { data, info } = await sharp("1763818864167.jfif").removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;
const px = (x, y) => [data[(y*width+x)*channels], data[(y*width+x)*channels+1], data[(y*width+x)*channels+2]];
const isWhite = (x,y) => px(x,y).every(v => v > 246);
// rayon : premier pixel non blanc sur la ligne 0
let r = 0; while (r < 60 && isWhite(r, 0)) r++;
console.log("rayon approx (ligne 0):", r);
// haut du casque sur la colonne centrale
let top = 0; while (top < height && isWhite(200, top) === false && (px(200,top)[0]+px(200,top)[1]+px(200,top)[2])/3 < 200) top++;
console.log("premier pixel clair colonne 200:", top, px(200, top));
for (let y = 0; y < 60; y += 4) console.log(y, px(200,y));
