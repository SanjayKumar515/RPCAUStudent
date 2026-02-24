import { StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Typography from '../../../constant/fontSize';
import Colors from '../../../constant/colors';
import { Fonts } from '../../../constant';

const styles = StyleSheet.create( {
  headerContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: wp( 80 ),
    top: hp( 4 ),
    position: 'absolute',
  },

  dashboardBack: {
    height: hp( 12 ),
    width: wp( 95 ),
    overflow: 'hidden',
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
    alignSelf: 'center',
  },
  welcomeText: {
    fontFamily: Fonts.SemiBold,
    fontSize: wp( 4 ),
    color: Colors.PRIMARY[ 400 ],
    textAlign: 'left',
    marginBottom: hp( 0.25 ),
  },

  profileCard: {
    alignItems: 'center',
    backgroundColor: Colors.PRIMARY[ 300 ],
    marginHorizontal: wp( 4 ),
    marginTop: hp( 2 ),
    borderRadius: wp( 3 ),
    paddingVertical: hp( 2 ),
    flexDirection: 'row',
    gap: wp( 4 ),
    paddingHorizontal: wp( 4 ),
    elevation: 3,
  },
  avatar: {
    width: wp( 15 ),
    height: wp( 15 ),
    borderRadius: wp( 8 ),
    marginRight: wp( 4 ),
    backgroundColor: Colors.PRIMARY[ 200 ],
    resizeMode: 'contain',
  },
  profileName: {
    fontFamily: Fonts.Bold,
    fontSize: wp( 4 ),
    color: Colors.PRIMARY[ 400 ],
  },
  menuSection: {
    backgroundColor: Colors.PRIMARY[ 300 ],
    marginHorizontal: wp( 4 ),
    marginTop: hp( 2 ),
    borderRadius: wp( 2 ),
    overflow: 'hidden',
    elevation: 3,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp( 2 ),
    paddingHorizontal: wp( 4 ),
    borderBottomWidth: 1,
    borderBottomColor: Colors.NEUTRAL[ 200 ],
  },
  menuIcon: {
    width: wp( 5 ),
    height: wp( 5 ),
    tintColor: Colors.PRIMARY[ 700 ],
    resizeMode: 'contain',
  },
  menuIconContainer: {
    backgroundColor: Colors.PRIMARY[ 100 ],
    borderRadius: 5,
    width: hp( 4 ),
    justifyContent: 'center',
    alignItems: 'center',
    height: hp( 4 ),
    marginRight: wp( 3 ),
  },
  menuTitle: {
    fontFamily: Fonts.SemiBold,
    fontSize: 14,
    color: Colors.PRIMARY[ 400 ],
    flex: 1,
  },
  menuArrow: {
    color: Colors.NEUTRAL[ 400 ],
    fontSize: wp( 5 ),
    marginLeft: wp( 2 ),
  },

  logoutBtn: {
    backgroundColor: Colors.PRIMARY[ 100 ],
    marginTop: hp( 3 ),
    borderRadius: wp( 4 ),
    paddingVertical: hp( 1.5 ),
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    width: wp( 40 ),
    alignSelf: 'center',
  },
  logoutBtnText: {
    ...Typography.BodyBold14,
    color: Colors.PRIMARY[ 300 ],
    letterSpacing: 1,
  },
  skeletonContainer: {
    width: wp( 90 ),
    alignSelf: 'center',
    backgroundColor: Colors.PRIMARYRGB[ 100 ],
    borderRadius: 8,
    padding: hp( 1 ),
    marginTop: hp( 1 ),
    marginBottom: hp( 1 ),
  },
  button: {
    width: wp( 90 ),
    marginTop: hp( 2 ),
    marginBottom: hp( 2 ),
    justifyContent: 'center',
    alignItems: 'center',
  },


  itemMenuRow: {
    width: wp( 95 ),
    paddingHorizontal: wp( 4 ),
    paddingVertical: hp( 1.5 ),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    elevation: 4
  },
  itemMenuIconNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
  itemMenuName: {
    color: Colors.PRIMARY[ 400 ],
    marginLeft: hp( 1 ),
    ...Typography.BodyMedium14,
  },
  appLockTitle:{
     fontFamily: Fonts.SemiBold,
    fontSize: 14,
    color: Colors.PRIMARY[ 400 ],
  }
} );
export default styles;
