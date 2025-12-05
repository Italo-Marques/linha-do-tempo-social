// Dados simulados para a linha do tempo
const mockPosts = [
    {
        id: 1,
        user: { name: "Maria Clara", handle: "@mclara", avatar: "https://placehold.co/48x48/F97316/FFFFFF?text=MC" },
        time: "2h",
        text: "Acabei de terminar meu projeto de front-end com Tailwind CSS! A produtividade é incrível. Recomendo a todos que experimentem! #TailwindCSS #Frontend",
        image: null,
        likes: 45,
        comments: 12,
        shares: 5
    },
    {
        id: 2,
        user: { name: "Pedro Silva", handle: "@pedro_dev", avatar: "https://placehold.co/48x48/10B981/FFFFFF?text=PS" },
        time: "5h",
        text: "A arquitetura de microserviços está realmente mudando o jogo. Mais complexa, mas a escalabilidade compensa. Alguma dica de ferramenta de observabilidade?",
        image: "https://placehold.co/600x300/4F46E5/FFFFFF?text=Microservices+Diagram",
        likes: 120,
        comments: 35,
        shares: 15
    },
    {
        id: 3,
        user: { name: "IA News", handle: "@ianews", avatar: "https://placehold.co/48x48/EF4444/FFFFFF?text=IA" },
        time: "1d",
        text: "Novos avanços em modelos de linguagem prometem revolucionar a forma como interagimos com a tecnologia. O futuro é agora! 🤖✨",
        image: null,
        likes: 890,
        comments: 150,
        shares: 78
    },
    {
        id: 4,
        user: { name: "Ana Paula", handle: "@ana.p", avatar: "https://placehold.co/48x48/EC4899/FFFFFF?text=AP" },
        time: "2d",
        text: "Melhor café que tomei em meses! Pequenos prazeres que fazem o dia valer a pena. ☕️",
        image: "https://placehold.co/600x400/FACC15/78350F?text=Coffee+Cup",
        likes: 23,
        comments: 5,
        shares: 1
    },
];

// Função para formatar a postagem em HTML
function createPostElement(post) {
    // Cria o container principal do post
    const postContainer = document.createElement('article');
    postContainer.className = 'flex items-start space-x-3 p-4 border-b border-border-light hover:bg-gray-50 transition duration-150';

    // Elemento de Avatar
    const avatarImg = `<img class="avatar rounded-full object-cover" src="${post.user.avatar}" alt="">`;

    // Conteúdo do Post
    const postContent = document.createElement('div');
    postContent.className = 'flex-1';
    
    // Cabeçalho (Nome e Handle)
    const postHeader = `
        <div class="flex items-center space-x-1">
            <span class="font-bold text-text-dark">${post.user.name}</span>
            <span class="text-gray-500 text-sm">${post.user.handle}</span>
            <span class="text-gray-500 text-sm">&middot; ${post.time}</span>
        </div>
    `;

    // Texto da Postagem
    const postText = `<p class="mt-1 text-text-dark whitespace-pre-wrap">${post.text}</p>`;

    // Imagem da Postagem (se existir)
    let postImage = '';
    if (post.image) {
        postImage = `<div class="mt-3 overflow-hidden rounded-xl border border-border-light">
                        <img src="${post.image}" alt="[Image of Post Content]" class="w-full h-auto object-cover">
                    </div>`;
    }

    // Barra de Ações (Curtir, Comentar, Compartilhar)
    const postActions = `
        <div class="flex justify-between items-center mt-3 text-gray-500">
            <!-- Comentários -->
            <div class="flex items-center space-x-1 cursor-pointer hover:text-primary-blue transition duration-150 group">
                <!-- Ícone de Comentário (SVG de Lucide Icons) -->
                <svg class="w-5 h-5 group-hover:bg-primary-blue/10 p-1 rounded-full" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9 9 0 01-9-8c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span class="text-xs">${post.comments}</span>
            </div>

            <!-- Compartilhar/Re-post -->
            <div class="flex items-center space-x-1 cursor-pointer hover:text-green-500 transition duration-150 group">
                <!-- Ícone de Compartilhar -->
                <svg class="w-5 h-5 group-hover:bg-green-500/10 p-1 rounded-full" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.995 8.995 0 0112 21a9 9 0 01-5.786-1.957m15.356-2A8.995 8.995 0 0012 3a9 9 0 00-5.786 1.957M10 9l2 2m0 0l2-2m-2 2V4" />
                </svg>
                <span class="text-xs">${post.shares}</span>
            </div>

            <!-- Curtir (Like) -->
            <div class="flex items-center space-x-1 cursor-pointer hover:text-red-500 transition duration-150 group">
                <!-- Ícone de Coração/Like -->
                <svg class="w-5 h-5 group-hover:bg-red-500/10 p-1 rounded-full" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span class="text-xs">${post.likes}</span>
            </div>

            <!-- Compartilhar/Mais Opções -->
            <div class="flex items-center space-x-1 cursor-pointer hover:text-primary-blue transition duration-150 group">
                <!-- Ícone de Compartilhar -->
                <svg class="w-5 h-5 group-hover:bg-primary-blue/10 p-1 rounded-full" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
            </div>
        </div>
    `;

    // Monta o HTML interno do post
    postContent.innerHTML = postHeader + postText + postImage + postActions;

    // Adiciona o avatar e o conteúdo ao container
    postContainer.innerHTML = avatarImg;
    postContainer.appendChild(postContent);

    return postContainer;
}

