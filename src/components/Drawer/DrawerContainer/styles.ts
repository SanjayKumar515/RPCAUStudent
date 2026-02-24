import {StyleSheet} from 'react-native';
import {Colors, Fonts, Typography} from '../../../constant';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  listView: {
    flex: 1,
    marginTop: hp(4),
  },
  itemView: {
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    paddingVertical:hp(2),
  },
  itemImage: {
    width: 60,
    resizeMode:'cover',
    alignSelf: 'center',
    height: 55,
  },
  itemText: {
    color: Colors.PRIMARY[400],
    textAlign: 'center',
    maxWidth: wp(17),
    fontFamily: Fonts.Medium,
    fontSize: wp(2.5),
  },
  listHeader: {
    width: wp(80),
    marginBottom: hp(2),
    paddingVertical: hp(1),
    backgroundColor: Colors.PRIMARY[100],
    borderRadius: 10,
  },
  listHeaderText: {
    color: Colors.PRIMARY[300],
    marginLeft: hp(4),
    ...Typography.BodyBold14,
  },
});

export default styles;
