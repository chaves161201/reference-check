# Oportunidades Disfarçadas - Projeto de Conteúdo Instagram

## O que é este projeto

Base de conhecimento extraída do livro "Oportunidades Disfarçadas" de Carlos Domingos.
Objetivo: transformar as histórias do livro em conteúdo visual para Instagram.

## Estrutura

```
oportunidades-disfarçadas/
  CLAUDE.md          ← você está aqui
  sumario.json       ← índice de todas as histórias com metadados
  categorias.md      ← mapa das categorias + quais histórias pertencem
  historias/         ← uma história por arquivo
    01-nome.md
    02-nome.md
    ...
```

## Como usar

### Para extrair histórias do PDF
1. Ler o PDF em blocos de 20 páginas
2. Para cada bloco, identificar histórias novas
3. Criar arquivo em `historias/` seguindo o template abaixo
4. Atualizar `sumario.json` e `categorias.md`

### Para criar conteúdo Instagram
1. Consultar `sumario.json` para encontrar a história
2. Ler APENAS o arquivo da história em `historias/`
3. Criar o conteúdo visual baseado naquele arquivo
4. Não precisa reler o PDF nem o livro inteiro

## Template de história (`historias/XX-nome.md`)

```markdown
# [Nome da História]

- **Empresa/Pessoa:** 
- **Página do livro:** 
- **Categoria:** 
- **Potencial Instagram:** alto | médio | baixo
- **Por que funciona no Instagram:** [1 linha]

## O Problema
[2-3 linhas descrevendo a crise/obstáculo]

## A Virada
[2-3 linhas descrevendo como transformaram em oportunidade]

## Resultado
[1-2 linhas com o resultado concreto]

## Citação Marcante
> [Se houver alguma frase forte no livro]

## Ideias de Conteúdo
- Carrossel: [ângulo sugerido]
- Reels: [hook sugerido]
- Story: [formato sugerido]
```

## Categorias definidas

1. **Crise virou produto** - erro/acidente que gerou um produto novo
2. **Falência virou império** - empresa à beira da morte que renasceu
3. **Concorrente como trampolim** - usou a força do concorrente a seu favor
4. **Rejeição virou combustível** - pessoa rejeitada que provou o contrário
5. **Limitação virou diferencial** - falta de recurso que forçou inovação
6. **Mudança de mercado** - crise de mercado que abriu nova categoria
7. **Reputação em risco** - escândalo/crise de imagem que virou case positivo

(Categorias podem ser expandidas conforme extração do livro)

## Padrão visual Instagram (definir depois)

- Paleta de cores: [a definir]
- Tipografia: [a definir]
- Formato preferido: carrossel 1080x1350
- Tom de voz: [a definir]

## Regras

- NUNCA inventar dados que não estão no livro
- Se a informação não está no arquivo da história, consultar o PDF na página indicada
- Manter fidelidade aos fatos narrados pelo autor
- Citações sempre entre aspas com indicação de página
