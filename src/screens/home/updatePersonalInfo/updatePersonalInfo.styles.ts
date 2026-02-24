import { StyleSheet } from 'react-native';
import { Colors } from '../../../constant';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export default StyleSheet.create({
  skeletonContainer: {
    width: wp(93),
    marginTop: hp(1),
    margin: hp(1),
    padding: hp(1),
    alignSelf: 'center',
    marginBottom: hp(1),
    borderRadius: 12,
    backgroundColor: Colors.PRIMARY[300],
  },
  container: {
    width: wp(93),
    marginTop: hp(1),
    margin: hp(1),
    padding: hp(1),
    alignSelf: 'center',
    marginBottom: hp(1),
    borderRadius: 12,
    elevation: 2,
    backgroundColor: Colors.PRIMARY[300],
  },
});
