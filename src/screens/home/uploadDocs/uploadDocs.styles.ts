import { StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Colors, Fonts } from '../../../constant';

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
    borderColor: '#b2b4b4',
    borderStyle: 'dashed',
    overflow: 'hidden',
  },
  uploadBoxSignature: {
    height: hp( 7 ),
    backgroundColor: Colors.PRIMARY[ 300 ],
    borderRadius: wp( 4 ),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#b2b4b4',
    borderStyle: 'dashed',
    overflow: 'hidden',
  },

  uploadImage: {
    width: wp( 100 ),
    height: hp( 30 ),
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
  editButton: {
    position: 'absolute',
    top: hp( 1 ),
    right: wp( 2 ),
    backgroundColor: Colors.PRIMARY[ 100 ],
    paddingVertical: hp( 0.5 ),
    paddingHorizontal: wp( 2 ),
    borderRadius: wp( 2 ),
  },
  modalMainView: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp( 5 ),
  },
  modalImagePreview: {
    width: wp( 100 ),
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: hp( 2 ),
    alignItems: 'center',
  },
  modalButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp( 2 ),
    width: '100%',
  }
} );
