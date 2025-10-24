interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

interface ListaProdutosProps {
  produtos: Product[];
  searchTerm: string;
  selectedCategory: string;
}

const ListaProdutos = ({ produtos, searchTerm, selectedCategory }: ListaProdutosProps) => {
  const filteredProdutos = produtos.filter((produto) => {
    const matchesSearch = produto.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         produto.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'todos' || produto.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="produtos-container">
      {filteredProdutos.length === 0 ? (
        <div className="no-results">
          <h3>Nenhum produto encontrado</h3>
          <p>Tente ajustar seus filtros de pesquisa</p>
        </div>
      ) : (
        <div className="produtos-grid">
          {filteredProdutos.map((produto) => (
            <div key={produto.id} className="produto-card">
              <div className="produto-imagem-container">
                <img src={produto.image} alt={produto.title} className="produto-imagem" />
              </div>
              <div className="produto-info">
                <h3>{produto.title}</h3>
                <span className="categoria-tag">{produto.category}</span>
                <p className="produto-preco">R$ {produto.price.toFixed(2)}</p>
                <button className="btn-comprar">Adicionar ao Carrinho</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ListaProdutos;