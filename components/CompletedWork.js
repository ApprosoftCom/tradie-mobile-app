import { View, Text, TouchableOpacity, Image, Dimensions } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux';
import { selectWorkData } from '../../redux/reducers/workReducer';
import { stateUserData } from '../../redux/reducers/userReducer';
import moment from 'moment';
import { IMAGEURL } from '../../redux/APIURLS/apiurls';

const CompletedWork = ({ navigation }) => {

    const { height, width } = Dimensions.get('window');

    const userData = useSelector(stateUserData)
    const workData = useSelector(selectWorkData)
    const data = workData.sessionUserWorkData

    const filteredData = data?.filter((item) =>
        item.status === 'Completed'
        &&
        (item.by === userData.sessionUser.id || item.assignto === userData.sessionUser.id)
    );

    return (
        <>
            {data?.filter((item) =>
                item.status === 'Completed'
                &&
                (item.by === userData.sessionUser.id || item.assignto === userData.sessionUser.id)
            )
                .map((value, index) => {
                    const coverImage = value.images[0]
                    const timestamp = value.created_at
                    const currentTime = moment()
                    const postTime = moment(timestamp).utc()

                    const timeDifference = currentTime.diff(postTime, 'minutes')

                    let formattedTime

                    if (timeDifference < 60) {
                        formattedTime = `${timeDifference}m ago`
                    } else if (timeDifference < 24 * 60) {
                        formattedTime = `${Math.floor(timeDifference / 60)}h ago`
                    } else {
                        formattedTime = postTime.fromNow()
                    }

                    const getUserNameById = userData.users.find((item) => item.id === value.by)
                    const getUserAssignTo = userData.users.find((item) => item.id === value.assignto)

                    return (
                        <TouchableOpacity
                            key={index}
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
                                    description: value.description,
                                    statusQuery: 'Success'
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
                                    {value.assignto === userData.sessionUser.id ?
                                        <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}>
                                            by <Text style={{ fontWeight: '600' }}>{getUserNameById?.firstname} {getUserNameById?.lastname}</Text>
                                            <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}> {formattedTime}</Text>
                                        </Text>
                                        :
                                        <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}>
                                            assign to <Text style={{ fontWeight: '600' }}>{getUserAssignTo?.firstname} {getUserAssignTo?.lastname}</Text>
                                            <Text>{value.time}</Text>
                                        </Text>
                                    }
                                    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                        <View style={{
                                            backgroundColor: '#ECFCE5',
                                            paddingVertical: 8,
                                            paddingHorizontal: 16,
                                            borderRadius: 50,
                                            marginTop: 8,
                                        }}>
                                            <Text
                                                style={{
                                                    fontSize: 16,
                                                    fontStyle: 'normal',
                                                    fontWeight: 400,
                                                    lineHeight: 16,
                                                    color: '#198155'
                                                }}
                                            >Completed</Text>
                                        </View>
                                    </View>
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
                    )
                })}
            {filteredData && filteredData.length <= 0 && (
                <View style={{ height: height - 205, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ color: '#6C7072' }}>No activity found!</Text>
                </View>
            )}
        </>
    )
}

export default CompletedWork