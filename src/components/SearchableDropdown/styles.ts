import { StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Colors, Typography } from '../../constant';

const styles = StyleSheet.create({
  container: {
    width: wp(90),
    zIndex: 999,
  },
  dropdwn: {
    borderColor: Colors.NEUTRAL[300],
    borderRadius: 8,
    paddingStart: 15,
    height: hp(5),
    marginBottom: hp(1),
  },
  placeholderStyle: {
    color: Colors.PRIMARY[400],
    ...Typography.BodyMedium13,
  },
  arrowIconStyle: {
    tintColor: Colors.PRIMARY[400],
  },
  dropDownContainerStyle: {
    borderColor: Colors.NEUTRAL[300],
    backgroundColor: Colors.NEUTRAL[200],
  },
  listItemLabelStyle: {
    color: Colors.PRIMARY[400],
    ...Typography.BodyMedium13,
  },
  textStyle: {
    color: Colors.PRIMARY[400],
    ...Typography.BodyMedium13,
  },
});

export default styles;
