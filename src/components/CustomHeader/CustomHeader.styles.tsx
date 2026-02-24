import { StyleSheet, Platform } from 'react-native';
import { Colors, Fonts } from '../../constant';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create( {
  headerWrapper: {
    width: wp( 100 ),
    backgroundColor: 'transparent',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
    paddingBottom: hp( 1 ),
    ...Platform.select( {
      ios: { paddingTop: hp( 5 ) },
    } ),
  },
  dashboardBack: {
    position: 'absolute',
    width: '100%',
    height: hp( 12 ),
    top: 0,
    left: 0,
    right: 0,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    zIndex: 0,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp( 4 ),
    height: hp( 8 ),
    zIndex: 1,
  },
  headerBack: {
    height: hp( 4 ),
    width: wp( 9 ),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Colors.PRIMARY[ 300 ],
    backgroundColor: Colors.PRIMARY[ 300 ] + '20', // subtle background
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    color: Colors.PRIMARY[ 300 ],
    fontFamily: Fonts.SemiBold,
    marginHorizontal: wp( 2 ),
  },
} );

export default styles;
