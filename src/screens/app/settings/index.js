import { View } from "react-native";
import ScreenConatiner from "../../../components/common/screenContainer";
import { CommonText } from "../../../components/common";
import styles from './styles'

const SettingsScreen = ({ }) => {
    return (
        <ScreenConatiner>
            <View style={styles.container}>
                <CommonText size={20}>
                    Settings Screen
                </CommonText>
            </View>
        </ScreenConatiner>
    )
};

export default SettingsScreen