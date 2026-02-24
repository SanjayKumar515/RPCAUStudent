import { StyleSheet } from 'react-native';
import { Colors, Fonts, Typography } from '../../../../constant';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    borderRadius: wp(3),
    backgroundColor: 'white',
    elevation: 3,
    width: wp(93),
    alignSelf: 'center',
    marginBottom: hp(0.5),
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp(0.7),
    padding: hp(1.2),
  },
  icon: {
    width: 12,
    height: 50,
    borderTopRightRadius: wp(3),
    borderBottomRightRadius: wp(3),
  },
  textContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  title: {
    fontSize: 12,
    color: Colors.PRIMARY[400],
    fontFamily: Fonts.SemiBold,
    maxWidth: wp(75),
  },
  subtitle: {
    fontSize: 12,
    color: '#666',
    fontFamily: Fonts.SemiBold,
  },
  time: {
    fontSize: 11,
    color: '#000',
    fontFamily: Fonts.Regular,
  },
});

export default styles;
