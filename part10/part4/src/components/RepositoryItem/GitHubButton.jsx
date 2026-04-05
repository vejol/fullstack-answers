import { StyleSheet, Pressable } from 'react-native';
import * as Linking from 'expo-linking';

import theme from '../../theme';
import Text from '../Text';
import useRepositoryUrl from '../../hooks/useRepositoryUrl';

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 15,
    borderRadius: 4,
    alignItems: 'center',
  },
  label: {
    color: theme.colors.textLight,
    fontSize: theme.fontSizes.subheading,
    fontWeight: theme.fontWeights.bold,
  },
});

const GitHubButton = ({ repository }) => {
  const { url } = useRepositoryUrl(repository.id);
  return (
    <Pressable
      onPress={async () => await Linking.openURL(url)}
      style={styles.button}
    >
      <Text style={styles.label}>Open in GitHub</Text>
    </Pressable>
  );
};

export default GitHubButton;
