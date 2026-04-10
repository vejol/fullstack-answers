import { gql } from '@apollo/client';

export const REPOSITORY_BASE_FIELDS = gql`
  fragment repositoryBaseFields on Repository {
    description
    forksCount
    fullName
    id
    language
    stargazersCount
    ratingAverage
    reviewCount
    ownerAvatarUrl
    url
  }
`;

export const REVIEW_FIELDS = gql`
  fragment reviewFields on Review {
    id
    text
    rating
    createdAt
    user {
      username
    }
    repository {
      id
      fullName
    }
  }
`;
