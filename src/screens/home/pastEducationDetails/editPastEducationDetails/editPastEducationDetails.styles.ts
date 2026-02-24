import { StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Colors, Fonts, Typography } from '../../../../constant';

const styles = StyleSheet.create({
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
  textBodyContainer: {
    width: wp(93),
    margin: hp(0.5),
    padding: hp(0.5),
    alignSelf: 'center',
    justifyContent: 'center',
    marginBottom: hp(0.5),
    borderRadius: 12,
    elevation: 2,
    backgroundColor: Colors.PRIMARY[300],
  },
  mainContainer: {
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
    color: Colors.PRIMARY[400],
    marginLeft: hp(1),
    ...Typography.H5Medium16,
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
  labelStyle: {
    color: '#2e2d2d',
    ...Typography.BodyBold13,
    marginLeft: wp(1),
  },
  textInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 50,
    backgroundColor: '#50aebc',
    width: wp(85),
    alignSelf: 'center',
    marginBottom: hp(1),
    borderColor: '#CECECECC',
    borderWidth: 1,
  },
  input: {
    width: wp(70),
    fontSize: 14,
    color: '#000',
    fontFamily: Fonts.Medium,
  },
});

export default styles;
