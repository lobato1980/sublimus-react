# 🍔 Sublimus - Cardápio Digital (Versão React)

Esta é a evolução do projeto **Sublimus**. Após desenvolver a Landing Page institucional estática, recriei o projeto do zero utilizando **React** para focar no desenvolvimento de lógica de negócios real, componentização, persistência de dados e gerenciamento de estados.

---

## 🚀 Tecnologias Utilizadas

- **React** (Vite)
- **HTML5 & CSS3** (Estilização responsiva)
- **FontAwesome** (Ícones da interface)

---

## ⚙️ Funcionalidades e Aprendizados Práticos

* **Persistência de Dados (`localStorage`):** O carrinho de compras é salvo automaticamente no navegador do usuário, garantindo que as informações não sejam perdidas caso a página seja atualizada.
* **Componentização:** Divisão estruturada da interface em componentes isolados e reutilizáveis (como `CardProduto`, `CarrinhoDrawer`, `HeaderMobile`, `GavetaMenu` e `BannerDesktop`).
* **Comunicação via Props:** Fluxo de dados eficiente enviando estados e funções manipuladoras para os componentes filhos.
* **Manipulação de Estados (`useState` & `useEffect`):** Uso do `useState` para controle do carrinho e das abas laterais, e `useEffect` para sincronização com o banco local do navegador.
* **Manipulação de Arrays no JS:** Uso avançado de métodos modernos como:
  - `map` para renderizar a lista de produtos e atualizar quantidades.
  - `find` para verificar a existência de itens no carrinho.
  - `filter` para remover itens dinamicamente.
  - `reduce` para calcular em tempo real o valor total do carrinho e a quantidade total de itens.

---

## 🛠️ Como rodar o projeto localmente

1. Clone o repositório:
   ```bash
   git clone [https://github.com/lobato1980/sublimus-react.git](https://github.com/lobato1980/sublimus-react.git)
