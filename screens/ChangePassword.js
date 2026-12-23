import {
    View, Text, TextInput,
    TouchableOpacity, ToastAndroid, ScrollView, StatusBar, StyleSheet, ActivityIndicator, SafeAreaView
} from 'react-native'
import React, { useState } from 'react'
import { resetPassword } from '../../redux/actions/userAction'
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { stateUserData } from '../../redux/reducers/userReducer';
import Toast from 'react-native-toast-message'

const ChangePassowrd = () => {

    const navigation = useNavigation()
    const userData = useSelector(stateUserData)

    const [currentPassword, setCurrentPassword] = useState('')
    const [password, setPassword] = useState('')
    const [reTypePassword, setReTypePassword] = useState('')
    const [loading, setLoading] = useState(false)

    const passwordRegex = /^.{8,}$/;
    const submitHandler = async () => {
        if (reTypePassword === '' || password === '' || currentPassword === '') {
            Toast.show({
                type: 'success',
                text1: 'Please complete the required fields!',
                position: 'bottom'
            });
            //ToastAndroid.show('Please complete the required fields!', ToastAndroid.LONG)
        } else if (!passwordRegex.test(password)) {
            Toast.show({
                type: 'success',
                text1: 'Your new password must contain at least 8 characters.',
                position: 'bottom'
            });
            //ToastAndroid.show('Your new password must contain at least 8 characters.', ToastAndroid.LONG)
        } else if (reTypePassword !== password) {
            Toast.show({
                type: 'success',
                text1: 'Passwords not matched!',
                position: 'bottom'
            });
            //ToastAndroid.show('Passwords not matched!', ToastAndroid.LONG)
        } else {
            setLoading(true)
            await resetPassword(password, userData.sessionUser.email, 'profilechange', currentPassword)
                .then(res => {
                    if (res.data.status === 200) {
                        Toast.show({
                            type: 'success',
                            text1: res.data.message,
                            position: 'bottom'
                        });
                        //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                        setLoading(false)
                        navigation.navigate('Profile')
                    } else {
                        setLoading(false)
                        Toast.show({
                            type: 'success',
                            text1: res.data.message,
                            position: 'bottom'
                        });
                        //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                    }
                })
        }
    }

    const isFormValid = () => {
        return currentPassword !== '' && password !== '' && reTypePassword !== ''
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.mainContainer}>
                    <View style={styles.header}>
                        <Text style={styles.headerText}>Change password</Text>
                    </View>
                    <View style={styles.inputMainContainer}>
                        <View>
                            {currentPassword ?
                                <Text style={[styles.label, currentPassword ? styles.labelActive : null]}>
                                    Current Password
                                </Text>
                                : ''
                            }
                            <TextInput
                                placeholder='Current password'
                                style={[styles.inputContainer, currentPassword ? styles.inputWithValue : null]}
                                secureTextEntry={true}
                                onChangeText={(text) => setCurrentPassword(text)}
                                value={currentPassword}
                                placeholderTextColor='#6C7072'
                            />
                        </View>
                        <View>
                            {password ?
                                <Text style={[styles.label, password ? styles.labelActive : null]}>
                                    New password
                                </Text>
                                : ''
                            }
                            <TextInput
                                placeholder='New password'
                                style={[styles.inputContainer, password ? styles.inputWithValue : null]}
                                secureTextEntry={true}
                                onChangeText={(text) => setPassword(text)}
                                value={password}
                                placeholderTextColor='#6C7072'
                            />
                        </View>
                        <View>
                            {reTypePassword ?
                                <Text style={[styles.label, reTypePassword ? styles.labelActive : null]}>
                                    Re-type new password
                                </Text>
                                : ''
                            }
                            <TextInput
                                placeholder='Re-type new password'
                                style={[styles.inputContainer, reTypePassword ? styles.inputWithValue : null]}
                                secureTextEntry={true}
                                onChangeText={(text) => setReTypePassword(text)}
                                value={reTypePassword}
                                placeholderTextColor='#6C7072'
                            />
                        </View>
                        <TouchableOpacity>
                            <Text style={styles.msg}>Choose a strong password!</Text>
                        </TouchableOpacity>
                    </View>

                    <View>
                        <TouchableOpacity
                            onPress={submitHandler}
                            style={[styles.loginContainer, { backgroundColor: isFormValid() ? '#6B4EFF' : 'lightgray' }]}
                            disabled={!isFormValid()}
                        >
                            {loading ?
                                <ActivityIndicator size="small" color={"white"} />
                                :
                                <Text style={{ color: 'white', fontSize: 16 }}>Update</Text>
                            }
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => navigation.goBack()}
                            style={styles.haveAccount}>
                            <Text style={styles.haveAccountText}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>


    )
}


const styles = StyleSheet.create({
    mainContainer: {
        paddingHorizontal: 25,
        position: 'relative',
        flex: 1,
        backgroundColor: 'white'
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20
    },
    headerText: {
        fontSize: 24,
        fontStyle: 'normal',
        fontWeight: '700',
        color: 'black'
    },
    inputContainer: {
        width: '100%',
        height: 52,
        borderColor: '#D0D3D4',
        borderWidth: 1,
        paddingHorizontal: 8,
        marginVertical: 8,
        borderRadius: 6,
        color: 'black'
    },
    loginContainer: {
        width: '100%',
        borderRadius: 100,
        alignItems: 'center',
        padding: 10,
        marginTop: 20,
        marginBottom: 4
    },
    arrowBack: {
        fontSize: 22,
        color: 'black',
    },
    pageTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'black'
    },
    pageDesc: {
        marginBottom: 15,
        color: '#6C7072'
    },
    inputMainContainer: {
        flex: 1
    },
    forget: {
        color: '#6C7072',
        fontSize: 12,
        fontStyle: 'normal',
        fontWeight: '400',
        lineHeight: 16
    },
    link: {
        color: '#6B4EFF'
    },
    haveAccount: {
        width: '100%',
        alignItems: 'center',
        paddingVertical: 12
    },
    haveAccountText: {
        fontSize: 16,
        color: 'black'
    },
    msg: {
        color: '#6C7072'
    },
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
        color: '#72777A',
    },
    inputWithValue: {
        paddingTop: 20, // Adjust the value as needed
    },
})

export default ChangePassowrd