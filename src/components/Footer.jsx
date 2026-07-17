import React from "react";

function Footer() {
  return (
    <section className="footer-wrapper">
      <div className="info-grid">
        <div className="info-card">
          <div className="card-label">Onde estamos</div>
          <address>
            <strong>Sublimus Hamburgeria</strong><br />
            Rua das Flores, 142 – Centro<br />
            Manaus – Am, 01310-000<br /><br />
            <a href="https://maps.google.com" target="_blank" rel="noreferrer">
              Ver no mapa →
            </a>
          </address>
        </div>

        <div className="info-card">
          <div className="card-label">Horários</div>
          <p><strong>Seg – Sex</strong><br />11h30 às 23h00</p>
          <p><strong>Sáb – Dom</strong><br />11h00 às 00h00</p>
          <p>Feriados: consulte nossas redes</p>
        </div>

        <div className="info-card">
          <div className="card-label">Redes Sociais</div>
          <div className="social-links">
            <a href="https://instagram.com/subli_mus" target="_blank" rel="noreferrer">
              <div className="icon"><i className="fa-brands fa-instagram"></i></div>
              @sublimus
            </a>
            <a href="https://tiktok.com/@sublimus" target="_blank" rel="noreferrer">
              <div className="icon"><i className="fa-brands fa-tiktok"></i></div>
              @sublimus
            </a>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer">
              <div className="icon"><i className="fa-brands fa-whatsapp"></i></div>
              (11) 99999-9999
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bar">
        <div className="logo">SUBLIMUS</div>
        <p>© 2025 Sublimus Burguer — Todos os direitos reservados</p>
      </div>
    </section>
  );
}

export default Footer;