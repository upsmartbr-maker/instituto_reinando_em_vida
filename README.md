# Instituto Reinando em Vida

Site institucional do Instituto Reinando em Vida (ONG do Pr. Samuel Rodrigues).
React 18 + TypeScript + Vite + Tailwind CSS, com i18n (pt, en, es, fr, de, ar, fa).

## Rodar local

```bash
npm install
npm run dev
```

Build de produção: `npm run build`

## Estado atual (30/12/2026)

Protótipo importado da pasta `INSTITUTO` do PC do Eddie. **Não publicar como está:**

- Contato, endereço, projetos, voluntários, boletins e números de impacto são de exemplo.
- Doações (cartão/PayPal/cripto) são simuladas: chaves e carteiras são de exemplo e o
  formulário de cartão marca sucesso sem gateway real.
- Painel admin sem login; dados só em `localStorage` (sem backend).
- Imagens do Unsplash.

Antes de ir ao ar: trocar pelos dados reais do Instituto, ligar doações a um meio
real (ex.: Pix) ou remover a coleta, e proteger/remover o admin.
