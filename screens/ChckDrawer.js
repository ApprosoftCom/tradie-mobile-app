import { View, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import DrawerContent from "./DrawerContent";
import Ionicons from 'react-native-vector-icons/Ionicons';

const ChckDrawer = () => {

    const [drawerVisible, setDrawerVisible] = useState(false);

    const openDrawer = () => {
        setDrawerVisible(!drawerVisible);
    };

    const closeDrawer = () => {
        setDrawerVisible(false);
    };
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={openDrawer} style={styles.toggleButton}>
                <Ionicons name="menu" size={30} />
            </TouchableOpacity>

            {/* Render the custom drawer based on visibility */}
            {drawerVisible && <DrawerContent onClose={closeDrawer} />}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20, // Adjust as needed
    },
    toggleButton: {
        padding: 10,
        backgroundColor: '#ddd',
    },

});

export default ChckDrawer