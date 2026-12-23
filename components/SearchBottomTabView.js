import { View, Text } from 'react-native'
import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ResultPeople from './ResultPeople';
import ResultWork from './ResultWork';


const SearchBottomTabView = ({ param, people, work }) => {

    const Tab = createMaterialTopTabNavigator()

    const People = React.memo(({ navigation }) => {
        return (
            <View
                style={{
                    flex: 1,
                    backgroundColor: 'white',
                    paddingHorizontal: 20
                }}
            >
                <ResultPeople navigation={navigation} param={param} people={people} work={work} />
            </View>
        )
    });

    const Work = React.memo(({ navigation }) => {
        return (
            <View
                style={{
                    flex: 1,
                    backgroundColor: 'white',
                    paddingHorizontal: 20
                }}
            >
                <ResultWork navigation={navigation} param={param} people={people} work={work} />
            </View>
        )
    });

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarShowLabel: true,
                tabBarIndicatorStyle: {
                    backgroundColor: '#6B4EFF',
                    height: 1.5
                },
                tabBarLabel: ({ focused, color }) => {
                    if (route.name === 'People') {
                        color = focused ? '#6B4EFF' : '#6C7072';
                    } else if (route.name === 'Work') {
                        color = focused ? '#6B4EFF' : '#6C7072';
                    }

                    return <Text style={{
                        color,
                        fontSize: 16,
                        fontStyle: 'normal',
                        fontWeight: '400',
                        lineHeight: 16
                    }}>{route.name}</Text>;
                },
            })}
        >
            <Tab.Screen name="Available People" component={People} options={{ lazy: true }} />
            <Tab.Screen name="Available Work" component={Work} options={{ lazy: true }} />
        </Tab.Navigator>
    )
}

export default SearchBottomTabView