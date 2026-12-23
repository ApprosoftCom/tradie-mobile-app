import React, { useState, useEffect } from "react";
import {
    StyleSheet, Text, View, StatusBar, TouchableOpacity,
    ToastAndroid, ActivityIndicator, ScrollView, SafeAreaView
} from "react-native";
import Ionic from 'react-native-vector-icons/Ionicons';
import { userCardsData } from "../../redux/actions/userAction";
import { stateUserData } from "../../redux/reducers/userReducer";
import { useSelector } from "react-redux";
import Toast from 'react-native-toast-message'

const PaymentMethods = ({ navigation }) => {

    const [cardData, setCardData] = useState([])
    const userData = useSelector(stateUserData)
    const [loading, setLoading] = useState(false)


    useEffect(() => {
        getCardDataFun()
    }, [])

    const getCardDataFun = async () => {
        setLoading(true)
        await userCardsData(userData.sessionUser.id)
            .then(res => {
                if (!res.data.error && res.data.status === 200) {
                    setLoading(false)
                    setCardData(res.data.cardData)
                } else {
                    setLoading(false)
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
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            <View style={styles.container}>

                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                        <Ionic name='chevron-back-outline' style={styles.icon} />
                    </TouchableOpacity>
                    <View>
                        <Text style={{
                            fontSize: 18,
                            fontStyle: 'normal',
                            fontWeight: 400,
                            lineHeight: 18,
                            color: 'black'
                        }}>Payment method</Text>
                    </View>
                    <View>

                    </View>
                </View>
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {loading ?
                        <ActivityIndicator size="small" style={{
                            flexDirection: 'row',
                            justifyContent: 'center',
                            alignItems: 'center',
                            flex: 1
                        }} />
                        :
                        cardData.length > 0 ?
                            <View style={{
                                paddingHorizontal: 20,
                                marginTop: 15
                            }}>
                                {
                                    cardData.map((item, index) => {

                                        const filterData = JSON.parse(item.paymentdata)

                                        return (
                                            <View key={index}
                                                style={{
                                                    flexDirection: 'row',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center',
                                                    marginVertical: 10
                                                }}
                                            >
                                                <View>
                                                    <Text style={{
                                                        fontSize: 16,
                                                        fontStyle: 'normal',
                                                        fontWeight: '400',
                                                        lineHeight: 16,
                                                        color: 'black',
                                                        marginVertical: 5
                                                    }}>{userData.sessionUser.firstname}</Text>
                                                    <Text
                                                        style={{
                                                            fontSize: 14,
                                                            fontStyle: 'normal',
                                                            fontWeight: '400',
                                                            lineHeight: 16,
                                                            color: '#72777A'
                                                        }}
                                                    >{filterData.brand} **** **** **** {filterData.last4}</Text>
                                                </View>
                                                <TouchableOpacity
                                                    onPress={() => navigation.push('AddEditPaymentMethod', {
                                                        name: filterData.brand,
                                                        card: filterData.last4,
                                                        expYear: filterData.expYear,
                                                        expMonth: filterData.expMonth,
                                                        cardElementId: item.id
                                                    })
                                                    }
                                                    style={{
                                                        paddingVertical: 8,
                                                        paddingHorizontal: 16,
                                                        borderRadius: 50,
                                                        borderColor: '#6B4EFF',
                                                        borderWidth: 1
                                                    }}>
                                                    <Text style={{
                                                        fontSize: 16,
                                                        fontStyle: 'normal',
                                                        fontWeight: '500',
                                                        lineHeight: 16,
                                                        color: '#6B4EFF'
                                                    }}>Edit</Text>
                                                </TouchableOpacity>
                                            </View>
                                        )
                                    })
                                }
                            </View>
                            :
                            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={{ color: '#6C7072' }}>No Activity!</Text>
                            </View>
                    }
                </ScrollView>

            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 10,
        paddingBottom: 10,
        paddingHorizontal: 20
    },
    icon: {
        fontSize: 22,
        color: 'black',
        backgroundColor: 'white'
    },
});

export default PaymentMethods;
