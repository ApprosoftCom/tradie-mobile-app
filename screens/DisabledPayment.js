import {
    Text, View, TouchableOpacity, ActivityIndicator,
    StatusBar, StyleSheet
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import SignUpComponent from '../components/SignUpComponent';
import { useSelector } from 'react-redux';
import { stateUserData } from '../../redux/reducers/userReducer';
import { useState } from 'react';


const DisabledPayment = () => {

    const userData = useSelector(stateUserData)
    const navigation = useNavigation()

    const [existingLoading, setExistingLoading] = useState(false)

    return (
        <>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            <View style={styles.header}>
                <Text></Text>
                <View>
                    <Text style={{
                        fontSize: 18,
                        fontStyle: 'normal',
                        fontWeight: 400,
                        lineHeight: 18,
                        color: 'black'
                    }}>Payment Details</Text>
                </View>
                <View>
                    <TouchableOpacity>
                        <Text style={{ color: 'white' }}>bye</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <View style={{ flex: 1, paddingHorizontal: 20, backgroundColor: 'white' }}>
                <View style={{ flex: 1, flexDirection: 'column' }}>
                    <View style={{ marginVertical: 10, marginBottom: 30 }}>
                        <Text style={{ fontSize: 32, fontWeight: "800", color: 'black' }}>PremiumPlan</Text>
                        <Text style={{ color: '#6B4EFF', fontSize: 16, fontWeight: '500' }}>£19.99/month</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                        <SignUpComponent editable={1} label='First name' value={userData.sessionUser.firstname} />
                        <SignUpComponent editable={1} label='Last name' value={userData.sessionUser.lastname} />
                        <SignUpComponent editable={1} label='Email' value={userData.sessionUser.email} />
                        <SignUpComponent editable={1} label='Phone' value={`${userData.sessionUser.phone}`} />
                        <View>
                            <Text style={{ color: '#6C7072' }}>Your membership has expired. Enter your new payment information to gain full access to the app!</Text>
                        </View>
                    </View>
                    <View>
                        <TouchableOpacity onPress={() => navigation.navigate('DisabledPaymentMethods')} style={styles.signupContainerExisting}>
                            {existingLoading ?
                                <ActivityIndicator style={{ paddingTop: 10 }} size="small" color="#6B4EFF" />
                                :
                                <Text style={{ color: '#6B4EFF' }}>Existing Card</Text>
                            }
                        </TouchableOpacity>
                    </View>
                    <View style={{ marginBottom: 20 }}>
                        <TouchableOpacity onPress={() => navigation.navigate('DisabledCreateNewStripePayments')} style={styles.signupContainer}>
                            <Text style={{ color: 'white' }}>New Card</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    header: {
        backgroundColor: 'white',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 20,
        paddingBottom: 10,
        paddingHorizontal: 20, // Adjust as needed
    },
    signupContainer: {
        width: '100%',
        borderRadius: 100,
        alignItems: 'center',
        padding: 12,
        marginVertical: 8,
        backgroundColor: '#6B4EFF'
    },
    signupContainerExisting: {
        width: '100%',
        borderRadius: 100,
        alignItems: 'center',
        padding: 12,
        marginVertical: 8,
        backgroundColor: 'white',
        borderColor: '#6B4EFF',
        borderWidth: 1
    },
});

export default DisabledPayment;