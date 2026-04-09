import { gql } from '@apollo/client';
import { REPOSITORY_BASE_FIELDS, REVIEW_FIELDS } from './fragments';

export const GET_REPOSITORIES = gql`
  query Repositories(
    $orderBy: AllRepositoriesOrderBy
    $orderDirection: OrderDirection
    $searchKeyword: String
  ) {
    repositories(
      orderBy: $orderBy
      orderDirection: $orderDirection
      searchKeyword: $searchKeyword
    ) {
      edges {
        node {
          ...repositoryBaseFields
        }
      }
    }
  }

  ${REPOSITORY_BASE_FIELDS}
`;

export const GET_REPOSITORY = gql`
  query Repository($id: ID!) {
    repository(id: $id) {
      ...repositoryBaseFields
      reviews {
        edges {
          node {
            ...reviewFields
          }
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
