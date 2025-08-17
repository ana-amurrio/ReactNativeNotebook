import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlatList } from 'react-native';
import { offers } from '../constants/index';
import './global.css';

export default function Index() {
    return (

        <SafeAreaView className='flex-1 bg-red-100'>
            <FlatList
                data={offers}
                renderItem={({ item, index }) => (
                    <View>
                        <Pressable className='bg-amber-600'>
                            <Text>{item.title}</Text>
                        </Pressable>
                    </View>
                )}
            />
        </SafeAreaView>
    )
}