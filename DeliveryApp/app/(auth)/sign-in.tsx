import { router } from 'expo-router';
import { View, Text, Pressable } from 'react-native';

function SignIn() {
    return (
        <View>
            <Text>Sign In</Text>
            <Pressable onPress={() => router.push("/sign-up")}>
                <Text> Sign Up </Text>
            </Pressable>
        </View>
    );
}

export default SignIn; 