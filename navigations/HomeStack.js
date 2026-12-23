import React from 'react'
import { createStackNavigator, CardStyleInterpolators } from "@react-navigation/stack";
import Profile from '../screens/Profile'
import LocationSearch from '../screens/LocationSearch'
import WorkDetail from '../screens/WorkDetail'
import ApplyWork from '../screens/ApplyWork'
import { Easing } from 'react-native'
import Confirmation from '../screens/Confirmation';
import ResetPassowrd from '../screens/ResetPassword';
import AddWork from '../screens/AddWork';
import EditProfile from '../screens/EditProfile';
import ChangePassword from '../screens/ChangePassword';
import Help from '../screens/Help';
import Reviews from '../screens/Reviews';
import PaymentMethods from '../screens/PaymentMethods';
import AddEditPaymentMethod from '../screens/AddEditPaymentMethod';
import GeneralSearchResult from '../screens/GeneralSearchResult';
import ResultFilter from '../screens/ResultFilter';
import ChatDetails from '../../websocket/ChatDetails';
import Websocket from '../../websocket/Websocket';
import UpdateProfile from '../screens/UpdateProfile';
import GeneralPeopleProfile from '../screens/GeneralPeopleProfile';


import Auth from './Auth';
import GeneralSearch from '../screens/GeneralSearch';
import GeneralReviews from '../screens/GeneralReviews';
import NotificationMainScreen from '../screens/NotificationMainScreen';
import { useSelector } from 'react-redux';
import { stateUserData } from '../../redux/reducers/userReducer';
import DisabledPayment from '../screens/DisabledPayment';
import DisabledPaymentMethods from '../screens/DisabledPaymentMethods';
import DisabledDirectPaymentDone from '../screens/DisabledDirectPaymentDone';
import DisabledCreateNewStripePayments from '../screens/DisabledCreateNewStripePayments';
import Subscription from '../screens/Subscription';
import SubscriptionDetails from '../screens/SubscriptionDetails';
import ExpiredPosts from '../screens/ExpiredPosts';
import AddFeed from '../screens/AddFeed';
import FeedDetail from '../screens/FeedDetails';
import MyFeeds from '../screens/MyFeeds';
import ReportPost from '../screens/ReportPost';
import ReportUser from '../screens/ReportUser';
import EditWork from '../screens/EditWork';
import ProjectBoard from '../screens/ProjectBoard';
import EditProjectBoard from '../screens/EditProjectBoards';
import ProjectBoardDetails from '../screens/ProjectBoardDetails';
import Promotion from '../screens/Promotion';
import PromotionDetail from '../screens/PromotionDetail';
import AdminNotificationsDetails from '../screens/AdminNotificationsDetails';
import { useNavigationState } from '@react-navigation/native';
import Search from '../screens/Search';
import Home from '../screens/Home';
import Feed from '../screens/Feed';


const Stack = createStackNavigator()

const config = {
    animation: 'spring',
    config: {
        stiffness: 1000,
        damping: 50,
        mass: 3,
        overshootClamping: false,
        restDisplacementThreshold: 0.01,
        restSpeedThreshold: 0.01,
    }
}

const closeConfig = {
    animation: 'timing',
    config: {
        duration: 200,
        easing: Easing.linear,
    }
}

