import{a as e,t}from"./i18n-CQJUCWSd.js";import{R as n}from"./CanvasPool-CyZOLhJT.js";import"./app-ChDrRBCC.js";import{l as r}from"./Filter-BzbWN87F.js";import{f as i,n as a,y as o}from"./widgets-BChrAW30.js";import{n as s}from"./CanvasRenderer-Bl5tbyXE.js";import{t as c}from"./version-Cm1mOd-q.js";import{t as l}from"./screen-C_WIFWkb.js";import{u}from"./index-VtjfG0az.js";var d=`# Histórico de versões

Cada mudança pedida soma 0,1 na versão (v0.9 → v1.0 → v1.1 ...). O número fica em \`src/version.ts\` (\`CHANGES\`).

| Versão | Data | Mudança |
|---|---|---|
| v0.1 | até 28/11/2026 | Primeira animação da Araci com os sprites do PixelLab |
| v0.2 | até 28/11/2026 | Projeto web para teste (Vite + PixiJS) |
| v0.3 | até 28/11/2026 | Flecha refeita, com 3 variações de efeito |
| v0.4 | até 28/11/2026 | Vórtice em hélice como flecha especial (arco no nível máximo) |
| v0.5 | até 28/11/2026 | Geração dos assets da lista do PixelLab |
| v0.6 | até 28/11/2026 | Melhores animações e assets possíveis |
| v0.7 | até 28/11/2026 | Visual inspirado no vídeo de referência (escuro e iluminado) |
| v0.8 | até 28/11/2026 | Sprites menores com mais detalhe, testes de escala |
| v0.9 | até 28/11/2026 | Heróis em 96 px com luz e animações mais suaves |
| v1.0 | até 28/11/2026 | Pacote 1 de animações (idle, dano, morte, inimigos, chefes) |
| v1.1 | até 28/11/2026 | Ícones |
| v1.2 | até 28/11/2026 | Chão (tiles) |
| v1.3 | até 28/11/2026 | Shaders e vaga-lumes presos ao mundo |
| v1.4 | até 28/11/2026 | Coesão do cenário |
| v1.5 | até 28/11/2026 | Desempenho (FPS baixo) |
| v1.6 | até 28/11/2026 | Jogo publicado num site para testar de qualquer lugar |
| v1.7 | até 28/11/2026 | Compatível com celular deitado |
| v1.8 | até 28/11/2026 | Hospedagem grátis no GitHub Pages |
| v1.9 | até 28/11/2026 | Correção de erro no site |
| v2.0 | até 28/11/2026 | Zoom da tela nas configurações |
| v2.1 | até 28/11/2026 | Globo: eixo vertical do mouse corrigido |
| v2.2 | até 28/11/2026 | Habilidade da Araci mirável |
| v2.3 | até 28/11/2026 | Mirar e andar: herói anda de costas mirando |
| v2.4 | até 28/11/2026 | Animação da Jaci soltando o poder andando de costas |
| v2.5 | até 28/11/2026 | Configurações no pause |
| v2.6 | até 28/11/2026 | Q da Jaci onde está o mouse / segurando o botão no celular |
| v2.7 | até 28/11/2026 | Cinzas viram ouro; armas sobem de nível com ouro |
| v2.8 | até 28/11/2026 | Botões das configurações sumindo (fase teste) |
| v2.9 | até 28/11/2026 | Travamento no fim da fase |
| v3.0 | até 28/11/2026 | Mira do Q da Jaci mais discreta |
| v3.1 | até 28/11/2026 | Correção: mira do Q, não o arco |
| v3.2 | até 28/11/2026 | Visual mais limpo e segundo travamento no fim da fase |
| v3.3 | até 28/11/2026 | Círculos da Araci com menos efeito |
| v3.4 | até 28/11/2026 | Orbe da Jaci refeita e novo efeito do Halo das Marés |
| v3.5 | até 28/11/2026 | Atalho do iPhone se atualiza sozinho |
| v3.6 | até 28/11/2026 | Menos partículas e vaga-lumes, sem efeitos apagados |
| v3.7 | até 28/11/2026 | Mira do Q alcança tudo para baixo no celular |
| v3.8 | até 28/11/2026 | Sem cópias apagadas (bloom) em todo o jogo |
| v3.9 | até 28/11/2026 | Halo das Marés comprado com ouro; zoom da mira no celular |
| v4.0 | até 28/11/2026 | Assinaturas dos três heróis compradas com ouro |
| v4.1 | até 28/11/2026 | Código em repositório privado; formas de arma equipáveis |
| v4.2 | 28/11/2026 | Número da versão no menu e aviso "Atualizar" |
| v4.3 | 28/11/2026 | Heróis liberados só ao concluir a fase deles; botão Modo debug no lugar de Fases rápidas |
| v4.4 | 28/11/2026 | Menu novo: arte de fundo, título no centro, opções à esquerda, versão longe do canto; música de natureza no menu |
| v4.5 | 28/11/2026 | Ícone do jogo (atalho do iPhone, aba do navegador e Android) |
| v4.6 | 28/11/2026 | Nova música da partida e do chefe (tambor, ganzá, baixo, kalimba e flauta) |
| v4.7 | 28/11/2026 | Aviso discreto de atualização no meio da partida |
| v4.8 | 28/11/2026 | Aviso de atualização da partida no topo, abaixo do relógio |
| v4.9 | 29/11/2026 | Fases de 10 min: líder do bando (mini chefe) aos 3, 6 e 9 min; a Âncora desperta ao matar o dos 9 min e o rito precisa acabar até 10:00 |
| v5.0 | 29/11/2026 | Sem derrota aos 10 min (a Âncora espera o último líder); fase rápida de 5 min com líderes aos 2, 3 e 4 min |
| v5.1 | 29/11/2026 | Líderes de bando são o bicho da própria fase (nome + Alfa), um pouco maiores, com contorno vermelho e barra de vida |
| v5.2 | 29/11/2026 | Enxame na clareira vem com o Sagui Alfa |
| v5.3 | 29/11/2026 | Contorno do líder sem filtro (bichos sumindo no celular); drops de XP e energia mais chamativos e sem tremer; relógio com o total e o próximo evento |
| v5.4 | 29/11/2026 | XP sem tremer ao ser puxado; relógio só com o tempo e evento só com o nome; flecha da Araci sai da frente do arco |
| v5.5 | 29/11/2026 | Pétalas e pólen da primavera desenhados (antes pareciam quadrados); ataque dos heróis não é mais cortado (cabe na recarga, dano não interrompe); mira fixa no alvo, sem virar de um lado pro outro |
| v5.6 | 29/11/2026 | Araci andando de costas atirando: laço do arco puxado contínuo, sem piscar entre os tiros |
| v5.7 | 29/11/2026 | Tiro sempre com animação completa: alvo fixo até o tiro sair, recarga espera o fim do golpe; andando de costas a Araci faz o tiro inteiro |
| v5.8 | 29/11/2026 | Bichos invisíveis no celular: texturas não são mais descarregadas no meio da fase; contorno do líder usa 1 textura por folha; registro de erros no menu (Modo debug) |
| v5.9 | 29/11/2026 | Causa do sumiço achada: o contorno do líder quebrava o Pixi ao apagar o corpo (bichos e herói ficavam invisíveis); travas contra NaN e checagem no registro |
| v6.0 | 29/11/2026 | Cartas: no máximo 5 passivas e 5 habilidades especiais por partida (depois só para subir as escolhidas); tudo no máximo vira carta de +200 de ouro; HUD mostra armas, um "|" e as habilidades escolhidas |
| v6.1 | 29/11/2026 | PixiJS 8.23 (antes 8.6.6), Vite 6.4 e TypeScript 5.9; módulos de desenho importados para o build publicado; degradês no formato novo; coletor novo desligado |
| v6.2 | 29/11/2026 | Vite 8.3 e TypeScript 7.0 (build 0,4 s em vez de 3 s; checagem 2x mais rápida); configuração do Vite no formato novo |
| v6.3 | 30/11/2026 | Mais fluido: drops de XP e energia em imagens prontas (quadro pesado caiu de ~15 ms para ~6 ms) e brilho de dano dos bichos fora do desenho quando apagado; HUD: à esquerda do "|" só o que é do herói, à direita tudo o que foi pego na partida |
| v6.4 | 30/11/2026 | Contorno do líder some quando ele morre (antes ficava em pé ao lado do corpo) |
| v6.5 | 30/11/2026 | Movimento sem tremido (câmera e personagens arredondados juntos na tela); imagens enviadas à placa de vídeo no carregamento (sem travadinha quando bicho novo aparece); medidor de FPS no Modo debug |
| v6.6 | 30/11/2026 | Desempenho: resolução interna até Full HD, gradação dentro do pós-efeito (1 passada a menos), qualidade automática abaixo de 45 FPS, aviso de placa integrada/sem aceleração, placa no medidor; HUD só com armas + chip ✦, habilidades na pausa e embaixo das cartas |
| v6.7 | 30/11/2026 | Itens vão para o inventário assim que a tela de resultado abre (antes só ao clicar em Continuar); na derrota o item mais raro já vem escolhido; aviso de inventário cheio; itens ganhos no Modo debug ficam ao desligar |
| v6.8 | 30/11/2026 | Pede a placa de vídeo de alto desempenho; Configurações mostram a placa em uso, botão para trocar (recarrega já com ela) e ajuda passo a passo para ligar a aceleração no Chrome/Edge |
| v6.9 | 30/11/2026 | Bolsa da partida gravada a cada item pego; se a partida for interrompida (aba fechada, página atualizada, Reiniciar fase), os itens voltam para o inventário com aviso |
| v7.0 | 30/11/2026 | Líderes da fenda (fases 3-5) avisam "Líder do bando", nunca se escondem na mata, seta vermelha aponta onde estão, topo mostra "Derrote o X · líderes N/3" e a morte conta na tela; resultado com muitos itens encolhe para os botões caberem |
| v7.1 | 30/11/2026 | Resultado com mais de 6 itens mostra uma grade só de ícones; tocar mostra nome e atributo (e escolhe o item na derrota) |
| v7.2 | 30/11/2026 | Atualização no fim da partida: se sair versão nova durante o jogo, os botões do resultado viram "Atualizar e continuar/repetir", instalam e voltam para onde o jogador ia |
| v7.3 | 30/11/2026 | Botão "Equipar melhores" no Inventário: equipa o item mais forte de cada espaço (raridade, nível, aprimoramento e afixos) no herói selecionado |
| v7.4 | 30/11/2026 | iPhone: textos de debug sem ampliação automática, registro de erros vira botão "Erros (N)", Configurações em 2 colunas em telas baixas, barra de nível e HUD dentro da área segura; opção "Mostrar FPS" (Configurações e pausa) |
| v7.5 | 30/11/2026 | Sem o aviso de "placa de vídeo integrada" no menu (o aviso de aceleração desligada continua) |
| v7.6 | 30/11/2026 | Mapa: o "arbusto" sem imagem (dois círculos verdes chapados no chão) virou bromélia |
| v7.7 | 30/11/2026 | Registro de erros: nome da tela certo (Menu, Partida...), menor (3 linhas) e à direita, sem cobrir os botões do menu |
| v7.8 | 30/11/2026 | Resumo de combate no fim da partida: dano de cada arma/habilidade/carta, maior golpe e o que mais machucou |
| v7.9 | 30/11/2026 | Modo Infinito (libera ao concluir as 5 fases da estação; dificuldade sobe por minuto, líder a cada 3 min, recorde por herói) e Desafios na preparação (Correria, Horda, Coração de Vidro, Seca, Só o Herói) com bônus de recompensa |
| v8.0 | 30/11/2026 | Enciclopédia do Véu no menu: fichas das 15 criaturas (abrem ao derrotar; lenda após várias derrotas) e 18 Conquistas com recompensa em ouro (aviso no resultado) |
| v8.1 | 30/11/2026 | Itens: 5 conjuntos com bônus de 2 e 4 peças (mostrados no Inventário), botão Desmanchar fracos (comuns/incomuns soltos, com confirmação) e botões do item reorganizados |
| v8.2 | 30/11/2026 | Dicas da primeira partida (andar, esquiva, cartas, habilidade, mata, líder, Âncora, itens; uma vez cada, opção nas Configurações) e vibração no celular (dano, nível, líder, chefe; opção nas Configurações) |
| v8.3 | 01/12/2026 | Texto em HD: letras com filtro suave e mipmaps (sem serrilhado ao reduzir/ampliar a interface) e resolução maior |
| v8.4 | 01/12/2026 | Sandbox: "Voltar ao mapa" pela pausa travava o jogo (a partida ficava presa em pausa) |
| v8.5 | 01/12/2026 | Inventário com o herói no meio e os 4 espaços em volta; botão Ferreiro (bigorna) abre a tela dos Sets Arcanos por bioma e por herói (forja ainda desligada) |
| v8.6 | 01/12/2026 | Botão Ferreiro no canto superior do painel do herói, no inventário |
| v8.7 | 01/12/2026 | Herói do inventário (e criaturas da Enciclopédia) apoiados no chão: usa a âncora do pé do sprite |
| v8.8 | 01/12/2026 | Ferreiro: Set Arcano por bioma, cada molde no chefe da fase 5 de uma estação (Primavera Arma, Verão Amuleto, Outono Vestes, Inverno Talismã); herói vem do inventário, sem escolher |
| v8.9 | 01/12/2026 | Perfil por herói: inventário, fases, recordes e santuário separados por herói (o save antigo fica com a Araci); ouro, Essência, Enciclopédia, conquistas e configurações são globais. Escolher o herói em Heróis ou na preparação troca o perfil |
| v9.0 | 01/12/2026 | Ferreiro novo: bigorna com Forjar e abas Aprimorar (funciona), Atributos (troca/adiciona com Essência; materiais de estação em breve) e Sets (biomas e 4 espaços com dica do que falta). Mercador Ambulante ao lado do Ferreiro (estoque em breve) |
| v9.1 | 01/12/2026 | Forja do Set Arcano ligada: Bugio dá Fragmento Lendário, elites Cristal Arcano e líderes o Fragmento da estação (50%); Curupira dá o molde da estação (25%). Forjar: 2 Lendários + 4 Cristais + 6 Fragmentos da estação + 800 de ouro, 25% de chance (falha perde metade, molde fica), qualidade Comum/Fina/Perfeita. Raridade Arcana, +1 a +5 com Fragmento Lendário, elementos de estação nos itens (fogo, vento, gelo, neutro) |
| v9.2 | 01/12/2026 | Reforjar a qualidade da peça Arcana já forjada (aba Sets): 1 Fragmento Lendário + 1 Cristal Arcano, sorteia de novo 60/30/10 (pode subir ou descer) |
| v9.3 | 01/12/2026 | Efeitos das 12 peças Arcanas e bônus de set completo funcionando no combate (Araci: flecha rúnica extra, energia em dobro, corrida após esquiva, brasas 2x, Pulso duplo; Ubirajara: onda na estocada, +30% em presos, armadura cercado, Pedra do Trovão, dois anéis; Jaci: orbe extra, cura no Eclipse, escudo, Eclipse maior, buraco de 3 s) |
| v9.4 | 01/12/2026 | Mercador Ambulante funcionando (valores provisórios): 5 itens por dia por herói (90 a 1.200 de ouro), item da semana lendário +2 por 2.500 e aba Vender (paga o dobro do desmanche; não compra equipados, favoritos nem Arcanos) |
| v9.5 | 01/12/2026 | Enciclopédia ganha a aba Materiais (de onde cai cada material e molde, quanto o herói tem); 5 conquistas da forja (Planta Antiga, Mãos de Ferreiro, Set Arcano Completo, Obra-prima, Alma da Estação), pagas na hora no Ferreiro; resumo de combate mostra o dano dos efeitos Arcanos |
| v9.6 | 01/12/2026 | Arte nova (PixelLab): ícones dos 6 materiais, dos 4 moldes e das 12 peças Arcanas, e o Mercador Ambulante desenhado na banca |
| v9.7 | 01/12/2026 | Ícones novos (PixelLab): conquistas (Enciclopédia e aviso no resultado), Essência do Véu, 4 elementos, 5 conjuntos de itens, 5 desafios e Modo Infinito |
| v9.8 | 01/12/2026 | Tela cheia: a faixa de baixo ficava sem a luz/escuridão do mapa (camada de luz não crescia); opção Tela cheia nas Configurações e na pausa, com o Esc preso ao jogo (segurar Esc sai); tecla P também pausa; a dica some durante a pausa |
| v9.9 | 01/12/2026 | Tela Heróis sem as abas de herói: mostra o herói em uso (a troca de herói fica na preparação da fase) |
| v10.0 | 01/12/2026 | Ondas: a tela não fica mais vazia. O respiro de 4 s por minuto só acontece com 15+ inimigos em campo; com menos de 10 vivos as ondas vêm 2x mais rápido; com a Âncora acesa continua vindo um fio de inimigos |
| v10.1 | 01/12/2026 | Inimigos presos atrás de árvores dentro da mata (invisíveis) ou muito longe voltam para perto do herói, fora da tela: a fase não fica mais vazia por um tempo |
| v10.2 | 01/12/2026 | Bandos dos líderes maiores (6 a 24 bichos; Mordalume 14, antes 9) e nascendo em volta do herói, fora da tela, em vez de numa fenda distante |
| v10.3 | 01/12/2026 | Resultado da vitória ganha o botão "Próxima fase" (vai direto à preparação da fase seguinte; depois da fase 5, à fase 1 da próxima estação); as ondas não têm mais pausa: os inimigos vêm sem parar |
| v10.4 | 01/12/2026 | Menu principal: depois de concluir alguma fase, o botão Campanha vira "Continuar · Fase N · Estação" e leva direto à preparação da próxima fase do herói em uso |
| v10.5 | 01/12/2026 | Inventário: botões Habilidades (melhorias do herói), Mercador e Ferreiro do mesmo tamanho no topo; o botão Heróis saiu do menu e o "Heróis e equipamentos" saiu da tela do bioma (tudo pelo Inventário) |
| v10.6 | 01/12/2026 | Pausa mostra as informações da fase: bioma, fase, estação (vida e quantidade dos inimigos, mecânica), objetivo atual com o próximo evento, desafios ativos, tempo e abates |
| v10.7 | 01/12/2026 | Novo drop: Ímã (ferradura vermelha) que puxa todas as gemas, moedas e itens do mapa. Cai dos líderes com 50% e dos inimigos comuns com ~0,25% (garantido a cada ~450 abates sem ímã); no máximo 2 no mapa |
| v10.8 | 01/12/2026 | Corrige a linha escura enorme que cruzava a tela quando havia um ímã no chão (o arco do desenho ligava ao último desenho do quadro) |
| v10.9 | 01/12/2026 | Ímã com a mesma raridade do item de vida (0,6% por abate, garantido a cada ~260 abates; líderes 50%) e puxando o mapa inteiro, inclusive o que cair nos 2 s seguintes |
| v11.0 | 01/12/2026 | Corrige trava depois da Âncora (corpo de inimigo duplicado dava erro a cada quadro); colisão na Âncora, troncos inteiros, cogumelos e pedras; itens caem pela metade; Mercador sempre responde ao clique e diz o motivo; resultado com Próxima fase, Repetir, Mapa do bioma, Inventário, Resumo e um só Atualizar (reinicia e volta para a próxima fase); desmanche em massa por raridade |
| v11.1 | 01/12/2026 | Fases de chefe (Bugio e Curupira): o chefe aparece assim que a Âncora desperta, sem rito; derrotá-lo encerra a fase |
| v11.2 | 01/12/2026 | Novidades: clicar na versão, no canto do menu, abre as notas de todas as atualizações (da mais nova para a mais antiga), com rolagem pela roda do mouse ou arrastando |
| v11.3 | 01/12/2026 | Versão do menu em branco, dentro de um botão inteiro clicável (abre as Novidades) |
| v11.4 | 03/12/2026 | Mata Atlântica ganha 3 bichos (Mico-leão-dourado, Muriqui como líder, Borboleta-coruja em bando) e a Viúva-negra rara a partir da fase 2 (3%, 5%, 7%, 10%); efeitos no herói com aviso no HUD: Ferrugíneo queima, Mordalume envenena, Perereca deixa lento na queda do salto, Vespa de Vidro envenena e deixa lento, Viúva-negra cega (tela escura em volta), deixa lento e envenena, bichos Ígneos queimam; poça de fogo do Verão vira chamas de verdade (fogo, brasas, fumaça e luz) e deixa queimando |
| v11.5 | 03/12/2026 | Viúva-negra agora anda no chão: o corpo fica sobre a sombra (antes parecia voar) e a sombra cobre as patas. |
| v11.6 | 03/12/2026 | A boca da urna marajoara não fica mais abrindo e fechando ao andar (filtro suave na imagem da urna). |
| v11.7 | 03/12/2026 | Efeitos realistas: explosões com clarão, bolas de fogo, fumaça e chão queimado; ondas de choque com poeira; Coroa de Brasas e Pulso da Coroa com fogo de verdade; brasas das habilidades viram chamas; Vento Cinéreo, ciclone e rajadas do Outono com fios de vento, poeira e folhas; tornado de fogo novo. |
| v11.8 | 03/12/2026 | Herói mostra o estado no corpo: em chamas quando queima, bolhas e gotas verdes quando envenenado, cristais de frio quando lento, fumaça escura quando cego. Ícones dos estados em cima da cabeça com anel de tempo. |
| v11.9 | 03/12/2026 | Perereca anima de verdade: fica sentada respirando, anda em pulinhos sincronizados com o desenho, agacha tremendo antes do salto, se estica no ar e amassa ao cair. Corrigido o salto grande, que saía do canto do mapa. |
| v12.0 | 03/12/2026 | Item de vida virou um coração vermelho batendo, com cruz de cura, brilho, anel e luz própria (aparece no escuro). Ímã um pouco menor. |
| v12.1 | 03/12/2026 | Perereca agora deixa Fraqueza (−30% de dano por 4 s) em vez de lentidão, com efeito roxo no corpo, ícone de espada partida e aviso no HUD. Corrente de Tempestade com raio de verdade: zigue-zague, galhos, brilho em camadas, pisca e clarão nos alvos. |
| v12.2 | 04/12/2026 | Corrige tela preta no celular: as imagens não vão mais todas para a placa de vídeo de uma vez (coletor ligado e resolução 1.5 no celular); folhas de sprite acima de 4096 px quebradas em linhas |
| v12.3 | 04/12/2026 | Selecionar vários itens para vender no Mercador (com marcar por raridade) e para desmanchar no Inventário (com confirmação) |
| v12.4 | 04/12/2026 | Fogo mais leve: as línguas de fogo viram imagens prontas (ParticleContainer) em vez de curvas redesenhadas a cada quadro; render com muito fogo caiu de ~7 ms para ~4 ms |
| v12.5 | 04/12/2026 | Chamas voltam a ter a forma exata de antes (mesmas curvas e borda dura, num atlas de formas prontas), mantendo o desempenho: render com muito fogo ~3,6 ms (antes 7 ms) |
| v12.6 | 04/12/2026 | Chamas desenhadas com sprites comuns (mesmo caminho dos personagens) em vez do ParticleContainer, que podia sair diferente em algumas placas de vídeo; aparência idêntica à original (0,02% de pixels diferentes) e ainda mais leve que o desenho antigo |
| v12.7 | 04/12/2026 | Mais fluidez: partículas, fumaça, fagulhas, bolas da explosão e fios do vento viram sprites prontos; desenhos vazios não são refeitos; HUD e máscara do retrato só redesenham quando mudam (quadro mediano 3,5→2,4 ms, piores 1% 5,8→4,4 ms) |
| v12.8 | 04/12/2026 | Efeitos novos nas habilidades: Lança de Ipê com corte e lascas, Halo das Marés com correntes de água, Lótus de Cristal com rastro e explosão de cristais, Lança Solar com calor e faíscas, Orbes Lunares com luar e poeira de estrelas, lascas com brilho, Brado da Terra racha o chão, Eclipse com espiral e explosão maior — tudo no sistema rápido de sprites |
| v12.9 | 04/12/2026 | Opção Mostrar FPS agora tem três modos: Desligado, Simples (só FPS) e Completo (FPS, tempo do quadro em ms, pior quadro, tempo da lógica do jogo e resolução) |
| v13.0 | 04/12/2026 | Pausa: a lista de habilidades da partida não vaza mais do painel; ganha colunas e, se precisar, encolhe para caber |
| v13.1 | 04/12/2026 | Lança Solar renovada: lâmina dourada maior, sol girando na base da ponta, cauda de fogo que afina e ondula, luz acompanhando a lança, anel de luz ao disparar e faíscas com clarão a cada acerto |
| v13.2 | 04/12/2026 | Lança Solar menor, com ponta só na frente (haste dourada de ponta redonda atrás), anel ciano no encaixe da lâmina, fitas cianas espiralando em volta da haste e faíscas cianas |
| v13.3 | 04/12/2026 | Lança Solar um pouco maior (30%), mantendo o formato e os detalhes cianos |
| v13.4 | 05/12/2026 | Selo do nível da partida aparece inteiro por cima do retrato (antes o retrato cobria parte dele) |
| v13.5 | 05/12/2026 | Selo no retrato mostra o nível do herói (o nível da partida continua no rodapé, junto da barra de experiência) |
| v13.6 | 09/12/2026 | Modo debug: na partida, End vence a fase na hora e Page Down perde como se tivesse morrido |
| v13.7 | 09/12/2026 | Se uma fase falhar ao abrir, o jogo volta ao menu em vez de travar repetindo o erro "reading update"; a troca de telas não trava mais por causa de uma tela quebrada |
| v13.8 | 09/12/2026 | Tela de resultado com botões de ícone: Inventário, Mapa e Resumo à esquerda (sempre no mesmo lugar); à direita Próxima fase quando vence ou Repetir fase quando perde |
| v13.9 | 09/12/2026 | Fluxo novo: na primeira vez escolhe o herói e vai ao globo; menu com Continuar (direto à escolha de fase) e Campanha; seta ao lado do nome no Inventário para trocar de herói; atualização no fim da partida trava os outros botões e volta ao menu; tudo é separado por herói, menos ouro e Essência do Véu |
| v14.0 | 09/12/2026 | Preparação da fase mostra só o herói em uso; a troca de herói fica na seta ao lado do nome, no Inventário |
| v14.1 | 09/12/2026 | Preparação volta a mostrar os 3 heróis só para ver: os bloqueados ficam pretos com o formato do personagem e o que falta para liberar; a troca continua no Inventário |
| v14.2 | 09/12/2026 | A tela de preparação saiu: Jogar na escolha de fase começa a partida direto com o herói em uso; os Desafios ficam na escolha de fase, ao lado do Modo Infinito |
| v14.3 | 09/12/2026 | A tela de preparação (com Trocar itens e Desafios) voltou como estava; a escolha de herói da primeira vez agora aparece ao clicar em Campanha, antes do globo |
| v14.4 | 09/12/2026 | A tela de preparação não existe mais: Jogar na escolha de fase começa direto com o herói escolhido; Desafios ficam na escolha de fase; o herói se escolhe na primeira Campanha e depois só pela seta do Inventário |
| v14.5 | 09/12/2026 | Mobs elementais com aura e partículas (fogo no Verão, gelo no Inverno); novos elementais: veneno na Primavera e vento que empurra no Outono |
| v14.6 | 09/12/2026 | Suporte a controle (Bluetooth/USB): analógico ou direcional anda, A dash, X/RB Q, Start pausa, analógico direito mira; nos menus o direcional escolhe e A confirma, B volta; no globo e no mapa um cursor |
| v14.7 | 09/12/2026 | Controle: menus também respondem a setas/Enter (controles Bluetooth em modo teclado), direcional fora do padrão reconhecido e aviso "Controle conectado" na tela |
| v14.8 | 09/12/2026 | Controle: analógico esquerdo suave (inclinação = velocidade, aceleração mais macia); analógico direito mira o Eclipse da Jaci e gira o globo; X esquiva, quadrado habilidade, outros botões livres |
| v14.9 | 09/12/2026 | Multiplayer, etapa 1: a partida aceita 2 heróis (cada um com armas, cartas e atributos próprios; inimigos atacam o mais perto; nível do time; derrota quando os dois caem). Teste no Modo debug com 2 controles |
| v15.0 | 09/12/2026 | Multiplayer online (2 jogadores): botão Jogar junto no menu; um cria a sala e passa o código, o outro entra; cada um com o próprio herói, cartas e itens; conexão direta grátis |
| v15.1 | 09/12/2026 | Multiplayer: as cartas aparecem por cima sem pausar o jogo de ninguém; só o anfitrião pausa (pausa os dois); o menu do convidado abre com o jogo rodando; sem Reiniciar fase no multiplayer |
| v15.2 | 09/12/2026 | Multiplayer: quem pausa ou sai do jogo fica invencível com PAUSA em cima; reconexão automática e botão Voltar à partida; o jogo pausa sozinho ao trocar de guia ou aplicativo; mobs dentro das árvores não são mais mirados |
| v15.3 | 10/12/2026 | Multiplayer: o botão Voltar à partida vale por 10 minutos depois de sair (antes 2 horas) |
| v15.4 | 10/12/2026 | Mapa de Pindorama redesenhado: as regiões encaixam sem buracos, com o contorno real do Brasil |
| v15.5 | 10/12/2026 | Novidades mostra a data de cada versão |
| v15.6 | 10/12/2026 | Mapa de Pindorama: o Litoral virou uma faixa própria no mar, separada da Mata Atlântica |
| v15.7 | 10/12/2026 | Modo Infinito só é liberado ao concluir as 5 fases do Inverno |
| v15.8 | 12/12/2026 | Chefes da Mata Atlântica: o Curupira é purificado ao ser derrotado e um baú de chefe cai e se abre na vitória |
| v15.9 | 16/12/2026 | Multiplayer: quando a sala existe mas a rede não deixa os aparelhos se ligarem, o aviso explica isso (antes dizia "Sala não encontrada") |
| v16.0 | 16/12/2026 | Menos travada ao voltar para a aba do jogo depois de um tempo fora (o tempo fora não conta para descartar imagens) |
| v16.1 | 16/12/2026 | Toque no código da sala para copiar |
| v16.2 | 16/12/2026 | Subir de nível cura 10 de vida depois de escolher a carta |
| v16.3 | 16/12/2026 | Medidor de FPS organizado: tempo de quadro, pior quadro, lógica e ping no multiplayer |
| v16.4 | 16/12/2026 | Nova carta Passo Duplo: dash com até 2 cargas, que recarregam uma de cada vez |
| v16.5 | 16/12/2026 | Prazo de 10 min por fase: se a Âncora não for reacesa a tempo a missão falha; o aviso da Âncora diz quanto tempo falta (a luta com o chefe não tem prazo) |
| v16.6 | 16/12/2026 | Combos do Q na aba Heróis (1500 de ouro): segure Q e solte para o golpe especial — Araci: Flecha da Aurora (explode no primeiro inimigo), Ubirajara: Lança da Terra (atravessa, prende e racha o chão), Jaci: Maré Crescente (onda que empurra e fere) |
| v16.7 | 16/12/2026 | Equilíbrio: Lança da Terra e Maré Crescente um pouco mais fracas (a Maré também alcança menos); o último líder do bando chega aos 8:30, sobrando 1:30 até o prazo de 10 min |
| v16.8 | 17/12/2026 | Sagui Venenoso: variação do Sagui com desenho próprio (fases 2 a 5 da Mata Atlântica); envenena ao encostar e deixa uma poça de veneno ao morrer |
| v16.9 | 19/12/2026 | Som gravado do PixelLab: músicas do menu, da Mata e do chefe, som de fundo da Mata em cada estação e 22 efeitos (armas, golpes, coleta, cartas, Âncora, vitória e derrota). O que não tem arquivo continua sintetizado |
| v17.0 | 19/12/2026 | Três variações venenosas com desenho do PixelLab: Muriqui Venenoso, Filho do Lodo Venenoso e Sapo da Fenda Venenoso (fases 2 a 5 da Mata). Como o Sagui Venenoso, envenenam ao encostar e deixam uma poça de veneno ao morrer |
| v17.1 | 19/12/2026 | Interface no estilo J10: todos os botões viraram tábuas de madeira com cipós (o principal em madeira clara) e as janelas grandes (inventário, heróis e fases) ganharam a moldura J10. Cartas, HUD e cartões de herói continuam no estilo antigo por enquanto |
| v17.2 | 19/12/2026 | Interface J10 no resto do jogo: cartas de nível com as molduras comum, rara e lendária; cartões de herói; janelas da forja, mercador, enciclopédia, desafios, pausa e resumo de combate; na partida, cartão do herói, relógio, espaços das armas e barra do chefe em madeira |
| v17.3 | 19/12/2026 | Controles de toque no estilo J10 (anel de madeira do joystick, botão Q de cristal e esquiva com o vento) e caixinhas J10 nas dicas, avisos de item/material e no contador de habilidades. Créditos: o áudio agora é do PixelLab |
| v17.4 | 19/12/2026 | Molduras J10 sem nada esticado: cantos com arabescos em tamanho fixo, madeira das bordas repetida e miolo cinza-escuro liso, no mesmo padrão em todos os botões, janelas, HUD e cartas. Cartas: a raridade muda só detalhes (filete na cor, gemas na rara/épica, gemas nos 4 lados na lendária). Sons novos: dano feminino da Araci, disparo de arco e um baque baixo ao acertar o inimigo |
| v17.5 | 20/12/2026 | Configurações: tamanho da interface (85% a 175%, aumenta a HUD e as dicas da partida) e qualidade gráfica (alta, média, baixa). Som de acerto mais alto; vibração curta ao acertar no celular e no controle; som próprio ao subir de nível e som exclusivo das conquistas da partida (50/100/200/400 abates sem dano); todos os sons gravados e as músicas entram e saem com fade (a ultimate não corta mais seca). Poça de veneno maior, mais duradoura e bem visível (borda que pulsa, bolhas e névoa) |
| v17.6 | 20/12/2026 | Correção: na primavera, o bicho da fauna que nasce venenoso e tem versão desenhada (Sagui, Muriqui) agora vira o Venenoso de verdade, com a skin verde e a poça de veneno ao morrer; antes ficava com a skin normal e só a aura |
| v17.7 | 20/12/2026 | Poça de veneno redesenhada: várias poças pequenas e redondas, uma perto da outra (como respingos), cada uma com borda clara que pulsa, miolo tóxico e bolha |
| v17.8 | 20/12/2026 | Som de abate novo (curto e nítido, toca a cada inimigo derrotado; elites e chefes usam a explosão) e som de acerto refeito mais agudo: o baque grave anterior quase não saía no alto-falante do celular |
| v17.9 | 21/12/2026 | Tamanho da interface também nas Configurações da pausa (muda na hora). Seletor de música nas Configurações do início e da pausa: Automática (cada tela toca a sua) ou uma das 6 músicas em todas as telas. Configurações da pausa em duas colunas |
| v18.0 | 21/12/2026 | Letras nítidas no celular: na qualidade Alta a tela usa os pixels do aparelho (antes era esticada) e a qualidade automática só reduz o cenário, não as letras. Textos da partida maiores e com mais contraste. Ao aumentar a interface, as peças crescem presas nos cantos; relógio, avisos e títulos se ajustam ao espaço |
| v18.1 | 21/12/2026 | Seletor de música com 12 faixas: entrou a segunda versão de cada música (Menu 2, Mapa 2, Mata Atlântica 2, Curupira 2, Minichefe 2, Final do Ato I 2) |
| v18.2 | 21/12/2026 | Riacho nas fases de trilha: corta o mapa de cima a baixo com a água de cada estação, margem molhada e beira escura. A água funda não deixa passar; a trilha cruza por um vau raso. Árvores, objetos e fendas não nascem na água |
| v18.3 | 21/12/2026 | 6 variações de elemento com desenho próprio: Perereca de Fogo e Mordalume de Fogo (verão, queimam), Coruja de Gelo, Borboleta de Gelo e Ferrugíneo de Gelo (inverno, deixam lento) e Mico-leão do Vento (outono, empurra). Quando um desses bichos nasce com a aura da estação, vira a versão desenhada |
| v18.4 | 21/12/2026 | Chefe de evento Batráquio Colossal (fase 3, aos 7 min): sapo gigante da fenda que salta com aviso no chão, abre uma onda de choque ao cair (deixa lento) e cospe um leque de 7 cristais entre os saltos |
| v18.5 | 21/12/2026 | Novo bioma Cerrado liberado: chão de capim e terra vermelha nas 4 estações, ipês-amarelos, pequizeiros, árvores retorcidas, cupinzeiros e capim alto; criaturas novas Seriema Rubra (investida), Cupim Alado (enxame) e Quati Saqueador (rouba os cristais de experiência do chão e foge, devolve o dobro ao morrer); 5 fases com mini-chefe Lobo-Guará de Brasas (corrida com rastro de brasas, sopro de fogo, uivo que chama filhotes) e chefe Boitatá (rastro de fogo, feixes dos olhos, bote e anéis de fogo com corredores); vida dos inimigos +35% no Cerrado |
| v18.6 | 21/12/2026 | Ajustes do Cerrado: abre ao concluir as 5 fases da Mata Atlântica na mesma estação (mapa mostra o cadeado e o progresso dos dois biomas); modo treino ganhou escolha de bioma e as teclas M (Lobo-Guará) e N (Boitatá); menos cupins por onda (havia mais de 200 inimigos vivos na Chapada das Brasas) |
| v18.7 | 21/12/2026 | Cerrado com identidade própria: músicas novas do Cerrado, do Lobo-Guará e do Boitatá (2 versões cada, também no seletor); o Bugio passa a tocar a música de mini-chefe; sons novos de uivo, sibilo de serpente e feixe de luz; criaturas de fenda do Cerrado: Tatu de Vidro (casca dura, avança rolando) e Filhote de Brasa (aura de fogo), que também aparecem no uivo do Lobo-Guará |
| v18.8 | 21/12/2026 | Cerrado completo: Set Arcano do Cerrado na Forja e na Enciclopédia (4 moldes por herói, caem do Boitatá); Enciclopédia separada por bioma (botão Mata/Cerrado) com fichas e lendas dos bichos novos e do Batráquio; elites e evento próprios do Cerrado: Guardião de Cupinzeiro, Benzedeira de Brasa (aura de fogo, chama filhotes) e Ema Colossal (substitui o Batráquio no Cerrado); sons de abate próprios para seriema, cupim, quati, tatu e filhote; corrigido "Set Arcano do Caatinga/Amazônia" para "da" |
| v18.9 | 21/12/2026 | Sandbox: novo Modo ADM (vazio), sem nenhuma onda e invencível; Menu ADM (botão ADM na tela, também no celular, ou F10) com abas Bichos (qualquer bicho por bioma, ×1/×5/×20, versões fogo/gelo/vento/veneno/líder), Chefes (chamar qualquer chefe ou já na fase 2/3), Eventos (eventos e bandos das fases), Herói (invencível, energia infinita, nível, armas, itens e materiais), Mundo (bioma, estação, fase, ondas, luz, clima, velocidade do jogo, âncora), Sons (todos os efeitos e músicas) e Testes (lista de testes com Preparar, ✅/❌, anotações e relatório copiável, salva entre sessões) |
| v19.0 | 21/12/2026 | Novo bioma Caatinga (abre após as 5 fases do Cerrado na estação): 5 fases, chão rachado nas 4 estações, mandacarus, juazeiros, xique-xique e crânios; bichos novos Calango (zigue-zague), Asa-Branca (bando que passa reto), Cacto Andante, Escorpião de Vidro e Besouro de Quartzo; elites Guardião de Mandacaru, Carcará de Cinzas e Bode Colossal; mini-chefe Tatu-Peba de Ferro (rola e mostra a barriga) e chefe Mula-sem-cabeça (fogo, coice, relincho e galope em círculo); músicas e sons próprios; Set Arcano da Caatinga; fichas na Enciclopédia; testes da Caatinga no Menu ADM. |
| v19.1 | 21/12/2026 | Menu ADM: "Matar chefe" agora funciona mesmo com o chefe no ar (o Bugio não morria); no sandbox, derrotar um chefe não encerra mais a partida, dá para seguir testando. Todos os 39 testes da lista rodados sem erro. |
| v19.2 | 22/12/2026 | Novo bioma Pampa, com 5 fases e chão das 4 estações: Quero-Quero Guardião (o grito acelera os outros), Capivara Hostil (empurra), Zorrilho Nevoento (deixa gás), Lebre de Vidro e Cardeal de Âmbar; elites Touro de Basalto e Espantalho do Minuano; chefe de evento Figueira Ancestral (raízes); mini-chefe Graxaim do Vento e chefe Teiniaguá (feixe que bate nos cristais, escuridão e cópias). Músicas e sons próprios, Set Arcano do Pampa, fichas na Enciclopédia e testes no Menu ADM. Abre ao terminar a Caatinga na estação. Correção: se o chefe chegava junto com a subida de nível, a carta ficava aberta com o jogo andando. |
| v19.3 | 22/12/2026 | Novo bioma Pantanal, com 5 fases e chão das 4 estações (piúvas rosas, carandás, aguapés, canoas): Jacaré Sombrio (chega quase invisível e dá o bote), Piranha Fantasma, Tuiuiú Cinzento (mira e atira três vezes), Caranguejo de Prisma e Libélula de Vidro; elites Onça de Lodo e Canoeiro da Neblina; chefe de evento Colosso de Aguapé; mini-chefe Sucuri das Águas (bote, enrola, mergulha) e chefe Minhocão (cava, persegue por baixo da terra, alaga a arena). Lama que deixa devagar. Músicas e sons próprios, Set Arcano do Pantanal, fichas na Enciclopédia e 17 testes no Menu ADM. Correção em todos os biomas: na fase 3 o chefe de evento agora aparece antes de a Âncora abrir. |
| v19.4 | 22/12/2026 | Novo bioma Amazônia, com 5 fases e chão das 4 estações (samaúmas, açaizeiros, vitórias-régias, pedras gravadas, cogumelos que brilham). A mata é escura e a luz muda por personagem: a da Araci cresce com o nível, a do Ubirajara é menor e fixa, a da Jaci pulsa. Bichos: Tocandira (enxame que envenena), Arara Rubra (leque de penas), Poraquê (descarga elétrica avisada), Sapo de Ametista e Mariposa do Breu (cega); elites Queixada de Cipó e Harpia do Véu; chefe de evento Samaúma Andante; mini-chefe Onça-Pintada do Véu (saltos, garras, some na sombra, chama filhotes) e chefe Mapinguari (pancadas, investidas, grito em cone, árvores que caem). Músicas e sons próprios, Set Arcano da Amazônia, fichas na Enciclopédia e testes |
| v19.5 | 22/12/2026 | Novo bioma Litoral, o sétimo e último de Pindorama, com 5 fases e chão das 4 estações (coqueiros, mangue, jangadas, corais que brilham): Caranguejo Cristalino (anda de lado, a frente corta metade do dano), Gaivota Saqueadora, Água-Viva Espectral (poça urticante), Ouriço de Quartzo e Peixe-Voador de Prisma; elites Recife Vivo e Tartaruga Abissal; chefe de evento Ossada de Baleia; mini-chefe Arraia de Vidro (investida, ferroadas, correnteza) e chefe Ipupiara (salto do mar, ondas, maré que sobe, canto). Vencer o Ipupiara na Primavera mostra o fim do Ato I. Músicas e sons próprios, Set Arcano do Litoral, fichas e testes |
| v19.6 | 22/12/2026 | Poderes do Set Arcano: cada peça de Cerrado, Caatinga, Pampa, Pantanal, Amazônia e Litoral agora faz o que o texto dela diz (72 peças e 18 bônus de 4 peças); antes, uma peça de qualquer bioma dava o poder da peça da Mata. 7 textos ajustados porque pediam algo que não existe no jogo ou para dar equilíbrio (ex.: Cetro da Vereda: orbes voltam com +25% de dano). Menu ADM: nova aba Arcano para vestir cada peça ou o set inteiro só no teste; 7 testes novos na lista. Corrigido "Infinity:NaN" no topo do sandbox vazio |
| v19.7 | 22/12/2026 | Relíquia própria para cada chefe final (antes todos davam a Cabeleira do Curupira): Olho do Boitatá, Chama da Mula, Carbúnculo da Teiniaguá, Coroa do Minhocão, Pelo do Mapinguari e Escama do Ipupiara, com 6 ícones novos. O rastro de fogo da Cabeleira do Curupira, que era só texto, agora funciona. Menu ADM: linha Relíquias na aba Arcano e 7 testes novos na lista. O amuleto Arcano da Araci no Cerrado passou a se chamar Conta de Fogo-fátuo, para não repetir o nome da relíquia |
| v19.8 | 22/12/2026 | Cada bioma abre a própria estação: concluir as 5 fases do Cerrado na Primavera abre o Verão do Cerrado, e assim por diante (antes, terminar a Mata abria a estação para todos). Quem já tinha jogado uma estação continua com ela aberta. O mapa explica o que falta para abrir, e o botão Continuar do menu segue a campanha pelos 7 biomas, não só pela Mata |
| v19.9 | 22/12/2026 | Habilidades que reagem ao bioma: a assinatura ou o Q de cada herói ganha um efeito próprio em cada um dos 7 biomas, sem precisar de item (arbustos do Brado na Mata, capim em chamas da Coroa no Cerrado, espinhos das Raízes na Caatinga, vento do Pampa, vapor e ponte no Pantanal, dunas no Litoral…). A tela de fases mostra o efeito do herói em uso. Os Sets Arcanos continuam dando a versão mais forte. |
| v20.0 | 22/12/2026 | Árvore de talentos: cada herói tem 15 talentos em 3 ramos (Araci: Chama, Mira e Alvorada; Ubirajara: Casca, Raiz e Lança; Jaci: Maré, Luar e Eclipse). Cada nível de herói vale 1 ponto, e os níveis que você já tem contam. O último talento de cada ramo muda uma habilidade. Redistribuir custa 100 de ouro. Fica em Inventário, Habilidades; as melhorias com ouro continuam na aba ao lado. |
| v20.1 | 22/12/2026 | Visual da assinatura: 4 aparências novas por herói, uma por estação (Coroa de Pólen, Solar, de Cinzas e de Geada; o mesmo para as Raízes e a Maré). Concluir uma estação nos 7 biomas libera a dela para os 3 heróis; escolha em Inventário, Habilidades, Visual. Talentos do Ubirajara mais fortes (Lança, Muralha, Brado da Lança e Raiz Faminta). |
| v20.2 | 22/12/2026 | Biomas numerados de 1 a 7 na ordem da campanha (mapa, tela de fases, partida, pausa, menu, Enciclopédia e Sandbox). Volumes de 0 a 10 separados para Geral, Música, Efeitos e Ambiente, nas Configurações do início e da pausa. A habilidade da Araci ganhou um som novo de quase 3 segundos, que entra suave e some aos poucos. |
| v20.3 | 23/12/2026 | O jogo agora também está em inglês: menus, cartas, itens, criaturas, lendas, chefes e dicas; nova opção “Idioma / Language” nas Configurações (quem já jogava continua em português); na dupla, cada um lê o jogo no próprio idioma |
| v20.4 | 23/12/2026 | Por dentro do jogo: o globo, o mapa, a Enciclopédia e o Ferreiro ficaram prontos para receber novos continentes no futuro. Nada muda nas suas partidas |
`,f=`# Version history (English)

Shown in the News screen when the game is in English. Add a line here together with every new line in \`CHANGELOG.md\`. Notes before v20.3 exist only in Portuguese.

| Version | Date | Change |
|---|---|---|
| v19.5 | Dec 22, 2026 | New Coast biome, the seventh and last of Pindorama: 5 stages, new creatures, the Glass Stingray and the Ipupiara; defeating the Ipupiara in Spring shows the end of Act I |
| v20.0 | Dec 22, 2026 | Talent tree: each hero has 15 talents in 3 branches |
| v20.1 | Dec 22, 2026 | Signature looks: 4 new appearances per hero, one for each season |
| v20.2 | Dec 22, 2026 | Biomes numbered from 1 to 7 in campaign order; separate volumes for master, music, effects and ambience |
| v20.3 | Dec 23, 2026 | The game is now available in English: menus, cards, items, creatures, legends, bosses and tips; new “Idioma / Language” option in Settings; in two-player runs, each person reads the game in their own language |
| v20.4 | Dec 23, 2026 | Under the hood: the globe, the map, the Encyclopedia and the Forge are ready to receive new continents in the future. Nothing changes in your runs |
`,p=900;function m(e){let t=[],n=0,r=``;for(let i of e)i===`(`?n++:i===`)`&&(n=Math.max(0,n-1)),i===`;`&&n===0?(r.trim()&&t.push(r.trim()),r=``):r+=i;return r.trim()&&t.push(r.trim()),t}function h(){let e=[];for(let n of(t===`en`?f:d).split(/\r?\n/)){let t=/^\|\s*(v\d+\.\d+)\s*\|\s*([^|]*?)\s*\|\s*(.+?)\s*\|\s*$/.exec(n);if(!t)continue;let r=m(t[3].replace(/`/g,``)).map(e=>e.charAt(0).toUpperCase()+e.slice(1));e.push({v:t[1],date:t[2],items:r})}return e.reverse()}var g=class extends l{box=new r;list=new r;maskG=new s;scroll=0;contentH=0;viewH=400;drag=null;onWheel=e=>{this.scrollBy(e.deltaY)};constructor(){super(e(`Novidades`),()=>u.menu()),this.content.addChild(this.box);let t=new s;this.box.addChild(t,this.list,this.maskG),this.list.mask=this.maskG;let n=0,r=h();r.forEach((t,i)=>{let l=t.v===c,u=o(l?e(`{0}  ·  versão atual`,[t.v]):t.v,17,l?16765802:16769200,{fontWeight:`800`});u.position.set(24,n),this.list.addChild(u);let d=o(t.date,13,a.muted);d.anchor.set(1,0),d.position.set(876,n+4),this.list.addChild(d),n+=26;for(let e of t.items){let t=new s().circle(32,n+9,3).fill(l?16765802:a.muted),r=o(e,13,a.text,{wordWrap:!0,wordWrapWidth:820,lineHeight:19});r.position.set(44,n),this.list.addChild(t,r),n+=r.height+6}n+=14,i<r.length-1&&this.list.addChild(new s().rect(24,n-8,852,1).fill({color:16777215,alpha:.08}))}),this.contentH=n,this.bgG=t,this.box.eventMode=`static`,this.box.on(`pointerdown`,e=>{this.drag={y:e.global.y,s:this.scroll}}),this.box.on(`globalpointermove`,e=>{this.drag&&this.setScroll(this.drag.s-(e.global.y-this.drag.y)/this.box.scale.y)}),this.box.on(`pointerup`,()=>{this.drag=null}),this.box.on(`pointerupoutside`,()=>{this.drag=null}),window.addEventListener(`wheel`,this.onWheel,{passive:!0})}exit(){window.removeEventListener(`wheel`,this.onWheel)}scrollBy(e){this.setScroll(this.scroll+e*.8)}setScroll(e){this.scroll=Math.max(0,Math.min(Math.max(0,this.contentH-this.viewH+20),e)),this.list.y=16-this.scroll}lw=0;lh=0;layout(e,t){this.lw=e,this.lh=t;let r=Math.min(1,(e-40)/p);this.box.scale.set(r),this.viewH=Math.max(200,(t-110)/r),this.box.position.set(e/2-p*r/2,92);let a=this.bgG;a.clear(),i(a,0,0,p,this.viewH,{r:16,alpha:.92}),this.maskG.clear().rect(0,4,p,this.viewH-8).fill(16777215),this.box.hitArea=new n(0,0,p,this.viewH),this.setScroll(this.scroll)}};export{g as NewsScene};