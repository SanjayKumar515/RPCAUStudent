import React from 'react';
import { View } from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { Colors } from '../../constant';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import styles from './styles';

type SkeletonLoaderProps = {
  itemCount?: number;
  showButton?: boolean;
  showLabel?: boolean;
  showView?: boolean;
  renderExtra?: () => React.ReactNode;
};

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  itemCount = 7,
  showButton = true,
  showLabel = true,
  showView = true,
  renderExtra,
}) => {
  const skeletonData = Array.from({ length: itemCount }, (_, index) => ({
    id: index,
  }));

  return (
    <View style={{ width: wp(90), alignSelf: 'center', marginTop: hp(2) }}>
      <SkeletonPlaceholder
        backgroundColor={Colors.PRIMARYRGB[100]}
        highlightColor={Colors.PRIMARY[800]}
        speed={800}
      >
        <View style={styles.skeletonContainer}>
          {skeletonData.map(item => (
            <View key={item.id} style={{ marginBottom: hp(1) }}>
              {showLabel && <View style={styles.skeletonLabel} />}
              {showView && <View style={styles.skeletonView} />}
            </View>
          ))}
          {showButton && <View style={styles.skeletonButton} />}
          {renderExtra && renderExtra()}
        </View>
      </SkeletonPlaceholder>
    </View>
  );
};

export default SkeletonLoader;
