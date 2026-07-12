# Site Salão de Beleza

Projeto fictício de um site institucional para um salão de beleza, desenvolvido para apresentar serviços, promoções, trabalhos realizados e canais de contato em uma interface responsiva.

> **Aviso:** nomes, telefones, endereços, preços e demais informações comerciais exibidos neste projeto são fictícios e utilizados exclusivamente para demonstração.

## Objetivos do projeto

- Apresentar os serviços oferecidos pelo salão.
- Divulgar promoções e combinações de serviços.
- Exibir uma galeria de trabalhos.
- Facilitar o contato pelo WhatsApp.
- Praticar conceitos de desenvolvimento front-end.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript

O projeto utiliza apenas tecnologias nativas da web, sem frameworks ou bibliotecas JavaScript.

## Funcionalidades

- Menu de navegação responsivo com suporte a teclado.
- Apresentação de serviços organizados em abas interativas.
- Navegação entre abas por clique ou teclado.
- Cards de promoções e preços.
- Galeria de imagens com visualização ampliada em lightbox.
- Navegação no lightbox por botões, teclado e gestos de toque.
- Botão flutuante para iniciar uma conversa no WhatsApp.
- Atualização automática do ano exibido no rodapé.

## Estrutura do projeto

```text
salaodebeleza/
├── css/
│   └── style.css
├── img/
│   ├── cabelo.01.jpg
│   ├── estetica.01.jpg
│   ├── favicon.svg
│   └── unhas.01.jpg
├── js/
│   └── script.js
├── .gitignore
├── index.html
└── README.md
```

## Como executar localmente

1. Clone o repositório:

   ```bash
   git clone <URL_DO_REPOSITORIO>
   ```

2. Entre na pasta do projeto:

   ```bash
   cd salaodebeleza
   ```

3. Abra o arquivo `index.html` em um navegador.

Como alternativa, use uma extensão de servidor local, como o Live Server do Visual Studio Code, para executar o projeto durante o desenvolvimento.

## Acessibilidade e SEO

O projeto inclui recursos de acessibilidade e fundamentos de SEO já implementados, entre eles:

- idioma da página definido como português do Brasil;
- título e descrição da página;
- estrutura semântica com cabeçalho, navegação, conteúdo principal, seções e rodapé;
- hierarquia de títulos com um único `h1`;
- link para pular diretamente ao conteúdo principal;
- textos alternativos e dimensões declaradas nas imagens;
- estados de foco visíveis;
- menu, abas e galeria acessíveis por teclado;
- gerenciamento de foco no lightbox;
- redução de animações conforme a preferência do usuário.

## Responsividade

O layout se adapta a diferentes tamanhos de tela. Grades, navegação, cards de serviços e galeria são reorganizados nos breakpoints definidos para manter a leitura e a interação adequadas em computadores, tablets e celulares.

## Melhorias futuras

- Substituir os dados fictícios por informações comerciais definitivas.
- Adicionar uma URL de produção e metadados sociais quando o site for publicado.
- Otimizar as imagens em formatos modernos, como WebP ou AVIF.
- Adicionar testes automatizados de acessibilidade e interface.
- Avaliar dados estruturados para negócios locais após a definição das informações reais.
- Configurar uma política de segurança de conteúdo no ambiente de hospedagem.

## Autoria

Willian da Silva Figueiredo
