# Template de site para barbearia

Site de uma página em Next.js, pensado para ser reaproveitado para vários clientes.

## Rodar no seu computador

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Fazer o site de um cliente novo

1. Copie esta pasta, por exemplo para `barbearia-do-joao`.
2. Edite **só** o arquivo `site.config.ts`: nome, WhatsApp, endereço, serviços e preços, horários, cores e depoimentos.
3. Troque as imagens de `public/galeria/` pelas fotos do Instagram do cliente (`.jpg` ou `.png`) e atualize a lista `galeria` no `site.config.ts`.
4. Publique na Vercel (abaixo).

## O que o site já tem

- Botão de agendamento pelo WhatsApp com mensagem pronta, e um "Agendar" por serviço
- Indicador "Aberto agora / Fechado", calculado pelo horário de funcionamento
- Mapa do Google e botão "Como chegar"
- Botão flutuante de WhatsApp
- Funciona bem no celular
- Dados para o Google (SEO local: endereço, horário e telefone)

## Publicar (grátis) na Vercel

1. Suba a pasta para um repositório no GitHub.
2. Em vercel.com, clique em "Add New Project" e importe o repositório. Não é preciso configurar nada.
3. Para usar o domínio do cliente, vá em Settings > Domains. O domínio `.com.br` sai cerca de R$ 40/ano no registro.br.
