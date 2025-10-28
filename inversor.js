
const corpo = document.getElementById("corpo");
const botao = document.getElementById("botao");


botao.addEventListener('click', () => {
    const cor = window.getComputedStyle(corpo).backgroundColor;
    console.log(cor)

    if(cor === "rgb(0, 0, 0)"){
        corpo.style.backgroundColor = 'rgb(255,255,255)';
        botao.style.backgroundColor = 'rgb(0,0,0)'

        return
        
    } 
        corpo.style.backgroundColor = '#000';
        botao.style.backgroundColor = '#FFF';


})