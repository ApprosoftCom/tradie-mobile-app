import {
    View,
    Text,
    StyleSheet,
    StatusBar,
    TouchableOpacity,
    TextInput,
    ToastAndroid,
    ScrollView,
    SafeAreaView
} from 'react-native'
import React, { useState } from 'react'
import Feather from 'react-native-vector-icons/Feather'
import { useSelector } from 'react-redux'
import { selectSearchAllData, outerSearchRequest, customSearchRequest } from '../../redux/reducers/searchReducer'
import store from '../../redux/store'
import DrawerContent from './DrawerContent';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useFocusEffect } from '@react-navigation/native';
import { selectWorkData } from '../../redux/reducers/workReducer';
import Toast from 'react-native-toast-message'

const GeneralSearch = ({ navigation }) => {

    const allSearchesData = useSelector(selectSearchAllData)
    const recentSearches = allSearchesData.recentSearches

    const [searchValue, setSearchValue] = useState('')
    const workData = useSelector(selectWorkData)
    const [trades, setTrades] = useState(workData.professions)

    const customSearch = async () => {
        if (!searchValue) {
            Toast.show({
                type: 'success',
                text1: 'Please fill out the search field!',
                position: 'bottom'
            });
            //ToastAndroid.show('Please fill out the search field!', ToastAndroid.LONG)
        } else {
            store.dispatch(customSearchRequest())
            store.dispatch(outerSearchRequest({
                outerSearchData: searchValue,
                recentSearches: searchValue
            }))
            navigation.push('GeneralSearchResult', {
                parameter: searchValue
            })
        }
    }

    const outerSearchFun = (item) => {
        store.dispatch(outerSearchRequest({
            outerSearchData: item,
            recentSearches: item
        }))
        navigation.push('GeneralSearchResult', {
            parameter: item
        })
    }

    const [drawerVisible, setDrawerVisible] = useState(false);

    const openDrawer = () => {
        setDrawerVisible(!drawerVisible);
    };

    useFocusEffect(
        React.useCallback(() => {
            setDrawerVisible(false);
        }, [])
    );

    const closeDrawer = () => {
        setDrawerVisible(false);
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            {drawerVisible && <DrawerContent onClose={closeDrawer} />}
            <View style={{ paddingHorizontal: 20, backgroundColor: 'white' }}>
                <View style={styles.inputMainContainer}>
                    <View style={styles.inputContainer}>
                        <TouchableOpacity onPress={customSearch}>
                            <Feather name="search" size={20} color="#000" style={styles.icon} />
                        </TouchableOpacity>
                        <TextInput
                            placeholder='Search Work'
                            style={styles.cleanSearch}
                            value={searchValue}
                            onChangeText={(text) => setSearchValue(text)}
                            placeholderTextColor={'#6C7072'}
                        />
                    </View>
                    <View>
                        <TouchableOpacity onPress={openDrawer} style={styles.toggleButton}>
                            <Ionicons name="menu" size={30} color="#6C7072" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            <View style={{ flex: 1, backgroundColor: 'white', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 30 }}>
                <View style={{
                    marginVertical: 10
                }}>
                    <Text style={{
                        fontSize: 16,
                        fontStyle: 'normal',
                        fontWeight: 700,
                        lineHeight: 20,
                        color: 'black'
                    }}>Recent Searches</Text>
                </View>
                {recentSearches.length > 0 ? recentSearches.map((item, index) => (
                    <View>
                        <TouchableOpacity onPress={() => outerSearchFun(item)}>
                            <Text style={{ marginVertical: 8, fontSize: 16, color: '#6C7072' }}>{item}</Text>
                        </TouchableOpacity>
                    </View>
                ))
                    :
                    <Text>No recent Search</Text>
                }
                <View style={{
                    marginTop: 20,
                    marginBottom: 10
                }}>
                    <Text style={{
                        fontSize: 16,
                        fontStyle: 'normal',
                        fontWeight: 700,
                        lineHeight: 20,
                        color: 'black'
                    }}>Trades</Text>
                </View>

                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                >
                    {trades.map((item, index) => (
                        <View key={index}>
                            <TouchableOpacity onPress={() => outerSearchFun(item.trade)}>
                                <Text style={{ marginVertical: 8, fontSize: 16, color: '#090A0A', textTransform: 'capitalize' }}>{item.trade}</Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </ScrollView>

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
        borderColor: '#E3E5E5',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 8,
        backgroundColor: '#F2F4F5',
        height: 45,
        marginRight: 20
    },
    icon: {
        marginRight: 8,
    },
    searchBtnContainer: {
        paddingVertical: 6,
    },
    inputSearchBtn: {
        fontSize: 18,
        flex: 1,
        color: '#6C7072'
    },
    cleanSearch: {
        color: 'black',
        fontSize: 18,
    }
});

export default GeneralSearch