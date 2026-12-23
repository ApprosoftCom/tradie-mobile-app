import { StripeProvider, usePaymentSheet } from '@stripe/stripe-react-native';
import { useState, useEffect } from 'react';
import {
    Text, View, TouchableOpacity, Alert, ActivityIndicator,
    ToastAndroid, StatusBar, StyleSheet
} from 'react-native';
import { PUBLISHABLE_KEY } from '../../redux/stripe/Constant';
import { useNavigation } from '@react-navigation/native';
import { ACTIONURL } from '../../redux/APIURLS/apiurls';
import SignUpComponent from '../components/SignUpComponent';
import Ionic from 'react-native-vector-icons/Ionicons';
import { useSelector } from 'react-redux';
import { createNewDisabledPayment } from '../../redux/actions/userAction';
import { stateUserData, userLoginSuccess } from '../../redux/reducers/userReducer';
import { workPostedSuccess } from '../../redux/reducers/workReducer';
import { notificationCounterDataRequest } from '../../redux/reducers/workReducer';
import store from '../../redux/store';
import Toast from 'react-native-toast-message'


const DisabledCreateNewStripePayments = () => {

    const sessionUserData = useSelector(stateUserData)
    const userData = sessionUserData.sessionUser

    const navigation = useNavigation()

    const [ready, setReady] = useState(false);
    const { initPaymentSheet, presentPaymentSheet } = usePaymentSheet();
    const [intent, setIntent] = useState();
    const [customer, setCustomer] = useState()
    const [paymentIntentId, setPaymentIntentId] = useState()

    useEffect(() => {
        initializePaymentSheet();
    }, []);

    const initializePaymentSheet = async () => {
        const {
            paymentIntentId,
            paymentIntent,
            ephemeralKey,
            customer,
        } = await fetchPaymentSheetParams();

        const { error } = await initPaymentSheet({
            merchantDisplayName: "Production",
            customerId: customer,
            customerEphemeralKeySecret: ephemeralKey,
            paymentIntentClientSecret: paymentIntent,
            paymentIntentId: paymentIntentId,
            allowsDelayedPaymentMethods: true,
        });

        if (error) {
            Alert.alert(`Error code: ${error}`, error.code);
        } else {
            setReady(true);
        }
    };

    const fetchPaymentSheetParams = async () => {
        const response = await fetch(`${ACTIONURL}/payment-sheet`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email: userData.email, firstname: userData.firstname, lastname: userData.lastname })
        });

        const { paymentIntentId, paymentIntent, ephemeralKey, customer } = await response.json();
        setCustomer(customer)
        setPaymentIntentId(paymentIntentId)
        setIntent(paymentIntent);
        return {
            paymentIntentId,
            paymentIntent,
            ephemeralKey,
            customer,
        };
    };

    const buy = async () => {
        try {
            if (!ready) {
                // Payment sheet is not ready, don't proceed
                return;
            }

            const { error } = await presentPaymentSheet();
            if (error) {
                Alert.alert(`Error code: ${error.code}`, error.message);
            } else {
                Alert.alert('Success', 'Your payment has been confirmed.');
                const response = await fetch(`${ACTIONURL}/paymentMethod`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ paymentIntentId: paymentIntentId, customer: customer }),
                })
                await response.json()
                    .then(res => {
                        if (res.paymentMethodID) {
                            callToMove(res.paymentMethodID, paymentIntentId, customer, res.brand, res.last4, res.expMonth, res.expYear)
                        }
                    })
            }
        } catch (error) {
            console.error('Payment Sheet Error:', error);
        }
    };


    const callToMove = async (paymentMethodID, paymentIntentId, customer, brand, last4, expMonth, expYear) => {
        await createNewDisabledPayment(paymentMethodID, paymentIntentId, customer, brand, last4, expMonth, expYear, userData)
            .then(res => {
                if (res.data.status === 200) {
                    console.log(res.data.last4, 'last4')
                    Toast.show({
                        type: 'success',
                        text1: res.data.message,
                        position: 'bottom'
                    });
                    //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                    store.dispatch(userLoginSuccess({
                        sessionUser: res.data.user,
                        users: res.data.allUsers
                    }))
                    store.dispatch(workPostedSuccess(res.data.sessionUserWorkData))
                    store.dispatch(notificationCounterDataRequest(res.data.notificationCounterData))
                    navigation.navigate('Home')
                } else {
                    console.log(res.data.error)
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
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionic size={20} name='chevron-back-outline' style={styles.icon} />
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
            <View style={{ flex: 1, paddingHorizontal: 20, backgroundColor: 'white' }}>
                <View style={{ flex: 1, flexDirection: 'column' }}>
                    <View style={{ marginVertical: 10, marginBottom: 30 }}>
                        <Text style={{ fontSize: 32, fontWeight: "800", color: 'black' }}>PremiumPlan</Text>
                        <Text style={{ color: '#6B4EFF', fontSize: 16, fontWeight: '500' }}>£19.99/month</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                        <SignUpComponent editable={1} label='First name' value={userData.firstname} />
                        <SignUpComponent editable={1} label='Last name' value={userData.lastname} />
                        <SignUpComponent editable={1} label='Email' value={userData.email} />
                        <SignUpComponent editable={1} label='Phone' value={`${userData.phone}`} />
                    </View>
                    <View style={{ marginBottom: 20 }}>
                        <StripeProvider
                            publishableKey={PUBLISHABLE_KEY}
                        >
                            {ready ? (
                                <TouchableOpacity style={styles.signupContainer} onPress={buy} disabled={!ready}>
                                    <Text style={{ color: 'white' }}>Pay £19.99</Text>
                                </TouchableOpacity>
                            ) : (
                                <ActivityIndicator style={{ paddingTop: 10 }} size="small" color="#0000ff" />
                            )}
                        </StripeProvider>
                    </View>
                </View>
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    header: {
        backgroundColor: 'white',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 20,
        paddingBottom: 10,
        paddingHorizontal: 20, // Adjust as needed
    },
    signupContainer: {
        width: '100%',
        borderRadius: 100,
        alignItems: 'center',
        padding: 12,
        marginVertical: 8,
        backgroundColor: '#6B4EFF'
    },
});

export default DisabledCreateNewStripePayments;