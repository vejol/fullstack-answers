import { Keyboard, Pressable, StyleSheet, TextInput, View } from 'react-native';
import * as yup from 'yup';

import Text from './Text';
import { useFormik } from 'formik';
import theme from '../theme';
import useSignIn from '../hooks/useSignIn';
import { useNavigate } from 'react-router-native';
import { useState } from 'react';
import useSignUp from '../hooks/useSignUp';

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
    borderColor: theme.colors.danger,
  },
  errorMessage: {
    color: theme.colors.danger,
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
  buttonDisabled: {
    opacity: 0.8,
  },
});

const initialValues = {
  username: '',
  password: '',
  passwordConfirmation: '',
};

const validationSchema = yup.object().shape({
  username: yup.string().min(5).max(30).required('Username is required'),
  password: yup.string().min(5).max(30).required('Password is required'),
  passwordConfirmation: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Password confirmation is required'),
});

export const SignUpContainer = ({ onSubmit, signInError }) => {
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  const isUsernameError = formik.touched.username && formik.errors.username;
  const isPasswordError = formik.touched.password && formik.errors.password;
  const isPasswordConfirmationError =
    formik.touched.passwordConfirmation && formik.errors.passwordConfirmation;

  return (
    <View style={styles.container}>
      {signInError && <Text style={styles.errorMessage}>{signInError}</Text>}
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
      <TextInput
        placeholder="Password confirmation"
        value={formik.values.passwordConfirmation}
        onChangeText={formik.handleChange('passwordConfirmation')}
        onBlur={formik.handleBlur('passwordConfirmation')}
        secureTextEntry
        style={[
          styles.textField,
          isPasswordConfirmationError && styles.textFieldError,
        ]}
      />
      {isPasswordConfirmationError && (
        <Text style={styles.errorMessage}>
          {formik.errors.passwordConfirmation}
        </Text>
      )}
      <Pressable
        onPress={formik.handleSubmit}
        disabled={formik.isSubmitting}
        style={[
          styles.buttonContainer,
          formik.isSubmitting && styles.buttonDisabled,
        ]}
      >
        <Text style={styles.buttonText}>
          {formik.isSubmitting ? 'Signing up...' : 'Sign up'}
        </Text>
      </Pressable>
    </View>
  );
};

const SignUp = () => {
  const navigate = useNavigate();
  const [signUp] = useSignUp();
  const [signIn] = useSignIn();
  const [signUpError, setSignUpError] = useState('');

  const onSubmit = async credentials => {
    Keyboard.dismiss();
    setSignUpError('');

    try {
      await signUp(credentials);
      await signIn(credentials);
      navigate('/');
    } catch (e) {
      console.log(e);
      setSignUpError(e.message);
    }
  };

  return <SignUpContainer onSubmit={onSubmit} signInError={signUpError} />;
};

export default SignUp;
