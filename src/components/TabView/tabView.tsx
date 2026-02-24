import { FC } from 'react';
import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import styles from './styles';
import TextView from '../TextView/textView';
import { Colors } from '../../constant';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

export interface TabArray {
  id: number;
  tabName: string;
}

interface TabViewProps {
  tabWidth?: number;
  tabArray: Array<TabArray>;
  onPressTab?: ( selectedId: number ) => void;
}

const TabView: FC<TabViewProps> = ( { tabArray, onPressTab, tabWidth = wp( 21 ) } ) => {
  const { container, buttonTextStyle } = styles;
  const [ selectedItems, setselectedItems ] = useState( 0 );
  return (
    <View style={ [ container, { width: wp( tabWidth ) } ] }>
      { tabArray.map( ( item, index ) => {
        return (
          <TouchableOpacity
            key={ index.toString() }
            onPress={ () => {
              setselectedItems( item.id );
              if ( onPressTab ) {
                onPressTab( item.id );
              }
            } }
            style={ [
              styles.tabButtons,
              {
                backgroundColor:
                  selectedItems === item.id
                    ? Colors.SECONDARY[ 100 ]
                    : Colors.PRIMARYRGB[ 100 ],
                borderTopLeftRadius: index === 0 ? 50 : 0,
                borderBottomLeftRadius: index === 0 ? 50 : 0,
                borderTopRightRadius: index === tabArray.length - 1 ? 50 : 0,
                borderBottomRightRadius: index === tabArray.length - 1 ? 50 : 0,
              },
            ] }>
            <TextView
              style={ [
                buttonTextStyle,
                {
                  color:
                    selectedItems === item.id
                      ? Colors.NEUTRAL[ 100 ]
                      : Colors.PRIMARY[ 500 ],
                },
              ] }>
              { item.tabName }
            </TextView>
          </TouchableOpacity>
        );
      } ) }
    </View>
  );
};

export default TabView;
