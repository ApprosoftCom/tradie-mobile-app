import { View, Text, Modal, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import LinearGradient from "react-native-linear-gradient";
import AntDesign from 'react-native-vector-icons/AntDesign'
import Ionic from 'react-native-vector-icons/Ionicons'

const UniversalModal = ({ isVisible, message, loading, handleNoPress, handleYesPress, action }) => {

    const [userChoice, setUserChoice] = useState(null)

    const pressYes = () => {
        return handleYesPress()
    }

    const pressNo = () => {
        return handleNoPress()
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
                    justifyContent: 'flex-end',
                }}
            >
                <View
                    style={{
                        backgroundColor: 'white',
                        padding: 20,
                        borderTopLeftRadius: 20,
                        borderTopRightRadius: 20,
                    }}
                >
                    {action === 'Delete' || action === 'DeleteAccount' ?
                        <AntDesign name="delete" size={30} style={{
                            textAlign: 'center',
                            color: '#6B4EFF'
                        }} /> :
                        action === 'Question' ?
                            <Ionic name="help-circle-outline" size={40} style={{
                                textAlign: 'center',
                                color: '#6B4EFF'
                            }} />
                            :
                            ''
                    }
                    {action === 'DeleteAccount' ?
                        <View>
                            <Text style={{
                                fontSize: 20,
                                textAlign: 'center',
                                color: 'black',
                                fontWeight: '400',
                                marginTop: 10,
                            }}>Are you sure?</Text>
                            <Text style={{
                                fontSize: 20,
                                textAlign: 'center',
                                color: 'black',
                                fontWeight: '400',
                                marginTop: 20,
                            }}>
                                Are you sure you want to permanently delete all of your data. It include User account, payment options, posts and settings.
                            </Text>
                            <Text style={{
                                fontSize: 20,
                                textAlign: 'center',
                                color: 'black',
                                fontWeight: '400',
                                marginTop: 20,
                            }}>
                                This action is not reversible
                            </Text>
                        </View>
                        :
                        <Text style={{
                            fontSize: 20,
                            textAlign: 'center',
                            color: 'black',
                            fontWeight: '400',
                            marginTop: 10,
                        }}>
                            {message}
                        </Text>
                    }
                    {userChoice === null && (
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 30, marginBottom: 10, paddingHorizontal: 20 }}>
                            <TouchableOpacity onPress={pressYes}>
                                <LinearGradient
                                    colors={['#6B4EFF', '#3F19FD']}
                                    style={{
                                        borderRadius: 5,
                                        paddingHorizontal: 25,
                                        paddingVertical: 10,
                                    }}
                                >
                                    {loading ?
                                        <ActivityIndicator size="small" color="white" />
                                        :
                                        <Text style={{
                                            color: 'white',
                                            fontSize: 14,
                                            textAlign: 'center',
                                        }}>Yes</Text>
                                    }
                                </LinearGradient>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={pressNo}>
                                <LinearGradient
                                    colors={['#2c3e50', '#000000']}
                                    style={{
                                        borderRadius: 5,
                                        paddingHorizontal: 25,
                                        paddingVertical: 10,
                                    }}
                                >
                                    <Text style={{
                                        color: 'white',
                                        fontSize: 14,
                                        textAlign: 'center',
                                    }}>No</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    )}

                </View>
            </LinearGradient>
        </Modal>
    )
}

export default UniversalModal