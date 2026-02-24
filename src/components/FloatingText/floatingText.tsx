import React, { FC } from 'react';
import { Text, View } from 'react-native';
import styles from './styles';
import { Colors, Icon } from '../../constant';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import TextView from '../TextView/textView';

interface FloatingTextProps {
  value?: any;
  label?: string | null;
  iconType?: any | null;
  iconName?: any | null;
  multiline?: boolean;
}

const FloatingText: FC<FloatingTextProps> = ({
  label,
  value,
  multiline,
  iconType,
  iconName,
}) => {
  return (
    <View
      style={[
        styles.container,
        {
          width: multiline ? wp(83) : wp(38),
        },
      ]}
    >
      <View>
        <Text style={styles.label}>{label}</Text>
      </View>

      <View style={styles.textView}>
        <TextView style={styles.textValue}>{value}</TextView>

        {/* ✅ Show only if both iconType & iconName are defined */}
        {iconType && iconName ? (
          <View style={styles.infoIcon}>
            <Icon
              family={iconType}
              name={iconName}
              color={Colors.FLOATINGINPUT[100]}
              size={15}
            />
          </View>
        ) : null}
      </View>
    </View>
  );
};

export default FloatingText;
