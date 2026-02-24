import {StyleSheet} from 'react-native';
import {Colors, Typography} from '../../constant';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  container: {
    width: '90%',
    alignSelf: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    height: hp(6),
    borderRadius:50,
    elevation:5
  },
  tabButtons: {
    justifyContent: 'center',
    flex: 1,
    alignItems: 'center',
    height: '100%',
  },
  buttonTextStyle: {
    ...Typography.H6Semibold13,
  },
});

export default styles;
