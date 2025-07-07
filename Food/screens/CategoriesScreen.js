import { Pressable, StyleSheet, Text, View, FlatList } from 'react-native';

import { CATEGORIES } from "../data/dummy-data";
import CategoryGridTile from '../components/CategoryGridTile';

function renderCategoryItem(itemData) {
    return (
        //(itemData) => { <CategoryGridTile title={itemData.item.title} color={itemData.item.color} />
        <CategoryGridTile title={itemData.item.title} color={itemData.item.color} />
    );
}
function CategoriesScreen() {
    return (
        <View>
            <FlatList
                data={CATEGORIES}
                keyExtractor={item => item.id}
                renderItem={(itemData) => (<CategoryGridTile color={itemData.item.color} title={itemData.item.title} />)}
                numColumns={2}
            />
        </View>
    );
}
export default CategoriesScreen;