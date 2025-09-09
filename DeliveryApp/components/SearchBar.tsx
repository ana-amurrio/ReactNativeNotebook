import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import search from "../assets/icons/search.png";


function SearchBar() {
  const params = useLocalSearchParams<{ query?: string }>()
  const [query, setQuery] = useState(params.query ?? "")

  const handleSearch = (text: string) => {
    setQuery(text)
    if (!text) {
      router.setParams({ query: "" })
    }
  }

  const handleSubmit = () => {
    if (query && query.trim()) {
      router.setParams({ query })
    }
  }
  if (query) {
  console.log("Searching for:", query)
}


  return (
    <View className="searchbar">
      <TextInput
        className="flex-1 p-5"
        placeholder="Search"
        value={query}
        onChangeText={handleSearch}
        onSubmitEditing={handleSubmit}
        placeholderTextColor={"#A0A0A0"}
        returnKeyType="search"
      />
      <TouchableOpacity className="pr-5" onPress={() => router.setParams({ query })}>
        <Image
          source={search}
          className="size-6"
          resizeMode="contain"
          tintColor={"#5D5F6D"}
        />
      </TouchableOpacity>
    </View>
  )
}


export default SearchBar;