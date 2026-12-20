# Atualização — Snoopy Finanças (20/12/2026)

## Arquivo alterado
- `index.html` — o app completo. No repositório ele fica na **raiz**, com o mesmo nome.

## O que mudou
- **Dia do recebimento agora fica salvo**: `normalizarConfig` passou a preservar `diaRecebimento`
  (1 a 31; padrão 25). Antes ele era descartado ao reabrir o app.
- **Exclusão de conta não devolve o saldo em dobro**: em `removerConta`, o marcador
  `saldoAplicado` tem prioridade sobre o campo antigo `efeitoSaldo` do mesmo item.
  Itens antigos sem marcador continuam com o comportamento de antes.

Nada de dados embutidos. Chave de armazenamento inalterada (`snoopy-financas-v1`).
Animações do Snoopy intactas.

## Como subir no mesmo endereço
1. Copie o `index.html` desta pasta para a raiz do repositório (substituindo o antigo).
2. `git add index.html` → `git commit -m "Corrige persistência do dia do recebimento e reversão do saldo"` → `git push`.
3. O GitHub Pages republica sozinho em 1–2 minutos.
4. No celular, abra o app com internet e recarregue para o service worker baixar a versão nova.
