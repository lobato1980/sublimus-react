import React from "react";

function QuemSomos(){
    return(
    <section className="quem-somos">
      <div className="quem-somos-texto">
        <div className="section-header">
          <span className="line"></span>
          <span className="section-title">Quem somos</span>
        </div>

        <h2 className="headline">
          Feito com <em>obsessão</em>,<br />
          servido com orgulho
        </h2>

        <p className="intro-text">
          A Sublimus nasceu de uma ideia simples: fazer o hambúrguer que a gente sempre quis comer. 
          Sem atalhos, sem congelados, sem frescura - só carne selecionada, pão artesanal e combinações 
          que a gente leva a sério de verdade, porque acreditamos que comida boa merece respeito. 
          Esse é o compromisso Sublimus - <strong className="text-quem-somos">toda vez, sem exceção.</strong>
        </p>
      </div>

      <div className="photo-area">
        <div className="section-header loja-header">
          <span className="line"></span>
          <span className="loja-sub">Conheça nossa loja</span>
        </div>
        
        <div className="photo-block">
          <img src="/img/photofinal.jpeg" alt="burger-black" />
          <div className="overlay-bottom">
            <h3>Um espaço feito<br />pra você <em>ficar.</em></h3>
          </div>
        </div>
      </div>
    </section>
    );
}

export default QuemSomos; 