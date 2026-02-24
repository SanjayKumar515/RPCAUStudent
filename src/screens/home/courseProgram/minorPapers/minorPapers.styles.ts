import { StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Colors, Fonts, Typography } from '../../../../constant';

const styles = StyleSheet.create( {
  noListAvailable: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp( 20 ),
  },
  noListAvailableText: {
    color: Colors.PRIMARY[ 400 ],
    marginLeft: hp( 1 ),
    ...Typography.H5Medium16,
  },
  skeletonView: {
    width: wp( 85 ),
    height: hp( 4 ),
    marginBottom: hp( 2 ),
  },
  skeletonButton: {
    width: wp( 45 ),
    height: hp( 4 ),
    marginBottom: hp( 2 ),
    alignSelf: 'center',
  },
  textBodyContainer: {
    width: wp( 93 ),
    marginTop: hp( 1 ),
    margin: hp( 1 ),
    padding: hp( 1 ),
    alignSelf: 'center',
    justifyContent: 'center',
    marginBottom: hp( 1 ),
    borderRadius: 12,
    elevation: 2,
    backgroundColor: Colors.PRIMARY[ 300 ],
  },
  mainContainer: {
    width: wp( 93 ),
    marginTop: hp( 1 ),
    margin: hp( 1 ),
    padding: hp( 1 ),
    alignSelf: 'center',
    justifyContent: 'center',
    marginBottom: hp( 1 ),
    borderRadius: 12,
    elevation: 2,
    backgroundColor: Colors.PRIMARY[ 300 ],
  },
  textBody: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: hp( 1 ),
    justifyContent: 'space-between',
  },
  listView: {
    marginTop: hp( 2 ),
    marginBottom: hp( 15 ),
  },
  Label: {
    color: Colors.PRIMARY[ 400 ],
    marginLeft: hp( 1 ),
    ...Typography.H5Medium16,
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


   row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  headerRow: {
    backgroundColor: '#f2f2f2',
    elevation: 2,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
  },
  cell: {
    padding: 8,
    fontSize: 14,
    color: Colors.PRIMARY[ 400 ],
    fontFamily: Fonts.Medium,
  },
} );

export default styles;
