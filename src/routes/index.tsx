import React, { FC, useContext, useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BackHandler, StatusBar, View } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import SplashScreen from 'react-native-splash-screen';
import { UserData, UserDataContext } from '../context/userDataContext';
import { LocalStorage } from '../helpers/localstorage';
import { AuthStackNavigator, HomeStackNavigator } from '../navigation/index';
import { Colors } from '../constant';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OfflineScreen } from '../components';
import ReactNativeBiometrics from 'react-native-biometrics';

const rnBiometrics = new ReactNativeBiometrics({allowDeviceCredentials: true});
const Stack = createNativeStackNavigator();
const Route: FC = () => {
  const [ userLogin, setUserLogin ] = useState<any>( undefined );
  const { isLoggedIn } = useContext<UserData>( UserDataContext );
   const [isBiometricVerified, setIsBiometricVerified] =
    useState<boolean>(false);
  const [ isOffline, setIsOffline ] = useState( false );

  useEffect( () => {
    getAsync();
  }, [ isLoggedIn ] );

  useEffect(() => {
    checkFingerEnable();
  }, []);

  const getAsync = async () => {
    try {
      let val = await LocalStorage.read( '@login' );
      setUserLogin( val );
      setTimeout( () => {
        SplashScreen.hide();
      }, 2000 );
    } catch ( error ) {
      console.error( 'Error fetching user login status:', error );
      setUserLogin( 'false' );
      setTimeout( () => {
        SplashScreen.hide();
      }, 2000 );
    }
  };
  const checkFingerEnable = async () => {
    const checkIsEnable = await LocalStorage.read('isAppLockEnable');

    console.log('checkIsEnable',checkIsEnable);
    
    if (checkIsEnable) {
      const resultObject = await rnBiometrics.simplePrompt({
        promptMessage: 'Confirm Fingerprint or Face ID',
      });

      if (resultObject.success) {
        setIsBiometricVerified(true);
        await LocalStorage.save('isAppLockEnable', JSON.stringify(true));
      } else {
        BackHandler.exitApp();
      }
    } else {
      setIsBiometricVerified(true);
    }
  };


  //For Fetch Internet Connectivity
  useEffect( () => {
    const unsubscribe = NetInfo.addEventListener( state => {
      setIsOffline( !state.isConnected );
    } );
    return unsubscribe;
  }, [] );

  // Check for user authentication state
  if ( userLogin === undefined || userLogin === 'null' || !isBiometricVerified ) return <></>;
  if ( isOffline ) return <OfflineScreen />;

  return (
    <NavigationContainer>
      <View style={ { flex: 1, backgroundColor: Colors.PRIMARY[ 200 ] } }>
        <StatusBar
          barStyle={ 'light-content' }
          backgroundColor={ Colors.PRIMARY[ 200 ] }
        />
        <SafeAreaView style={ { flex: 1 } }>
          <Stack.Navigator screenOptions={ { headerShown: false } }>
            { userLogin ? (
              <Stack.Screen
                name="HomeStackNavigator"
                component={ HomeStackNavigator }
              />
            ) : (
              <Stack.Screen
                name="AuthStackNavigator"
                component={ AuthStackNavigator }
              />
            ) }
          </Stack.Navigator>
        </SafeAreaView>
      </View>
    </NavigationContainer>
  );
};
export default Route;
