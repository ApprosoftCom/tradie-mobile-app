import { View, Text, TouchableOpacity, Image, StyleSheet, StatusBar, SafeAreaView } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux';
import { selectWorkData } from '../../redux/reducers/workReducer';
import { stateUserData } from '../../redux/reducers/userReducer';
import moment from 'moment';
import { IMAGEURL } from '../../redux/APIURLS/apiurls';
import Ionic from 'react-native-vector-icons/Ionicons';
import { ScrollView } from 'react-native-gesture-handler';

const ExpiredPosts = ({ navigation }) => {

    const userData = useSelector(stateUserData)
    const workData = useSelector(selectWorkData)
    const data = workData.sessionUserWorkData


    const filteredData = data?.filter(
        (item) =>
            item.by === userData.sessionUser.id &&
            (item.status === 'Posted' || item.status === 'Applied') &&
            item.completedby === 0
    );

    let checkPostsExpires = []
    filteredData.map((value, index) => {
        if (!value.assignto && value.days_left_to_expire <= 0) {
            checkPostsExpires.push(value)
        }
    })

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            <View style={styles.container}>
                <View style={{ borderBottomColor: '#E3E5E5', borderBottomWidth: 1 }}>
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
                            }}>Expired Posts</Text>
                        </View>
                        <View><Text style={{ color: 'white' }}>Settings</Text></View>
                    </View>
                </View>
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {data?.filter((item) => item.by === userData.sessionUser.id
                        && (item.status === 'Posted' || item.status === 'Applied')
                        && item.completedby === 0
                    )
                        .map((value, index) => {
                            const coverImage = value.images[0]
                            const timestamp = value.created_at
                            const currentTime = moment()
                            const postTime = moment(timestamp)

                            const timeDifference = currentTime.diff(postTime, 'minutes')

                            let formattedTime

                            if (timeDifference < 60) {
                                formattedTime = `${timeDifference}m ago`
                            } else if (timeDifference < 24 * 60) {
                                formattedTime = `${Math.floor(timeDifference / 60)}h ago`
                            } else {
                                formattedTime = postTime.fromNow()
                            }

                            const getUserNameById = userData.users.find((item) => item.id === value.assignto)

                            return (
                                <View key={index} style={{ paddingHorizontal: 20 }}>
                                    {!value.assignto && value.days_left_to_expire <= 0 ?
                                        <TouchableOpacity
                                            onPress={() =>
                                                navigation.push('WorkDetail', {
                                                    trade: value.trade,
                                                    title: value.title,
                                                    by: value.by,
                                                    time: value.created_at,
                                                    location: value.location,
                                                    images: value.images,
                                                    status: value.status,
                                                    assignto: value.assignto,
                                                    status: value.status,
                                                    appliedby: value.appliedby,
                                                    postId: value.id,
                                                    description: value.description
                                                })
                                            }>
                                            <View
                                                style={{
                                                    width: '100%',
                                                    marginVertical: 20,
                                                    flexDirection: 'row',
                                                    justifyContent: 'space-between',
                                                }}>
                                                <View style={{ maxWidth: value.image ? '60%' : '80%' }}>
                                                    <Text
                                                        style={{
                                                            fontSize: 14,
                                                            fontStyle: 'normal',
                                                            fontWeight: '400',
                                                            lineHeight: 14,
                                                            color: '#6C7072',
                                                        }}>
                                                        {value.trade}
                                                    </Text>
                                                    <Text
                                                        style={{
                                                            fontSize: 18,
                                                            fontStyle: 'normal',
                                                            fontWeight: '700',
                                                            lineHeight: 24,
                                                            color: '#090A0A',
                                                            marginTop: 5,
                                                        }}>
                                                        {value.title}
                                                    </Text>
                                                    {value.assignto ?
                                                        <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}>
                                                            assign to <Text style={{ fontWeight: '600' }}>{getUserNameById?.firstname} {getUserNameById?.lastname}</Text>
                                                            <Text>{value.time}</Text>
                                                        </Text>
                                                        :
                                                        <>
                                                            <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}>{formattedTime}</Text>
                                                            <Text style={{ color: '#6C7072', marginTop: 5, fontSize: 14, fontWeight: 'normal' }}>Expired At <Text style={{ color: 'black', fontWeight: '600' }}> {value.expiry_date}</Text></Text>
                                                            <Text style={{ color: '#6C7072', marginTop: 5, fontSize: 14, fontWeight: 'normal' }}>
                                                                <Text style={{ color: value.days_left_to_expire <= 0 ? 'red' : 'black', fontWeight: '600' }}>
                                                                    {value.days_left_to_expire < 0 ? `${Math.abs(value.days_left_to_expire)} days ago` : value.days_left_to_expire === 0 ? `1 day ago` : value.days_left_to_expire}
                                                                </Text>
                                                            </Text>
                                                        </>

                                                    }
                                                    {value.assignto && value.status === 'Applied' ?
                                                        <View style={{
                                                            backgroundColor: '#FFEFD7',
                                                            paddingVertical: 8,
                                                            paddingHorizontal: 16,
                                                            borderRadius: 50,
                                                            marginTop: 8,
                                                            maxWidth: '100%'
                                                        }}>
                                                            <Text
                                                                style={{
                                                                    fontSize: 16,
                                                                    fontStyle: 'normal',
                                                                    fontWeight: 400,
                                                                    lineHeight: 16,
                                                                    color: '#A05E03'
                                                                }}
                                                            >In progress</Text>
                                                        </View>
                                                        : ''
                                                    }
                                                </View>
                                                {value?.images && (
                                                    <View style={{ maxWidth: '30%' }}>
                                                        <Image
                                                            source={{ uri: `${IMAGEURL}/` + coverImage }}
                                                            style={{
                                                                width: 100,
                                                                height: 100,
                                                                borderRadius: 8,
                                                            }}
                                                        />
                                                    </View>
                                                )}
                                            </View>
                                            <View
                                                style={{
                                                    borderBottomColor: '#E3E5E5',
                                                    borderBottomWidth: 1,
                                                    width: '100%',
                                                }}
                                            />
                                        </TouchableOpacity>
                                        : ''
                                    }
                                </View>
                            )
                        })}
                </ScrollView>

                {checkPostsExpires.length === 0 ? (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 20 }}>
                        <Text style={{ color: '#6C7072' }}>No Activity!</Text>
                    </View>
                ) : ''}


            </View>
        </SafeAreaView>
    )
}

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

export default ExpiredPosts