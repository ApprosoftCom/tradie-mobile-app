import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, ToastAndroid, TextInput, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import LottieView from 'lottie-react-native'
import LinearGradient from 'react-native-linear-gradient';
import StarRating from 'react-native-star-rating';
import { addRatingsFun } from '../../redux/actions/workAction';
import store from '../../redux/store';
import { stateUserData } from '../../redux/reducers/userReducer';
import { useSelector } from 'react-redux';
import { workPostedSuccess } from '../../redux/reducers/workReducer';
import Toast from 'react-native-toast-message'


const Confirmation = ({ navigation, route }) => {

    const userData = useSelector(stateUserData)
    const [loading, setLoading] = useState(false)

    const params = route?.params

    const [isVisible, setIsVisible] = useState(false)
    const [userRating, setUserRating] = useState(0);

    const [message, setMessage] = useState('')

    const handleRating = (rating) => {
        setUserRating(rating);
    };

    const handleSubmit = async () => {
        if (userRating === 0 || message === '') {
            Toast.show({
                type: 'success',
                text1: 'Please select rating & leave a review.',
                position: 'bottom'
            });
            //ToastAndroid.show('Please select rating & leave a review.', ToastAndroid.LONG)
        } else {
            setLoading(true)
            //Handle submission with userRating
            await addRatingsFun(userRating, message, params.postId, userData?.sessionUser.id)
                .then(res => {
                    if (res.data.status === 200) {
                        setLoading(false)
                        store.dispatch(workPostedSuccess(res.data.sessionUserWorkData))
                        Toast.show({
                            type: 'success',
                            text1: res.data.message,
                            position: 'bottom'
                        });
                        //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                        navigation.navigate('Search')
                        // navigation.navigate('Home', { screen: 'Work' });
                    } else {
                        setLoading(false)
                        Toast.show({
                            type: 'success',
                            text1: res.data.message,
                            position: 'bottom'
                        });
                        //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                    }
                })
            onClose();
        }
    };

    const onClose = () => {
        setIsVisible(false)
    }

    const reviewModal = () => {
        if (params.status !== 'Apply') {
            setIsVisible(true)
        } else {
            navigation.navigate('Home');
            // navigation.navigate('Home');
        }
    }

    const closeModalHit = () => {
        if (params.status !== 'Apply') {
            setIsVisible(true)
        } else {
            navigation.navigate('Home')
            // navigation.navigate('Home', { screen: 'Work' });
        }
    }

    const handleMessageChange = (text) => {
        // Limit the input to 250 characters
        if (text.length <= 250) {
            setMessage(text);
        }
    };

    return (
        <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
        >
            <Modal
                transparent={true}
                animationType="slide"
                visible={isVisible}
                onRequestClose={onClose}
            >
                <LinearGradient
                    colors={['rgba(85, 85, 85, 0.5)', '#333333']}
                    style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <View
                        style={{
                            width: 250,
                            height: 260,
                            backgroundColor: 'white',
                            padding: 20,
                            borderRadius: 10,
                            justifyContent: loading ? 'space-evenly' : 'space-between'
                        }}
                    >
                        <Text style={{ fontSize: 18, textAlign: 'center', color: 'black', fontWeight: '700' }}>
                            Rate your experience.
                        </Text>
                        {loading ?
                            <ActivityIndicator size={'small'} color='black' />
                            :
                            <>
                                <StarRating
                                    disabled={false}
                                    maxStars={5}
                                    rating={userRating}
                                    fullStarColor={'#FFB323'}
                                    halfStarColor={'#FFB323'}
                                    emptyStarColor={'#6C7072'}
                                    halfStarEnabled={true}
                                    starSize={30}
                                    selectedStar={(rating) => handleRating(rating)}
                                />

                                <TextInput
                                    style={styles.input}
                                    placeholder="Leave a review..."
                                    placeholderTextColor="#6C7072"
                                    value={message}
                                    onChangeText={handleMessageChange}
                                    multiline
                                    textAlignVertical="top" // Set the text alignment to start from the top
                                />


                                <View style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between'
                                }}>
                                    <TouchableOpacity onPress={handleSubmit}>
                                        <Text style={{ color: '#6B4EFF', textAlign: 'center', fontSize: 16 }}>Submit</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => navigation.push('Home')}>
                                        <Text style={{ color: 'red', textAlign: 'center', fontSize: 16 }}>Cancel</Text>
                                    </TouchableOpacity>
                                </View>
                            </>
                        }
                    </View>
                </LinearGradient>
            </Modal>


            <View style={{ flex: 1, backgroundColor: 'white' }}>
                <View style={{ alignItems: 'center', marginTop: 30 }}>
                    <Text style={{
                        fontSize: 24,
                        fontStyle: 'normal',
                        fontWeight: 700,
                        lineHeight: 32,
                        color: 'black'
                    }}>Confirmation!</Text>
                    <Text style={{
                        fontSize: 16,
                        fontStyle: 'normal',
                        fontWeight: 400,
                        lineHeight: 24,
                        color: 'black'
                    }}>
                        {params.status === 'Apply' ? 'Your request has been sent successfully.'
                            : 'Your work has been mark completed.'
                        }
                    </Text>
                </View>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    {/* Green Checkmark */}
                    <LottieView style={{ height: 150, width: 150 }}
                        source={require("../assets/animations/check-mark.json")}
                        autoPlay
                        speed={0.5}
                        loop={false}
                    />
                </View>
                <View style={{ paddingHorizontal: 20, marginVertical: 20 }}>
                    <TouchableOpacity
                        onPress={reviewModal}
                        style={styles.loginContainer}>
                        <Text style={{
                            fontSize: 16,
                            fontStyle: 'normal',
                            fontWeight: 500,
                            lineHeight: 16,
                            color: 'white'
                        }}>Go to Work</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={closeModalHit}
                        style={{ alignItems: 'center', paddingVertical: 20 }}
                    >
                        <Text style={{
                            fontSize: 16,
                            fontStyle: 'normal',
                            fontWeight: 500,
                            lineHeight: 16,
                            color: '#6B4EFF'
                        }}>Close</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    loginContainer: {
        width: '100%',
        backgroundColor: '#6B4EFF',
        borderRadius: 100,
        alignItems: 'center',
        padding: 16,
        marginTop: 20,
        marginBottom: 4
    },
    input: {
        fontSize: 16,
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'lightgray',
        color: '#6C7072',
        maxHeight: 100,
        height: 100,
        textAlignVertical: 'top'
    },
});

export default Confirmation