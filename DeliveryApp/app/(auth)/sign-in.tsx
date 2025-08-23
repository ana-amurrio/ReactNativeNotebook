import { Link, router, useRouter } from 'expo-router';
import { View, Text, Pressable, Alert } from 'react-native';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { useState } from 'react';

function SignIn() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [form, setFrom] = useState({email: "", password: ""})
    const submit = async () => {
        if (!form.email || !form.password){
            return Alert.alert('Error', 'Enter a valid email and password')
        }
        setIsSubmitting(true)
        try{
            //call api
            Alert.alert('Success', 'User signed in successfully')
            router.replace('/')
        } catch (error){
            Alert.alert('Error', error) 
        } finally{
            setIsSubmitting(false)
        }
    }
    return (
        <View className='gap-10 bg-white rounded-lg p-5 mt-5'>



            <CustomInput
                placeholder="Enter your email" 
                value={form.email}
                onChangeText={(text) => setFrom((prev) => ({...prev, email: text}))}
                label="Email"
                keyboardType="email-address"
            />
            <CustomInput
                placeholder="Enter your password"
                value={form.password }
                onChangeText={(text) => setFrom((prev) => ({...prev, password: text}))}
                label="Password"
                secureTextEntry={true}
/>
             
            <CustomButton
                title='Sign In'
                onPress={submit}
            />
            <View className='flex justify-center mt-5 flex-row gap-2'>
                <Text className='base-regular text-gray-100'>Dont have an account?</Text>
                <Link href={"/sign-up"} className='base-bold text-primary'>Sign Up</Link>
            </View>
        </View>
    );
}

export default SignIn; 