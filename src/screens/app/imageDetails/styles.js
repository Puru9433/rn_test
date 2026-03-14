import { StyleSheet } from "react-native";
import { SCREEN, SCREEN_PADDING } from "../../../constants";


const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: SCREEN_PADDING
    },
    button: {
        width: SCREEN.WIDTH / 4,
        paddingVertical: 10,
        justifyContent: 'flex-end',
        alignSelf: 'flex-end'
    },
    imageStyle: {
        marginVertical: 20,
        height: 350,
        width: SCREEN.WIDTH - 40
    }
});

export default styles;