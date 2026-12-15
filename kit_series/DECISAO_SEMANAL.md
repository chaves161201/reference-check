# Decisão semanal: como o teste escolhido volta para o Drive

Vale para a sessão INTERATIVA com o Arthur (a rotina de sábado nunca registra decisão). Quando ele disser qual teste aprova (ou que não aprova nenhum), faça o registro abaixo no mesmo dia.

## Mapa do Drive
`Chuta a Empresa/Relatorios` (id 1rxY-hXFAoJxBqiLvyo0qoAoCmvg4lKTW)
- `Instagram` (1YyzAkkctMDizhwOPoLM49T-f2BJzrYhD): o Muse grava `AAAA-MM-DD_muse.csv` e `AAAA-MM-DD_muse_leitura.md`.
- `Semanal` (1-rWFz2kIyryi0bVZRivkDI8fJcAvlUom): o Claude grava `AAAA-MM-DD_relatorio_semanal.md`.
- `Decisoes` (1T9f-vlRRAeDR6huw3xw-kxqAJBlF0riA): o Claude grava `AAAA-MM-DD_decisao.md`.
Regra de data: o prefixo `AAAA-MM-DD` dos três tipos é sempre o SÁBADO do relatório. Os três arquivos da mesma semana têm o mesmo prefixo. A data em que o Arthur decidiu fica dentro do arquivo de decisão. O Drive não troca conteúdo: se precisar corrigir uma decisão, crie `AAAA-MM-DD_decisao_v2.md` e mande a anterior para a lixeira.

## Passo a passo
1. Leia `kit_series/relatorios/AAAA-MM-DD_relatorio_semanal.md` (o do sábado em questão) e `TESTES_DA_SEMANA.md`.
2. Escreva `kit_series/relatorios/decisoes/AAAA-MM-DD_decisao.md` com o modelo abaixo. Cada teste ganha um id `T-AAAA-MM-DD-N`.
3. Crie o mesmo arquivo no Drive, pasta `Decisoes` (`textContent`, `contentMimeType text/plain`, `disableConversionToGoogleType true`).
4. Atualize `TESTES_DA_SEMANA.md`: os aprovados passam para "APROVADO em DD/MM/AAAA", os outros para "RECUSADO" ou "ADIADO".
5. Commit e push nas duas branches (`claude/focused-cray-8iubm7` e `producao`).
6. Diga ao Arthur o que muda na produção (quais posts, a partir de quando). Aplicar a mudança nas rotinas noturnas só com o OK dele.

## Modelo do arquivo de decisão
```
# Decisão da semana, relatório de sábado DD/MM/AAAA
Relatório de origem: AAAA-MM-DD_relatorio_semanal.md
Decidido em: DD/MM/AAAA (dia da semana)

## Teste aprovado: T-AAAA-MM-DD-1, <nome curto>
- Hipótese: <se fizermos X, Y melhora porque Z>
- O que muda: <uma variável só, e o que fica igual>
- Posts do teste (como o Muse reconhece): <datas de postagem, formato, pastas ou regra>
- Posts de controle (comparação): <quais, normalmente os da semana anterior ou os do mesmo formato sem a mudança>
- Janela: início DD/MM, fim DD/MM, quantos posts no mínimo
- Métrica de decisão: <seguidores ganhos por post, compartilhamentos, salvamentos ou visita→seguidor>
- Regra de decisão: <se X passar de Y em N posts, adotamos; se não, descartamos>
- Quando avaliar: <o sábado em que sai o veredito>

## Testes recusados ou adiados
- <nome>: <motivo dito pelo Arthur>

## Observações do Arthur
<o que ele falou além do teste, se falou>
```

## Como isso volta para a análise
- O Muse lê as decisões mais recentes no sábado seguinte, marca no CSV quais posts são do teste e do controle e escreve o bloco "Resultado dos testes" na leitura dele.
- A rotina do Claude (`RELATORIO_SEMANAL.md`, passo 5, item 7) lê a decisão e a leitura do Muse e fecha o veredito: funcionou, não funcionou ou inconclusivo.
- O veredito de um teste que já fechou também é anotado em `TESTES_DA_SEMANA.md` na decisão seguinte.
