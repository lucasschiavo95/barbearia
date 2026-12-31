# barbearia

Sites de uma página para barbearias, feitos em Next.js. **Um código só, um arquivo por cliente**: para fazer o site de uma barbearia nova, você cria um arquivo de configuração e escolhe o cliente na hora de publicar.

| Cliente | Arquivo | O que é |
|---|---|---|
| `pedra-e-mar` (padrão) | [`clientes/pedra-e-mar.ts`](clientes/pedra-e-mar.ts) | Portfólio, tema claro. Barbearia **fictícia** em Botafogo (RJ) |
| `navalha-de-ouro` | [`clientes/navalha-de-ouro.ts`](clientes/navalha-de-ouro.ts) | Modelo base, tema escuro, com pausa para almoço |

## Rodar no seu computador

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Para ver outro cliente:

```bash
CLIENTE=navalha-de-ouro npm run dev
```

No Windows (PowerShell): `$env:CLIENTE="navalha-de-ouro"; npm run dev`

## O que o site tem

- **Agendamento pelo WhatsApp** com mensagem pronta, e um botão por serviço que já diz qual serviço é
- **Selo "Aberto agora"**, no fuso da barbearia: avisa "Fecha em 15 min", mostra "Abre hoje às 13:00" no almoço e "Fechado · abre amanhã às 10:00" à noite
- **Horários com pausa** (almoço) e o dia de hoje destacado na tabela
- **Serviços** com preço, duração e destaque "Mais pedido"
- **Equipe**, **galeria** com foto ampliada (setas e teclado), **depoimentos**, **perguntas frequentes** e **formas de pagamento**. As seções sem conteúdo somem sozinhas
- **Mapa que só carrega ao clicar**: a página abre mais rápido e nada vai para o Google sem o visitante pedir
- **Menu no celular**, botão flutuante de WhatsApp
- **Google e redes sociais**: dados estruturados (barbearia, horários, serviços e perguntas), imagem de prévia gerada para o link no WhatsApp, `sitemap.xml` e `robots.txt`
- **Acessibilidade**: atalho "pular para o conteúdo", foco visível no teclado, textos alternativos, contraste conferido nos testes e menos animação para quem prefere

## Fazer o site de um cliente novo

1. Copie `clientes/navalha-de-ouro.ts` para `clientes/<slug>.ts` (ex.: `clientes/barbearia-do-joao.ts`) e troque tudo: `slug`, nome, WhatsApp, endereço, cores, serviços, horários, fotos e depoimentos. O editor completa e confere os campos para você.
2. Registre o cliente em [`clientes/index.ts`](clientes/index.ts).
3. Coloque o ícone em `public/clientes/<slug>/icon.svg` e as fotos em `public/clientes/<slug>/galeria/`.
4. Rode `npm run validar`. Ele aponta erros comuns, como WhatsApp com parênteses, hora escrita "9h", fuso inexistente, foto faltando ou cor com pouco contraste.
5. Acrescente o slug na lista `cliente:` de [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

Dicas de configuração:
- `whatsapp`: só dígitos, com 55 e o DDD (`5521999998888`).
- `horarios`: `[]` é fechado; `[["09:00", "12:00"], ["13:00", "19:00"]]` é aberto com pausa para almoço.
- `avisoPortfolio`: deixe de fora num cliente real.

## Publicar na Vercel (grátis)

Cada cliente é um projeto separado na Vercel, todos a partir deste mesmo repositório:

1. Em vercel.com, clique em **Add New Project** e importe este repositório.
2. Em **Environment Variables**, crie `CLIENTE` com o slug do cliente (ex.: `pedra-e-mar`).
3. Para o domínio do cliente, use **Settings > Domains**. Se o domínio não for o principal do projeto, crie também `SITE_URL` (ex.: `https://pedraemar.com.br`) para a imagem de prévia e o sitemap usarem o endereço certo.

## Testes

```bash
npm run typecheck   # checagem de tipos
npm test            # testes unitários: horários, links e validação de todos os clientes
npm run build       # compila o site (do CLIENTE escolhido)
npm run test:e2e    # testes no navegador (computador e celular), contra o site compilado
```

Na primeira vez, os testes no navegador pedem `npx playwright install chromium`. No GitHub, tudo isso roda sozinho a cada push (aba **Actions**), para cada cliente.

## Estrutura

```
clientes/       um arquivo de configuração por barbearia
lib/            lógica: tipos, horários, links, validação e escolha do cliente
components/     partes da página
app/            página, layout, imagem de prévia, sitemap e robots
public/clientes/<slug>/   ícone e fotos de cada cliente
tests/unit/     testes unitários (Vitest)
tests/e2e/      testes no navegador (Playwright)
```
