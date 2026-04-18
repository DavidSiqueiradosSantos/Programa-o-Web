const REAIS = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

async function mostraLista() {
  console.log("Carregando lista de produtos...");

  document.title = 'Lista de produtos';
  document.body.innerHTML = '';

  const titulo = document.createElement('h1');
  titulo.innerHTML = 'Produtos disponíveis';
  document.body.appendChild(titulo);

  const lista = document.createElement('div');
  lista.className = 'lista';

  try {
    // Requisição para o arquivo JSON
    console.log('Fazendo a requisição para produtos/produtos.json...');
    const response = await fetch('produtos/produtos.json');  // Caminho corrigido
    console.log('Resposta do fetch para produtos:', response);

    if (!response.ok) {
      console.error('Erro ao carregar produtos:', response.status, response.statusText);
      throw new Error('Erro ao carregar a lista de produtos');
    }

    const produtos = await response.json();
    console.log('Produtos carregados:', produtos);

    // Criando os itens de produto na página
    for (const produto of produtos) {
      const item = document.createElement('a');
      item.href = '#';
      item.className = 'item';
      item.addEventListener('click', e => {
        mostraProduto(produto.id);
        e.preventDefault();
      });

      const img = document.createElement('img');
      img.src = `produtos/${produto.imagem}`;  // Caminho correto para as imagens
      img.alt = 'Imagem do produto';
      item.appendChild(img);

      const nome = document.createElement('div');
      nome.className = 'nome';
      nome.innerText = produto.nome;
      item.appendChild(nome);

      const preco = document.createElement('div');
      preco.className = 'preco';
      preco.innerText = REAIS.format(produto.preco);
      item.appendChild(preco);

      lista.appendChild(item);
    }
    document.body.appendChild(lista);
  } catch (error) {
    console.error('Erro:', error);
    document.body.innerHTML = `<p>Erro ao carregar a lista de produtos: ${error.message}</p>`;
  }
}

async function mostraProduto(id) {
  console.log(`Mostrando produto com ID: ${id}`);

  document.body.innerHTML = '';
  document.title = 'Carregando...';

  try {
    // Caminho para o arquivo JSON do produto específico
    const response = await fetch(`produtos/produto_${id}.json`);
    console.log('Resposta do fetch para produto:', response);
    
    if (!response.ok) {
      console.error('Erro ao carregar produto:', response.status, response.statusText);
      throw new Error('Erro ao carregar os detalhes do produto');
    }
    const produto = await response.json();
    console.log('Produto carregado:', produto);

    const detalhe = document.createElement('div');
    detalhe.className = 'detalhe';

    const titulo = document.createElement('h1');
    titulo.innerText = produto.nome;
    detalhe.appendChild(titulo);

    const preco = document.createElement('div');
    preco.className = 'preco';
    preco.innerText = REAIS.format(produto.preco);
    detalhe.appendChild(preco);

    const img = document.createElement('img');
    img.src = `produtos/${produto.imagem}`;  // Caminho correto para a imagem
    img.alt = 'Imagem do produto';
    detalhe.appendChild(img);

    const descricao = document.createElement('div');
    descricao.className = 'descricao';
    descricao.innerHTML = produto.descricao;
    detalhe.appendChild(descricao);

    const voltar = document.createElement('a');
    voltar.className = 'voltar';
    voltar.href = '#';
    voltar.innerText = 'Voltar à lista';
    voltar.addEventListener('click', e => {
      mostraLista();
      e.preventDefault();
    });
    detalhe.appendChild(voltar);

    document.body.appendChild(detalhe);
  } catch (error) {
    console.error('Erro:', error);
    document.body.innerHTML = `<p>Erro ao carregar os detalhes do produto: ${error.message}</p>`;
  }
}

// Inicia a execução ao carregar a página
console.log("JavaScript carregado e pronto para executar!");
mostraLista();  // Inicia a exibição dos produtos