const HomeStack = () => {

    const userData = useSelector(stateUserData)
    const navigationState = useNavigationState(state => state);
    const activeTabIndex = navigationState.index;

    return (
        <Stack.Navigator
            initialRouteName={activeTabIndex === 0 ?
                'EditProfile' : activeTabIndex === 1 ?
                    'Search' : activeTabIndex === 2 ?
                        'Websocket' : activeTabIndex === 3 ? 'Home' : 'Feed'}
            screenOptions={{
                headerShown: false
            }}
        >
            {userData.sessionUser.payment_status === 'Completed' ?
                <>

                    <Stack.Screen name="Feed" component={Feed} />
                    <Stack.Screen name="Home" component={Home} />
                    <Stack.Screen name="Search" component={Search} />
                    <Stack.Screen name="Auth" component={Auth} />
                    <Stack.Screen name="Profile" component={Profile} />
                    <Stack.Screen name="LocationSearch" component={LocationSearch} />
                    <Stack.Screen name="WorkDetail" component={WorkDetail} />
                    <Stack.Screen name="AddWork" component={AddWork} />

                    <Stack.Screen name="ChatDetails" component={ChatDetails} />
                    <Stack.Screen name="Websocket" component={Websocket} />

                    <Stack.Screen name="AddFeed" component={AddFeed} />
                    <Stack.Screen name="FeedDetail" component={FeedDetail} />
                    <Stack.Screen name="MyFeeds" component={MyFeeds} />

                    <Stack.Screen name="ReportPost" component={ReportPost} />
                    <Stack.Screen name="ReportUser" component={ReportUser} />
                    <Stack.Screen name="EditWork" component={EditWork} />

                    <Stack.Screen
                        name="ApplyWork"
                        component={ApplyWork}
                        options={{
                            gestureDirection: 'horizontal',
                            gestureEnabled: true,
                            transitionSpec: {
                                open: config,
                                close: closeConfig,
                            },
                            cardStyleInterpolator: CardStyleInterpolators.forModalPresentationIOS,
                        }}
                    />
                    <Stack.Screen name="ResetPassowrd" component={ResetPassowrd} />
                    <Stack.Screen name="Confirmation" component={Confirmation} />
                    <Stack.Screen name='EditProfile' component={EditProfile} />
                    <Stack.Screen name='UpdateProfile' component={UpdateProfile} />
                    <Stack.Screen name='ChangePassword' component={ChangePassword} />
                    <Stack.Screen name='Help' component={Help} />
                    <Stack.Screen name='Reviews' component={Reviews} />
                    <Stack.Screen name='PaymentMethods' component={PaymentMethods} />
                    <Stack.Screen name='AddEditPaymentMethod' component={AddEditPaymentMethod} />
                    <Stack.Screen name='GeneralSearchResult' component={GeneralSearchResult} />
                    <Stack.Screen name='ResultFilter' component={ResultFilter} />
                    <Stack.Screen name="GeneralPeopleProfile" component={GeneralPeopleProfile} />
                    <Stack.Screen name="GeneralSearch" component={GeneralSearch} />
                    <Stack.Screen name="GeneralReviews" component={GeneralReviews} />
                    <Stack.Screen name="NotificationMainScreen" component={NotificationMainScreen} />
                    <Stack.Screen name="Subscription" component={Subscription} />
                    <Stack.Screen name="SubscriptionDetails" component={SubscriptionDetails} />
                    <Stack.Screen name="ExpiredPosts" component={ExpiredPosts} />

                    <Stack.Screen name="ProjectBoard" component={ProjectBoard} />
                    <Stack.Screen name="EditProjectBoard" component={EditProjectBoard} />
                    <Stack.Screen name="ProjectBoardDetails" component={ProjectBoardDetails} />

                    <Stack.Screen name="Promotion" component={Promotion} />
                    <Stack.Screen name="PromotionDetail" component={PromotionDetail} />

                    <Stack.Screen name="AdminNotificationsDetails" component={AdminNotificationsDetails} />
                </>
                :
                <>
                    <Stack.Screen name="DisabledPayment" component={DisabledPayment} />
                    <Stack.Screen name='DisabledPaymentMethods' component={DisabledPaymentMethods} />
                    <Stack.Screen name='DisabledDirectPaymentDone' component={DisabledDirectPaymentDone} />
                    <Stack.Screen name='DisabledCreateNewStripePayments' component={DisabledCreateNewStripePayments} />
                </>
            }
        </Stack.Navigator>
    )
}

export default HomeStack