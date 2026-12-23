import {
    View, Text, TextInput,
    TouchableOpacity, ToastAndroid, ScrollView, StatusBar, StyleSheet, ActivityIndicator
} from 'react-native'
import React, { useState } from 'react'
import { continueDisabledPayment } from '../../redux/actions/userAction';
import { stateUserData, userLoginSuccess } from '../../redux/reducers/userReducer';
import { workPostedSuccess } from '../../redux/reducers/workReducer';
import { notificationCounterDataRequest } from '../../redux/reducers/workReducer';
import store from '../../redux/store';
import Ionic from 'react-native-vector-icons/Ionicons';
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message'


const DisabledDirectPaymentDone = ({ route, navigation }) => {

    const userData = useSelector(stateUserData)

    const params = route?.params

    const [name, setName] = useState(route.params ? params.name : '')
    const [card, setCard] = useState(route.params ? params.card : '')
    const [expYear, setExpYear] = useState(route.params ? params.expYear : '')
    const [expMonth, setExpMonth] = useState(route.params ? params.expMonth : '')

    const [existingLoading, setExistingLoading] = useState(false)

    const existingCard = async () => {
        setExistingLoading(true)
        await continueDisabledPayment(userData.sessionUser.id, params.cardElementId)
            .then(res => {
                if (!res.data.error && res.data.status === 200) {
                    Toast.show({
                        type: 'success',
                        text1: res.data.message,
                        position: 'bottom'
                    });
                    //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                    setExistingLoading(false)
                    store.dispatch(userLoginSuccess({
                        sessionUser: res.data.user,
                        users: res.data.allUsers
                    }))
                    store.dispatch(workPostedSuccess(res.data.sessionUserWorkData))
                    store.dispatch(notificationCounterDataRequest(res.data.notificationCounterData))
                    navigation.navigate('Home2')
                } else {
                    setExistingLoading(false)
                    Toast.show({
                        type: 'success',
                        text1: res.data.error,
                        position: 'bottom'
                    });
                    //ToastAndroid.show(res.data.error, ToastAndroid.LONG)
                }
            })
    }

    return (
        <>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.mainContainer}>
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <Ionic name='chevron-back-outline' style={styles.icon} />
                        </TouchableOpacity>
                        <View>
                            <Text style={{
                                fontSize: 18,
                                fontStyle: 'normal',
                                fontWeight: 400,
                                lineHeight: 18,
                                color: 'black'
                            }}>Payment Details</Text>
                        </View>
                        <View>
                            <TouchableOpacity>
                                <Text style={{ color: 'white' }}>bye</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={{ marginVertical: 10, marginBottom: 30 }}>
                        <Text style={{ fontSize: 32, fontWeight: "800", color: 'black' }}>PremiumPlan</Text>
                        <Text style={{ color: '#6B4EFF', fontSize: 16, fontWeight: '500' }}>£19.99/month</Text>
                    </View>
                    <View style={styles.inputMainContainer}>
                        <TextInput
                            placeholder='Name on card'
                            style={styles.inputContainer}
                            value={name}
                            placeholderTextColor='#6C7072'
                            editable={false}
                        />
                        <TextInput
                            placeholder='Card'
                            style={styles.inputContainer}
                            value={`${name} **** **** **** ${card}`}
                            placeholderTextColor='#6C7072'
                            editable={false}
                        />
                        <TextInput
                            placeholder='Expiry'
                            style={styles.inputContainer}
                            value={`${expMonth} / ${expYear}`}
                            placeholderTextColor='#6C7072'
                            editable={false}
                        />
                    </View>

                    <View>
                        <TouchableOpacity
                            onPress={existingCard}
                            style={[styles.loginContainer, { backgroundColor: '#6B4EFF', marginBottom: 30 }]}
                        >
                            {existingLoading ?
                                <ActivityIndicator style={{ paddingTop: 10 }} size="small" color="white" />
                                :
                                <Text style={{ color: 'white', fontSize: 16 }}>Pay £19.99</Text>
                            }
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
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
    header: {
        backgroundColor: 'white',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 20,
        paddingBottom: 10
    },
    // header: {
    //     flexDirection: 'row',
    //     alignItems: 'center',
    //     marginVertical: 20
    // },
    headerText: {
        fontSize: 24,
        fontStyle: 'normal',
        fontWeight: '700',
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
        color: '#6B4EFF'
    },
    msg: {
        color: '#6C7072'
    },
    icon: {
        fontSize: 22,
        color: 'black',
        backgroundColor: 'white'
    },
})

export default DisabledDirectPaymentDone