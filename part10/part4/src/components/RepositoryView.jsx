import { useLocation } from 'react-router-native';
import RepositoryItem from './RepositoryItem/RepositoryItem';
import Text from './Text';

const RepositoryView = () => {
  const location = useLocation();
  const repository = location.state?.repository;

  if (!repository) {
    return <Text>Repository data missing</Text>;
  }

  return <RepositoryItem repository={repository} showGitHubButton />;
};

export default RepositoryView;
