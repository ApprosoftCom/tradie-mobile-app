import {
    View, Text,
    TouchableOpacity, ToastAndroid, ScrollView, StatusBar, StyleSheet, ActivityIndicator
} from 'react-native'
import React, { useState } from 'react'
import Ionic from 'react-native-vector-icons/Ionicons'
import { forgetPassword } from '../../redux/actions/userAction'
import { userVerifyCodeRequest } from '../../redux/reducers/userReducer'
import store from '../../redux/store'
import SignUpComponent from '../components/SignUpComponent'
import { SafeAreaView } from 'react-native-safe-area-context'
import Toast from 'react-native-toast-message'

const ForgetPassowrd = ({ navigation }) => {

    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)

    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i
    const submitHandler = async () => {
        if (email === '') {
            Toast.show({
                type: 'success',
                text1: 'Please complete the email address field.',
                position: 'bottom'
            });
            //ToastAndroid.show('Please complete the email address field.', ToastAndroid.LONG)
        } else if (!emailRegex.test(email)) {
            Toast.show({
                type: 'success',
                text1: 'Please enter a valid email address.',
                position: 'bottom'
            });
            //ToastAndroid.show('Please enter a valid email address.', ToastAndroid.LONG)
        } else {
            setLoading(true)
            await forgetPassword(email)
                .then(res => {
                    if (res.data.status === 200) {
                        setLoading(false)
                        Toast.show({
                            type: 'success',
                            text1: res.data.message,
                            position: 'bottom'
                        });
                        //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                        store.dispatch(userVerifyCodeRequest(res.data.code))
                        navigation.push('Authentication', {
                            param: 'forgetPassword',
                            userEmail: email
                        })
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

    return (
        <>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
            >
                <SafeAreaView style={styles.mainContainer}>
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <Ionic name='chevron-back-outline'
                                style={styles.arrowBack} />
                        </TouchableOpacity>
                        <Text style={styles.headerText}>Forgot Password</Text>
                        <View></View>
                    </View>
                    <View style={styles.inputMainContainer}>

                        <SignUpComponent label='Email' value={email} onChange={(text) => setEmail(text)} />

                        <TouchableOpacity>
                            <Text style={styles.msg}>You will receive a verification email to reset your password.</Text>
                        </TouchableOpacity>

                    </View>

                    <View>
                        <TouchableOpacity
                            onPress={submitHandler}
                            style={styles.loginContainer}>
                            {loading ?
                                <ActivityIndicator color='white' size='small' /> :
                                <Text style={{ color: 'white' }}>Send</Text>
                            }
                        </TouchableOpacity>
                        <View style={styles.haveAccount}>
                            <Text style={styles.haveAccountText}>Have an account?
                                <Text style={styles.link} onPress={() => navigation.push('Login')}> Login</Text>
                            </Text>
                        </View>
                    </View>
                </SafeAreaView>
            </ScrollView>
        </>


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
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 20
    },
    headerText: {
        fontSize: 18,
        fontStyle: 'normal',
        fontWeight: '400',
        lineHeight: 18,
        color: 'black'
    },
    inputContainer: {
        width: '100%',
        height: 45,
        borderColor: '#D0D3D4',
        borderWidth: 1,
        paddingHorizontal: 8,
        marginVertical: 8,
        borderRadius: 6,
        color: 'black'
    },
    loginContainer: {
        width: '100%',
        backgroundColor: '#6B4EFF',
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
        color: 'black'
    },
    msg: {
        color: '#6C7072'
    }
})

export default ForgetPassowrd