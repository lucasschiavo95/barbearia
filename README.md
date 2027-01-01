# barbearia

Um modelo de site para barbearias, feito em Next.js.

**É um projeto só.** O mesmo código monta o site de qualquer barbearia: o que muda de uma para outra é **um arquivo de configuração** com nome, endereço, serviços, preços, horários, cores e fotos.

```
código do site (app/, components/, lib/)   ←  igual para todas
        +
clientes/<barbearia>.ts                     ←  um arquivo por barbearia
        =
site daquela barbearia
```

O repositório vem com **dois arquivos de exemplo**, para mostrar o mesmo site em dois estilos. As duas barbearias são **fictícias**:

| Exemplo | Arquivo | Estilo |
|---|---|---|
| Pedra & Mar (Botafogo, RJ) | [`clientes/pedra-e-mar.ts`](clientes/pedra-e-mar.ts) | Claro, com promoção e equipe. É o que abre por padrão |
| Navalha de Ouro (São Paulo) | [`clientes/navalha-de-ouro.ts`](clientes/navalha-de-ouro.ts) | Escuro, com foto de capa e pausa para almoço. Bom ponto de partida para copiar |

Para um cliente real, você cria mais um arquivo em `clientes/`. Veja [Fazer o site de um cliente novo](#fazer-o-site-de-um-cliente-novo).

## Como fica

**O caminho do cliente no celular**, do primeiro toque ao horário marcado:

![Fluxo do cliente: chega no site, escolhe o serviço, vê os trabalhos, tira dúvidas, confere o horário e agenda no WhatsApp com a mensagem pronta](docs/fluxo.jpg)

| Pedra & Mar (tema claro, com promoção e equipe) | Navalha de Ouro (tema escuro, com foto de capa e pausa para almoço) |
|---|---|
| ![Página da Pedra & Mar Barbearia](docs/pagina-pedra-e-mar.jpg) | ![Página da Barbearia Navalha de Ouro](docs/pagina-navalha-de-ouro.jpg) |

As fotos da galeria e a capa do Navalha são provisórias: troque pelas fotos reais de cada cliente.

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
- **Foto de capa** no topo, com camada escura para o texto ficar legível
- **Faixa de promoção** com datas para aparecer e sumir sozinha (ex.: Dia dos Pais), que o visitante pode fechar
- **Contagem de cliques no WhatsApp** pelo Umami: quantos pedidos de horário o site gerou e de qual botão vieram
- **Fotos otimizadas**: o site entrega cada foto em WebP/AVIF, no tamanho certo para a tela, e carrega a galeria só quando o visitante chega nela
- **Selo "Aberto agora"**, no fuso da barbearia: avisa "Fecha em 15 min", mostra "Abre hoje às 13:00" no almoço e "Fechado · abre amanhã às 10:00" à noite
- **Horários com pausa** (almoço) e o dia de hoje destacado na tabela
- **Feriados e dias especiais**: no Ano Novo o selo diz "Fechado · Ano Novo · abre amanhã às 09:00", e os horários diferentes dos próximos 30 dias aparecem abaixo da tabela
- **Serviços** com preço, duração e destaque "Mais pedido"
- **Equipe**, **galeria** com foto ampliada (setas e teclado), **depoimentos**, **perguntas frequentes** e **formas de pagamento**. As seções sem conteúdo somem sozinhas
- **Mapa que só carrega ao clicar**: a página abre mais rápido e nada vai para o Google sem o visitante pedir
- **Menu no celular**, botão flutuante de WhatsApp
- **Página 404** em português, no visual da barbearia, com botões para o início e para agendar
- **Ícone na tela inicial do iPhone** (PNG gerado a partir do ícone do cliente)
- **Cabeçalhos de segurança**: o site não pode ser exibido dentro de outro, sempre em HTTPS, sem anunciar a tecnologia
- **Google e redes sociais**: dados estruturados (barbearia, horários, serviços e perguntas), imagem de prévia gerada para o link no WhatsApp, `sitemap.xml` e `robots.txt`
- **Acessibilidade**: atalho "pular para o conteúdo", foco visível no teclado, textos alternativos, contraste das cores conferido já no build (mínimo 4,5:1, o AA do WCAG), menu do celular que fecha com Esc ou tocando fora, e menos animação para quem prefere

## Fazer o site de um cliente novo

```bash
npm run novo-cliente -- barbearia-do-joao "Barbearia do João"
```

O comando copia o modelo (Navalha de Ouro) para `clientes/barbearia-do-joao.ts`, copia o ícone e as fotos provisórias para `public/clientes/barbearia-do-joao/` e registra o cliente. O site já abre com `CLIENTE=barbearia-do-joao npm run dev`.

Depois:
1. Em `clientes/barbearia-do-joao.ts`, troque WhatsApp, telefone, Instagram, endereço, slogan, serviços, preços, horários, cores e depoimentos. O editor completa e confere os campos para você.
2. Troque o ícone, a capa e as fotos em `public/clientes/barbearia-do-joao/` pelas do cliente.
3. Rode `npm run validar`. Ele aponta erros comuns, como WhatsApp com parênteses, hora escrita "9h", fuso inexistente, foto faltando ou cor com pouco contraste, e também **o que ficou igual ao de outro cliente**, como o WhatsApp do modelo.

O GitHub testa o cliente novo sozinho: ele acha os clientes pelos arquivos em `clientes/`.

Dicas de configuração:
- `whatsapp`: só dígitos, com 55 e o DDD (`5521999998888`).
- `horarios`: `[]` é fechado; `[["09:00", "12:00"], ["13:00", "19:00"]]` é aberto com pausa para almoço.
- `avisoPortfolio`: deixe de fora num cliente real.
- `fotoCapa`: JPG com uns 1920 px de largura, em `public/clientes/<slug>/`. Pode ser pesada: o site gera as versões leves.
- `excecoes`: feriados e dias especiais, como `{ data: "2027-01-01", horario: [], motivo: "Ano Novo" }` (fechado) ou `{ data: "2027-12-24", horario: [["09:00", "14:00"]] }`. Valem no lugar do horário da semana, no selo, na tabela e no Google. Os dos próximos 30 dias aparecem abaixo da tabela.
- `promocao`: `inicio` e `fim` no formato `"2027-08-02"`, ambos opcionais. A data é conferida no navegador, no fuso da barbearia, então a faixa aparece e some sem precisar publicar de novo.

## Contar os cliques no WhatsApp (Umami)

O [Umami](https://umami.is) conta visitas e cliques sem cookies (dispensa aquele aviso de cookies). Tem plano gratuito; confira os limites atuais no site deles.

1. Crie uma conta em umami.is e adicione o site com o domínio do cliente.
2. Copie o **Website ID** e coloque em `umamiId` no arquivo do cliente.
3. Publique. Cada clique num botão de WhatsApp vira o evento **"Agendar pelo WhatsApp"**, com a **origem** (topo, serviço, botão flutuante, promoção, menu, cabeçalho, endereço ou rodapé) e o nome do serviço.
4. No Umami, gere um **link de compartilhamento** do painel para mostrar ao dono quantos pedidos o site trouxe.

Sem `umamiId`, nenhum script de estatística é carregado.

## Publicar na Vercel (grátis)

Cada cliente é um projeto separado na Vercel, todos a partir deste mesmo repositório:

1. Em vercel.com, clique em **Add New Project** e importe este repositório.
2. Em **Environment Variables**, crie `CLIENTE` com o slug do cliente (ex.: `pedra-e-mar`).
3. Para o domínio do cliente, use **Settings > Domains**. Se o domínio não for o principal do projeto, crie também `SITE_URL` (ex.: `https://pedraemar.com.br`) para a imagem de prévia e o sitemap usarem o endereço certo.

## Testes

```bash
npm run lint        # confere o código e a formatação (Biome)
npm run formatar    # corrige a formatação e o que der para corrigir sozinho
npm run typecheck   # checagem de tipos
npm test            # testes unitários: horários, links e validação de todos os clientes
npm run build       # compila o site (do CLIENTE escolhido)
npm run test:e2e    # testes no navegador, contra o site compilado
```

Os testes no navegador rodam como **computador**, **celular** e **tablet** e conferem, entre outras coisas:
- o caminho até o WhatsApp, o menu, a galeria e o mapa;
- que a tela não "pula" enquanto carrega;
- que os botões têm pelo menos 44 px para o dedo;
- que o cabeçalho cabe numa linha de 768 a 1280 px;
- acessibilidade automática com o [axe](https://github.com/dequelabs/axe-core);
- feriados no selo e na tabela, a página 404, o ícone do iPhone e os cabeçalhos de segurança.

Na primeira vez, eles pedem `npx playwright install chromium`. No GitHub, tudo isso roda sozinho a cada push (aba **Actions**), para cada cliente, e também no **Safari do iPhone**. Para rodar o Safari no seu computador: `npx playwright install webkit` e depois `WEBKIT=1 npm run test:e2e`.

**Cobertura:** `npm run test:cobertura` mostra quanto da lógica os testes unitários cobrem; abaixo de 90% das linhas, o CI reprova. O resumo aparece na página de cada execução, na aba Actions.

**Aparência:** os testes em `tests/e2e/aparencia.spec.ts` comparam prints do topo, dos serviços e dos horários com imagens de referência em `tests/e2e/aparencia/`, e reprovam se algo mudar sem querer. Rodam só no CI e as referências são geradas **na própria máquina do GitHub**: a mesma fonte sai um pouco diferente em cada computador, a ponto de um texto quebrar de linha. Quando mudar o visual de propósito ou criar um cliente novo, gere as referências de novo em **Actions → Atualizar aparência → Run workflow**: a ação faz o commit das imagens novas. Cliente sem referência tem esses testes pulados. Se um teste de aparência falhar, o CI guarda a imagem esperada, a recebida e a diferença para baixar na página da execução.

**Atualizações:** o Dependabot abre pedidos de atualização das dependências toda semana, e o CI testa cada um.

## Estrutura

```
clientes/       um arquivo de configuração por barbearia
lib/            lógica: tipos, horários, links, validação, dados para o Google e escolha do cliente
components/     partes da página (cada seção usa o componente Secao)
app/            página, layout, imagem de prévia, sitemap e robots
public/clientes/<slug>/   ícone e fotos de cada cliente
tests/unit/     testes unitários (Vitest)
tests/e2e/      testes no navegador (Playwright)
scripts/        comando novo-cliente
docs/           imagens deste README
```

## Licença

Código público só para consulta: todos os direitos reservados. Veja [LICENSE](LICENSE).
