import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  FlatList,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import {
  Button,
  CommonAlertModal,
  CommonLoader,
  CustomHeader,
  EmptyFlatList,
  FloatingCheckbox,
  Label,
} from '../../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Colors, Fonts, Images } from '../../../constant';
import { UserData, UserDataContext } from '../../../context/userDataContext';
import { UserService } from '../../../service';
import styles from './courseProgram.styles';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

type CourseProgramScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'CourseProgram'
>;
const CourseProgram = () => {
  const navigation = useNavigation<CourseProgramScreenNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const { showAlert, hideAlert } = CommonAlertModal();
  const { showLoader, hideLoader } = CommonLoader();
  const [ majorPaper, setMajorPaper ] = useState<any>( [] );
  const [ selectedMajor, setSelectedMajor ] = useState<any[]>( [] );

  useEffect( () => {
    getMajorPaper();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ userData ] );


  const getMajorPaper = async () => {

    try {
      showLoader();
      const payload = {
        StoredProcedureName: 'ACD_Course_Mst_SSP_Dtl',
        Parameters: {
          fk_sid: userData?.pk_stuid || userData?.user?.pk_stuid,
        },
      };
      await UserService.commonApiEndpoint( payload ).then( async response => {

        if ( response.data?.Table ) {
          setMajorPaper( response.data );
          hideLoader();
        } else {
          showAlert(
            'No Data Found',
            'There is no major paper available for this student.',
            'Continue',
            () => hideAlert(),
          );
          hideLoader();
        }
      } );
    } catch ( error ) {
      showAlert(
        'No Data Found',
        'There is no major paper available for this student.',
        'Continue',
        () => hideAlert(),
      );
      hideLoader();
      console.log( 'Error in getting major paper:', error );
    } finally {
      hideLoader();
    }

  }





  useEffect( () => {
    if ( majorPaper?.Table ) {
      const preSelected = majorPaper.Table.filter( ( c: any ) => c.IsChkEnable );
      setSelectedMajor( preSelected );
    }
  }, [ majorPaper ] );

  // ✅ toggle selection
  const handleCheck = ( checked: boolean, item: any ) => {
    if ( checked ) {
      setSelectedMajor( prev => [ ...prev, item ] );
    } else {
      setSelectedMajor( prev => prev.filter( c => c.code !== item.code ) );
    }
  };


  const renderHeader = () => (
    <View style={ [ styles.row, styles.headerRow ] }>
      <Text style={ [ styles.cell, { flex: 0.8, fontFamily: Fonts.Bold } ] }>
        Select
      </Text>
      <Text style={ [ styles.cell, { flex: 3, fontFamily: Fonts.Bold } ] }>
        Course Title
      </Text>
      <Text style={ [ styles.cell, { flex: 1, fontFamily: Fonts.Bold } ] }>
        Credit
      </Text>
    </View>
  );

  const renderMajorPaper = ( { item }: { item: any } ) => {
    const isChecked = selectedMajor.some( c => {
      return c.code === item.code;
    } );
    return (
      <View
        style={ [
          styles.row,
          {
            backgroundColor: isChecked ? '#d8e3e7' : Colors.SECONDARY[ 200 ],
          },
        ] }
      >
        <View style={ styles.textBody }>
          <FloatingCheckbox
            label=""
            checked={ isChecked }
            onCheck={ checked => handleCheck( checked, item ) }
          />
          <Text
            style={ [ styles.cell, { flex: 3, marginLeft: hp( 2 ) } ] }
          >{ `${ item?.code } - ${ item?.coursename }` }</Text>

          <Text style={ [ styles.cell, { flex: 1, marginLeft: hp( 2 ) } ] }>
            { item.creditHours }
          </Text>
        </View>
      </View>
    );
  };

  return (

    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <CustomHeader
        title="Course Details"
        onBack={ () => navigation.goBack() }
      />

      <Label text="List of Major Paper(s)" />
      <View
        style={ {
          paddingHorizontal: hp( 4 ),
          marginBottom: hp( 2 ),
        } }
      >
        <Text style={ { fontFamily: Fonts.SemiBold, color: 'blue' } }>
          Minimum credit hours :
          { majorPaper?.Table1 && majorPaper.Table1.length > 0
            ? majorPaper.Table1[ 0 ]?.MojorLimt
            : '--' }
        </Text>
        <Text
          style={ {
            fontFamily: Fonts.SemiBold,
            color: 'green',
            marginTop: hp( 0.5 ),
          } }
        >
          Selected credit hours -
          { majorPaper?.Table1 && majorPaper.Table1.length > 0
            ? majorPaper.Table1[ 0 ]?.Selected_Ch
            : '--' }
        </Text>
      </View>
      <View style={ { paddingHorizontal: hp( 2 ) } }>{ renderHeader() }</View>

      <ScrollView
        contentContainerStyle={ {
          paddingHorizontal: hp( 2 ),
          paddingBottom: hp( 4 ),
        } }
        showsVerticalScrollIndicator={ false }
      >
        <FlatList
          data={ majorPaper.Table }
          renderItem={ renderMajorPaper }
          showsVerticalScrollIndicator={ false }
          keyExtractor={ ( index ) => `major-${ index }` }
          ListEmptyComponent={ <EmptyFlatList message='No Major Paper Available ' /> }
        />
      </ScrollView>
      <Button
        title={ 'Next' }
        style={ { margin: hp( 1 ) } }
        onPress={ () => {
          navigation.navigate( 'MinorPapers', { item: selectedMajor } );
        } }
      />
    </ImageBackground>

  );
};

export default CourseProgram;
