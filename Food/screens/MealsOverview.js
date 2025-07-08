import { Pressable, StyleSheet, Text, View, FlatList } from 'react-native';
import { useRoute } from '@react-navigation/native';
import MealItem from '../components/MealItem';

import { MEALS } from "../data/dummy-data";
function MealsOverview({route}) {
    const catId = route.params.categoryId;
    const displayMeals = MEALS.filter((mealsItem) => {
        return mealsItem.categoryIds.indexOf(catId) >= 0; //if item exists then add to list
    })
    function renderMealItem(itemData){
        const mealItemsProps = {
            title: itemData.item.title,
            imageUrl: itemData.item.imageUrl, 
            duration: itemData.item.duration, 
            complexity: itemData.item.complexity, 
            affordability: itemData.item.affordability 
        }
        return <MealItem {...mealItemsProps}/>
    }
    return (
    <View style={styles.container}>
        <FlatList data={displayMeals} keyExtractor={(item) => item.id} renderItem={renderMealItem}/>
    </View>)
}
export default MealsOverview;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    }
})