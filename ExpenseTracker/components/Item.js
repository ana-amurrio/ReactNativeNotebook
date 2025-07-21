import { Text, View, StyleSheet } from 'react-native';
function Item({title, date, price}){
    return <View style={styles.container}>
        <View style={styles.description}>
            <Text style={styles.text}>{title}</Text>
            <Text style={styles.text}>{date}</Text>
        </View>
        <View style={styles.price}>
            <Text>{price}</Text>
        </View>
    </View>
}
export default Item;
const styles = StyleSheet.create({
    container: {
        backgroundColor: '#3e04c3',
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 10,
        borderRadius: 10,
        margin: 10
    },
    price: {
        justifyContent: 'center',
        alignItems: 'center',
        color: '#5721d4',
        backgroundColor: 'white',
        borderRadius: 10,
        paddingHorizontal: 20,
        paddingVertical: 15
    },
    text: {
        color:'#a281f0'
    },
    description: {
        justifyContent: 'center',
    }
})