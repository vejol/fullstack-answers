import { StyleSheet, View } from 'react-native';
import Text from '../Text';
import theme from '../../theme';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  value: {
    fontWeight: theme.fontWeights.bold,
  },
});

const StatItem = ({ label, value }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.value}>{value}</Text>
      <Text>{label}</Text>
    </View>
  );
};

export default StatItem;
