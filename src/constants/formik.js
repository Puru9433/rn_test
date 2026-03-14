import * as Yup from 'yup';
import { STRINGS } from '.';

const fields = {
  firstName: {
    placeholder: 'First name',
    key: 'firstName',
    autoCapitalize: 'none',
    label: STRINGS.IMAGE_DETAILS_SCREEN.FIRST_NAME
  },
  lastName: {
    placeholder: 'Last name',
    key: 'lastName',
    autoCapitalize: 'none',
    label: STRINGS.IMAGE_DETAILS_SCREEN.LAST_NAME
  },
  email: {
    placeholder: 'Email address',
    key: 'email',
    keyboardType: 'email-address',
    autoCapitalize: 'none',
    label: STRINGS.IMAGE_DETAILS_SCREEN.EMAIL
  },
  phone: {
    placeholder: 'Phone number',
    key: 'phone',
    autoCapitalize: 'words',
    keyboardType: 'numeric',
    label: STRINGS.IMAGE_DETAILS_SCREEN.PHONE
  },
};

const schemas = {
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required')
    .label('Email'),

  firstName: Yup.string()
    .matches(/^[A-Za-z]+$/, "Last name can only contain letters")
    .min(2, 'First name is too short')
    .required('First name is required')
    .label('First name'),

  lastName: Yup.string()
    .matches(/^[A-Za-z]+$/, "Last name can only contain letters")
    .min(2, 'Last name is too short')
    .required('Last name is required')
    .label('Last name'),

  phone: Yup.string()
    .matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits")
    .required('Phone number is required')
    .label('Phone'),
};

export default {
  IMAGE_UPLOAD: {
    SCHEMA: Yup.object().shape({
      email: schemas.email,
      firstName: schemas.firstName,
      lastName: schemas.lastName,
      phone: schemas.phone
    }),
    FIELDS: [fields.email, fields.firstName, fields.lastName, fields.phone],
  }
};