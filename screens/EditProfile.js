import React, { useEffect, useState } from "react";
import {
    StyleSheet, Text, View, StatusBar,
    TouchableOpacity, Image, ScrollView, ToastAndroid, SafeAreaView, Alert
} from "react-native";
import { useSelector } from "react-redux";
import { stateUserData, updateCSCSRequest, userPostedProjectBoards } from "../../redux/reducers/userReducer";
import Profile from "../components/Profile";
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { IMAGEURL } from "../../redux/APIURLS/apiurls";
import CheckBox from "@react-native-community/checkbox";
import store from "../../redux/store";
import { CSCSFun, callToDatabaseFun, deleteProjectFun, deleteAccountfunction } from "../../redux/actions/userAction";
import Ionicons from 'react-native-vector-icons/Ionicons';
import DrawerContent from "./DrawerContent";
import { userLoadFailed, userLogoutRequest, userLogoutSuccess } from "../../redux/reducers/userReducer";
import AsyncStorage from "@react-native-async-storage/async-storage"
import { clearUpdateLocationRequest, clearAuthLocationRequest } from '../../redux/reducers/locationReducer';
import UniversalModal from "../components/UniversalModal";
import CountDownModal from "../components/CountDownModal";
import Toast from 'react-native-toast-message'
import { logoutUser } from "../../redux/actions/userAction";

