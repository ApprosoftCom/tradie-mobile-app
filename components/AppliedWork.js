import {
    View,
    Text,
    TouchableOpacity,
    Image,
    ToastAndroid,
    Dimensions
} from 'react-native'
import React, { useState } from 'react'
import { useSelector } from 'react-redux';
import { selectWorkData } from '../../redux/reducers/workReducer';
import { stateUserData } from '../../redux/reducers/userReducer';
import moment from 'moment';
import { IMAGEURL } from '../../redux/APIURLS/apiurls';
import { cancelJob } from '../../redux/actions/workAction';
import store from '../../redux/store';
import { workPostedSuccess } from '../../redux/reducers/workReducer';
import UniversalModal from './UniversalModal';
import Toast from 'react-native-toast-message'

const AppliedWork = ({ navigation }) => {

    const { height, width } = Dimensions.get('window');

    // Modal code
    const [isVisible, setIsVisible] = useState(false)
    const [postId, setPostId] = useState('')
    const [loading, setLoading] = useState(false)

    const userData = useSelector(stateUserData)
    const workData = useSelector(selectWorkData)
    const data = workData.sessionUserWorkData


    const filteredData = data?.filter((item) =>
        item.by !== userData.sessionUser.id &&
        (
            (item.assignto === userData.sessionUser.id && item.status === 'Applied') ||
            item.appliedby.includes(userData.sessionUser.id.toString())
        ) &&
        item.completedby === 0)


    const handleSecretCodeYesPress = async () => {
        setLoading(true)
        await cancelJob(postId, userData.sessionUser.id)
            .then(res => {
                if (res.data.status === 200) {
                    console.log(res.data.chat)
                    Toast.show({
                        type: 'success',
                        text1: res.data.message,
                        position: 'bottom'
                    })
                    //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                    store.dispatch(workPostedSuccess(res.data.sessionUserWorkData))
                    setTimeout(() => {
                        setLoading(false)
                        setIsVisible(false)
                    }, 1000)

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
        setIsVisible(false);
    };

    const handleSecretCodeNoPress = () => {
        setIsVisible(false)
    }

    const cancelPopUp = (id, cancel) => {
        if (!cancel) {
            setPostId(id)
            setIsVisible(true)
        }
    }


    return (
        <>
            <UniversalModal
                isVisible={isVisible}
                message={'Are you sure you want to cancel this job application?'}
                handleNoPress={handleSecretCodeNoPress}
                handleYesPress={handleSecretCodeYesPress}
                loading={loading}
                action={'Question'}
            />

            {data?.filter((item) =>
                item.by !== userData.sessionUser.id &&
                (
                    (item.assignto === userData.sessionUser.id && item.status === 'Applied') ||
                    item.appliedby.includes(userData.sessionUser.id.toString())
                ) &&
                item.completedby === 0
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

                    const appliedByUser = value.appliedby.includes(userData.sessionUser.id.toString())
                    const canceledByUser = value.canceledby.includes(userData.sessionUser.id.toString())

                    return (

                        <TouchableOpacity
                            key={index}
                            onPress={() =>
                                navigation.push('WorkDetail', {
                                    postId: value.id,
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
                                    statusQuery: appliedByUser && value.assignto !== userData.sessionUser.id ? 'Applied' : 'In Progress'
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

                                    <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}>
                                        by <Text style={{ fontWeight: '600' }}>{getUserNameById?.firstname} {getUserNameById?.lastname}</Text>
                                        <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}> {formattedTime}</Text>
                                    </Text>

                                    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                        <View style={{
                                            backgroundColor: appliedByUser && value.assignto !== userData.sessionUser.id ? '#C9F0FF' : '#FFEFD7',
                                            paddingVertical: 8,
                                            paddingHorizontal: 16,
                                            borderRadius: 50,
                                            marginTop: 8,
                                        }}>
                                            {
                                                appliedByUser && value.assignto !== userData.sessionUser.id ?

                                                    <Text
                                                        style={{
                                                            fontSize: 16,
                                                            fontStyle: 'normal',
                                                            fontWeight: 400,
                                                            lineHeight: 16,
                                                            color: '#0065D0'
                                                        }}
                                                    >Applied</Text>
                                                    :
                                                    <Text
                                                        style={{
                                                            fontSize: 16,
                                                            fontStyle: 'normal',
                                                            fontWeight: 400,
                                                            lineHeight: 16,
                                                            color: '#A05E03'
                                                        }}
                                                    >In Progress</Text>

                                            }
                                        </View>
                                        {appliedByUser && value.assignto !== userData.sessionUser.id ?
                                            <TouchableOpacity
                                                onPress={() => cancelPopUp(value.id, canceledByUser)}
                                                style={{
                                                    borderRadius: 50,
                                                    marginTop: 8,
                                                    marginHorizontal: 5,
                                                    flexDirection: 'row',
                                                    alignItems: 'center',
                                                    zIndex: 999
                                                }}>
                                                <Text style={{
                                                    paddingHorizontal: 16,
                                                    color: canceledByUser ? 'red' : '#6B4EFF',
                                                    fontSize: 16,
                                                    fontStyle: 'normal',
                                                    fontWeight: 500,
                                                }}>{canceledByUser ? 'Canceled...' : 'Cancel'}</Text>
                                            </TouchableOpacity>

                                            : ''}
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

export default AppliedWork