import { FlatList } from 'react-native';
import useCurrentUser from '../hooks/useCurrentUser';
import Text from './Text';
import ItemSeparator from './ItemSeparator';
import ReviewItem from './SingleRepository/ReviewItem';

const MyReviews = () => {
  const { currentUser, loading, error } = useCurrentUser(true);

  if (loading) {
    return <Text>Loading repository...</Text>;
  }

  if (error) {
    return <Text>Error loading repository: {error.message}</Text>;
  }

  if (!currentUser) {
    return <Text>User not found</Text>;
  }

  console.log(currentUser);

  const reviews = currentUser.reviews.edges.map(edge => edge.node);

  return (
    <FlatList
      data={reviews}
      ItemSeparatorComponent={ItemSeparator}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <ReviewItem review={item} title={item.repository.fullName} />
      )}
    />
  );
};

export default MyReviews;
