import * as fs from "fs";
const name = fs.readdirSync("/input")[0];
const rows = fs.readFileSync("/input/" + name, "utf8").split("\n");
if (rows[rows.length - 1] === "") rows.pop();
const key = (r: string) => r.split("\t")[1] ?? "";
function cmp(a: string, b: string): number {
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    const da = a[i] >= "0" && a[i] <= "9", db = b[j] >= "0" && b[j] <= "9";
    if (da && db) {
      let x = "", y = "";
      while (i < a.length && a[i] >= "0" && a[i] <= "9") x += a[i++];
      while (j < b.length && b[j] >= "0" && b[j] <= "9") y += b[j++];
      const bx = BigInt(x), by = BigInt(y);
      if (bx !== by) return bx < by ? -1 : 1;
    } else {
      if (a[i] !== b[j]) return a.charCodeAt(i) - b.charCodeAt(j);
      i++; j++;
    }
  }
  return (a.length - i) - (b.length - j);
}
rows.sort((a, b) => cmp(key(a), key(b)));
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), rows.length ? rows.join("\n") + "\n" : "");
