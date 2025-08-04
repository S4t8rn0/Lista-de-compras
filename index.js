import { criarItemDaLista } from "./scripts/criarItemDaLista.js";
import verificarListaVazia from "./scripts/verificarListaVazia.js";

const listaDeCompras = document.getElementById("lista-de-compras");
const botaoAdicionar= document.getElementById("adicionar-item");
const inputItem = document.getElementById('input-item');

function adicionarItem(evento) {
    evento.preventDefault();
    const itemLista = criarItemDaLista();
    listaDeCompras.appendChild(itemLista);
    verificarListaVazia(listaDeCompras);
}

botaoAdicionar.addEventListener('click', adicionarItem);

inputItem.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') {
        adicionarItem(evento);
    }
})

verificarListaVazia(listaDeCompras);