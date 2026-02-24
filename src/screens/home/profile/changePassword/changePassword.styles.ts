import { StyleSheet } from 'react-native';
import { Colors, Typography } from '../../../../constant';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },

  namecontainer: {
    justifyContent: 'space-evenly',
    marginTop: hp(1),
  },
  loginlogo: {
    width: wp(70),
    height: hp(25),
    alignSelf: 'center',
    resizeMode: 'contain',
  },

  univertyname: {
    color: Colors.PRIMARY[100],
    textAlign: 'center',
    ...Typography.H4Semibold20,
  },
  loginText: {
    color: Colors.PRIMARY[100],
    textAlign: 'center',
    ...Typography.H5Medium16,
  },
  welcometext: {
    marginTop: hp(1),
    color: Colors.PRIMARY[100],
    textAlign: 'center',
    ...Typography.H5Medium15,
  },
  inputContainer: {
    flex: 1,
    alignItems: 'center',
  },
  establishedText: {
    color: Colors.PRIMARY[400],
    marginTop: hp(2),
    textAlign: 'center',
    ...Typography.H6Semibold13,
  },
  inputBody: {
    marginTop: hp(2),
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInput: {
    color: Colors.PRIMARY[100],
    ...Typography.BodyBold12,
  },
  signinButton: {
    width: wp(80),
    marginTop: hp(3),
  },
  informationView: {
    width: wp(78),
  },
  informationText: {
    color: Colors.PRIMARY[200],
    textAlign: 'left',
    ...Typography.H6Semibold13,
  },
});

export default styles;
