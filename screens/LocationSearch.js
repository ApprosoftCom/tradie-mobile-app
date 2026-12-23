import React, { useState } from 'react';
import {
    View,
    StatusBar,
    StyleSheet,
    TouchableOpacity,
    Text,
    Image,
    ActivityIndicator
} from 'react-native';
import Ionic from 'react-native-vector-icons/Ionicons';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import Feather from 'react-native-vector-icons/Feather'
import store from '../../redux/store';
import { homeLocationRequest, authLocationRequest, addWorkLocationRequest, updateLocationRequest } from '../../redux/reducers/locationReducer';
import { SafeAreaView } from 'react-native-safe-area-context';


const LocationSearch = ({ navigation, route }) => {

    const [loading, setLoading] = useState(false)
    const [rowLoading, setRowLoading] = useState(true)
    const [searchInput, setSearchInput] = useState('');
    const [isInputFocused, setIsInputFocused] = useState(false);

    const renderRow = (rowData, details) => {
        const hasData = rowData ? true : false
        setRowLoading(!hasData);
        return (
            <View style={styles.row}>
                <View style={styles.iconContainer}>
                    <Image source={require('../assets/images/icons/locationDark.png')} />
                </View>
                <View style={styles.descriptionContainer}>
                    <Text style={styles.descriptionText}>{rowData.description}</Text>
                </View>
            </View>
        );
    };

    const renderLeftButton = () => (
        <View style={styles.mapIconContainer}>
            <Feather name="search" size={20} color="#000" style={styles.icon} />
        </View>
    );

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white', paddingHorizontal: 20 }}>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            <View style={{ flex: 1 }}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionic name="chevron-back-outline" style={styles.arrowBack} />
                    </TouchableOpacity>
                </View>
                <View style={styles.titleContainer}>
                    <Text style={styles.pageTitle}>Find nearby</Text>
                    <Text style={styles.pageDesc}>Enter your location to find work.</Text>
                </View>
                <View style={styles.container}>
                    <GooglePlacesAutocomplete
                        placeholder="Search"
                        enablePoweredByContainer={false}
                        onPress={(data, details = null) => {
                            setSearchInput(data.description);
                            setLoading(true)
                            setRowLoading(true)
                            if (route.params === 'Auth') {
                                store.dispatch(authLocationRequest({
                                    location: data.description,
                                    origin: details.geometry.location
                                }))
                                navigation.goBack()
                            } else if (route.params === 'Update') {
                                console.log('goo')
                                store.dispatch(updateLocationRequest({
                                    location: data.description,
                                    origin: details.geometry.location
                                }))
                                navigation.goBack()
                            }
                            else if (route.params === 'AddWork') {
                                store.dispatch(addWorkLocationRequest({
                                    location: data.description,
                                    origin: details.geometry.location
                                }))
                                navigation.goBack()
                            } else {
                                store.dispatch(homeLocationRequest(data.description))
                                navigation.goBack()
                            }
                        }}
                        query={{
                            key: 'AIzaSyAGfY5HT9aJ8Z9-xwxYMW5PknodTNYazvw',
                            language: 'en',
                            components: 'country:uk',
                        }}
                        fetchDetails={true}
                        renderRow={renderRow}
                        renderLeftButton={renderLeftButton}
                        styles={{
                            textInputContainer: [styles.textInputContainer, { borderColor: isInputFocused ? '#6B4EFF' : '#E3E5E5' }],
                            textInput: styles.textInput,
                            listView: styles.listView,
                        }}
                        textInputProps={{
                            onFocus: () => setIsInputFocused(true),
                            onBlur: () => setIsInputFocused(false),
                            placeholderTextColor: '#6C7072',
                        }}

                    />

                    {loading && rowLoading && searchInput.trim().length > 0 ? (
                        <ActivityIndicator color='black' size='small' style={styles.loadingIndicator} />
                    ) : (
                        ''
                    )}
                    {rowLoading && isInputFocused ? (
                        <ActivityIndicator color='black' size='small' style={styles.loadingIndicatorRow} />
                    ) : (
                        ''
                    )}
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        paddingVertical: 15,
        alignItems: 'center',
    },
    arrowBack: {
        fontSize: 22,
        color: 'black',
    },
    pageTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'black',
    },
    pageDesc: {
        marginBottom: 15,
        color: '#6C7072',
    },

    // Search Styling start here
    mapIconContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: 15,
        paddingRight: 5,
    },
    container: {
        flex: 1,
        marginTop: 9,
        paddingHorizontal: 1
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 5,
    },
    iconContainer: {
        marginRight: 10,
    },
    descriptionContainer: {
        flex: 1,
        width: '90%',
        maxWidth: '90%'
    },
    descriptionText: {
        fontSize: 16,
        color: 'black',
    },
    textInputContainer: {
        borderWidth: 2,
        borderRadius: 8,
    },
    textInput: {
        marginLeft: 0,
        marginRight: 0,
        height: 48,
        color: '#5d5d5d',
        fontSize: 16,
        color: 'black',
    },
    listView: {
        position: 'absolute',
        top: 58,
        left: 0,
    },
    loadingIndicator: {
        position: 'absolute',
        top: '20%',
        left: '50%',
        marginLeft: -20, // Adjust based on the loading indicator size
        marginTop: -20, // Adjust based on the loading indicator size
        zIndex: 1,
    },
    loadingIndicatorRow: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginLeft: -20, // Adjust based on the loading indicator size
        marginTop: -20, // Adjust based on the loading indicator size
        zIndex: 1,
    }
});

export default LocationSearch;
