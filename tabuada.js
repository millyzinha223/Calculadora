// tabuada.js

function gerar() {
  const numero = document.getElementById("num").value;
  const resultado = document.getElementById("tabRes");
  resultado.innerHTML = ""; // limpa resultados anteriores

  if (numero === "" || isNaN(numero)) {
    resultado.innerHTML = "Digite um número válido!";
    return;
  }

  for (let i = 1; i <= 10; i++) {
    resultado.innerHTML += `${numero} x ${i} = ${numero * i}<br>`;
  }
}
