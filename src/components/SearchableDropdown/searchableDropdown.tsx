import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';
import { SelectList } from 'react-native-dropdown-select-list';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Colors, Fonts } from '../../constant';
import Icon from 'react-native-vector-icons/MaterialIcons';
import TextView from '../TextView/textView';

interface DropdownOption {
  key: string;
  value: string;
  original?: any;
}

interface CustomDropdownProps {
  data: DropdownOption[];
  defaultOption?: DropdownOption;
  label?: string;
  placeholder?: string;
  onSelect: ( value: DropdownOption ) => void;
  containerWidth?: number;
  value?: string;
  error?: any;
  touched?: boolean;
  enabled?: boolean; // 🔒 disable support
  isError?: boolean;
  borderColor?: string;
  style?: ViewStyle;
  onClearDefaultValue?: () => void;
}

const SearchableDropdown: React.FC<CustomDropdownProps> = ( {
  data,
  label,
  placeholder = 'Select an option',
  onSelect,
  containerWidth = wp( 90 ),
  error,
  touched,
  borderColor = Colors.NEUTRAL[ 300 ],
  defaultOption,
  isError,
  style,
  onClearDefaultValue,
  enabled = true, // ✅ default enabled
} ) => {
  const [ selected, setSelected ] = useState<string | undefined>(
    defaultOption?.value,
  );
  const [ uniqueKey, setUniqueKey ] = useState<number>( 0 );

  const hasError = ( touched && !!error ) || isError;

  const handleSelect = ( val: string ) => {
    if ( !enabled ) return;

    setSelected( val );
    const selectedObj = data.find( item => item.value === val );
    if ( selectedObj ) {
      onSelect( selectedObj );
    }
  };

  const handleClear = () => {
    if ( !enabled ) return;

    setSelected( undefined );
    onSelect( { key: '', value: '' } );
    onClearDefaultValue && onClearDefaultValue();
    setUniqueKey( prev => prev + 1 );
  };

  useEffect( () => {
    setSelected( defaultOption?.value );

    if ( !defaultOption?.value && enabled ) {
      handleClear();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ defaultOption?.value ] );

  return (
    <View style={ [ styles.container, { width: containerWidth }, style ] }>
      { label && (
        <TextView
          style={ [ styles.label, !enabled && { opacity: 0.6 } ] }
        >
          { label }
        </TextView>
      ) }

      {/* 🔹 Wrapper needed for hard disable */ }
      <View style={ { position: 'relative' } }>
        <SelectList
          key={ uniqueKey }
          setSelected={ handleSelect }
          data={ data }
          save="value"
          placeholder={ placeholder }
          search={ enabled }
          boxStyles={ {
            ...styles.dropdownBox,
            borderColor: hasError ? 'red' : borderColor,
            backgroundColor: enabled
              ? Colors.PRIMARY[ 300 ]
              : Colors.NEUTRAL[ 200 ],
            opacity: enabled ? 1 : 0.6,
          } }
          dropdownStyles={ styles.dropdownList }
          dropdownTextStyles={ styles.dropdownText }
          inputStyles={ styles.inputText }
          searchPlaceholder="Search"
          defaultOption={
            selected
              ? data.find( item => item.value === selected )
              : undefined
          }
          arrowicon={
            selected && enabled ? (
              <TouchableOpacity onPress={ handleClear }>
                <Icon
                  name="close"
                  size={ 20 }
                  color="#666"
                  style={ styles.arrowStyle }
                />
              </TouchableOpacity>
            ) : (
              <Icon
                name="keyboard-arrow-down"
                size={ 25 }
                color="#666"
              />
            )
          }
        />

        {/* 🔒 HARD DISABLE OVERLAY (MOST IMPORTANT PART) */ }
        { !enabled && (
          <TouchableOpacity
            activeOpacity={ 1 }
            style={ StyleSheet.absoluteFill }
            onPress={ () => { } }
          />
        ) }
      </View>
    </View>
  );
};

const styles = StyleSheet.create( {
  container: {
    marginHorizontal: wp( 5 ),
    alignSelf: 'center',

  },
  dropdownBox: {
    paddingVertical: hp( 1.5 ),
    borderRadius: 10,
    paddingHorizontal: wp( 2.4 ),

  },
  dropdownList: {
    borderColor: '#E0E0E0',
    backgroundColor: Colors.PRIMARY[ 300 ],
    borderRadius: 8,
    marginTop: 5,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  dropdownText: {
    fontSize: 12,
    color: Colors.PRIMARY[ 400 ],
    paddingVertical: 10,
    fontFamily: Fonts.Medium,
  },
  inputText: {
    fontSize: 12,
    color: '#000',
    marginLeft: hp( 0.3 ),
    fontFamily: Fonts.SemiBold,
    verticalAlign: 'middle',
  },
  label: {
    fontSize: 14,
    color: Colors.PRIMARY[ 400 ],
    fontFamily: Fonts.SemiBold,
    marginBottom: hp( 0.5 ),
    marginLeft: wp( 2 ),
  },
} );

export default React.memo( SearchableDropdown );
