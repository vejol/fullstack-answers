import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import * as yup from 'yup';

import Text from './Text';
import { useFormik } from 'formik';
import theme from '../theme';
import useSignIn from '../hooks/useSignIn';
import AuthStorage from '../utils/authStorage';

const styles = StyleSheet.create({
  container: {
    padding: 8,
    backgroundColor: 'white',
  },
  textField: {
    borderWidth: 1,
    borderRadius: 6,
    margin: 8,
    paddingLeft: 10,
    color: theme.colors.textPrimary,
  },
  textFieldError: {
    borderColor: theme.colors.error,
  },
  errorMessage: {
    color: theme.colors.error,
    paddingLeft: 10,
    marginBottom: 8,
  },
  buttonContainer: {
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    borderRadius: 6,
    margin: 8,
    padding: 15,
  },
  buttonText: {
    color: 'white',
    fontWeight: theme.fontWeights.bold,
  },
});

const initialValues = {
  password: '',
  username: '',
};

const validationSchema = yup.object().shape({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required'),
});

const SignIn = () => {
  const [signIn] = useSignIn();

  const onSubmit = async values => {
    const { username, password } = values;
    const authStorage = new AuthStorage();

    try {
      const { data } = await signIn({ username, password });
      await authStorage.setAccessToken(data.authenticate.accessToken);
    } catch (e) {
      console.log(e);
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  const isUsernameError = formik.touched.username && formik.errors.username;
  const isPasswordError = formik.touched.password && formik.errors.password;

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Username"
        value={formik.values.username}
        onChangeText={formik.handleChange('username')}
        onBlur={formik.handleBlur('username')}
        style={[styles.textField, isUsernameError && styles.textFieldError]}
      />
      {isUsernameError && (
        <Text style={styles.errorMessage}>{formik.errors.username}</Text>
      )}
      <TextInput
        placeholder="Password"
        value={formik.values.password}
        onChangeText={formik.handleChange('password')}
        onBlur={formik.handleBlur('password')}
        secureTextEntry
        style={[styles.textField, isPasswordError && styles.textFieldError]}
      />
      {isPasswordError && (
        <Text style={styles.errorMessage}>{formik.errors.password}</Text>
      )}
      <Pressable onPress={formik.handleSubmit} style={styles.buttonContainer}>
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>
    </View>
  );
};

export default SignIn;
