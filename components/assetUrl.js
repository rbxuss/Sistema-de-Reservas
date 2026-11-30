const assets = import.meta.glob("../src/assets/*", {
  eager: true,
  import: "default",
  query: "?url",
});

export function assetUrl(fileName) {
  const url = assets[`../src/assets/${fileName}`];
  if (typeof url !== "string") {
    throw new Error(`No se encontró el recurso de imagen: ${fileName}`);
  }
  return url;
}
