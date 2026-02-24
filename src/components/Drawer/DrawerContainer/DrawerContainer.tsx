import React, { useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useNavigation, DrawerActions } from '@react-navigation/native';

import { Fonts, Icon } from '../../../constant';
import { UserData, UserDataContext, } from '../../../context/userDataContext';
import { handleSignout } from '../../../helpers/helpers';
import ProgressImage from '../../ProgressImage/ProgressImage';

const menuItem = [
  { menuName: 'Home', iconName: 'home', iconType: 'Feather' },
  { menuName: 'My Profile', iconName: 'user', iconType: 'Feather' },
  { menuName: 'Download Forms', iconName: 'file-text', iconType: 'Feather' },
  {
    menuName: 'Previous Degree Course Detail',
    iconName: 'graduation-cap',
    iconType: 'FontAwesome6',
  },
  { menuName: 'Download Result', iconName: 'download', iconType: 'Feather' },
  {
    menuName: 'Past Education Details',
    iconName: 'book',
    iconType: 'FontAwesome',
  },


];

const DrawerContainer = ( props: any ) => {
  const navigation = useNavigation();
  const { setIsLoggedIn, userData, profileDetails } = useContext<UserData>( UserDataContext );

  const signout = async () => {
    handleSignout( setIsLoggedIn );
  };

  const navigateToScreen = ( item: string ) => {
    switch ( item ) {
      case 'Home':
        //@ts-ignore
        navigation.navigate( 'Dashboard' );
        break;
      case 'My Profile':
        //@ts-ignore
        navigation.navigate( 'Profile' );
        break;
      case 'Download Forms':
        //@ts-ignore
        navigation.navigate( 'DownloadForms' );
        break;
      case 'Download Result':
        //@ts-ignore
        navigation.navigate( 'DownloadResult' );
        break;


      case 'Previous Degree Course Detail':
        //@ts-ignore
        navigation.navigate( 'PreviousDegreeCourseDetail' );
        break;

      case 'Past Education Details':
        //@ts-ignore
        navigation.navigate( 'PastEducationDetails' );
        break;
      default:
        break;
    }
    navigation.dispatch( DrawerActions.closeDrawer() );
  };

  const renderMenuItem = ( { item, index }: { item: any; index: number } ) => {
    const isActive = props?.state?.index === index;

    return (

      <TouchableOpacity
        activeOpacity={ 0.9 }
        style={ [ styles.menuItem, isActive && styles.menuItemActive ] }
        onPress={ () =>
          index === 0
            ? navigation.dispatch( DrawerActions.closeDrawer() )
            : navigateToScreen( item.menuName )
        }
      >
        <Icon
          family={ item.iconType }
          name={ item.iconName }
          size={ 20 }
          color={ isActive ? '#fff' : 'rgba(255,255,255,0.85)' }
        />
        <Text
          style={ [
            styles.menuLabel,
            { color: isActive ? '#fff' : 'rgba(255,255,255,0.85)' },
          ] }
          numberOfLines={ 1 }
        >
          { item.menuName }
        </Text>
      </TouchableOpacity>
    );
  };

  const initial =
    userData?.fullname?.[ 0 ]?.toUpperCase() ||
    userData?.user?.fullname?.[ 0 ]?.toUpperCase() ||
    'U';

  const profilePhoto =
    profileDetails?.Table?.[ 0 ]?.Photo ?? null;
  return (
    <View style={ styles.container }>
      {/* Header: avatar + name + settings */ }
      <View style={ styles.header }>
        <View style={ styles.avatarWrap }>
          {/* If you have a profile image, put it here; else show initial */ }
          {/* <Image source={{ uri: userData?.avatarUrl }} style={styles.avatar} /> */ }
          <View style={ styles.avatar }>

            { profilePhoto ? <ProgressImage
              source={ {
                uri:
                  profilePhoto
              } }
              style={ styles.headerProfileImg }
            /> : <Text style={ styles.avatarInitial }>{ initial }</Text> }


          </View>
          {/* <View style={styles.statusDot} /> */ }
        </View>

        <View style={ { flex: 1, marginLeft: wp( 3 ) } }>
          <Text style={ styles.userName } numberOfLines={ 1 }>
            { userData?.fullname || userData?.user?.fullname }
          </Text>
        </View>

        <TouchableOpacity
          style={ styles.settingsBtn }
          onPress={ () => {
            //@ts-ignore
            navigation.dispatch( DrawerActions.closeDrawer() );
          } }
        >
          <Icon family="Fontisto" name="close" size={ 24 } color="#ffffff" />
        </TouchableOpacity>
      </View>

      {/* Menu */ }
      <View style={ styles.menuList }>
        <FlatList
          data={ menuItem }
          keyExtractor={ i => i.menuName }
          renderItem={ renderMenuItem }
          contentContainerStyle={ { paddingVertical: hp( 1 ) } }
        />
      </View>

      {/* Logout */ }
      <TouchableOpacity style={ styles.logoutRow } onPress={ signout }>
        <Icon
          family="Feather"
          name="log-out"
          size={ 22 }
          color="rgba(255,255,255,0.85)"
        />
        <Text style={ styles.logoutText }>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DrawerContainer;

const styles = StyleSheet.create( {
  container: {
    flex: 1,
    paddingTop: hp( 6 ),
    paddingHorizontal: wp( 5 ),
    backgroundColor: 'transparent',
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp( 3 ),
  },
  avatarWrap: {
    width: wp( 13 ),
    height: wp( 13 ),
    borderRadius: wp( 6.5 ),
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: wp( 6.5 ),
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitial: {
    color: '#ffffff',
    fontFamily: Fonts.SemiBold,
    fontSize: wp( 5 ),
  },
  statusDot: {
    position: 'absolute',
    right: -2,
    top: -2,
    width: wp( 3.2 ),
    height: wp( 3.2 ),
    borderRadius: wp( 1.6 ),
    backgroundColor: '#FF3B30', // red dot like screenshot
    borderWidth: 2,
    borderColor: '#6A11CB',
  },
  headerProfileImg: {
    width: 60,
    height: 60,
    borderRadius: 35,
    overflow: 'hidden',
  },
  userName: {
    color: '#ffffff',
    fontFamily: Fonts.SemiBold,
    fontSize: wp( 4.6 ),
  },
  settingsBtn: {
    position: 'absolute',
    top: 0,
    right: -20,
  },

  // Menu list
  menuList: {
    flex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp( 1.5 ),
    paddingHorizontal: wp( 3.5 ),
    borderRadius: 14,
    marginVertical: hp( 0.6 ),
    backgroundColor: 'transparent',
  },
  menuItemActive: {
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  menuLabel: {
    marginLeft: wp( 3 ),
    fontSize: wp( 4 ),
    fontFamily: Fonts.Medium,
  },

  // Logout bottom row
  logoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp( 2 ),
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255,255,255,0.35)',
    marginLeft: hp( 2 ),
  },
  logoutText: {
    marginLeft: wp( 2 ),
    color: 'rgba(255,255,255,0.85)',
    fontSize: wp( 4 ),
    fontFamily: Fonts.SemiBold,
  },
} );
