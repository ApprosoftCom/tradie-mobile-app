import { View, Text, Modal, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useState, useEffect } from 'react'
import LinearGradient from "react-native-linear-gradient";
import Entypo from 'react-native-vector-icons/Entypo'
import { counterLoadRequest } from '../../redux/reducers/userReducer';
import store from '../../redux/store';


const CountDownModal = () => {

    const [isVisible, setisVisible] = useState(true)
    const targetDate = new Date('2024-05-31T00:00:00');
    const [timeRemaining, setTimeRemaining] = useState('');
    const [days, setDays] = useState('')
    const [hours, setHours] = useState('')
    const [minutes, setMinutes] = useState('')
    const [seconds, setSeconds] = useState('')

    useEffect(() => {
        const intervalId = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate.getTime() - now;

            if (distance <= 0) {
                clearInterval(intervalId);
                setisVisible(false)
                setTimeRemaining(`${0}d ${0}h ${0}m ${0}s`);
            } else {
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);

                setDays(days)
                setHours(hours)
                setMinutes(minutes)
                setSeconds(seconds)
                setTimeRemaining(`${days}d ${hours}h ${minutes}m ${seconds}s`);
            }
        }, 1000);

        return () => clearInterval(intervalId);
    }, [targetDate]);

    const onClose = () => {
        setisVisible(false)
        store.dispatch(counterLoadRequest(false))
    }

    return (
        <Modal
            transparent={true}
            animationType="slide"
            visible={isVisible}
        >
            <LinearGradient
                colors={['rgba(85, 85, 85, 0.5)', '#333333']}
                style={{
                    flex: 1,
                    justifyContent: 'flex-end'
                }}
            >
                <View
                    style={{
                        backgroundColor: '#6B4EFF',
                        padding: 20,
                        borderTopLeftRadius: 20,
                        borderTopRightRadius: 20
                    }}
                >
                    <TouchableOpacity onPress={onClose} style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                        <Entypo name="squared-cross" size={20} color='white' />
                    </TouchableOpacity>

                    <Text style={{
                        fontSize: 32,
                        textAlign: 'center',
                        color: 'white',
                        fontWeight: '400',
                        marginTop: 10,
                        fontWeight: 'bold',
                        marginBottom: 30,
                        marginTop: 40
                    }}>
                        TRADIEAPP Launching In
                    </Text>

                    <View style={{ marginVertical: 30, flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center' }}>
                        {timeRemaining ?
                            <>
                                <View style={{ width: '20%', height: 80, backgroundColor: 'white', borderRadius: 5 }}>
                                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                        <Text style={{ color: 'black', fontSize: 25, fontWeight: 'bold' }}>{days}d</Text>
                                    </View>
                                </View>
                                <View style={{ width: '20%', height: 80, backgroundColor: 'white', borderRadius: 5 }}>
                                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                        <Text style={{ color: 'black', fontSize: 25, fontWeight: 'bold' }}>{hours}h</Text>
                                    </View>
                                </View>
                                <View style={{ width: '20%', height: 80, backgroundColor: 'white', borderRadius: 5 }}>
                                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                        <Text style={{ color: 'black', fontSize: 25, fontWeight: 'bold' }}>{minutes}m</Text>
                                    </View>
                                </View>
                                <View style={{ width: '20%', height: 80, backgroundColor: 'white', borderRadius: 5 }}>
                                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                        <Text style={{ color: 'black', fontSize: 25, fontWeight: 'bold' }}>{seconds}s</Text>
                                    </View>
                                </View>
                            </>
                            :
                            <ActivityIndicator size={'medium'} color={'white'} />
                        }
                    </View>
                </View>
            </LinearGradient>
        </Modal>
    )
}

export default CountDownModal




