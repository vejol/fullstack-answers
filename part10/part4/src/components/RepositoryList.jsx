import { FlatList, View, StyleSheet, Pressable } from 'react-native';
import { Searchbar } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';

import useRepositories from '../hooks/useRepositories';
import RepositoryItem from './RepositoryItem/RepositoryItem';
import { useNavigate } from 'react-router-native';
import { useState } from 'react';
import { useDebouncedCallback } from 'use-debounce';
import theme from '../theme';
import ItemSeparator from './ItemSeparator';

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: theme.colors.mainBackground,
    justifyContent: 'center',
    gap: 15,
    padding: 15,
  },
});

const RepositoryListHeader = ({
  sortKey,
  setSortKey,
  searchKeyword,
  setSearchKeyword,
}) => {
  const [inputValue, setInputValue] = useState(searchKeyword);
  const debouncedSearch = useDebouncedCallback(value => {
    setSearchKeyword(value);
  }, 500);

  const handleSearchChange = value => {
    setInputValue(value);
    debouncedSearch(value);
  };

  return (
    <View style={styles.headerContainer}>
      <Searchbar
        placeholder="Search"
        elevation={5}
        onChangeText={handleSearchChange}
        value={inputValue}
      />
      <Picker
        prompt="Select an item..."
        selectedValue={sortKey}
        onValueChange={value => {
          setSortKey(value);
        }}
      >
        <Picker.Item label="Latest repositories" value="LATEST" />
        <Picker.Item label="Highest rated repositories" value="HIGHEST" />
        <Picker.Item label="Lowest rated repositories" value="LOWEST" />
      </Picker>
    </View>
  );
};

export const RepositoryListContainer = ({
  repositories,
  onEndReached,
  sortKey,
  setSortKey,
  searchKeyword,
  setSearchKeyword,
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
          sortKey={sortKey}
          setSortKey={setSortKey}
          searchKeyword={searchKeyword}
          setSearchKeyword={setSearchKeyword}
        />
      }
      stickyHeaderIndices={[0]}
      renderItem={({ item }) => (
        <Pressable onPress={() => navigate(`/repository/${item.id}`)}>
          <RepositoryItem repository={item} />
        </Pressable>
      )}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
    />
  );
};

const RepositoryList = () => {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [sortKey, setSortKey] = useState('LATEST');

  const SORT_OPTIONS = {
    LATEST: { orderBy: 'CREATED_AT', orderDirection: 'DESC' },
    HIGHEST: { orderBy: 'RATING_AVERAGE', orderDirection: 'DESC' },
    LOWEST: { orderBy: 'RATING_AVERAGE', orderDirection: 'ASC' },
  };

  const { repositories, fetchMore } = useRepositories({
    first: 10,
    ...SORT_OPTIONS[sortKey],
    searchKeyword,
  });

  return (
    <RepositoryListContainer
      repositories={repositories}
      onEndReached={fetchMore}
      sortKey={sortKey}
      setSortKey={setSortKey}
      searchKeyword={searchKeyword}
      setSearchKeyword={setSearchKeyword}
    />
  );
};

export default RepositoryList;
