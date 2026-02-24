import { Image, StyleSheet, View } from 'react-native';
import React, { FC, useContext } from 'react';
import { Colors, Images, Typography } from '../../../constant';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import TextView from '../../TextView/textView';
import { UserData, UserDataContext } from '../../../context/userDataContext';
import ProgressImage from '../../ProgressImage/ProgressImage';


interface DrawerHeaderProps {
  studentName?: any;
}

const DrawerHeader: FC<DrawerHeaderProps> = () => {
  const { userData, profileDetails } = useContext<UserData>( UserDataContext );
  console.log( "profileDetails", profileDetails );
  const profilePhoto = profileDetails?.Table[ 0 ]?.Photo



  return (
    <View style={ styles.container }>
      <View style={ styles.headerContainer }>
        { !userData.uploadImage ? (
          <Image style={ styles.headerProfileImg } source={ Images.ic_user } />
        ) : (
          <ProgressImage
            source={ {
              uri:
                profilePhoto
            } }
            style={ styles.headerProfileImg }
          />
        ) }
        <View style={ styles.headerInfoView }>
          <TextView style={ styles.universityText }>MLSU,Udaipur</TextView>
          <TextView style={ styles.studentNameText }>
            { userData?.fullname ? userData?.fullname : 'N/A' }
          </TextView>
        </View>
      </View>
    </View>
  );
};

export default DrawerHeader;

const styles = StyleSheet.create( {
  container: {
    padding: hp( 2 ),
    marginTop: hp( 2 ),
    marginLeft: wp( 2 ),
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerInfoView: {
    marginLeft: wp( 4 ),
  },
  headerProfileImg: {
    width: 60,
    height: 60,
    borderRadius: 35,
    overflow: 'hidden',
  },
  CloseButtton: {
    width: 35,
    height: 35,
    borderWidth: 2,
    borderColor: Colors.FLOATINGINPUT[ 100 ],
    borderRadius: 5,
  },
  universityText: {
    color: Colors.PRIMARY[ 300 ],
    ...Typography.H5Medium16,
  },
  studentNameText: {
    color: Colors.PRIMARY[ 300 ],
    ...Typography.BodyMedium13,
  },
} );
