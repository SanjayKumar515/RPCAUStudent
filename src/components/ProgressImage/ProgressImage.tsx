import React from 'react';
import Image from 'react-native-image-progress';
import * as Progress from 'react-native-progress';
import { Colors } from '../../constant';

const ProgressImage = ( props: any ) => {
  return (
    <Image
      source={ { uri: props.uri } }
      indicator={ Progress }
      indicatorProps={ {
        color: Colors.SECONDARY[ 100 ],
      } }
      style={ props.style }
      { ...props }
    />
  );
};

export default ProgressImage;
