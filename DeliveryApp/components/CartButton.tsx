import { Image, Text, TouchableOpacity, View } from "react-native";
import { images } from '../constants/index';
import { useCartStore } from "../store/cart.store";

function CartButton() {
    const { getTotalItems } = useCartStore();
    const totalItem = getTotalItems()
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