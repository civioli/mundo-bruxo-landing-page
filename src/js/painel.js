const imagensPainel = document.querySelectorAll('.castelohogwarts div');
const setaAvancar = document.getElementById('btn-avancar');
const setaVoltar = document.getElementById('btn-voltar');

let imagemAtual = 0;

function esconderImagens() {
    imagensPainel.forEach(imagem => {
        imagem.classList.remove('mostrar');
    });
}

function mostrarImagem() {
    imagensPainel[imagemAtual].classList.add('mostrar');
}

setaAvancar.addEventListener('click', function (evento) {
    evento.preventDefault(); // Evita que a página role para o topo ao clicar no link

    const totalDeImagens = imagensPainel.length - 1;
    if (imagemAtual === totalDeImagens) {
        return; // Se já estiver na última imagem, para aqui
    }

    imagemAtual++;

    esconderImagens();
    mostrarImagem();
});

setaVoltar.addEventListener('click', function (evento) {
    evento.preventDefault(); // Evita que a página role para o topo ao clicar no link

    if (imagemAtual === 0) {
        return; // Se já estiver na primeira imagem, para aqui
    }

    imagemAtual--;

    esconderImagens();
    mostrarImagem();
});