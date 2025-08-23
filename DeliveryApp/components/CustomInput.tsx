import { Text, TextInput, View } from "react-native";
import { CustomInputProps } from "../type";
import { CustomButtonProps } from "../type";
import { useState } from "react";
import cn from 'clsx'

function CustomInput({placeholder, value, onChangeText, label, secureTextEntry = false, keyboardType = "default"} : CustomInputProps) {
    const [isFocused, setIsFocused] = useState(false)
    return (
        <View className="w-full">
            <TextInput
            autoCapitalize="none"
            autoCorrect={false}
            value={value}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry}
            onFocus={()=>{setIsFocused(true)}}
            onBlur={()=>{setIsFocused(false)}}
            placeholder={placeholder}
            placeholderTextColor="#888"
            className={cn('input', isFocused ? 'border-primary': 'border-gray-300')}
            />
        </View>
    );
}

export default CustomInput;