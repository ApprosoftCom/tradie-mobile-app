import { View, Text, ScrollView, Image, ActivityIndicator, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { getAdminNitification } from '../../redux/actions/workAction';
import { stateUserData } from '../../redux/reducers/userReducer';
import { useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import { adminAllNotificationsDataRequest, isFirstVisitRequest, notificationAdminCounterDataRequest, selectWorkData } from '../../redux/reducers/workReducer';
import store from '../../redux/store';
import moment from 'moment'

const Notifications = ({ navigation }) => {

    const userData = useSelector(stateUserData)
    const workData = useSelector(selectWorkData)

    const [data, setData] = useState(workData.isFirstVisit ? [] : workData.adminAllNotificationsData)
    const [loading, setLoading] = useState(workData.isFirstVisit ? true : false)

    useFocusEffect(
        React.useCallback(() => {
            if (workData.isFirstVisit) {
                store.dispatch(isFirstVisitRequest(false))
                getAllNotificationsFun()
            }
        }, [])
    );

    const getAllNotificationsFun = async () => {
        await getAdminNitification(userData.sessionUser.id)
            .then(res => {
                setLoading(false)
                setData(res.data.notifications)
                store.dispatch(notificationAdminCounterDataRequest(res.data.notificationAdminCounterData))
                store.dispatch(adminAllNotificationsDataRequest(res.data.notifications))
            })
    }

    const getFormattedDescription = (description) => {
        const words = description.split(' ');

        if (words.length < 8) {
            return description; // Show full description when showFullDescription is true or the description is 20 words or fewer
        } else {
            const truncatedDescription = words.slice(0, 5).join(' ');
            return truncatedDescription + '...'; // Show truncated description with ellipsis
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: 'white', paddingHorizontal: 20 }}>
            {loading && (<ActivityIndicator size="small" style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }} />)}
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {data?.length > 0 ? data?.map((value, index) => {

                    const timestamp = value.created_at;
                    const currentTime = moment();
                    let postTime

                    postTime = moment(timestamp).utc();

                    // Calculate time difference in minutes
                    const timeDifference = currentTime.diff(postTime, 'minutes');

                    let formattedTime;

                    if (timeDifference < 60) {
                        formattedTime = `${timeDifference}m ago`;
                    } else if (timeDifference < 24 * 60) {
                        formattedTime = `${Math.floor(timeDifference / 60)}h ago`;
                    } else {
                        formattedTime = postTime.fromNow();
                    }

                    const formatedMessage = getFormattedDescription(value.message)

                    return (
                        <TouchableOpacity key={index}
                            onPress={() => navigation.push('AdminNotificationsDetails', {
                                message: value.message,
                                time: formattedTime,
                                image: require('../assets/images/TRADIEAPPLOGO.png'),
                            })}

                        >
                            <View style={{ marginVertical: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
                                <View>
                                    <Text style={{
                                        fontSize: 18,
                                        fontStyle: 'normal',
                                        fontWeight: '700',
                                        lineHeight: 24,
                                        color: '#090A0A',
                                        marginTop: 5
                                    }}>{formatedMessage}</Text>
                                    <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}>by <Text
                                        style={{ fontWeight: '600' }}>admin</Text>  {'\u2022'}  <Text>{formattedTime}</Text></Text>
                                </View>
                                <View>
                                    <Image
                                        source={require('../assets/images/TRADIEAPPLOGO.png')}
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

export default Notifications