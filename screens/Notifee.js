import React, { useEffect } from 'react';
import { View, Button, Platform, PermissionsAndroid } from 'react-native';
import notifee, { AndroidImportance } from '@notifee/react-native';

const Notifee = () => {

    const checkApplicationPermission = async () => {
        try {
            if (Platform.OS === 'ios') {
                // Request permission on iOS
                await notifee.requestPermission();
            } else if (Platform.OS === 'android') {
                // Request permission on Android
                await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
                );
            }
        } catch (error) {
            console.error('Error requesting permission:', error);
        }
    };

    useEffect(() => {
        checkApplicationPermission();
    }, []);


    async function onDisplayNotification() {
        if (Platform.OS === 'ios') {
            // Request permissions (required for iOS)
            await notifee.requestPermission()
        }

        // Create a channel (required for Android)
        const channelId = await notifee.createChannel({
            id: 'default1234',
            name: 'Default Channel 1234',
            sound: 'default',
            importance: AndroidImportance.HIGH
        });

        // Display a notification
        await notifee.displayNotification({
            title: 'Notification Title',
            body: 'Main body content of the notification',
            android: {
                channelId,
                smallIcon: 'ic_launcher', // optional, defaults to 'ic_launcher'.
                // pressAction is needed if you want the notification to open the app when pressed
                pressAction: {
                    id: 'default',
                },
            },
        });
    }


    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Button title="Display Notification" onPress={() => onDisplayNotification()} />
        </View>
    )
}

export default Notifee