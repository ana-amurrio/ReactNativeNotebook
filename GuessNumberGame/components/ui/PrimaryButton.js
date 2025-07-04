import { View, Text, StyleSheet, Pressable } from 'react-native'
import Colors from '../../constants/Colors'
function PrimaryButton({ children, onPress }) {
    // function pressHandler(){
    //     onPress();
    // }
    return (

        <View style={styles.outterButtonContainer}>
            <Pressable style={({ pressed }) => pressed ? [styles.innerButtonContainer, styles.pressed] : styles.innerButtonContainer} onPress={onPress}>
                <Text style={styles.buttonText}>{children}</Text>
            </Pressable>
        </View>

    );
}
export default PrimaryButton;

const styles = StyleSheet.create({
    outterButtonContainer: {
        borderRadius: 28,
        margin: 4,
        overflow: 'hidden'
    },
    innerButtonContainer: {
        backgroundColor: Colors.primary500,
        paddingVertical: 8,
        paddingHorizontal: 16,
        elevation: 2,

    },
    buttonText: {
        color: 'white',
        textAlign: 'center'
    },
    pressed: {
        opacity: 0.75
    }
})
