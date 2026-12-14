# Typographic Manifesto

## Visão geral

Template independente de Typography, extraído do código real da referência, com conteúdo neutro. A pasta pode ser copiada sozinha.

## Origem e rastreabilidade

index.html .voltlites-scroll; initVoltlitesScrollAnimation em script3.js:1139; \_layout.scss.

## Tecnologias

HTML5, CSS3 e JavaScript Vanilla. CDN: GSAP 3.13.0, ScrollTrigger 3.13.0, Lenis 1.3.11, SplitText 3.13.0. Nenhum npm, node_modules ou build é necessário.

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

Três viewports de introdução acumulam frases: entrada por índice\*0,2, duração0,14 do progresso da introdução; grupo sai de0,78 a1. As quatro viewports seguintes apresentam CTA por palavras via SplitText, enquanto galeria escala1→0,5 e mídia1,25→1. Saída desloca inner -25% e escurece overlay.

## Personalização

Frases em .voltlites-scroll\_\_caption. Headline e CTA no HTML. introScreens=3 e totalScreens=introScreens+4 controlam ritmo. Troque as nove mídias no mosaico; fonte só deve ser dividida após document.fonts.ready.

As cores foram neutralizadas em tons de grafite. Os tokens --demo-bg/--demo-surface/--demo-text/--demo-muted controlam o contexto demonstrativo; as cores específicas extraídas permanecem nas regras do componente. Procure o seletor correspondente para alterá-las. A fonte usa Arial/Helvetica/system fallback: não há download de fontes institucionais.

## Responsividade

MatchMedia divide até1000/acima1000; reduced motion remove pin e revela conteúdo estático. PinSpacing false é compensado pelo espaçamento CSS --voltlites-scroll-screens. Não remova o studio: é o trigger de saída.

## Performance e ciclo de vida

Uma instância local de Lenis integrada ao ticker GSAP, sem RAF paralelo. ResizeObserver mede fora do scroll quando possível; controladores mantêm seus próprios matchMedia e cleanup. pagehide pausa vídeos; descarte desconecta observers, mata triggers e encerra o ticker. Vídeos usam muted/playsinline, carregamento próximo e pausa conforme visibilidade. Mídias demonstrativas não incluem áudio, marcas nem material comercial.

Para inserir mais de uma cópia no mesmo documento, faça escopo dos seletores/IDs e compartilhe o Lenis da página; não inicialize cegamente dois scripts completos. A independência garantida aqui é por página/pasta, não um pacote multi-instância plug-and-play.

## Validação

Matriz em Edge/Chromium desktop:1920×1080,2560×1440,3840×2160; tablet820×1180; mobile390×844 e360×800. Scroll ida/volta, assets e console verificados. Reduced motion testado separadamente. Evidências consolidadas estão na documentação global da biblioteca. Safari/iOS e Firefox não foram executados nesta entrega.

## Notas e diferenças de isolamento

Manifesto e CTA são fases do mesmo componente original. Esta pasta e12 são independentes, mas compartilham deliberadamente a experiência integrada; não representam duas animações distintas inventadas.

Conteúdo comercial, logos, tracking e links reais removidos. Os SVGs e MP4s de demonstração foram criados para esta biblioteca. Não é uma garantia de equivalência pixel a pixel: a tipografia e as mídias são deliberadamente neutras; o foco é manter estrutura e lógica de movimento.

## Dependências e licenças

Bibliotecas permanecem servidas por CDN, sem remover avisos do fornecedor. Consulte [licença GSAP](https://gsap.com/standard-license/) e [licença MIT do Lenis](https://github.com/darkroomengineering/lenis/blob/main/LICENSE). O uso de SplitText 3.13.0, quando presente, segue a licença padrão do GSAP; não há plugin privado incluído.
