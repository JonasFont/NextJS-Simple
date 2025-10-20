# 🔐 Sistema de Login com Next.js + Redux + SessionStorage

Projeto didático criado para demonstrar o uso de **autenticação básica em aplicações Next.js**, utilizando **Redux Toolkit** para gerenciamento global de estado e **Session Storage** para persistência de sessão no navegador.

---

## 🧠 Sobre o Projeto

Este projeto implementa um **sistema de login simples** onde o usuário é autenticado localmente (sem backend).  
As credenciais são verificadas no front-end e os dados do usuário são salvos no `sessionStorage`.

Após o login, o usuário é redirecionado para uma **página protegida**, que só é acessível se estiver autenticado.

---

## 🚀 Tecnologias Utilizadas

- [Next.js 14+](https://nextjs.org/) — Framework React com SSR e rotas automáticas  
- [React 18+](https://react.dev/) — Biblioteca base para componentes  
- [Redux Toolkit](https://redux-toolkit.js.org/) — Gerenciamento global de estado  
- [SessionStorage API](https://developer.mozilla.org/pt-BR/docs/Web/API/Window/sessionStorage) — Armazenamento temporário da sessão do usuário  

---

## 🧩 Funcionalidades

✅ Login com usuário e senha (simulado)  
✅ Armazenamento da sessão via `sessionStorage`  
✅ Página protegida com verificação de autenticação  
✅ Logout global com Redux  
✅ Cabeçalho fixo e componente global  
✅ Redirecionamento automático caso o usuário não esteja logado  

---

## 🗂️ Estrutura do Projeto

meu-login/
├─ app/
│ ├─ layout.js → Layout global com Provider do Redux
│ ├─ page.js → Página principal protegida
│ ├─ login/
│ │ └─ page.js → Tela de login
│ └─ globals.css → Estilos globais
├─ components/
│ └─ Header.js → Cabeçalho com botão de logout
├─ store/
│ ├─ authSlice.js → Slice de autenticação Redux
│ └─ store.js → Configuração da store Redux
└─ package.json

## ⚙️ Como Executar o Projeto

### 1️⃣ Clonar o repositório


2️⃣ Instalar dependências
bash
Copiar código
npm install
3️⃣ Rodar o servidor de desenvolvimento
bash
Copiar código
npm run dev
O projeto estará disponível em:
📍 http://localhost:3000

🔑 Credenciais de Teste
Usuário	Senha
admin	1234

📘 Conceitos Ensinados
Diferença entre React (biblioteca) e Next.js (framework)

Gerenciamento de estado global com Redux Toolkit

Persistência de sessão no navegador

Proteção de rotas em aplicações client-side

Uso de hooks (useSelector, useDispatch, useRouter, useEffect, useState)

🧭 Diferença entre React e Next.js
React	                                            Next.js
Biblioteca para interfaces	                Framework completo
Roteamento manual (React Router)	          Roteamento automático (baseado em pastas)
Renderização client-side	                  Renderização híbrida (SSR/SSG)
Precisa de setup manual para SEO	          Otimizado para SEO nativamente
Ideal para SPAs	Ideal para aplicações escaláveis e otimizadas

👨‍🏫 Autor
Professor Jonas Gomes
💻 Desenvolvedor e educador em tecnologia, com foco em programação, jogos e robótica.



📄 Licença
Este projeto está sob a licença MIT — sinta-se à vontade para utilizar em aulas e estudos.
