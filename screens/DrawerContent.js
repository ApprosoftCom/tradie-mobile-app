import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, TouchableWithoutFeedback, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Svg, { Path, Mask, G } from 'react-native-svg';
import Feather from 'react-native-vector-icons/Feather'
import Ionic from 'react-native-vector-icons/Ionicons'
import { useSelector } from 'react-redux';
import { isFirstVisitRequest, isFirstVisitJobRequest, selectWorkData, notificationCounterDataRequest, notificationAdminCounterDataRequest } from '../../redux/reducers/workReducer';
import { stateUserData, userLoadFailed, userLogoutRequest, userLogoutSuccess } from '../../redux/reducers/userReducer';
import { notificationCounter } from '../../redux/actions/workAction';
import store from '../../redux/store';
import Entypo from 'react-native-vector-icons/Entypo'
import { useFocusEffect } from '@react-navigation/native';
import { callToDatabaseFun } from '../../redux/actions/userAction';
import { clearUpdateLocationRequest, clearAuthLocationRequest } from '../../redux/reducers/locationReducer';
import AsyncStorage from "@react-native-async-storage/async-storage"
import MaterialIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import MaterialIcon from 'react-native-vector-icons/MaterialIcons'

const DrawerContent = ({ onClose }) => {

    const userData = useSelector(stateUserData)
    const workData = useSelector(selectWorkData)

    const navigation = useNavigation()

    const drawerWidth = 250;
    const animation = useRef(new Animated.Value(-drawerWidth)).current;

    const slideIn = () => {
        Animated.timing(animation, {
            toValue: 0,
            duration: 300,
            useNativeDriver: false,
        }).start();
    };

    const slideOut = () => {
        Animated.timing(animation, {
            toValue: -drawerWidth,
            duration: 300,
            useNativeDriver: false,
        }).start(() => onClose());
    };

    slideIn();

    const SettingIcon = ({ focused }) => (
        <Svg width={30} height={30} viewBox="0 0 24 24" fill="white">
            <Path d="M16.1954 6.83491L16.5704 7.48443V7.48443L16.1954 6.83491ZM18.9274 7.56696L19.5769 7.19196V7.19196L18.9274 7.56696ZM19.4274 8.43299L18.7779 8.80799L19.4274 8.43299ZM18.6954 11.165L19.0704 11.8146L18.6954 11.165ZM18.6954 12.8349L18.3204 13.4844L18.6954 12.8349ZM19.4274 15.567L20.077 15.942L19.4274 15.567ZM18.9274 16.433L18.2779 16.058L18.9274 16.433ZM16.1954 17.165L16.5704 16.5155L16.1954 17.165ZM8.30307 17.165L7.92807 16.5155H7.92807L8.30307 17.165ZM5.57102 16.433L6.22054 16.058H6.22054L5.57102 16.433ZM5.07102 15.567L4.4215 15.942H4.4215L5.07102 15.567ZM5.80307 12.8349L5.42807 12.1854H5.42807L5.80307 12.8349ZM5.80309 11.165L5.42809 11.8146H5.42809L5.80309 11.165ZM5.07104 8.43299L4.42152 8.05799H4.42152L5.07104 8.43299ZM5.57104 7.56696L6.22056 7.94196L5.57104 7.56696ZM8.30309 6.83491L7.92809 7.48443L8.30309 6.83491ZM11.7491 3.25C10.2304 3.25 8.99914 4.48122 8.99914 6H10.4991C10.4991 5.30964 11.0588 4.75 11.7491 4.75V3.25ZM12.7491 3.25H11.7491V4.75H12.7491V3.25ZM15.4991 6C15.4991 4.48122 14.2679 3.25 12.7491 3.25V4.75C13.4395 4.75 13.9991 5.30964 13.9991 6H15.4991ZM19.5769 7.19196C18.8176 5.87666 17.1357 5.426 15.8204 6.18539L16.5704 7.48443C17.1682 7.13925 17.9327 7.3441 18.2779 7.94196L19.5769 7.19196ZM20.0769 8.05799L19.5769 7.19196L18.2779 7.94196L18.7779 8.80799L20.0769 8.05799ZM19.0704 11.8146C20.3857 11.0552 20.8363 9.37329 20.0769 8.05799L18.7779 8.80799C19.1231 9.40585 18.9182 10.1703 18.3204 10.5155L19.0704 11.8146ZM20.077 15.942C20.8364 14.6267 20.3857 12.9448 19.0704 12.1854L18.3204 13.4844C18.9183 13.8296 19.1231 14.5941 18.7779 15.192L20.077 15.942ZM19.577 16.808L20.077 15.942L18.7779 15.192L18.2779 16.058L19.577 16.808ZM15.8204 17.8146C17.1357 18.5739 18.8176 18.1233 19.577 16.808L18.2779 16.058C17.9328 16.6559 17.1683 16.8607 16.5704 16.5155L15.8204 17.8146ZM12.7491 20.75C14.2679 20.75 15.4991 19.5188 15.4991 18H13.9991C13.9991 18.6904 13.4395 19.25 12.7491 19.25V20.75ZM11.7491 20.75H12.7491V19.25H11.7491V20.75ZM8.99914 18C8.99914 19.5188 10.2304 20.75 11.7491 20.75V19.25C11.0588 19.25 10.4991 18.6904 10.4991 18H8.99914ZM4.9215 16.808C5.68089 18.1233 7.36276 18.574 8.67807 17.8146L7.92807 16.5155C7.3302 16.8607 6.56571 16.6559 6.22054 16.058L4.9215 16.808ZM4.4215 15.942L4.9215 16.808L6.22054 16.058L5.72054 15.192L4.4215 15.942ZM5.42807 12.1854C4.11276 12.9448 3.66211 14.6267 4.4215 15.942L5.72054 15.192C5.37536 14.5941 5.5802 13.8296 6.17807 13.4844L5.42807 12.1854ZM4.42152 8.05799C3.66213 9.37329 4.11279 11.0552 5.42809 11.8146L6.17809 10.5155C5.58023 10.1703 5.37538 9.40585 5.72056 8.80799L4.42152 8.05799ZM4.92152 7.19196L4.42152 8.05799L5.72056 8.80799L6.22056 7.94196L4.92152 7.19196ZM8.67809 6.18539C7.36279 5.426 5.68091 5.87666 4.92152 7.19196L6.22056 7.94196C6.56574 7.3441 7.33023 7.13925 7.92809 7.48443L8.67809 6.18539ZM7.92809 7.48443C9.07082 8.14419 10.4991 7.31942 10.4991 6H8.99914C8.99914 6.16481 8.82074 6.26775 8.67809 6.18539L7.92809 7.48443ZM6.17807 13.4844C7.32077 12.8247 7.32085 11.1753 6.17809 10.5155L5.42809 11.8146C5.57079 11.8969 5.57083 12.103 5.42807 12.1854L6.17807 13.4844ZM10.4991 18C10.4991 16.6806 9.07085 15.8557 7.92807 16.5155L8.67807 17.8146C8.82069 17.7322 8.99914 17.8351 8.99914 18H10.4991ZM16.5704 16.5155C15.4277 15.8558 13.9991 16.6804 13.9991 18H15.4991C15.4991 17.8352 15.6776 17.7321 15.8204 17.8146L16.5704 16.5155ZM18.3204 10.5155C17.1776 11.1753 17.1777 12.8247 18.3204 13.4844L19.0704 12.1854C18.9276 12.103 18.9277 11.8969 19.0704 11.8146L18.3204 10.5155ZM13.9991 6C13.9991 7.31962 15.4277 8.14415 16.5704 7.48443L15.8204 6.18539C15.6775 6.26785 15.4991 6.16473 15.4991 6H13.9991ZM13.681 11.9999C13.681 12.7907 13.04 13.4318 12.2492 13.4318V14.9318C13.8684 14.9318 15.181 13.6191 15.181 11.9999H13.681ZM12.2492 13.4318C11.4584 13.4318 10.8174 12.7907 10.8174 11.9999H9.31738C9.31738 13.6191 10.63 14.9318 12.2492 14.9318V13.4318ZM10.8174 11.9999C10.8174 11.2092 11.4584 10.5681 12.2492 10.5681V9.06812C10.63 9.06812 9.31738 10.3807 9.31738 11.9999H10.8174ZM12.2492 10.5681C13.04 10.5681 13.681 11.2092 13.681 11.9999H15.181C15.181 10.3807 13.8684 9.06812 12.2492 9.06812V10.5681Z" fill={focused ? '#6B4EFF' : '#6C7072'} />
        </Svg>
    );


    useEffect(() => {
        notificationCounterFun()
    }, [])

    const notificationCounterFun = async () => {
        await notificationCounter(userData.sessionUser.id)
            .then(res => {
                if (res.data.notificationCounterData) {
                    store.dispatch(notificationCounterDataRequest(res.data.notificationCounterData))
                    store.dispatch(notificationAdminCounterDataRequest(res.data.notificationAdminCounterData))
                }
            })
    }

    useFocusEffect(
        React.useCallback(() => {
            callToDatabase()
        }, [])
    );

    const callToDatabase = async () => {
        await callToDatabaseFun()
            .then(res => {
                if (res.data.status === 200) {
                } else {
                    store.dispatch(userLoadFailed(
                        res.data.message
                    ))
                    store.dispatch(userLogoutRequest())
                    store.dispatch(userLogoutSuccess())
                    store.dispatch(clearUpdateLocationRequest())
                    store.dispatch(clearAuthLocationRequest())
                    AsyncStorage.setItem('token', '')
                    navigation.navigate('Auth')
                }
            })
    }

    return (
        <View style={styles.container}>
            <TouchableWithoutFeedback onPress={slideOut}>
                <View style={styles.overlay} />
            </TouchableWithoutFeedback>
            <Animated.View style={[styles.drawerContainer, { transform: [{ translateX: animation }] }]}>
                <TouchableOpacity onPress={() => {
                    navigation.navigate('Home2')
                    store.dispatch(isFirstVisitRequest(true))
                    store.dispatch(isFirstVisitJobRequest(true))
                }}
                    style={{ paddingHorizontal: 20, marginTop: -5, marginBottom: 10 }}>
                    <Svg width={150} height={40} viewBox="0 0 281 48" fill="none">
                        <Path d="M257.028 40V8H269.028C271.486 8 273.548 8.45833 275.215 9.375C276.892 10.2917 278.158 11.5521 279.012 13.1562C279.877 14.75 280.309 16.5625 280.309 18.5938C280.309 20.6458 279.877 22.4687 279.012 24.0625C278.147 25.6562 276.871 26.9115 275.184 27.8281C273.496 28.7344 271.418 29.1875 268.949 29.1875H260.996V24.4219H268.168C269.606 24.4219 270.783 24.1719 271.699 23.6719C272.616 23.1719 273.293 22.4844 273.731 21.6094C274.179 20.7344 274.403 19.7292 274.403 18.5938C274.403 17.4583 274.179 16.4583 273.731 15.5938C273.293 14.7292 272.611 14.0573 271.684 13.5781C270.767 13.0885 269.585 12.8438 268.137 12.8438H262.824V40H257.028Z" fill="#6B4EFF" />
                        <Path d="M229.591 40V8H241.591C244.049 8 246.112 8.45833 247.779 9.375C249.456 10.2917 250.721 11.5521 251.576 13.1562C252.44 14.75 252.872 16.5625 252.872 18.5938C252.872 20.6458 252.44 22.4687 251.576 24.0625C250.711 25.6562 249.435 26.9115 247.747 27.8281C246.06 28.7344 243.982 29.1875 241.513 29.1875H233.56V24.4219H240.732C242.169 24.4219 243.346 24.1719 244.263 23.6719C245.18 23.1719 245.857 22.4844 246.294 21.6094C246.742 20.7344 246.966 19.7292 246.966 18.5938C246.966 17.4583 246.742 16.4583 246.294 15.5938C245.857 14.7292 245.175 14.0573 244.247 13.5781C243.331 13.0885 242.148 12.8438 240.701 12.8438H235.388V40H229.591Z" fill="#6B4EFF" />
                        <Path d="M202.741 40H196.553L207.819 8H214.975L226.256 40H220.069L211.522 14.5625H211.272L202.741 40ZM202.944 27.4531H219.819V32.1094H202.944V27.4531Z" fill="#6B4EFF" />
                        <Path d="M172.785 40V8H193.597V12.8594H178.582V21.5469H192.519V26.4062H178.582V35.1406H193.722V40H172.785Z" fill="#6B4EFF" />
                        <Path d="M167.387 8V40H161.591V8H167.387Z" fill="#6B4EFF" />
                        <Path d="M141.431 40H130.588V8H141.65C144.827 8 147.556 8.64063 149.838 9.92188C152.129 11.1927 153.89 13.0208 155.119 15.4063C156.348 17.7917 156.963 20.6458 156.963 23.9688C156.963 27.3021 156.343 30.1667 155.103 32.5625C153.874 34.9583 152.098 36.7969 149.775 38.0781C147.463 39.3594 144.681 40 141.431 40ZM136.385 34.9844H141.15C143.379 34.9844 145.239 34.5781 146.728 33.7656C148.218 32.9427 149.338 31.7187 150.088 30.0937C150.838 28.4583 151.213 26.4167 151.213 23.9688C151.213 21.5208 150.838 19.4896 150.088 17.875C149.338 16.25 148.228 15.0365 146.76 14.2344C145.301 13.4219 143.489 13.0156 141.322 13.0156H136.385V34.9844Z" fill="#6B4EFF" />
                        <Path d="M103.737 40H97.5497L108.815 8H115.972L127.253 40H121.065L112.518 14.5625H112.268L103.737 40ZM103.94 27.4531H120.815V32.1094H103.94V27.4531Z" fill="#6B4EFF" />
                        <Path d="M71.8907 40V8H83.8907C86.349 8 88.4115 8.42708 90.0782 9.28125C91.7553 10.1354 93.0209 11.3333 93.8751 12.875C94.7397 14.4062 95.172 16.1927 95.172 18.2344C95.172 20.2865 94.7345 22.0677 93.8595 23.5781C92.9949 25.0781 91.7188 26.2396 90.0313 27.0625C88.3438 27.875 86.2709 28.2812 83.8126 28.2812H75.2657V23.4687H83.0313C84.4688 23.4687 85.6459 23.2708 86.5626 22.875C87.4792 22.4687 88.1563 21.8802 88.5938 21.1094C89.0417 20.3281 89.2657 19.3698 89.2657 18.2344C89.2657 17.099 89.0417 16.1302 88.5938 15.3281C88.1459 14.5156 87.4636 13.901 86.547 13.4844C85.6303 13.0573 84.448 12.8438 83.0001 12.8438H77.6876V40H71.8907ZM88.422 25.5L96.3438 40H89.8751L82.0938 25.5H88.422Z" fill="#6B4EFF" />
                        <Path d="M42.3176 12.8594V8H67.8488V12.8594H57.9582V40H52.2082V12.8594H42.3176Z" fill="#6B4EFF" />
                        <Mask id="mask0_359_5872" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="0" y="0" width="34" height="48">
                            <Path d="M34 0H0V48H34V0Z" fill="white" />
                        </Mask>
                        <G mask="url(#mask0_359_5872)">
                            <Path d="M28.753 3.89606H26.4378C25.6031 3.89606 24.9266 4.57897 24.9266 5.42138V13.9156C24.9266 14.758 25.6031 15.441 26.4378 15.441H28.753C29.5877 15.441 30.2642 14.758 30.2642 13.9156V5.42138C30.2642 4.57897 29.5877 3.89606 28.753 3.89606Z" fill="#6B4EFF" />
                            <Path d="M20.0958 47.2285V39.1815H29.9099L21.3976 47.7735C21.2909 47.8813 21.1549 47.9545 21.007 47.9842C20.859 48.0138 20.7056 47.9986 20.5662 47.9403C20.4268 47.8819 20.3077 47.7831 20.224 47.6563C20.1402 47.5298 20.0956 47.3809 20.0958 47.2285Z" fill="#6B4EFF" />
                            <Path d="M30.4357 38.6815H20.0958V39.6461H29.4304L30.4357 38.6815Z" fill="#5538EE" />
                            <Path d="M32.5614 14.8557L18.4378 0.598859C18.0559 0.215236 17.5389 -0.00012207 17.0001 -0.00012207C16.4613 -0.00012207 15.9443 0.215236 15.5624 0.598859L1.43905 14.8557C0.577205 15.8231 0.0693804 17.0592 0 18.3584V20.8696C7.71608 26.664 17.0808 29.7861 26.6982 29.7706C29.144 29.771 31.5859 29.5703 33.9996 29.1706V18.3584C33.9294 17.0596 33.4221 15.8238 32.5614 14.8557Z" fill="#6B4EFF" />
                            <Path d="M26.6986 32.0796C17.0813 32.0949 7.71657 28.9728 0.000442505 23.1786V36.7439C0.00218782 37.2878 0.216968 37.8087 0.5979 38.1931C0.97883 38.5777 1.49498 38.7944 2.03369 38.7962H31.967C32.5056 38.7944 33.0217 38.5775 33.4027 38.1931C33.7836 37.8085 33.9982 37.2876 34 36.7439V31.4796C31.5864 31.8794 29.1445 32.08 26.6986 32.0796Z" fill="#6B4EFF" />
                        </G>
                    </Svg>
                </TouchableOpacity>
                <View style={[styles.drawerItem, { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 }]}>
                    <Feather name="search" size={24} color="#6C7072" />
                    <TouchableOpacity style={{ paddingHorizontal: 5 }} onPress={() => {
                        navigation.navigate('GeneralSearch')
                        store.dispatch(isFirstVisitRequest(true))
                        store.dispatch(isFirstVisitJobRequest(true))
                    }}>
                        <Text style={{ fontSize: 16, color: '#6C7072' }}>General Search</Text>
                    </TouchableOpacity>
                </View>
                {!userData.sessionUser.motive ?
                    <View style={[styles.drawerItem, { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 }]}>
                        <MaterialIcon name="feed" size={24} color="#6C7072" />
                        <TouchableOpacity style={{ paddingHorizontal: 5 }} onPress={() => {
                            navigation.navigate('MyFeeds', {
                                otherProfileId: null
                            })
                            store.dispatch(isFirstVisitRequest(true))
                            store.dispatch(isFirstVisitJobRequest(true))
                        }}>
                            <Text style={{ fontSize: 16, color: '#6C7072' }}>My Feeds</Text>
                        </TouchableOpacity>
                    </View>
                    : ''}
                <View style={[styles.drawerItem, { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 }]}>
                    <Ionic name="bag-add" size={24} color="#6C7072" />
                    <TouchableOpacity style={{ paddingHorizontal: 5 }} onPress={() => {
                        navigation.navigate('Promotion')
                        store.dispatch(isFirstVisitRequest(true))
                        store.dispatch(isFirstVisitJobRequest(true))
                    }}>
                        <Text style={{ fontSize: 16, color: '#6C7072' }}>Promotions</Text>
                    </TouchableOpacity>
                </View>
                <View style={[styles.drawerItem, { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 }]}>
                    <Ionic name="notifications-outline" size={24} color="#6C7072" />
                    <TouchableOpacity style={{ paddingHorizontal: 5, flex: 1 }} onPress={() => {
                        navigation.navigate('NotificationMainScreen')
                        store.dispatch(isFirstVisitRequest(true))
                        store.dispatch(isFirstVisitJobRequest(true))
                    }}>
                        <Text style={{ fontSize: 16, color: '#6C7072' }}>Notifications</Text>
                    </TouchableOpacity>
                    <View style={{ backgroundColor: '#6B4EFF', borderRadius: 100, width: 25, height: 25, alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={{ color: 'white' }}>{workData?.notificationCounterData?.length > 0 || workData?.notificationAdminCounterData?.length > 0 ? workData?.notificationCounterData?.length + workData?.notificationAdminCounterData?.length : 0}</Text>
                    </View>
                </View>
                <View style={[styles.drawerItem, { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 }]}>
                    <MaterialIcons name="delete-clock-outline" size={24} color="#6C7072" />
                    <TouchableOpacity style={{ paddingHorizontal: 5 }} onPress={() => {
                        navigation.navigate('ExpiredPosts')
                        store.dispatch(isFirstVisitRequest(true))
                        store.dispatch(isFirstVisitJobRequest(true))
                    }}>
                        <Text style={{ fontSize: 16, color: '#6C7072' }}>Expired Posts</Text>
                    </TouchableOpacity>
                </View>
                <View style={[styles.drawerItem, { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 }]}>
                    <Entypo name="credit-card" size={24} color="#6C7072" />
                    <TouchableOpacity style={{ paddingHorizontal: 5 }} onPress={() => {
                        navigation.navigate('Subscription')
                        store.dispatch(isFirstVisitRequest(true))
                        store.dispatch(isFirstVisitJobRequest(true))
                    }}>
                        <Text style={{ fontSize: 16, color: '#6C7072' }}>Subscription</Text>
                    </TouchableOpacity>
                </View>
                <View style={[styles.drawerItem, { flexDirection: 'row', alignItems: 'center' }]}>
                    <SettingIcon />
                    <TouchableOpacity style={{ paddingHorizontal: 5 }} onPress={() => {
                        navigation.navigate('Profile')
                        store.dispatch(isFirstVisitRequest(true))
                        store.dispatch(isFirstVisitJobRequest(true))
                    }}>
                        <Text style={{ fontSize: 16, color: '#6C7072' }}>Settings</Text>
                    </TouchableOpacity>
                </View>
                <View style={[styles.drawerItem, { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 }]}>
                    <MaterialIcons name="help-circle-outline" size={24} color="#6C7072" />
                    <TouchableOpacity style={{ paddingHorizontal: 5 }} onPress={() => {
                        navigation.navigate('Help')
                        store.dispatch(isFirstVisitRequest(true))
                        store.dispatch(isFirstVisitJobRequest(true))
                    }}>
                        <Text style={{ fontSize: 16, color: '#6C7072' }}>Help</Text>
                    </TouchableOpacity>
                </View>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 999
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    drawerContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        bottom: 0,
        width: 250,
        backgroundColor: 'white',
        paddingTop: 50,
        borderRightWidth: 1,
        borderRightColor: '#ccc',
    },
    drawerItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
});

export default DrawerContent;
