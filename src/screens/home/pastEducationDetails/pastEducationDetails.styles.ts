import { StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Colors, Fonts } from '../../../constant';

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: Colors.PRIMARY[300],
    elevation: 3,
    alignSelf: 'center',
    flex: 1,
    justifyContent: 'center',
    marginTop: hp(1),
    marginBottom: hp(1),
    borderRadius: 8,
    paddingVertical: hp(2),
  },
  sectionContainer: {
    width: wp(93),
    margin: hp(1),
    padding: hp(1.5),
    alignSelf: 'center',
    justifyContent: 'center',
    marginBottom: hp(1),
    borderRadius: 12,
    backgroundColor: Colors.PRIMARY[300],
    borderWidth: 1,
    borderColor: '#cecece',
  },
  textBody: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: hp(1),
    justifyContent: 'space-between',
  },

  cardContainer: {
    flex: 1,
    marginTop: hp(2),
  },

  headerRow: {
    width: wp(90),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  snoText: {
    color: Colors.PRIMARY[100],
    fontFamily: Fonts.Bold,
    fontSize: 13,
  },
  leftHeaderItem: {
    backgroundColor: '#fff',
    position: 'absolute',
    bottom: 4,
    left: 10,
    alignItems: 'center',
  },
  rightHeaderItem: {
    position: 'absolute',
    backgroundColor: '#fff',
    top: 0,
    right: 20,
    alignItems: 'center',
  },
  skeletonContainer: {
    width: wp(90),
    alignSelf: 'center',
    backgroundColor: Colors.PRIMARYRGB[100],
    borderRadius: 8,
    padding: hp(1),
    marginTop: hp(1),
    marginBottom: hp(1),
    borderWidth: 1,
    borderColor: '#cecece',
  },
  skeletonSection: {
    width: wp(85),
    height: hp(4),
    marginBottom: hp(2),
  },
  skeletonButtonSection: {
    width: wp(45),
    height: hp(5),
    marginTop: hp(2),
    alignSelf: 'center',
    borderRadius: 10,
  },
});

export default styles;
