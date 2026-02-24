import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../constant';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create( {
  container: {
    flex: 1,
    backgroundColor: Colors.SECONDARY[ 200 ],
  },
  qualificationCard: {
    width: wp( 93 ),
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    margin: hp( 0.5 ),
  },
  textBodyContainer: {
    marginTop: hp( 1 ),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp( 1 ),
    alignSelf: 'center',
    backgroundColor: 'transparent',
    borderRadius: 20,
  },
  noqualificationDetailsAvailable: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: hp( 20 ),

  },
  noqualificationAvailableText: {
    color: Colors.PRIMARY[ 400 ],
    marginLeft: hp( 1 ),
    fontFamily: Fonts.Bold,
    fontSize: 16,
    textAlign: 'center',

  },
  listView: {
    marginTop: hp( 2 ),
    marginBottom: hp( 15 ),
  },
  textBody: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: hp( 1 ),
    justifyContent: 'space-between',
  },
  totalAmountCard: {
    position: 'absolute',
    bottom: hp( 7 ),
    width: wp( 93 ),
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    margin: hp( 0.5 ),
  },
  totalAmountText: {
    fontFamily: Fonts.Bold,
    color: '#000',
  },
  menuSection: {
    flex: 1,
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
} );

export default styles;
