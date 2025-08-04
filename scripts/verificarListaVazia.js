const mensagemVazia = document.querySelector('.mensagem-vazia');

function verificarListaVazia(listaDeCompras) {
    const itensDaLista = listaDeCompras.querySelectorAll("li");
    if (itensDaLista.length === 0) {
        mensagemVazia.style.display = "block"
    } else {
        mensagemVazia.style.display = "none"
    }
}

export default verificarListaVazia;