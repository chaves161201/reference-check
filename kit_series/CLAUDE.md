# kit_series: Oportunidades Disfarçadas

Vídeos verticais animados (TikTok e Reels) baseados no livro de Carlos Domingos. Remotion, kinetic typography.

## Regras

- Nunca inventar dados. Tudo sai do `.md` da história em `../oportunidades-disfarçadas/historias/`.
- Nunca abrir nem mostrar o `.env`.
- Não sobrescrever arquivos de um formato com os de outro.
- Antes do render: um still por plano e aprovação do usuário.
- Confirmar com o usuário antes de decisões grandes (tema, visual, formato).

## Padrão técnico

- 1080x1920, 30 fps, de 66 a 80 s. Narração termina entre ~60,7 e ~74,7 s, seguida de 0,8 s + 4,5 s de card final.
- Narração em 3ª pessoa, no passado. 225 a 235 palavras, números por extenso.
- Variar fórmulas e vocabulário entre episódios.
- Estilo kinetic typography: fundo #080808, texto branco e amarelo #FFE135, fonte Oswald, sem personagens, sem música de terceiros.
- Um plano por frase. Efeitos só de `public/sfx/`.
- Render: `npx remotion render src/index.ts <Composicao> out/<nome>.mp4 --concurrency=1 --crf=18`, depois loudnorm.

## Voz (ElevenLabs)

- Narrador: voice ID `plASsyS7JE6GCAvx9uIc` (em `scripts/vozes.json`).
- `node --env-file=.env scripts/vozes.mjs roteiros/<formato>_epN-falas.txt <formato>_epN`
- `node scripts/acelera.mjs public/voz/<formato>_epN.mp3 src/data/<formato>_epN.json`
- Arquivo de falas: uma linha só, `NARRADOR: <narração inteira>`.
- Plano grátis não permite uso comercial.

## Formatos

| Formato | Prefixo | Composição | Seção da história | Saída |
|---|---|---|---|---|
| Original | `original_ep` | `OriginalEp` | Versão Original | `out/original/` |
| Anônima | `anonima_ep` | `AnonimaEp` | Versão Anônima | `out/anonima/` |
| Real ou Falso | `realfalso_ep` | `RealFalsoEp` | Versão Real ou Falsa | `out/realfalso/` |
| Pistas | `pistas_ep` | `PistasEp` | Pistas Progressivas | `out/pistas/` |

Cada saída tem `<prefixo>NN.mp4`, `_roteiro.md` e `_capa.png` (Pistas: `_p1`, `_p2`, `_p3`).

### Anônima

- Nunca revelar o nome da empresa, do produto ou marcas identificáveis em nenhum frame.
- CTA final em destaque: "💬 Qual empresa é essa?"
- Card final: "Oportunidades Disfarçadas, Você sabe qual é?"

### Original

- CTA: "Qual foi a oportunidade disfarçada que você viu aqui?" ou variação.
- Card final: nome da empresa + "Oportunidades Disfarçadas".

### Real ou Falso

- Nada no vídeo pode entregar a resposta.
- CTA: "Isso é real, ou inventei? 💬 Comenta: REAL ou FALSO"

### Pistas

- Estrutura: Pista 1, CTA, Pista 2, CTA, Pista 3, Reveal.
- CTA após cada pista: "Conseguiu? Comenta antes de ver a próxima."
