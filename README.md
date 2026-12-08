# portfolio-angular

### Aula 29: O portfólio publicado

**Site:** https://kelvin2026254.github.io/portfolio-angular/

O front-end do portfólio é publicado no **GitHub Pages**, que utiliza os arquivos gerados na pasta `docs/` deste repositório.

A API em Node.js e o banco de dados MariaDB continuam funcionando no Codespace. Por isso, mesmo que o site publicado continue abrindo, os projetos não poderão ser carregados enquanto o Codespace estiver desligado. Nesse caso, o site exibirá uma mensagem informando que não foi possível carregar os projetos.

**Para publicar novamente depois de modificar o front-end, execute os comandos:**

```bash
cd portfolio-react
npm run publicar
cd ..
git add docs portfolio-react
git commit -m "Publica o Portfolio"
git push
```

O comando `npm run publicar` gera os arquivos de produção do React na pasta `docs/` e cria uma cópia do `index.html` com o nome `404.html`, ajudando o GitHub Pages a lidar com as rotas do React Router.

**Antes de apresentar o site para outras pessoas:**

1. Abra o Codespace.
2. Inicie o MariaDB:
   ```bash
   sudo service mariadb start
   ```
3. Inicie a API:
   ```bash
   cd api-node
   node server.js
   ```
4. Na aba **PORTS** do Codespace, configure a porta `3000` como **Public**.

A porta pode voltar para **Private** quando o Codespace for reiniciado. Por isso, confira essa configuração sempre que iniciar o ambiente novamente.

### Aula 28: Rotas, login e cadastro de projetos

O front-end possui duas rotas: `/`, que exibe o portfólio, e `/gestao`, que apresenta a área de gerenciamento. A navegação entre essas páginas é realizada pelo **React Router**.

Na área de gestão, o usuário realiza o login informando e-mail e senha. O front-end envia esses dados para a API por meio de `POST /api/login`. Quando as credenciais são válidas, a API retorna um token JWT, que é armazenado no navegador.

Esse token é enviado no cabeçalho `Authorization`, no formato `Bearer`, nas requisições protegidas da API. Assim, o usuário autenticado pode cadastrar projetos por meio de `POST /api/projetos`.

Para acessar a área de gestão, é necessário que o usuário esteja cadastrado no banco de dados, conforme explicado na Aula 24.

**Para criar um usuário, execute no terminal:**

```bash
cd api-node
node criar-usuario.js usuario@exemplo.com SENHA_DE_EXEMPLO
```

Substitua o e-mail e a senha de exemplo pelos dados desejados para o novo usuário.

Após o cadastro, utilize essas credenciais na tela de login da rota `/gestao`.

### Aula 27: Os projetos vêm da API

O front-end busca os projetos e o catálogo de tecnologias diretamente na API em Node.js, utilizando `fetch` dentro de `useEffect`.

O endereço da API fica centralizado no arquivo `portfolio-react/src/api.js`.

O arquivo `portfolio-react/src/projetos.js` foi removido, pois os dados dos projetos agora vêm do banco de dados por meio da API.

Para visualizar os dados, é necessário iniciar o MariaDB e o servidor Node.js. A porta 3000 da API deve estar configurada como **Public** no Codespace.

**Comandos para iniciar:**

```bash
sudo service mariadb start
cd api-node
export JWT_SECRET="SEU_SEGREDO_DE_EXEMPLO"
node server.js
```

Com a API em execução, o front-end React consegue buscar e exibir os projetos e as tecnologias.

O valor apresentado para `JWT_SECRET` é apenas ilustrativo. No ambiente real, utilize um segredo novo, privado e armazenado com segurança.

### Aula 26: estado, lista e formulário

Os projetos saíram do `App.jsx` e moram em `src/projetos.js`. A tela os desenha com `map`.

O formulário de contato (`src/Contato.jsx`) guarda o que a pessoa digita no estado, com `useState`.

Ele ainda não envia nada: apenas avisa e limpa os campos. O envio de verdade chega com a API.

### Aula 25: o Portfolio em React

O front novo nasce em `portfolio-react/` (Vite + React), ao lado do Angular. Para rodar:

```bash
cd portfolio-react
npm install
npm run dev
```

A tela abre na porta 5173. Por enquanto, os projetos são fixos no `src/App.jsx`; a Aula 27 os traz da API.

### Aula 24: autenticação com token

Quem escreve precisa de um token. Antes do primeiro uso, crie a tabela de usuários e o dono:

```bash
sudo mariadb dwii_db < sql/usuarios.sql
cd api-node
npm install
node criar-usuario.js usuario@exemplo.com SENHA_DE_EXEMPLO
```

A API utiliza a variável de ambiente `JWT_SECRET`. Configure-a antes de iniciar o servidor:

```bash
export JWT_SECRET="SEU_SEGREDO_DE_EXEMPLO"
node server.js
```

O token é gerado no login e deve ser enviado no cabeçalho `Authorization: Bearer` para criar, atualizar e excluir projetos.

### Aula 23: operações da API

A API em uso é a de `api-node/`. Os arquivos `api/*.php` e `conexao.php` ficam no repositório como histórico do segundo trimestre.

