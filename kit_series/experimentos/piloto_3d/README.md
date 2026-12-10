# Piloto 3D da Localiza (10/12/2026)

Teste do estilo "diorama de papel" da skill cartoon-3d-short (MIT): cenário 3D de brinquedo, personagem recortado em papel, sombra, desfoque de lente, bloom. Cena: o office-boy olhando a tabela de preços (5 s, 150 quadros).

Projeto separado do resto do kit (não mexe nas composições existentes). Para rodar:

```bash
cd kit_series/experimentos/piloto_3d && npm install --no-audit --no-fund
npx remotion render src/index.ts PilotoLocaliza piloto.mp4 --gl=swangle --concurrency=4 --timeout=240000 --browser-executable=/opt/pw-browsers/chromium
```

Medidas neste ambiente (4 CPUs, sem GPU):
- Cena leve (250 prédios, sombra, contorno): ~0,2 s por quadro.
- Piloto completo (personagem, sombra suave, AO, lente, bloom): 11 min 23 s para 150 quadros = ~4,5 s por quadro. 30 s de vídeo = ~68 min; 62 s = ~2,4 h.
- `--gl=angle` gera o vídeo quebrado (imagem repetida em faixas). Use só `--gl=swangle`.
- Sem `--timeout` maior o render dá TimeoutError no primeiro quadro.

`src/pilot/` tem cópias de `toon.ts`, `chars.ts`, `cardshade.ts`, `shade.ts` e `lensblur.ts` do template `diorama` da skill (MIT).
