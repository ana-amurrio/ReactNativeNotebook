import { Text, View } from "react-native";
import { Slot } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

function _Layout() {
    return ( 
        <SafeAreaView>
            <Text>Auth Layout!</Text>
            <Slot/> 
        </SafeAreaView>
     );
}

export default _Layout;
