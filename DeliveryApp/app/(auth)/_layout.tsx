import { Dimensions, ImageBackground, KeyboardAvoidingView, Platform, Text, View } from "react-native";
import { Redirect, Slot } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native";
import { images } from "../../constants";
import { Image } from "react-native";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";
import useAuthStore from "../../store/auth.store";

function AuthLayout() {
    const {isAuthenticated} = useAuthStore();
    if (isAuthenticated){
        return <Redirect href={"/"}/>
    }
    //When <Slot /> is inside, it becomes part of the scrollable content  
    return (
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? 'padding' : 'height'}>
            <ScrollView className="bg-white h-full" keyboardShouldPersistTaps="handled">
                <View className="w-full relative" style={{ height: Dimensions.get('screen').height / 2.25 }}>
                    <ImageBackground source={images.loginGraphic} className="size-full rounded-b-lg" resizeMode="stretch" />
                    <Image source={images.logo} className="self-center size-48 absolute -bottom-16 z-10"></Image>
                </View>

                <Slot /> 
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

export default AuthLayout;
