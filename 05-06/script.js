/*
    Projeto: Sistema de Inventário Arcano de Valdrik
    Autor: Aluno SENAI
*/

// Classe Item
class Item {

    constructor(id, nome, preco, categoria, quantidade, imagem) {
        this.id = id;
        this.nome = nome;
        this.preco = preco;
        this.categoria = categoria;
        this.quantidade = quantidade;
        this.imagem = imagem;
    }

    calcularSubtotal() {
        return this.preco * this.quantidade;
    }
}

// Inventário original (imutável)
const inventarioOriginal = [
    new Item(1, "Espada de Aço Valiriano", 500, "Armas", 1, "1.png"),
    new Item(2, "Escudo de Carvalho", 180, "Defesa", 4, "2.png"),
    new Item(3, "Poção de Cura Maior", 50, "Poções", 10, "3.png"),
    new Item(4, "Elixir de Mana Azul", 75, "Poções", 2, "4.png")
];

// Mochila exibida na tela
let mochilaExibicao = [...inventarioOriginal];

let larguraTela = window.innerWidth;
let alturaTela = window.innerHeight;

const inventario = document.getElementById("inventario");
const resultado = document.getElementById("resultado");
const painelJanela = document.getElementById("painelJanela");

// Atualiza painel de tamanho
function atualizarPainel() {

    larguraTela = window.innerWidth;
    alturaTela = window.innerHeight;

    painelJanela.textContent =
        `Largura: ${larguraTela}px | Altura: ${alturaTela}px`;
}

// Requisito onresize
window.onresize = atualizarPainel;

atualizarPainel();

// Renderização com forEach
function desenharMochilaNaTela(listaItens) {

    inventario.innerHTML = "";

    listaItens.forEach(item => {

        const card = document.createElement("div");

        if (item.quantidade < 3) {
            card.classList.add("card", "critico");
        } else {
            card.classList.add("card");
        }

        // Operador ternário
        const aviso =
            item.quantidade < 3
                ? '<span class="alerta">ACABANDO!</span>'
                : '';

        card.innerHTML = `
            <img src="${item.imagem}" alt="${item.nome}">

            <h2>${item.nome}</h2>

            <p><strong>Categoria:</strong> ${item.categoria}</p>

            <p><strong>Preço:</strong> ${item.preco.toFixed(2)} ouro</p>

            <p><strong>Quantidade:</strong> ${item.quantidade}</p>

            <p><strong>Subtotal:</strong>
            ${item.calcularSubtotal().toFixed(2)} ouro</p>

            ${aviso}
        `;

        inventario.appendChild(card);
    });
}

desenharMochilaNaTela(mochilaExibicao);

// Formulário
document
    .getElementById("formItem")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const nome =
            document.getElementById("nome").value;

        const preco =
            Number(document.getElementById("preco").value);

        const categoria =
            document.getElementById("categoria").value;

        const quantidade =
            Number(document.getElementById("quantidade").value);

        const imagem =
            document.getElementById("imagem").value;

        const novoItem = new Item(
            Date.now(),
            nome,
            preco,
            categoria,
            quantidade,
            imagem
        );

        mochilaExibicao.push(novoItem);

        desenharMochilaNaTela(mochilaExibicao);

        this.reset();
    });

// map()
document
    .getElementById("btnDesconto")
    .addEventListener("click", () => {

        const itensComDesconto =
            mochilaExibicao.map(item => {

                return new Item(
                    item.id,
                    item.nome,
                    item.preco * 0.9,
                    item.categoria,
                    item.quantidade,
                    item.imagem
                );
            });

        mochilaExibicao = itensComDesconto;

        desenharMochilaNaTela(mochilaExibicao);
    });

// filter()
document
    .getElementById("btnFiltro")
    .addEventListener("click", () => {

        const pocoes =
            mochilaExibicao.filter(item =>
                item.categoria === "Poções"
            );

        desenharMochilaNaTela(pocoes);
    });

// Mostrar tudo
document
    .getElementById("btnInventario")
    .addEventListener("click", () => {

        desenharMochilaNaTela(mochilaExibicao);
    });

// for clássico + &&
document
    .getElementById("btnOuro")
    .addEventListener("click", () => {

        if (
            mochilaExibicao.length > 0 &&
            larguraTela > 480
        ) {

            let total = 0;

            for (
                let i = 0;
                i < mochilaExibicao.length;
                i++
            ) {

                total +=
                    mochilaExibicao[i].calcularSubtotal();
            }

            resultado.classList.remove("erro");

            resultado.textContent =
                `Total de Ouro: ${total.toFixed(2)} moedas`;
        }
        else {

            resultado.classList.add("erro");

            resultado.textContent =
                "Erro: Tela muito pequena para abrir o baú!";
        }
    });