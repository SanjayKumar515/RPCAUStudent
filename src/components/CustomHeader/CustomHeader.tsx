import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  Image,
} from 'react-native';
import { Icon, Colors, Images } from '../../constant';
import {
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import styles from './CustomHeader.styles';

interface CustomHeaderProps {
  title: string;
  onBack: () => void;
  style?: any;
  titleStyle?: any;
}

const CustomHeader: React.FC<CustomHeaderProps> = ({
  title,
  onBack,
  style,
  titleStyle,
}) => (
  <View style={[styles.headerWrapper, style]}>
    <Image
      source={Images.img_dashboardBack}
      style={styles.dashboardBack}
      resizeMode="cover"
    />
    <View style={styles.headerContent}>
      <TouchableOpacity onPress={onBack} style={styles.headerBack}>
        <Icon
          family="Octicons"
          name="arrow-left"
          color={Colors.PRIMARY[300]}
          size={wp(5)}
        />
      </TouchableOpacity>
      <Text style={[styles.headerTitle, titleStyle]} numberOfLines={1}>
        {title}
      </Text>

      <View style={{ width: wp(9) }} />
    </View>
  </View>
);

export default CustomHeader;
