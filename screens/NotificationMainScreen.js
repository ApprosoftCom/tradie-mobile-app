import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StatusBar,
    StyleSheet,
    TouchableWithoutFeedback,
    TouchableOpacity,
    SafeAreaView,
} from 'react-native';
import DrawerContent from './DrawerContent';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { userLoadFailed, userLogoutRequest, userLogoutSuccess } from '../../redux/reducers/userReducer';
import { useFocusEffect } from '@react-navigation/native';
import store from '../../redux/store';
import { callToDatabaseFun } from '../../redux/actions/userAction';
import AsyncStorage from "@react-native-async-storage/async-storage"
import { clearUpdateLocationRequest, clearAuthLocationRequest } from '../../redux/reducers/locationReducer';
import { useNavigation } from '@react-navigation/native';
import NotificationsTabs from '../components/NotificationsTabs';


const NotificationMainScreen = () => {


    const [drawerVisible, setDrawerVisible] = useState(false);


    const navigationMain = useNavigation()

    useFocusEffect(
        React.useCallback(() => {
            setDrawerVisible(false);
            callToDatabase()
        }, [])
    );

    const callToDatabase = async () => {
        await callToDatabaseFun()
            .then(res => {
                if (res.data.status === 200) {
                    console.log('hye')
                } else {
                    store.dispatch(userLoadFailed(
                        res.data.message
                    ))
                    store.dispatch(userLogoutRequest())
                    store.dispatch(userLogoutSuccess())
                    store.dispatch(clearUpdateLocationRequest())
                    store.dispatch(clearAuthLocationRequest())
                    AsyncStorage.setItem('token', '')
                    navigationMain.navigate('Auth')
                }
            })
    }

    const openDrawer = () => {
        setDrawerVisible(!drawerVisible);
    };

    const closeDrawer = () => {
        setDrawerVisible(false);
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            {drawerVisible && <DrawerContent onClose={closeDrawer} />}
            <View style={{ paddingHorizontal: 20, backgroundColor: 'white' }}>
                <View style={styles.inputMainContainer}>
                    <TouchableWithoutFeedback>
                        <View style={styles.inputContainer}>
                            <Text style={{ fontSize: 24, color: 'black', fontWeight: '600' }}>All Notifications</Text>
                        </View>
                    </TouchableWithoutFeedback>
                    <View>
                        <TouchableOpacity onPress={openDrawer} style={styles.toggleButton}>
                            <Ionicons name="menu" size={30} color="#6C7072" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            <NotificationsTabs />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    inputMainContainer: {
        marginVertical: 8,
        flexDirection: 'row',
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
    buttonContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        bottom: 20,
        right: 20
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

export default NotificationMainScreen;
