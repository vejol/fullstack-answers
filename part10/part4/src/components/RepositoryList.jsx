import { FlatList, View, StyleSheet, Pressable } from 'react-native';
import { Picker } from '@react-native-picker/picker';

import useRepositories from '../hooks/useRepositories';
import RepositoryItem from './RepositoryItem/RepositoryItem';
import { useNavigate } from 'react-router-native';
import { useState } from 'react';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  pickerContainer: {
    justifyContent: 'center',
    margin: 10,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryListHeader = ({ sortOptions, setSortOptions }) => {
  return (
    <View style={styles.pickerContainer}>
      <Picker
        // mode="dropdown"
        prompt="Select an item..."
        selectedValue={sortOptions.orderBy}
        onValueChange={value =>
          setSortOptions(prev => ({ ...prev, orderBy: value }))
        }
      >
        <Picker.Item label="Latest repositories" value="CREATED_AT" />
        <Picker.Item
          label="Highest rated repositories"
          value="RATING_AVERAGE"
        />
        <Picker.Item label="Lowest rated repositories" value="RATING_AVERAGE" />
      </Picker>
    </View>
  );
};

export const RepositoryListContainer = ({
  repositories,
  sortOptions,
  setSortOptions,
}) => {
  const navigate = useNavigate();
  const repositoryNodes = repositories
    ? repositories.edges.map(edge => edge.node)
    : [];

  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      keyExtractor={item => item.id}
      ListHeaderComponent={
        <RepositoryListHeader
          sortOptions={sortOptions}
          setSortOptions={setSortOptions}
        />
      }
      renderItem={({ item }) => (
        <Pressable
          onPress={() =>
            navigate(`/repository/${item.id}`, { state: { repository: item } })
          }
        >
          <RepositoryItem repository={item} />
        </Pressable>
      )}
    />
  );
};

const RepositoryList = () => {
  const [sortOptions, setSortOptions] = useState({
    orderBy: 'CREATED_AT',
    orderDirection: 'DESC',
  });
  const { repositories } = useRepositories(sortOptions);
  return (
    <RepositoryListContainer
      repositories={repositories}
      sortOptions={sortOptions}
      setSortOptions={setSortOptions}
    />
  );
};

export default RepositoryList;
