# 🔄 ATUALIZAÇÃO - Snoopy Finanças

**Data:** 11/12/2026 (inclui a correção do salvamento)
**Versão do app:** 2026-12-11 (aparece embaixo do título de cada aba)
**O que é:** atualização do app que já está publicado. **Não é uma publicação nova** - o endereço continua o mesmo.

## Correção desta versão
- O salvamento agora é confirmado relendo o que foi gravado; se falhar, aparece um aviso vermelho na tela (antes falhava em silêncio).
- Abrir o site **nunca grava** nada: ele só lê o que já está no aparelho.
- Se uma versão antiga do app (cache) regravar o arquivo sem os campos novos, uma cópia de segurança interna recupera só o que faltou - sem apagar nenhum dado.
- O service worker é atualizado ao abrir, então o celular troca o código antigo pelo novo.

## O que subir no GitHub (só isso)
| Arquivo | Obrigatório | Por quê |
|---|---|---|
| `index.html` | ✅ Sim | é o app atualizado |
| `sw.js` | ✅ Sim | atualiza o cache offline (sem ele o celular fica na versão antiga) |
| `manifest.webmanifest` | Opcional | é o mesmo de antes |
| ícones `.png` | Só se faltarem | não mudaram |

**NÃO suba:** o ZIP, a pasta `snoopy-financas` (código-fonte) nem `ATUALIZACAO.md` se não quiser.

## Passo a passo
1. Abra o repositório no GitHub (logado).
2. **Add file → Upload files**.
3. Arraste `index.html` e `sw.js` (da pasta `snoopy-pwa`).
4. **Commit directly to the main branch** → **Commit changes**.
5. Espere 1-2 minutos (aba **Actions** deve ficar verde).
6. No celular: abra o app instalado **com internet** uma vez.

## O que mudou nesta versão
- App começa **vazio** (sem dados de exemplo) e lê o que já está guardado no aparelho.
- Layout de celular: cabeçalho fixo no topo, menu fixo embaixo e botão "+".
- O dinheiro da conta agora se chama **"Saldo no débito"** (nunca muda sozinho; só edição manual ou lançamento em Débito).
- Marcar conta como paga pergunta **"Pago com:"** (Débito / Cartão / Não descontar).
- Lançar com origem: Débito (entra/sai do saldo) ou Cartão (vai para a fatura).
- Visão geral explicada em frases: saldo no débito, contas a pagar em ordem de data, cenários "só o certo" e "com tudo", e o que a diferença significa.
- Cartões com base da fatura por mês + compras parceladas (1 a 64), fatura paga, limite usado/disponível.
- Calendário com contas, faturas, dívidas e recebimentos por dia, com status e destaque das atrasadas.
- Exportar/Importar backup também no celular.
- Histórico: "Saldo dos itens" virou "Entradas − contas pagas do mês".

## Seus dados
Nada é apagado. O app usa as mesmas chaves de armazenamento do aparelho
(`snoopy-financas-v1` e `snoopy-financas-db`) e a migração só acrescenta campos.
Recomendado: antes de atualizar, toque em **Exportar backup** e guarde o arquivo.