As seis operações foram testadas com `curl -i`.

#### 1. Login — POST /api/login

Comando:

```bash
curl -i -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"usuario@exemplo.com","senha":"SENHA_DE_EXEMPLO"}'
```

Resposta:

```http
HTTP/1.1 200 OK
```

```json
{
  "token": "[TOKEN GERADO PELA API]",
  "usuario": {
    "id": 1,
    "email": "usuario@exemplo.com"
  }
}
```

O token foi ocultado neste README. Para as próximas operações, utilize o token retornado pelo seu próprio login.

#### 2. Listar projetos — GET /api/projetos

Comando:

```bash
curl -i http://localhost:3000/api/projetos
```

Resposta:

```http
HTTP/1.1 200 OK
```

```json
[
  {
    "id": 2,
    "nome": "Sistema de Biblioteca",
    "descricao": "CRUD de acervo e emprestimos, com busca e relatorios.",
    "tecnologias": "PHP, MariaDB, Bootstrap",
    "link_github": "https://github.com/usuario/biblioteca",
    "ano": 2025
  },
  {
    "id": 4,
    "nome": "Loja Virtual (prototipo)",
    "descricao": "Catalogo de produtos com carrinho e checkout simulado.",
    "tecnologias": "PHP, MariaDB, JavaScript",
    "link_github": "https://github.com/usuario/loja",
    "ano": 2024
  },
  {
    "id": 5,
    "nome": "API de Clima",
    "descricao": "Microsservico que consome uma API publica e devolve a previsao em JSON.",
    "tecnologias": "PHP, REST",
    "link_github": "https://github.com/usuario/clima",
    "ano": 2026
  },
  {
    "id": 6,
    "nome": "Jogo da Velha (em construcao)",
    "descricao": "Jogo da velha local - ainda em desenvolvimento.",
    "tecnologias": "JavaScript, HTML",
    "link_github": null,
    "ano": 2026
  },
  {
    "id": 56,
    "nome": "Projeto com tranca",
    "descricao": "",
    "tecnologias": "",
    "link_github": "",
    "ano": 2026
  },
  {
    "id": 57,
    "nome": "Projeto com tranca",
    "descricao": "",
    "tecnologias": "",
    "link_github": "",
    "ano": 2026
  },
  {
    "id": 58,
    "nome": "Qualquer um cria",
    "descricao": "",
    "tecnologias": "",
    "link_github": "",
    "ano": 2026
  },
  {
    "id": 59,
    "nome": "Qualquer um cria",
    "descricao": "",
    "tecnologias": "",
    "link_github": "",
    "ano": 2026
  },
  {
    "id": 61,
    "nome": "Projeto README",
    "descricao": "",
    "tecnologias": "",
    "link_github": "",
    "ano": 2026
  }
]
```

#### 3. Buscar projeto por ID — GET /api/projetos/:id

Comando:

```bash
curl -i http://localhost:3000/api/projetos/5
```

Resposta:

```http
HTTP/1.1 200 OK
```

```json
{
  "id": 5,
  "nome": "API de Clima",
  "descricao": "Microsservico que consome uma API publica e devolve a previsao em JSON.",
  "tecnologias": "PHP, REST",
  "link_github": "https://github.com/usuario/clima",
  "ano": 2026
}
```

#### 4. Criar projeto — POST /api/projetos

Comando:

```bash
curl -i -X POST http://localhost:3000/api/projetos \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"nome":"Projeto README","ano":2026}'
```

Resposta:

```http
HTTP/1.1 201 Created
```

```json
{
  "id": 62
}
```

#### 5. Atualizar projeto — PUT /api/projetos/:id

Comando:

```bash
curl -i -X PUT http://localhost:3000/api/projetos/62 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"nome":"Projeto README atualizado","ano":2026}'
```

Resposta:

```http
HTTP/1.1 200 OK
```

```json
{
  "mensagem": "Projeto atualizado."
}
```

#### 6. Excluir projeto — DELETE /api/projetos/:id

Comando:

```bash
curl -i -X DELETE http://localhost:3000/api/projetos/62 \
  -H "Authorization: Bearer $TOKEN"
```

Resposta:

```http
HTTP/1.1 204 No Content
```

A resposta não possui corpo, pois o projeto foi excluído com sucesso.

### Aula 22: a API lê do banco

Antes de subir a API, o MariaDB precisa estar ligado:

```bash
sudo service mariadb start
cd api-node
export JWT_SECRET="SEU_SEGREDO_DE_EXEMPLO"
node server.js
```

Rotas que leem do banco `dwii_db`:

```bash
curl -i http://localhost:3000/api/projetos
curl -i http://localhost:3000/api/projetos/5
curl -i http://localhost:3000/api/tecnologias
```

### Configuração do banco de dados

O arquivo SQL disponível neste repositório é `sql/usuarios.sql`, utilizado para criar a tabela de usuários. Não há um arquivo `setup.sql` no projeto.

### Autoavaliação

Consegui implementar e testar as operações de login, listagem, busca, criação, atualização e exclusão de projetos, utilizando autenticação com JWT nas operações de escrita.