import { useQuery } from '@apollo/client/react';
import { GET_ME } from '../graphql/queries';

const useCurrentUser = (withReviews = false) => {
  const { data, loading, error, refetch } = useQuery(GET_ME, {
    variables: { withReviews },
    fetchPolicy: 'cache-and-network',
  });

  return { currentUser: data?.me, loading, error, refetch };
};

export default useCurrentUser;
