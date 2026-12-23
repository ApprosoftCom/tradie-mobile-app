import { Text, View } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Svg, { Path } from 'react-native-svg';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import Ionic from 'react-native-vector-icons/Ionicons'
import HomeStack from './HomeStack';


const Tab = createBottomTabNavigator();

const Tabs = () => {

    const HomeIcon = ({ focused }) => (
        <Svg width={30} height={30} viewBox="0 0 24 24" fill="white">
            <Path d="M4.00001 11C4.00001 10.3705 4.2964 9.77771 4.80001 9.4L10.8 4.9C11.5111 4.36667 12.4889 4.36667 13.2 4.9L19.2 9.4C19.7036 9.77771 20 10.3705 20 11V17C20 18.6569 18.6569 20 17 20H7C5.34315 20 4 18.6569 4 17L4.00001 11Z" stroke={focused ? '#6B4EFF' : '#6C7072'} strokeWidth={1.5} />
        </Svg>
    );

    const WorkIcon = ({ focused }) => (
        <Svg width={30} height={30} viewBox="0 0 24 24" fill="white">
            <Path d="M4.75001 6.5C4.75001 5.39543 5.64544 4.5 6.75001 4.5H9.30813C10.2195 4.5 11.0814 4.91427 11.6507 5.62591L12.1495 6.24939C12.5291 6.72382 13.1013 7 13.7088 7C14.7044 7 16.3142 7 17.7507 7C19.4076 7 20.75 8.34315 20.75 10V16.5C20.75 18.1569 19.4069 19.5 17.75 19.5H7.75C6.09314 19.5 4.75 18.1569 4.75 16.5L4.75001 6.5Z" stroke={focused ? '#6B4EFF' : '#6C7072'} strokeWidth={1.5} />
        </Svg>
    );

    const MessageIcon = ({ focused }) => (
        <Svg width={30} height={30} viewBox="0 0 24 24" fill="white">

            <Path d="M12.5807 16.8042C12.5265 16.5405 12.4993 16.2711 12.5 16V15.7647C12.5541 14.7838 12.9681 13.8574 13.6628 13.1628C14.3574 12.4681 15.2838 12.0541 16.2647 12H16.5C16.7717 11.9993 17.0418 12.0267 17.3061 12.0811M12.5807 16.8042C12.6507 17.1448 12.7657 17.4758 12.9235 17.7882C13.2556 18.4526 13.766 19.0114 14.3977 19.402C15.0293 19.7926 15.7573 19.9997 16.5 20C17.0112 20.0013 17.5168 19.9032 17.9888 19.7123C18.1869 19.6322 18.4019 19.5957 18.6125 19.6314L19.2043 19.6944C19.7745 19.7552 20.2554 19.2742 20.1945 18.704L20.1314 18.1125C20.0957 17.9019 20.1322 17.6869 20.2123 17.4888C20.4032 17.0168 20.5013 16.5112 20.5 16C20.4997 15.2573 20.2926 14.5293 19.902 13.8977C19.5114 13.266 18.9526 12.7556 18.2882 12.4235C17.9763 12.266 17.646 12.1512 17.3061 12.0811M12.5807 16.8042C12.0663 16.9334 11.5355 16.9998 11 17C10.1692 17.0021 9.34774 16.8428 8.5807 16.5326C8.25885 16.4024 7.90945 16.343 7.56716 16.401L6.15904 16.551C5.46207 16.6252 4.87437 16.0374 4.94875 15.3404L5.09899 13.9328C5.15697 13.5905 5.0976 13.2411 4.96744 12.9193C4.65723 12.1523 4.49786 11.3308 4.50002 10.5C4.50049 9.29311 4.83696 8.11019 5.47175 7.08373C6.10653 6.05726 7.01456 5.2278 8.09413 4.68825C8.99504 4.2332 9.99069 3.99739 11 4.00002H11.3824C12.9763 4.08796 14.4817 4.76072 15.6105 5.8895C16.7393 7.01827 17.412 8.52374 17.5 10.1176V10.5C17.5014 11.0349 17.4358 11.566 17.3061 12.0811" stroke={focused ? '#6B4EFF' : '#6C7072'} strokeWidth={1.5} />
        </Svg>
    );

    return (
        <Tab.Navigator
            initialRouteName="Home2"
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: true,
                tabBarHideOnKeyboard: true,
                tabBarStyle: {
                    height: 60,
                    paddingTop: 4,
                    paddingBottom: 15
                },
                unmountOnBlur: true
            }}>
            <Tab.Screen
                name="Home2"
                component={HomeStack}
                options={({ route }) => ({
                    tabBarIcon: ({ focused }) => <HomeIcon focused={focused} />,
                    tabBarLabel: ({ focused }) => (
                        <Text style={{ color: focused ? '#6B4EFF' : '#6C7072' }}>Home</Text>
                    ),
                })}
            />
            <Tab.Screen
                name="Work"
                component={HomeStack}
                options={({ route }) => ({
                    tabBarIcon: ({ focused }) => <View style={{ marginLeft: -12 }}><WorkIcon focused={focused} /></View>,
                    tabBarLabel: ({ focused }) => (
                        <View style={{ marginLeft: -12 }}><Text style={{ color: focused ? '#6B4EFF' : '#6C7072' }}>My Jobs</Text></View>
                    ),
                })}
            />
            <Tab.Screen
                name="Messages"
                component={HomeStack}
                options={({ route }) => ({
                    tabBarIcon: ({ focused }) => <MessageIcon focused={focused} />,
                    tabBarLabel: ({ focused }) => (

                        <Text style={{ color: focused ? '#6B4EFF' : '#6C7072' }}>Messages</Text>

                    ),
                })}
            />
            <Tab.Screen
                name="Settings"
                component={HomeStack}
                options={({ route }) => ({
                    tabBarIcon: ({ focused }) => (
                        <View style={{ marginRight: -15 }}>
                            <Ionic name="list-circle-outline" size={30}
                                style={{
                                    width: 30,
                                    height: 30,
                                    color: focused ? '#6B4EFF' : '#6C7072',
                                }}
                            />
                        </View>
                    ),
                    tabBarLabel: ({ focused }) => (
                        <View style={{ marginRight: -15 }}>
                            <Text style={{ color: focused ? '#6B4EFF' : '#6C7072' }}>Find Jobs</Text>
                        </View>
                    ),
                })}
            />
            <Tab.Screen
                name="Feed"
                component={HomeStack}
                options={({ route }) => ({
                    tabBarIcon: ({ focused }) => (
                        <MaterialIcons name="feed" size={30}
                            style={{
                                width: 30,
                                height: 30,
                                color: focused ? '#6B4EFF' : '#6C7072',
                            }}
                        />
                    ),
                    tabBarLabel: ({ focused }) => (
                        <Text style={{ color: focused ? '#6B4EFF' : '#6C7072' }}>Feed</Text>
                    ),
                })}
            />
        </Tab.Navigator>
    );
};

export default Tabs;
