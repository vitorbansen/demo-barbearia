# Pente Fino: barbearia com a cadeira 3D sob o foco e agendamento em quatro passos

## Antes de começar: pergunte

Antes de escrever qualquer código, faça estas perguntas, uma por vez e em linguagem simples (a pessoa pode não ser programadora):

1. **O que você quer fazer com este site?**
   - **Montar a demo como ela é**, para ver funcionando e trocar depois.
   - **Fazer o site da minha barbearia (ou salão)** com esta estrutura e estas animações.
   - **Usar só algumas peças** (a cadeira 3D do topo, o cardápio com a ferramenta seguindo o mouse, os espelhos dos barbeiros, o agendamento) num site que já tenho.
2. Se for o negócio dela: o nome, os serviços com preço e duração, os profissionais (nome e especialidade), o horário de funcionamento, o endereço e **que material já tem** (fotos da equipe trabalhando, fotos de cortes, fotos dos produtos, logo). Avise desde já:
   - as fotos dos barbeiros, dos cortes, dos produtos e das ferramentas são da demo; com as dela, ficam iguais com fotos no mesmo formato (o guia diz a proporção de cada uma, e `arquivos/receitas/LEIA.md` tem os prompts para gerar);
   - a cadeira 3D é um modelo pronto (licença CC BY, com crédito no rodapé) e não se edita por prompt: dá para trocar a cor do couro, ou trocar o modelo por outra cadeira em `.glb` (o guia mostra como).
3. Se forem peças: quais, e onde está o site que vai recebê-las.

Depois, em qualquer caminho, **monte primeiro a demo completa como descrita abaixo** e confira que ela roda: é o caminho testado e fica de referência. Só então aplique a marca ou extraia as peças, seguindo a seção "Personalizar" do guia. Termine com uma lista curta do que ainda é da demo e do que falta a pessoa mandar.

## A demo

Construa a landing page de uma **barbearia chamada Pente Fino** (marca fictícia): "Você escolhe o corte. A gente passa o **pente fino**." Leia antes o guia do projeto desta pasta (`CLAUDE.md`, ou `AGENTS.md` no Codex e outros agentes: arquitetura, design system, regras de movimento, do 3D e do celular, como conferir e como personalizar) e olhe as imagens em `arquivos/conceito/`: são prints do site pronto, o alvo de cada cena, em `-desktop` e `-mobile` (`01-abertura`, `02-hero`, `03-nevoa`, `04-cardapio`, `05-manifesto`, `06-espelhos`, `07-cortes`, `08-clube`, `09-loja`, `10-presente`, `11-avaliacoes`, `12-endereco`, `13-duvidas`, `14-fecho`, `15-agenda`, `16-confirmacao`).

**Tudo o que o site usa já vem pronto em `arquivos/`:** o `index.html` (todas as seções e os textos), o `vite.config.js`, o código inteiro em `arquivos/src/` (módulos de movimento, cenas 3D, seções, agendamento e CSS) e as imagens, a fonte e o modelo 3D em `arquivos/public/`. Use tudo isso como está: não gere imagem nova, não reescreva os módulos e não troque nada por uma versão "mais simples". O trabalho é montar o projeto, instalar as dependências com as versões certas, copiar os arquivos para o lugar e conferir.

