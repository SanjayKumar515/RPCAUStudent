import { StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Colors, Fonts } from '../../../../constant';

export default StyleSheet.create( {
  section: {
    marginHorizontal: wp( 4 ),
    marginVertical: hp( 2 ),
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp( 1 ),
  },
  label: {
    fontSize: 12,
    color: Colors.PRIMARY[ 100 ],
    fontFamily: Fonts.Bold,
    marginLeft: wp( 2 ),
  },
  uploadBox: {
    height: hp( 30 ),
    backgroundColor: Colors.PRIMARY[ 300 ],
    borderRadius: wp( 4 ),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.PRIMARY[ 400 ],
    overflow: 'hidden',
  },
  uploadBoxSignature: {
    height: hp( 7 ),
    backgroundColor: Colors.PRIMARY[ 300 ],
    borderRadius: wp( 4 ),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.PRIMARY[ 400 ],
    overflow: 'hidden',
  },

  uploadImage: {
    width: wp( 100 ),
    height: hp( 27 ),
  },
  uploadIcon: {
    width: wp( 95 ),
    height: hp( 10 ),
  },
  viewButton: {
    padding: wp( 2 ),
  },
  viewText: {
    fontSize: wp( 3.5 ),
    color: Colors.PRIMARY[ 900 ],
    textDecorationLine: 'underline',
    fontFamily: Fonts.SemiBold,
    marginRight: wp( 2 ),
  },
} );
