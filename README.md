# Fábrica de Canais com IA

Plataforma de curso 100% estática (React + Vite + Tailwind CSS + GSAP), com todos os **14 módulos e 49 aulas** embarcados localmente e salvamento automático de progresso, favoritos e checklists em `localStorage`.

**Não requer backend, banco de dados nem variáveis de ambiente / chaves de API.**

## Rodando localmente

```bash
npm install
npm run dev
```

Para validar tipos e gerar o build de produção:

```bash
npm run lint
npm run build
npm run preview
```

## Publicação na Vercel (`fabrica-canais-ia-joao`)

1. Suba este repositório para o GitHub (ou importe a pasta diretamente pela CLI/painel da Vercel).
2. No painel da Vercel, clique em **Add New → Project** e selecione o projeto **`fabrica-canais-ia-joao`**.
3. Confirme as configurações de build (já pré-configuradas em `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. **Variáveis de ambiente:** nenhuma necessária (deixe vazio).
5. Clique em **Deploy**. O arquivo `vercel.json` já inclui o rewrite de fallback para `/index.html`, garantindo que recarregamentos e rotas diretas funcionem normalmente no SPA.
