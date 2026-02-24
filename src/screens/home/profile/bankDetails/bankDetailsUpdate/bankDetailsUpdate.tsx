import React, { useContext, useState } from 'react';
import {
  View,
  ImageBackground,
  ScrollView,
  Alert,
} from 'react-native';
import { HomeStackProps } from '../../../../../@types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  UserData,
  UserDataContext,
} from '../../../../../context/userDataContext';
import {
  Button,
  CommonLoader,
  CustomHeader,
  CustomTextInput,
  SearchableDropdown,
} from '../../../../../components';
import { UserService } from '../../../../../service';
import { Images } from '../../../../../constant';
import styles from './bankDetailsUpdate.styles';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { showSuccess } from '../../../../../components/Flashmessge/index';

type BankDetailsUpdateScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'BankDetailsUpdate'
>;

const BankDetailsUpdate = () => {
  const navigation = useNavigation<BankDetailsUpdateScreenNavigationType>();
  const route = useRoute();
  const { userData } = useContext<UserData>( UserDataContext );
  const { showLoader, hideLoader } = CommonLoader();
  const { item, bankDetailsDropdown } = route.params as {
    item: any;
    bankDetailsDropdown: any;
  };
  const [ bankDetails, setBankDetails ] = useState( {
    accountHolderName: item?.ACC_holderName || '',
    accountNumber: item?.AC_No || '',
    bankName: item?.bankname || '',
    ifscCode: item?.IFSC || '',
    branch: item?.Branch || '',
    relation: item?.RelationWithACHolder || '',
    selectedBank: item?.fk_bankid || '',
  } );

  const handleUpdate = async () => {
    try {
      // Validate required fields
      if ( !bankDetails.accountHolderName.trim() ) {
        Alert.alert( 'Error', 'Please enter Account Holder Name' );
        return;
      }
      if ( !bankDetails.accountNumber.trim() ) {
        Alert.alert( 'Error', 'Please enter Account Number' );
        return;
      }
      if ( !bankDetails.ifscCode.trim() ) {
        Alert.alert( 'Error', 'Please enter IFSC Code' );
        return;
      }
      if ( !bankDetails.selectedBank ) {
        Alert.alert( 'Error', 'Please select a Bank' );
        return;
      }

      showLoader();
      const xmlData = {
        fk_bankid: bankDetails.selectedBank,
        bankname: bankDetails.bankName,
        ACC_holderName: bankDetails.accountHolderName,
        AC_No: bankDetails.accountNumber,
        IFSC: bankDetails.ifscCode,
        fk_userid: userData?.pk_stuid || userData?.user?.pk_stuid,
        IPAddress: '::1',
      };


      const payload = {
        StoredProcedureName: 'SMS_Student_Mst_BankDtl_Upd',
        Parameters: {
          fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
          xmlDoc: {
            Data: JSON.stringify( xmlData ),
            CollectionName: 'SMS_Student_Mst',
          },
        },
      };

      const response = await UserService.commonApiEndpoint(
        JSON.stringify( payload ),
      );
      console.log( 'API Response THIS :', response );

      showSuccess( 'Bank details updated successfully' );
      hideLoader();
      navigation.goBack();
    } catch ( error: any ) {
      console.log( 'Error updating bank details:', error );
      console.log( 'Error details:', error.response?.data );
      Alert.alert(
        'Error',
        error.response?.data?.Message ||
        'Something went wrong while updating bank details. Please try again.',
      );
      hideLoader();
    }finally{
         hideLoader();
      }
  };

  return (
    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ styles.backgroundImage }
      resizeMode="cover"
    >
      <CustomHeader
        title="Update Bank Details"
        onBack={ () => navigation.goBack() }
      />
      <ScrollView style={ styles.mainContent }>
        <SearchableDropdown
          data={
            Array.isArray( bankDetailsDropdown )
              ? bankDetailsDropdown.map( ( data: any ) => ( {
                key: data?.pk_bankid,
                value: data?.bankname,
              } ) )
              : []
          }
          placeholder={
            bankDetailsDropdown && item?.fk_bankid
              ? bankDetailsDropdown.find(
                ( data: any ) => data?.pk_bankid === item?.fk_bankid,
              )?.bankname ?? 'Select Bank Name'
              : 'Select Bank Name'
          }
          containerWidth={ wp( 90 ) }
          onSelect={ ( { key } ) => {
            setBankDetails( prev => ( {
              ...prev,
              selectedBank: key,
            } ) );
          } }
        />
        <View style={ { height: hp( 2 ) } } />
        <CustomTextInput
          label="Account Holder Name"
          value={ bankDetails.accountHolderName }
          onChangeText={ text =>
            setBankDetails( prev => ( { ...prev, accountHolderName: text } ) )
          }
        />

        <CustomTextInput
          label="Account Number"
          value={ bankDetails.accountNumber }
          onChangeText={ text =>
            setBankDetails( prev => ( { ...prev, accountNumber: text } ) )
          }
          keyboardType="numeric"
        />

        <CustomTextInput
          label="Other Bank Name"
          value={ bankDetails.bankName }
          onChangeText={ text =>
            setBankDetails( prev => ( { ...prev, bankName: text } ) )
          }
        />

        <CustomTextInput
          label="IFSC Code"
          value={ bankDetails.ifscCode }
          onChangeText={ text =>
            setBankDetails( prev => ( { ...prev, ifscCode: text } ) )
          }
        />

        <Button
          title="Update"
          onPress={ handleUpdate }
          buttonWidth={ wp( 90 ) }
          style={ { marginVertical: 20 } }
        />
      </ScrollView>
    </ImageBackground>
  );
};

export default BankDetailsUpdate;
