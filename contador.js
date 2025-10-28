const contador = document.querySelector('#contador');
const decrementar = document.querySelector('#decrementar');
const zerar = document.querySelector('#zerar');
const incrementar = document.querySelector('#incrementar');

let numero = 0;

contador.textContent = numero;

decrementar.addEventListener('click', () => {
    numero = numero -1;
    contador.textContent = numero;
});

zerar.addEventListener('click', () => {
    numero = 0;
    contador.textContent = numero;
})

incrementar.addEventListener('click', () => {
    numero = numero =1;
    contador.textContent = numero;
})