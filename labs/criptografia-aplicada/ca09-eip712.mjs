// CA09 · EIP-712: firma de datos estructurados y protección contra repetición.
import { recoverTypedDataAddress } from "viem";
import { generatePrivateKey, privateKeyToAccount } from "viem/accounts";
import { ejecutadoDirectamente } from "../run-directo.mjs";

export const tipos = {
  Orden: [
    { name: "destino", type: "address" },
    { name: "monto", type: "uint256" },
    { name: "nonce", type: "uint256" },
    { name: "vence", type: "uint256" }
  ]
};

/** El dominio ata la firma a una aplicación, una cadena y un contrato. */
export const dominio = (chainId, verifyingContract) => ({ name: "CursoOrdenes", version: "1", chainId, verifyingContract });

/** Verificador con estado: firmante autorizado, plazo vigente y nonce no usado. */
export function crearVerificador({ chainId, contrato, autorizado }) {
  const usados = new Set();
  return async function aceptar(orden, firma, ahora) {
    // El dominio lo pone el VERIFICADOR, nunca quien envía la firma.
    const firmante = await recoverTypedDataAddress({
      domain: dominio(chainId, contrato), types: tipos, primaryType: "Orden", message: orden, signature: firma
    });
    if (firmante !== autorizado) return "firmante no autorizado";
    if (BigInt(ahora) > orden.vence) return "orden vencida";
    if (usados.has(orden.nonce)) return "repetición";
    usados.add(orden.nonce);
    return "aceptada";
  };
}

export const cuentaDePrueba = () => privateKeyToAccount(generatePrivateKey());
export const firmarOrden = (cuenta, chainId, contrato, orden) =>
  cuenta.signTypedData({ domain: dominio(chainId, contrato), types: tipos, primaryType: "Orden", message: orden });

if (ejecutadoDirectamente(import.meta.url)) {
  const cuenta = cuentaDePrueba();
  const contrato = "0x1111111111111111111111111111111111111111";
  const orden = { destino: cuenta.address, monto: 5n, nonce: 1n, vence: 2000n };
  const firma = await firmarOrden(cuenta, 31337, contrato, orden);
  const aceptar = crearVerificador({ chainId: 31337, contrato, autorizado: cuenta.address });
  console.log(await aceptar(orden, firma, 1000), "→", await aceptar(orden, firma, 1000));
}
