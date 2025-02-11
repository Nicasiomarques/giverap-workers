export default `#graphql
  type Coin {
    id: String
    name: String
    symbol: String
    type: String
    description: String
  }

  type Query {
    coins: [Coin]
  }
`;
