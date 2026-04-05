import { useQuery } from '@apollo/client/react';
import { GET_REPOSITORY_LINK } from '../graphql/queries';

const useRepositoryUrl = id => {
  const { data, loading, error } = useQuery(GET_REPOSITORY_LINK, {
    variables: { id },
    fetchPolicy: 'cache-and-network',
  });
  return { url: data?.repository?.url, loading, error };
};

export default useRepositoryUrl;
