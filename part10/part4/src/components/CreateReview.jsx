import Text from './Text';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import * as yup from 'yup';

import { useFormik } from 'formik';
import theme from '../theme';
import { useNavigate } from 'react-router-native';
import { useState } from 'react';
import useCreateReview from '../hooks/useCreateReview';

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
  ownerName: '',
  repositoryName: '',
  rating: '',
  text: '',
};

const validationSchema = yup.object().shape({
  ownerName: yup.string().required('Repository owner name is required'),
  repositoryName: yup.string().required('Repository name is required'),
  rating: yup.number().integer().min(0).max(100).required('Rating is required'),
});

const CreateReview = () => {
  const navigate = useNavigate();
  const [createReview] = useCreateReview();
  const [submitError, setSubmitError] = useState('');

  const onSubmit = async values => {
    setSubmitError('');

    try {
      const id = await createReview({
        ...values,
        rating: parseInt(values.rating),
      });
      navigate(`/repository/${id}`);
    } catch (e) {
      console.log(e);
      setSubmitError(e.message);
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  const isOwnerNameError = formik.touched.ownerName && formik.errors.ownerName;
  const isRepositoryNameError =
    formik.touched.repositoryName && formik.errors.repositoryName;
  const isRatingError = formik.touched.rating && formik.errors.rating;

  return (
    <View style={styles.container}>
      {submitError && (
        <Text style={styles.errorMessage}>
          Error while creating a review: {submitError}
        </Text>
      )}
      <TextInput
        placeholder="Repository owner name"
        value={formik.values.ownerName}
        onChangeText={formik.handleChange('ownerName')}
        onBlur={formik.handleBlur('ownerName')}
        style={[styles.textField, isOwnerNameError && styles.textFieldError]}
      />
      {isOwnerNameError && (
        <Text style={styles.errorMessage}>{formik.errors.ownerName}</Text>
      )}
      <TextInput
        placeholder="Repository name"
        value={formik.values.repositoryName}
        onChangeText={formik.handleChange('repositoryName')}
        onBlur={formik.handleBlur('repositoryName')}
        style={[
          styles.textField,
          isRepositoryNameError && styles.textFieldError,
        ]}
      />
      {isRepositoryNameError && (
        <Text style={styles.errorMessage}>{formik.errors.repositoryName}</Text>
      )}
      <TextInput
        placeholder="Rating between 0 and 100"
        value={formik.values.rating}
        onChangeText={formik.handleChange('rating')}
        onBlur={formik.handleBlur('rating')}
        style={[styles.textField, isRatingError && styles.textFieldError]}
      />
      {isRatingError && (
        <Text style={styles.errorMessage}>{formik.errors.rating}</Text>
      )}
      <TextInput
        placeholder="Review"
        value={formik.values.text}
        onChangeText={formik.handleChange('text')}
        style={[styles.textField]}
        multiline={true}
      />
      <Pressable
        onPress={formik.handleSubmit}
        disabled={formik.isSubmitting}
        style={[
          styles.buttonContainer,
          formik.isSubmitting && styles.buttonDisabled,
        ]}
      >
        <Text style={styles.buttonText}>
          {formik.isSubmitting ? 'Creating a review...' : 'Create a review'}
        </Text>
      </Pressable>
    </View>
  );
};

export default CreateReview;
