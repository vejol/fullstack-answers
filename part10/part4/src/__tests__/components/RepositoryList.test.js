import { render, screen, within } from '@testing-library/react-native';
import { RepositoryListContainer } from '../../components/RepositoryList';
import formatInThousands from '../../utils/formatInThousands';

describe('RepositoryList', () => {
  describe('RepositoryListContainer', () => {
    it('renders repository information correctly', () => {
      const repositories = {
        totalCount: 8,
        pageInfo: {
          hasNextPage: true,
          endCursor:
            'WyJhc3luYy1saWJyYXJ5LnJlYWN0LWFzeW5jIiwxNTg4NjU2NzUwMDc2XQ==',
          startCursor: 'WyJqYXJlZHBhbG1lci5mb3JtaWsiLDE1ODg2NjAzNTAwNzZd',
        },
        edges: [
          {
            node: {
              id: 'jaredpalmer.formik',
              fullName: 'jaredpalmer/formik',
              description: 'Build forms in React, without the tears',
              language: 'TypeScript',
              forksCount: 1619,
              stargazersCount: 21856,
              ratingAverage: 88,
              reviewCount: 3,
              ownerAvatarUrl:
                'https://avatars2.githubusercontent.com/u/4060187?v=4',
            },
            cursor: 'WyJqYXJlZHBhbG1lci5mb3JtaWsiLDE1ODg2NjAzNTAwNzZd',
          },
          {
            node: {
              id: 'async-library.react-async',
              fullName: 'async-library/react-async',
              description: 'Flexible promise-based React data loader',
              language: 'JavaScript',
              forksCount: 69,
              stargazersCount: 1760,
              ratingAverage: 72,
              reviewCount: 3,
              ownerAvatarUrl:
                'https://avatars1.githubusercontent.com/u/54310907?v=4',
            },
            cursor:
              'WyJhc3luYy1saWJyYXJ5LnJlYWN0LWFzeW5jIiwxNTg4NjU2NzUwMDc2XQ==',
          },
        ],
      };

      render(<RepositoryListContainer repositories={repositories} />);

      const repositoryItems = screen.getAllByTestId('repositoryItem');
      const [firstRepositoryItem, secondRepositoryItem] = repositoryItems;

      const repository1 = repositories.edges[0].node;

      expect(firstRepositoryItem).toHaveTextContent(repository1.fullName, {
        exact: false,
      });
      expect(firstRepositoryItem).toHaveTextContent(repository1.description, {
        exact: false,
      });
      expect(firstRepositoryItem).toHaveTextContent(repository1.language, {
        exact: false,
      });
      expect(firstRepositoryItem).toHaveTextContent(
        formatInThousands(repository1.forksCount),
        {
          exact: false,
        },
      );
      expect(firstRepositoryItem).toHaveTextContent(
        formatInThousands(repository1.stargazersCount),
        {
          exact: false,
        },
      );
      expect(firstRepositoryItem).toHaveTextContent(
        formatInThousands(repository1.ratingAverage),
        {
          exact: false,
        },
      );
      expect(firstRepositoryItem).toHaveTextContent(
        formatInThousands(repository1.reviewCount),
        {
          exact: false,
        },
      );

      const repository2 = repositories.edges[1].node;

      expect(secondRepositoryItem).toHaveTextContent(repository2.fullName, {
        exact: false,
      });
      expect(secondRepositoryItem).toHaveTextContent(repository2.description, {
        exact: false,
      });
      expect(secondRepositoryItem).toHaveTextContent(repository2.language, {
        exact: false,
      });
      expect(secondRepositoryItem).toHaveTextContent(
        formatInThousands(repository2.forksCount),
        {
          exact: false,
        },
      );
      expect(secondRepositoryItem).toHaveTextContent(
        formatInThousands(repository2.stargazersCount),
        {
          exact: false,
        },
      );
      expect(secondRepositoryItem).toHaveTextContent(
        formatInThousands(repository2.ratingAverage),
        {
          exact: false,
        },
      );
      expect(secondRepositoryItem).toHaveTextContent(
        formatInThousands(repository2.reviewCount),
        {
          exact: false,
        },
      );
    });
  });
});
