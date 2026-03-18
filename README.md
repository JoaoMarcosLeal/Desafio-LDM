# Desafio-LDM
Sistema para gerenciamento de uma coleção de jogos de tabuleiro (Board Games).

Este projeto é composto por um **Backend** em NestJS com Prisma ORM e um **Frontend** em React com Vite.

## Pré-requisitos
- [Node.js](https://nodejs.org/) (v18 ou superior recomendado)
- [PostgreSQL](https://www.postgresql.org/) instalado e rodando

---

## Passo a Passo para Execução

### 1. Clonar o repositório
```bash
git clone https://github.com/seu-usuario/desafio-ldm.git
cd desafio-ldm
```

### 2. Configuração do Backend
Entre na pasta do backend e instale as dependências:
```bash
cd backend
npm install
```

#### Configurar Variáveis de Ambiente
Crie um arquivo `.env` na raiz da pasta `backend/` e adicione a URL do seu banco de dados PostgreSQL:
```env
DATABASE_URL="postgresql://USUARIO:SENHA@localhost:5432/NOME_DO_BANCO?schema=public"
```
*Substitua `USUARIO`, `SENHA` e `NOME_DO_BANCO` pelas suas credenciais locais.*

#### Configurar o Banco de Dados
Execute as migrações para criar as tabelas e, em seguida, popule o banco com dados iniciais (seed):
```bash
# Rodar migrações
npx prisma migrate dev --name init

# Popular o banco (opcional, mas recomendado para testar)
npx prisma db seed
```

#### Iniciar o Backend
```bash
npm run start:dev
```
O servidor estará rodando em `http://localhost:3000`.

---

### 3. Configuração do Frontend
Abra um novo terminal na raiz do projeto, entre na pasta do frontend e instale as dependências:
```bash
cd frontend
npm install
```

#### Iniciar o Frontend
```bash
npm run dev
```
O frontend estará acessível em `http://localhost:5173`.

---

## Estrutura do Projeto
- `backend/`: API REST construída com NestJS, Prisma e PostgreSQL.
- `frontend/`: Interface construída com React, TypeScript, Vite e Bootstrap.

## Funcionalidades
- Listagem de jogos de tabuleiro.
- Filtros por categoria e mecânica.
- Visualização de detalhes de cada jogo.
- Edição e exclusão de jogos.
