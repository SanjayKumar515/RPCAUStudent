import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../constant';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create( {
  noListAvailable: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp( 20 ),
  },
  quickLink: {
    width: wp( 20 ),
    height: hp( 10 ),
    margin: wp( 2 ),
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  quickLinkIconContainer: {
    backgroundColor: Colors.PRIMARY[ 100 ],
    borderRadius: 5,
    width: wp( 13 ),
    justifyContent: 'center',
    alignItems: 'center',
    height: hp( 6 ),
    elevation: 3,
  },
  imageIcon: {
    height: hp( 3 ),
    width: wp( 8 ),
    resizeMode: 'contain',
    elevation: 4,
  },
  quickLinkTitle: {
    fontSize: 10,
    fontFamily: Fonts.Bold,
    color: Colors.PRIMARY[ 400 ],
    textAlign: 'center',
    padding: 2,
  },
   carouselItem: {
    backgroundColor: '#fff',
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    width: '100%',
    height: '100%',
  },
  carouselImage: {
    width: wp( 95 ),
    height: hp( 28 ),
  },
  carouselOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    // padding: hp(2),
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  carouselTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: Fonts.SemiBold,
    textAlign: 'center',
  },
  bannerContainer: {
    marginVertical: hp( 1 ),
    alignItems: 'center',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    // marginTop: hp(1),
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.PRIMARY[ 100 ],
    marginHorizontal: 4,

  },
  paginationDotActive: {
    width: 16,
    backgroundColor: Colors.SECONDARY[ 100 ] + '50',
  },

} );

export default styles;
