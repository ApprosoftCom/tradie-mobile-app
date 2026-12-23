import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, Text, Image } from 'react-native';
import PhoneInput from 'react-native-phone-number-input';

const PhoneNumberValidation = ({ phone }) => {

    const [phoneNumber, setPhoneNumber] = useState('');

    const handlePhoneNumberChange = (value) => {
        phone(value)
    };

    return (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{
                borderTopWidth: 1,
                borderBottomWidth: 1,
                borderLeftWidth: 1,
                borderColor: '#D0D3D4',
                height: 58,
                alignItems: 'center',
                flexDirection: 'row',
                width: '14%',
                // width: 50,
                justifyContent: 'center',
                borderTopLeftRadius: 6,
                borderBottomLeftRadius: 6
            }}
            >
                <View>
                    <Image style={{
                        width: 30,
                        height: 18
                    }} source={require('../assets/images/icons/engflag1.png')} />
                </View>
            </View>
            <PhoneInput
                containerStyle={{
                    width: '86%',
                    height: 58,
                    borderWidth: 1,
                    marginVertical: 10,
                    borderColor: '#D0D3D4',
                    paddingRight: 1,
                    borderTopRightRadius: 4,
                    borderBottomRightRadius: 4,
                    paddingBottom: 1,
                }}
                textInputStyle={{
                    padding: 0,
                    color: 'black',
                    height: 40,
                    marginTop: 2
                }}
                codeTextStyle={{
                    color: 'black',
                }}
                textInputProps={{
                    placeholderTextColor: '#6C7072', // Set the desired placeholder color here

                }}
                placeholderTextColor='red'
                placeholder='Phone number'
                defaultValue={phoneNumber}
                defaultCode="GB"
                layout="first"
                onChangeText={handlePhoneNumberChange}
                countryPickerButtonStyle={{
                    display: 'none',
                }}
            />
        </View>
    );
};





export default PhoneNumberValidation;










