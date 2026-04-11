import { gql } from '@apollo/client';
import { REPOSITORY_BASE_FIELDS, REVIEW_FIELDS } from './fragments';

export const GET_REPOSITORIES = gql`
  query Repositories(
    $first: Int
    $after: String
    $orderBy: AllRepositoriesOrderBy
    $orderDirection: OrderDirection
    $searchKeyword: String
  ) {
    repositories(
      first: $first
      after: $after
      orderBy: $orderBy
      orderDirection: $orderDirection
      searchKeyword: $searchKeyword
    ) {
      edges {
        node {
          ...repositoryBaseFields
        }
        cursor
      }
      pageInfo {
        endCursor
        startCursor
        hasNextPage
      }
    }
  }

  ${REPOSITORY_BASE_FIELDS}
`;

export const GET_REPOSITORY = gql`
  query Repository($first: Int, $after: String, $id: ID!) {
    repository(id: $id) {
      ...repositoryBaseFields
      reviews(first: $first, after: $after) {
        edges {
          node {
            ...reviewFields
          }
          cursor
        }
        pageInfo {
          endCursor
          startCursor
          hasNextPage
        }
      }
    }
  }

  ${REPOSITORY_BASE_FIELDS}
  ${REVIEW_FIELDS}
`;

export const GET_ME = gql`
  query Me($withReviews: Boolean = false) {
    me {
      id
      username
      reviews @include(if: $withReviews) {
        edges {
          node {
            ...reviewFields
          }
        }
      }
    }
  }

  ${REVIEW_FIELDS}
`;
