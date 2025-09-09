import { FlatList, Text, Touchable, TouchableOpacity, View } from "react-native";
import { Category } from "../type";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import cn from "clsx";

function Filter({categories} : {categories: Category[]}) { //categories is an array of Category objs
    const searchParams = useLocalSearchParams();
    const [active, setActive] = useState(searchParams.categories || '');
    const handlePress = (id: string) => {
        setActive(id)
        if (id ==='all'){
            router.setParams({category: undefined})
        }
        else {
            router.setParams({category: id})
        }
    }
    const filterData : (Category | { $id: string; name: string}) [] = categories ?
        [{ $id: 'all', name: 'All'}, ...categories] :
        [{ $id: 'all', name: 'All'}]
    return ( 
    <FlatList
        data={filterData}
        keyExtractor={(item) => item.$id}
        horizontal
        showsHorizontalScrollIndicator = {false}
        contentContainerClassName="gap-x-2 pb-3"
        renderItem={({ item }) => (
            <TouchableOpacity
            key={item.$id}
            className={cn('filter', active === item.$id ? 'bg-amber-500' : 'bg-white')}
            onPress={() => handlePress(item.$id)}
            >
                <Text className={cn('body-medium', active === item.$id ? 'white-text' : 'text-gray-200')}>{item.name}</Text>
            </TouchableOpacity>
        )}
    />
        
    );
}

export default Filter;