import React from "react";

function BannerDesktop(){
    return(
    <section className="banner-desktop-section">
        <img src="/img/ft2-seisburguers.png" className="banner-desktop" alt="banner desktop" />
        <div className="text-banner-desktop">
            <h1 className="titulo-banner">
            QUANDO O SABOR É <span className="destaque">SUBLIMUS</span>, A ESCOLHA FICA FÁCIL
            <i className="fa-solid fa-fire-flame-curved logo-fogo-banner"></i>
            </h1>
        </div>
    </section>
    );
}

export default BannerDesktop;