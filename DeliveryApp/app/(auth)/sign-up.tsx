import { Link, router, useRouter } from 'expo-router';
import { View, Text, Pressable, Alert } from 'react-native';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { useState } from 'react';
import { createUser } from '../../lib/appwrite';

function SignUp() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [form, setFrom] = useState({name: "", email: "", password: ""})
    const {name, email, password} = form
    const submit = async () => {
        if (!name ||  !email || !password){
            return Alert.alert('Error', 'Enter a valid email and password')
        }
        setIsSubmitting(true)
        try{
            //call api
            await createUser({email, password, name})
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
                placeholder="Enter your full name" 
                value={form.name}
                onChangeText={(text) => setFrom((prev) => ({...prev, name: text}))}
                label="Full name" 
            />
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
                title='Sign Up'
                onPress={submit}
            />
            <View className='flex justify-center mt-5 flex-row gap-2'>
                <Text className='base-regular text-gray-100'>Already have an account?</Text>
                <Link href={"/sign-in"} className='base-bold text-primary'>Sign In</Link>
            </View>
        </View>
    );
}

export default SignUp ;  