import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView, TextInput, ToastAndroid, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import { applyWork } from '../../redux/actions/workAction';
import store from '../../redux/store'
import { workPostedSuccess } from '../../redux/reducers/workReducer';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import Toast from 'react-native-toast-message'


const ApplyWork = ({ navigation, route }) => {

    const [loading, setLoading] = useState(false)
    const params = route.params

    const [selectedQualification, setSelectedQualification] = useState('')
    const [message, setMessage] = useState('')

    const apply = async () => {
        if (selectedQualification === '' || message === '') {
            Toast.show({
                type: 'success',
                text1: 'Please complete the required fields!',
                position: 'bottom'
            });
            //ToastAndroid.show('Please complete the required fields!', ToastAndroid.LONG)
        } else {
            setLoading(true)
            await applyWork(selectedQualification, message, params.postId, params.sessionUser)
                .then(res => {
                    if (res.data.status === 200) {
                        Toast.show({
                            type: 'success',
                            text1: res.data.message,
                            position: 'bottom'
                        });
                        //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                        setLoading(false)
                        store.dispatch(workPostedSuccess(res.data.sessionUserWorkData))
                        navigation.push('Confirmation', {
                            status: 'Apply',
                            postId: params.postId
                        })
                    } else {
                        setLoading(false)
                    }
                })
        }
    }

    return (
        <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
        >
            <View style={{ flex: 1, backgroundColor: 'white' }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 20, paddingHorizontal: 20, marginRight: 10 }}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Image source={require('../assets/images/icons/leftCross.png')} />
                    </TouchableOpacity>
                    <Text style={{ color: 'black', fontSize: 18, fontWeight: '400' }}>Apply for work</Text>
                    <View></View>
                </View>
                <View
                    style={{
                        borderBottomColor: '#e0e0e0',
                        borderBottomWidth: 1,
                        width: '100%',
                    }}
                />
                <View style={styles.pickerContainer}>
                    <View style={styles.inputViewContainer}>
                        <MaterialCommunityIcons name="currency-gbp" size={20} color="#6C7072" style={styles.icon} />
                        <TextInput
                            style={{ color: '#6C7072', width: '100%' }}
                            placeholder='Hourly Rate'
                            onChangeText={(text) => {
                                // Check if the input contains only numeric characters
                                if (/^\d*$/.test(text)) {
                                    setSelectedQualification(text);
                                }
                            }}
                            value={selectedQualification}
                            placeholderTextColor='#6C7072'
                            keyboardType='numeric'
                        />
                    </View>
                </View>
                <View style={{ marginHorizontal: 20, marginTop: 20, flex: 1 }}>
                    <TextInput
                        style={styles.input}
                        placeholder="Type your message..."
                        placeholderTextColor="#6C7072"
                        value={message}
                        onChangeText={(text) => setMessage(text)}
                        multiline
                        height='100%'
                        textAlignVertical="top" // Set the text alignment to start from the top
                    />
                </View>
                <View style={{ paddingHorizontal: 20, marginVertical: 20 }}>
                    <TouchableOpacity
                        onPress={apply}
                        style={styles.loginContainer}>
                        {loading ?
                            <ActivityIndicator color='white' size='small' />
                            :
                            <Text style={{
                                fontSize: 16,
                                fontStyle: 'normal',
                                fontWeight: 500,
                                lineHeight: 16,
                                color: 'white'
                            }}>Apply</Text>
                        }
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingVertical: 10
    },
    heading: {
        fontSize: 24,
        fontWeight: '700',
        fontStyle: 'normal',
        lineHeight: 32,
        color: '#090A0A'
    },
    paragraph: {
        marginTop: 10,
        fontSize: 16,
        fontStyle: 'normal',
        fontWeight: '400',
        lineHeight: 24,
        color: '#090A0A'
    },
    bulletPoint: {
        marginLeft: 16,
        marginBottom: 8,
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: '#E3E5E5',
        borderRadius: 8,
        marginTop: 20,
        marginHorizontal: 20
    },
    input: {
        fontSize: 16,
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'lightgray',
        color: '#6C7072',
        // maxHeight: 300, // Set the maximum height
        textAlignVertical: 'top', // Set the text alignment to start from the top
    },
    loginContainer: {
        width: '100%',
        backgroundColor: '#6B4EFF',
        borderRadius: 100,
        alignItems: 'center',
        padding: 16,
        marginTop: 20,
        marginBottom: 4
    },
    label: {
        position: 'absolute',
        left: 15,
        top: 2,
        fontSize: 12,
        color: '#6C7072',
        fontWeight: '400',
        color: 'black'
    },
    inputViewContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 5,
        paddingHorizontal: 8,
    },
});

export default ApplyWork



