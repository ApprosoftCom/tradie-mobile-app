import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    TouchableOpacity,
    Image,
    StatusBar,
    StyleSheet,
    TouchableWithoutFeedback,
    ToastAndroid,
    SafeAreaView,
} from 'react-native'
import React, { useState, useRef } from 'react'
import axios from 'axios';
import { useSelector } from 'react-redux'
import { selectHomeLocation } from '../../redux/reducers/locationReducer'
import { stateUserData, userLoadFailed, userLogoutRequest, userLogoutSuccess } from '../../redux/reducers/userReducer'
import moment from 'moment'
import store from '../../redux/store';
import { useFocusEffect } from '@react-navigation/native';
import { IMAGEURL, ACTIONURL } from '../../redux/APIURLS/apiurls';
import DrawerContent from './DrawerContent';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { callToDatabaseFun } from '../../redux/actions/userAction';
import AsyncStorage from "@react-native-async-storage/async-storage"
import { clearUpdateLocationRequest, clearAuthLocationRequest } from '../../redux/reducers/locationReducer';
import { useNavigation } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign'
import Toast from 'react-native-toast-message'

const Feed = ({ navigation }) => {

    const flatListRef = useRef(null);
    const location = useSelector(selectHomeLocation)
    const userData = useSelector(stateUserData)

    const navigationMain = useNavigation()

    const [generalLoader, setGeneralLoader] = useState(false)

    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [noAgain, setNotAgain] = useState(false)

    const loadMoreData = async () => {
        setLoading(true);
        setTimeout(() => {
            load()
        }, 1000)
    };

    const load = async () => {
        if (loading || !hasMore) {
            return;
        }

        try {
            const parseData = userData.sessionUser;
            const searchData = {
                location: location
            };
            const queryString = Object.keys(searchData)
                .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(searchData[key]))
                .join('&');
            await axios.get(`${ACTIONURL}/paginated-data?page=${page + 1}&id=${parseData.id}&&${queryString}`)
                .then(res => {
                    const newData = res.data.workAll.data
                    if (res.data.workAll.data.length > 0) {
                        setData(prevData => [...prevData, ...newData]);
                        setPage(page + 1);
                    } else {
                        setHasMore(false);
                        if (!noAgain) {
                            Toast.show({
                                type: 'success',
                                text1: 'No more data',
                                position: 'bottom'
                            });
                            //ToastAndroid.showWithGravity("No more data", ToastAndroid.SHORT, ToastAndroid.CENTER);
                            setNotAgain(true);
                        }
                    }
                })
        } catch (error) {
            console.error('Error fetching data:');
        } finally {
            setLoading(false);
        }
    }

    useFocusEffect(
        React.useCallback(() => {
            if (location !== null) {
                setGeneralLoader(true)
                flatListRef.current.scrollToOffset({ animated: true, offset: 0 })
                setPage(1)
                setData([])
                setLoading(false)
                setHasMore(true)
                const pagee = 1
                getAllWork(pagee)
            } else {
                setGeneralLoader(true)
                getAllWork(page)
            }
        }, [location])
    );

    const getAllWork = async (page) => {
        const parseData = userData.sessionUser;
        const searchData = {
            location: location
        };
        const queryString = Object.keys(searchData)
            .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(searchData[key]))
            .join('&');
        await axios.get(`${ACTIONURL}/getRelatedFeedFunCall?page=${page}&id=${parseData.id}&motive=${parseData.motive}&&${queryString}`)
            .then(res => {
                setGeneralLoader(false)
                setData(res.data.feedData.data)
            });
    };

    useFocusEffect(
        React.useCallback(() => {
            callToDatabase()
        }, [])
    );

    const callToDatabase = async () => {
        await callToDatabaseFun()
            .then(res => {
                if (res.data.status === 200) {
                    console.log('perfect')
                } else {
                    store.dispatch(userLoadFailed(
                        res.data.message
                    ))
                    store.dispatch(userLogoutRequest())
                    store.dispatch(userLogoutSuccess())
                    store.dispatch(clearUpdateLocationRequest())
                    store.dispatch(clearAuthLocationRequest())
                    AsyncStorage.setItem('token', '')
                    navigationMain.navigate('Auth');
                }
            })
    }

    const renderFooter = () => {
        return (
            loading ?
                <View style={{
                    marginTop: 10,
                    marginBottom: 10,
                    alignItems: 'center',
                }}>
                    <ActivityIndicator size={'large'} />
                    <Text style={{ fontSize: 14, marginTop: 12, }}>Loading data...</Text>
                </View> : null
        )
    }

    const [drawerVisible, setDrawerVisible] = useState(false);

    useFocusEffect(
        React.useCallback(() => {
            setDrawerVisible(false);
        }, [])
    );

    const openDrawer = () => {
        setDrawerVisible(!drawerVisible);
    };

    const closeDrawer = () => {
        setDrawerVisible(false);
    };

    const addFeed = () => {
        navigation.push('AddFeed')
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            {drawerVisible && <DrawerContent onClose={closeDrawer} />}
            <View style={{ paddingHorizontal: 20, backgroundColor: 'white' }}>
                <View style={styles.inputMainContainer}>
                    <TouchableWithoutFeedback>
                        <View style={styles.inputContainer}>
                            <Text style={{ fontSize: 24, color: 'black', fontWeight: '600' }}>All Feeds</Text>
                        </View>
                    </TouchableWithoutFeedback>
                    <View>
                        <TouchableOpacity onPress={openDrawer} style={styles.toggleButton}>
                            <Ionicons name="menu" size={30} color="#6C7072" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            <View
                style={{
                    borderBottomColor: '#F2F4F5',
                    borderBottomWidth: 4,
                    width: '100%',
                }}
            />
            <View style={{ flex: 1, backgroundColor: 'white' }}>
                {(data?.length < 1 || !data) && !generalLoader && (
                    <View style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                        padding: 20,
                        zIndex: 999
                    }}>
                        <Text>No Activity!</Text>
                    </View>
                )}
                {generalLoader && <ActivityIndicator color='black' size='small' style={styles.loadingIndicator} />}
                <View style={{ paddingHorizontal: 20, marginVertical: 10 }}>

                    <FlatList
                        ref={flatListRef}
                        data={data}
                        keyExtractor={(item, index) => index.toString()}
                        showsVerticalScrollIndicator={false}

                        renderItem={({ item, index }) => {

                            let coverImage
                            let images
                            // Check if imageData is a string or an array
                            if (typeof item.images === 'string') {
                                // If it's a string, use it directly
                                const parseImages = JSON.parse(item.images)
                                images = JSON.parse(item.images)
                                coverImage = parseImages[0]

                            } else {
                                // If it's an array, check if it has elements before accessing them
                                coverImage = item.images[0]
                                images = item.images
                            }

                            const timestamp = item.created_at;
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

                            const getUserNameById = userData.users.find((value) => value.id === item.by)

                            return (
                                <TouchableOpacity key={index}
                                    onPress={() => navigation.navigate('FeedDetail', {
                                        title: item.title,
                                        description: item.description,
                                        by: item.by,
                                        time: item.created_at,
                                        url: item.url,
                                        images: images
                                    })}

                                >
                                    <View style={{ width: '100%', marginVertical: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
                                        <View style={{ maxWidth: '60%' }}>
                                            <Text style={{
                                                fontSize: 18,
                                                fontStyle: 'normal',
                                                fontWeight: '700',
                                                lineHeight: 24,
                                                color: '#090A0A',
                                                marginTop: 5
                                            }}>{item.title}</Text>
                                            <Text style={{
                                                fontSize: 16,
                                                fontStyle: 'normal',
                                                fontWeight: '400',
                                                lineHeight: 24,
                                                color: '#090A0A',
                                                marginTop: 5
                                            }}>{item.url}</Text>
                                            {userData.sessionUser.id === item.by ?
                                                <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}>Created At <Text style={{ fontWeight: '600' }}> {formattedTime}</Text></Text>
                                                :
                                                <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}>by <Text onPress={() => navigation.navigate('GeneralPeopleProfile', {
                                                    getUserNameById: getUserNameById
                                                })} style={{ fontWeight: '600' }}>{getUserNameById?.firstname} {getUserNameById?.lastname}</Text>  {'\u2022'}  <Text>{formattedTime}</Text></Text>
                                            }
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
                        }}
                        ListFooterComponent={hasMore ? renderFooter : null}
                        onEndReached={hasMore && !loading ? loadMoreData : null}
                        onEndReachedThreshold={0.1}
                    />
                </View>
                {!userData.sessionUser.motive ?
                    <TouchableOpacity onPress={addFeed} style={styles.buttonContainer}>
                        <View style={styles.button}>
                            <AntDesign name="plus" size={24} color="#000" style={styles.plusIcon} />
                        </View>
                    </TouchableOpacity>
                    : ''}
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    inputMainContainer: {
        flexDirection: 'row',
        marginVertical: 8,
        width: '100%',
    },
    inputContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        paddingHorizontal: 8,
        height: 40,
        marginRight: 20
    },
    icon: {
        marginRight: 8,
    },
    input: {
        fontSize: 18,
        flex: 1, // Takes remaining width
        color: 'black'
    },
    searchBtnContainer: {
        paddingVertical: 6,
    },
    inputSearchBtn: {
        fontSize: 18,
        flex: 1,
        color: '#6C7072'
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10
    },
    locationContainerText: {
        fontSize: 16,
        fontStyle: 'normal',
        fontWeight: '400',
        paddingHorizontal: 8,
        width: '100%',
        color: '#6B4EFF'
    },
    loadingIndicator: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginLeft: -20, // Adjust based on the loading indicator size
        marginTop: -20, // Adjust based on the loading indicator size
        zIndex: 1,
    },
    buttonContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        bottom: 20,
        right: 20,
        zIndex: 999
    },
    button: {
        backgroundColor: '#6B4EFF', // Green color, you can customize
        padding: 15,
        borderRadius: 50, // Make it a circle
        elevation: 3,
    },
    plusIcon: {
        color: 'white',
    }
});

export default Feed