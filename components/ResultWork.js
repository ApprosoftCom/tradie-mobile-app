import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    TouchableOpacity,
    Image,
    StatusBar,
    StyleSheet,
    ToastAndroid
} from 'react-native'
import React, { useState } from 'react'
import axios from 'axios';
import { useSelector } from 'react-redux'
import { stateUserData } from '../../redux/reducers/userReducer'
import moment from 'moment'
import { useFocusEffect } from '@react-navigation/native';
import { ACTIONURL, IMAGEURL } from '../../redux/APIURLS/apiurls';
import { selectSearchAllData } from '../../redux/reducers/searchReducer';
import Toast from 'react-native-toast-message'


const ResultWork = ({ param, navigation, people, work }) => {

    const allSearchData = useSelector(selectSearchAllData)

    const userData = useSelector(stateUserData)

    const [generalLoader, setGeneralLoader] = useState(true)

    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [noAgain, setNotAgain] = useState(false)

    const loadMoreData = async () => {
        setLoading(true);
        load()
    };

    const load = async () => {
        if (loading || !hasMore) {
            return;
        }

        try {
            const parseData = userData.sessionUser
            const searchData = {
                trade: param,
                work: true
            }
            const queryString = Object.keys(searchData)
                .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(searchData[key]))
                .join('&');
            await axios.get(`${ACTIONURL}/search-paginated-data?page=${page + 1}&id=${parseData.id}&&${queryString}`)
                .then(res => {
                    // const newData = res.data.workAll.data;
                    const newData = res.data.workAll;
                    if (newData.length > 0) {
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
                });
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            setGeneralLoader(true)
            // Fetch data or any other side effect
            if (work || people) {
                setData(work)
                setGeneralLoader(false)
            } else {
                getAllWork(page);
            }

        }, []) // Ensure to include all dependencies, like page, that are used in the effect
    );

    const getAllWork = async (page) => {
        const parseData = userData.sessionUser
        if (allSearchData.customSearch) {
            const searchData = {
                trade: param,
                work: true,
            }
            const queryString = Object.keys(searchData)
                .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(searchData[key]))
                .join('&');
            await axios.get(`${ACTIONURL}/customSearch?page=${page}&id=${parseData.id}&&${queryString}`)
                .then(res => {
                    setGeneralLoader(false)
                    setData(res.data.workAll)
                    setLoading(false)
                })
        } else {
            const searchData = {
                trade: param,
                work: true,
            }
            const queryString = Object.keys(searchData)
                .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(searchData[key]))
                .join('&');
            await axios.get(`${ACTIONURL}/search-paginated-data?page=${page}&id=${parseData.id}&&${queryString}`)
                .then(res => {
                    setGeneralLoader(false)
                    setData(res.data.workAll)
                    setLoading(false)
                })
        }
    }

    const renderFooter = () => {
        return (
            loading ?
                <View style={{
                    marginTop: 10,
                    marginBottom: 10,
                    alignItems: 'center',
                }}>
                    <ActivityIndicator size={'small'} />
                    <Text style={{ fontSize: 14, marginTop: 12, }}>Loading data...</Text>
                </View> : null
        )
    }

    return (
        <>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8, marginTop: 20 }}>
                {allSearchData.outerSearch ?
                    <View
                        style={{
                            backgroundColor: '#E7E7FF',
                            borderRadius: 32,
                            paddingVertical: 8,
                            paddingHorizontal: 16
                        }}
                    >
                        <Text style={{ color: '#6B4EFF', fontSize: 16 }}>{allSearchData.outerSearchData}</Text>
                    </View>
                    :
                    <>
                        {Object.entries(allSearchData.filterSearchData).map(([index, value]) => (
                            <View key={index}
                                style={{
                                    backgroundColor: '#E7E7FF',
                                    borderRadius: 32,
                                    paddingVertical: 8,
                                    paddingHorizontal: 16
                                }}
                            >
                                <Text style={{ color: '#6B4EFF', fontSize: 16 }}>{value}</Text>
                            </View>
                        ))}
                    </>
                }
            </View>

            {generalLoader && <ActivityIndicator color='black' size='small' style={styles.loadingIndicator} />}
            {people && work?.length === 0 ?
                <Text style={{ textAlign: 'center', marginTop: 30, color: '#6C7072' }}>No Activity!</Text>
                :
                (!data || data.length === 0) && !generalLoader ?
                    <Text style={{ textAlign: 'center', marginTop: 20, color: '#6C7072' }}>No Activity!</Text>
                    :
                    <FlatList
                        data={data}
                        keyExtractor={(item, index) => index.toString()}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item, index }) => {

                            const parseImage = JSON.parse(item.images)
                            coverImage = parseImage[0]

                            const timestamp = item.created_at
                            const currentTime = moment()
                            const postTime = moment(timestamp).utc()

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
                                <TouchableOpacity
                                    style={{
                                        flexGrow: 1
                                    }}
                                    key={index}
                                    onPress={() => navigation.push('WorkDetail', {
                                        trade: item.trade,
                                        title: item.title,
                                        description: item.description,
                                        by: item.by,
                                        time: item.created_at,
                                        location: item.location,
                                        images: parseImage,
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
                                            }}>{item.trade}</Text>
                                            <Text style={{
                                                fontSize: 18,
                                                fontStyle: 'normal',
                                                fontWeight: '700',
                                                lineHeight: 24,
                                                color: '#090A0A',
                                                marginTop: 5
                                            }}>{item.title}</Text>
                                            <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}>by <Text style={{ fontWeight: '600' }}>{getUserNameById.firstname} {getUserNameById.lastname}</Text>  {'\u2022'}  <Text>{formattedTime}</Text></Text>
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
                        ListFooterComponent={hasMore && data.length > 0 ? renderFooter : ''}
                        onEndReached={hasMore && data.length > 0 ? loadMoreData : ''}
                        onEndReachedThreshold={0}
                    />
            }
        </>
    )
}

const styles = StyleSheet.create({
    loadingIndicator: {
        // position: 'absolute',
        // top: '18%',
        // left: '50%',
        // marginLeft: -20, // Adjust based on the loading indicator size
        // marginTop: -20, // Adjust based on the loading indicator size
        zIndex: 1,
    }
});

export default ResultWork