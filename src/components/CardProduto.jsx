import React from "react";

//Aqui passamos entre chaves {produto, aoAdicionar} que são PROPS.
//Elas são as informações que este componente vai receber do App.jsx

function CardProduto({produto, aoAdicionar}){
    return(
    <div className="product-card">
    <div className="product-image">
    <img src={produto.imagem} alt={produto.nome} />

    <button className="btn-adicionar" onClick={() => aoAdicionar(produto)}>+</button>
    </div>
    <div className="product-info">
    <div className="product-name-price">
     <h3 className="product-title">{produto.nome}</h3>
     <p className="product-price">R$ {produto.preco}</p>
    </div>
    <p className="product-description">{produto.descricao}</p>
    </div>
    </div>
    )
}

export default CardProduto;