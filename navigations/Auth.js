import { createStackNavigator, CardStyleInterpolators } from "@react-navigation/stack";
import Welcome from '../screens/Welcome'
import SignUp from '../screens/SignUp'
import Login from "../screens/Login";
import Authentication from "../screens/Authentication";
import Profession from '../screens/Profession'
import Qualification from '../screens/Qualification'
import LocationSearch from '../screens/LocationSearch'
import ForgetPassowrd from '../screens/ForgetPassword'
import ResetPassowrd from '../screens/ResetPassword'
import { Easing } from 'react-native'
import TermOfService from "../screens/TermOfService";
import PrivacyPolicy from "../screens/PrivacyPolicy";
import StripePayment from "../screens/StripePayment";
import SecretCode from "../screens/SecretCode";
import Notifee from "../screens/Notifee";
import Splash from "../screens/Splash";
import { withIAPContext } from "react-native-iap";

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

const Auth = () => {
    return (
        <Stack.Navigator
            initialRouteName='Welcome'
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name="Notifee" component={Notifee} />
            <Stack.Screen name="Splash" component={Splash} />
            <Stack.Screen name="Welcome" component={withIAPContext(Welcome)} />
            <Stack.Screen name="StripePayment" component={StripePayment} />
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="ForgetPassowrd" component={ForgetPassowrd} />
            <Stack.Screen name="ResetPassowrd" component={ResetPassowrd} />
            <Stack.Screen name="SignUp" component={SignUp} />
            <Stack.Screen name="Authentication" component={Authentication} />
            <Stack.Screen name="Profession" component={Profession} />
            <Stack.Screen name="LocationSearch" component={LocationSearch} />
            <Stack.Screen name="Qualification" component={Qualification} />
            <Stack.Screen name="SecretCode" component={SecretCode} />


            <Stack.Screen
                name="TermOfService"
                component={TermOfService}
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
            <Stack.Screen
                name="PrivacyPolicy"
                component={PrivacyPolicy}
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
        </Stack.Navigator>
    )
}

export default Auth