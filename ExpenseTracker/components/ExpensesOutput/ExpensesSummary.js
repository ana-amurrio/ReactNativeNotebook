import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
function ExpensesSummary({ expenses, period }) {
    console.log("mesi "+expenses.description)
    const sum = expenses.reduce((sum, curr) => sum + curr.amount, 0);
    return (
        <View style={styles.container}>
            <Text style={styles.text}>{period}</Text>
            <Text style={styles.total}>${sum.toFixed(2)}</Text>
        </View>
    );
}
export default ExpensesSummary;
const styles = StyleSheet.create({
    container: {
        backgroundColor: '#e4d9fd',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 8,
        borderRadius: 6,
        margin: 10
    },
    text: {
        color: '#a281f0', 
        fontSize: 12
    },
    total: {
        color: '#5721d4',
        fontWeight: 'bold', 
        fontSize: 16
    }

})