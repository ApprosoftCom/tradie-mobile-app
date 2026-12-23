import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    TouchableOpacity,
    Image,
    StatusBar,
    StyleSheet,
    TouchableWithoutFeedback
} from 'react-native'
import React, { useState, useEffect } from 'react'
import axios from 'axios';
import Feather from 'react-native-vector-icons/Feather'
import { useSelector } from 'react-redux'
import { selectHomeLocation } from '../../redux/reducers/locationReducer';
import { ACTIONURL, IMAGEURL } from '../../redux/APIURLS/apiurls';

const LoadMore = ({ navigation }) => {

    const location = useSelector(selectHomeLocation)

    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const loadMoreData = async () => {
        setLoading(true);
        setTimeout(() => {
            load()
        }, 1000)
    };

    const load = async () => {
        // if (loading || !hasMore) {
        //     return;
        // }

        try {
            await axios.get(`${ACTIONURL}/paginated-data?page=${page + 1}`)
                .then(res => {
                    const newData = res.data.workAll.data
                    if (res.data.workAll.data.length > 0) {
                        setData(prevData => [...prevData, ...newData]);
                        setPage(page + 1);
                    } else {
                        setHasMore(false);
                    }
                })
        } catch (error) {
            console.error('Error fetching data:');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getAllWork(page)
    }, [])

    const getAllWork = async (page) => {
        await axios.get(`${ACTIONURL}/paginated-data?page=${page}`)
            .then(res => {
                setData(res.data.workAll.data)
            })
    }

    const renderFooter = () => {
        return (
            loading ?
                <View style={{
                    marginTop: 50,
                    marginBottom: 50,
                    alignItems: 'center',
                }}>
                    <ActivityIndicator size={'large'} />
                    <Text style={{ fontSize: 14, marginTop: 12, }}>Loading data...</Text>
                </View> : null
        )
    }

    const noremaining = () => {
        return (
            <View style={{
                alignItems: 'center', backgroundColor: 'red', width: '80%', height: 60, marginLeft: 'auto', marginRight: 'auto',
                marginTop: 40, marginBottom: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 50
            }}>
                <Text style={{ fontSize: 14, fontWeight: 'bold', color: 'white' }}>No Remaining Product</Text>
            </View>
        )
    }

    const navigateToOtherPage = () => {
        // Your navigation logic here
        navigation.navigate('LocationSearch', 'Home');
    };

    return (
        <>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            <View style={{ paddingHorizontal: 20, backgroundColor: 'white' }}>
                <View style={styles.inputMainContainer}>
                    <TouchableWithoutFeedback onPress={navigateToOtherPage}>
                        <View style={styles.inputContainer}>
                            <Feather name="search" size={20} color="#000" style={styles.icon} />
                            <View style={styles.searchBtnContainer}>
                                <Text style={styles.inputSearchBtn}>Search Work</Text>
                            </View>
                        </View>
                    </TouchableWithoutFeedback>
                    {
                        location ?
                            <View style={styles.locationContainer}>
                                <Image source={require('../assets/images/icons/location.png')} />
                                <Text style={styles.locationContainerText}>{location}</Text>
                            </View>
                            : ''
                    }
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
                <View style={{ paddingHorizontal: 20, marginVertical: 10 }}>
                    <FlatList
                        data={data}
                        keyExtractor={(item, index) => index.toString()}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item, index }) => {

                            const coverImage = item.images[0]

                            return (
                                <TouchableOpacity key={index}
                                // onPress={() => navigation.push('WorkDetail', {
                                //     type: value.type,
                                //     work: value.work,
                                //     from: value.from,
                                //     time: value.time,
                                //     location: location
                                // })}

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
                                            <Text style={{ color: '#090A0A', marginTop: 5, fontSize: 14 }}>by <Text style={{ fontWeight: '600' }}>{item.by}</Text>  {'\u2022'}  <Text>{item.created_at}</Text></Text>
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
                        ListFooterComponent={hasMore ? renderFooter : noremaining}
                        onEndReached={hasMore ? loadMoreData : ''}
                        onEndReachedThreshold={0}
                    />
                </View>
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    inputMainContainer: {
        marginVertical: 8,
        width: '100%',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderColor: '#E3E5E5',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 8,
        backgroundColor: '#F2F4F5',
        height: 40,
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
    }
});

export default LoadMore