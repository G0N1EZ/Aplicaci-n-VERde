import type { Ods } from "@/types";

// Muestra "Se relaciona con: ODS 11 · Ciudades y comunidades sostenibles y ODS 12 · ...".
export default function LineaOds({ ods }: { ods: Ods[] }) {
  if (ods.length === 0) return null;
  const textos = ods.map((o) => `ODS ${o.numero} · ${o.nombre}`);
  const lista =
    textos.length > 1
      ? `${textos.slice(0, -1).join(", ")} y ${textos[textos.length - 1]}`
      : textos[0];
  return (
    <p className="text-sm text-zinc-700">
      <span className="font-semibold">Se relaciona con:</span> {lista}
    </p>
  );
}
