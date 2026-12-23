import { View, Text, StatusBar, TouchableOpacity, StyleSheet, Image, ActivityIndicator, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import { notifyFun } from '../../redux/actions/workAction';
import { stateUserData } from '../../redux/reducers/userReducer';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { IMAGEURL } from '../../redux/APIURLS/apiurls';
import { useNavigation } from '@react-navigation/native';
import store from '../../redux/store';
import { notificationCounterDataRequest, selectWorkData, jobsAllNotificationsDataRequest, isFirstVisitJobRequest } from '../../redux/reducers/workReducer';

const NotificationsScreen = () => {

    const navigation = useNavigation()

    const userData = useSelector(stateUserData)
    const workData = useSelector(selectWorkData)

    const [data, setData] = useState(workData.isFirstVisitAtJob ? [] : workData.jobsAllNotificationsData)
    const [loading, setLoading] = useState(workData.isFirstVisitAtJob ? true : false)

    useFocusEffect(
        React.useCallback(() => {
            if (workData.isFirstVisitAtJob) {
                store.dispatch(isFirstVisitJobRequest(false))
                getAllNotificationsFun();
            }
        }, []) // Empty dependency array ensures effect runs only once
    );

    const getAllNotificationsFun = async () => {
        await notifyFun(userData.sessionUser.id)
            .then(res => {
                setLoading(false)
                setData(res.data.postData)
                store.dispatch(notificationCounterDataRequest(res.data.notificationCounterData))
                store.dispatch(jobsAllNotificationsDataRequest(res.data.postData))
            })
    }

    return (
        <View style={{ flex: 1, backgroundColor: 'white', paddingHorizontal: 20 }}>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            {loading && (<ActivityIndicator size="small" style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }} />)}
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {data?.length > 0 ? data?.map((item, index) => {

                    const coverImage = item?.images[0]

                    const timestamp = item?.created_at
                    const currentTime = moment()
                    const postTime = moment(timestamp)

                    const timeDifference = currentTime.diff(postTime, 'minutes');

                    let formattedTime;

                    if (timeDifference < 60) {
                        formattedTime = `${timeDifference}m ago`;
                    } else if (timeDifference < 24 * 60) {
                        formattedTime = `${Math.floor(timeDifference / 60)}h ago`;
                    } else {
                        formattedTime = postTime.fromNow();
                    }

                    const getUserNameById = userData.users.find((value) => value.id === item?.by)
                    return (
                        <TouchableOpacity key={index}
                            onPress={() => navigation.push('WorkDetail', {
                                trade: item.trade,
                                title: item.title,
                                description: item.description,
                                by: item.by,
                                time: item.created_at,
                                location: item.location,
                                images: item.images,
                                assignto: item.assignto,
                                status: item.status,
                                appliedby: item.appliedby,
                                postId: item.id
                            })}

                        >
                            <View style={{ width: '100%', marginVertical: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
                                <View style={{ maxWidth: '60%' }}>
                                    <Text style={{
                                        fontSize: 14,
                                        fontStyle: 'normal',
                                        fontWeight: '400',
                                        lineHeight: 14,
                                        color: '#6C7072'
                                    }}>{item?.trade}</Text>
                                    <Text style={{
                                        fontSize: 18,
                                        fontStyle: 'normal',
                                        fontWeight: '700',
                                        lineHeight: 24,
                                        color: '#090A0A',
                                        marginTop: 5
                                    }}>{item?.title}</Text>
                                    <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}>by <Text onPress={() => navigation.push('GeneralPeopleProfile', {
                                        getUserNameById: getUserNameById
                                    })} style={{ fontWeight: '600' }}>{getUserNameById?.firstname} {getUserNameById?.lastname}</Text>  {'\u2022'}  <Text>{formattedTime}</Text></Text>
                                </View>

                                <View style={{ maxWidth: '30%' }}>
                                    <Image
                                        source={{ uri: `${IMAGEURL}/` + coverImage }}
                                        style={{
                                            width: 100,
                                            height: 100,
                                            borderRadius: 8
                                        }}
                                    />
                                </View>

                            </View>
                            <View
                                style={{
                                    borderBottomColor: '#E3E5E5',
                                    borderBottomWidth: 1,
                                    width: '100%',
                                }}
                            />
                        </TouchableOpacity>

                    )
                })
                    :
                    !loading && data?.length <= 0 ?
                        <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                            <Text style={{ color: '#6C7072' }}>No Activity!</Text>
                        </View>
                        : ''
                }
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 20,
        paddingBottom: 10,
        paddingHorizontal: 20, // Adjust as needed
    }
});

export default NotificationsScreen