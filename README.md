# Comunica UEPB

Portal e chatbot de educação midiática e combate à desinformação, do projeto de extensão Comunica UEPB (UEPB).

## O que tem aqui

- `frontend/`: o site
- `backend/`: o servidor e o chatbot
- `docs/`: documentos do projeto

## Equipe

- Front-end: Thierry, Erika, Jonas
- Back-end: Miguel, Joaquim, Thayná
- Chatbot: Kleber, Jamily, Pamela

## Antes de começar

Instale o **Node.js (versão LTS)**, o **Git** e o **VS Code**.
No Windows, use o **Git Bash** como terminal.

## Como rodar

Baixe o projeto:

```bash
git clone https://github.com/SEU-USUARIO/comunica-uepb.git
```

Site (front-end):

```bash
cd comunica-uepb/frontend
npm install
npm run dev
```

Abre em http://localhost:5173

Servidor (back-end), em outro terminal:

```bash
cd comunica-uepb/backend
npm install
cp .env.example .env
npm run dev
```

Teste em http://localhost:3000/api/saude

Para parar, aperte `Ctrl + C`.

## Como trabalhar em grupo

Nunca altere a `main` direto. Para cada tarefa:

1. `git checkout main` e `git pull` (atualiza)
2. `git checkout -b feature/nome-da-tarefa` (cria sua branch)
3. Faça suas alterações
4. `git add .` e `git commit -m "feat: o que você fez"`
5. `git push -u origin feature/nome-da-tarefa`
6. No GitHub, abra um **Pull Request** e peça a revisão de um colega

## Regras

- Nomes de arquivos e pastas sempre em minúsculas, sem espaços e sem acentos
- Nunca envie o arquivo `.env` ao GitHub
- Cada pessoa trabalha na pasta da sua frente
