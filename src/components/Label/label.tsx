import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { Colors } from '../../constant';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

interface LabelProps {
  text: string;
  style?: any;
}

const Label: React.FC<LabelProps> = ({ text, style }) => {
  return (
    <View style={styles.card}>
      <View style={styles.line} />
      <Text style={[styles.label, style]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: hp(1),
    width: wp(90),
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  line: {
    width: wp(1),
    height: hp(4.5),
    borderRadius:5,
    backgroundColor: Colors.PRIMARY[100],
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.PRIMARY[100],
    margin: hp(1),
  },
});

export default Label;
