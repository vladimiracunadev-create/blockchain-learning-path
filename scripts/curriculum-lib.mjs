export function slugify(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function classFileName(item) {
  return `clase-${String(item.id).padStart(2, "0")}-${slugify(item.title)}.md`;
}

export function classHref(directory, item, extension = "md") {
  return `curriculum/${directory}/${classFileName(item).replace(/\.md$/, `.${extension}`)}`;
}

/** Sección transversal de criptografía aplicada de una clase (fuente: curriculum/cripto-integracion.json). */
export function seccionCripto(entrada, unidades) {
  if (!entrada) return "";
  const [numero, texto] = entrada;
  const archivo = unidades.find((nombre) => nombre.startsWith(`${numero}-`));
  return `## Criptografía aplicada en esta clase\n\n${texto}\n\nProfundiza en la [unidad ${numero} de criptografía aplicada](../../criptografia-aplicada/${archivo}).`;
}
