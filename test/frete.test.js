import test from "node:test";
import assert from "node:assert/strict";
import { calcularFrete } from "../public/frete.js";

const casosDaTabelaDeDecisao = [
  {
    cenario: "Sul/Sudeste, ate 5kg, entrega normal",
    entrada: { regiao: "Sul", peso: 3, tipoEntrega: "normal" },
    esperado: { valorBase: 10, adicionalPeso: 0, adicionalExpressa: 0, total: 10 }
  },
  {
    cenario: "Sul/Sudeste, ate 5kg, entrega expressa",
    entrada: { regiao: "Sul", peso: 3, tipoEntrega: "expressa" },
    esperado: { valorBase: 10, adicionalPeso: 0, adicionalExpressa: 5, total: 15 }
  },
  {
    cenario: "Sul/Sudeste, acima de 5kg, entrega normal",
    entrada: { regiao: "Sul", peso: 8, tipoEntrega: "normal" },
    esperado: { valorBase: 10, adicionalPeso: 6, adicionalExpressa: 0, total: 16 }
  },
  {
    cenario: "Sul/Sudeste, acima de 5kg, entrega expressa",
    entrada: { regiao: "Sul", peso: 8, tipoEntrega: "expressa" },
    esperado: { valorBase: 10, adicionalPeso: 6, adicionalExpressa: 8, total: 24 }
  },
  {
    cenario: "Centro-Oeste, ate 5kg, entrega normal",
    entrada: { regiao: "Centro-Oeste", peso: 3, tipoEntrega: "normal" },
    esperado: { valorBase: 15, adicionalPeso: 0, adicionalExpressa: 0, total: 15 }
  },
  {
    cenario: "Centro-Oeste, ate 5kg, entrega expressa",
    entrada: { regiao: "Centro-Oeste", peso: 3, tipoEntrega: "expressa" },
    esperado: { valorBase: 15, adicionalPeso: 0, adicionalExpressa: 7.5, total: 22.5 }
  },
  {
    cenario: "Centro-Oeste, acima de 5kg, entrega normal",
    entrada: { regiao: "Centro-Oeste", peso: 8, tipoEntrega: "normal" },
    esperado: { valorBase: 15, adicionalPeso: 6, adicionalExpressa: 0, total: 21 }
  },
  {
    cenario: "Centro-Oeste, acima de 5kg, entrega expressa",
    entrada: { regiao: "Centro-Oeste", peso: 8, tipoEntrega: "expressa" },
    esperado: { valorBase: 15, adicionalPeso: 6, adicionalExpressa: 10.5, total: 31.5 }
  },
  {
    cenario: "Norte/Nordeste, ate 5kg, entrega normal",
    entrada: { regiao: "Norte", peso: 3, tipoEntrega: "normal" },
    esperado: { valorBase: 20, adicionalPeso: 0, adicionalExpressa: 0, total: 20 }
  },
  {
    cenario: "Norte/Nordeste, ate 5kg, entrega expressa",
    entrada: { regiao: "Norte", peso: 3, tipoEntrega: "expressa" },
    esperado: { valorBase: 20, adicionalPeso: 0, adicionalExpressa: 10, total: 30 }
  },
  {
    cenario: "Norte/Nordeste, acima de 5kg, entrega normal",
    entrada: { regiao: "Norte", peso: 8, tipoEntrega: "normal" },
    esperado: { valorBase: 20, adicionalPeso: 6, adicionalExpressa: 0, total: 26 }
  },
  {
    cenario: "Norte/Nordeste, acima de 5kg, entrega expressa",
    entrada: { regiao: "Norte", peso: 8, tipoEntrega: "expressa" },
    esperado: { valorBase: 20, adicionalPeso: 6, adicionalExpressa: 13, total: 39 }
  }
];

for (const { cenario, entrada, esperado } of casosDaTabelaDeDecisao) {
  test(`tabela de decisao: ${cenario}`, () => {
    assert.deepEqual(calcularFrete(entrada), esperado);
  });
}
