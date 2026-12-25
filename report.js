// Splits one row on commas or tabs. A field in double quotes keeps its commas, and "" inside it is one quote.
function fields(line) {
  return [...("," + line).matchAll(/[,\t](?: *"((?:[^"]|"")*)" *(?=[,\t]|$)|([^,\t]*))/g)]
    .map(([, quoted, plain]) => (quoted === undefined ? plain : quoted.replaceAll('""', '"')).trim());
}

export function tally(text) {
  const g = {tryon: {d: 0, r: 0}, other: {d: 0, r: 0}};
  for (const line of text.split(/\r?\n/)) {
    const [code = "", cell = ""] = fields(line).map(s => s.toLowerCase());
    const status = cell.split(",")[0].trim(); // "Returned, damaged" is still a return
    const k = /^(delivered|returned|rto)$/.test(status) ? (status === "delivered" ? "d" : "r") : null;
    if (k) g[code.startsWith("pd-") ? "tryon" : "other"][k]++;
  }
  return g;
}
