# Rate Repository App

A mobile application for rating GitHub repositories. Users can browse GitHub-style repositories, view individual repository details and reviews, and create new reviews when signed in. The app is built with React Native and Expo, and it uses a GraphQL API as its backend. Created as part of Full Stack Open, part 10.

## Try the App on Your Phone

You can try the app on your phone by scanning the following QR code with Expo Go:

![QR code for application](./expo-qr-code.png)

## Features

- Browse and filter GitHub repositories
- View individual repository details and reviews
- Create repository reviews
- Manage your own reviews
- User registration and sign in

## Technologies

- React Native + Expo
- Apollo Client (GraphQL)
- React Router Native
- Formik + Yup (forms and validation)
- Jest + React Native Testing Library (testing)

## Getting Started

### Prerequisites

- Node 22
- npm
- Expo Go (version 55) on your phone or an Android/iOS emulator

### Installation

```bash
npm install
```

### Development Server

```bash
npm start
```

Scan the QR code shown in the terminal with Expo Go, or press `a` for Android or `i` for iOS to launch an emulator.

### Tests

```bash
npm test
```

### Lint

```bash
npm run lint
```

## Environment Variables

The app requires the [Rate Repository API](https://github.com/fullstack-hy2020/rate-repository-api). Its URI is provided to the application through the `EXPO_PUBLIC_APOLLO_URI` environment variable.

Create a `.env` file in the project root and set the value for `EXPO_PUBLIC_APOLLO_URI`. The repository includes a `.env.example` file with an example of the required content, which you can use as the basis for your `.env` file.

## Project Structure

```
src/
├── components/     # UI components
├── contexts/       # React contexts (authentication)
├── graphql/        # GraphQL queries, mutations, and fragments
├── hooks/          # Custom hooks
├── utils/          # Utilities (Apollo Client, AuthStorage)
└── __tests__/      # Tests
```
