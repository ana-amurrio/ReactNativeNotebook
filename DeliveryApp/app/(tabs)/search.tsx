import { View, Text, SafeAreaView, Button, FlatList } from "react-native";
import seed from "../../lib/seed";
import useAppwrite from "../../lib/useAppwrite";
import { getMenu } from "../../lib/appwrite";
import { useLocalSearchParams } from "expo-router";
import { getCategories } from "../../lib/appwrite";
import { useEffect } from "react";
import CartButton from "../../components/CartButton";
import cn from 'clsx'
import MenuCard from "../../components/MenuCard";
import { MenuItem } from "../../type";
import SearchBar from "../../components/SearchBar";
import Filter from "../../components/Filter";
//Filter updates the URL params and the data is kept in sync w/ useEffect + refetch
function Search() {
    //useLocalSearchParams sees the change with router.setParams({category: id}) and triggers a refetch 
    const { category, query } = useLocalSearchParams<{ category: string, query: string }>()
    //data = array of menu items, loading = t/f, refetch = function to run the fetch again
    const { data, refetch, loading } = useAppwrite({ fn: getMenu, params: { category: category, query: query } })
    const { data: categories } = useAppwrite({ fn: getCategories })

    /*
    in case params get updated we need to update data too
    refetch = re-run the fn with new params and update state with the new results
    */
    useEffect(() => {
        refetch({ category, query })
    }, [category, query])
    console.log(data)

    return (
        <SafeAreaView className="bg-white h-full">
            <FlatList
                data={data}
                renderItem={({ item, index }) => {
                    const isFirstRightColItem = index % 2 === 0
                    return (
                        <View className={cn("flex-1 max-w-[48%]", !isFirstRightColItem ? "mt-10" : "")}>
                            <MenuCard item={item as MenuItem}/>
                        </View>
                    )
                }}
                keyExtractor={item => item.$id}
                numColumns={2}
                columnWrapperClassName="justify-between"
                contentContainerClassName="gap-7 px-5 pb-32"
                ListHeaderComponent={() => (
                    <View className="my-5 gap-5">
                        <View className="flex-between flex-row w-full">
                            <View className="flex start">
                                <Text className="small-bold uppercase text-primary">Search</Text>
                                <View className="flex-start flex-row gap-x-1 mt-0.5">
                                    <Text className="paragraph-semibold text-dark-100">Find you favorite food</Text>
                                </View>
                            </View>

                            <CartButton />
                        </View>
                        <SearchBar />
                        <Filter categories={categories!}/>
                     </View>
                )}
                ListEmptyComponent={() => !loading && <Text>No results</Text>}
            />
        </SafeAreaView>
    );
}

export default Search;