A ideia da página: **uma barbearia escura, de foco de luz e cromo, onde o nome da casa é o desenho do topo** ("pente" fino em cima, "fino" pesado embaixo, a cadeira no meio) e tudo leva ao agendamento.
- O site abre com o **pente fino atravessando um cabelo em macro**: cada dente deixa um fio de luz, os fios brilham, o cabelo apaga de baixo para cima, a cadeira aparece no escuro, as duas palavras vão para os cantos e o canhão de luz acende tudo.
- Rolando, a **cadeira gira, chega mais perto e se dissolve numa névoa clara**, e o cardápio sobe por cima dela: do preto para o osso sem corte.
- Embaixo: o **cardápio numerado como os pentes da máquina** (#0 a #6), com a ferramenta de cada serviço seguindo o mouse; a frase "Ninguém merece mandar direct à meia-noite por um horário às 14h" com **relógio, lata de pomada e borrifador em 3D** girando em volta dela; **quatro espelhos** com luminária, um por barbeiro; os cortes da casa que viram de costas; o clube; a bancada de produtos; o vale-presente de metal; a nota 4,9; o mapa; as dúvidas; e o fecho com o próximo horário livre de verdade e o nome gigante.
- Todo "Agendar" abre a **gaveta de agendamento** em quatro passos (serviço, barbeiro, horário, dados) com a confirmação que já sugere o próximo corte.

Nível de acabamento: site de premiação. Preto e osso, sem cor de acento: a única cor é o cromo e o couro da cadeira.

---

## Parte 1 — O site

### Marca e tom
- Marca **Pente Fino** (fictícia), em português do Brasil. "Pente" também é o pente da máquina: o cardápio vai de #0 a #6 e a abertura conta "Pente #8 → #0".
- Logo: **um pente de barbeiro** em SVG (o `<symbol id="marca">` no `index.html`: lombada fina, os dois dentes das pontas mais grossos, quatro dentes largos e oito finos), ao lado do nome PENTE FINO. Aparece na nav, no favicon (`public/marca.svg`), no cartão-presente, na tampa da lata de pomada do manifesto e na confirmação do agendamento.
- Tom direto, seguro, com humor seco ("Ninguém merece mandar direct à meia-noite por um horário às 14h"). Os textos estão todos no `index.html`; o agendamento lê os serviços (das linhas do cardápio) e os barbeiros (dos espelhos) do próprio HTML.
- Cores (`src/styles/tokens.css`): preto `#070707`, osso `#eae8e5`, branco `#f2f1ee`, tinta `#0b0b0b` e quatro cinzas. Seções alternando preto e osso.
- Tipos (livres para uso comercial): **Unbounded** variável nos títulos, do 200 ao 800 na mesma frase ("Todo corte **tem um número.**"); **Satoshi** no corpo (`public/fonts/satoshi.woff2`); **JetBrains Mono** nos rótulos e números de interface.

### 00 — Abertura (o próprio hero no primeiro estado)
- Fundo preto com o cabelo em macro (`public/img/cabelo.webp`) desde a primeira pintura (no `<style>` do `index.html`); "pente" (200) e "fino" (800) centrados, os cantos com "Pente Fino · Barbearia", "Pular →", "Corte · barba · toalha quente" e o contador "Pente #8".
- O pente (`public/img/ferramentas/pente.webp`) entra pelo canto de cima e percorre uma curva até a borda esquerda, inclinado como na mão; sete fios de luz paralelos se desenham atrás dele (os dentes), o contador desce até #0.
- Os fios brilham, o cabelo apaga de baixo para cima, a cadeira aparece em silhueta, as duas palavras vão para os cantos e crescem (FLIP), o canhão de luz acende a cadeira e as letras (degradê de foco nas letras), e a interface entra: nav, a frase digitada letra a letra, o status, o texto e os botões. ~3,3 s. Rolar, tocar, teclar ou "Pular" acelera até o fim.

### 01 — Hero e a passagem para o claro
- "Você escolhe o corte. / **A gente passa o**" no canto, completada pelo nome gigante; "pente" atrás da cadeira, "fino" na frente, cortado pela borda de baixo.
- A **cadeira 3D** (`public/modelos/cadeira.glb`, carregada em `src/gl/cadeira.js`) sob um canhão de luz (o feixe é CSS, a poça de luz no chão e a poeira são do Three.js), com couro preto envernizado e cromo refletindo um estúdio próprio (`src/gl/estudio.js`); ela olha para o cursor com mola.
- Status de verdade ("Aberto agora · próxima cadeira 14:40" ou "Fechado agora · abre amanhã às 9:00"), calculado pelo horário da casa (`src/secoes/horario.js`).
- Hero preso por ~1,35 tela: a interface sai por marco, as palavras se afastam, a cadeira gira ~45° e chega perto, e o fundo clareia como névoa (névoa exponencial calibrada pela distância da cadeira) até o osso. O cardápio sobe por cima enquanto a cadeira ainda se dissolve.

### 02 — Cardápio ("Todo corte tem um número.")
- Sete linhas: número, nome, descrição, duração, preço e "Agendar". As linhas ficam apagadas e a ativa acende; a **ferramenta do serviço** (máquina, aparador, tesoura, navalha, pente, pincel: recortes em `public/img/ferramentas/`) segue o mouse com mola e inclina com a velocidade, trocando com um giro quando a linha muda.
- Sem mouse, acende a linha que passa pelo meio da tela e a ferramenta fica ao lado dela; no celular, pequena, embaixo do número.

### 03 — Por que agendar (o manifesto)
- Cena presa, a frase no meio e um **carrossel de três peças 3D feitas em código** (`src/secoes/manifesto.js`: relógio com a hora certa, lata de pomada com o pente em relevo, borrifador) numa órbita inclinada. A peça da frente passa na frente da frase e as de trás passam atrás: são dois canvas, um atrás e um na frente do texto.
- Rolando, o carrossel dá um passo por peça, com patamares; a pílula embaixo mostra o fato da peça da frente ("−1 dia" lembrete, "R$ 10" de sinal, "60 s" para agendar). Clicar numa peça gira o carrossel até ela pelo caminho curto e a rolagem segue dali; arrastar gira a peça com inércia limitada.

### 04 — As cadeiras (quatro espelhos)
- Cena presa: quatro espelhos com moldura cromada e luminária pendente; o ativo abre e acende a luz, com a foto do barbeiro trabalhando refletido. A luz passa de espelho em espelho com a rolagem; hover e clique também escolhem; setas do teclado andam.

### 05 — Cortes
- Chips de filtro por barbeiro (com FLIP) e oito cortes em quatro colunas; a foto vira de costas no hover (no celular, ao passar pelo meio da tela). "Agendar este corte" abre a gaveta com o serviço e o barbeiro.

### 06 — Clube, 07 — Bancada, 08 — Vale-presente
- **Clube:** três planos em leque presos à rolagem, o do meio preto com "Mais escolhido"; a economia conta de R$ 00 até o valor.
- **Bancada:** quatro produtos em pedestal sob o foco, "Adicionar" que vira "Na sacola".
- **Vale-presente:** cartão de metal escovado que assenta com a rolagem, inclina com o mouse e troca o valor como hodômetro; chips R$ 80, R$ 150, R$ 250.

### 09 — Avaliações, 10 — Endereço, 11 — Dúvidas, 12 — Fecho
- **4,9** gigante que rola como hodômetro de 0,0; pilha de depoimentos com "1 / 4 · Próximo" (gira sozinha a cada 6 s, pausa no hover).
- Mapa desenhado em SVG com a rota do metrô animada, horário com o dia de hoje marcado e o adesivo "Sem hora marcada até as 18h". Sem cidade nem marco real: endereço de exemplo.
- Dúvidas: o título sai do desfoque palavra a palavra; acordeão com altura animada, um aberto por vez; faixa "Contratando: duas cadeiras para alugar".
- Fecho: "A cadeira fica livre **às 14:40.**" (o próximo horário de verdade) e o nome inteiro gigante no rodapé, com o foco seguindo o mouse.

### 13 — Agendamento (a gaveta)
- Gaveta à direita (de baixo, no celular), véu com desfoque, foco preso, Esc fecha. Passo 1: serviços com o ícone da ferramenta. Passo 2: "Primeira cadeira livre" e os barbeiros (avanço automático). Passo 3: sete dias a partir de hoje e a grade de 20 em 20 minutos dentro do horário da casa, com horários ocupados riscados. Passo 4: nome, celular e cartão com máscara e validação; "Pagar sinal de R$ 10" com carregando.
- Confirmação: o pente se desenha, o resumo, a data do próximo corte (21 dias depois), "Adicionar à agenda" (baixa um `.ics` de verdade), "Segurar dd/mm também" e "Demonstração · nada foi cobrado".

### Movimento e acessibilidade
- Rolagem suave com **Lenis** e um freio na roda (`src/motion/guia.js`: no máximo ~1,1 tela por segundo); no toque, a rolagem nativa, sem nada cancelado.
- Textos entram por marco, com tempo fixo; o que é imagem anda preso à rolagem. Títulos de seção sobem palavra por palavra.
- Barra de rolagem própria sobreposta; a nav some ao descer, volta ao subir e troca para tinta escura nas seções claras.
- `prefers-reduced-motion`: sem abertura (o hero já assentado), trocas secas.
- `?tema=vinho` ou `?tema=conhaque` troca o couro da cadeira; `?hora=14:20` simula a hora (para gravar com a casa aberta).

---

## Parte 2 — Como construir (stack)

- **Vite sem framework**: HTML, CSS e JS puros. Crie o `package.json` à mão (não use um template do `npm create`, que traz arquivos de exemplo), com `"type": "module"`, `"private": true` e os scripts `"dev": "vite"`, `"build": "vite build"` e `"preview": "vite preview"` (nome e versão à sua escolha), e instale com versão travada, escrito por extenso (`npm install`, não `npm i`), um comando por linha:
  - `npm install -E three@0.186.1 gsap@3.15.0 lenis@1.3.26 @fontsource-variable/unbounded@5.3.0 @fontsource-variable/jetbrains-mono@5.3.0` (o `GLTFLoader`, o decodificador meshopt e o `RoundedBoxGeometry` vêm de `three/examples/jsm`);
  - `npm install -E -D vite@8.3.3` (dependência de desenvolvimento).
- **Copie os arquivos** com `cp -R` (as pastas inteiras de uma vez, um comando por linha, sem encadear com `&&`: em sessões com permissões restritas, comando composto pede aprovação):

  | de | para |
  |---|---|
  | `arquivos/index.html` | a raiz |
  | `arquivos/vite.config.js` | a raiz (`base: './'`: o `dist/` abre em qualquer pasta da hospedagem) |
  | `arquivos/src/` (a pasta inteira) | `src/` |
  | `arquivos/public/` (a pasta inteira) | `public/` |

  Copie antes de existir uma pasta `src/` ou `public/` na raiz (senão o `cp -R` cria `src/src/`). A pasta `arquivos/` continua onde está: não entra no site nem no `dist/`.

  Confira depois da cópia: `src/main.js`, `src/motion/` (8 módulos), `src/gl/` (`cadeira.js`, `estudio.js`), `src/secoes/` (`index.js`, `manifesto.js`, `horario.js`, `odometro.js`), `src/agenda.js`, `src/styles/` (com `site.css`), `public/img/` (`cabelo.webp`, `espelho-1` a `4`, `cortes/` com 16 fotos, `produtos/` com 4, `ferramentas/` com 6), `public/fonts/satoshi.woff2`, `public/modelos/cadeira.glb` e `public/marca.svg`.
- **CSS numa folha só, por `<link>`**: o `arquivos/index.html` já traz, no `<head>`, o estilo crítico da abertura inline (fundo preto, cabelo, nome escondido até a fonte chegar, sem transição no primeiro quadro) e, logo depois, `<link rel="stylesheet" href="/src/styles/site.css">` (fontes, tokens e seções por `@import`). Mantenha assim e nunca importe CSS pelo JS: no dev do Vite ele chega depois dos módulos e a página aparece crua por um instante a cada recarregamento.
- Leia o cabeçalho dos módulos antes de mexer em qualquer coisa: `src/main.js` liga tudo na ordem certa (botões, Lenis e freio, cadeira, nav, hero preso, títulos, seções, agendamento e, por último, a abertura). O mapa de cada arquivo está no guia.
- `arquivos/conceito/` e `arquivos/receitas/` não entram no site; `arquivos/fonte/` só serve para refazer imagens e preparar outra cadeira (ver o guia).
- No fim:
  - `npm run build` passa sem aviso de arquivo faltando (o aviso de "chunk" acima de 500 kB é do Three.js e é esperado: não mexa nisso);
  - `npx vite preview` abre o site, a abertura roda (pente, fios, cadeira acendendo), o console fica limpo (sem o aviso `[cadeira] sem o modelo`) e recarregar nunca mostra a página sem estilo;
  - rolando: a cadeira gira e some na névoa clara e o cardápio sobe por cima; no cardápio a ferramenta segue o mouse; no manifesto a pílula troca de "−1 dia" para "R$ 10" e "60 s" com a rolagem, e clicar numa peça traz ela para a frente (rolar depois segue dela); os espelhos acendem um por um;
  - todo "Agendar" abre a gaveta, os quatro passos funcionam e a confirmação aparece;
  - nada rola para o lado no celular (390 px);
  - o `dist/` sobe em qualquer hospedagem estática, inclusive numa subpasta. Confira com um servidor estático de verdade, não com o `vite preview` (ele devolve o `index.html` para qualquer caminho e esconde arquivo faltando): copie o `dist/` para uma pasta `barbearia/` dentro de uma pasta de teste, rode `python3 -m http.server 8080` na pasta de teste, abra `http://localhost:8080/barbearia/` e confira o console sem nenhum 404, a cadeira em 3D e as ferramentas do cardápio.
