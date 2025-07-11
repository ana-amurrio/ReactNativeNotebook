import { Pressable, StyleSheet, Text, View, FlatList } from 'react-native';

import { CATEGORIES } from "../data/dummy-data";
import CategoryGridTile from '../components/CategoryGridTile';

function CategoriesScreen({navigation}) {
    function pressHandler(itemData){
        navigation.navigate('MealsOverview', {
            categoryId: itemData.item.id,
        });
    }
    return (
        <View>
            <FlatList
                data={CATEGORIES}
                keyExtractor={item => item.id}
                renderItem={
                    (itemData) => (<CategoryGridTile color={itemData.item.color} 
                    title={itemData.item.title} onPress={()=>pressHandler(itemData)}/>)}
                numColumns={2}
            />
        </View>
    );
}
export default CategoriesScreen;