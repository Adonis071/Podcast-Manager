# Podcast Manager API

API REST desenvolvida em **Node.js** e **TypeScript** para gerenciamento de episódios de podcasts, estruturada em arquitetura em camadas com persistência em **PostgreSQL** via **Docker**.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)

---

## Sobre o Projeto

O projeto oferece um CRUD completo para cadastro, listagem, filtragem, atualização e remoção de episódios de podcasts. O foco da implementação é aplicar fundamentos sólidos de arquitetura backend, separação clara de responsabilidades, tipagem estática e tratamento semântico de respostas HTTP (`400 Bad Request`, `404 Not Found` e `500 Internal Server Error`).

---

## Arquitetura

A aplicação segue o padrão em camadas para isolar regras de negócio, comunicação HTTP e acesso ao banco de dados:

```text
src/
├── routes/         # Mapeamento das rotas e métodos HTTP
├── controllers/    # Recebimento das requisições, tratamento de exceções e respostas HTTP
├── services/       # Regras de negócio e validação de entrada antes do acesso ao banco
├── repositories/   # Camada de persistência e consultas SQL no PostgreSQL (Repository Pattern)
├── models/         # Interfaces e tipagens TypeScript das entidades
└── database/       # Configuração da conexão com o PostgreSQL
```

### Principais práticas aplicadas
- **Repository Pattern:** desacoplamento entre a lógica de negócio e a camada de acesso ao banco de dados.
- **Contratos com TypeScript:** interfaces explícitas e tipagem estrita para garantir integridade dos dados entre camadas.
- **Validação em camadas:** requisições com JSON inválido ou parâmetros obrigatórios vazios são barradas antes de consultar o banco.
- **Estabilidade e tratamento de erros:** blocos `try/catch` nos controllers com verificação de `res.headersSent` para garantir encerramento seguro das requisições sem vazar detalhes internos do servidor.
- **Ambiente containerizado:** banco de dados PostgreSQL isolado com Docker Compose para reprodutibilidade local.

---

## Tecnologias Utilizadas

- **Runtime:** Node.js
- **Linguagem:** TypeScript
- **Banco de Dados:** PostgreSQL
- **Infraestrutura:** Docker e Docker Compose

---

## Endpoints da API

URL base local: `http://localhost:3333`

| Método | Rota | Descrição | Status Esperados |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/podcast` | Lista todos os episódios cadastrados | `200`, `204`, `500` |
| `GET` | `/api/podcast/filter?p={nome}` | Filtra episódios pelo nome do podcast | `200`, `400`, `404`, `500` |
| `POST` | `/api/podcast/add` | Cadastra um novo episódio | `201`, `400`, `500` |
| `PUT` | `/api/podcast/update?videoId={id}` | Atualiza os dados de um episódio existente | `200`, `400`, `404`, `500` |
| `DELETE` | `/api/podcast/delete?videoId={id}` | Remove um episódio pelo `videoId` | `200`, `400`, `404`, `500` |

### Exemplo de Payload (`POST` / `PUT`)

```json
{
  "podCastName": "podpah",
  "episode": "FONTINNELE - Podpah #1110",
  "videoId": "udy33WnpYp4",
  "categories": [
    "entretenimento",
    "games",
    "humor"
  ]
}
```

### Tratamento de Erros

- **`400 Bad Request`:** retornado quando o corpo JSON está ausente/malformado ou quando parâmetros obrigatórios (como `videoId` ou `p`) não são informados corretamente.
- **`404 Not Found`:** retornado quando a requisição é válida, mas o registro solicitado não existe no banco de dados.
- **`500 Internal Server Error`:** retornado em falhas inesperadas de infraestrutura ou banco de dados, mantendo os detalhes técnicos registrados apenas nos logs do servidor.

---

## Como Executar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) (v18 ou superior)
- [Docker](https://www.docker.com/) e Docker Compose

### Passo a passo

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/Adonis071/Podcast-Manager-.git](https://github.com/Adonis071/Podcast-Manager-.git)
   cd Podcast-Manager-
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   Copie o arquivo de exemplo e preencha com suas credenciais locais:
   ```bash
   cp .env.example .env
   ```

   Estrutura esperada no `.env`:
   ```env
   PORT=3333

   # Credenciais do Postgres
   POSTGRES_USER=seu_usuario
   POSTGRES_PASSWORD=sua_senha
   POSTGRES_DB=podcasts_db

   # URL completa de conexão para o driver
   DATABASE_URL=postgresql://seu_usuario:sua_senha@localhost:5432/podcasts_db
   ```

4. **Suba o banco de dados PostgreSQL:**
   ```bash
   docker compose up -d
   ```

   Para confirmar que o banco está pronto para aceitar conexões:
   ```bash
   docker compose logs --tail=20
   ```

5. **Inicie a aplicação:**
   ```bash
   npm run start:dev
   ```

---

## Autor

**Adonis Pantoja**
- GitHub: [@Adonis071](https://github.com/Adonis071)