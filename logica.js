
/*  função trocarTema*/
function trocarTema() {

    const letras = '0123456789ABCDEF'

    let cor = '#';


    for (let i = 0; i < 6; i++) {
        cor = cor + letras[Math.floor(Math.random() * letras.length)]


    }

    let fundoDaPagina = document.getElementById("corpo")

    fundoDaPagina.style.backgroundColor = cor




}

trocarTema()


function gerarCor() {

    const letras = '0123456789ABCDEF'

    let cor = '#';


    for (let i = 0; i < 6; i++) {
        cor = cor + letras[Math.floor(Math.random() * letras.length)]


    }

    let fundoDaPagina = document.getElementById("corResultado")
    

    let resultadoCor = document.getElementById("resultadoCor")
    resultadoCor.style.color='white'
    resultadoCor.innerText = cor


    fundoDaPagina.style.backgroundColor = cor

}

