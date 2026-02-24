import React from 'react';
import {
  View,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Colors, Icon } from '../../constant';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

interface FullScreenViewProps {
  visible: boolean;
  imageUrl: string;
  onClose: () => void;
}

const FullScreenView: React.FC<FullScreenViewProps> = ({
  visible,
  imageUrl,
  onClose,
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.container}>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Icon
            family="Ionicons"
            name="close"
            size={wp(6)}
            color={Colors.PRIMARY[200]}
          />
        </TouchableOpacity>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.PRIMARY[300],
  },
  closeButton: {
    position: 'absolute',
    top: hp(2),
    right: wp(5),
    zIndex: 1,
    padding: 10,
  },

  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: wp(90),
    height: hp(80),
  },
});

export default FullScreenView;
