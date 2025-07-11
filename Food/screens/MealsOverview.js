import { Pressable, StyleSheet, Text, View, FlatList } from 'react-native';
import { useRoute } from '@react-navigation/native';
import MealItem from '../components/MealItem';
import { MEALS, CATEGORIES } from "../data/dummy-data";
import { useLayoutEffect } from 'react';

function MealsOverview({ route, navigation }) {
    const catId = route.params.categoryId;
    const displayMeals = MEALS.filter((mealsItem) => {
        return mealsItem.categoryIds.indexOf(catId) >= 0; //if item exists then add to list
    })

    useLayoutEffect(() => {
        const categoryTitle = CATEGORIES.find((category) => category.id === catId).title
        navigation.setOptions({
            title: categoryTitle
        })
    },[catId, navigation])

    function renderMealItem(itemData) {
        const mealItemsProps = {
            title: itemData.item.title,
            imageUrl: itemData.item.imageUrl,
            duration: itemData.item.duration,
            complexity: itemData.item.complexity,
            affordability: itemData.item.affordability,
            id: itemData.item.id
        }
        return <MealItem {...mealItemsProps} />
    }
    return (
        <View style={styles.container}>
            <FlatList data={displayMeals} keyExtractor={(item) => item.id} renderItem={renderMealItem} />
        </View>)
}
export default MealsOverview;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    }
})