import { Image, Text, TouchableOpacity, View } from "react-native";
import { images } from '../constants/index';

function CartButton() {
    const totalItem = 10
    return ( 
        <TouchableOpacity className="cart-btn" onPress={() => {}}>
            <Image source={images.bag} className="size-5" resizeMode="contain"/>
            {totalItem > 0 && (
                <View className="cart-badge">
                    <Text className="small-bold text-whiter">{totalItem}</Text>
                </View>
            )}
        </TouchableOpacity>
     );
}

export default CartButton;