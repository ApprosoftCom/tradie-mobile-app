import React, { useState } from "react";
import {
    StyleSheet, Text, View, StatusBar, TouchableOpacity,
    ToastAndroid, ActivityIndicator, Alert
} from "react-native";
import {
    CodeField,
    Cursor,
    useBlurOnFulfill,
    useClearByFocusCell
} from "react-native-confirmation-code-field";
import Ionic from 'react-native-vector-icons/Ionicons';
import { stateUserData } from '../../redux/reducers/userReducer'
import { useSelector } from "react-redux";
import { sendVerifyEmail } from "../../redux/actions/userAction";
import store from "../../redux/store";
import { userVerifyCodeRequest } from "../../redux/reducers/userReducer";
import { removePaymentIntentUserExistRequest } from "../../redux/reducers/userReducer";
import { SafeAreaView } from "react-native-safe-area-context";
import UniversalModal from "../components/UniversalModal";
import Toast from 'react-native-toast-message'

const CELL_COUNT = 4;

const Authentication = ({ navigation, route }) => {

    const params = route.params
    const [isVisible, setIsVisible] = useState(false)
    const [serDataForDirectPayment, setUserDataForDirectPayment] = useState('')

    const getUserStateData = useSelector(stateUserData)
    const [loading, setLoading] = useState(false)

    const [value, setValue] = React.useState("");
    const [isFull, setIsFull] = React.useState(false);
    const ref = useBlurOnFulfill({ value });
    const [props, getCellOnLayoutHandler] = useClearByFocusCell({
        value,
        setValue,
    });

    const handleFulfill = (code) => {
        if (code.length === CELL_COUNT) {
            setIsFull(true);
        }
    };

    const hangleForward = () => {
        if (isFull) {
            if (value === getUserStateData.verifyCode) {
                if (params.param === 'signUp') {
                    if (getUserStateData.user.motive) {
                        handleYesPress()
                    } else {
                        handleNoPress()
                    }

                } else {
                    navigation.push('ResetPassowrd', {
                        userEmail: params.userEmail
                    })
                }
            } else {
                Toast.show({
                    type: 'success',
                    text1: 'Email verification code is Incorrect, please try again!',
                    position: 'bottom'
                });
                //ToastAndroid.show('Email verification code is Incorrect, please try again!', ToastAndroid.LONG)
            }

        }
    }

    const resendEmail = async () => {
        await sendVerifyEmail(getUserStateData.user.email ? getUserStateData.user.email : params.userEmail, params.userEmail ? 'forget' : null)
            .then(res => {
                if (res.data.status === 200) {
                    store.dispatch(userVerifyCodeRequest(res.data.code))
                    Toast.show({
                        type: 'success',
                        text1: 'Your verification email has been sent.',
                        position: 'bottom'
                    });
                    //ToastAndroid.show('Your verification email has been sent.', ToastAndroid.LONG)
                } else {
                    Toast.show({
                        type: 'success',
                        text1: res.data.error,
                        position: 'bottom'
                    });
                    //ToastAndroid.show(res.data.error, ToastAndroid.LONG)
                }
            })
    }

    const handleYesPress = () => {
        navigation.push('Profession', {
            flag: 'Register'
        })
    };

    const handleNoPress = () => {
        setIsVisible(true)
        const userData = {
            firstName: getUserStateData.user.firstName,
            lastName: getUserStateData.user.lastName,
            email: getUserStateData.user.email,
            phone: getUserStateData.user.phone,
            password: getUserStateData.user.password,
            profession: '',
            location: '',
            qualification: '',
            hourlyRate: '',
            dayRate: '',
            motive: getUserStateData.user.motive,
        }
        setUserDataForDirectPayment(userData)
        // navigation.push('Profession', {
        //     flag: 'Register'
        // })
    };

    const goBackToSignUpPage = () => {
        store.dispatch(removePaymentIntentUserExistRequest())
        navigation.goBack()
    }


    // Secret Code
    const handleSecretCodeYesPress = () => {
        setIsVisible(false)
        navigation.push('SecretCode', {
            userData: serDataForDirectPayment
        })
    }

    const handleSecretCodeNoPress = () => {
        Alert.alert('Please contact to support@tradieapp.co.uk')
        setIsVisible(false)
        // setIsVisible(false)
        // if (Object.keys(getUserStateData.paymentIntentUserExist).length > 0) {
        //     setIsVisiblePayment(true)
        // } else {
        //     navigation.push('StripePayment', {
        //         userData: serDataForDirectPayment,
        //     })
        // }
    }

    return (
        <>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            {isVisible ?
                <UniversalModal
                    isVisible={isVisible}
                    message={'Do you have your supplier code?'}
                    handleNoPress={handleSecretCodeNoPress}
                    handleYesPress={handleSecretCodeYesPress}
                    loading={loading}
                    action={'Question'}
                />
                : ''}
            <SafeAreaView style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={goBackToSignUpPage}>
                        <Ionic name='chevron-back-outline' style={styles.icon} />
                    </TouchableOpacity>
                </View>
                <View style={styles.content}>
                    <Text style={styles.heading}>Authentication</Text>
                    <Text style={styles.desc}>Enter the 4-digit verification code.</Text>
                    <Text style={{ color: '#6C7072' }}>(Please check your junk folder)</Text>
                </View>
                {/* <CodeField
                    ref={ref}
                    {...props}
                    value={value}
                    onChangeText={(code) => {
                        setValue(code);
                        handleFulfill(code);
                    }}
                    cellCount={CELL_COUNT}
                    rootStyle={styles.codeFiledRoot}
                    keyboardType="number-pad"
                    textContentType="oneTimeCode"
                    renderCell={({ index, symbol, isFocused }) => (
                        <Text
                            key={index}
                            style={[
                                styles.cell,
                                isFocused && styles.focusCell,
                                isFull && styles.full,
                            ]}
                            onLayout={getCellOnLayoutHandler(index)}
                        >
                            {symbol || (isFocused ? <Cursor /> : null)}
                        </Text>
                    )}
                /> */}
                <CodeField
                    ref={ref}
                    {...props}
                    value={value}
                    onChangeText={(code) => {
                        setValue(code);
                        handleFulfill(code);
                    }}
                    cellCount={CELL_COUNT}
                    rootStyle={styles.codeFiledRoot}
                    keyboardType="number-pad"
                    textContentType="oneTimeCode"
                    renderCell={({ index, symbol, isFocused }) => (
                        <View
                            key={index}
                            style={[
                                styles.cell,
                                isFocused && styles.focusCell,
                                isFull && styles.full,
                            ]}
                            onLayout={getCellOnLayoutHandler(index)}
                        >
                            <Text style={styles.cellText}>{symbol || (isFocused ? <Cursor /> : null)}</Text>
                        </View>
                    )}
                />
                <View style={{ position: 'relative', flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <View style={{
                        position: 'absolute',
                        width: '100%',
                        top: 60
                    }}>
                        <TouchableOpacity
                            disabled={!isFull}
                            onPress={hangleForward}
                            style={{
                                backgroundColor: isFull ? '#6B4EFF' : 'lightgray',
                                borderRadius: 100,
                                padding: 10,
                            }}>
                            {loading ?
                                <ActivityIndicator size="small" color="white" />
                                :
                                <Text style={{ color: 'white', textAlign: 'center' }}>Continue</Text>
                            }
                        </TouchableOpacity>
                        <TouchableOpacity onPress={resendEmail}>
                            <Text style={{ textAlign: 'center', marginTop: 10, fontSize: 16, color: '#6B4EFF' }}>Resend code</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>
        </>
    );
};

const styles = StyleSheet.create({
    codeFiledRoot: {
        paddingHorizontal: 30,
    },
    cell: {
        width: 50,
        height: 50,
        lineHeight: 48,
        borderWidth: 2,
        borderColor: "#6C7072", // Change border color to a visible color
        textAlign: "center",
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center'
    },
    cellText: {
        color: '#6C7072', // Adjust cell text color if needed
        fontSize: 24
    },
    focusCell: {
        borderColor: "#6B4EFF",
    },
    full: {
        borderColor: '#6B4EFF', // Change to desired color when the cell is filled
    },
    // codeFiledRoot: { paddingHorizontal: 30 },
    // cell: {
    //     width: 50,
    //     height: 50,
    //     lineHeight: 48,
    //     fontSize: 24,
    //     borderWidth: 2,
    //     borderColor: "#E3E5E5",
    //     textAlign: "center",
    //     borderRadius: 100,
    //     color: '#6C7072'
    // },
    // focusCell: {
    //     borderColor: "#6B4EFF",
    // },
    container: {
        flex: 1,
        backgroundColor: 'white',
        paddingHorizontal: 20, // Adjust as needed
    },
    header: {
        paddingTop: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    icon: {
        fontSize: 22,
        color: 'black',
        backgroundColor: 'white'
    },
    changeNumberText: {
        color: '#6B4EFF',
        fontSize: 17,
    },
    content: {
        marginTop: 10,
        marginBottom: 40
    },
    heading: {
        fontSize: 30,
        color: 'black',
        fontWeight: 'bold'
    },
    desc: {
        color: '#6C7072',
        fontSize: 16
    }
});

export default Authentication;
