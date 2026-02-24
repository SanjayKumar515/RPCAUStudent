import React, { useContext, useEffect, useLayoutEffect, useState } from 'react';
import {
  View,
  ImageBackground,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';
import {
  CommonLoader,
  CustomHeader,
  CustomTextInput,
  Button,
  Label,
  SkeletonLoader,
} from '../../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Colors, Images } from '../../../constant';
import { UserData, UserDataContext } from '../../../context/userDataContext';
import { UserService } from '../../../service';
import styles from './updatePersonalInfo.styles';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import SearchableDropdown from '../../../components/SearchableDropdown/searchableDropdown';
import { showSuccess } from '../../../components/Flashmessge/index';

type UpdatePersonalInfoScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'UpdatePersonalInfo'
>;

const UpdatePersonalInfo = () => {
  const navigation = useNavigation<UpdatePersonalInfoScreenNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const { showLoader, hideLoader } = CommonLoader();
  const [ isLoading, setIsLoading ] = useState( false );
  const [ statesDropdown, setStatesDropdown ] = useState( [] );
  const [ permanentStatesDropdown, setPermanentStatesDropdown ] = useState( [] );
  const [ districtsDropdown, setDistrictsDropdown ] = useState( [] );

  const [ correspondingDistrictsDropdown, setCorrespondingDistrictsDropdown ] =
    useState( [] );
  const [ personalInfo, setPersonalInfo ] = useState( {
    fullname: '',
    fname: '',
    mname: '',
    dob: '',
    gender: '',
    pk_catid: '',
    pk_nid: '',
    pk_religionid: '',
    s_emailid: '',
    C_Mobile: '',
    C_Email: '',
    P_Email: '',
    C_GuarMobile: '',
    P_GuarMobile: '',
    aadharNo: '',
    pk_bloodId: '',
    C_Address: '',
    C_StateId: '',
    C_DistrictId: '',
    C_PinCode: '',
    P_Address: '',
    P_StateId: '',
    P_DistrictId: '',
    P_PinCode: '',
  } );

  useLayoutEffect( () => {
    fetchAllData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [] );

  const fetchAllData = async () => {
    try {
      setIsLoading( true );

      // 1. Fetch student details and states first
      const [ studentDetailsRes, permanentStatesDropdownRes, statesDropdownRes ] =
        await Promise.all( [
          getStudentDetails(),
          getPermanentStatesDropdown(),
          getStatesDropdown(),
        ] );
      const studentDetails = studentDetailsRes.data?.Table[ 0 ];
      const permanentStatesDropdown = permanentStatesDropdownRes.data?.Table;
      const statesDropdown = statesDropdownRes.data?.Table;

      // 2. Now fetch districts using the correct state IDs from student details
      const [ districtsDropdownRes, correspondingDistrictsDropdownRes ] =
        await Promise.all( [
          getDistrictsDropdown( studentDetails?.C_StateId ),
          getCorrespondingDistrictsDropdown( studentDetails?.P_StateId ),
        ] );
      const districtsDropdown = districtsDropdownRes.data?.Table;
      const correspondingDistrictsDropdown =
        correspondingDistrictsDropdownRes.data?.Table;

      // 3. Set all state
      setStatesDropdown( statesDropdown );
      setPermanentStatesDropdown( permanentStatesDropdown );
      setDistrictsDropdown( districtsDropdown );
      setCorrespondingDistrictsDropdown( correspondingDistrictsDropdown );
      setPersonalInfo( {
        fullname: studentDetails?.fullname || '',
        fname: studentDetails?.fname || '',
        mname: studentDetails?.mname || '',
        dob: studentDetails?.dob || '',
        gender: studentDetails?.gender || '',
        pk_catid: studentDetails?.pk_catid || '',
        pk_nid: studentDetails?.pk_nid || '',
        pk_religionid: studentDetails?.pk_religionid || '',
        s_emailid: studentDetails?.s_emailid || '',
        C_Mobile: studentDetails?.C_Mobile || '',
        C_Email: studentDetails?.C_Email || '',
        P_Email: studentDetails?.P_Email || '',
        C_GuarMobile: studentDetails?.C_GuarMobile || '',
        P_GuarMobile: studentDetails?.P_GuarMobile || '',
        aadharNo: studentDetails?.aadharNo || '',
        pk_bloodId: studentDetails?.pk_bloodId || '',
        C_Address: studentDetails?.C_Address || '',
        C_StateId: studentDetails?.C_StateId || '',
        C_DistrictId: studentDetails?.C_DistrictId || '',
        C_PinCode: studentDetails?.C_PinCode || '',
        P_Address: studentDetails?.P_Address || '',
        P_StateId: studentDetails?.P_StateId || '',
        P_DistrictId: studentDetails?.P_DistrictId || '',
        P_PinCode: studentDetails?.P_PinCode || '',
      } );
      setIsLoading( false );
    } catch ( error ) {
      console.log( 'Error in getting student details:', error );
      setIsLoading( false );
      Alert.alert( 'Error', 'Failed to fetch student details' );
    }finally{
       setIsLoading( false );
    }
  };

  const getStudentDetails = () => {
    const payload = {
      StoredProcedureName: 'SMS_Student_Mst_GetDtl',
      Parameters: {
        fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
      },
    };
    return UserService.commonApiEndpoint( JSON.stringify( payload ) );
  };

  const handleUpdate = async () => {
    try {
      showLoader();

      const payload = {
        StoredProcedureName: 'SMS_Student_Mst_Update',
        Parameters: {
          fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
          xmlDoc: {
            Data: JSON.stringify( personalInfo ),
            CollectionName: 'SMS_Student_Mst',
          },
        },
      };

      const response = await UserService.commonApiEndpoint(
        JSON.stringify( payload ),
      );
      console.log( 'API Response:', response.data );
      showSuccess( 'Personal information updated successfully' );
      hideLoader();
      navigation.goBack();

      // if (response.data?.Table && response.data.Table.length > 0) {
      //   const result = response.data.Table[0];
      //   console.log('Update Result:', result);
      // } else {
      //   Alert.alert('Error', 'No response from server');
      //   hideLoader();
      // }
    } catch ( error: any ) {
      console.log( 'Error updating personal info:', error );
      console.log( 'Error details:', error.response?.data );
      Alert.alert(
        'Error',
        error.response?.data?.Message ||
        'Something went wrong while updating personal information. Please try again.',
      );
      hideLoader();
    }finally{
         hideLoader();
      }
  };

  const getStatesDropdown = () => {
    const payload = {
      StoredProcedureName: 'ExamForm_GetStates_DDL',
      Parameters: {},
    };

    return UserService.commonApiEndpoint( JSON.stringify( payload ) );
  };

  const getPermanentStatesDropdown = () => {
    const payload = {
      StoredProcedureName: 'pa_getstate_permanent',
      Parameters: {},
    };

    return UserService.commonApiEndpoint( JSON.stringify( payload ) );
  };

  useEffect( () => {
    if ( personalInfo.C_StateId ) {
      getDistrictsDropdown( personalInfo.C_StateId ).then( res =>
        setDistrictsDropdown( res.data?.Table || [] ),
      );
    }
  }, [ personalInfo.C_StateId ] );

  useEffect( () => {
    if ( personalInfo.P_StateId ) {
      getCorrespondingDistrictsDropdown( personalInfo.P_StateId ).then( res => {
        setCorrespondingDistrictsDropdown( res.data?.Table || [] );
      } );
    }
  }, [ personalInfo.P_StateId ] );

  const getDistrictsDropdown = ( stateId: string ) => {
    const payload = {
      StoredProcedureName: 'ExamForm_GetDistrict_DDL',
      Parameters: {
        P_StateId: stateId,
      },
    };

    return UserService.commonApiEndpoint( JSON.stringify( payload ) );
  };

  const getCorrespondingDistrictsDropdown = ( stateId: string ) => {
    const payload = {
      StoredProcedureName: 'ExamForm_GetDistrict_DDL_Correspondence',
      Parameters: {
        C_StateId: stateId,
      },
    };

    return UserService.commonApiEndpoint( JSON.stringify( payload ) );
  };

  return (
    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <CustomHeader
        title="Update Personal Info"
        onBack={ () => navigation.goBack() }
      />
      <View style={ { flex: 1 } }>
        { isLoading && (
          <View
            style={ {
              ...StyleSheet.absoluteFillObject,
              backgroundColor: Colors.PRIMARY[ 300 ],
              alignItems: 'center',
              zIndex: 10,
            } }
            pointerEvents="auto"
          >
            { <SkeletonLoader itemCount={ 7 } /> }
          </View>
        ) }
        <ScrollView
          style={ styles.container }
          showsVerticalScrollIndicator={ false }
          contentContainerStyle={ { paddingBottom: hp( 4 ) } }
        >
          <CustomTextInput
            label="Full Name"
            value={ personalInfo.fullname }
            onChangeText={ text =>
              setPersonalInfo( prev => ( { ...prev, fullname: text } ) )
            }
            editable={ false }
          />

          <CustomTextInput
            label="Father's Name"
            value={ personalInfo.fname }
            onChangeText={ text =>
              setPersonalInfo( prev => ( { ...prev, fname: text } ) )
            }
            editable={ false }
          />

          <CustomTextInput
            label="Mother's Name"
            value={ personalInfo.mname }
            onChangeText={ text =>
              setPersonalInfo( prev => ( { ...prev, mname: text } ) )
            }
            editable={ false }
          />

          <CustomTextInput
            label="Date of Birth"
            value={ personalInfo.dob }
            onChangeText={ text =>
              setPersonalInfo( prev => ( { ...prev, dob: text } ) )
            }
          />

          <CustomTextInput
            label="Gender"
            value={ personalInfo.gender === 'M' ? 'Male' : 'Female' }
            onChangeText={ text =>
              setPersonalInfo( prev => ( { ...prev, gender: text } ) )
            }
            editable={ false }
          />

          <CustomTextInput
            label="Student Email"
            value={ personalInfo.C_Email }
            onChangeText={ text =>
              setPersonalInfo( prev => ( {
                ...prev,
                s_emailid: text,
                C_Email: text,
                P_Email: text,
              } ) )
            }
            keyboardType="email-address"
          />

          <CustomTextInput
            label="Mobile Number"
            value={ personalInfo.C_Mobile }
            onChangeText={ text =>
              setPersonalInfo( prev => ( {
                ...prev,
                C_Mobile: text,
                P_GuarMobile: text,
                C_GuarMobile: text,
              } ) )
            }
            keyboardType="numeric"
            maxLength={ 10 }
          />

          <CustomTextInput
            label="Aadhar Number"
            value={ personalInfo.aadharNo }
            onChangeText={ text =>
              setPersonalInfo( prev => ( { ...prev, aadharNo: text } ) )
            }
            keyboardType="numeric"
            maxLength={ 12 }
          />
          <Label text="Current Address" />

          <CustomTextInput
            label="Address"
            value={ personalInfo.C_Address }
            onChangeText={ text =>
              setPersonalInfo( prev => ( { ...prev, C_Address: text } ) )
            }
            multiline
            numberOfLines={ 3 }
          />

          <SearchableDropdown
            data={ statesDropdown.map( ( state: any ) => ( {
              key: state.pk_stateid,
              value: state.description,
            } ) ) }
            onSelect={ ( { key } ) => {
              setPersonalInfo( prev => ( {
                ...prev,
                C_StateId: key,
              } ) );
            } }
            label="State"
            placeholder={
              statesDropdown && personalInfo?.C_StateId
                ? (
                  statesDropdown.find(
                    ( data: any ) =>
                      data?.pk_stateid === personalInfo?.C_StateId,
                  ) as any
                )?.description ?? 'Select State'
                : 'Select State'
            }
            containerWidth={ wp( 87 ) }
          />
          <View style={ { height: hp( 1.5 ) } } />
          <SearchableDropdown
            data={ districtsDropdown.map( ( district: any ) => ( {
              key: district.pk_districtid,
              value: district.description,
            } ) ) }
            onSelect={ ( { key } ) => {
              setPersonalInfo( prev => ( {
                ...prev,
                C_DistrictId: key,
              } ) );
            } }
            label="District"
            placeholder={
              districtsDropdown &&
                ( personalInfo?.C_DistrictId ?? personalInfo?.P_DistrictId )
                ? (
                  districtsDropdown.find(
                    ( data: any ) =>
                      data?.pk_districid ===
                      ( personalInfo?.C_DistrictId ??
                        personalInfo?.P_DistrictId ),
                  ) as any
                )?.description ?? 'Select District'
                : 'Select District'
            }
            containerWidth={ wp( 87 ) }
          />
          <View style={ { height: hp( 1.5 ) } } />
          <CustomTextInput
            label="Pincode"
            value={ personalInfo.C_PinCode }
            onChangeText={ text =>
              setPersonalInfo( prev => ( { ...prev, C_PinCode: text } ) )
            }
          />

          <Label text="Permanent Address" />

          <CustomTextInput
            label="Address"
            value={ personalInfo.P_Address }
            onChangeText={ text =>
              setPersonalInfo( prev => ( { ...prev, P_Address: text } ) )
            }
            multiline
            numberOfLines={ 3 }
          />

          <SearchableDropdown
            data={ permanentStatesDropdown.map( ( state: any ) => ( {
              key: state.pk_stateid,
              value: state.description,
            } ) ) }
            onSelect={ ( { key } ) => {
              setPersonalInfo( prev => ( {
                ...prev,
                P_StateId: key,
              } ) );
            } }
            label="State"
            placeholder={
              permanentStatesDropdown && personalInfo?.P_StateId
                ? (
                  permanentStatesDropdown.find(
                    ( data: any ) =>
                      data?.pk_stateid === personalInfo?.P_StateId,
                  ) as any
                )?.description ?? 'Select State'
                : 'Select State'
            }
            containerWidth={ wp( 87 ) }
          />
          <View style={ { height: hp( 1.5 ) } } />

          <SearchableDropdown
            data={ correspondingDistrictsDropdown.map( ( district: any ) => ( {
              key: district.pk_districid,
              value: district.description,
            } ) ) }
            onSelect={ ( { key } ) => {
              setPersonalInfo( prev => ( {
                ...prev,
                P_DistrictId: key,
              } ) );
            } }
            label="District"
            placeholder={
              correspondingDistrictsDropdown && personalInfo?.P_DistrictId
                ? (
                  correspondingDistrictsDropdown.find(
                    ( data: any ) =>
                      data?.pk_districid === personalInfo?.P_DistrictId,
                  ) as any
                )?.description ?? 'Select District'
                : 'Select District'
            }
            containerWidth={ wp( 87 ) }
          />
          <View style={ { height: hp( 1.5 ) } } />
          <CustomTextInput
            label="Pincode"
            value={ personalInfo.P_PinCode }
            onChangeText={ text =>
              setPersonalInfo( prev => ( { ...prev, P_PinCode: text } ) )
            }
          />

          <Button
            title="Update"
            onPress={ handleUpdate }
            buttonWidth={ wp( 45 ) }
            style={ { marginVertical: hp( 2 ) } }
          />
        </ScrollView>
      </View>
    </ImageBackground>
  );
};

export default UpdatePersonalInfo;
