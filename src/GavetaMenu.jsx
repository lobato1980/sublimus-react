import React from "react";

function GavetaMenu({aberto, aoFechar}){
 return(
  <div className={`gaveta ${aberto ? "aberta" : ""}`}>
    <button id="btn-fechar" onClick={aoFechar}>x</button>
    <nav>
        <a href="#cardapio" onClick={aoFechar}>
          <i className="fa-solid fa-burger"></i>Cardápio
        </a>
    <a href="https://wa.me/55929999999999" target="_blank" rel="noreferrer">
    <i className="fa-brands fa-whatsapp"></i>Contato
    </a>
    <a href="#" onClick={(e) => {e.preventDefault(); aoFechar();}}>
    <i className="fa-solid fa-cart-shopping"></i>Carrinho
    </a>
    </nav>
  </div>
 );
}

export default GavetaMenu; 