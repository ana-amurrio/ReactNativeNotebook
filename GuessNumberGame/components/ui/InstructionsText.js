import { StyleSheet, Text } from "react-native";
import Colors from "../../constants/Colors";

function InstructionsText({children}){
    return <Text style={styles.instructionsText}>{children}</Text>;
}

export default InstructionsText;

const styles= StyleSheet.create({
    instructionsText:{
        fontFamily: 'open-sans',
        color:Colors.accent500,
        fontSize: 24,
        marginBottom: 12
    }
})