import {
    View,
    Text,
    StyleSheet,
    StatusBar,
    TouchableWithoutFeedback,
    TouchableOpacity,
    SafeAreaView
} from 'react-native'
import React, { useState } from 'react'
import Feather from 'react-native-vector-icons/Feather'
import Ionic from 'react-native-vector-icons/Ionicons'
import SearchBottomTabView from '../components/SearchBottomTabView'
import { useNavigation } from '@react-navigation/native'
import { selectSearchAllData, clearAllData } from '../../redux/reducers/searchReducer'
import { useSelector } from 'react-redux'
import store from '../../redux/store'


const GeneralSearchResult = ({ route, navigation }) => {

    const allSearchData = useSelector(selectSearchAllData)
    const params = route.params
    const [people, setPeople] = useState(params?.people)
    const [work, setWork] = useState(params?.work)

    const navigationTab = useNavigation()

    const goToMainPage = () => {
        store.dispatch(clearAllData())
        navigationTab.navigate('GeneralSearch')
    }

    const resultFilter = () => {
        navigation.push('ResultFilter')
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
            <StatusBar backgroundColor="white" barStyle="dark-content" />
            <View style={{ paddingHorizontal: 20, backgroundColor: 'white' }}>
                <View style={styles.inputMainContainer}>
                    <TouchableWithoutFeedback>
                        <View style={styles.inputContainer}>
                            <TouchableOpacity>
                                <Feather name="search" size={20} color="#000" style={styles.icon} />
                            </TouchableOpacity>
                            <View style={styles.searchBtnContainer}>
                                {allSearchData.outerSearch ?
                                    <Text style={styles.inputSearchBtn}>{allSearchData.outerSearchData}</Text>
                                    :
                                    <Text style={styles.inputSearchBtn}>{allSearchData.filterSearchData.trade}</Text>
                                }
                            </View>
                            {allSearchData.outerSearch || allSearchData.filterSearch ?
                                <TouchableOpacity onPress={goToMainPage}>
                                    <Ionic name='close-outline' color="#000" size={20} />
                                </TouchableOpacity>
                                : ''
                            }
                        </View>
                    </TouchableWithoutFeedback>
                    <TouchableOpacity
                        onPress={resultFilter}
                        style={{
                            marginLeft: 25
                        }}>
                        <Text style={{
                            fontSize: 16,
                            fontStyle: 'normal',
                            fontWeight: 400,
                            lineHeight: 16,
                            color: 'black'
                        }}>Filter</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <SearchBottomTabView param={params.parameter} people={people ? people : ''} work={work ? work : ''} />
        </SafeAreaView>
    )
}


const styles = StyleSheet.create({
    inputMainContainer: {
        marginVertical: 8,
        flexDirection: 'row',
        alignItems: 'center'
    },
    inputContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        borderColor: '#E3E5E5',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 8,
        backgroundColor: '#F2F4F5',
        height: 40,
    },
    icon: {
        marginRight: 8,
    },
    searchBtnContainer: {
        paddingVertical: 6,
        flex: 1
    },
    inputSearchBtn: {
        fontSize: 18,
        flex: 1,
        color: '#6C7072'
    },
});

export default GeneralSearchResult