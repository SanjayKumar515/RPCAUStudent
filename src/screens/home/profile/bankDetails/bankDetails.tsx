import {
  View,
  ImageBackground,
  FlatList,
} from 'react-native';
import React, { useContext, useState, useCallback } from 'react';
import {
  Button,
  CustomHeader,
  EmptyFlatList,
  FloatingText,
  SearchableDropdown,
} from '../../../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../../@types';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { Colors, Images } from '../../../../constant';
import { UserData, UserDataContext } from '../../../../context/userDataContext';
import { UserService } from '../../../../service';
import styles from './bankDetails.styles';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

type BankDetailsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'BankDetails'
>;
const BankDetails = () => {
  const navigation = useNavigation<BankDetailsScreenNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const [ bankDetails, setBankDetails ] = useState<any>( null );
  const [ bankDetailsDropdown, setBankDetailsDropdown ] = useState<any>( null );
  const [ isLoading, setIsLoading ] = useState<boolean>( true );



  useFocusEffect(
    useCallback( () => {
      const fetchAllData = async () => {
        try {
          setIsLoading( true );
          const [ bankDetailsRes, bankDetailsDropdownRes ] = await Promise.all( [
            getBankDetails(),
            getBankDetailsDropdown(),
          ] );
          const bankDetails = bankDetailsRes.data?.Table;
          const bankDetailsDropdown = bankDetailsDropdownRes.data?.Table;
          setBankDetails( bankDetails );
          setBankDetailsDropdown( bankDetailsDropdown );
          setIsLoading( false );
        } catch ( error ) {
          console.log( 'Error in getting profile data:', error );
          setIsLoading( false );
        } finally {
          setIsLoading( false );
        }
      };

      const getBankDetails = () => {
        const payload = {
          StoredProcedureName: 'SMS_Student_Mst_BankDetails',
          Parameters: {
            pk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
          },
        };

        return UserService.commonApiEndpoint( JSON.stringify( payload ) );
      };

      const getBankDetailsDropdown = () => {
        const payload = {
          StoredProcedureName: 'SMS_Bank_ForDdl',
          Parameters: {},
        };

        return UserService.commonApiEndpoint( JSON.stringify( payload ) );
      };
      fetchAllData();
    }, [ userData ] )
  );



  const SkeletonLoader = ( { itemCount = 7 } ) => {
    const skeletonData = Array.from( { length: itemCount }, ( _, index ) => ( {
      id: index,
    } ) );

    return (
      <View style={ { width: wp( 90 ), alignSelf: 'center', marginTop: hp( 2 ) } }>
        <SkeletonPlaceholder
          backgroundColor={ Colors.PRIMARYRGB[ 100 ] }
          highlightColor={ Colors.PRIMARY[ 800 ] }
          speed={ 800 }
        >
          <View style={ styles.skeletonContainer }>
            { skeletonData.map( ( item ) => (
              <View key={ item.id } style={ { marginBottom: hp( 1 ) } }>
                <View style={ styles.skeletonView } />
              </View>
            ) ) }

            <View style={ styles.skeletonButton } />
          </View>
        </SkeletonPlaceholder>
      </View>
    );
  };

  const renderBankDetails = ( { item }: { item: any; index: number } ) => {
    return (
      <View style={ styles.textBodyContainer }>
        <FloatingText
          value={ item?.ACC_holderName }
          label={ 'Account Holder Name' }
          iconType={ 'Entypo' }
          iconName={ 'user' }
          multiline={ true }
        />

        <FloatingText
          value={ item?.AC_No }
          label={ `Account Number` }
          iconType={ 'Octicons' }
          iconName={ 'number' }
          multiline={ true }
        />

        <FloatingText
          value={ item?.bankname }
          label={ 'Other Bank Name' }
          iconType={ 'FontAwesome' }
          iconName={ 'bank' }
          multiline={ true }
        />

        <FloatingText
          value={ item?.IFSC }
          label={ 'IFSC Code' }
          iconType={ 'Octicons' }
          iconName={ 'number' }
          multiline={ true }
        />

        <FloatingText
          value={ item?.Branch }
          label={ 'Branch' }
          iconType={ 'MaterialIcons' }
          iconName={ 'account-tree' }
          multiline={ true }
        />

        <FloatingText
          value={ item?.RelationWithACHolder }
          label={ `Relation with AcHolder` }
          iconType={ 'Entypo' }
          iconName={ 'users' }
          multiline={ true }
        />

        {/* <Button
          title="Update"
          onPress={ () => {
            navigation.navigate( 'BankDetailsUpdate', {
              item: item,
              bankDetailsDropdown: bankDetailsDropdown,
            } );
          } }
          style={ { marginTop: hp( 2 ) } }
          buttonWidth={ wp( 85 ) }
        /> */}
      </View>
    );
  };

  return (
    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <CustomHeader title="Bank Details" onBack={ () => navigation.goBack() } />

      { isLoading ? (
        <SkeletonLoader itemCount={ 7 } />
      ) : (
        <View style={ styles.mainContainer }>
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
              bankDetailsDropdown && bankDetails?.[ 0 ]?.fk_bankid
                ? bankDetailsDropdown.find(
                  ( data: any ) =>
                    data?.pk_bankid === bankDetails?.[ 0 ]?.fk_bankid,
                )?.bankname ?? 'Select Bank Name'
                : 'Select Bank Name'
            }
            containerWidth={ wp( 90 ) }
            onSelect={ value => {
              console.log( value );
            } }
            enabled={ false }
          />

          <FlatList
            data={ bankDetails }
            showsVerticalScrollIndicator={ false }
            renderItem={ renderBankDetails }
            keyExtractor={ ( item: any, index: number ) =>
              `${ item.rollno }-${ index }`
            }
            ListEmptyComponent={ <EmptyFlatList message='No Bank Details Available' /> }
            scrollEnabled={ false }
          />
        </View>
      ) }
    </ImageBackground>
  );
};

export default BankDetails;
