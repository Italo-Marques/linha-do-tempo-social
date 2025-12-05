🎯 Objetivo
O principal objetivo deste projeto é criar uma estrutura de frontend de alta fidelidade para a visualização de uma linha do tempo social. Ele serve como uma prova de conceito de design ou como um ponto de partida visual para um aplicativo web de rede social em desenvolvimento. O foco está na estilização responsiva e limpa usando o framework de utilitários Tailwind CSS.

🏛️ Estrutura do Layout
O layout é dividido em três áreas principais, seguindo o padrão comum de interfaces de redes sociais em desktop:

Coluna Central (<main>): Linha do Tempo

O coração do aplicativo, é o único componente visível em todos os tamanhos de tela.

Possui um Cabeçalho Fixo (<header>) com fundo semi-transparente para scroll (feito com sticky top-0 bg-white/95 backdrop-blur-sm).

Área de Criação de Postagem (<section>): Simula a caixa de texto para novas publicações com um botão de "Publicar".

Área de Postagens (<div id="timeline-posts">): Marcador onde o JavaScript (a ser implementado) injetaria dinamicamente os cards de postagem.

Limita a largura máxima (md:max-w-xl lg:max-w-2xl) para manter a legibilidade em telas grandes.

Sidebar Direita (<aside>): Widgets

É visível apenas em telas grandes (a partir de lg:block), otimizando o espaço vertical em desktop.

Contém Widgets estilizados com a cor de fundo secundária (bg-secondary-gray) e bordas arredondadas (rounded-xl):

Tendências para Você: Lista simulada de hashtags e tópicos populares.

Quem Seguir: Sugestão de perfis com avatar, nome, handle e botão "Seguir".

⚙️ Configuração do Tailwind CSS
O projeto utiliza o CDN do Tailwind CSS para uma configuração rápida. Dentro da tag <script> de configuração, foram definidas extensões de tema para alinhar o design com o branding de uma rede social moderna:

Cores Customizadas:

'primary-blue': '#1DA1F2' (Cor principal de ação, como a do botão Publicar).

'secondary-gray': '#F7F9F9' (Cor de fundo para os widgets laterais).

'text-dark': '#14171A' (Cor principal do texto).

'border-light': '#EBEEF0' (Cor das linhas de separação).

Fonte Customizada:

'sans': ['Inter', 'sans-serif'] (Simulação de uma fonte moderna e limpa).

🛠️ Próximos Passos (Desenvolvimento)
O projeto está pronto para ter a lógica de frontend adicionada no arquivo script.js. As implementações futuras podem incluir:

Função postButton event listener para capturar o texto do postInput.

Função de renderização de cards de postagem dinamicamente no timeline-posts.

Objeto de dados mock para simular as postagens iniciais.

Implementação da interatividade dos botões "Seguir".