import { StyleSheet, View } from 'react-native';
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

const StatItem = ({ label, value }) => {
  return (
    <View style={styles.statContainer}>
      <Text style={styles.statValue}>{value}</Text>
      <Text>{label}</Text>
    </View>
  );
};

const RepositoryStats = ({ repository }) => {
  const formatValue = value => {
    if (value < 1000) return value;

    const formatted = (value / 1000).toFixed(1).replace(/\.0$/, '');
    return `${formatted}k`;
  };

  const stars = formatValue(repository.stargazersCount);
  const forks = formatValue(repository.forksCount);
  const reviews = formatValue(repository.reviewCount);
  const rating = formatValue(repository.ratingAverage);

  return (
    <View style={styles.repositoryStatsContainer}>
      <StatItem label={'Stars'} value={stars} />
      <StatItem label={'Forks'} value={forks} />
      <StatItem label={'Reviews'} value={reviews} />
      <StatItem label={'Rating'} value={rating} />
    </View>
  );
};

export default RepositoryStats;
