import sharp from "sharp";
await sharp("src/assets/portrait.jpg")
  .extract({ left: 100, top: 25, width: 200, height: 90 })
  .resize(800, 360, { kernel: "nearest" })
  .png()
  .toFile("_zoom-logo.png");
console.log("zoom ok");
