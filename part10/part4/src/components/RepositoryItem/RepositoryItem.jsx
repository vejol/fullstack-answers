import { StyleSheet, View } from 'react-native';
import RepositoryStats from './RepositoryStats';
import RepositoryHeader from './RepositoryHeader';
import GitHubButton from './GitHubButton';

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 15,
    gap: 15,
  },
});

const RepositoryItem = ({ repository, showGitHubButton }) => {
  return (
    <View testID="repositoryItem" style={styles.container}>
      <RepositoryHeader repository={repository} />
      <RepositoryStats repository={repository} />
      {showGitHubButton && <GitHubButton repository={repository} />}
    </View>
  );
};

export default RepositoryItem;
