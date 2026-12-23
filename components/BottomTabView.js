import { View, Text, ScrollView, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useSelector } from 'react-redux';
import { stateUserData } from '../../redux/reducers/userReducer';
import PostedWork from './PostedWork';
import AppliedWork from './AppliedWork';
import CompletedWork from './CompletedWork';
import { useFocusEffect } from '@react-navigation/native';
import { getAllDataForWorkFun } from '../../redux/actions/userAction';
import store from '../../redux/store';
import { workPostedSuccess } from '../../redux/reducers/workReducer';

const BottomTabView = () => {

    const userData = useSelector(stateUserData)
    const [loading, setLoading] = useState(false)

    useFocusEffect(
        React.useCallback(() => {
            getAllData(userData.sessionUser.id)
        }, [])
    );

    const getAllData = async (id) => {
        setLoading(true)
        await getAllDataForWorkFun(id)
            .then(res => {
                setLoading(false)
                if (res.data.status === 200) {
                    store.dispatch(workPostedSuccess(res.data.sessionUserWorkData))
                } else {
                    ToastAndroid.show(res.data.error, ToastAndroid.LONG)
                }
            })
    }

    const Tab = createMaterialTopTabNavigator()

    const Posts = ({ navigation }) => {

        return (
            <>
                {
                    loading ?
                        <ActivityIndicator style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }} size="small" />
                        :
                        <ScrollView
                            showsVerticalScrollIndicator={false}
                            style={{
                                width: '100%',
                                height: '100%',
                                backgroundColor: 'white'
                            }}
                        >
                            <View style={{ paddingHorizontal: 20, marginVertical: 10 }}>
                                <PostedWork navigation={navigation} />
                            </View>
                        </ScrollView>
                }
            </>
        )
    }

    const Videos = ({ navigation }) => {
        return (
            <ScrollView
                showsVerticalScrollIndicator={false}
                style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'white'
                }}
            >
                <View style={{ paddingHorizontal: 20, marginVertical: 10 }}>
                    <AppliedWork navigation={navigation} />
                </View>
            </ScrollView>
        )
    }

    const Tags = ({ navigation }) => {

        return (
            <ScrollView
                showsVerticalScrollIndicator={false}
                style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'white'
                }}
            >
                <View style={{ paddingHorizontal: 20, marginVertical: 10 }}>
                    <CompletedWork navigation={navigation} />
                </View>
            </ScrollView>
        )
    }

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarShowLabel: true,
                tabBarIndicatorStyle: {
                    backgroundColor: '#6B4EFF',
                    height: 1.5
                },
                tabBarLabel: ({ focused, color }) => {
                    if (route.name === 'Posted') {
                        color = focused ? '#6B4EFF' : '#6C7072';
                    } else if (route.name === 'Applied') {
                        color = focused ? '#6B4EFF' : '#6C7072';
                    } else if (route.name === 'Completed') {
                        color = focused ? '#6B4EFF' : '#6C7072';
                    }

                    return <Text style={{
                        color, fontSize: 16,
                        fontStyle: 'normal',
                        fontWeight: '400',
                        lineHeight: 16
                    }}>{route.name}</Text>;
                },
            })}
        >
            <Tab.Screen name="Posted" component={Posts} />
            <Tab.Screen name="Applied" component={Videos} />
            <Tab.Screen name="Completed" component={Tags} />
        </Tab.Navigator>
    )
}

export default BottomTabView