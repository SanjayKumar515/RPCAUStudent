import { StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Colors, Fonts,  } from '../../../constant';

const styles = StyleSheet.create({
  noListAvailable: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(20),
  },
  noListAvailableText: {
    fontFamily: Fonts.SemiBold,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.PRIMARY[400],
    marginLeft: hp(1),
  },
  textBodyContainer: {
    width: wp(93),
    marginTop: hp(1),
    margin: hp(1),
    padding: hp(1),
    alignSelf: 'center',
    justifyContent: 'center',
    marginBottom: hp(1),
    borderRadius: 12,
    elevation: 2,
    backgroundColor: Colors.PRIMARY[300],
  },
  textBody: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: hp(1),
    justifyContent: 'space-between',
  },
  listView: {
    marginTop: hp(2),
    marginBottom: hp(15),
  },
  Label: {
    fontFamily: Fonts.SemiBold,
    fontSize: 16,
    color: Colors.PRIMARY[200],
    textAlign: 'left',
    marginTop: hp(1),
    marginLeft: wp(1),
  },
  skeletonContainer: {
    width: wp(90),
    alignSelf: 'center',
    backgroundColor: Colors.PRIMARYRGB[100],
    borderRadius: 8,
    padding: hp(1),
    marginTop: hp(1),
    marginBottom: hp(1),
  },
  button: {
    width: wp(85),
    marginTop: hp(2),
    marginBottom: hp(2),
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;
