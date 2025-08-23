import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { CustomButtonProps } from "../type";

import cn from 'clsx'

function CustomButton({onPress, title = "click me", style, leftIcon, textStyle, isLoading} : CustomButtonProps) {
    return (
       <TouchableOpacity className={cn('custom-btn', style)} onPress={onPress}>
        {leftIcon}
        <View className="flex-center flex-row">
            {isLoading ? (
                <ActivityIndicator size={"small"} color={"white"}/>
            ) : (
                <Text className={cn("text-white-100 paragraph-semi-bold", textStyle)}>
                    {title}
                </Text>
            )}
        </View>
       </TouchableOpacity>
    );
}

export default CustomButton;