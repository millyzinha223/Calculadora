let display = document.getElementById("display");
let hist = document.getElementById("historico");


function  add(val) {
display.value += val;
}
function clearDisplay() {
display.value = "";
}
function delChar() {
display.value = display.value.slice(0, -1);
}
function percent() {
if(display.value) display.value = display.value / 100;
}
function sqrt() {
if(display.value) display.value = Math.sqrt(display.value);
}
function calc() {
try {
const result = eval(display.value);
hist.innerHTML += `${display.value} = ${result}<br>`;
display.value = result;
} catch {
display.value = "Erro";
}
}
document.addEventListener("keydown", (e) => {
const allowed = "0123456789+-*/.";
if (allowed.includes(e.key)) display.value += e.key;
if (e.key === "Enter") calc();
if (e.key === "Backspace") delChar();
});