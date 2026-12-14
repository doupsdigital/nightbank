# Expandable Project Gallery

## Visão geral

Template independente de Gallery, extraído do código real da referência, com conteúdo neutro. A pasta pode ser copiada sozinha.

## Origem e rastreabilidade

index.html #section-cases/.exp-gallery; initExpandableGallery em script3.js:863; \_layout.scss.

## Tecnologias

HTML5, CSS3 e JavaScript Vanilla. CDN: GSAP 3.13.0, ScrollTrigger 3.13.0, Lenis 1.3.11. Nenhum npm, node_modules ou build é necessário.

## Estrutura

- index.html: árvore real, textos, cards, mídias, botões e contexto DEMO INTRO/OUTRO.
- style.css: estilos extraídos do compilado, utilitários necessários, responsividade e ajustes de isolamento ao final.
- script.js: controlador original adaptado, mídia local e lifecycle.
- assets/images: composições SVG próprias; assets/videos: MP4s quando usados; assets/icons: ícones próprios.
- meta.json: categoria, técnicas e previews vazios. Não contém integração com plataforma.

## Como executar

1. Copie esta pasta inteira para qualquer diretório.
2. Abra a pasta no VS Code.
3. Abra index.html com Live Server.
4. Mantenha internet disponível para os CDNs versionados. Faça scroll, volte e teste teclado. file:// não é o ambiente de teste recomendado.

## Lógica da animação

Oito nodes persistentes, índice circular e cálculo relativo de posição. Card ativo ocupa52% no desktop,68% tablet,74% mobile; previews dividem a sobra. Transição0,55 s power3.inOut, texto sai0,14 s e entra0,22 s. O resize mata a transição em andamento e recalcula posições.

## Personalização

Cards vivem no HTML: .exp-gallery\_\_card com data-gallery-index sequencial a partir de0, imagem, content, number, trigger e link. Adicione/remova articles e renumere índices. Mude initialIndex e ratios no galleryConfig; altere href individualmente.

As cores foram neutralizadas em tons de grafite. Os tokens --demo-bg/--demo-surface/--demo-text/--demo-muted controlam o contexto demonstrativo; as cores específicas extraídas permanecem nas regras do componente. Procure o seletor correspondente para alterá-las. A fonte usa Arial/Helvetica/system fallback: não há download de fontes institucionais.

## Responsividade

5 cards visíveis acima960 px; 3 nos demais breakpoints. Teclado ArrowLeft/ArrowRight a partir do trigger ativo; clique nos previews expande. Reduced motion troca o estado imediatamente.

## Performance e ciclo de vida

Uma instância local de Lenis integrada ao ticker GSAP, sem RAF paralelo. ResizeObserver mede fora do scroll quando possível; controladores mantêm seus próprios matchMedia e cleanup. pagehide pausa vídeos; descarte desconecta observers, mata triggers e encerra o ticker. Vídeos usam muted/playsinline, carregamento próximo e pausa conforme visibilidade. Mídias demonstrativas não incluem áudio, marcas nem material comercial.

Para inserir mais de uma cópia no mesmo documento, faça escopo dos seletores/IDs e compartilhe o Lenis da página; não inicialize cegamente dois scripts completos. A independência garantida aqui é por página/pasta, não um pacote multi-instância plug-and-play.

## Validação

Matriz em Edge/Chromium desktop:1920×1080,2560×1440,3840×2160; tablet820×1180; mobile390×844 e360×800. Scroll ida/volta, assets e console verificados. Reduced motion testado separadamente. Evidências consolidadas estão na documentação global da biblioteca. Safari/iOS e Firefox não foram executados nesta entrega.

## Notas e diferenças de isolamento

A origem gerava nodes a partir do catálogo comercial. Aqui a árvore foi movida para HTML e somente o controlador lê os nodes. Não usa grid7/5 da página de detalhe, não inclui lightbox e não promete swipe que esse controlador não implementa.

Conteúdo comercial, logos, tracking e links reais removidos. Os SVGs e MP4s de demonstração foram criados para esta biblioteca. Não é uma garantia de equivalência pixel a pixel: a tipografia e as mídias são deliberadamente neutras; o foco é manter estrutura e lógica de movimento.

## Dependências e licenças

Bibliotecas permanecem servidas por CDN, sem remover avisos do fornecedor. Consulte [licença GSAP](https://gsap.com/standard-license/) e [licença MIT do Lenis](https://github.com/darkroomengineering/lenis/blob/main/LICENSE). O uso de SplitText 3.13.0, quando presente, segue a licença padrão do GSAP; não há plugin privado incluído.

O painel seguinte DEMO OUTRO preserva também o cover desktop da Home usando createPageCover, copiado do controlador original de transições.
