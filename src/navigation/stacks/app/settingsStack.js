import { createNativeStackNavigator } from "@react-navigation/native-stack"
import config from "../../config";
import { NAVIGATION } from "../../../constants";
import { SettingsScreen } from "../../../screens/app";

const Stack = createNativeStackNavigator();

const SettingsStack = () => {
    return (
        <Stack.Navigator screenOptions={config}>
            <Stack.Screen
                name={NAVIGATION.APP.SETTINGS.SETTINGS_SCREEN}
                component={SettingsScreen} />
        </Stack.Navigator>
    )
}

export default SettingsStack;