const EditProfile = ({ navigation }) => {


    const navigationMain = useNavigation();

    const [nowShow, setNowShow] = useState(false)
    const [isDeleteVisible, setIsDeleteVisible] = useState(false)
    const [deleteId, setDeletdId] = useState('')
    const [loading, setLoading] = useState(false)
    const [isDeleteAccountVisible, setIsDeleteAccountVisible] = useState(false)

    const userData = useSelector(stateUserData)

    const edit = () => {
        navigation.navigate('UpdateProfile')
    }

    const [selectedItem, setSelectedItem] = useState(userData.sessionUser.cscs ? true : false);

    const fillOrNotCSCScard = async (item) => {
        setSelectedItem(item)
        Toast.show({
            type: 'success',
            text1: 'CSCS Updated Successfully.',
            position: 'bottom'
        });
        //ToastAndroid.show('CSCS Updated Successfully.', ToastAndroid.LONG)
        store.dispatch(updateCSCSRequest(item))
        await CSCSFun(item, userData.sessionUser.id)
            .then(res => {
                if (res.data.status === 200) {
                } else {
                    Toast.show({
                        type: 'success',
                        text1: res.data.message,
                        position: 'bottom'
                    });
                    //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                }
            })
    }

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

    const [drawerVisible, setDrawerVisible] = useState(false);

    const openDrawer = () => {
        setDrawerVisible(!drawerVisible);
    };

    const closeDrawer = () => {
        setDrawerVisible(false);
    };

    const data = userData.sessionUser.qualification;
    // Define a regular expression pattern to match each serialized element
    const pattern = /s:(\d+):"([^"]+)";/g;
    // Initialize an empty array to store the final result
    const result = [];
    // Use a while loop with exec to iterate over each match
    let match;
    while ((match = pattern.exec(data)) !== null) {
        // Extract the value from the match groups and push it to the result array
        result.push(match[2]);
    }

    const deleteProject = (id) => {
        setDeletdId(id)
        setIsDeleteVisible(true)
    }

    const handleSecretCodeYesPress = async () => {
        setLoading(true)
        await deleteProjectFun(deleteId, userData.sessionUser.id)
            .then(res => {
                if (res.data.status === 200) {
                    store.dispatch(userPostedProjectBoards({
                        sessionUserProjectBoards: res.data.projectBoards
                    }))
                    setLoading(false)
                    setIsDeleteVisible(false)
                    Toast.show({
                        type: 'success',
                        text1: res.data.message,
                        position: 'bottom'
                    });
                    //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                } else {
                    setLoading(false)
                    Toast.show({
                        type: 'success',
                        text1: res.data.error,
                        position: 'bottom'
                    });
                    //ToastAndroid.show(res.data.error, ToastAndroid.LONG)
                }
            })
    };

    const handleSecretCodeNoPress = () => {
        setIsDeleteVisible(false)
    }

    useEffect(() => {
        setTimeout(() => {
            setNowShow(true)
        }, 1000)
    }, [])
    const currentDate = new Date()
    const targetDate = new Date('2024-05-01')


    const deleteAccount = () => {
        setIsDeleteAccountVisible(true)
    }

    const handleDeleteAccountNoPress = () => {
        setIsDeleteAccountVisible(false)
    }

    const handleDeleteAccountYesPress = async () => {
        setLoading(true)
        await deleteAccountfunction(userData.sessionUser.id)
            .then(res => {
                if (res.data.status === 200) {
                    console.log(res.data)
                    setLoading(false)
                    setIsDeleteAccountVisible(false)
                    Toast.show({
                        type: 'success',
                        text1: res.data.message,
                        position: 'bottom'
                    });
                    setTimeout(() => {
                        logout()
                    }, 2000);
                    //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                } else {
                    console.log(res, 'freee')
                    setLoading(false)
                    Toast.show({
                        type: 'success',
                        text1: res.data.error,
                        position: 'bottom'
                    });
                    //ToastAndroid.show(res.data.error, ToastAndroid.LONG)
                }
            })
    }

    const logout = () => {
        logoutUser()
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            {drawerVisible && <DrawerContent onClose={closeDrawer} />}
            {/* {userData.counterLoad && currentDate < targetDate && nowShow ?
                <CountDownModal />
                : ''
            } */}
            {isDeleteAccountVisible ?
                <UniversalModal
                    isVisible={isDeleteAccountVisible}
                    message={'Are you sure you want to delete your project?'}
                    handleNoPress={handleDeleteAccountNoPress}
                    handleYesPress={handleDeleteAccountYesPress}
                    loading={loading}
                    action={'DeleteAccount'}
                /> : ''
            }
            {isDeleteVisible ?
                <UniversalModal
                    isVisible={isDeleteVisible}
                    message={'Are you sure you want to delete your project?'}
                    handleNoPress={handleSecretCodeNoPress}
                    handleYesPress={handleSecretCodeYesPress}
                    loading={loading}
                    action={'Delete'}
                /> : ''
            }
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.container}>
                    <View style={styles.header}>
                        <TouchableOpacity
                        >
                            <Text style={{ color: 'white' }}>hye</Text>
                        </TouchableOpacity>
                        <View>
                            <Text style={{
                                fontSize: 18,
                                fontStyle: 'normal',
                                fontWeight: 400,
                                lineHeight: 18,
                                color: 'black'
                            }}>My Profile</Text>
                        </View>
                        <View>
                            <TouchableOpacity onPress={openDrawer} style={styles.toggleButton}>
                                <Ionicons name="menu" size={30} color="#6C7072" />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={{
                        alignItems: 'center',
                        marginTop: 25,
                        marginBottom: 30,
                        paddingHorizontal: 20, // Adjust as needed
                    }}>
                        {userData?.sessionUser.profile ?
                            <Image
                                source={{ uri: `${IMAGEURL}/` + userData?.sessionUser.profile }}
                                style={{
                                    width: 64,
                                    height: 64,
                                    borderRadius: 100,
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }} />
                            :
                            <Image source={require('../assets/images/icons/default.png')}
                                style={{
                                    width: 64,
                                    height: 64,
                                    borderRadius: 100
                                }} />
                        }
                        <TouchableOpacity
                            onPress={edit}
                            style={{
                                backgroundColor: '#E7E7FF',
                                marginTop: 25,
                                paddingVertical: 10,
                                paddingHorizontal: 20,
                                borderRadius: 48
                            }}>
                            <Text style={{
                                fontSize: 16,
                                fontStyle: 'normal',
                                fontWeight: 500,
                                lineHeight: 16,
                                color: '#6B4EFF'
                            }}>Edit</Text>
                        </TouchableOpacity>

                    </View>
                    <View style={{
                        borderWidth: 1,
                        borderColor: '#F2F4F5',
                    }}></View>
                    <Profile heading='First name' data={userData.sessionUser.firstname} />
                    <Profile heading='Last name' data={userData.sessionUser.lastname} />
                    <Profile heading='Email' data={userData.sessionUser.email} />
                    {userData.sessionUser.motive ?
                        <>
                            <View style={{
                                backgroundColor: '#F7F9FA',
                                paddingVertical: 20,
                                paddingHorizontal: 20, // Adjust as needed
                            }}>
                                <Text style={{
                                    fontSize: 12,
                                    fontStyle: 'normal',
                                    fontWeight: 400,
                                    lineHeight: 12,
                                    color: '#6C7072'
                                }}>Qualification</Text>
                            </View>
                            <View style={{
                                paddingHorizontal: 20,
                                flexDirection: 'row',
                                flexWrap: 'wrap',
                                paddingVertical: 4,
                                justifyContent: 'flex-start'
                            }}>
                                {result.map((item, index) => {
                                    return (
                                        <View key={index} style={{ paddingVertical: 10, paddingRight: 20 }}>
                                            <Text style={{
                                                color: '#6B4EFF',
                                                padding: 4,
                                                backgroundColor: '#E7E7FF'
                                            }}>{item}</Text>
                                        </View>
                                    )
                                })}
                            </View>



                            <View style={{
                                backgroundColor: '#F7F9FA',
                                paddingVertical: 20,
                                paddingHorizontal: 20, // Adjust as needed
                            }}>
                                <Text style={{
                                    fontSize: 12,
                                    fontStyle: 'normal',
                                    fontWeight: 400,
                                    lineHeight: 12,
                                    color: '#6C7072'
                                }}>Profession</Text>
                            </View>
                            <View style={{
                                paddingHorizontal: 20,
                                flexDirection: 'row',
                                flexWrap: 'wrap',
                                paddingVertical: 4,
                                justifyContent: 'flex-start'
                            }}>
                                {userData.sessionUser.profession.map((item, index) => {
                                    return (
                                        <View key={index} style={{ paddingVertical: 10, paddingRight: 20 }}>
                                            <Text style={{
                                                color: '#6B4EFF',
                                                padding: 4,
                                                backgroundColor: '#E7E7FF'
                                            }}>{item}</Text>
                                        </View>
                                    )
                                })}
                            </View>
                        </>
                        : ''}
                    <View style={{
                        backgroundColor: '#F7F9FA',
                        paddingVertical: 20,
                        paddingHorizontal: 20, // Adjust as needed
                    }}>
                        <Text style={{
                            fontSize: 12,
                            fontStyle: 'normal',
                            fontWeight: 400,
                            lineHeight: 12,
                            color: '#6C7072'
                        }}>Bio</Text>
                    </View>
                    <View style={{ paddingHorizontal: 20, paddingVertical: 20 }}>
                        <Text style={{ color: 'black' }}>{userData.sessionUser.bio ? userData.sessionUser.bio : 'No bio set'}</Text>
                    </View>

                    {userData.sessionUser.motive ?
                        <>
                            <View style={{
                                backgroundColor: '#F7F9FA',
                                paddingVertical: 20,
                                paddingHorizontal: 20, // Adjust as needed
                            }}>
                                <Text style={{
                                    fontSize: 12,
                                    fontStyle: 'normal',
                                    fontWeight: 400,
                                    lineHeight: 12,
                                    color: '#6C7072'
                                }}>Radius</Text>
                            </View>
                            <View style={{ paddingHorizontal: 20, paddingVertical: 20 }}>
                                <Text style={{ color: 'black' }}>{userData.sessionUser.radius > 0 ? Math.floor(userData.sessionUser.radius) + ' km' : 'No radius set'}</Text>
                            </View>
                            <View style={{
                                backgroundColor: '#F7F9FA',
                                paddingVertical: 20,
                                paddingHorizontal: 20, // Adjust as needed
                            }}>
                                <Text style={{
                                    fontSize: 12,
                                    fontStyle: 'normal',
                                    fontWeight: 400,
                                    lineHeight: 12,
                                    color: '#6C7072'
                                }}>Location</Text>
                            </View>
                            <Profile heading='Location' data={userData.sessionUser.location} />
                            <View style={{
                                backgroundColor: '#F7F9FA',
                                paddingVertical: 20,
                                paddingHorizontal: 20, // Adjust as needed
                            }}>
                                <Text style={{
                                    fontSize: 12,
                                    fontStyle: 'normal',
                                    fontWeight: 400,
                                    lineHeight: 12,
                                    color: '#6C7072'
                                }}>Rate</Text>
                            </View>
                            <Profile heading='Hourly rate' data={userData.sessionUser.hourly_rate} />
                            <Profile heading='Day rate' data={userData.sessionUser.day_rate} />
                        </>
                        : ''}

                    <View style={{
                        backgroundColor: '#F7F9FA',
                        paddingVertical: 20,
                        paddingHorizontal: 20,
                    }}>
                        <Text style={{
                            fontSize: 12,
                            fontStyle: 'normal',
                            fontWeight: 400,
                            lineHeight: 12,
                            color: '#6C7072'
                        }}>Current Status</Text>
                    </View>
                    <Profile heading='Status' data={userData.sessionUser.motive > 0 ? 'Trade' : 'Supplier'} />
                    {userData.sessionUser.motive ?
                        <>
                            <View style={{
                                backgroundColor: '#F7F9FA',
                                paddingVertical: 20,
                                paddingHorizontal: 20,
                            }}>
                                <Text style={{
                                    fontSize: 12,
                                    fontStyle: 'normal',
                                    fontWeight: 400,
                                    lineHeight: 12,
                                    color: '#6C7072'
                                }}>CSCS CARD</Text>
                            </View>
                            <View style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                paddingVertical: 20,
                                flexWrap: 'wrap',
                                paddingHorizontal: 20,
                            }}
                            >
                                <CheckBox
                                    style={{ width: 40 }}
                                    value={selectedItem}
                                    onValueChange={(item) => fillOrNotCSCScard(item)}
                                    tintColor='#6C7072'
                                    onCheckColor='#6B4EFF'
                                    onTintColor='#6B4EFF'
                                    boxType="square"
                                />
                                <Text style={{ color: 'black', fontSize: 14 }}>CSCS CARD</Text>
                            </View>
                            <View style={{
                                backgroundColor: '#F7F9FA',
                                paddingVertical: 20,
                                paddingHorizontal: 20,
                            }}>
                                <Text style={{
                                    fontSize: 12,
                                    fontStyle: 'normal',
                                    fontWeight: 400,
                                    lineHeight: 12,
                                    color: '#6C7072'
                                }}>Project Boards</Text>
                            </View>

                            <View style={{ paddingHorizontal: 20 }}>

                                {userData.sessionUserProjectBoards?.map((value, index) => {
                                    const coverImage = value.images[0]
                                    return (
                                        <View key={index}>
                                            <TouchableOpacity
                                                onPress={() => navigation.push('ProjectBoardDetails', {
                                                    title: value.title,
                                                    description: value.description,
                                                    images: value.images,
                                                    id: value.id,
                                                    by: value.by
                                                })}
                                            >
                                                <View
                                                    style={{
                                                        width: '100%',
                                                        marginVertical: 20,
                                                        flexDirection: 'row',
                                                        justifyContent: 'space-between',
                                                    }}>
                                                    <View style={{ maxWidth: '70%' }}>
                                                        <Text
                                                            style={{
                                                                fontSize: 18,
                                                                fontStyle: 'normal',
                                                                fontWeight: '700',
                                                                lineHeight: 24,
                                                                color: '#090A0A'
                                                            }}>
                                                            {value.title}
                                                        </Text>
                                                        <Text
                                                            style={{
                                                                fontSize: 14,
                                                                fontStyle: 'normal',
                                                                fontWeight: '400',
                                                                color: '#6C7072',
                                                            }}>
                                                            {value.description.split(' ').slice(0, 6).join(' ')}{value.description.split(' ').length > 6 ? '...' : ''}
                                                        </Text>

                                                        <View style={{
                                                            flexDirection: 'row',
                                                            marginTop: 8,
                                                        }}>
                                                            <TouchableOpacity
                                                                onPress={() => navigation.push('EditProjectBoard', {
                                                                    title: value.title,
                                                                    description: value.description,
                                                                    images: value.images,
                                                                    id: value.id,
                                                                    userId: userData.sessionUser.id
                                                                })}
                                                                style={{
                                                                    paddingVertical: 4,
                                                                    borderRadius: 5,
                                                                    borderWidth: 1,
                                                                    paddingHorizontal: 12,
                                                                    borderColor: '#6B4EFF'
                                                                }}>
                                                                <Text style={{ color: '#6B4EFF' }}>Edit</Text>
                                                            </TouchableOpacity>
                                                            <TouchableOpacity
                                                                onPress={() => deleteProject(value.id)}
                                                                style={{
                                                                    paddingVertical: 4,
                                                                    borderRadius: 5,
                                                                    marginHorizontal: 20,
                                                                    borderWidth: 1,
                                                                    paddingHorizontal: 5,
                                                                    borderColor: 'red'
                                                                }}>
                                                                <Text style={{ color: 'red' }}>Delete</Text>
                                                            </TouchableOpacity>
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

                                        </View>
                                    )
                                })}
                            </View>

                            <View style={{
                                flex: 1
                            }}
                            >
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('ProjectBoard')}
                                    style={{
                                        marginHorizontal: 20,
                                        paddingVertical: 8,
                                        backgroundColor: '#6B4EFF',
                                        borderRadius: 20,
                                        flexDirection: 'row',
                                        justifyContent: 'center'
                                    }}>
                                    <Text style={{ color: 'white' }}>Add Project Boards</Text>
                                </TouchableOpacity>
                            </View>
                        </>
                        : ''}
                    <TouchableOpacity onPress={deleteAccount} style={{ justifyContent: 'center', alignItems: 'center', paddingVertical: 30 }}>
                        <Text style={{ color: 'red', fontSize: 16 }}>Delete Account</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        paddingBottom: 30
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 10,
        paddingBottom: 10,
        paddingHorizontal: 20, // Adjust as needed
    },
    icon: {
        fontSize: 22,
        color: 'black',
        backgroundColor: 'white'
    },
    textContainer: {
        fontSize: 16,
        fontStyle: 'normal',
        fontWeight: '400',
        lineHeight: 20,
        color: 'black'
    },

});

export default EditProfile;
