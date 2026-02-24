import {
  View,
  ImageBackground,
  ScrollView,
  FlatList,
  Platform,
  Alert,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { HomeStackProps } from '../../../../@types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { UserData, UserDataContext } from '../../../../context/userDataContext';
import {
  Button,
  CommonAlertModal,
  CommonLoader,
  CustomHeader,
  FloatingText,
  Label,
  EmptyFlatList,
} from '../../../../components';
import { UserService } from '../../../../service';
import { Images, Colors } from '../../../../constant';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import styles from './downloadFeeDetails.styles';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { openSettings, PERMISSIONS, request } from 'react-native-permissions';
import FileViewer from 'react-native-file-viewer';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';

const timestamp = new Date().getTime();


type DownloadFeeDetailsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'DownloadFeeDetails'
>;

const DownloadFeeDetails = () => {
  const navigation = useNavigation<DownloadFeeDetailsScreenNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const [ admissionFeeDetails, setAdmissionFeeDetails ] = useState<any>( [] );
  const [ isLoading, setIsLoading ] = useState<boolean>( true );
  const { showAlert, hideAlert } = CommonAlertModal();
  const { showLoader, hideLoader } = CommonLoader();

  useEffect( () => {
    const getAdmissionFeeDetails = async () => {
      try {
        const payload = {
          StoredProcedureName: 'AdmissionFee_ReceiptDetails',
          Parameters: {
            fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
          },
        };

        await UserService.commonApiEndpoint( JSON.stringify( payload ) ).then(
          async response => {
            if ( response && response?.data ) {
              setAdmissionFeeDetails( response?.data?.Table || [] );
              setIsLoading( false );
            } else {
              setIsLoading( false );
              showAlert(
                'Something went wrong!',
                'There is some issue in fetching Admission Fee Details. Please try again.',
                'Continue',
                () => hideAlert(),
              );
            }
          },
        );
      } catch ( error ) {
        console.log( 'Error in fetching Admission Fee Details:', error );
        setIsLoading( false );
        showAlert(
          'Something went wrong!',
          'There is some issue in fetching Admission Fee Details. Please try again.',
          'Continue',
          () => hideAlert(),
        );
      } finally {
        setIsLoading( false );
      }
    };
    getAdmissionFeeDetails();
  }, [ userData, showAlert, hideAlert ] );




  // Request Media Permission & download Admission Fee Details

  const downloadAdmissionFeeDetails = async ( data: any ) => {
    try {
      const payload = {
        StoredProcedureName: 'Student_AdmissionFee_Receipt_Portal',
        Parameters: {
          fk_sessionid: data?.pk_sessionid,
          fk_cycleid: data?.fk_cycleid,
          fk_stuid: data?.pk_sid,
        },
      };
      showLoader();

      const response = await UserService.commonApiEndpoint(
        JSON.stringify( payload ),
      );

      if ( response ) {
        const admissionFeeData = response?.data;
        requestPermissionAdmissionFeeDetails( admissionFeeData );
        hideLoader();
      } else {
        hideLoader();
        showAlert(
          'Something went wrong!',
          'There is some issue in downloading pay receipt. Please try again.',
          'Continue',
          () => hideAlert(),
        );
      }
    } catch ( error ) {
      console.log( 'Error in downloading pay receipt:', error );
      hideLoader();
      showAlert(
        'Something went wrong!',
        'There is some issue in downloading pay receipt. Please try again.',
        'Continue',
        () => hideAlert(),
      );
    } finally {
      hideLoader()
    }
  };
  const requestPermissionAdmissionFeeDetails = async ( data: any ) => {
    await request(
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.MEDIA_LIBRARY
        : Number( Platform.Version ) >= 33
          ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
          : PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
    ).then( result => {
      if ( result === 'granted' ) {
        createAdmissionFeeDetails( data );
      } else if ( result === 'blocked' ) {
        createAdmissionFeeDetails( data );
      } else {
        Alert.alert(
          'RPCAU Student',
          'RPCAU would like to access your media permission for downloding pdf',
          [
            {
              text: 'Cancel',
              onPress: () => console.log( 'Cancel Pressed' ),
              style: 'cancel',
            },
            {
              text: 'OK',
              onPress: () =>
                openSettings().catch( () =>
                  console.warn( 'cannot open settings' ),
                ),
            },
          ],
        );
      }
    } );
  };

  const createAdmissionFeeDetails = async ( data: any ) => {
    const studentData = data?.Table[ 0 ];
    const semesterfeeStructureData = data?.Table1;
    const semesterTotalFee = data?.Table5[ 0 ]?.AAmt;
    const feeAcademicProgrammeData = data?.Table2;
    const feeAcademicProgrammeTotal = data?.Table5[ 0 ]?.BAmt;
    const feeCautionMoneyData = data?.Table3;
    const feeCautionMoneyTotal = data?.Table5[ 0 ]?.CAmt;
    const allTotalAmount = data?.Table5[ 0 ]?.ABC_Total;
    const otherAmount = data?.Table5[ 0 ]?.OtherAmount;
    const totalPayableAmount = data?.Table5[ 0 ]?.TotalPayableAmount;
    try {
      showLoader();

      const feeStructure = semesterfeeStructureData.map( ( item: any ) => {
        return `<tr>
          <td>${ item?.headname }</td>
          <td align="right">Rs.${ item?.amount }</td>
        </tr>`;
      } );

      const feeAcademicProgramme = feeAcademicProgrammeData.map( ( item: any ) => {
        return `<tr>
            <td>${ item?.headname }</td>
            <td align="right">${ item?.amount }</td>
          </tr> `;
      } );

      const feeCautionMoney = feeCautionMoneyData.map( ( item: any ) => {
        return `<tr>
            <td>${ item?.headname }</td>
            <td align="right">${ item?.amount }</td>
          </tr>`;
      } );

      let options = {
        html: `<!DOCTYPE html>
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>Untitled Document</title>
</head>
<style>
/*this css work on print page default date time and page title print on page */
/*@page { size: auto;  margin: 5mm 5mm; }*/
/*End of this css work on print page default date time and page title print on page */
body {
    font-family:Arial, Helvetica, sans-serif;
    font-size:11px;
    line-height:13px;
    color:#000;
}
.logo {
    float:left;
    margin-right:10px;
}
.logo_name {
    float:left;
    margin-top:13px;
    font-size:14px;
    font-weight:bold;
}
table { border-collapse: collapse;}
table tr td {
    padding: 3px;
    border-collapse: collapse;
    border: solid 1px #000;
}
/* this css work on page break to next page */
@media print {
    table { page-break-inside:auto }
    tr { page-break-inside:avoid; page-break-after:auto }
}
/* End of this css work on page break to next page */
</style>
<body>
<table width="100%" border="1" style="border-collapse: collapse;" cellspacing="0" cellpadding="5">
  <tr>
    <td width="70%" style="border-right:1px solid transparent;"><img src=${ Images.logoWithNameUrl } width="459" height="54"></td>
    <td width="30%">&nbsp;</td>
  </tr>
  <tr>
  <td colspan="2"><table width="100%" border="1" cellspacing="0" cellpadding="4" style="border-collapse: collapse;">
  <tr>
  <td><strong>Roll No</strong></td>
  <td>${ studentData?.rollno } </td>
        <td><strong>Email Id (College)</strong></td>
         <td>${ studentData?.ClgEmail } </td>
  </tr>
  <tr>
  <td><strong>STUDENT NAME </strong></td>
  <td>${ studentData?.stufullname }</td>
        <td><strong>INVOICE NO RPCAU/C1</strong></td>
        <td>&nbsp;</td>
  </tr>
  <tr>
  <td><strong>FATHERS NAME </strong></td>
  <td>${ studentData?.fathername }</td>
        <td><strong>DATE</strong></td>
        <td>${ studentData?.PrintDate }</td>
  </tr>
  <tr>
  <td><strong>ICAR RANK</strong></td>
  <td>&nbsp;</td>
        <td><strong>GENDER</strong></td>
        <td>${ studentData?.gender } </td>
  </tr>
  <tr>
  <td><strong>ICAR ROLL NO.</strong></td>
  <td>${ studentData?.icar_rollno } </td>
        <td><strong>APPLICATION NO</strong></td>
        <td>${ studentData?.icar_appno } </td>
  </tr>
  <tr>
  <td><strong>STATE </strong></td>
  <td>&nbsp;</td>
        <td><strong>CATEGORY</strong></td>
        <td>${ studentData?.stucat } </td>
  </tr>
  <tr>
  <td><strong>EMAIL ID</strong></td>
   <td>${ studentData?.Stuemail } </td>
        <td><strong>DEGREE PROGRAM</strong></td>
       <td>${ studentData?.degreeprogram } </td>
  </tr>
  <tr>
  <td><strong>PHONE NO</strong></td>
   <td>${ studentData?.phoneno } </td>
        <td><strong>SUBJECT</strong></td>
       <td>${ studentData?.Subject } </td>
  </tr>
  </table></td>
  </tr>
  <tr>
    <td colspan="2"><table width="100%" border="1" cellspacing="0" cellpadding="4" style="border-collapse: collapse;">
      <tr>
        <td><strong>Course/College</strong></td>
        <td><strong>Code</strong></td>
        <td><strong>Fees(Rs)</strong></td>
        <td><strong>Category</strong></td>
        <td><strong>Rebate</strong></td>
        <td><strong>Net Amount</strong></td>
      </tr>
      <tr>
         <td>${ studentData?.collegename } </td>
       <td>${ studentData?.collegecode } </td>
        <td>${ studentData?.TotalFee } </td>
        <td>${ studentData?.stucat } </td>
        <td>&nbsp;</td>
         <td>${ studentData?.TotalFee } </td>
      </tr>

    </table></td>
  </tr>
  <tr>
    <td colspan="2"><table width="100%" border="1" cellspacing="0" cellpadding="4" style="border-collapse: collapse;">
      <tr>
        <td valign="top"><table width="100%" border="1" style="border:solid 1px #000; border-collapse: collapse;" cellspacing="0" cellpadding="4">
          <tr>
            <td colspan="2"><strong>A. Fee Structure ( to be charged in every semester) </strong></td>
            </tr>
            <tr>
            <td style="border-right:1px solid transparent;"><strong>Fee Head </strong></td>
            <td align="right"><strong>Amount </strong></td>
          </tr>

      ${ feeStructure.join( '' ) }  
          <tr>
            <td colspan="2" align="right"><strong>A. Total Rs.${ semesterTotalFee }</strong></td>
            </tr>
        </table></td>
        <td valign="top"><table style="border:solid 1px #000; border-collapse: collapse;" width="100%" border="1" cellspacing="0" cellpadding="4">
          <tr>
            <td colspan="2"><strong>B. Fee to be charge once in a Academic Programme</strong></td>
          </tr>
          <tr>
            <td style="border-right:1px solid transparent;"><strong>Fee Head </strong></td>
            <td align="right"><strong>Amount </strong></td>
          </tr>

          
           ${ feeAcademicProgramme.join( '' ) }
          
          <tr>
            <td align="right" colspan="2"><strong>B. Total Rs. ${ feeAcademicProgrammeTotal }</strong></td>
          </tr>
        </table>
        
        <table width="100%" style="margin-top:15px;border:solid 1px #000;    border-collapse: collapse;" border="1" cellspacing="0" cellpadding="4">
          <tr>
            <td colspan="2"><strong>C. Refundable Caution/ Security Money</strong></td>
          </tr>
          <tr>
            <td style="border-right:1px solid transparent;"><strong>Fee Head </strong></td>
            <td align="right"><strong>Amount </strong></td>
          </tr>


          ${ feeCautionMoney.join( '' ) }

          <tr>
            <td colspan="2" align="right"><strong>C. Total Rs. ${ feeCautionMoneyTotal }</strong></td>
            </tr>
        </table>
        
        <table width="100%" style="margin-top:15px;border:solid 1px #000;    border-collapse: collapse;" border="1" cellspacing="0" cellpadding="4">
          <tr>
            <td colspan="2"><strong>D. Course Fee(Self Financed) </strong></td>
          </tr>
          <tr>
            <td style="border-right:1px solid transparent;"><strong>Fee Head </strong></td>
            <td align="right"><strong>Amount </strong></td>
          </tr>

          <tr>
            <td colspan="2" align="right"><strong>D. Total Rs. 0</strong></td>
            </tr>
        </table>
        
        <table width="100%" style="margin-top:15px;border:solid 1px #000;    border-collapse: collapse;" border="1" cellspacing="0" cellpadding="4">
          <tr>
            <td><strong>Summary</strong></td>
            <td align="right"><strong>Amount</strong></td>
          </tr>
          <tr>
            <td>Course Amount (A+B+C)</td>
            <td align="right">Rs. ${ allTotalAmount }</td>
          </tr>

          <tr>
            <td>Self Financed (D) </td>
            <td align="right">Rs. 0</td>
          </tr>

          <tr>
            <td>Mop up Round Fee</td>
            <td align="right">Rs. 0.00</td>
          </tr>
          <tr>
            <td>Fee paid to RPCAU/other</td>
            <td align="right">Rs. ${ otherAmount }</td>
          </tr>
          <tr>
            <td><strong>Amount Payable</strong></td>
            <td align="right"><strong>Rs. ${ totalPayableAmount }</strong></td>
          </tr>
        </table>        </td>
      </tr>
      
      <tr>
        <td colspan="2" align="center"><strong>Mode of Payment - Debit/Credit Card/Cash/Digital</strong></td>
        </tr>
      <tr>
        <td align="center"><strong>Amount in Words</strong></td>
        <td><strong>${ studentData?.TotalFeeInWords }</strong></td>
      </tr>
      <tr>
        <td>
          <p>&nbsp;</p>
          <p><strong>Student Signature</strong></p></td>
        <td>
          <p>&nbsp;</p>
          <p><strong>Cashier Signature</strong></p></td>
      </tr>
      
      <tr>
        <td colspan="2" align="center">Address:Dr Rajendra Prasad Central Agriculture University,Pusa </td>
        </tr>
      <tr>
        <td align="left">Phone No:06274 240 239 <span style="float:right; display:inline-block">Email:cotactus@rpcau.ac.in</span></td>
        <td align="right"> Website:https://www.rpcau.ac.in/</td>
      </tr>
    </table></td>
  </tr>
</table>
</body>
</html>`,
        fileName: `AdmissionFeeDetails`,
        directory: 'Documents',
        base64: true,
      };

      let file = await RNHTMLtoPDF.convert( options );
      const pdfFilePath = file.filePath;
      const newFilePath =
        Platform.OS === 'ios'
          ? `${ RNFS.DocumentDirectoryPath }/AdmissionFeeDetails_${ timestamp }.pdf`
          : `${ RNFS.DownloadDirectoryPath }/AdmissionFeeDetails_${ timestamp }.pdf`;
      //@ts-ignore
      await RNFS.moveFile( pdfFilePath, newFilePath );
      hideLoader();
      if ( newFilePath ) {
        showAlert(
          'Download successfully!',
          'Student Admission Fee Details download successfully in download folder.',
          'View',
          () => {
            requestToViewPDF( newFilePath );
          },
        );
      } else {
        showAlert(
          'Something went wrong!',
          'There is some issue in dowload Student Admission Fee Details Please try again.',
          'Continue',
          () => hideAlert(),
        );
      }
    } catch ( error ) {
      console.log( 'Error in generate Student Admission Fee Details' + error );
      hideLoader();
    } finally {
      hideLoader();
    }
  };

  // Open the downloaded PDF
  const requestToViewPDF = async ( newFilePath: string | any ) => {
    try {
      hideAlert();
      if ( Platform.OS === 'android' ) {
        await FileViewer.open( newFilePath )
          .then( () => { } )
          .catch( error => {
            console.log( 'error', error );
          } );
      }
    } catch ( error ) {
      console.log( error );
      showAlert(
        'Something went wrong!',
        'There is some issue in view file Please check in your download folder.',
        'Continue',
        () => hideAlert(),
      );
    }
  };

  const renderAdmissionFeeDetails = ( { item }: { item: any } ) => {
    return (
      <View style={ styles.textBodyContainer }>
        <FloatingText
          value={ item?.Degree }
          label={ `Degree Cycle` }
          iconType={ 'FontAwesome' }
          iconName={ 'graduation-cap' }
          multiline={ true }
        />

        <FloatingText
          value={ item?.AcademicSession }
          label={ 'Academic Session' }
          iconType={ 'MaterialCommunityIcons' }
          iconName={ 'book-education' }
          multiline={ true }
        />

        <FloatingText
          value={ item?.stucat }
          label={ 'Student Category' }
          iconType={ 'MaterialCommunityIcons' }
          iconName={ 'collage' }
          multiline={ true }
        />

        <Button
          style={ styles.button }
          showIcon={ true }
          icon={ Images.ic_pdf }
          title="Download"
          showfileSize={ true }
          pdfFileSize="50 KB"
          onPress={ () => {
            downloadAdmissionFeeDetails( item );
          } }
        />
      </View>
    );
  };

  const renderFormSkeleton = () => (
    <View style={ styles.skeletonContainer }>
      <SkeletonPlaceholder
        backgroundColor={ Colors.PRIMARYRGB[ 100 ] }
        highlightColor={ Colors.PRIMARY[ 800 ] }
        speed={ 800 }
      >
        <View style={ { flexDirection: 'column' } }>
          <View style={ { width: wp( 85 ), height: hp( 4 ), marginBottom: hp( 2 ) } } />
          <View style={ { width: wp( 85 ), height: hp( 4 ), marginBottom: hp( 2 ) } } />
          <View style={ { width: wp( 85 ), height: hp( 4 ), marginBottom: hp( 2 ) } } />
          <View
            style={ {
              width: wp( 45 ),
              height: hp( 5 ),
              marginTop: hp( 2 ),
              alignSelf: 'center',
              borderRadius: 10,
            } }
          />
        </View>
      </SkeletonPlaceholder>
    </View>
  );



  return (
    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <CustomHeader
        title="Admission Fee Details"
        onBack={ () => navigation.goBack() }
      />

      <ScrollView
        contentContainerStyle={ { paddingBottom: hp( 4 ) } }
        showsVerticalScrollIndicator={ false }
      >
        { isLoading ? (
          <>
            { renderFormSkeleton() }
            { renderFormSkeleton() }
            { renderFormSkeleton() }
          </>
        ) : (
          <View style={ styles.sectionContainer }>
            <Label text="Download Admission Fee Details" />
            <FlatList
              data={ admissionFeeDetails }
              renderItem={ renderAdmissionFeeDetails }
              keyExtractor={ ( item, index ) => `admFee-${ index }` }
              ListEmptyComponent={ <EmptyFlatList message='No Fee Detail Available' /> }
              scrollEnabled={ false }
            />
          </View>
        ) }
      </ScrollView>
    </ImageBackground>
  );
};

export default DownloadFeeDetails;
