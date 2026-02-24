import React, { useState } from 'react';
import { View } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import styles from './styles';
import { TextView } from '..';
import {
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Colors, Fonts } from '../../constant';

interface CustomDropdownProps {
  label?: string;
  value: string | null;
  items: any;
  dropDownWidth?: any;
  setValue: any;
  placeholder: string;
  dropDownLabel?: string;
  isTypeLabel?: boolean;
  isRequired?: boolean;
  onChangeValue?: any;
  isEnabled?: boolean;
  isDisabled?: boolean;
  width?: any;
  borderColor?: string;
  dropDownLabelStyle?: any;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ( {
  dropDownLabel: dropDownLabel,
  isTypeLabel,
  isRequired,
  dropDownWidth,
  isEnabled = true,
  isDisabled = false,
  width = wp( 90 ),
  borderColor = 'transparent',
  dropDownLabelStyle,
  ...props
} ) => {
  const [ open, setOpen ] = useState<boolean>( false );




  return (
    <View>
      { isTypeLabel ? (
        <View style={ [ styles.dropDownContainerWithLabel, { width: width } ] }>
          <View>
            <TextView style={ [ styles.dropDownLabel, dropDownLabelStyle ] }>
              { dropDownLabel }{ ' ' }
              <TextView style={ { color: 'red' } }>{ isRequired && '*' }</TextView>
            </TextView>
            <DropDownPicker
              style={ [
                styles.dropDownStyleWithLabel,
                {
                  width: dropDownWidth && dropDownWidth,
                  borderColor: borderColor,
                },
              ] }
              placeholderStyle={ {
                fontFamily: Fonts.Medium,

              } }
              disabledStyle={ { backgroundColor: Colors.SECONDARY[ 800 ] } }
              open={ open }
              listMode="MODAL"
              scrollViewProps={ { scrollEnabled: true } }
              setOpen={ setOpen }
              disabled={ !isEnabled || isDisabled }
              { ...props }
            />
          </View>
        </View>
      ) : (
        <View style={ styles.dropDownContainerWithoutLabel }>
          <DropDownPicker
            open={ open }
            setOpen={ setOpen }
            disabled={ !isEnabled || isDisabled }
            { ...props }
            listMode="MODAL"
          />
        </View>
      ) }
    </View>
  );
};

export default CustomDropdown;
