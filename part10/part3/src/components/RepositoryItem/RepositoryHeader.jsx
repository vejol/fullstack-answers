import { Image, StyleSheet, View } from 'react-native';
import Text from '../Text';
import theme from '../../theme';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 15,
  },
  infoContainer: {
    flex: 1,
    gap: 10,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 4,
  },
  languageBadge: {
    color: theme.colors.textLight,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    borderRadius: 4,
  },
  title: {
    fontWeight: theme.fontWeights.bold,
    fontSize: theme.fontSizes.subheading,
  },
});

const RepositoryHeader = ({ repository }) => {
  return (
    <View style={styles.container}>
      <Image style={styles.image} source={{ uri: repository.ownerAvatarUrl }} />
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{repository.fullName}</Text>
        <Text>{repository.description}</Text>
        <Text style={styles.languageBadge}>{repository.language}</Text>
      </View>
    </View>
  );
};

export default RepositoryHeader;
