// CA12 · Cifrado homomórfico aditivo (Paillier).
// DEMOSTRACIÓN EDUCATIVA: implementación propia con primos diminutos. NO usar en producción.
import { randomInt } from "node:crypto";
import { ejecutadoDirectamente } from "../run-directo.mjs";

const mcd = (a, b) => (b ? mcd(b, a % b) : a);

/** Exponenciación modular por cuadrados sucesivos. */
function potencia(base, exp, mod) {
  let r = 1n;
  for (let b = base % mod; exp > 0n; exp >>= 1n, b = (b * b) % mod) if (exp & 1n) r = (r * b) % mod;
  return r;
}

/** Inverso modular (Euclides extendido). */
function inverso(a, m) {
  let [r0, r1, s0, s1] = [m, a % m, 0n, 1n];
  while (r1) {
    const q = r0 / r1;
    [r0, r1] = [r1, r0 - q * r1];
    [s0, s1] = [s1, s0 - q * s1];
  }
  if (r0 !== 1n) throw new Error("sin inverso");
  return (s0 + m) % m;
}

/** Claves a partir de dos primos de juguete. g = n + 1 simplifica el esquema. */
export function claves(p = 10007n, q = 10009n) {
  const n = p * q;
  const lambda = ((p - 1n) * (q - 1n)) / mcd(p - 1n, q - 1n);
  return { publica: { n, n2: n * n }, privada: { lambda, mu: inverso(lambda, n), n, n2: n * n } };
}

/** c = (1 + m·n) · r^n mod n². El azar r hace que el mismo m cifre distinto. */
export function cifrar({ n, n2 }, m, r) {
  if (m < 0n || m >= n) throw new Error("mensaje fuera de rango");
  let azar = r;
  while (azar === undefined || mcd(azar, n) !== 1n) azar = BigInt(randomInt(2, Number(n)));
  return (((1n + m * n) % n2) * potencia(azar, n, n2)) % n2;
}

export const descifrar = ({ lambda, mu, n, n2 }, c) => (((potencia(c, lambda, n2) - 1n) / n) * mu) % n;
/** Multiplicar cifrados suma los mensajes (módulo n). */
export const sumarCifrados = ({ n2 }, a, b) => (a * b) % n2;
/** Elevar un cifrado a k multiplica el mensaje por k. */
export const escalar = ({ n2 }, c, k) => potencia(c, k, n2);

if (ejecutadoDirectamente(import.meta.url)) {
  const { publica, privada } = claves();
  const suma = sumarCifrados(publica, cifrar(publica, 120n), cifrar(publica, 80n));
  console.log("Suma calculada sin descifrar los sumandos:", descifrar(privada, suma));
}
