import { View, Pressable, StyleSheet, ScrollView } from 'react-native';
import Constants from 'expo-constants';
import { Link, useNavigate } from 'react-router-native';

import theme from '../theme';
import Text from './Text';
import { useApolloClient } from '@apollo/client/react';
import useAuthStorage from '../hooks/useAuthStorage';
import useCurrentUser from '../hooks/useCurrentUser';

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
    padding: 20,
    paddingRight: 10,
  },
});

const AppBarTab = ({ label, to, onPress }) => {
  if (to) {
    return (
      <Link to={to} component={Pressable}>
        <Text style={styles.tabLabel}>{label}</Text>
      </Link>
    );
  }

  return (
    <Pressable onPress={onPress}>
      <Text style={styles.tabLabel}>{label}</Text>
    </Pressable>
  );
};

const AppBar = () => {
  const authStorage = useAuthStorage();
  const apolloClient = useApolloClient();
  const navigate = useNavigate();
  const { currentUser } = useCurrentUser();

  const onSignout = async () => {
    await authStorage.removeAccessToken();
    await apolloClient.resetStore();
    navigate('/sign-in');
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} horizontal>
        <AppBarTab label="Repositories" to="/" />
        {currentUser ? (
          <>
            <AppBarTab label="Create a review" to="/create-review" />
            <AppBarTab label="My reviews" to="/my-reviews" />
            <AppBarTab label="Sign out" onPress={onSignout} />
          </>
        ) : (
          <>
            <AppBarTab label="Sign in" to="/sign-in" />
            <AppBarTab label="Sign up" to="/sign-up" />
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default AppBar;
