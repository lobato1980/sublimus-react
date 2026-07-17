import React, { useState } from "react";

function CarrinhoDrawer({
  aberto,
  aoFechar,
  itens,
  aoAlterarQuantidade,
  aoRemover,
  total
}) {
  // 1. Criando os estados para armazenar as informações do cliente
  const [nome, setNome] = useState("");
  const [endereco, setEndereco] = useState("");
  const [bairro, setBairro] = useState("");

  // 2. Função que vai disparar o pedido para o WhatsApp (vamos programar o texto dela já já)
  const enviarPedidoWhatsApp = () => {
    if (!nome || !endereco || !bairro) {
      alert("Por favor, preencha todos os campos para a entrega!");
      return;
    }

    // 1. Montando o texto do pedido linha por linha
    let textoPedido = `*🍔 NOVO PEDIDO - SUBLIMUS BURGER*\n\n`;
    textoPedido += `*Cliente:* ${nome}\n`;
    textoPedido += `*Endereço:* ${endereco}\n`;
    textoPedido += `*Bairro:* ${bairro}\n\n`;
    textoPedido += `---------------------------------------\n`;
    textoPedido += `*ITENS DO PEDIDO:*\n`;

    // Percorre o carrinho para listar cada hambúrguer, quantidade e preço
    itens.forEach(item => {
      textoPedido += `• ${item.quantidade}x ${item.nome} (R$ ${item.preco.toFixed(2)} cada)\n`;
    });

    textoPedido += `---------------------------------------\n`;
    textoPedido += `*Total do Pedido:* R$ ${total.toFixed(2)}`;

    // 2. Número do WhatsApp da Hamburgueria (Coloque o DDD + Número real)
    // Exemplo para Manaus (92): 5592 + o número. Vou deixar um número fictício aqui.
    const numeroWhats = "5592999999999"; 

    // 3. Codificando o texto para o formato de URL
    const textoCodificado = encodeURIComponent(textoPedido);

    // 4. Criando o link final do WhatsApp
    const linkWhatsApp = `https://wa.me/${numeroWhats}?text=${textoCodificado}`;

    // 5. Abre o WhatsApp em uma nova aba do navegador
    window.open(linkWhatsApp, "_blank");
  };

  return (
    <div className={`carrinho-drawer ${aberto ? "aberto" : ""}`}>
      <div className="carrinho-header">
        <h2 className="seu-carrinho">Seu Carrinho</h2>
        <button id="btn-fechar-carrinho" onClick={aoFechar}>x</button>
      </div>
      
      <div className="carrinho-itens">
        {itens.length === 0 ? (
          <p style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
            Seu carrinho está vazio.
          </p>
        ) : (
          itens.map(item => (
            <div key={item.id} className="carrinho-item">
              <div className="produto">{item.nome}</div>
              <div className="controles">
                {item.quantidade > 1 ? (
                  <button className="btn-menos" onClick={() => aoAlterarQuantidade(item.id, -1)}>-</button>
                ) : (
                  <button className="btn-remover" onClick={() => aoRemover(item.id)}>🗑</button>
                )
                }
                <span>{item.quantidade}</span>
                <button className="btn-mais" onClick={() => aoAlterarQuantidade(item.id, 1)}>+</button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* SÓ MOSTRA O FORMULÁRIO E O FOOTER SE TIVER ITENS NO CARRINHO */}
      {itens.length > 0 && (
        <div className="carrinho-footer">
          
          {/* NOVO: Formulário de Entrega */}
          <div className="formulario-entrega" style={{ padding: '10px 0', borderTop: '1px solid #eee' }}>
            <h3 style={{ fontSize: '16px', marginBottom: '8px', color: '#fff' }}>Dados para Entrega</h3>
            <input 
              type="text" 
              placeholder="Seu Nome" 
              value={nome} 
              onChange={(e) => setNome(e.target.value)}
              style={{ width: '100%', padding: '8px', marginBottom: '6px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            <input 
              type="text" 
              placeholder="Rua e Número" 
              value={endereco} 
              onChange={(e) => setEndereco(e.target.value)}
              style={{ width: '100%', padding: '8px', marginBottom: '6px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            <input 
              type="text" 
              placeholder="Bairro" 
              value={bairro} 
              onChange={(e) => setBairro(e.target.value)}
              style={{ width: '100%', padding: '8px', marginBottom: '12px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          <p className="total-drawer">Total: <span>R$ {total}</span></p>
          
          {/* Mudamos de <a> para <button> para rodar nossa função */}
          <button onClick={enviarPedidoWhatsApp} className="btn-finalizar" style={{ width: '100%', cursor: 'pointer' }}>
            Finalizar pedido
          </button>
        </div>
      )}
    </div>
  );
}

export default CarrinhoDrawer;