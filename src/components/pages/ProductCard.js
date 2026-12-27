import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faClock, faCartPlus, faUsers, faMapMarkerAlt, faCalendarAlt } from "@fortawesome/free-solid-svg-icons";
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';

const ProductCard = ({ produto }) => {
  const { adicionarAoCarrinho } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Criar um item básico para o carrinho
    const itemCarrinho = {
      ...produto,
      quantidade: 1,
      // Se o preço for objeto, usar o primeiro valor
      preco: typeof produto.preco === 'object' 
        ? Object.values(produto.preco)[0] 
        : produto.preco
    };
    
    adicionarAoCarrinho(itemCarrinho);
  };

  // Função para verificar se tem múltiplos preços
  const temMultiplosPrecos = () => {
    return typeof produto.preco === 'object' && Object.keys(produto.preco).length > 1;
  };

  // Função para obter a categoria formatada
  const getCategoriaFormatada = () => {
    const categorias = {
      'passeios': 'Passeio',
      'vinicolas': 'Vinícola',
      'transfers': 'Transfer',
      'jantares': 'Jantar',
      'ingressos': 'Ingresso',
      'natal-luz': 'Natal Luz',
      'transporte-passeios': 'Transporte'
    };
    
    return categorias[produto.categoria] || produto.categoria;
  };

  // Função para verificar se inclui Maria Fumaça
  const incluiMariaFumaca = () => {
    const produtosComMariaFumaca = [4, 6, 7, 8];
    return produtosComMariaFumaca.includes(produto?.id);
  };

  // Função para obter os dias de disponibilidade
  const getDiasDisponibilidade = () => {
    if (incluiMariaFumaca()) {
      return 'Quarta, Sexta, Sábado, Domingo';
    }
    return 'Todos os dias';
  };

  const categoriaFormatada = getCategoriaFormatada();

  return (
    <Link to={`/produto/${produto.id}`} className="product-card-link">
      <div className="pc-card">
        <div className="pc-image">
          <img src={produto.imagem} alt={produto.nome} loading="lazy" />
        </div>

        <div className="pc-body">
          <span className="pc-categoria">{categoriaFormatada}</span>
          <h3 className="pc-title">{produto.nome}</h3>

          <div className="pc-meta">
            <span className="pc-meta-item">
              <FontAwesomeIcon icon={faClock} />
              {produto.duracao}
            </span>
            <span className="pc-meta-item">
              <FontAwesomeIcon icon={faMapMarkerAlt} />
              Gramado, RS
            </span>
            <span className="pc-meta-item">
              <FontAwesomeIcon icon={faCalendarAlt} />
              {getDiasDisponibilidade()}
            </span>
          </div>

          {temMultiplosPrecos() && (
            <span className="pc-opcoes">Várias opções disponíveis</span>
          )}

          <div className="pc-footer">
            <div className="pc-valor">
              <small>Valor sob consulta</small>
              <strong>Consulte</strong>
            </div>

            <div className="pc-acoes">
              <button
                className="pc-cart"
                onClick={handleAddToCart}
                title="Adicionar ao carrinho"
                aria-label="Adicionar ao carrinho"
              >
                <FontAwesomeIcon icon={faCartPlus} />
              </button>
              <span className="pc-detalhes">Ver detalhes</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
