import { useQuery } from '@apollo/client/react';
import { GET_ME } from '../graphql/queries';

const useCurrentUser = (withReviews = false) => {
  const { data, loading, error } = useQuery(GET_ME, {
    variables: { withReviews },
    fetchPolicy: 'cache-and-network',
  });

  console.log('current:', data);

  return { currentUser: data?.me, loading, error };
};

export default useCurrentUser;
