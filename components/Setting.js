import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import Ionic from 'react-native-vector-icons/Ionicons';
import { logoutUser } from '../../redux/actions/userAction';


const Setting = ({ heading, goto, navigation, logout, icon, pad }) => {


    const logoutFun = async () => {
        logoutUser()
    }

    return (
        <TouchableOpacity
            onPress={logout ? logoutFun : () => navigation.navigate(goto)}
            style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginVertical: 15
            }}>
            <View style={{
                flexDirection: 'row',
                alignItems: 'center'
            }}>
                {icon && icon()}
                <Text style={{
                    marginHorizontal: pad ? 8 : 15,
                    fontSize: 16,
                    fontStyle: 'normal',
                    fontWeight: 400,
                    lineHeight: 20,
                    color: 'black'
                }}>{heading}</Text>
            </View>
            <View>
                <Ionic name='chevron-forward-outline' style={styles.icon} />
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    icon: {
        fontSize: 22,
        color: 'black',
        backgroundColor: 'white'
    },
});

export default Setting