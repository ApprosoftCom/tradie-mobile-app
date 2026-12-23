import {
    View, Text, TouchableOpacity,
    StyleSheet, ScrollView, TextInput, Image, ToastAndroid, ActivityIndicator, SafeAreaView
} from 'react-native'
import React, { useState } from 'react'
import Ionic from 'react-native-vector-icons/Ionicons'
import RNPickerSelect from 'react-native-picker-select'
import { useSelector } from 'react-redux';
import ImagePicker from 'react-native-image-crop-picker';
import { stateUserData } from '../../redux/reducers/userReducer';
import { useNavigation } from '@react-navigation/native';
import { support } from '../../redux/actions/userAction';
import Svg, { Path } from 'react-native-svg';
import Toast from 'react-native-toast-message'


const Help = () => {

    const navigation = useNavigation();

    const userData = useSelector(stateUserData)
    const [loading, setLoading] = useState(false)

    const [selectedProfession, setSelectedProfession] = useState('')
    const [message, setMessage] = useState('')
    const [title, setTitle] = useState('')
    const profession = [
        'Feedback',
        'Request Support',
        'Report and issue',
        'Others'
    ];

    const [images, setImages] = useState([]);

    const uploadImage = () => {
        ImagePicker.openPicker({
            multiple: true,
            waitAnimationEnd: false,
            includeExif: true,
            forceJpg: true,
            compressImageQuality: 0.8,
            maxFiles: 10,
            mediaType: 'any',
            includeBase64: true,
        }).then((response) => {
            if (response && response.length > 0) {
                const selectedImages = response.map((img) => 'data:image/jpeg;base64,' + img.data);
                setImages((prevImages) => [...prevImages, ...selectedImages]);
            } else {
                console.warn('No images selected');
            }
        }).catch((error) => {
            console.error('ImagePicker Error:', error);
        });
    };

    const isFormValid = () => {
        return selectedProfession !== '' && title !== '' && message !== ''
    };

    const feedback = async () => {
        setLoading(true)
        const data = {
            type: selectedProfession,
            title: title,
            descriotion: message,
            images: images ? images : null,
            id: userData.sessionUser.id
        }

        await support(data)
            .then(res => {
                if (res.data.status === 200) {
                    setLoading(false)
                    Toast.show({
                        type: 'success',
                        text1: res.data.message,
                        position: 'bottom'
                    });
                    //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                    navigation.navigate('Settings');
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

    const HelpIcon = () => (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" >
            <Path d="M15.2 11.05L12.1415 8.35966C12.1024 8.31992 12.0512 8.30005 12 8.30005M8.80005 11.05L11.8586 8.35966C11.8977 8.31992 11.9489 8.30005 12 8.30005M12 8.30005V15.8M20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12Z" stroke="#5538EE" strokeWidth={1.4} stroke-linecap="round" />
        </Svg>
    );

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 20, paddingHorizontal: 20, marginRight: 10 }}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionic name='chevron-back-outline'
                        style={styles.arrowBack} />
                </TouchableOpacity>
                <Text style={{ color: 'black', fontSize: 18, fontWeight: '400' }}>Help</Text>
                <View><Text style={{ color: 'white', fontSize: 16 }}>Help</Text></View>
            </View>
            <View
                style={{
                    borderBottomColor: '#e0e0e0',
                    borderBottomWidth: 1,
                    width: '100%',
                }}
            />
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
            >
                <View style={{ flex: 1, backgroundColor: 'white' }}>
                    <View style={styles.pickerContainer}>
                        <RNPickerSelect
                            placeholder={{
                                label: 'Select',
                                value: null
                            }}
                            style={{
                                inputIOS: {
                                    height: 56,
                                    paddingHorizontal: 10,
                                    color: 'black'
                                },
                                placeholder: {
                                    color: '#6C7072' // Set placeholder color here
                                }
                            }}
                            onValueChange={(value) => setSelectedProfession(value)}
                            items={profession.map((qualification) => ({ label: qualification, value: qualification }))}
                        />

                    </View>
                    <View style={{ marginHorizontal: 20, marginTop: 20 }}>
                        <TextInput
                            style={[styles.input, { height: 55 }]}
                            placeholder="Title"
                            placeholderTextColor="#6C7072"
                            value={title}
                            onChangeText={(text) => setTitle(text)}
                            textAlignVertical="top" // Set the text alignment to start from the top
                        />
                    </View>
                    <View style={{ marginHorizontal: 20, marginTop: 20 }}>
                        <TextInput
                            style={styles.input}
                            placeholder="Description"
                            placeholderTextColor="#6C7072"
                            value={message}
                            onChangeText={(text) => setMessage(text)}
                            multiline
                            minHeight={100} // Set the initial height
                            textAlignVertical="top" // Set the text alignment to start from the top
                        />
                    </View>
                    <TouchableOpacity
                        onPress={uploadImage}
                        style={{
                            width: 210,
                            height: 48,
                            borderColor: '#6B4EFF',
                            borderWidth: 1,
                            borderRadius: 50,
                            flexDirection: 'row',
                            justifyContent: 'center',
                            alignItems: 'center',
                            marginHorizontal: 20,
                            marginVertical: 20
                        }}>

                        {HelpIcon && HelpIcon()}

                        <Text style={{
                            color: '#6B4EFF',
                            paddingLeft: 10,
                            fontSize: 16,
                            fontWeight: 500,
                        }}>Upload Images</Text>
                    </TouchableOpacity>

                    <View style={{ marginHorizontal: 20, flexDirection: 'row', justifyContent: 'space-evenly', flexWrap: 'wrap' }}>
                        {images?.map((image, index) => (
                            <View key={index}>
                                <Image
                                    source={{ uri: image ? image : 'fhdjsfd' }}
                                    style={{ width: 98, height: 98, marginBottom: 10 }}
                                />
                            </View>
                        ))}
                    </View>

                </View>
            </ScrollView>
            <View style={{ paddingHorizontal: 20, paddingBottom: 10, borderTopColor: '#F2F4F5', borderWidth: 1 }}>
                <TouchableOpacity
                    disabled={!isFormValid()}
                    onPress={feedback}
                    style={[styles.loginContainer, { backgroundColor: isFormValid() ? '#6B4EFF' : '#E3E5E5' }]}>
                    {loading ?
                        <ActivityIndicator size={"small"} color={"white"} />
                        :
                        <Text style={{
                            fontSize: 16,
                            fontStyle: 'normal',
                            fontWeight: 500,
                            lineHeight: 16,
                            color: isFormValid() ? 'white' : '#979C9E'
                        }}>Submit</Text>
                    }
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    pickerContainer: {
        borderWidth: 1,
        borderColor: '#E3E5E5',
        borderRadius: 8,
        marginTop: 30,
        marginHorizontal: 20
    },
    input: {
        fontSize: 16,
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'lightgray',
        textAlignVertical: 'top',
        color: '#6C7072'
    },
    arrowBack: {
        fontSize: 22,
        color: 'black',
    },
    loginContainer: {
        width: '100%',
        borderRadius: 100,
        alignItems: 'center',
        padding: 16,
        marginTop: 20,
        marginBottom: 4
    },
    inputMainContainer: {
        marginVertical: 20,
        width: '100%',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderColor: '#E3E5E5',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        backgroundColor: 'white',
        height: 48,
    },
    searchBtnContainer: {
        paddingVertical: 6,
    },
    inputSearchBtn: {
        paddingHorizontal: 12,
        fontSize: 18,
        flex: 1,
        color: '#6C7072',
        marginTop: 4
    },
    mapContainer: {
        marginBottom: 20,
        marginHorizontal: 20,
        backgroundColor: '#E3E5E5',
        borderRadius: 8,
        height: 187
    }
});

export default Help