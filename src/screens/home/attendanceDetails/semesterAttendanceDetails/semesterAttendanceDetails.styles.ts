import { StyleSheet } from 'react-native';
import { Colors, Fonts, Typography } from '../../../../constant';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  semesterNameContainer: {
    backgroundColor: Colors.PRIMARY[300],
    marginTop: hp(1),
    marginBottom: hp(0.5),
    width: wp(93),
    borderRadius: 12,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  qualificationCard: {
    width: wp(93),
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    margin: hp(0.5),
  },
  textBodyContainer: {
    marginTop: hp(1),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(1),
    alignSelf: 'center',
    backgroundColor: 'transparent',
    borderRadius: 20,
  },
  noqualificationDetailsAvailable: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(2),
  },
  noqualificationAvailableText: {
    color: Colors.PRIMARY[400],
    marginLeft: hp(1),
    ...Typography.H5Medium16,
  },
  listView: {
    marginTop: hp(2),
    marginBottom: hp(15),
  },
  textBody: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: hp(1),
    justifyContent: 'space-between',
  },
  totalAmountCard: {
    position: 'absolute',
    bottom: hp(0),
    width: wp(93),
    backgroundColor: Colors.PRIMARY[100],
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    margin: hp(0.5),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalAmountText: {
    fontFamily: Fonts.Bold,
    color: Colors.PRIMARY[300],
    textAlign: 'center',
  },
});

export default styles;
