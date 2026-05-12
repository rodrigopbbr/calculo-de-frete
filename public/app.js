import { calcularFrete } from "./frete.js";

const form = document.querySelector("#form-frete");
const valorFinal = document.querySelector("#valor-final");
const baseRegiao = document.querySelector("#base-regiao");
const adicionalPeso = document.querySelector("#adicional-peso");
const adicionalExpressa = document.querySelector("#adicional-expressa");
const moeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

function lerDadosDoFormulario() {
  const dados = new FormData(form);

  return {
    peso: dados.get("peso"),
    regiao: dados.get("regiao"),
    tipoEntrega: dados.get("tipoEntrega")
  };
}

function atualizarResultado() {
  const resultado = calcularFrete(lerDadosDoFormulario());

  valorFinal.textContent = moeda.format(resultado.total);
  baseRegiao.textContent = moeda.format(resultado.valorBase);
  adicionalPeso.textContent = moeda.format(resultado.adicionalPeso);
  adicionalExpressa.textContent = moeda.format(resultado.adicionalExpressa);
}

form.addEventListener("input", atualizarResultado);
form.addEventListener("change", atualizarResultado);

atualizarResultado();
