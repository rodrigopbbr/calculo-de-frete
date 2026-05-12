const valoresPorRegiao = {
  Sul: 10,
  Sudeste: 10,
  "Centro-Oeste": 15,
  Norte: 20,
  Nordeste: 20
};

export function calcularFrete({ peso, regiao, tipoEntrega }) {
  const pesoNumerico = Number(String(peso).replace(",", "."));

  if (!Number.isFinite(pesoNumerico) || pesoNumerico < 0) {
    throw new Error("O peso deve ser um numero maior ou igual a zero.");
  }

  if (!Object.hasOwn(valoresPorRegiao, regiao)) {
    throw new Error("Regiao invalida.");
  }

  if (!["normal", "expressa"].includes(tipoEntrega)) {
    throw new Error("Tipo de entrega invalido.");
  }

  const valorBase = valoresPorRegiao[regiao];
  const quilosExcedentes = Math.max(0, pesoNumerico - 5);
  const adicionalPeso = quilosExcedentes * 2;
  const subtotal = valorBase + adicionalPeso;
  const adicionalExpressa = tipoEntrega === "expressa" ? subtotal * 0.5 : 0;
  const total = subtotal + adicionalExpressa;

  return {
    valorBase,
    adicionalPeso,
    adicionalExpressa,
    total
  };
}
