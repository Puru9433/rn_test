import { TouchableOpacity, View } from "react-native";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";
import CommonText from "../commonText";
import { COLORS } from "../../../constants";
import { BackArrowIcon } from "../../svg";

const Header = ({ title, isBackButton = false }) => {
    const navigation = useNavigation();

    const onBackPress = () => {
        navigation.goBack();
    }
    return (
        <View style={styles.container}>
            {isBackButton && (
                <TouchableOpacity onPress={onBackPress} style={styles.backArrowView}>
                    <BackArrowIcon color={COLORS.PRIMARY} />
                </TouchableOpacity>
            )}
            <CommonText color={COLORS.BLACK} size={20}>{title}</CommonText>
        </View>
    )
};

export default Header