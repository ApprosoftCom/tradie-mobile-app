import { Text, View } from 'react-native'
import React, { useState } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import NotificationsScreen from '../screens/NotificationsScreen';
import Notifications from '../screens/Notifications';
import { selectWorkData } from '../../redux/reducers/workReducer';
import { useSelector } from 'react-redux';
import { stateUserData } from '../../redux/reducers/userReducer';


const NotificationsTabs = () => {

    const Tab = createMaterialTopTabNavigator()

    const JobsNotifications = ({ navigation }) => {
        return (
            <>
                <NotificationsScreen navigation={navigation} />
            </>
        )
    }

    const NotificationsAlert = ({ navigation }) => {
        return (
            <>
                <Notifications navigation={navigation} />
            </>
        )
    }

    return (
        // <Tab.Navigator
        //     screenOptions={({ route }) => ({
        //         tabBarShowLabel: true,
        //         tabBarIndicatorStyle: {
        //             backgroundColor: '#6B4EFF',
        //             height: 1.5
        //         },
        //         tabBarLabel: ({ focused, color }) => {
        //             if (route.name === 'Jobs Notifications') {
        //                 color = focused ? '#6B4EFF' : 'gray';
        //             } else if (route.name === 'Notifications Alert') {
        //                 color = focused ? '#6B4EFF' : 'gray';
        //             }

        //             return <Text style={{
        //                 color, fontSize: 16,
        //                 fontStyle: 'normal',
        //                 fontWeight: '400',
        //                 lineHeight: 16
        //             }}>{route.name}</Text>;
        //         },
        //     })}
        // >
        //     <Tab.Screen name="Job Notifications" component={JobsNotifications} />
        //     <Tab.Screen name="Notifications Alert" component={NotificationsAlert} />
        // </Tab.Navigator>

        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarShowLabel: true,
                tabBarIndicatorStyle: {
                    backgroundColor: '#6B4EFF',
                    height: 1.5
                },
                tabBarLabel: ({ focused, color }) => {
                    if (route.name === 'Job Notifications') {
                        color = focused ? '#6B4EFF' : '#6C7072';
                        // Display notification count for "Job Notifications" tab
                        const workData = useSelector(selectWorkData)
                        return (
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Text style={{
                                    color,
                                    fontSize: 16,
                                    fontStyle: 'normal',
                                    fontWeight: '400',
                                    lineHeight: 16
                                }}>
                                    {route.name}
                                </Text>
                                {workData?.notificationCounterData?.length > 0 ?
                                    <View style={{ backgroundColor: '#6B4EFF', borderRadius: 100, width: 22, height: 22, alignItems: 'center', justifyContent: 'center', marginHorizontal: 10 }}>
                                        <Text style={{ color: 'white' }}>{workData?.notificationCounterData?.length}</Text>
                                    </View>
                                    : ''}
                            </View>
                        );
                    } else if (route.name === 'Notifications Alert') {
                        color = focused ? '#6B4EFF' : '#6C7072';
                        const workData = useSelector(selectWorkData)
                        return (
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Text style={{
                                    color,
                                    fontSize: 16,
                                    fontStyle: 'normal',
                                    fontWeight: '400',
                                    lineHeight: 16
                                }}>
                                    {route.name}
                                </Text>
                                {workData?.notificationAdminCounterData?.length > 0 ?
                                    <View style={{ backgroundColor: '#6B4EFF', borderRadius: 100, width: 22, height: 22, alignItems: 'center', justifyContent: 'center', marginHorizontal: 10 }}>
                                        <Text style={{ color: 'white' }}>{workData?.notificationAdminCounterData?.length}</Text>
                                    </View>
                                    : ''}
                            </View>
                        );
                    }
                },
            })}
        >
            <Tab.Screen name="Job Notifications" component={JobsNotifications} />
            <Tab.Screen name="Notifications Alert" component={NotificationsAlert} />
        </Tab.Navigator>
    )
}

export default NotificationsTabs