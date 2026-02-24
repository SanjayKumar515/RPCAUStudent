import React, { FC } from 'react';
import { Text, View } from 'react-native';
import CheckBox from '@react-native-community/checkbox';
import styles from './styles';
import { Colors } from '../../constant';

interface FloatingCheckboxProps {
  label?: string | null;
  checked: boolean;  // controlled from parent
  onCheck?: (checked: boolean) => void;
}

const FloatingCheckbox: FC<FloatingCheckboxProps> = ({
  label,
  checked,
  onCheck,
}) => {
  const handleChange = (newValue: boolean) => {
    if (onCheck) onCheck(newValue);
  };

  return (
    <View>
      <View style={[styles.container]}>
        {label ? <Text style={styles.label}>{label}</Text> : null}
        <View style={[styles.textView]}>
          <CheckBox
            value={checked}
            onValueChange={handleChange}
            tintColors={{ true: Colors.PRIMARY, false: Colors.SECONDARY[800] }}
          />
        </View>
      </View>
    </View>
  );
};

export default FloatingCheckbox;
