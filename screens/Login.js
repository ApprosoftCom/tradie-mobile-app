import {
    View, Text,
    TouchableOpacity, ToastAndroid, ScrollView,
    StatusBar, StyleSheet, ActivityIndicator
} from 'react-native'
import React, { useState, useEffect } from 'react'
import Ionic from 'react-native-vector-icons/Ionicons'
import store from '../../redux/store'
import { userLoginSuccess, userPostAndUsersReportRequest } from '../../redux/reducers/userReducer'
import { login, afterCheckLogin, deleteAllSessions, sendToCheckAuthSanctum } from '../../redux/actions/userAction'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { notificationCounterDataRequest, workPostedSuccess, professionRequest } from '../../redux/reducers/workReducer'
import SignUpComponent from '../components/SignUpComponent'
import CheckBox from "@react-native-community/checkbox"
import UniversalModal from '../components/UniversalModal'
import { SafeAreaView } from 'react-native-safe-area-context'
import Toast from 'react-native-toast-message';

const Login = ({ navigation }) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [tokenImp, setTokenImp] = useState('')

    // Modal code
    const [isVisible, setIsVisible] = useState(false)

    const [rememberMe, setRememberMe] = useState(false);

    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

    const submitHandler = async () => {
        if (email === '' || password === '') {
            Toast.show({
                type: 'success',
                text1: 'Please complete the required fields!',
                position: 'bottom'
            });
            //ToastAndroid.show('Please complete the required fields!', ToastAndroid.LONG)
        } else if (!emailRegex.test(email)) {
            Toast.show({
                type: 'success',
                text1: 'Please enter a valid email address.',
                position: 'bottom'
            });
            // ToastAndroid.show('Please enter a valid email address.', ToastAndroid.LONG)
        } else {
            setLoading(true)
            await login(email, password)
                .then(res => {
                    if (res.data.status === 200 && res.data.allow === 1) {
                        store.dispatch(professionRequest(res.data.profession))
                        store.dispatch(userPostAndUsersReportRequest({
                            userReportPosts: res.data.userReportPosts,
                            userReportUsers: res.data.userReportUsers
                        }))
                        AsyncStorage.setItem('touchIdEmail', email); // Save email in AsyncStorage
                        AsyncStorage.setItem('touchIdPassword', password); // Save password in AsyncStorage
                        if (rememberMe) {
                            AsyncStorage.setItem('rememberMe', 'true');
                            AsyncStorage.setItem('email', email); // Save email in AsyncStorage
                            AsyncStorage.setItem('password', password); // Save password in AsyncStorage
                        } else {
                            AsyncStorage.removeItem('rememberMe');
                            AsyncStorage.removeItem('email');
                            AsyncStorage.removeItem('password');
                        }
                        AsyncStorage.setItem('token', JSON.stringify(res.data.token))
                            .then(() => {
                                Toast.show({
                                    type: 'success',
                                    text1: res.data.message,
                                    position: 'bottom'
                                });
                                //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                                setLoading(false)
                                store.dispatch(userLoginSuccess({
                                    sessionUser: res.data.user,
                                    users: res.data.allUsers,
                                    sessionUserProjectBoards: res.data.projectBoards
                                }))
                                store.dispatch(workPostedSuccess(res.data.sessionUserWorkData))
                                store.dispatch(notificationCounterDataRequest(res.data.notificationCounterData))
                            })
                            .catch((error) => {
                                console.error('Error saving user data:', error);
                            });
                    } else if (res.data.status === 200 && res.data.allow === 0) {
                        setTokenImp(res.data.rememberToken)
                        sendToCheckAuthSanctum(res.data.rememberToken)
                            .then(res => {
                                if (res.data.status === 200) {
                                    setLoading(false)
                                    setIsVisible(true)
                                } else {
                                    afterCheckLoginFun(email, password)
                                }
                            })
                    }
                    else {
                        setLoading(false)
                        console.log(res.data.message)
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

    const afterCheckLoginFun = (email, password) => {
        afterCheckLogin(email, password)
            .then(res => {
                store.dispatch(professionRequest(res.data.profession))
                store.dispatch(userPostAndUsersReportRequest({
                    userReportPosts: res.data.userReportPosts,
                    userReportUsers: res.data.userReportUsers
                }))
                AsyncStorage.setItem('touchIdEmail', email); // Save email in AsyncStorage
                AsyncStorage.setItem('touchIdPassword', password); // Save password in AsyncStorage
                if (rememberMe) {
                    AsyncStorage.setItem('rememberMe', 'true');
                    AsyncStorage.setItem('email', email); // Save email in AsyncStorage
                    AsyncStorage.setItem('password', password); // Save password in AsyncStorage
                } else {
                    AsyncStorage.removeItem('rememberMe');
                    AsyncStorage.removeItem('email');
                    AsyncStorage.removeItem('password');
                }
                AsyncStorage.setItem('token', JSON.stringify(res.data.token))
                    .then(() => {
                        Toast.show({
                            type: 'success',
                            text1: res.data.message,
                            position: 'bottom'
                        });
                        //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                        setLoading(false)
                        store.dispatch(userLoginSuccess({
                            sessionUser: res.data.user,
                            users: res.data.allUsers,
                            sessionUserProjectBoards: res.data.projectBoards
                        }))
                        store.dispatch(workPostedSuccess(res.data.sessionUserWorkData))
                        store.dispatch(notificationCounterDataRequest(res.data.notificationCounterData))
                    })
                    .catch((error) => {
                        console.error('Error saving user data:', error);
                    });
            })
    }

    const handleSecretCodeYesPress = () => {
        setLoading(true)
        setIsVisible(false);
        deleteAllSessions(tokenImp)
            .then(() => {
                afterCheckLoginFun(email, password);
            })
            .catch(error => {
                console.error('Error deleting sessions:', error);
            });
    };

    const handleSecretCodeNoPress = () => {
        setIsVisible(false)
    }

    const remembermeFun = async (item) => {
        setRememberMe(item)
    }


    useEffect(() => {
        // Check if rememberMe flag is stored in AsyncStorage
        const checkRememberMe = async () => {
            const rememberMeFlag = await AsyncStorage.getItem('rememberMe');
            if (rememberMeFlag === 'true') {
                setRememberMe(true);

                // If rememberMe flag is true, retrieve stored email and password from AsyncStorage
                const storedEmail = await AsyncStorage.getItem('email');
                const storedPassword = await AsyncStorage.getItem('password');

                if (storedEmail && storedPassword) {
                    setEmail(storedEmail);
                    setPassword(storedPassword);
                }
            }
        };

        checkRememberMe();
    }, []);

    return (
        <>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            {isVisible ?
                <UniversalModal
                    isVisible={isVisible}
                    message={'You are already logged into another device, would you like to continue?'}
                    handleNoPress={handleSecretCodeNoPress}
                    handleYesPress={handleSecretCodeYesPress}
                    loading={loading}
                    action={'Question'}
                />
                : ''}
            < ScrollView
                contentContainerStyle={{ flexGrow: 1 }
                }
                keyboardShouldPersistTaps="handled"
            >
                <SafeAreaView style={styles.mainContainer}>
                    <TouchableOpacity onPress={() => navigation.navigate("Welcome")}>
                        <Ionic name='chevron-back-outline'
                            style={styles.arrowBack} />
                    </TouchableOpacity>
                    <Text style={styles.pageTitle}>Welcome Back!</Text>
                    <Text style={styles.pageDesc}>Login to your account</Text>
                    <View style={styles.inputMainContainer}>

                        <SignUpComponent label='Email' value={email} onChange={(text) => setEmail(text)} />
                        <SignUpComponent label='Password' value={password} onChange={(text) => setPassword(text)} />

                        <TouchableOpacity style={{ paddingLeft: 8, paddingVertical: 5 }} onPress={() => navigation.push('ForgetPassowrd')}>
                            <Text style={styles.forget}>Forgot password?</Text>
                        </TouchableOpacity>

                        <View style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            marginTop: 5
                        }}
                        >
                            <CheckBox
                                style={{ width: 40 }}
                                value={rememberMe}
                                onValueChange={(item) => remembermeFun(item)}
                                tintColor='#6C7072'
                                onCheckColor='#6B4EFF'
                                onTintColor='#6B4EFF'
                                boxType='square'
                            />
                            <Text style={{ color: 'black', fontSize: 14 }}>Remember me</Text>
                        </View>

                        <TouchableOpacity
                            onPress={submitHandler}
                            style={styles.loginContainer}>

                            {loading ?
                                <ActivityIndicator color='white' size='small' />
                                :
                                <Text style={{ color: 'white' }}>Log In</Text>
                            }
                        </TouchableOpacity>
                    </View>

                    <View style={styles.haveAccount}>
                        <Text style={styles.haveAccountText}>Do not have an account??
                            <Text style={styles.link} onPress={() => navigation.push('SignUp')}> Create account</Text>
                        </Text>
                    </View>
                </SafeAreaView>
            </ScrollView >
        </>


    )
}


const styles = StyleSheet.create({
    mainContainer: {
        paddingHorizontal: 25,
        position: 'relative',
        flex: 1,
        alignItems: 'start',
        backgroundColor: 'white'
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
        paddingTop: 15,
        fontSize: 22,
        color: 'black',
        marginBottom: 10
    },
    pageTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'black'
    },
    pageDesc: {
        marginBottom: 15,
        color: '#6C7072',
        fontSize: 16
    },
    inputMainContainer: {
        width: '100%'
    },
    forget: {
        color: '#6B4EFF',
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
})

export default Login