import {
  ImageBackground,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { CommonAlertModal, CommonLoader, CustomHeader } from '../../../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Images } from '../../../../constant';
import { UserData, UserDataContext } from '../../../../context/userDataContext';
import { UserService } from '../../../../service';

type SupportingPapersNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'SupportingPapers'
>;
const SupportingPapers = () => {
  const navigation = useNavigation<SupportingPapersNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const { showAlert, hideAlert } = CommonAlertModal();
  const { showLoader, hideLoader } = CommonLoader();
  const [ selectedSupportingPaper, setSelectedSupportingPaper ] = useState<any[]>( [] )


  useEffect( () => {
    getSupportingPaper();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ userData ] );


  const getSupportingPaper = async () => {
    try {
      showLoader();
      const payload = {
        StoredProcedureName: 'ACD_Course_Mst_MinorPaper',
        Parameters: {
          fk_sid: userData?.pk_stuid || userData?.user?.pk_stuid,
        },
      };
      await UserService.commonApiEndpoint( payload ).then( async response => {

        if ( response.data?.Table ) {
          setSelectedSupportingPaper( response.data );
          hideLoader();
        } else {
          showAlert(
            'No Data Found',
            'There is no supporting paper available for this student.',
            'Continue',
            () => hideAlert(),
          );
          hideLoader();
        }
      } );
    } catch ( error ) {
      showAlert(
        'No Data Found',
        'There is no supporting paper available for this student.',
        'Continue',
        () => hideAlert(),
      );
      hideLoader();
      console.log( 'Error in getting Minor Papers:', error );
    }finally{
      hideLoader();
    }
  };



  return (
    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <CustomHeader
        title="Supporting Papers"
        onBack={ () => navigation.goBack() }
      />
    </ImageBackground>
  );
};

export default SupportingPapers;
