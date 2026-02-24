import { StyleSheet } from "react-native";
import { Colors, Typography } from "../../constant";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const styles = StyleSheet.create({
  detailHeadingView: {
    alignItems: "center",
    marginTop: hp(1),
    backgroundColor: Colors.NEUTRAL[100],
    flexDirection: "row",
  },
  verticalLineSepreator: {
    width: 3,
    height: hp(5),
    backgroundColor: Colors.PRIMARY[100],
  },
  editIcon: {
    width: 16,
    height: 16,
    marginLeft: hp(2),
  },
  headingText: {
    color: Colors.PRIMARY[400],
    marginLeft: hp(1),
    marginTop: hp(0.5),
    ...Typography.H5Medium16,
  },
  headlineButtonView: {
    position: "absolute",
    right: 0,
    width: wp(20),
    borderRadius: 3,
    alignItems: "center",
    justifyContent: "center",
    padding: hp(0.3),
    marginRight: hp(1),
    borderWidth: 1,
    borderColor: Colors.PRIMARY[400],
  },
  headlineButtonText: {
    color: Colors.PRIMARY[400],
    ...Typography.BodyRegular12,
  },
});

export default styles;
