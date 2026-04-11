import { useParams } from 'react-router-native';
import RepositoryItem from '../RepositoryItem/RepositoryItem';
import Text from '../Text';
import { FlatList } from 'react-native';

import useRepository from '../../hooks/useRepository';
import ItemSeparator from '../ItemSeparator';
import ReviewItem from './ReviewItem';

const SingleRepository = () => {
  const { id } = useParams();
  const { repository, loading, fetchMore, error } = useRepository({
    first: 10,
    id,
  });

  if (loading && !repository) {
    return <Text>Loading repository...</Text>;
  }

  if (error) {
    return <Text>Error loading repository: {error.message}</Text>;
  }

  const reviews = repository?.reviews
    ? repository.reviews.edges.map(edge => edge.node)
    : [];

  return (
    <FlatList
      data={reviews}
      renderItem={({ item }) => (
        <ReviewItem review={item} title={item.user.username} />
      )}
      keyExtractor={({ id }) => id}
      ListHeaderComponent={
        <>
          <RepositoryItem repository={repository} showGitHubButton />
          <ItemSeparator />
        </>
      }
      ItemSeparatorComponent={ItemSeparator}
      onEndReached={() => fetchMore}
      onEndReachedThreshold={0.5}
    />
  );
};

export default SingleRepository;
