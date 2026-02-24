import { StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Colors, Typography } from '../../constant';

const styles = StyleSheet.create({
  dropDownContainerWithLabel: {
    alignSelf: 'center',
    marginBottom: hp(1),
  },
  dropDownStyleWithLabel: {
    marginTop: hp(1),
    alignSelf: 'center',
    height: hp(6),
    backgroundColor: Colors.PRIMARYRGB[100],
    borderRadius: 12,
  },
  dropDownLabel: {
    color: Colors.SECONDARY[200],
    ...Typography.H5Medium16,
  },
  dropDownContainerWithoutLabel: {
    width: wp(90),
    alignSelf: 'center',
    backgroundColor: Colors.PRIMARY[200],
    height: hp(12),
    marginBottom: hp(2),
  },
});

export default styles;
