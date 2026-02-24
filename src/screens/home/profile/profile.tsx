import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
  FlatList,
  NativeModules,
  Switch,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../@types';
import {
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Colors, Icon, Images } from '../../../constant';
import styles from './profile.styles';
import {
  Button,
  CommonAlertModal,
  CustomHeader,
  TextView,
} from '../../../components';
import { handleSignout } from '../../../helpers/helpers';
import { UserData, UserDataContext } from '../../../context/userDataContext';
import { LocalStorage } from '../../../helpers/localstorage';
import ReactNativeBiometrics from 'react-native-biometrics';

const { DeviceSecurity } = NativeModules;

interface MenuItemProps {
  icon: any;
  title: string;
  onPress?: () => void;
}

const ProfileMenuItem: React.FC<MenuItemProps> = ( { icon, title, onPress } ) => (
  <TouchableOpacity
    style={ styles.menuItem }
    onPress={ onPress }
    activeOpacity={ 0.7 }
  >
    <View style={ styles.menuIconContainer }>
      <Image source={ icon } style={ styles.menuIcon } resizeMode="contain" />
    </View>
    <Text style={ styles.menuTitle }>{ title }</Text>
    <Icon family="MaterialIcons" name="arrow-forward-ios" size={ 16 } />
  </TouchableOpacity>
);

const rnBiometrics = new ReactNativeBiometrics( {
  allowDeviceCredentials: true,
} );

type ProfileScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'Profile'
>;

const menuItems = [
  { icon: Images.ic_user, title: 'Basic Details', screen: 'BasicDetails' },
  { icon: Images.ic_courseProgram, title: 'Current Session Details', screen: 'currentSessionDetails' },
  { icon: Images.ic_academicDetails, title: 'Academic Details', screen: 'AcademicDetails' },
  { icon: Images.ic_certificateDetails, title: 'Certificate Details', screen: 'CertificateDetails' },
  { icon: Images.ic_bankDetails, title: 'Bank Details', screen: 'BankDetails' },
  { icon: Images.ic_changePassword, title: 'Change Password', screen: 'ChangePassword' },
];

const Profile = () => {
  const navigation = useNavigation<ProfileScreenNavigationType>();
  const { setIsLoggedIn, userData, profileDetails } =
    useContext<UserData>( UserDataContext );
  const { showAlert, hideAlert } = CommonAlertModal();

  const [ enableFinger, setEnableFinger ] = useState<boolean>( false );
  const [ sensorAvailable, setSensorAvailable ] = useState( false );

  const profilePhoto = profileDetails?.Table?.[ 0 ]?.Photo;

  const signout = async () => {
    handleSignout( setIsLoggedIn );
  };

  // ✅ Check Sensor Safely
  const verifyIfSensorIsAvailable = async () => {
    try {
      const { available } = await rnBiometrics.isSensorAvailable();
      return available;
    } catch ( error ) {
      console.log( 'Sensor error:', error );
      return false;
    }
  };



  // ✅ Fingerprint Prompt
  const createSignature = async () => {
    try {
      const result = await rnBiometrics.simplePrompt( {
        promptMessage: 'Confirm Biometric Authentication',
      } );

      if ( result.success ) {
        await LocalStorage.save( 'isAppLockEnable', 'true' );
        setEnableFinger( true );
      } else {
        Alert.alert(
          'Authentication Cancelled',
          'Biometric authentication was cancelled.'
        );
        setEnableFinger( false );
      }
    } catch ( error ) {
      console.log( 'Biometric error:', error );
      Alert.alert(
        'Authentication Failed',
        'Unable to authenticate using biometrics.'
      );
      setEnableFinger( false );
    }
  };

  // ✅ Initial Sensor Check
  useEffect( () => {
    const init = async () => {
      const available = await verifyIfSensorIsAvailable();
      setSensorAvailable( available );
    };
    init();
  }, [] );

  // ✅ Optional Native Lock Check
  useEffect( () => {
    const checkLockType = async () => {
      try {
        const lockType = await DeviceSecurity.getLockType();
        if ( lockType === 'secured' ) {
          setSensorAvailable( true );
        }
      } catch ( e ) {
        console.log( 'DeviceSecurity error:', e );
      }
    };
    checkLockType();
  }, [] );

  // ✅ Check Stored Value Properly
  useEffect( () => {
    const checkEnable = async () => {
      const value = await LocalStorage.read( 'isAppLockEnable' );
      setEnableFinger( value === 'true' );
    };
    checkEnable();
  }, [] );

  // ✅ Switch Handler (With Alert if Not Available)
  const loginByBiometric = async ( value: boolean ) => {
    if ( value ) {
      const isAvailable = await verifyIfSensorIsAvailable();

      if ( !isAvailable ) {


        showAlert(
          'Biometric Not Available',
          'Your device does not support biometric authentication or it is not configured.',
          'Ok',
          () => hideAlert(),
        );
        setEnableFinger( false );
        return;
      }

      await createSignature();
    } else {
      setEnableFinger( false );
      await LocalStorage.removeItem( 'isAppLockEnable' );
    }
  };

  const renderAppLockFooter = () => {


    return (
      <View>
        <View style={ styles.itemMenuRow }>
          <View style={ styles.itemMenuIconNameRow }>
            <View style={ { flexDirection: 'row', alignItems: 'center' } }>
              <View style={ styles.menuIconContainer }>
                <Icon
                  family="Entypo"
                  name="lock"
                  color={ Colors.PRIMARY[ 300 ] }
                  size={ 20 }
                />
              </View>

              <Text style={ styles.appLockTitle }>
                App Lock
              </Text>
            </View>

            <Switch
              value={ enableFinger }
              onValueChange={ loginByBiometric }
            />
          </View>
        </View>
      </View>
    );
  };

  return (
    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={ { paddingBottom: hp( 4 ) } }>
        <CustomHeader
          title="My Profile"
          onBack={ () => navigation.goBack() }
        />

        {/* Profile Card */ }
        <View style={ styles.profileCard }>
          <Image
            source={ profilePhoto ? { uri: profilePhoto } : Images.ic_user }
            style={ styles.avatar }
          />

          <View>
            <TextView style={ styles.welcomeText }>Welcome</TextView>
            <TextView style={ styles.profileName }>
              { userData?.fullname || userData?.user?.fullname }
            </TextView>
          </View>
        </View>

        {/* Menu List */ }
        <View style={ styles.menuSection }>
          <FlatList
            data={ menuItems }
            keyExtractor={ ( item ) => item.title }
            renderItem={ ( { item } ) => (
              <ProfileMenuItem
                icon={ item.icon }
                title={ item.title }
                onPress={ () =>
                  navigation.navigate( item.screen as never )
                }
              />
            ) }
            ListFooterComponent={ renderAppLockFooter }
            scrollEnabled={ false }
          />
        </View>

        {/* Logout Button */ }
        <Button
          onPress={ signout }
          title="Logout"
          style={ styles.button }
        />
      </ScrollView>
    </ImageBackground>
  );
};

export default Profile;