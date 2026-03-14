import { Image, TouchableOpacity } from "react-native";
import styles from "./styles";

const ImageCard = ({ onPress, item }) => {
    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={onPress}
        >
            <Image
                source={{ uri: item.xt_image }}
                style={[styles.container, { height: item.calculatedHeight, }]}
                resizeMode="cover"
            />
        </TouchableOpacity>
    )
};

export default ImageCard;