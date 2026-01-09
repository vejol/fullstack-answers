import { StyleSheet, View } from 'react-native';
import StatItem from './StatItem';

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-evenly' },
});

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
    <View style={styles.container}>
      <StatItem label={'Stars'} value={stars} />
      <StatItem label={'Forks'} value={forks} />
      <StatItem label={'Reviews'} value={reviews} />
      <StatItem label={'Rating'} value={rating} />
    </View>
  );
};

export default RepositoryStats;
