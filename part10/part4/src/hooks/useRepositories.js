import { useQuery } from '@apollo/client/react';
import { GET_REPOSITORIES } from '../graphql/queries';

const useRepositories = sortOptions => {
  const { data, loading, error } = useQuery(GET_REPOSITORIES, {
    variables: sortOptions,
    fetchPolicy: 'cache-and-network',
  });

  return { repositories: data?.repositories, loading, error };
};

export default useRepositories;
