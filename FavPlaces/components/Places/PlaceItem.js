import { Pressable, View, Text, Image, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";

function PlaceItem({ place, onSelect }) {

    return (
        <Pressable style={({ pressed }) => [styles.item, pressed && styles.pressed]} onPress={()=> onSelect(place.id)}>
            <Image style={styles.image} source={{ uri: place.imageUri }} />
            <View style={styles.info}>
                <Text style={styles.title}>{place.title}</Text>
                <Text style={styles.address}>{place.address}</Text>
            </View>
        </Pressable>
    );
}
export default PlaceItem;

const styles = StyleSheet.create({
    item: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        borderRadius: 6,
        marginVertical: 12,
        backgroundColor: Colors.primary500,
        elevation: 3,
        shadowColor: 'black',
        shadowOpacity: 0.2,
        shadowOffset: { width: 1, height: 1 },
        shadowRadius: 4,
        overflow: 'hidden',
    },

    pressed: {
        opacity: 0.9,
    },
    image: {
        width: 120,
        height: 120,
        borderTopLeftRadius: 6,
        borderBottomLeftRadius: 6,
    },
    info: {
        flex: 1,
        padding: 12,
        justifyContent: 'center',
    },

    title: {
        fontWeight: 'bold',
        fontSize: 18,
        color: Colors.gray700,
    },
    address: {
        fontSize: 12,
        color: Colors.gray700,
        flexWrap: 'wrap',
    },
});