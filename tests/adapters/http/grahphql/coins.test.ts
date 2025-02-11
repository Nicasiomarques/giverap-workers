import {ApolloServer} from "@apollo/server";

import coinsDb from "@/src/adapters/db/memory/coins-db";
import resolvers from "@/src/adapters/http/grahphql/resolvers";
import typeDefs from "@/src/adapters/http/grahphql/type-defs";

describe('Fetch Coins', () => {
  it('Should return a list of coins on success query', async () => {
    const testServer = new ApolloServer({
      typeDefs,
      resolvers,
    });

    const response = (await testServer.executeOperation({
      query: 'query FetchCoins {\n' +
        '  coins {\n' +
        '    id\n' +
        '    name\n' +
        '    symbol\n' +
        '    type\n' +
        '    description\n' +
        '  }\n' +
        '}'
    })).body as any;

    expect(response.singleResult.data.coins).toEqual(coinsDb)
  })
})