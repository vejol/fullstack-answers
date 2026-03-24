import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

const createApolloClient = () => {
  return new ApolloClient({
    link: new HttpLink({
      uri: 'http://172.18.21.162:4000/graphql',
    }),
    cache: new InMemoryCache(),
  });
};

export default createApolloClient;
