# Pedra & Mar Barbearia (projeto de portfólio)

Site de uma barbearia **fictícia** em Botafogo (RJ), feito em Next.js. Serve como exemplo para mostrar a clientes.

## Rodar no seu computador

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Antes de publicar
- Em `site.config.ts`, troque `whatsapp` e `telefoneExibicao` pelo **seu** número. Assim, quem clicar no botão fala com você.
- Troque também o `instagram` pelo seu, ou deixe "" para esconder o link.

## Usar para um cliente real
Edite só o `site.config.ts` (nome, contato, endereço, serviços, horários, cores e depoimentos), troque as fotos de `public/galeria/` e o ícone `app/icon.svg`, e deixe `avisoPortfolio: ""`.

## Publicar grátis na Vercel
Suba a pasta para o GitHub. Em vercel.com, clique em "Add New Project" e importe o repositório.
