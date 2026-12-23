import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, StatusBar, TouchableOpacity, ActivityIndicator, ToastAndroid } from "react-native";
import Ionic from 'react-native-vector-icons/Ionicons';
import { useSelector } from "react-redux";
import { stateUserData } from "../../redux/reducers/userReducer";
import { userCardsData } from "../../redux/actions/userAction";
import Toast from 'react-native-toast-message'

const DisabledPaymentMethods = ({ navigation }) => {

    const userData = useSelector(stateUserData)
    const [cardData, setCardData] = useState([])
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
        <>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            <View style={styles.container}>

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
                        }}>Payment method</Text>
                    </View>
                    <Text></Text>
                </View>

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
                                cardData?.map((item, index) => {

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
                                                >{filterData.brand} **** **** **** {filterData.last4}
                                                </Text>
                                            </View>
                                            <TouchableOpacity
                                                onPress={() => navigation.push('DisabledDirectPaymentDone', {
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
                                                }}>View</Text>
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
            </View>
        </>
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
        paddingTop: 20,
        paddingBottom: 10,
        paddingHorizontal: 20
    },
    icon: {
        fontSize: 22,
        color: 'black',
        backgroundColor: 'white'
    },
});

export default DisabledPaymentMethods;
