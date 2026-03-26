import AsyncStorage from '@react-native-async-storage/async-storage';

class AuthStorage {
  constructor(namespace = 'auth') {
    this.key = `${namespace}:token`;
  }

  async getAccessToken() {
    const token = await AsyncStorage.getItem(this.key);
    return token;
  }

  async setAccessToken(accessToken) {
    await AsyncStorage.setItem(this.key, JSON.stringify(accessToken));
  }

  async removeAccessToken() {
    await AsyncStorage.removeItem(this.key);
  }
}

export default AuthStorage;
