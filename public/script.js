const form = document.getElementById('formProduto');
const tabelaCorpo = document.getElementById('tabelaCorpo');

// ETAPA 17 — vai começar a busca assim que a página carrega
document.addEventListener('DOMContentLoaded', buscarProdutos);

// ETAPA 8 — Captura o envio do formulário
form.addEventListener('submit', async (event) => {
    event.preventDefault(); // Impede a página de recarregar sozinha

    const nome = document.getElementById('nome').value;
    const preco = document.getElementById('preco').value;
    const quantidade = document.getElementById('quantidade').value;

    // Monta o objeto do produto
    const produto = { nome, preco, quantidade };

    // ETAPA 9 — Envia o produto para o servidor usando POST e Fetch
    try {
        const resposta = await fetch('/produtos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(produto) // Transforma o objeto JS em texto JSON
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            alert(`Erro: ${resultado.erro}`);
        } else {
            // ETAPA 16 — Sucesso! Limpa o formulário e atualiza a tabela
            form.reset();
            buscarProdutos();
        }
    } catch (erro) {
        console.error("Erro ao cadastrar:", erro);
    }
});

// ETAPA 14 — Busca os produtos no Back-End (GET)
async function buscarProdutos() {
    try {
        const resposta = await fetch('/produtos');
        const produtos = await resposta.json();

        // Limpa a tabela antes de desenhar para não duplicar dados antigos
        tabelaCorpo.innerHTML = '';

        // ETAPA 15 — Percorre o array e insere as linhas na tabela HTML
        produtos.forEach(produto => {
            const linha = document.createElement('tr');

            linha.innerHTML = `
                <td>${produto.id}</td>
                <td>${produto.nome}</td>
                <td>R$ ${Number(produto.preco).toFixed(2).replace('.', ',')}</td>
                <td>${produto.quantidade}</td>
                <td>
                    <button class="btn-excluir" onclick="excluirProduto(${produto.id})">Excluir</button>
                </td>
            `;

            tabelaCorpo.appendChild(linha);
        });
    } catch (erro) {
        console.error("Erro ao buscar produtos:", erro);
    }
}

// DESAFIO EXTRA — Função que chama a rota DELETE no Back-End
async function excluirProduto(id) {
    if (confirm("Tem certeza que deseja excluir este produto?")) {
        try {
            const resposta = await fetch(`/produtos/${id}`, {
                method: 'DELETE'
            });

            if (resposta.ok) {
                buscarProdutos(); // Atualiza a tabela após excluir
            } else {
                alert("Erro ao excluir o produto.");
            }
        } catch (erro) {
            console.error("Erro ao excluir:", erro);
        }
    }
}
