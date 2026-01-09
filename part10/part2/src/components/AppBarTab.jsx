import { Alert, Pressable, StyleSheet } from 'react-native';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  label: {
    color: theme.colors.textLight,
    fontSize: theme.fontSizes.subheading,
    fontWeight: theme.fontWeights.bold,
    margin: 20,
  },
});

const AppBarTab = ({ title }) => {
  return (
    <Pressable onPress={() => Alert.alert('You pressed the text!')}>
      <Text style={styles.label}>{title}</Text>
    </Pressable>
  );
};

export default AppBarTab;
