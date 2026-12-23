import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView } from 'react-native'
import React from 'react'
import Ionic from 'react-native-vector-icons/Ionicons'
import Swiper from 'react-native-swiper';
import { useSelector } from 'react-redux';
import { stateUserData } from '../../redux/reducers/userReducer';
import moment from 'moment';
import { IMAGEURL } from '../../redux/APIURLS/apiurls';


const FeedDetail = ({ navigation, route }) => {

    const userData = useSelector(stateUserData)

    const { title, by, description, time, images, url } = route.params

    const CustomDot = () => (
        <View
            style={{
                backgroundColor: 'white',
                width: 40,
                height: 2,
                borderRadius: 4,
                margin: 3,
            }}
        />
    );

    const ActiveCustomDot = () => (
        <View
            style={{
                backgroundColor: '#6B4EFF',
                width: 40,
                height: 2,
                borderRadius: 4,
                margin: 3,
            }}
        />
    );

    const currentTime = moment()
    const postTime = moment(time)

    const timeDifference = currentTime.diff(postTime, 'minutes')

    let formattedTime

    if (timeDifference < 60) {
        formattedTime = `${timeDifference}m ago`
    } else if (timeDifference < 24 * 60) {
        formattedTime = `${Math.floor(timeDifference / 60)}h ago`
    } else {
        formattedTime = postTime.fromNow()
    }

    const getUserNameById = userData.users.find((item) => item.id === by)

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, marginTop: 10, paddingHorizontal: 20, marginRight: 10 }}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionic name='chevron-back-outline'
                        style={styles.arrowBack} />
                </TouchableOpacity>
                <Text style={{ color: 'black', fontSize: 18, fontWeight: '400' }}>Feed details</Text>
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
                <View>
                    <View style={{ width: '100%', marginVertical: 20, paddingHorizontal: 20 }}>
                        <View>
                            <Text style={{
                                fontSize: 24,
                                fontStyle: 'normal',
                                fontWeight: '700',
                                lineHeight: 24,
                                color: '#090A0A',
                                marginTop: 15
                            }}>{title}</Text>
                            <Text style={{
                                fontSize: 16,
                                fontStyle: 'normal',
                                fontWeight: '400',
                                lineHeight: 24,
                                color: '#090A0A',
                                marginTop: 5
                            }}>{url}</Text>
                            {!userData.sessionUser.motive ?
                                <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}>Created At <Text style={{ fontWeight: '600' }}> {formattedTime}</Text></Text>
                                :
                                <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}>by <Text onPress={() => navigation.push('GeneralPeopleProfile', {
                                    getUserNameById: getUserNameById
                                })} style={{ fontWeight: '600' }}>{getUserNameById?.firstname} {getUserNameById?.lastname}</Text>  {'\u2022'}  <Text>{formattedTime}</Text></Text>
                            }
                        </View>
                        <View style={{ marginTop: 10 }}>
                            <Swiper
                                style={styles.wrapper}
                                showsButtons={false}
                                dot={<CustomDot />}
                                activeDot={<ActiveCustomDot />}
                            >
                                {images.map((imageUrl, index) => (
                                    <View key={index} style={styles.slide}>
                                        <Image
                                            source={{ uri: `${IMAGEURL}/` + imageUrl }}
                                            style={styles.image} />
                                    </View>
                                ))}
                            </Swiper>
                        </View>
                        <View style={{ marginTop: 20 }}>
                            <Text style={{
                                fontSize: 16,
                                fontStyle: 'normal',
                                fontWeight: 400,
                                lineHeight: 24,
                                color: '#090A0A'
                            }}>{description}
                            </Text>
                            <Text></Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    arrowBack: {
        fontSize: 22,
        color: 'black',
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8
    },
    locationContainerText: {
        fontSize: 16,
        fontStyle: 'normal',
        fontWeight: '400',
        paddingHorizontal: 8,
        width: '100%',
        color: '#6C7072'
    },
    wrapper: {
        height: 218, // Set the desired height
    },
    slide: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
        borderRadius: 8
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
});

export default FeedDetail