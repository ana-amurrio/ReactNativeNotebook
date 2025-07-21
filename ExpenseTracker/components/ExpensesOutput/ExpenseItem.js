import { Text, View, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
function ExpenseItem({description, date, amount, id}) {
    const navigation = useNavigation();
    function expensePressHandler(){
        navigation.navigate("ManageExpenses", {expenseId: id});
    }
    return (
        <Pressable onPress={expensePressHandler} style={({pressed}) => pressed && styles.pressed}>
            <View style={styles.container}>
                <View style={styles.description}>
                    <Text style={styles.text}>{description}</Text>
                    <Text style={styles.text}>{date.toLocaleDateString()}</Text>
                </View>
                <View style={styles.price}>
                    <Text style={styles.amount}>{amount}</Text>
                </View>
            </View>
        </Pressable>
    );
}
export default ExpenseItem;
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
    }, 
    amount: {
    color: '#3e04c3',
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.75
  }

})