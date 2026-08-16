const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const JSON_FILE = path.join(__dirname, 'bancoDeDadosFalso.json');

// Permite que o Express entenda dados enviados em formato JSON
app.use(express.json());

// Disponibiliza os arquivos da pasta 'public' (HTML, CSS, JS do Front)
app.use(express.static(path.join(__dirname, 'public')));

// ETAPA 10 e 18 — Rota para CADASTRAR um produto (POST)
app.post('/produtos', (req, res) => {
    const { nome, preco, quantidade } = req.body;

    // ETAPA 18 — Validações no Back-End
    if (!nome || nome.trim() === "") {
        return res.status(400).json({ erro: "O nome do produto não pode ser vazio." });
    }
    if (Number(preco) <= 0) {
        return res.status(400).json({ erro: "O preço deve ser maior que zero." });
    }
    if (Number(quantidade) < 0) {
        return res.status(400).json({ erro: "A quantidade não pode ser negativa." });
    }

    // Lendo o arquivo JSON atual
    fs.readFile(JSON_FILE, 'utf-8', (err, data) => {
        if (err) {
            return res.status(500).json({ erro: "Erro ao ler o banco de dados." });
        }

        // Transforma o texto do JSON em um Array de JavaScript
        const produtos = JSON.parse(data);

        // ETAPA 11 — Gerando o ID automaticamente
        const novoId = produtos.length > 0 ? produtos[produtos.length - 1].id + 1 : 1;

        // Criando o novo objeto de produto
        const novoProduto = {
            id: novoId,
            nome: nome,
            preco: Number(preco),
            quantidade: Number(quantidade)
        };

        // Adiciona o novo produto na lista
        produtos.push(novoProduto);

        // Salva a lista atualizada de volta no arquivo JSON (convertendo para texto)
        fs.writeFile(JSON_FILE, JSON.stringify(produtos, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ erro: "Erro ao salvar o produto." });
            }
            // Retorna o produto cadastrado com sucesso
            res.status(201).json(novoProduto);
        });
    });
});

// ETAPA 13 — Rota para BUSCAR os produtos (GET)
app.get('/produtos', (req, res) => {
    fs.readFile(JSON_FILE, 'utf-8', (err, data) => {
        if (err) {
            return res.status(500).json({ erro: "Erro ao buscar os produtos." });
        }
        // Envia o texto do JSON direto para o navegador
        res.send(data);
    });
});

// DESAFIO EXTRA — Rota para EXCLUIR um produto (DELETE)
app.delete('/produtos/:id', (req, res) => {
    const idParaExcluir = Number(req.params.id);

    fs.readFile(JSON_FILE, 'utf-8', (err, data) => {
        if (err) return res.status(500).json({ erro: "Erro ao ler banco de dados." });

        let produtos = JSON.parse(data);
        
        // Filtra a lista, mantendo apenas os produtos que NÃO têm o ID escolhido
        produtos = produtos.filter(p => p.id !== idParaExcluir);

        fs.writeFile(JSON_FILE, JSON.stringify(produtos, null, 2), (err) => {
            if (err) return res.status(500).json({ erro: "Erro ao deletar produto." });
            res.json({ mensagem: "Produto excluído com sucesso!" });
        });
    });
});

// Inicia o servidor na porta 3000
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
