import { StyleSheet, View } from 'react-native';

import formatInThousands from '../../utils/formatInThousands';
import Text from '../Text';
import theme from '../../theme';

const styles = StyleSheet.create({
  repositoryStatsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  statContainer: {
    alignItems: 'center',
  },
  statValue: {
    fontWeight: theme.fontWeights.bold,
  },
});

const StatItem = ({ label, count }) => {
  const value = formatInThousands(count);
  return (
    <View style={styles.statContainer}>
      <Text style={styles.statValue}>{value}</Text>
      <Text>{label}</Text>
    </View>
  );
};

const RepositoryStats = ({ repository }) => {
  return (
    <View style={styles.repositoryStatsContainer}>
      <StatItem label={'Stars'} count={repository.stargazersCount} />
      <StatItem label={'Forks'} count={repository.forksCount} />
      <StatItem label={'Reviews'} count={repository.reviewCount} />
      <StatItem label={'Rating'} count={repository.ratingAverage} />
    </View>
  );
};

export default RepositoryStats;
