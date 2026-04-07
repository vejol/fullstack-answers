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
