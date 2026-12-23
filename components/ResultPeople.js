import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Image,
    FlatList,
    ActivityIndicator,
    ToastAndroid
} from 'react-native'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { stateUserData } from '../../redux/reducers/userReducer'
import axios from 'axios'
import { useFocusEffect } from '@react-navigation/native';
import { ACTIONURL, IMAGEURL } from '../../redux/APIURLS/apiurls'
import { selectSearchAllData } from '../../redux/reducers/searchReducer';
import Toast from 'react-native-toast-message'


const ResultPeople = ({ param, people, work, navigation }) => {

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
        setTimeout(() => {
            load()
        }, 1000)
    };

    const load = async () => {
        try {
            const parseData = userData.sessionUser
            const searchData = {
                trade: param,
                people: true
            }
            const queryString = Object.keys(searchData)
                .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(searchData[key]))
                .join('&');
            await axios.get(`${ACTIONURL}/search-paginated-data?page=${page + 1}&id=${parseData.id}&&${queryString}`)
                .then(res => {
                    const newData = res.data.allPeople.data
                    if (res.data.allPeople.data.length > 0) {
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
            setGeneralLoader(true)
            // Fetch data or any other side effect
            if (work || people && allSearchData.filterSearch === true) {
                setData(people)
                setGeneralLoader(false)
            } else {
                getAllWork(page);
            }

        }, []) // Ensure to include all dependencies, like page, that are used in the effect
    );

    const getAllWork = async (page) => {
        const parseData = userData.sessionUser
        if (allSearchData.customSearch) {
            // console.log('pop os value')
            const searchData = {
                trade: param,
                people: true
            }
            const queryString = Object.keys(searchData)
                .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(searchData[key]))
                .join('&');
            await axios.get(`${ACTIONURL}/customSearch?page=${page}&id=${parseData.id}&&${queryString}`)
                .then(res => {
                    setGeneralLoader(false)
                    setData(res.data.allPeople)
                    setLoading(false)
                })
        } else {
            const searchData = {
                trade: param,
                people: true
            }
            const queryString = Object.keys(searchData)
                .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(searchData[key]))
                .join('&');
            await axios.get(`${ACTIONURL}/search-paginated-data?page=${page}&id=${parseData.id}&&${queryString}`)
                .then(res => {
                    setGeneralLoader(false)
                    setData(res.data.allPeople.data)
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
            <View style={styles.container}>

                <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 }}>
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
                {people?.length === 0 && work ?
                    <Text style={{ textAlign: 'center', marginTop: 20, color: '#6C7072' }}>No Activity!</Text>
                    :
                    !data || data?.length === 0 && !generalLoader ?
                        <Text style={{ textAlign: 'center', marginTop: 20, color: '#6C7072' }}>No Activity!</Text>
                        :
                        <FlatList
                            data={data}
                            keyExtractor={(item, index) => index.toString()}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item, index }) => {
                                return (
                                    <TouchableOpacity key={index} style={{
                                        marginVertical: 10,
                                        flexDirection: 'row'
                                    }}
                                        onPress={() => navigation.push('GeneralPeopleProfile', {
                                            getUserNameById: item
                                        })}
                                    >
                                        <View>
                                            {item.profile ?
                                                <Image source={{ uri: `${IMAGEURL}/` + item.profile }}
                                                    style={{
                                                        width: 40,
                                                        height: 40,
                                                        borderRadius: 100,
                                                    }}
                                                />
                                                :
                                                <Image source={require('../assets/images/icons/default.png')}
                                                    style={{
                                                        width: 40,
                                                        height: 40,
                                                        borderRadius: 100,
                                                    }}
                                                />
                                            }
                                        </View>
                                        <View style={{ marginVertical: 4, paddingHorizontal: 10 }}>
                                            <Text style={{
                                                fontSize: 16,
                                                fontStyle: 'normal',
                                                fontWeight: 400,
                                                lineHeight: 16,
                                                color: '#090A0A',
                                                paddingBottom: 5
                                            }}>{item.firstname} {item.lastname}</Text>
                                            <Text style={{
                                                fontSize: 14,
                                                fontStyle: 'normal',
                                                fontWeight: 400,
                                                lineHeight: 16,
                                                color: '#72777A'
                                            }}>{item.location}</Text>
                                        </View>
                                    </TouchableOpacity>
                                )
                            }}
                            ListFooterComponent={data.length > 0 && hasMore ? renderFooter : ''}
                            onEndReached={data.length > 0 && hasMore ? loadMoreData : ''}
                            onEndReachedThreshold={0.1}
                            contentContainerStyle={{ paddingBottom: 50 }}
                        />
                }
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        marginVertical: 10
    },
    loadingIndicator: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        // position: 'absolute',
        // top: '150%',
        // left: '50%',
        // marginLeft: -20, // Adjust based on the loading indicator size
        // marginTop: -20, // Adjust based on the loading indicator size
        zIndex: 1,
    }
});

export default ResultPeople