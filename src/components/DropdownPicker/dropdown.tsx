import React, {FC, useState} from 'react';
import {StyleProp, TextStyle, View, ViewStyle} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import styles from './styles';

interface DropdownPickerProps {
  style?: StyleProp<ViewStyle>;
  placeholder?: string;
  onChangeValue?: (value: number | any) => void;
  itemsData: Array<{label: string; value: string | number | boolean}>;
  disabled?: boolean;
  dropdDownDirection?: any;
  dropdwnStyle?: StyleProp<ViewStyle>;
  dropDownContainerStyle?: StyleProp<ViewStyle>;
  arrowIconStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  placeholderStyle?: StyleProp<TextStyle>;
  listItemLabelStyle?: StyleProp<TextStyle>;
  selectedValue?: number | string | boolean;
  onSelectItem?: (item: object) => void;
}

const DropdownPicker: FC<DropdownPickerProps> = ({
  style,
  placeholder,
  onChangeValue,
  itemsData,
  disabled,
  dropdDownDirection,
  dropdwnStyle,
  dropDownContainerStyle,
  textStyle,
  placeholderStyle,
  listItemLabelStyle,
  arrowIconStyle,
  selectedValue,
  onSelectItem,
}) => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(selectedValue);
  const [items, setItems] = useState(itemsData);

  return (
    <View style={[styles.container, style]}>
      <DropDownPicker
        open={open}
        value={value}
        disabled={disabled}
        items={items}
        setItems={setItems}
        setOpen={setOpen}
        setValue={setValue}
        showTickIcon={false}
        dropDownDirection={dropdDownDirection && dropdDownDirection}
        style={[styles.dropdwn, dropdwnStyle]}
        placeholderStyle={[styles.placeholderStyle, placeholderStyle]}
        placeholder={placeholder}
        //@ts-ignore - arrowIconStyle not taking tintColor as prop
        arrowIconStyle={[styles.arrowIconStyle, arrowIconStyle]}
        dropDownContainerStyle={[
          styles.dropDownContainerStyle,
          dropDownContainerStyle,
        ]}
        listItemLabelStyle={[styles.listItemLabelStyle, listItemLabelStyle]}
        textStyle={[styles.textStyle, textStyle]}
        onChangeValue={onChangeValue}
        onSelectItem={onSelectItem}
      />
    </View>
  );
};

export default DropdownPicker;
