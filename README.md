# Snoopy Finanças 🐾

Controle financeiro pessoal com o tema do Snoopy. É um PWA (app web instalável):
depois da primeira visita funciona offline e salva os dados **no próprio celular**
de quem usar (localStorage + cópia de segurança em IndexedDB).

## Arquivos
- `index.html` – o app completo em um único arquivo
- `manifest.webmanifest` – identidade do app (nome, ícone, cor)
- `sw.js` – service worker (funciona offline)
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` – ícones

## Como publicar no GitHub Pages (grátis)
1. Crie um repositório no GitHub (pode ser público), por exemplo `snoopy-financas`.
2. Envie todos os arquivos desta pasta para a raiz do repositório.
3. No repositório: **Settings → Pages → Build and deployment**.
4. Em *Source*, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`. Salve.
5. Espere 1–2 minutos. O endereço vai ser:
   `https://SEU-USUARIO.github.io/snoopy-financas/`

## Como instalar no celular
- **iPhone (Safari):** abra o endereço → botão Compartilhar → **Adicionar à Tela de Início**.
- **Android (Chrome):** abra o endereço → menu ⋮ → **Instalar app** (ou "Adicionar à tela inicial").

Abrindo pelo ícone instalado, os dados ficam salvos de verdade no aparelho.
Abrindo dentro do navegador do WhatsApp, o navegador pode descartar os dados ao fechar.

## Backup
O app tem **Exportar** e **Importar** (arquivo JSON) na barra lateral.
Use para trocar de celular ou guardar uma cópia.

## Atualizar o app depois
Substitua os arquivos no repositório. Na próxima vez que abrir com internet,
o app baixa a versão nova sozinho.
