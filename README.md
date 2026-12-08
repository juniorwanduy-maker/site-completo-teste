# ARCH STUDIO

Site institucional do estúdio de arquitetura ARCH STUDIO.
React, Vite, TypeScript, Tailwind CSS, shadcn/ui, React Router, react-hook-form e zod.

## Como rodar

```bash
npm install
npm run dev      # servidor de desenvolvimento em http://localhost:5173
npm run build    # build de produção em /dist
npm run preview  # pré-visualiza o build
```

## Onde trocar conteúdo

| O quê | Arquivo |
| --- | --- |
| Imagens (todas as URLs) | `src/data/images.ts` |
| Projetos do portfólio | `src/data/projects.ts` |
| Posts do diário (blog) | `src/data/posts.ts` |
| Serviços, equipe, valores, prêmios, clientes, contato e redes | `src/data/studio.ts` |
| Paleta de cores (CSS variables) | `src/index.css` |
| Tokens do Tailwind (cores, fontes, tamanhos) | `tailwind.config.ts` |

Para trocar uma imagem, basta substituir a URL em `src/data/images.ts` (Unsplash, CDN própria ou um arquivo em `/public`, ex: `"/fotos/casa.jpg"`).

## Formulário de contato

O envio é simulado em `src/pages/Contact.tsx`, na função `sendContact` (console.log + toast).
Há um comentário indicando onde plugar uma API real (fetch para Formspree, Resend, endpoint próprio etc.).

## Estrutura

```
src/
  components/      Header, Footer, ProjectCard, Reveal, Img, PageHeader, CtaBlock...
  components/ui/   Componentes shadcn/ui (button, input, textarea, label, sonner)
  data/            Dados mockados e URLs de imagens
  hooks/           useInView (reveal ao rolar), useDocumentTitle
  lib/             Tipos TypeScript e utilitários
  pages/           Uma página por rota
```

## Deploy

Por ser uma SPA com React Router, configure o servidor para redirecionar todas as rotas para `index.html`
(na Vercel e na Netlify isso já é feito com os arquivos `vercel.json` e `public/_redirects` incluídos).