// Função para renderizar todas as postagens iniciais
function renderTimeline() {
    const timelineDiv = document.getElementById('timeline-posts');
    if (!timelineDiv) return; // Garante que o elemento existe

    timelineDiv.innerHTML = ''; // Limpa antes de renderizar

    // Renderiza cada postagem
    mockPosts.forEach(post => {
        timelineDiv.appendChild(createPostElement(post));
    });
}

// Função para simular a criação de uma nova postagem pelo usuário
function simulatePost() {
    const inputElement = document.getElementById('postInput');
    const postText = inputElement.value.trim();

    if (postText === "") {
        console.log("O campo de postagem está vazio.");
        // Implementar feedback de erro no UI, se necessário
        return;
    }

    const newPost = {
        id: Date.now(), // ID único
        user: { name: "Usuário Atual", handle: "@voce", avatar: "https://placehold.co/48x48/1DA1F2/FFFFFF?text=Eu" },
        time: "Agora",
        text: postText,
        image: null,
        likes: 0,
        comments: 0,
        shares: 0
    };

    // Adiciona a nova postagem no início do array
    mockPosts.unshift(newPost);
    
    // Cria o novo elemento HTML e insere no topo
    const timelineDiv = document.getElementById('timeline-posts');
    const newPostElement = createPostElement(newPost);
    
    // Adiciona um estilo sutil de animação para destacar o novo post
    newPostElement.classList.add('opacity-0', 'transition', 'duration-500');
    
    timelineDiv.prepend(newPostElement);

    // Força a animação
    setTimeout(() => {
        newPostElement.classList.remove('opacity-0');
    }, 10);

    // Limpa a caixa de texto
    inputElement.value = '';

    // Exemplo de como usar uma mensagem de feedback (em vez de alert)
    const header = document.querySelector('header');
    
    // Tenta remover o feedback anterior se houver
    document.querySelectorAll('.feedback-message').forEach(el => el.remove());

    const feedback = document.createElement('div');
    feedback.className = 'feedback-message bg-green-100 text-green-700 p-2 text-center text-sm rounded-lg mx-4 mt-2 transition duration-300 transform absolute bottom-0 left-0 right-0 shadow-md';
    feedback.textContent = 'Postagem publicada com sucesso!';
    
    // Posiciona a mensagem de feedback dentro do header ou em um container fixo
    if (header) {
        // Usa um container para o feedback para gerenciar o posicionamento absoluto dentro do sticky header
        let feedbackContainer = document.getElementById('feedback-container');
        if (!feedbackContainer) {
            feedbackContainer = document.createElement('div');
            feedbackContainer.id = 'feedback-container';
            feedbackContainer.className = 'absolute bottom-0 left-0 right-0 p-2 pointer-events-none';
            header.appendChild(feedbackContainer);
        }
        feedbackContainer.appendChild(feedback);
        
        // Exibe e remove a mensagem
        setTimeout(() => {
            feedback.classList.add('translate-y-0');
            feedback.style.transform = 'translateY(0)';
        }, 50);

        setTimeout(() => {
            feedback.style.transform = 'translateY(-100%)'; // Move para cima para sair
            feedback.classList.add('opacity-0');
            feedback.addEventListener('transitionend', () => feedback.remove());
        }, 3000);
    }
}

// Inicializa a linha do tempo ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    renderTimeline();
    
    // Adiciona o event listener para o botão "Publicar"
    const postButton = document.getElementById('postButton');
    if (postButton) {
        postButton.addEventListener('click', simulatePost);
    }
});