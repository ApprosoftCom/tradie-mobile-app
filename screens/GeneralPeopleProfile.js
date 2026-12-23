import React, { useState, useEffect } from "react";
import {
    StyleSheet, Text, View, StatusBar,
    TouchableOpacity, Image, ScrollView,
    ActivityIndicator,
    ToastAndroid,
    SafeAreaView
} from "react-native";
import { useSelector } from "react-redux";
import { stateUserData } from "../../redux/reducers/userReducer";
import Profile from "../components/Profile";
import { IMAGEURL } from "../../redux/APIURLS/apiurls";
import Ionicons from 'react-native-vector-icons/Ionicons';
import DrawerContent from "./DrawerContent";
import Ionic from 'react-native-vector-icons/Ionicons';
import axios from "axios";
import { ACTIONURL } from "../../redux/APIURLS/apiurls";
import { sayHelloFun } from "../../redux/actions/workAction";
import Toast from 'react-native-toast-message'

const GeneralPeopleProfile = ({ navigation, route }) => {

    const { getUserNameById } = route.params
    let profession = getUserNameById.profession

    // Function to check if the data is parseable
    const isDataParseable = (data) => {
        try {
            JSON.parse(data);
            return true; // Parsing successful
        } catch (error) {
            return false; // Parsing failed
        }
    };

    // Check if the profession data is parseable
    if (isDataParseable(profession)) {
        profession = JSON.parse(profession)
    }



    const userData = useSelector(stateUserData)

    const [drawerVisible, setDrawerVisible] = useState(false);
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState([])
    const [run, setRun] = useState(false)
    const [userProjects, setUserProjects] = useState([])

    const openDrawer = () => {
        setDrawerVisible(!drawerVisible);
    };

    const closeDrawer = () => {
        setDrawerVisible(false);
    };

    const fetchMessages = async (id) => {
        try {
            await axios.get(`${ACTIONURL}/chat?id=${id}`)
                .then(response => {
                    if (response.data.data) {
                        setData(response.data.data)
                        setUserProjects(response.data.userProjects)
                    } else if (!response.data.data && response.data.userProjects) {
                        setUserProjects(response.data.userProjects)
                        setData([])
                    }
                })
        } catch (error) {
            console.error('Error fetching messages:', error);
        }
    };

    useEffect(() => {
        fetchMessages(getUserNameById.id)
    }, [run]);


    const sayHello = async () => {

        const findReciever = data.some((item) =>
            item.users.some((user) => user.id === userData.sessionUser.id)
        );

        if (findReciever) {
            Toast.show({
                type: 'success',
                text1: 'Check messages, you have already contacted this user.',
                position: 'bottom'
            });
            // ToastAndroid.show('Check messages, you have already contacted this user.', ToastAndroid.LONG)
        } else {
            setLoading(true)
            await sayHelloFun(userData.sessionUser.id, getUserNameById.id)
                .then(res => {
                    if (res.data.status === 200) {
                        Toast.show({
                            type: 'success',
                            text1: res.data.message,
                            position: 'bottom'
                        });
                        //ToastAndroid.show(res.data.message, ToastAndroid.LONG)
                        setLoading(false)
                        setRun(true)
                    } else {
                        setLoading(false)
                    }
                })
        }
    }

    const alreadyReportedOrNot = userData?.userReportUsers.find((value) => (value.by === userData.sessionUser.id && value.userId === getUserNameById.id))


    const getUserNameByIQualification = getUserNameById.qualification;
    // Define a regular expression pattern to match each serialized element
    const pattern = /s:(\d+):"([^"]+)";/g;
    // Initialize an empty array to store the final result
    const result = [];
    // Use a while loop with exec to iterate over each match
    let match;
    while ((match = pattern.exec(getUserNameByIQualification)) !== null) {
        // Extract the value from the match groups and push it to the result array
        result.push(match[2]);
    }
    return (
        <SafeAreaView style={{ backgroundColor: 'white', flex: 1 }}>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.container}>
                    {drawerVisible && <DrawerContent onClose={closeDrawer} />}
                    <View style={styles.header}>
                        <TouchableOpacity
                            onPress={() => navigation.goBack()}
                        >
                            <Ionic name='chevron-back-outline' style={styles.icon} />
                        </TouchableOpacity>
                        <View>
                            <Text style={{
                                fontSize: 18,
                                fontStyle: 'normal',
                                fontWeight: 400,
                                lineHeight: 18,
                                color: 'black'
                            }}>{getUserNameById.firstname} Profile</Text>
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
                                source={{ uri: `${IMAGEURL}/` + getUserNameById?.profile }}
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
                    </View>
                    <View style={{
                        paddingHorizontal: 30,
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        justifyContent: 'space-evenly',
                        marginBottom: 20,
                        marginTop: 10
                    }}>
                        <TouchableOpacity
                            onPress={() => navigation.navigate('GeneralReviews', {
                                getUserNameById: getUserNameById.id
                            })}
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'center',
                                padding: 6,
                                borderRadius: 5,
                                // marginBottom: 10,
                                borderColor: '#6B4EFF',
                                borderWidth: 1
                            }}>
                            <Text style={{ color: '#6B4EFF', fontWeight: '500' }}>Rate & Reviews</Text>
                        </TouchableOpacity>
                        {alreadyReportedOrNot ?
                            <TouchableOpacity
                                disabled={true}
                                style={{
                                    flexDirection: 'row',
                                    justifyContent: 'center',
                                    backgroundColor: '#6C7072',
                                    padding: 6,
                                    borderRadius: 5,
                                    borderColor: '#6C7072',
                                    borderWidth: 1
                                }}>
                                <Text style={{ color: 'white', fontWeight: '500' }}>Reported</Text>
                            </TouchableOpacity>
                            :
                            <TouchableOpacity
                                onPress={() => navigation.navigate('ReportUser', {
                                    userId: getUserNameById.id
                                })}
                                style={{
                                    flexDirection: 'row',
                                    justifyContent: 'center',
                                    backgroundColor: 'red',
                                    padding: 6,
                                    borderRadius: 5,
                                    borderColor: 'red',
                                    borderWidth: 1
                                }}>
                                <Text style={{ color: 'white', fontWeight: '500' }}>Report User</Text>
                            </TouchableOpacity>
                        }
                    </View>
                    <View style={{
                        borderWidth: 1,
                        borderColor: '#F2F4F5',
                    }}></View>
                    <Profile heading='First name' data={getUserNameById?.firstname} />
                    <Profile heading='Last name' data={getUserNameById?.lastname} />
                    <Profile heading='Email' data={getUserNameById?.email} />
                    {getUserNameById?.location ?
                        <Profile heading='Location' data={getUserNameById?.location} />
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
                        <Text style={{ color: 'black' }}>{getUserNameById.bio ? getUserNameById.bio : 'No bio set'}</Text>
                    </View>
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
                            }}>Profession</Text>
                        </View>
                        <View style={{
                            paddingHorizontal: 20,
                            flexDirection: 'row',
                            flexWrap: 'wrap',
                            paddingVertical: 4,
                            justifyContent: 'flex-start'
                        }}>
                            {profession.map((item, index) => {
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
                    </>
                    {/* {getUserNameById?.motive ? */}
                    {/* <> */}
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
                    <Profile heading='Location' data={getUserNameById?.location} />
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
                    <Profile heading='Hourly rate' data={getUserNameById?.hourly_rate} />
                    <Profile heading='Day rate' data={getUserNameById?.day_rate} />
                    {/* </> : '' */}
                    {/* } */}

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
                        }}>Current Status</Text>
                    </View>
                    <Profile heading='Status' data={getUserNameById?.motive > 0 ? 'Trade' : 'Supplier'} />

                    {getUserNameById?.motive > 0 ? ''
                        :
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
                                }}>User Feeds</Text>
                            </View>
                            <View style={{
                                paddingHorizontal: 20,
                                backgroundColor: 'white',
                                paddingTop: 20,
                                paddingBottom: 10,
                                flexDirection: 'row',
                                justifyContent: 'flex-start',
                                flexWrap: 'wrap'
                            }}>
                                <TouchableOpacity
                                    style={{
                                        padding: 5,
                                        borderColor: '#6B4EFF',
                                        borderWidth: 1,
                                        borderRadius: 5
                                    }}
                                    onPress={() => navigation.navigate('MyFeeds', {
                                        otherProfileId: getUserNameById.id
                                    })}
                                >
                                    <Text style={{
                                        color: '#6B4EFF',
                                        fontWeight: '600',
                                        fontSize: 15
                                    }}>User Feeds</Text>
                                </TouchableOpacity>
                            </View>
                        </>
                    }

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
                        }}>Project Boards</Text>
                    </View>
                    <View style={{ paddingHorizontal: 20 }}>

                        {userProjects.length > 0 ?
                            userProjects?.map((value, index) => {
                                const coverImage = value.images[0]
                                return (
                                    <View key={index}>
                                        <TouchableOpacity
                                            onPress={() => navigation.push('ProjectBoardDetails', {
                                                title: value.title,
                                                description: value.description,
                                                images: value.images,
                                                id: value.id,
                                                by: value.by,
                                                aboutUser: getUserNameById
                                            })}
                                        >
                                            <View
                                                style={{
                                                    width: '100%',
                                                    marginVertical: 20,
                                                    flexDirection: 'row',
                                                    justifyContent: 'space-between'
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
                            })
                            :
                            <View style={{ backgroundColor: 'white', paddingTop: 15 }}>
                                <Text style={{ color: 'red' }}>No project board added by this user.</Text>
                            </View>
                        }
                    </View>

                    <View style={{ paddingHorizontal: 20 }}>
                        <TouchableOpacity
                            onPress={sayHello}
                            style={{
                                backgroundColor: '#6B4EFF',
                                width: '100%',
                                borderRadius: 100,
                                alignItems: 'center',
                                padding: 16,
                                marginTop: 20,
                                marginBottom: 4
                            }}>
                            {loading ?
                                <ActivityIndicator color='white' size='small' />
                                :
                                <Text style={{
                                    fontSize: 16,
                                    fontStyle: 'normal',
                                    fontWeight: 500,
                                    lineHeight: 16,
                                    color: 'white'
                                }}>Say Hello!</Text>
                            }
                        </TouchableOpacity>
                    </View>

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
    }
});

export default GeneralPeopleProfile;
