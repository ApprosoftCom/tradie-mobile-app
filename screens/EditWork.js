import {
    View, Text, TouchableOpacity, TouchableWithoutFeedback,
    StyleSheet, ScrollView, TextInput, Image, ToastAndroid, ActivityIndicator
} from 'react-native'
import React, { useState, useEffect } from 'react'
import Ionic from 'react-native-vector-icons/Ionicons'
import { Picker } from '@react-native-picker/picker';
import Feather from 'react-native-vector-icons/Feather'
import { useSelector } from 'react-redux';
import { selectAddWorkLocation, removeWorkLocationRequest } from '../../redux/reducers/locationReducer';
import MapView, { Marker } from 'react-native-maps'
import ImagePicker from 'react-native-image-crop-picker';
import { editWord } from '../../redux/actions/workAction';
import { stateUserData } from '../../redux/reducers/userReducer';
import { useNavigation } from '@react-navigation/native';
import store from '../../redux/store';
import Svg, { Path } from 'react-native-svg';
import { IMAGEURL } from '../../redux/APIURLS/apiurls';
import EntypoIcon from 'react-native-vector-icons/Entypo'
import Toast from 'react-native-toast-message'


const EditWork = ({ route }) => {

    const { post } = route.params

    const [loading, setLoading] = useState(false)
    const navigation = useNavigation();

    const locationData = useSelector(selectAddWorkLocation)
    const userData = useSelector(stateUserData)

    const [selectedProfession, setSelectedProfession] = useState(post.trade)
    const [message, setMessage] = useState(post.description)
    const [title, setTitle] = useState(post.title)
    const profession = [
        'Plumber',
        'Electrician',
        'Builder',
        'Plaster',
        'Painter & Decorator',
        'Labourer',
    ];

    const navigateToOtherPage = () => {
        navigation.navigate('LocationSearch', 'AddWork');
    };

    const zoomLevel = 4;

    const [storedImages, setStoredImages] = useState([]);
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
        return selectedProfession !== '' && title !== '' && message !== '' && (locationData.location !== '' || post.location !== '') && (images.length !== 0 || storedImages.length !== 0)
    };

    const addWork = async () => {
        const data = {
            trade: selectedProfession,
            title: title,
            descriotion: message,
            location: locationData.location ? locationData.location : post.location,
            pickerImages: images,
            storedImages: storedImages,
            id: userData.sessionUser.id,
            postId: post.id
        }
        setLoading(true)
        await editWord(data)
            .then(res => {
                if (res.data.status === 200) {
                    Toast.show({
                        type: 'success',
                        text1: res.data.message,
                        position: 'bottom'
                    });
                    //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                    setLoading(false)
                    store.dispatch(removeWorkLocationRequest())
                    navigation.navigate('Work');
                } else {
                    setLoading(false)
                    Toast.show({
                        type: 'success',
                        text1: 'Internal server error',
                        position: 'bottom'
                    });
                    //ToastAndroid.show('Internal server error', ToastAndroid.LONG)
                }
            })
    }

    const HelpIcon = () => (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" >
            <Path d="M15.2 11.05L12.1415 8.35966C12.1024 8.31992 12.0512 8.30005 12 8.30005M8.80005 11.05L11.8586 8.35966C11.8977 8.31992 11.9489 8.30005 12 8.30005M12 8.30005V15.8M20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12Z" stroke="#5538EE" strokeWidth={1.4} stroke-linecap="round" />
        </Svg>
    );


    // Function to remove an image
    const removeImage = (index) => {
        const newImages = [...images];
        newImages.splice(index, 1);
        setImages(newImages);
    };

    // Function to remove an image
    const removeStoredImage = (index) => {
        const newImages = [...storedImages];
        newImages.splice(index, 1);
        setStoredImages(newImages);
    };

    // Function to fetch stored images from the database
    const fetchStoredImages = () => {
        // Simulated stored image filenames
        const storedImageFilenames = post.images;
        setStoredImages(storedImageFilenames);
    };

    // Fetch stored images when the component mounts
    useEffect(() => {
        fetchStoredImages();
    }, []);

    const goBack = () => {
        store.dispatch(removeWorkLocationRequest())
        navigation.goBack()
    }

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 20, paddingHorizontal: 20, marginRight: 10 }}>
                <TouchableOpacity onPress={goBack}>
                    <Ionic name='chevron-back-outline'
                        style={styles.arrowBack} />
                </TouchableOpacity>
                <Text style={{ color: 'black', fontSize: 18, fontWeight: '400' }}>Edit Job</Text>
                <View></View>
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
                        <Picker
                            selectedValue={selectedProfession}
                            onValueChange={(itemValue) => setSelectedProfession(itemValue)}
                            style={{
                                height: 45,
                                width: '100%',
                                color: '#6C7072'
                            }}
                            dropdownIconColor={'#6C7072'}
                        >
                            <Picker.Item label="Trade" value="" />
                            {profession.map((qualification, index) => (
                                <Picker.Item key={index} label={qualification} value={qualification} />
                            ))}
                        </Picker>
                    </View>
                    <View style={{ marginHorizontal: 20, marginTop: 20 }}>
                        <TextInput
                            style={styles.input}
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
                    <View style={{ paddingHorizontal: 20, backgroundColor: 'white' }}>
                        <View style={styles.inputMainContainer}>
                            <TouchableWithoutFeedback onPress={navigateToOtherPage}>
                                <View style={styles.inputContainer}>
                                    <Feather name="search" size={20} color="#000" />
                                    <View style={styles.searchBtnContainer}>
                                        <Text style={styles.inputSearchBtn}>{locationData.location ? locationData.location : post.location}</Text>
                                    </View>
                                </View>
                            </TouchableWithoutFeedback>
                        </View>
                    </View>
                    {locationData?.origin && (
                        <View style={styles.mapContainer}>

                            <MapView style={{
                                width: '100%',
                                height: '100%'
                            }}
                                initialRegion={{
                                    latitude: locationData.origin.lat,
                                    longitude: locationData.origin.lng,
                                    latitudeDelta: 360 / (Math.pow(2, zoomLevel) * 256),
                                    longitudeDelta: 360 / (Math.pow(2, zoomLevel) * 256 * Math.cos(locationData.origin.lat * (Math.PI / 180))),
                                }}
                            />
                        </View>
                    )}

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
                            marginBottom: 20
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
                        {/* Stored Images */}
                        {storedImages.map((filename, index) => (
                            <TouchableOpacity key={index} style={{ position: 'relative' }}>
                                <Image source={{ uri: `${IMAGEURL}/${filename}` }} style={{ width: 98, height: 98, marginBottom: 10 }} />
                                <EntypoIcon onPress={() => removeStoredImage(index)} name='circle-with-cross' size={20}
                                    style={{
                                        color: 'red',
                                        position: 'absolute',
                                        top: 0,
                                        right: 0,
                                    }}
                                />
                            </TouchableOpacity>
                        ))}
                        {/* Picker Images */}
                        {images?.map((image, index) => (
                            <TouchableOpacity key={index} style={{ position: 'relative' }}>
                                <Image
                                    source={{ uri: image ? image : 'fhdjsfd' }}
                                    style={{ width: 98, height: 98, marginBottom: 10 }}
                                />
                                <EntypoIcon onPress={() => removeImage(index)} name='circle-with-cross' size={20}
                                    style={{
                                        color: 'red',
                                        position: 'absolute',
                                        top: 0,
                                        right: 0,
                                    }}
                                />
                            </TouchableOpacity>
                        ))}
                    </View>

                </View>
            </ScrollView>
            <View style={{ paddingHorizontal: 20, paddingBottom: 10, borderTopColor: '#F2F4F5', borderWidth: 1 }}>
                <TouchableOpacity
                    disabled={!isFormValid()}
                    onPress={addWork}
                    style={[styles.loginContainer, { backgroundColor: isFormValid() ? '#6B4EFF' : '#E3E5E5' }]}>
                    {loading ?
                        <ActivityIndicator color='white' size='small' />
                        :
                        <Text style={{
                            fontSize: 16,
                            fontStyle: 'normal',
                            fontWeight: 500,
                            lineHeight: 16,
                            color: isFormValid() ? 'white' : '#979C9E'
                        }}>Update work</Text>
                    }
                </TouchableOpacity>
            </View>
        </View>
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

export default EditWork