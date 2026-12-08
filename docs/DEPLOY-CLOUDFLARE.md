# Deploy no Cloudflare Pages — Bloco Paralelo

Este guia descreve como conectar o repositório `BlocoParalelo/blocoparalelo-website` ao Cloudflare Pages e configurar o domínio personalizado `blocoparalelo.com.br`.

## 1. Pré-requisitos

- Conta no Cloudflare com acesso ao painel **Workers & Pages**.
- Acesso administrativo ao repositório `BlocoParalelo/blocoparalelo-website` no GitHub.
- Domínio `blocoparalelo.com.br` gerenciado no Cloudflare DNS (ou acesso ao registrador para apontamento).

## 2. Configuração do projeto no Cloudflare Pages

1. Acesse o painel do Cloudflare e navegue até **Workers & Pages** > **Create** > **Pages** > **Connect to Git**.
2. Selecione o repositório `BlocoParalelo/blocoparalelo-website`.
3. Configure os parâmetros de build:
   - **Production branch:** `main`
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Em **Environment variables** (opcional):
   - `NODE_VERSION`: `22` (recomendado para alinhar com o ambiente de desenvolvimento e CI).
   - Nenhuma chave secreta ou variável privada é necessária, pois o site é 100% estático.

## 3. Cabeçalhos de segurança e redirecionamentos

O Cloudflare Pages aplica automaticamente os arquivos presentes em `public/` após o build em `dist/`:

- `public/_headers`: define `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `Content-Security-Policy` e políticas de cache para `/_astro/*`.
- `public/_redirects`: normaliza redirecionamentos (`/pt-br` para `/`, `/home` para `/`).

## 4. Configuração de domínio personalizado

1. Após o primeiro deploy bem-sucedido, acesse a aba **Custom domains** do projeto no Cloudflare Pages.
2. Clique em **Set up a custom domain** e informe `blocoparalelo.com.br`.
3. Caso o domínio já utilize DNS da Cloudflare, o registro CNAME será criado automaticamente. Caso contrário, aponte o CNAME conforme instruído pelo painel.
4. Repita o processo para `www.blocoparalelo.com.br` e configure redirecionamento 301 de `www` para o domínio apex `blocoparalelo.com.br` (via Cloudflare Bulk Redirects ou Page Rules) para preservar a URL canônica.
5. Verifique se o certificado SSL/TLS está ativo em modo **Full (strict)**.

## 5. Verificação pós-deploy

- Confirme o carregamento de `https://blocoparalelo.com.br/` e `https://blocoparalelo.com.br/en`.
- Confirme `https://blocoparalelo.com.br/robots.txt` e `https://blocoparalelo.com.br/sitemap-index.xml`.
- Inspecione os cabeçalhos HTTP de resposta no navegador ou via `curl -I https://blocoparalelo.com.br`.
