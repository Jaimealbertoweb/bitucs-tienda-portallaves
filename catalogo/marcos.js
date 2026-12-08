export const frameFinishes = [
  { name: "Marrón claro", base: "#c5b7a9", file: "claro.webp" },
  { name: "Marrón oscuro", base: "#74534b", file: "oscuro.webp" },
];
export const woodTexture = (index) =>
  new URL("./marcos/" + frameFinishes[index].file, import.meta.url).pathname;

// Each rail uses a different band of the same grain. Local x follows the rail
// clockwise; local y runs from the outer edge towards the aperture.
export function drawWoodFrame(ctx, { x, y, w, h, t }, index, texture) {
  const rails = [
    { x, y, length: w, offset: 0.06, shade: "rgba(255,244,227,.17)" },
    { x: x + w, y, length: h, offset: 0.36, shade: "rgba(53,34,32,.08)" },
    { x: x + w, y: y + h, length: w, offset: 0.67, shade: "rgba(46,27,27,.29)" },
    { x, y: y + h, length: h, offset: 0.88, shade: "rgba(49,33,30,.12)" },
  ];
  rails.forEach((rail, side) => {
    ctx.save();
    ctx.translate(rail.x, rail.y);
    ctx.rotate(side * Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(rail.length, 0);
    ctx.lineTo(rail.length - t, t);
    ctx.lineTo(t, t);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = frameFinishes[index].base;
    ctx.fillRect(0, 0, rail.length, t);
    if (texture) {
      const strip = Math.min(texture.height, texture.width * t / rail.length);
      const sy = (texture.height - strip) * rail.offset;
      ctx.drawImage(texture, 0, sy, texture.width, strip, 0, 0, rail.length, t);
    }
    ctx.fillStyle = rail.shade;
    ctx.fillRect(0, 0, rail.length, t);
    const bevel = ctx.createLinearGradient(0, 0, 0, t);
    bevel.addColorStop(0, "rgba(67,49,41,.37)");
    bevel.addColorStop(.035, "rgba(255,246,233,.3)");
    bevel.addColorStop(.095, "rgba(255,246,233,.06)");
    bevel.addColorStop(.84, "rgba(255,246,233,0)");
    bevel.addColorStop(.965, "rgba(61,41,38,.12)");
    bevel.addColorStop(1, "rgba(48,31,29,.48)");
    ctx.fillStyle = bevel;
    ctx.fillRect(0, 0, rail.length, t);
    ctx.restore();
  });
}
