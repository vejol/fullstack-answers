import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import Text from './Text';
import { useFormik } from 'formik';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    padding: 8,
    backgroundColor: 'white',
  },
  textField: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    margin: 8,
    paddingLeft: 10,
    color: theme.colors.textPrimary,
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

const SignIn = () => {
  const formik = useFormik({
    initialValues,
    onSubmit: values => {
      console.log('values', values);
    },
  });

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Username"
        value={formik.values.username}
        onChangeText={formik.handleChange('username')}
        style={styles.textField}
      />
      <TextInput
        placeholder="Password"
        value={formik.values.password}
        onChangeText={formik.handleChange('password')}
        secureTextEntry
        style={styles.textField}
      />
      <Pressable onPress={formik.handleSubmit} style={styles.buttonContainer}>
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>
    </View>
  );
};

export default SignIn;
