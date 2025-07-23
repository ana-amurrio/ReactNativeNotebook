import { StyleSheet, Text, TextInput, View } from 'react-native';
function Input({label, invalid, textInputConfig, style}){
    const inputStyles = [styles.input]

    if (textInputConfig && textInputConfig.multiline){
        inputStyles.push(styles.inputMultiLine)
    }
    if (invalid){
        inputStyles.push(styles.invalidInput)
    }
    return(
        <View style={[styles.inputContainer, style]}>
            <Text style={[styles.label, invalid && styles.invalidLabel]}>{label}</Text>
            <TextInput style={inputStyles} {...textInputConfig}/>
        </View>
    );
}
export default Input

const styles = StyleSheet.create({
    inputContainer: {
        marginHorizontal: 4,
        marginVertical: 16
    },
    label: {
        fontSize: 12,
        color: '#c6affc',
        marginBottom: 4
    },
    input: {
        backgroundColor: '#c6affc',
        padding: 6,
        borderRadius: 6
    },
    inputMultiLine: {
        minHeight: 100,
        textAlignVertical: 'top'
    },
    invalidLabel: {
        color: '#9b095c'
    },
    invalidInput: {
        backgroundColor: '#fcc4e4'
    }
})