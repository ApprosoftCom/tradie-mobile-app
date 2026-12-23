import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, StatusBar, TouchableOpacity, ScrollView, ActivityIndicator, SafeAreaView } from "react-native";
import Ionic from 'react-native-vector-icons/Ionicons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSelector } from "react-redux";
import { stateUserData } from "../../redux/reducers/userReducer";
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import { getSpecifiUserWork } from "../../redux/actions/workAction";

const GeneralReviews = ({ navigation, route }) => {

    const { getUserNameById } = route.params
    const [loading, setLoading] = useState(false)

    const userData = useSelector(stateUserData)

    const [allSessionUserCompletedData, setAllSessionUserCompletedData] = useState()

    useEffect(() => {
        callToFetch()
    }, [])

    const callToFetch = async () => {
        setLoading(true)
        await getSpecifiUserWork(getUserNameById)
            .then(res => {
                if (res.data.status === 200) {
                    setLoading(false)
                    const data = res.data.specificUserWorkData.filter((item, index) => {
                        return (item.status === 'Completed' && item.completedby === getUserNameById)
                    })
                    setAllSessionUserCompletedData(data)
                } else {
                    setLoading(false)
                    setAllSessionUserCompletedData([])
                }
            })
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
            <StatusBar backgroundColor="white" barStyle="dark-content" />

            <View style={styles.container}>
                <View style={{ borderBottomColor: '#E3E5E5', borderBottomWidth: 1 }}>
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <Ionic name='chevron-back-outline' style={styles.icon} />
                        </TouchableOpacity>
                        <View>
                            <Text style={{
                                fontSize: 18,
                                fontStyle: 'normal',
                                fontWeight: 400,
                                lineHeight: 18,
                                color: 'black'
                            }}>Rate & Review</Text>
                        </View>
                        <View><Text style={{ color: 'white' }}>Settings</Text></View>
                    </View>
                </View>
                {loading ?
                    <ActivityIndicator size="small" style={{
                        flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center'
                    }} />
                    :
                    <ScrollView
                        contentContainerStyle={{ flexGrow: 1 }}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                    >

                        {allSessionUserCompletedData?.length > 0 ?
                            allSessionUserCompletedData.map((item, index) => {

                                const yellowStars = Math.floor(item.rating);
                                const hasHalfStar = item.rating % 1 !== 0;

                                const renderStars = () => {
                                    const stars = []
                                    const size = 20

                                    for (let i = 1; i <= yellowStars; i++) {
                                        stars.push(<FontAwesome key={i} name="star" size={size} color="#FFB323" />);
                                    }

                                    if (hasHalfStar) {
                                        stars.push(<FontAwesome key={yellowStars + 1} name="star-half-empty" size={size} color="#FFB323" />);
                                    }

                                    const remainingStars = 5 - (yellowStars + (hasHalfStar ? 1 : 0));
                                    for (let i = 1; i <= remainingStars; i++) {
                                        stars.push(<Ionicons key={yellowStars + (hasHalfStar ? 2 : 1) + i} name="star-outline" size={size} color="#6C7072" />);
                                    }

                                    return stars;
                                };

                                const postBy = userData.users.find((value, index) => {
                                    return value.id === item.by
                                })

                                return (
                                    <TouchableOpacity
                                        key={index}
                                        onPress={() => navigation.push('WorkDetail', {
                                            trade: item.trade,
                                            title: item.title,
                                            by: item.by,
                                            description: item.description,
                                            assignto: item.assignto,
                                            time: item.created_at,
                                            location: item.location,
                                            images: item.images,
                                            status: item.status,
                                            appliedby: item.appliedby,
                                            postId: item.id,
                                            flag: true
                                        })}
                                    >
                                        <View style={{ width: '100%', marginVertical: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', paddingHorizontal: 20 }}>
                                            <View style={{ maxWidth: '60%' }}>
                                                <Text style={{
                                                    fontSize: 18,
                                                    fontStyle: 'normal',
                                                    fontWeight: '700',
                                                    lineHeight: 24,
                                                    color: '#090A0A',
                                                    marginTop: 5
                                                }}>{item.title}</Text>
                                                <Text style={{
                                                    marginTop: 5,
                                                    fontWeight: '700',
                                                    color: '#6B4EFF',
                                                    fontSize: 14,
                                                }}>{postBy.firstname} {postBy.lastname}</Text>
                                                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 5 }}>
                                                    {renderStars()}
                                                    <Text style={{ marginLeft: 5 }}>{item.rating}{item.rating === 5 ? '.0' : ''}</Text>
                                                </View>
                                            </View>

                                            <View style={{ maxWidth: '35%' }}>
                                                <View style={{
                                                    backgroundColor: '#ECFCE5',
                                                    paddingVertical: 8,
                                                    paddingHorizontal: 16,
                                                    borderRadius: 50,
                                                    marginTop: 8
                                                }}>
                                                    <Text
                                                        style={{
                                                            fontSize: 16,
                                                            fontStyle: 'normal',
                                                            fontWeight: 400,
                                                            lineHeight: 16,
                                                            color: '#198155'
                                                        }}
                                                    >Completed</Text>
                                                </View>
                                            </View>

                                        </View>
                                        <View
                                            style={{
                                                borderBottomColor: '#E3E5E5',
                                                borderBottomWidth: 1,
                                                width: '100%',
                                            }}
                                        />
                                    </TouchableOpacity>
                                )
                            })

                            :
                            <View style={{
                                flexDirection: 'row',
                                justifyContent: 'center',
                                paddingVertical: 40
                            }}>
                                <Text style={{ color: '#6C7072' }}>This user has no reviews.</Text>
                            </View>
                        }
                    </ScrollView>
                }

            </View>

        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 10,
        paddingBottom: 10,
        paddingHorizontal: 20
    },
    icon: {
        fontSize: 22,
        color: 'black',
        backgroundColor: 'white'
    },
});

export default GeneralReviews;
