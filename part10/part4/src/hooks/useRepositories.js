import { useQuery } from '@apollo/client/react';
import { GET_REPOSITORIES } from '../graphql/queries';

const useRepositories = (sortOptions, searchKeyword) => {
  const { data, loading, error } = useQuery(GET_REPOSITORIES, {
    variables: { ...sortOptions, searchKeyword },
    fetchPolicy: 'cache-and-network',
  });

  return { repositories: data?.repositories, loading, error };
};

export default useRepositories;
