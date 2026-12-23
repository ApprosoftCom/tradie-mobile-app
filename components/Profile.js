import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'

const Profile = ({ heading, data }) => {

    const currencyLogo = (heading) => {
        if (heading === 'Hourly rate' || heading === 'Day rate') {
            return <MaterialCommunityIcons name="currency-gbp" size={20} color="#000" />
        } else {
            return ''
        }
    }

    return (
        <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderBottomWidth: 1,
            borderBottomColor: '#F2F4F5',
            paddingVertical: 25,
            paddingHorizontal: 20, // Adjust as needed
        }}>
            <Text style={styles.textContainer}>{heading}</Text>
            <Text style={styles.textContainer}>{currencyLogo(heading)}{data}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    textContainer: {
        fontSize: 16,
        fontStyle: 'normal',
        fontWeight: '400',
        lineHeight: 20,
        color: 'black'
    }
});

export default Profile