import { StyleSheet } from "react-native";
import { SCREEN, SCREEN_PADDING } from "../../../constants";


const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: SCREEN_PADDING
    },
    center: {
        justifyContent: 'center',
        alignItems: 'center',
        height: SCREEN.HEIGHT - 100
    },
    button: {
        paddingVertical: 5
    }
});

export default styles;