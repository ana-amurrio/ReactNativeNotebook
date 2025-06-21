import { StyleSheet, View, Text, Pressable } from 'react-native';
function GoalItem(props) {
    return (
        <Pressable onPress={() => props.onDelete(props.id)}>
            <View style={styles.goalItem}>
                <Text style={styles.goalText} >{props.text}</Text>
            </View>
        </Pressable>
    );
}
const styles = StyleSheet.create({
    goalItem: {
        backgroundColor: "#5e0acc",
        borderRadius: 6,
        padding: 8,
        margin: 8
    },
    goalText: {
        color: "white"
    }
})

export default GoalItem;