import React, { useState, useEffect } from "react";
import "./App.css";
import CardProduto from "./components/CardProduto";
import CarrinhoDrawer from "./components/CarrinhoDrawer";
import HeaderMobile from "./components/HeaderMobile";
import GavetaMenu from "./GavetaMenu";
import BannerDesktop from "./BannerDesktop";
import QuemSomos from "./components/QuemSomos";
import Footer from "./components/Footer";
import PRODUTOS_PADRAO from "./data/produtos";



function App() {
  const [carrinho, setCarrinho] = useState(() => { 
    const salvo = localStorage.getItem("carrinho");
    return salvo ? JSON.parse(salvo) : [];
  });

  const [menuAberto, setMenuAberto] = useState(false); 
  const [carrinhoAberto, setCarrinhoAberto] = useState(false); 

  useEffect(() => {
    localStorage.setItem("carrinho", JSON.stringify(carrinho)); 
  }, [carrinho]);

  const adicionarAoCarrinho = (produto) => {
    const existe = carrinho.find(item => item.id === produto.id); 
    if (existe) { 
      setCarrinho(carrinho.map(item =>  
        item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item
      ));
    } else {
      setCarrinho([...carrinho, { ...produto, quantidade: 1 }]); 
    }
  };

  const alterarQuantidade = (id, mudanca) => {
    setCarrinho(carrinho.map(item => {
      if (item.id === id) {
        const novaQtd = item.quantidade + mudanca; 
        return { ...item, quantidade: novaQtd };
      }
      return item;
    }).filter(item => item.quantidade > 0)); 
  };

  const removerDoCarrinho = (id) => {
    setCarrinho(carrinho.filter(item => item.id !== id)); 
  };

  const totalCarrinho = carrinho.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
  const totalItens = carrinho.reduce((sum, item) => sum + item.quantidade, 0);
   
   return(
  <div className="app-container">
   <HeaderMobile
   menuAberto={menuAberto}
   aoToggleMenu={() => setMenuAberto(!menuAberto)}
   />

      {/* GAVETA DO MENU */}
     <GavetaMenu
     aberto={menuAberto}
     aoFechar={() => setMenuAberto(false)}
     />

      {/* OVERLAY */}
      {(menuAberto || carrinhoAberto) && (
        <div className="overlay ativo" onClick={() => { setMenuAberto(false); setCarrinhoAberto(false); }}></div>
      )}

      {/* GAVETA DO CARRINHO COMPONENTIZADA*/}
      <CarrinhoDrawer
       aberto={carrinhoAberto}
       aoFechar={() => setCarrinhoAberto(false)}
       itens={carrinho}
       aoAlterarQuantidade={alterarQuantidade}
       aoRemover={removerDoCarrinho}
       total={totalCarrinho}
       />

      {/* BANNER DESKTOP COMPONETIZADO */}
      <BannerDesktop />

      {/* CARDÁPIO */}
      <section className="favoritos" id="cardapio">
        <div className="container"> 
          <div className="favoritos-header">
            <div className="section-header">
              <span className="line"></span>
              <p className="subtitle">NOSSO MENU</p>
            </div>
            <h2 className="title">OS FAVORITOS DA CASA</h2>
          </div>

          <div className="favoritos-grid">
            {PRODUTOS_PADRAO.map(produto => (
             <CardProduto
             key={produto.id}
             produto={produto}
             aoAdicionar={adicionarAoCarrinho}
             />
            ))}
          </div>
        </div>
      </section>

      {/* QUEM SOMOS */}
      <QuemSomos />

      <div className="spacer-v"></div>

      {/* FOOTER */}
      <Footer />

      {/* BOTAO FLUTUANTE */}
      {totalItens > 0 && (
        <div className="carrinho-flutuante" style={{ display: 'block' }}>
          <button className="btn-flutuante" onClick={() => setCarrinhoAberto(true)}>
            <span id="contador-flutuante">{totalItens}</span>
            <i className="fa-solid fa-cart-shopping"></i>
          </button>
        </div>
      )}
    </div>
  );
}

export default App;