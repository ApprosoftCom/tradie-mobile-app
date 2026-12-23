import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';

const FloatingLabelInput = ({ label }) => {
    const [text, setText] = useState('');

    return (
        <View style={styles.container}>
            {text ?
                <Text style={[styles.label, text ? styles.labelActive : null]}>
                    {label}
                </Text>
                : ''
            }
            <TextInput
                style={styles.input}
                value={text}
                onChangeText={setText}
                placeholder={label}
                placeholderTextColor="#6C7072"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 16,
    },
    label: {
        position: 'absolute',
        left: 12,
        top: 12,
        fontSize: 16,
        color: '#6C7072',
    },
    labelActive: {
        top: -12,
        fontSize: 12,
        color: 'blue',
    },
    input: {
        borderBottomWidth: 1,
        borderBottomColor: 'black',
        fontSize: 18,
        paddingVertical: 8,
        paddingLeft: 12,
    },
});
export default function App() {
    return (
        <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 16 }}>
            <FloatingLabelInput label="Enter text" />
        </View>
    );
}