# App Lista de Filmes com React Native & Expo

Este é um projeto desenvolvido como exercício para integrar navegação entre múltiplas telas e consumo de dados de uma API externa.

## Funcionalidades

- **Navegação Stack:** Alternância entre telas (Home, Detalhes, Lista de Filmes).
- **Consumo de API:** Busca de dados reais da internet utilizando `fetch`.
- **Interface Responsiva:** Exibição de uma lista de filmes com nome e ano de lançamento.
- **Feedback Visual:** Ícone de carregamento (`ActivityIndicator`) enquanto os dados são processados.

## Telas

1. **Início (Home):** Ponto de partida com botão para navegar.
2. **Detalhes (Details):** Tela intermediária com opções de navegação.
3. **Lista de Filmes (Movies):** Consome a API e exibe os resultados.

## Como rodar o projeto

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/App-lista-de-filmes-com-React-Native-Expo.git
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie o Expo:
   ```bash
   npx expo start
   ```

4. Use o aplicativo Expo Go no seu celular ou um emulador para visualizar o app.

## Tecnologias Utilizadas

- React Native
- Expo
- React Navigation (Stack)
- Fetch API
