import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../../constant';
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
  noListAvailableText: {
    fontFamily: Fonts.SemiBold,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.PRIMARY[ 400 ],
    marginLeft: hp( 1 ),
  },
  sectionContainer: {
    backgroundColor: Colors.PRIMARY[ 300 ],
    elevation: 3,
    alignSelf: 'center',
    flex: 1,
    justifyContent: 'center',
    marginTop: hp( 1 ),
    marginBottom: hp( 1 ),
    borderRadius: 8,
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
    fontFamily: Fonts.SemiBold,
    fontSize: 16,
    color: Colors.PRIMARY[ 200 ],
    // textAlign: 'left',
    margin: hp( 2.5 ),
  },
  button: {
    width: wp( 85 ),
    marginTop: hp( 2 ),
    marginBottom: hp( 2 ),
    justifyContent: 'center',
    alignItems: 'center',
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
} );

export default styles;
