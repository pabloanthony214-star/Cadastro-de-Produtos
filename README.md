# Cadastro de Produtos (Front + Back Integrados)

Este projeto nasceu por causa do meu professor, ele mandou eu fazer uma atividade que tem como objetivo: fazer a tela (Front-End) conversar de verdade com o servidor (Back-End).

Construí um sistema simples, direto ao ponto e totalmente funcional para cadastrar produtos, onde os dados não somem quando você fecha o navegador.

O que o sistema faz?

1 Cadastra sem enrolação: Você vê o formulário, digita o produto, preço, quantidade e pronto.
2 Sistema inteligente de IDs: O próprio código descobre quem é o último item da lista e cria o próximo número automático (1, 2, 3...).
3 Não aceita dados errados: O servidor barra na hora se alguém tentar cadastrar um produto sem nome, com preço zero ou com estoque negativo.
4 Atualiza sozinho: Assim que você clica em cadastrar, a tabela embaixo já se redesenha com o item novo.
5 Botão de Excluir: Adicionei um botão para deletar itens direto da lista se você errar alguma coisa.
6 Memória de longo prazo: Os dados ficam gravados em um arquivo dentro do computador. Pode desligar tudo e voltar amanhã que os produtos continuam lá.

O que usei para construir?

Nas Telas (Front-End): HTML5 para estruturar os campos, CSS3 para deixar o visual limpo e organizado, e JavaScript moderno (com a função fetch) para enviar as informações em segundo plano sem precisar dar "F5" na página.
No Motor (Back-End): Node.js junto com a biblioteca Express para criar o servidor e escutar os pedidos da tela.
Nos Guardados (Banco de Dados):** Um arquivo de texto comum chamado bancoDeDadosFalso.json. Usar um banco gigante e pesado profissional deixaria o aprendizado confuso, então esse arquivo simula perfeitamente um banco de dados real salvando tudo direto no disco rígido.

---

 Como as pastas ficaram organizadas?

```text
cadastro-produtos/
├── server.js                 # O cérebro do servidor (Back-End)
├── bancoDeDadosFalso.json    # Onde os produtos ficam salvos de verdade
├── package.json              # Onde ficam anotadas as bibliotecas do Node
└── public/                   # Tudo o que aparece no navegador (Front-End)
    ├── index.html            # Os botões e campos da página
    ├── style.css             # As cores e o visual do site
    └── script.js             # O cara que pega os dados da tela e manda pro servidor
```

---

Como rodar o projeto aí no seu computador?

Você só precisa ter o Node.js instalado. Depois, siga esses passos no terminal do VS Code:

1. Instale os pacotes necessários digitando:
   ```bash
   npm install
   ```
2. Ligue o servidor com o comando:
   ```bash
   node server.js
   ```
3. Agora abra o seu navegador e entre no link:
   ```text
   http://localhost:3000
   ```



Explicando a lógica:

1. O usuário clica no botão; o script.js junta o que foi digitado, transforma em texto estruturado (JSON) e joga pro servidor usando o garçom chamado Fetch (POST).
2. O servidor server.js pega esse texto, confere se as regras estão certas, abre o arquivo .json, joga o produto novo no fim da lista e fecha o arquivo salvando tudo.
3. A tela pede a lista atualizada de volta usando o Fetch (GET), o servidor entrega o texto e o JavaScript desenha as linhas da tabela uma por uma na tela do usuário.
