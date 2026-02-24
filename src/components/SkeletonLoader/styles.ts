import { StyleSheet } from 'react-native';
import { Colors } from '../../constant';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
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
  skeletonLabel: {
    width: wp(20),
    height: hp(2),
    marginBottom: hp(2),
  },
  skeletonView: {
    width: wp(85),
    height: hp(4),
    marginBottom: hp(2),
  },
  skeletonButton: {
    width: wp(45),
    height: hp(4),
    marginBottom: hp(2),
    alignSelf: 'center',
  },
});

export default styles;
