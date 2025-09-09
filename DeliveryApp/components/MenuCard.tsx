import { Image, Text, TouchableOpacity } from "react-native";
import { MenuItem } from "../type";
import { appwriteConfig } from "../lib/appwrite";
import { useCartStore } from "../store/cart.store";

function MenuCard({item: {$id, image_url, name, price}}: {item: MenuItem}) {
    const imageUrl = image_url
    const { addItem } = useCartStore()
    return ( 
        <TouchableOpacity className="menu-card">
            <Image source={{uri: imageUrl}} className="size-32 absolute -top-10" resizeMode="contain"/>
            <Text className="text-center base-bold text-dark-100 mb-2" numberOfLines={1}>{name}</Text>
            <Text className="body-regular text-gray-100 mb-4">From ${price}</Text>
            <TouchableOpacity onPress={()=>addItem({ id: $id, name, price, image_url: imageUrl, customizations: []})}>
                <Text className="paragraph-bold primary-color">Add to Cart +</Text>
            </TouchableOpacity>
        </TouchableOpacity>
     );
}

export default MenuCard;