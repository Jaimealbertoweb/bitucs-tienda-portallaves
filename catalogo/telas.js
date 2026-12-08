// Cada referencia se comparte entre el fondo y el paspartú.
export const fabrics = [
  { id: "T01", name: "Lunares lila", base: "#aa85bf" },
  { id: "T02", name: "Flores multicolor", base: "#e5ded2" },
  { id: "T03", name: "Rayas terracota", base: "#c7926e" },
  { id: "T04", name: "Rayas salvia", base: "#96ad9e" },
  { id: "T05", name: "Rayas azules", base: "#759dd7" },
  { id: "T06", name: "Ramitas sobre rosa", base: "#e2bac8" },
];
export const illustratedSwatch = (i) =>
  new URL("./muestras/" + fabrics[i].id + ".webp", import.meta.url).pathname;
