// Array contendo os possíveis temas: auto, claro e escuro
const temas = ['auto', 'claro', 'escuro'];

// Array com os nomes dos temas para exibição: Automático, Claro, Escuro
const nomes = ['Automático', 'Claro', 'Escuro'];

/** 
 * Define o tema atual da página
 * @param {string} tema - O tema a ser aplicado. Se não fornecido, tenta recuperar do armazenamento local.
 */
function defineTema(tema) {
    if (!tema) {
        // Se o parâmetro tema não for fornecido, tenta recuperar o tema salvo no localStorage
        tema = localStorage.getItem('tema') || 'auto'; // 'auto' é o valor padrão se nada estiver salvo
    }
    // Armazena o tema atual para a próxima visita do usuário
    localStorage.setItem('tema', tema);

    // Inicializa a variável temaFinal com o valor do tema selecionado
    let temaFinal = tema;
    
    // Se o tema for 'auto', detecta o esquema de cores preferido pelo usuário (escuro ou claro)
    if (temaFinal === 'auto') {
        const prefereEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches; // Detecta preferência por tema escuro
        temaFinal = prefereEscuro ? 'escuro' : 'claro'; // Define 'escuro' ou 'claro' dependendo da preferência
    }
    
    // Adiciona a classe CSS correspondente ao tema final (claro ou escuro)
    if (temaFinal === 'claro') {
        document.body.classList.add('claro');  // Adiciona a classe 'claro' no corpo da página
        document.body.classList.remove('escuro'); // Remove a classe 'escuro' (se houver)
    } else {
        document.body.classList.add('escuro'); // Adiciona a classe 'escuro' no corpo da página
        document.body.classList.remove('claro'); // Remove a classe 'claro' (se houver)
    }

    // Atualiza o nome do tema exibido no elemento com ID 'nome-tema'
    document.getElementById('nome-tema').innerHTML = 
        nomes[temas.indexOf(tema)]; // Pega o nome correspondente ao tema e atualiza o texto

    // Atualiza o ícone do tema exibido no elemento com ID 'icone-tema'
    document.getElementById('icone-tema').innerHTML = 
        document.getElementById(`icone-${tema}`).innerHTML; // Substitui o ícone com base no tema atual
}

/** 
 * Alterna entre os temas (claro, escuro ou automático)
 */
function alternaTema() {
    // Recupera o tema atual armazenado ou usa 'auto' se não houver nada no localStorage
    const atual = localStorage.getItem('tema') || 'auto';
    
    // Encontra o próximo tema na lista (circular)
    let proximo = temas.indexOf(atual) + 1;
    if (proximo >= temas.length) { // Se for o último tema, volta para o primeiro
        proximo = 0;
    }

    // Aplica o próximo tema
    defineTema(temas[proximo]);
}

/** 
 * Quando o usuário muda sua preferência de esquema de cores, ajusta o tema se estiver no modo 'auto'
 */
window.matchMedia('(prefers-color-scheme: dark)').onchange = e => {
    // Recupera o tema atual do armazenamento local
    const atual = localStorage.getItem('tema') || 'auto';
    
    // Se o tema estiver no modo 'auto', redefine o tema de acordo com a preferência do sistema
    if (atual === 'auto') {
        defineTema(atual); // Aplica o tema de acordo com a preferência do sistema (escuro ou claro)
    }
};
