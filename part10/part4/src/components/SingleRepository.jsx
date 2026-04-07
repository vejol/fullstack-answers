import { useParams } from 'react-router-native';
import RepositoryItem from './RepositoryItem/RepositoryItem';
import Text from './Text';
import { FlatList, StyleSheet, View } from 'react-native';
import { format } from 'date-fns';
import theme from '../theme';
import useRepository from '../hooks/useRepository';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  container: {
    backgroundColor: 'white',
    padding: 15,
    gap: 15,
    flexDirection: 'row',
  },
  title: {
    fontWeight: theme.fontWeights.bold,
    fontSize: theme.fontSizes.subheading,
  },
  rating: {
    color: theme.colors.primary,
    fontSize: 19,
    fontWeight: theme.fontWeights.bold,
  },
  ratingContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    flex: 1,
  },
  reviewText: {
    marginTop: 5,
  },
});

const ReviewItem = ({ review }) => {
  return (
    <View style={styles.container}>
      <View style={styles.ratingContainer}>
        <Text style={styles.rating}>{review.rating}</Text>
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{review.user.username}</Text>
        <Text>{format(review.createdAt, 'dd MMM yyyy')}</Text>
        <Text style={styles.reviewText}>{review.text}</Text>
      </View>
    </View>
  );
};

const ItemSeparator = () => <View style={styles.separator} />;

const SingleRepository = () => {
  const { id } = useParams();
  const { repository, loading, error } = useRepository(id);

  if (loading) {
    return <Text>Loading repository...</Text>;
  }

  if (error) {
    return <Text>Error loading repository: {error.message}</Text>;
  }

  if (!repository) {
    return <Text>Repository not found</Text>;
  }

  const reviews = repository?.reviews
    ? repository.reviews.edges.map(edge => edge.node)
    : [];

  return (
    <FlatList
      data={reviews}
      renderItem={({ item }) => <ReviewItem review={item} />}
      keyExtractor={({ id }) => id}
      ListHeaderComponent={() => (
        <>
          <RepositoryItem repository={repository} showGitHubButton />
          <ItemSeparator />
        </>
      )}
      ItemSeparatorComponent={ItemSeparator}
    />
  );
};

export default SingleRepository;
