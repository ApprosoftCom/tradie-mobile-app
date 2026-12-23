import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';

export default SignUpComponent = ({ label, value, onChange, editable }) => {

    return (
        <View>
            {value ?
                <Text style={[styles.label, value ? styles.labelActive : null]}>
                    {label}
                </Text>
                : ''
            }
            <TextInput
                style={[styles.input(editable), value ? styles.inputWithValue : null]}
                value={value}
                onChangeText={(text) => onChange(text)}
                placeholder={label}
                secureTextEntry={label === 'Password' || label === 'New Password' || label === 'Re-type new password' || label === 'Confirm Password' ? true : false}
                placeholderTextColor="#6C7072"
                editable={editable && editable > 0 ? false : true}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    label: {
        position: 'absolute',
        left: 12,
        top: 12,
        fontSize: 12,
        color: '#6C7072',
    },
    labelActive: {
        top: 10,
        fontSize: 12,
        left: 8,
        color: '#6C7072',
    },
    input: (editable) => ({
        width: '100%',
        height: editable ? 53 : 52,
        borderColor: '#D0D3D4',
        borderWidth: 1,
        paddingHorizontal: 8,
        marginVertical: 8,
        borderRadius: 6,
        color: 'black',
        fontSize: 16
    }),
    inputWithValue: {
        paddingTop: 20, // Adjust the value as needed
    },
});
