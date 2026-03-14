import {
  View,
  Text,
  TextInput,
} from 'react-native';
import styles from './styles';
import { Fragment } from 'react';

const CommonInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  required = false,
  containerStyle,
  inputStyle,
  labelStyle,
  error,
  touched,
  ...props
}) => {
  return (
    <Fragment>
      <View style={[styles.container, containerStyle]}>
        {label && (
          <Text style={[styles.label, labelStyle]}>
            {label} {required && <Text style={styles.required}>*</Text>}
          </Text>
        )}
        <TextInput
          style={[styles.input, inputStyle]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          {...props}
        />
      </View>

      <View
        style={[
          styles.underline,
        ]}>

        {
          touched && error && (
            <Text style={styles.errorText}>{error}</Text>
          )
        }
      </View>
    </Fragment>
  );
};

export default CommonInput;