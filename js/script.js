async function carregarProdutos() {
    try {
        // Agora apontando para o servidor Python
        const response = await fetch('http://localhost:5000/api/produtos');
        const produtos = await response.json();
        
        const grid = document.getElementById('productsGrid');
        if (!grid) return;

        grid.innerHTML = produtos.map(p => `
            <div class="product-card">
                <img src="${p.imagem}" alt="${p.nome}">
                <h3>${p.nome}</h3>
                <p>R$ ${p.preco.toFixed(2)}</p>
                <button onclick="adicionarAoCarrinho(${p.id})">Adicionar</button>
            </div>
        `).join('');
    } catch (error) {
        console.error("Erro ao conectar com o servidor Python:", error);
    }
}