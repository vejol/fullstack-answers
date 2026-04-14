import { FlatList, View, StyleSheet, Pressable, Alert } from 'react-native';
import useCurrentUser from '../hooks/useCurrentUser';
import Text from './Text';
import ItemSeparator from './ItemSeparator';
import ReviewItem from './SingleRepository/ReviewItem';

import theme from '../theme';
import { useNavigate } from 'react-router-native';
import useDeleteReview from '../hooks/useDeleteReview';

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 8,
    paddingVertical: 15,
    borderRadius: 4,
    alignItems: 'center',
    flex: 1,
  },
  label: {
    color: theme.colors.textLight,
    fontSize: theme.fontSizes.subheading,
    fontWeight: theme.fontWeights.bold,
  },
  buttonContainer: {
    padding: 15,
    backgroundColor: 'white',
    flexDirection: 'row',
    gap: 15,
  },
});

const MyReviews = () => {
  const {
    currentUser,
    loading,
    error,
    refetch: refetchReviews,
  } = useCurrentUser(true);
  const navigate = useNavigate();
  const [deleteReview] = useDeleteReview();

  const handleDeleteReview = id => {
    Alert.alert(
      'Delete review',
      'Are you sure you want to delete this review?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteReview(id);
              refetchReviews();
            } catch (e) {
              console.log(e.message);
            }
          },
        },
      ],
    );
  };

  if (loading) {
    return <Text>Loading reviews...</Text>;
  }

  if (error) {
    return <Text>Error loading reviews: {error.message}</Text>;
  }

  if (!currentUser) {
    return <Text>User not found</Text>;
  }

  const reviews = currentUser.reviews.edges.map(edge => edge.node);

  if (reviews.length === 0) {
    return <Text>{"You haven't reviewed any repositories yet."}</Text>;
  }

  return (
    <FlatList
      data={reviews}
      ItemSeparatorComponent={ItemSeparator}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <>
          <ReviewItem review={item} title={item.repository.fullName} />
          <View style={styles.buttonContainer}>
            <Pressable
              onPress={() => navigate(`/repository/${item.repository.id}`)}
              style={[styles.button, { backgroundColor: theme.colors.primary }]}
            >
              <Text style={styles.label}>View repository</Text>
            </Pressable>
            <Pressable
              onPress={() => handleDeleteReview(item.id)}
              style={[styles.button, { backgroundColor: theme.colors.danger }]}
            >
              <Text style={styles.label}>Delete review</Text>
            </Pressable>
          </View>
        </>
      )}
    />
  );
};

export default MyReviews;
