import React from "react";

function HeaderMobile({menuAberto, aoToggleMenu}){
 return (
    <header className="header-mobile">
      <h1><i className="fa-solid fa-fire-flame-curved logo-fogo"></i></h1>
      <span className="span-burguer">SUBLIMUS</span>
      
      {/* O botão agora dispara a função que veio lá do App.jsx */}
      <button id="btn-menu" onClick={aoToggleMenu}>
        <div className="traco"></div>
        <div className="traco"></div>
        <div className="traco"></div>
      </button>
    </header>
  );
}

export default HeaderMobile;