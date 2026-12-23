import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView } from 'react-native'
import React from 'react'
import Ionic from 'react-native-vector-icons/Ionicons'
import Swiper from 'react-native-swiper';


const AdminNotificationsDetails = ({ navigation, route }) => {

    const { message, time, image } = route.params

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

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, marginTop: 10, paddingHorizontal: 20, marginRight: 10 }}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionic name='chevron-back-outline'
                        style={styles.arrowBack} />
                </TouchableOpacity>
                <Text style={{ color: 'black', fontSize: 18, fontWeight: '400' }}>Notification details</Text>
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
                    <View style={{ marginVertical: 20, paddingHorizontal: 20 }}>
                        <View>
                            <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}>by <Text style={{ fontWeight: '600' }}>admin</Text>  {'\u2022'}  <Text>{time}</Text></Text>
                        </View>
                        <View style={{ marginTop: 10 }}>
                            <Swiper
                                style={styles.wrapper}
                                showsButtons={false}
                                dot={<CustomDot />}
                                activeDot={<ActiveCustomDot />}
                            >

                                <View style={styles.slide}>
                                    <Image
                                        source={image}
                                        style={styles.image}
                                    />
                                </View>

                            </Swiper>
                        </View>
                        <View style={{ marginTop: 20 }}>
                            <Text style={{
                                fontSize: 16,
                                fontStyle: 'normal',
                                fontWeight: 400,
                                lineHeight: 24,
                                color: '#090A0A'
                            }}>{message}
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

export default AdminNotificationsDetails