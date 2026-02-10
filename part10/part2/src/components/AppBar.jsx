import { View, Pressable, StyleSheet, ScrollView } from 'react-native';
import Constants from 'expo-constants';
import { Link } from 'react-router-native';

import theme from '../theme';
import Text from './Text';

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: theme.colors.appBarBackground,
  },
  scrollView: {
    flexDirection: 'row',
  },
  tabLabel: {
    color: theme.colors.textLight,
    fontSize: theme.fontSizes.subheading,
    fontWeight: theme.fontWeights.bold,
    margin: 20,
  },
});

const AppBarTab = ({ label, to }) => {
  return (
    <Link to={to} component={Pressable}>
      <Text style={styles.tabLabel}>{label}</Text>
    </Link>
  );
};

const AppBar = () => {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} horizontal>
        <AppBarTab label="Repositories" to="/" />
        <AppBarTab label="Sign in" to="/sign-in" />
      </ScrollView>
    </View>
  );
};

export default AppBar;
