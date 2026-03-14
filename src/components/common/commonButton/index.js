import { TouchableOpacity } from "react-native";
import CommonText from "../commonText";
import { COLORS } from "../../../constants";
import styles from './styles'

const CommonButton = ({ title, onPress, style }) => {
    return (
        <TouchableOpacity onPress={onPress} style={[styles.container, style]}>
            <CommonText color={COLORS.BLACK}>{title}</CommonText>
        </TouchableOpacity>
    )
};

export default CommonButton