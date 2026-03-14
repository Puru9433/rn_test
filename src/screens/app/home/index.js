import { ActivityIndicator, FlatList, Image, RefreshControl, View } from "react-native";
import ScreenContainer from "../../../components/common/screenContainer";
import { CommonButton, CommonText } from "../../../components/common";
import styles from './styles'
import Header from "../../../components/common/commonHeader";
import { COLORS, NAVIGATION, STRINGS } from "../../../constants";
import { useNavigation } from "@react-navigation/native";
import { getImagesData } from '../../../api/app'
import { useCallback, useEffect, useState, useRef } from "react";
import { ImageCard } from '../../../components'

const HomeScreen = ({ }) => {
    const navigation = useNavigation();
    const [images, setImages] = useState([]);
    const [offset, setOffset] = useState(0);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const isInitialMount = useRef(true);

    useEffect(() => {
        getImages(0);
    }, [])

    const getImages = async (currentOffset) => {
        if (loading && !refreshing) return;
        const params = {
            "user_id": "108", "offset": currentOffset.toString(), "type": "popular"
        }
        try {
            if (!refreshing) setLoading(true);
            const res = await getImagesData(params);
            const newImageData = res?.images || [];

            if (newImageData.length === 0 && currentOffset === 0) {
                setImages([]);
                return;
            }
            const imagesWithHeights = await Promise.all(
                newImageData.map(img =>
                    new Promise(resolve => {
                        Image.getSize(
                            img.xt_image,
                            (width, height) => {
                                const ratio = height / width;
                                resolve({
                                    ...img,
                                    calculatedHeight: screenWidth * ratio
                                });
                            },
                            () => resolve({ ...img, calculatedHeight: 250 })
                        );
                    })
                )
            );

            setImages(prev => currentOffset === 0 ? imagesWithHeights : [...prev, ...imagesWithHeights]);
            setOffset(currentOffset + newImageData.length);
        } catch (error) {
            console.log('ERROR', error)
        } finally {
            setLoading(false);
            setRefreshing(false);
            isInitialMount.current = false;
        }
    }

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        getImages(0);
    }, []);

    const loadMore = () => {
        getImages(offset);
    };
    const renderItem = useCallback(({ item }) => (
        <ImageCard item={item} onPress={() => toImageDetailsScreen(item)} />
    ), []);

    const renderEmpty = () => {
        if (loading || isInitialMount.current) return null;
        return (
            <View style={styles.center}>
                <CommonText size={20} color={COLORS.BLACK}>
                    {STRINGS.HOME_SCREEN.NO_IMAGE_FOUND}
                </CommonText>
            </View>
        )
    };

    const toImageDetailsScreen = (item) => {
        navigation.navigate(NAVIGATION.APP.HOME.IMAGE_DETAILS, { item })
    }

    const renderFooterComponent = () => {
        return <ActivityIndicator size="small" color={COLORS.PRIMARY} />
    }
    return (
        <ScreenContainer>
            <View style={styles.container}>
                <Header title={STRINGS.HOME_SCREEN.HEADER_TEXT} />
                {loading && images.length === 0 ? (
                    <View style={styles.center}>
                        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
                    </View>
                ) : (
                    <FlatList
                        data={images}
                        renderItem={renderItem}
                        contentContainerStyle={{ flexGrow: 1, paddingBottom: 50, paddingTop: 20 }}
                        keyExtractor={item => item.id}
                        showsVerticalScrollIndicator={false}
                        removeClippedSubviews={true}
                        ListEmptyComponent={renderEmpty}
                        ListFooterComponent={loading && images.length > 0 ? renderFooterComponent : null}
                        refreshControl={
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={onRefresh}
                                colors={[COLORS.PRIMARY]}
                                tintColor={COLORS.PRIMARY}
                            />
                        }
                    />
                )}
                <CommonButton title={STRINGS.HOME_SCREEN.CLICK_LOAD_MORE} onPress={loadMore} style={styles.button} />
            </View>
        </ScreenContainer>
    )
};

export default HomeScreen