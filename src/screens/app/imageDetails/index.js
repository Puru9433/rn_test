import { Image, View } from "react-native";
import { CommonButton, CommonTextInput, ScreenContainer } from "../../../components/common";
import styles from './styles'
import Header from "../../../components/common/commonHeader";
import { useNavigation, useRoute } from "@react-navigation/native";
import { STRINGS, VALIDATION } from "../../../constants";
import { Formik } from "formik";
import { successToast } from '../../../utils/alert'
import { uploadImagesData } from "../../../api/app";

const ImageDetailsScreen = ({ }) => {
    const navigation = useNavigation();
    const route = useRoute();
    const data = route?.params?.item;

    const handleSubmit = async (values) => {
        const params = {
            first_name: values.firstName,
            last_name: values.lastName,
            email: values.email,
            phone: values.phone,
            user_image: route?.params?.item?.xt_image
        }
        const res = await uploadImagesData(params);

        if (res?.status === 'success') {
            successToast('Image has been uploaded successfully')
            navigation.goBack();
        }
        console.log('VALUES', res)
    };
    return (
        <ScreenContainer>
            <View style={styles.container}>
                <Header isBackButton title={STRINGS.IMAGE_DETAILS_SCREEN.HEADER_TEXT} />
                <Image source={{ uri: data?.xt_image }} style={styles.imageStyle} />
                <Formik
                    initialValues={{ email: '', firstName: '', lastName: '', phone: '' }}
                    validationSchema={VALIDATION.IMAGE_UPLOAD.SCHEMA}
                    onSubmit={handleSubmit}
                >
                    {({
                        handleChange,
                        handleSubmit,
                        values,
                        errors,
                        touched
                    }) => (
                        <View>
                            {VALIDATION.IMAGE_UPLOAD.FIELDS.map((field) => (
                                <CommonTextInput
                                    key={field.key}
                                    value={values[field.key]}
                                    onChangeText={handleChange(field.key)}
                                    keyboardType={field.keyboardType}
                                    secureTextEntry={field.isPassword}
                                    placeholder={field.placeholder}
                                    label={field.label}
                                    error={errors[field.key]}
                                    touched={touched[field.key]}
                                />
                            ))}
                            <CommonButton title={STRINGS.IMAGE_DETAILS_SCREEN.SUBMIT} style={styles.button} onPress={handleSubmit} />
                        </View>
                    )}
                </Formik>
            </View>
        </ScreenContainer>
    )
};

export default ImageDetailsScreen