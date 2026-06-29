# 🚀 Landing Page + Blog

Este projeto surgiu com um objetivo de estudar a criação de uma aplicação moderna utilizando as principais tecnologias do ecossistema React e do Next.js.

A aplicação segue as recomendações de RSC Patterns do NextJs.

---

# O que a aplicação faz?

- Landing Page totalmente responsiva em mobile-first;
- Blog com posts escritos em Markdown;
- Geração automática de páginas;
- Rotas dinâmicas;
- Componentes reutilizáveis;
- Arquitetura organizada para facilitar manutenção e escalabilidade.

---

# Tecnologias

Durante o desenvolvimento utilizei:

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- Shadcn UI
- Radix UI
- Zod
- Content Collections

---

# 📚 Arquitetura

```
src
├── app
├── components
│   ├── sections
│   └── ui
├── hooks
├── lib
├── styles

content
└── posts
```

---

# Evolução do projeto

A primeira versão do estudo foi desenvolvida utilizando o **Pages Router**, justamente para compreender a arquitetura tradicional do framework.

Após concluir essa etapa, migrei toda a aplicação para o **App Router**, adotando a estrutura recomendada pelas versões mais recentes do Next.js.

A migração foi feita de forma gradual e todos os commits foram preservados, permitindo acompanhar cada etapa dessa evolução.

Se você navegar pelo histórico do repositório, conseguirá visualizar:

- a construção inicial utilizando Pages Router;
- as adaptações necessárias para a nova arquitetura;
- a migração completa para App Router.

Mantive esse histórico justamente porque acredito que ele demonstra melhor meu processo de aprendizado.

---

# Executando o projeto

Clone o repositório:

```bash
git clone <url-do-repositório>
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

---

# Conteúdo do blog

Os posts são escritos em Markdown.

Para adicionar um novo artigo, basta criar um arquivo dentro de:

```
content/posts
```

seguindo a estrutura definida pelo projeto. Todo o restante da página é gerado automaticamente.

---

# O que aprendi com este projeto?

Além da implementação da aplicação em si, utilizei este projeto para aprofundar meus conhecimentos em:

- Pages Router;
- App Router;
- Server Components;
- Renderização estática (SSG);
- Rotas dinâmicas;
- Content Collections;
- Organização de projetos em Next.js;
- Componentização;
- SEO;
- TypeScript.

---

## 👨‍💻 Autor

Desenvolvido por **Leyvison Menezes**.