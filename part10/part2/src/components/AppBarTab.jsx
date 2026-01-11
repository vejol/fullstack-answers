import { Pressable, StyleSheet } from 'react-native';
import Text from './Text';
import theme from '../theme';
import { Link } from 'react-router-native';

const styles = StyleSheet.create({
  label: {
    color: theme.colors.textLight,
    fontSize: theme.fontSizes.subheading,
    fontWeight: theme.fontWeights.bold,
    margin: 20,
  },
});

const AppBarTab = ({ title, link }) => {
  return (
    <Link to={link} component={Pressable}>
      <Text style={styles.label}>{title}</Text>
    </Link>
  );
};

export default AppBarTab;
