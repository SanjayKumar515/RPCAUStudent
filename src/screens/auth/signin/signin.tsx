import {
  Image,
  ImageBackground,
  Text,
  View,
  Keyboard,
  TouchableWithoutFeedback,
  NativeModules,
  Linking,
  Alert,
} from 'react-native';
import React, { FC, useContext, useEffect, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { showSuccess, showError } from '../../../components/Flashmessge/index';
import { UserData, UserDataContext } from '../../../context/userDataContext';
import { CommonLoader } from '../../../components/CommonLoader/commonLoader';
import { LocalStorage } from '../../../helpers/localstorage';
import styles from './signin.styles';
import { UserService } from '../../../service';
import { Colors, Fonts, Images } from '../../../constant';
import { Button, CommonAlertModal, CustomTextInput, SecondaryTabView, TextView } from '../../../components';
import {
  heightPercentageToDP,
  heightPercentageToDP as hp,
  widthPercentageToDP,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import VersionCheck from 'react-native-version-check';
import { AuthStackProps } from '../../../@types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';


const { DeviceSecurity } = NativeModules;

type SigninScreenNavigationType = NativeStackNavigationProp<
  AuthStackProps,
  'Signin'
>;

const loginType = [
  {
    id: 0,
    tabName: 'User Id',
  },
  {
    id: 1,
    tabName: 'Pattern/Pin',
  },
];

const Signin: FC = () => {
  const navigation = useNavigation<SigninScreenNavigationType>();
  const { setIsLoggedIn, setUserData } = useContext<UserData>( UserDataContext );
  const regNumberRef = useRef<any>( null );
  const passwordRef = useRef<any>( null );

  const [ regNumber, setRegNumber ] = useState( '' );
  const [ password, setPassword ] = useState( '' );
  const { showLoader, hideLoader } = CommonLoader();
  const { showAlert, hideAlert } = CommonAlertModal();

  //For check if app lock is on
  const [ previousLoginData, setPreviousLoginData ] = useState<any>( {} );
  const [ isAppLockOn, setIsAppLockOn ] = useState( false );
  const [ selectedTab, setSelectedTab ] = useState( 0 );
  const [ isDeviceSecure, setDeviceSecure ] = useState( false );

  useEffect( () => {
    handleVersionUpdate();
  }, [] );

  useEffect( () => {
    const focusListener = navigation.addListener( 'focus', () => {
      retrivePreviousLoginData();
      checkAppLockOn();
    } );
    return () => {
      focusListener();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [] );

  const checkAppLockOn = async () => {
    const isLockEnable = await LocalStorage.read( 'isAppLockEnable' );
    const lockType = await DeviceSecurity.getLockType();
    if ( lockType === 'secured' ) {
      setDeviceSecure( true );
    }
    if ( isLockEnable ) {
      setIsAppLockOn( true );
    } else {
      setIsAppLockOn( false );
    }
  };

  const retrivePreviousLoginData = async () => {
    try {
      const regNumber = await LocalStorage.read( 'regNumber' );
      const password = await LocalStorage.read( 'password' );
      const stuName = await LocalStorage.read( 'stuName' );
      if ( regNumber ) {
        setRegNumber( regNumber );
      }
      setPreviousLoginData( {
        regNumber,
        password,
        stuName,
      } );
    } catch ( error ) {
      console.log( 'Erron in retrive previous data', error );
    }
  };

  useEffect( () => {
    const checkStoredUser = async () => {
      const storedUrl = await LocalStorage.read( '@user' );
      if ( storedUrl && typeof storedUrl === 'string' ) {
        setUserData( storedUrl );
        setIsLoggedIn( true );
      }
    };
    checkStoredUser();

  }, [ setIsLoggedIn, setUserData ] );




  const attemptLogin = async ( regNumber: string, password: string ) => {
    try {
      if ( !regNumber ) {
        showError( 'Please enter Registration No..' );
        return;
      }
      if ( !password ) {
        showError( 'Please enter Password..' );
        return;
      }
      const payload = {
        StoredProcedureName: 'SSSP_StudentAuthenticate',
        Parameters: {
          enrollmentno: regNumber,
          password: password,
        },
      };
      showLoader();
      await UserService.commonApiEndpoint( JSON.stringify( payload ) ).then(
        async response => {
          if ( response.data && response.data?.Table[ 0 ]?.IsValidUser === 'Y' ) {
            const userData = response.data?.Table[ 0 ];
            await LocalStorage.save( '@user', userData );
            await LocalStorage.save( '@login', JSON.stringify( true ) );
            await LocalStorage.save( '@Password', payload?.Parameters?.password );
            console.log( 'User Data:', userData );
            saveUserInfo( regNumber, password, userData?.Username );
            setUserData( userData );
            hideLoader();
            setIsLoggedIn( true );
            showSuccess( 'Login Successfully..' );
          } else {
            showError( 'Invalid Username or Password' );
            hideLoader();
          }
        },
      );
    } catch ( error ) {
      console.log( 'Error in attemptLogin:', error );
      hideLoader();
    } finally {
      hideLoader();
    }
  };

  const saveUserInfo = async (
    regNumber: any,
    password: string,
    stuName: string,
  ) => {
    try {
      await LocalStorage.save( 'regNumber', regNumber );
      await LocalStorage.save( 'password', password );
      await LocalStorage.save( 'stuName', stuName );
    } catch ( error ) {
      console.log( 'error', error );
    }
  };


  const askForVerifyPattern = async () => {
    try {
      const result = await DeviceSecurity.verifyPattern();

      if ( result ) {
        const password = await LocalStorage.read( 'password' );
        const regNumber = await LocalStorage.read( 'regNumber' );

        if ( password && regNumber ) {
          setPassword( password );
          setRegNumber( regNumber );
          showLoader();
          await attemptLogin( regNumber, password );
        } else {
          showError( 'Stored login data not found.' );
        }
      } else {
        setSelectedTab( 0 );
      }
    } catch ( error: any ) {
      console.log( 'Error in pattern verification:', error );

      if ( error?.message?.includes( 'Device lock screen is not secured' ) ) {
        showAlert(
          'Secure Login.',
          'Please Go To Setting And Set Secure Pin Or Password For Using This Feature.',
          'Okay',
          () => hideAlert(),
        );
      }

      setSelectedTab( 0 );
    }
  };


  const handleVersionUpdate = async () => {
    try {
      const res = await VersionCheck.needUpdate();
      if ( res?.isNeeded ) {
        Alert.alert(
          'App update available!',
          'Dear student, you are using an old app. Please update it.',
          [
            {
              text: 'Cancel',
              style: 'cancel',
            },
            {
              text: 'Update',
              onPress: async () => {
                try {
                  if ( res?.storeUrl ) {
                    await Linking.openURL( res.storeUrl );
                  } else {
                    console.log( 'Store URL not available' );
                  }
                } catch ( linkingError ) {
                  console.error( 'Error opening store URL:', linkingError );
                }
              },
            },
          ],
        );
      } else {
        console.log( 'No update needed.' );
      }
    } catch ( error ) {
      console.error( 'Error checking for updates:', error );
    }
  };
  console.log( "ATRT", isAppLockOn, isDeviceSecure );


  return (
    <KeyboardAwareScrollView
      contentContainerStyle={ { flexGrow: 1, backgroundColor: "#2c9eaf", paddingBottom: hp( 2 ) } }
      enableOnAndroid={ true }
      extraScrollHeight={ hp( 20 ) }
      keyboardShouldPersistTaps="handled"
      bounces={ false }
    >
      <TouchableWithoutFeedback onPress={ Keyboard.dismiss }>
        <ImageBackground
          source={ Images.img_background }
          resizeMode="cover"
          style={ { flex: 1 } }
        >
          <View style={ styles.container }>

            <Text style={ styles.loginLabel }>Login</Text>

            <View style={ styles.logoContainer }>
              <Image source={ Images.ic_logoWithText } style={ styles.logo } />
            </View>

            {/* Welcome Initialization if Login Data is Saved */ }
            <View>
              { Object.values( previousLoginData ).some( value => !!value ) && (
                <View
                  style={ {
                    width: widthPercentageToDP( 50 ),
                    justifyContent: 'center',
                    alignItems: 'center',
                  } }>
                  <View style={ { width: 60, height: 60, marginTop: '20%' } }>
                    { !previousLoginData?.empImage && (
                      <Image
                        source={ Images.ic_user }
                        style={ { width: 60, height: 60, resizeMode: 'contain' } }
                      />
                    ) }
                  </View>

                  <TextView
                    style={ {
                      color: Colors.PRIMARY[ 400 ],
                      fontFamily: Fonts.Medium,
                      marginTop: heightPercentageToDP( 2 ),
                      textAlign: 'center',
                    } }>
                    Welcome, { previousLoginData?.stuName }
                  </TextView>
                </View>
              ) }
            </View>


            {/* TabView */ }
            { Object.values( previousLoginData ).some( value => !!value ) &&
              isAppLockOn &&
              isDeviceSecure && (
                <View style={ styles.tabView }>
                  <SecondaryTabView
                    tabArray={ loginType }
                    onPressTab={ ( value: any ) => {
                      setSelectedTab( value );
                      if ( value === 1 ) {
                        askForVerifyPattern();
                      }
                    } }
                    selectedTab={ selectedTab }
                  />
                </View>
              ) }

            {/* Input Container */ }
            { !Object.values( previousLoginData ).some( value => !!value ) && (
              <View style={ styles.allTextInputContainer }>
                <CustomTextInput
                  label="Roll No"
                  placeholder="Enter Roll No"
                  value={ regNumber }
                  ref={ regNumberRef }
                  onChangeText={ setRegNumber }
                  rightIcon={ Images.ic_email }
                  rightIconStyle={ styles.icon }
                  placeholderTextColor="#fff"
                  inputStyle={ styles.input }
                  labelStyle={ styles.label }
                  style={ styles.textInputContainer }
                  borderWidth={ 0 }
                  returnKeyType="next"
                  onSubmitEditing={ () => passwordRef.current?.focus() }
                />

                <CustomTextInput
                  ref={ passwordRef }
                  label="Password"
                  placeholder="Password"
                  value={ password }
                  onChangeText={ setPassword }
                  isSecure={ true }
                  rightIcon={ Images.ic_password }
                  rightIconStyle={ styles.icon }
                  placeholderTextColor="#fff"
                  inputStyle={ styles.input }
                  labelStyle={ styles.label }
                  style={ styles.textInputContainer }
                  borderWidth={ 0 }
                  returnKeyType="done"
                  onSubmitEditing={ () => Keyboard.dismiss() }
                />


                {/* Button also goes above the keyboard */ }
                <Button
                  onPress={ () => attemptLogin( regNumber, password ) }
                  title={ "Login" }
                  buttonColor="#fe9d02"
                  buttonWidth={ wp( 86 ) }
                  style={ { marginTop: hp( 2 ) } }
                />
              </View>
            ) }

          </View>
        </ImageBackground>
      </TouchableWithoutFeedback>
    </KeyboardAwareScrollView>
  );
};

export default Signin;
