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
import styles from './downloadPgForms.styles';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { openSettings, PERMISSIONS, request } from 'react-native-permissions';
import FileViewer from 'react-native-file-viewer';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';
import romans from "romans";
import RNFetchBlob from 'react-native-blob-util';


const timestamp = new Date().getTime();




type DownloadPgFormsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'DownloadPgForms'
>;

const DownloadPgForms = () => {
  const navigation = useNavigation<DownloadPgFormsScreenNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const [ pgFormsDetails, setPgFormsDetails ] = useState<any>( [] );
  const [ isLoading, setIsLoading ] = useState<boolean>( true );
  const { showAlert, hideAlert } = CommonAlertModal();
  const { showLoader, hideLoader } = CommonLoader();


  useEffect( () => {
    const fetchPgForms = async () => {
      try {
        const payload = {
          StoredProcedureName: 'PGForms_Studentwise',
          Parameters: {
            fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
          },
        };
        setIsLoading( true );
        await UserService.commonApiEndpoint( JSON.stringify( payload ) ).then(
          async response => {
            if ( response && response.data ) {
              setPgFormsDetails( response.data?.Table );
              setIsLoading( false );
            } else {
              setIsLoading( false );
              showAlert(
                'No Data Found',
                'There is no registration pay receipt available for this student.',
                'Continue',
                () => hideAlert(),
              );
            }
          },
        );
      } catch ( error ) {
        console.log( 'Error in getting subject data:', error );
        setIsLoading( false );
        showAlert(
          'Something went wrong!',
          'An error occurred while fetching the registration pay receipt. Please try again.',
          'Continue',
          () => hideAlert(),
        );
      } finally {
        setIsLoading( false );
      }
    };
    fetchPgForms();
  }, [ userData, showAlert, hideAlert ] );



  const handleDownload = async ( item: any ) => {


    try {
      showLoader();

      let payload;
      switch ( item?.PGForm ) {
        case 1:
          payload = {
            StoredProcedureName: "PG_Form_I_report",
            Parameters: { pk_advisorcomId: item?.pk_id },
          };
          break;

        case 2:
          payload = {
            StoredProcedureName: "PG_Form_II_Details_new",
            Parameters: { fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid, },
          };
          break;

        case 3:
          payload = {
            StoredProcedureName: "PG_form3_Report",
            Parameters: { fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid, },
          };
          break;

        case 4:
          payload = {
            StoredProcedureName: "PG_Form_IV_report",
            Parameters: {
              fk_natid: "1",
              fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
              fk_userid: ""
            },
          };
          break;
        case 6: {
          const downloadFormData = {
            data: item?.filename,
            formType: item?.PGForm,
            fileName: `PG_Form_VI_${ item?.rollno || "Report" }.pdf`,
          };

          await downloadForm( downloadFormData );
          hideLoader();
          return;
        }

        case 7:
          payload = {
            StoredProcedureName: "PG_Form_7_report",
            Parameters: {
              fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
            },
          };
          break;

        case 8:
          payload = {
            StoredProcedureName: "PG_Form_8_report",
            Parameters: { fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid, },
          };
          break;
        default:
          hideLoader();
          Alert.alert( "Not Available", "No API found for this form" );
          return;
      }
      // 🔥 call the API
      await UserService.commonApiEndpoint( JSON.stringify( payload ) ).then(
        async response => {
          if ( response.data.Table && response.data.Table.length > 0 ) {
            const downloadFormData = {
              data: response?.data,
              formType: item?.PGForm,
            };
            await downloadForm( downloadFormData );
          } else {
            showAlert(
              'Data Not Found!',
              'There is no PG-Form .',
              'Continue',
              () => hideAlert(),
            );
          }
        }
      );
      hideLoader();
    } catch ( error ) {
      hideLoader();
      console.error( "Download error:", error );
      Alert.alert( "Error", "Something went wrong while downloading." );
    } finally {
      hideLoader();
    }
  };


  const requestMediaPermission = async (): Promise<boolean> => {
    const permission =
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.MEDIA_LIBRARY
        : Number( Platform.Version ) >= 33
          ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
          : PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE;

    const result = await request( permission );

    if ( result === 'granted' || result === 'blocked' ) {
      return true;
    } else {
      Alert.alert(
        'RPCAU Student',
        'RPCAU would like to access your media permission for downloading PDFs.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'OK',
            onPress: () =>
              openSettings().catch( () => console.warn( 'Cannot open settings' ) ),
          },
        ]
      );
      return false;
    }
  };


  const downloadForm = async ( data: any ) => {


    const hasPermission = await requestMediaPermission();
    if ( !hasPermission ) return;


    switch ( data?.formType ) {
      case 1:
        createPgForm1( data?.data );
        break;
      case 2:
        createPgForm2( data?.data );
        break;
      case 3:
        createPgForm3( data?.data );
        break;
      case 4:
        createPgForm4( data?.data );
        break;
      case 6:
        createPgForm6( data?.data );
        break;
      case 7:
        createPgForm7( data?.data );
        break;
      case 8:
        createPgForm8( data?.data );
        break;
      default:
        console.warn( 'No matching form found for PGForm:', data.formType );
    }
  };


  //for form 2 function component  please manage it from other side
  function renderUGCourseSection( sectionData: any[], subjectType: string ) {
    if ( !sectionData?.length ) return '';


    return sectionData.map( ( item, index ) => {
      if ( index === 0 ) {
        // First row → include rowspan cell
        return `
        <tr>
          <td rowspan="${ sectionData.length }" style="text-align:center; vertical-align:top;"><strong>${ subjectType }</td>
          <td>${ item?.subjectCourse }</td>
          <td>${ item?.courseNo }</td>
          <td>${ item?.credit }</td>
          <td>${ item?.gradePoint }</td>
        </tr>
      `;
      }
      // Other rows → normal row
      return `
      <tr>
        <td>${ item?.subjectCourse }</td>
        <td>${ item?.courseNo }</td>
        <td>${ item?.credit }</td>
        <td>${ item?.gradePoint }</td>
      </tr>
    `;
    } ).join( '' );
  }

  const renderPGCourseSection = ( sectionData: any[], subjectType: string ) => {
    if ( !sectionData?.length ) return '';
    return sectionData
      .map( ( item, index ) => {
        if ( index === 0 ) {
          // First row → include rowspan cell with conditional
          return `
          <tr>
            ${ subjectType === "Language Course"
              ? `<td rowspan="${ sectionData.length }" style="text-align:center; vertical-align:top;">
                     <strong>${ subjectType }</strong><br/>
                     <small>*Non-Credit <br/> Compulsory courses</small>
                   </td>`
              : `<td rowspan="${ sectionData.length }" style="text-align:center; vertical-align:top;"><strong>${ subjectType }</strong></td>`
            }
            <td>${ item?.Row__Number }</td>
            <td>${ item?.CourseCode }</td>
            <td>${ item?.CourseTitle }</td>
            <td>${ item?.CreditHr }</td>
          </tr>
        `;
        }
        // Other rows
        return `
        <tr>
          <td>${ item?.Row__Number }</td>
          <td>${ item?.CourseCode }</td>
          <td>${ item?.CourseTitle }</td>
          <td>${ item?.CreditHr }</td>
        </tr>
      `;
      } )
      .join( '' );
  };


  const createPgForm1 = async ( data: any ) => {
    try {
      showLoader();
      console.log( "createPgForm1data:", data );
      const members = data?.Table;
      const facultyMember = members?.map( ( item: any, index: number ) => {
        return `
          <tr>
         <td align="" style="font-size:12px;"> ${ index + 1 } ${ item?.empname }
         </td>
	       <td align="" style="font-size:12px;" width="30%"> ${ item?.Cnature }</td>
	       </tr>
        `

      } );
      let options = {
        html: `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>PG_Form1</title>
<style>
/*this css work on print page default date time and page title print on page */
/*@page { size: auto;  margin: 5mm 5mm; }*/
/*End of this css work on print page default date time and page title print on page */
body {
	font-family:Arial, Helvetica, sans-serif;
	font-size:14px;
	line-height:20px;
	color:#000;
}
.prgp p{margin-bottom:2px;}
.prgp {margin:0 35px;}
.logo {
	float:left;
	margin-right:10px;
}
.logo_name {
	float:left;
	margin-top:13px;
	font-size:15px;
	font-weight:bold;
}
table tr td {
	padding:3px 4px;
}
/* this css work on page break to nest page */
@media print {
	table { page-break-inside:auto }
	tr { page-break-inside:avoid; page-break-after:auto }
}
/* End of this css work on page break to nest page */
</style>
</head>

<body class="prgp">
<p style="text-align:center">PG Form-I </p>
<table width="100%" border="0" cellspacing="0" cellpadding="0">
  <tr>
    <td colspan="2" align="center" style="font-size:14px;"><strong>Appointment of Advisory Committee for Post-Graduate Students
    </strong><br/><strong>Dr. RAJENDRA PRASAD CENTRAL AGRICULTURAL UNIVERSITY,</strong><br/><strong>PUSA, SAMASTIPUR</strong></td>
  </tr>
   <tr>
    <td colspan="2" align="" style="font-size:12px;"><strong>To,</strong></td>
	</tr>
	<tr><td colspan="2" align="" style="font-size:12px;padding-left: 30px;"><strong>The Director of Education</strong><br /><strong>RPCAU, Pusa, Samastipur</strong></td></tr>
	<tr><td colspan="2" align="" style="font-size:12px;">&nbsp; &nbsp; &nbsp;The following members of the Post-Graduate Faculty are suggested to constitute an Advisory Committee to guide the Post-Graduate study of <strong>${ data?.Table[ 0 ]?.fullname }</strong> Roll No.  ${ data?.Table[ 0 ]?.rollno }, who has been admitted to  <strong>${ data?.Table[ 0 ]?.Degree }</strong> programme in the department of <strong>${ data?.Table[ 0 ]?.Subject }.</strong> His/Her first registration date in the University was   
<strong>${ data?.Table[ 0 ]?.date }.</strong> His/Her fields of study are:</td></tr>
  <tr>
    <td colspan="2" align="" style="font-size:12px;"><strong><br/> 1. Major: ${ data?.Table[ 0 ]?.Subject }</strong><br />
	<strong>  2. Minor: ${ data?.Table[ 0 ]?.Minor_subject }</strong>
	</td>
	</tr>
	<tr>
    <td colspan="2" align="" style="font-size:12px;"> <br />Name and Designation of members<br /><br /></td>
	</tr>
	
  ${ facultyMember.join( '' ) }

	
	<tr>
    <td align="" style="font-size:12px;"><br /><br /><br />Recommendation of the  Head of Department – Recommended (${ data?.Table[ 0 ]?.approved_Date_Hod }) </td>
	</tr>
	<tr>
    <td align="" style="font-size:12px;"> Recommendation of the Dean,  PG College of Agriculture - Recommended (${ data?.Table[ 0 ]?.approved_Date_Dean })</td>
	</tr>
	<tr>
    <td align="" style="font-size:12px;"><br /><br /><br />  Nominee of the Director of Education <strong><u>${ data?.Table[ 0 ]?.nominee }</u><strong></td>
	</tr>
	<tr>
    <td align="" style="font-size:12px;text-align:right" colspan="2"><br /><br /><br /> <strong><span style="margin-right:95px">Approved By</span> <br />Director of Education (${ data?.Table[ 0 ]?.approved_Date_Doe }) <strong></td>
	</tr>
</table>
<p><small><br />Note : This is to be submitted (6 copies) within six weeks of the first registration of a Post-Graduate student.</small></p>
</body>
</html>
`,
        fileName: `PG-Form1`,
        directory: 'Documents',
        base64: true,
      };

      let file = await RNHTMLtoPDF.convert( options );
      const pdfFilePath = file.filePath;
      const newFilePath =
        Platform.OS === 'ios'
          ? `${ RNFS.DocumentDirectoryPath }/PG-Form1_${ timestamp }.pdf`
          : `${ RNFS.DownloadDirectoryPath }/PG-Form1_${ timestamp }.pdf`;
      //@ts-ignore
      await RNFS.moveFile( pdfFilePath, newFilePath );
      hideLoader();
      if ( newFilePath ) {
        showAlert(
          'Download successfully!',
          'Student PG-Form1 download successfully in download folder.',
          'View',
          () => {
            requestToViewPDF( newFilePath );
          },
        );
      } else {
        showAlert(
          'Something went wrong!',
          'There is some issue in dowload Student PG-Form1 Please try again.',
          'Continue',
          () => hideAlert(),
        );
      }
    } catch ( error ) {
      console.log( 'Error in generate Student PG-Form1' + error );
    }



  }

  const createPgForm2 = async ( data: any ) => {
    const userDetails = data?.Table[ 0 ];
    const creditSum = data?.Table4[ 0 ];
    const creditTotal = data?.Table3[ 0 ];
    const approvedDate = data?.Table12[ 0 ];

    console.log( "createPgForm2 data:", data );

    try {
      showLoader();

      const UGMajorSubjects = renderUGCourseSection( data?.Table5, "Major Subject" );
      const UGMinorSubjects = renderUGCourseSection( data?.Table11, "Minor Subject" );

      const PGCommonCourses = renderPGCourseSection( data?.Table2, "Common Courses" );
      const PGMajorSubjects = renderPGCourseSection( data?.Table6, "Major Subject" );
      const PGSupportingSubjects = renderPGCourseSection( data?.Table7, "Supporting Subject" );
      const PGLanguageCourse = renderPGCourseSection( data?.Table7, "Language Course" );


      const advisoryCommittee = data?.Table14?.map( ( item: any ) => {
        return ` 
             <tr>
               <td>&nbsp;</td>
               <td style="">${ item?.empname }</td>
            </tr>
        `
      } )


      let options = {
        html: `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
           <html xmlns="http://www.w3.org/1999/xhtml">
          <head>
           <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
           <title>PG-Form2</title>
         <style>
/*this css work on print page default date time and page title print on page */
/*@page { size: auto;  margin: 5mm 5mm; }*/
/*End of this css work on print page default date time and page title print on page */
body {
	font-family:Arial, Helvetica, sans-serif;
	font-size:15px;
	line-height:20px;
	color:#000;
}
.prgp p{margin-bottom:1px;}
.logo {
	float:left;
	margin-right:10px;
}
.logo_name {
	float:left;
	margin-top:13px;
	font-size:15px;
	font-weight:bold;
}
table tr td {
	padding:3px 4px;
}
/* this css work on page break to nest page */
@media print {
	table { page-break-inside:auto }
	tr { page-break-inside:avoid; page-break-after:auto }
}
/* End of this css work on page break to nest page */
</style>
</head>

<body class="prgp">
<div style="height:90vh; margin-top:25px;">
  <p style="text-align:center">(P.G. Form - II)</p>
  <p style="text-align:center"><u><strong>PROGRAMME OF WORK FOR POST GRADUATE</strong></u></p>
  <p style="text-align:center"><strong>DR. RAJENDRA PRASAD CENTRAL AGRICULTURAL UNIVERSTY,PUSA (BIHAR)</strong></p>

<div style="margin-top:20px; width:98%;">

   <p><strong>To,</strong></p>

<table width="90%" border="0" cellspacing="0" cellpadding="0" margin="0 5px" style="margin:0 10px; margin-top:10px;">
  <tr><td><strong>The Director of Education</strong></td>
  </tr>
  <tr><td><strong> Post Graduate Studies</strong></td>
  </tr>
  <tr><td><strong> RPCAU, Pusa, Samastipur, Bihar 848125</strong></td>
  </tr>
</table>
</div>
 
<div style="margin-top:20px; width:90%; margin:0 10px;"> 
  <p>The advisory committee of <strong>${ userDetails?.fullname }</strong> Roll No. <strong>${ userDetails?.rollno }</strong> and <br /> 
  Registration No. <strong>${ userDetails?.regNo }</strong> admitted to  <strong>${ userDetails?.Degree }.</strong> programme in the <br />
  Department of <strong>${ userDetails?.Subject }</strong> in <strong>${ userDetails?.Session }</strong> majoring in <br /> 
  <strong>${ userDetails?.Major_Subject }</strong> after a conference with him/her, submit the <br /> 
  following statement and recommendation:</p>
  <p> Field Of investigation for thesis: <strong>${ userDetails?.Subject }</strong></p>
  <p> His minor field:  <span style="text-align:center"><strong>${ userDetails?.Minor_Subject }</strong></span> </p><br /><br /><br />

</div>

<p style="text-align:center"><strong> ACADEMIC QUALIFICATION PRIOR TO JOINING UNIVERSITY</strong></p>
<br /><br />
<table width="95%" border="1" cellspacing="0" cellpadding="5" style="border-collapse: collapse; border-color: #000; align:center; margin:0 10px;">
  <tr>
    <td>  <strong>Degree<br />
    /Diploma</strong></td>
    <td><strong>Year of<br />
    passing</strong></td>
    <td><strong>Division</strong></td>
    <td> <strong>Aggregate<br />
      percentage<br />
      of marks or<br />
      grade point<br />
    average</strong></td>
    <td><strong>CGPA</strong></td>
    <td><strong>Institution</strong></td>
    <td><strong>Major subject</strong></td>
  </tr>
</table>

</div>



<div style="height:95vh;">
<p style="text-align:center;padding-top:10%;"><strong><br /><br /><br />UNDER GRADUATE PREPARATION FOR THE MAJOR AND MINOR FIELD</strong></p><br />
<table width="95%" border="1"  cellspacing="0" cellpadding="5" style="border-collapse: collapse; border-color: #000;margin:0 10px;">
  <tr>
    <td>&nbsp;</td>
    <td><strong>Courses or Subjects taken</strong></td>
    <td><strong> Course No.</strong></td>
    <td> <strong>Credits</strong></td>
    <td><strong>Grade</strong></td>  
  </tr>
   <tr>
     ${ UGMajorSubjects } 
  </tr>
  <tr>
    ${ UGMinorSubjects }
  </tr>
 
</table>
<br/><br/>
<br/><br/>

</div>

<div style="padding-top:3%;"><br/><br/>
<p style="text-align:center"><strong>Courses to Be Completed By the Student to Meet Post Graduation Requirement:M. Tech.</strong></p>
<p style="text-align:center"><strong>( Soil and Water Conservation Engineering )</strong></p>
<br />
<table width="98%" border="1" cellspacing="0" cellpadding="5" style="border-collapse: collapse; border-color: #000; margin:0 10px; font-size:13px; ">
  <tr>
    <td colspan="2"><strong> Classification of<br />
    courses</strong></td>
    <td width="10%"><strong> Course No.</strong></td>
    <td width="45%"> <strong> Title of the Courses</strong></td>
    <td width="17%"><strong> Credits</strong></td>  
  </tr>
      ${ PGCommonCourses }

      <tr>
    <td colspan="4">&nbsp;</td>
    <td>${ creditSum?.PGS_Credit }=${ creditTotal?.PGS_Credit }</td>  
  </tr>

     ${ PGMajorSubjects }
   
   <tr>
    <td colspan="4">&nbsp;</td>
    <td>${ creditSum?.MJ_Credit }=${ creditTotal?.Major_Credit }</td>  
	</tr>
  
  ${ PGSupportingSubjects }

   <tr>
    <td colspan="4">&nbsp;</td>
   <td>${ creditSum?.MI_Credit }=${ creditTotal?.Minor_Credit }</td>
  </tr>

${ PGLanguageCourse }

   <tr>
    <td colspan="4">&nbsp;</td>
    <td>${ creditSum?.LNG_Credit }=${ creditTotal?.Lang_Credit }</td> 
  </tr>
</table>

<div style="border:1.5px solid #000; margin:0 9.8px;">
<table border="0" cellspacing="0" cellpadding="5" >

  <tr>
    <td> <strong>Major Courses </strong></td>
    <td>:</td>
    <td align="right" style=""><strong>${ creditTotal?.Major_Credit } Credits</strong></td>
  </tr>
 
  <tr>
    <td><strong>Supporting Courses </strong></td>
    <td>:</td>
    <td align="right" style=""><strong>0${ creditTotal?.Supporting_Credit }  Credits</strong></td>
  </tr>
 
  <tr>
    <td><strong>Minor Courses</strong></td>
    <td>:</td>
    <td align="right" style=""> <strong>0${ creditTotal?.Minor_Credit }  Credits</strong></td>
  </tr>
  
  <tr>
    <td> <br />
      <strong>*Compulsory Course (Language Course)</strong></td>
      <td>:</td>
    <td align="right" style=""><br />
      <strong>0${ creditTotal?.Lang_Credit }  Credits</strong></td>
  </tr> 
  <tr>
    <td> <br />
      <strong>Total Credits Including Compulsory Courses</strong></td>
      <td>:</td>
    <td align="right" style=""><br />
      <strong>${ creditTotal?.Total_credit }  CREDITS</strong> </td>
  </tr> 
</table>
</div>

</div>

<p style="text-align:center;padding-top:80px;"><strong>ADDITIONAL INFORMATION</strong></p><br />
<p style="text-align:center"><strong>ADVISORY COMMITTEE</strong></p><br />
<table width="100%" border="0" cellspacing="0" cellpadding="5" style="border-collapse: collapse; border-color: #000;">
<tr>
    <td> Major advisor&chairman :</td>
    <td style="">Dr. Sudhir Kumar Jain | Professor | Irrigation & <br />Drainage Engg.</td>
  </tr>


   ${ advisoryCommittee?.join( '' ) }

  
  <tr>
    <td>&nbsp;</td>
    <td style=""> Nominee:      Dr.Sanjay Kumar Choudhary (Professor)<br />(AGRONOMY)</td>
  </tr> 
</table>
<br /><br /><br />
<table width="100%" border="0" cellspacing="0" cellpadding="5" style="border-collapse: collapse; border-color: #000;">
  <tr>
    <td><strong>APPROVED</strong></td>
    <td><strong>Dean ${ approvedDate?.Deandate }</strong></td>
    <td> <strong>Head of the Department.<br />
 ${ approvedDate?.Hoddate }</strong></td>
  </tr>
</table>
<p style="text-align:left"><strong> The Director of Education ${ approvedDate?.Doedate }</strong></p><br />
<p style="text-align:left"><strong>RPCAU,Pusa,Bihar.</strong></p>
</body>
</html>
`,
        fileName: `PG-Form2`,
        directory: 'Documents',
        base64: true,
      };

      let file = await RNHTMLtoPDF.convert( options );
      const pdfFilePath = file.filePath;
      const newFilePath =
        Platform.OS === 'ios'
          ? `${ RNFS.DocumentDirectoryPath }/PG-Form2_${ timestamp }.pdf`
          : `${ RNFS.DownloadDirectoryPath }/PG-Form2_${ timestamp }.pdf`;
      //@ts-ignore
      await RNFS.moveFile( pdfFilePath, newFilePath );
      hideLoader();
      if ( newFilePath ) {
        showAlert(
          'Download successfully!',
          'Student PG-Form2 download successfully in download folder.',
          'View',
          () => {
            requestToViewPDF( newFilePath );
          },
        );
      } else {
        showAlert(
          'Something went wrong!',
          'There is some issue in dowload Student PG-Form2 Please try again.',
          'Continue',
          () => hideAlert(),
        );
      }
    } catch ( error ) {
      console.log( 'Error in generate Student PG-Form2' + error );
    }


  }

  const createPgForm3 = async ( data: any ) => {
    console.log( "createPgForm3 data:", data );
    try {
      showLoader();
      const candidateDetails = data?.Table1[ 0 ];
      const candidateDescription = data?.Table[ 0 ];
      const advisorDetails = data?.Table2[ 0 ];


      let options = {
        html: `<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>PG Exam</title>
<style>
/*this css work on print page default date time and page title print on page */
/*@page { size: auto;  margin: 5mm 5mm; }*/
/*End of this css work on print page default date time and page title print on page */
body {
	font-family:Arial, Helvetica, sans-serif;
	font-size:14px;
	line-height:20px;
	color:#000;
}
.prgp p{margin-bottom:2px;}
.prgp {margin:0 35px;}
.logo {
	float:left;
	margin-right:10px;
}
.logo_name {
	float:left;
	margin-top:13px;
	font-size:15px;
	font-weight:bold;
}
table tr td {
	padding:3px 4px;
}
/* this css work on page break to nest page */
@media print {
	table { page-break-inside:auto }
	tr { page-break-inside:avoid; page-break-after:auto }
}
/* End of this css work on page break to nest page */
</style>
</head>

<body class="prgp">
<p align="right">P. G. Form III <br /> ${ candidateDescription?.SrNo }</p>

<table width="100%" border="0" cellspacing="0" cellpadding="0">
  <tr>
    <th scope="col"><img src=${ Images.logoUrlImage } width="77" height="74"></th>
    <th align="left" scope="col" style="font-size:20px">DR. RAJENDRA PRASAD CENTRAL AGRICULTURAL UNIVERSITY <br /> PUSA, SAMASTIPUR, BIHAR - 848125</th>
  </tr>
</table>
<div align="center"><strong><u>Synopsis of Thesis of Post Graduate Student</u></strong></div>
<table width="100%" border="0" cellspacing="0" cellpadding="5">
  <tr>
    <th align="left" scope="col">Post-Graduation Degree</th>
    <th align="center" scope="col"><strong>:</strong></th>
    <td align="left" scope="col">${ candidateDetails?.Degree }</td>
  </tr>
  <tr>
    <td align="left"><strong>Degree Programme</strong></td>
    <td align="center"><strong>:</strong></td>
    <td>${ candidateDetails?.Degree_prog }</td>
  </tr>
  <tr>
    <td align="left"><strong>Department</strong></td>
    <td align="center"><strong>:</strong></td>
    <td>${ candidateDetails?.Department }</td>
  </tr>
  <tr>
    <td align="left"><strong>Name of Student</strong></td>
    <td align="center"><strong>:</strong></td>
    <td>${ candidateDetails?.Name }</td>
  </tr>
  <tr>
    <td align="left"><strong>Major Subject</strong></td>
    <td align="center"><strong>:</strong></td>
   <td>${ candidateDetails?.Major_subject }</td>
  </tr>
  <tr>
    <td align="left"><strong>Minor Subject</strong></td>
    <td align="center"><strong>:</strong></td>
   <td>${ candidateDetails?.Minor_subject }</td>
  </tr>
  <tr>
    <td align="left"><strong>Registration Number</strong></td>
    <td align="center"><strong>:</strong></td>
     <td>${ candidateDetails?.regno }</td>
  </tr>
  <tr>
    <td align="left"><strong>Major Advisor</strong></td>
    <td align="center"><strong>:</strong></td>
    <td>${ data?.Table2[ 0 ]?.Major }</td>
  </tr>
  <tr>
    <td align="left"><strong>Title of Research</strong></td>
    <td align="center"><strong>:</strong></td>
    <td>The Title of research is ${ candidateDescription?.DDescription }</td>
  </tr>
</table>
<p><br />
    <strong>INTRODUCTION</strong> <br />
    <p style="text-align: justify;line-height:19px;">${ candidateDescription?.Introdution }</p><br />

<p style="padding-top:15px;"><strong>JUSTIFICATION</strong><br> </p>

 <p style="text-align: justify;line-height:19px;">${ candidateDescription?.Justification } </p>

<p><strong>Objectives</strong><br>
 <p style="text-align: justify;line-height:19px;">${ candidateDescription?.Objective }</p>
</p>

<strong>A Brief Review of Work Done in India and Abroad</strong>
<p style="text-align: justify;line-height:19px;padding-bottom:100px;">${ candidateDescription?.WorkDone } </p>


<p style="padding-top:25px;"><strong>PLAN OF WORK (Methodology)</strong><br>

  <p style="text-align: justify;line-height:19px;">${ candidateDescription?.PlanOfWork } </p>


<p><strong>REFERENCES</strong><br>
</p>
  <p style="text-align: justify;line-height:19px;padding-bottom:100px;">${ candidateDescription?.Refrence }</p>


<p style="padding-top:25px;"><strong>Date of Synopsis Seminar</strong></p>
<table width="100%" border="1" cellspacing="0" cellpadding="5">
  <tr>
    <td>Members of Advisory Committee</td>
    <td>Date of Approval</td>
  </tr>


  <tr>
    <td>Major Advisor :${ advisorDetails?.Major_advisor }</td>
    <td>${ advisorDetails?.Synopsis_dateBy_Adv }</td>
  </tr>
  <tr>
    <td>Member from Major : ${ advisorDetails?.Major }</td>
    <td>${ data?.Table3[ 0 ]?.Major_date }</td>
  </tr>
  <tr>
    <td>Member from Minor :${ advisorDetails?.Minor }</td>
    <td>${ data?.Table3[ 0 ]?.Minor_date }</td>
  </tr>
  <tr>
    <td>Member from Supporting: ${ advisorDetails?.Supporting }</td>
    <td>${ data?.Table3[ 0 ]?.Supporting_date }</td>
  </tr>
  <tr>
    <td>Member from Others :${ advisorDetails?.Others } </td>
    <td>&nbsp;</td>
  </tr>
  <tr>
    <td>DOE Nominee : ${ advisorDetails?.nomminee }</td>
    <td>${ advisorDetails?.ApproveDate_Nominee }</td>
  </tr>


</table>
<br />
<strong>Forwarded (6 copies) to the Director of Education for approval</strong>
APPROVED By <table width="100%" border="0" cellspacing="0" cellpadding="5">
  <tr>
    <td colspan="3"><strong>APPROVED By</strong></td>
  </tr>
  <tr>
    <td><strong>Date :</strong>${ advisorDetails?.approved_Date_Doe }</td>
    <td><strong>Date :</strong>${ advisorDetails?.approveDate_dean }</td>
    <td><strong>Date :</strong>${ advisorDetails?.approved_Date_Hod }</td>
  </tr>
  <tr>
    <td><strong>Director of Education</strong></td>
    <td><strong>Dean</strong></td>
    <td><strong>Head of Department</strong></td>
  </tr>
</table>

</body>
</html>
`,
        fileName: `PG-Form3`,
        directory: 'Documents',
        base64: true,
      };

      let file = await RNHTMLtoPDF.convert( options );
      const pdfFilePath = file.filePath;
      const newFilePath =
        Platform.OS === 'ios'
          ? `${ RNFS.DocumentDirectoryPath }/PG-Form3_${ timestamp }.pdf`
          : `${ RNFS.DownloadDirectoryPath }/PG-Form3_${ timestamp }.pdf`;
      //@ts-ignore
      await RNFS.moveFile( pdfFilePath, newFilePath );
      hideLoader();
      if ( newFilePath ) {
        showAlert(
          'Download successfully!',
          'Student PG-Form3 download successfully in download folder.',
          'View',
          () => {
            requestToViewPDF( newFilePath );
          },
        );
      } else {
        showAlert(
          'Something went wrong!',
          'There is some issue in dowload Student PG-Form3 Please try again.',
          'Continue',
          () => hideAlert(),
        );
      }
    } catch ( error ) {
      console.log( 'Error in generate Student PG-Form3' + error );
    } finally {
      hideLoader();
    }
  }

  const createPgForm4 = async ( data: any ) => {
    try {
      showLoader();

      const pgForm4Data = data?.Table[ 0 ];


      function uniqueBy<T>( arr: T[], keys: ( keyof T )[] ): T[] {
        return arr.filter( ( item, index, self ) =>
          index === self.findIndex( t =>
            keys.every( key => t[ key ] === item[ key ] )
          )
        );
      }
      const uniqueAdvisoryCommittee = uniqueBy( data?.Table || [], [ "Cnature", "empname" ] );

      const advisoryCommittee = uniqueAdvisoryCommittee.map( ( item: any ) => `
    <tr>
     <td>${ item?.Cnature }</td>
      <td>${ item?.empname }</td>
    </tr>
    `);


      const uniqueExternalExaminers = uniqueBy( data?.Table || [], [ "Approved_externalMember", "Ext_Address", "Ext_Email", "Ext_MobileNo" ] );
      const externalExaminers = uniqueExternalExaminers.map( ( item: any, index: number ) => {
        return `
        <tr>
          <td>${ romans.romanize( index + 1 ) }</td>
          <td>${ item?.Approved_externalMember }</td>
          <td>${ item?.Ext_Address }</td>
          <td>${ item?.Ext_Email }</td>
          <td>${ item?.Ext_MobileNo }</td>
         </tr>`;
      } );




      let options = {
        html: `<!DOCTYPE html>
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>Untitled Document</title>
<style>
	body {
		font-family:calibri;
		font-size:14px;
		margin:0 20px;
		padding:0;
		line-height:18px;
	}
</style>
</head>

<body>
<div style="padding:10px;">
<table width="100%" border="0" style="border-collapse: collapse;" cellspacing="0" cellpadding="5">
  <tr>
    <td width="85%">
    <table width="100%" border="0" cellspacing="0" cellpadding="0">
  <tr>
    <th width="10%" scope="col"><img src=${ Images.logoUrlImage } width="105" height="97" /></th>
    <th width="90%" align="left" scope="col" style="padding-left:10px !important;">
    <span style="float:left;font-size:16px;font-weight: 600; margin-top:5px; width:100%;">PROFORMA FOR RECOMMENDING PANEL OF EXAMINATION </span> 
     
<span style="float:left;font-size:13px;font-weight: 600; width:100%;">    (To be submitted after the student has delivered thesis seminar)</span>
</th>
  </tr>
</table>

    </td>
    <td width="15%" align="center"><p><strong>${ pgForm4Data?.SrNo }</strong></p>
    <p><strong>PG FORM – IV</strong></p></td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
    <p>01. Name of the student: ${ pgForm4Data?.fullname },<strong> Roll No. ${ pgForm4Data?.rollno }</strong>, Registration No.:<strong>${ pgForm4Data?.enrollmentno }</strong> </p>

    <p>02. Programme: ${ pgForm4Data?.Degree } in ${ pgForm4Data?.Subject } </p>
    <p>03. Nature of the examination: ${ pgForm4Data?.Descrption } </p>
    <p>04. Title of thesis: ${ pgForm4Data?.TitleofResearch } </p>
	<p>05. Name of the members of the Advisory Committee:</p>
	<table width="100%" border="0" cellspacing="0" cellpadding="3">



  <tr>
    <td>Major Advisor</td>
    <td>${ "Major Advisor" in pgForm4Data ? pgForm4Data[ "Major Advisor" ] : "" }</td>
  </tr>

   ${ advisoryCommittee?.join( '' ) }
 


  <tr>
    <td>DOE Nominee</td>
    <td>${ pgForm4Data?.nominee }</td>
  </tr>
</table>
<p>06. Names and addresses of External Examiners to be appointed in order of preference:</p>
</td>
  </tr>
  
  <tr>
    <td colspan="2"><table style="border-collapse: collapse; border: solid 1px #000;" width="100%" border="1" cellspacing="0" cellpadding="5">
      <tr>
        <th scope="col">S.no</th>
        <th scope="col">Name</th>
        <th scope="col">Address</th>
        <th scope="col">Email</th>
        <th scope="col">Mobile
          Number</th>
      </tr>
       ${ externalExaminers?.join( '' ) }

      
    </table></td>
  </tr> 
</table>

<p style="padding-top:25px;">07. Suggested dates for holding the examination (while suggesting dates kindly keep in view that it will take about one month in processing the communication, sending them and receipt of the report from examiner after submission of thesis).</p>

<p>08. Certified that during the dates suggested for this, barring unforeseen circumstances, all the members of the Advisory Committee will be in the station and will be able to attend.</p>
<p>09. Certified that the student has delivered thesis seminar and has been approved by the Advisory Committee to submit the Thesis and he has completed approved courses, credit hours, residential and other requirements as per University Regulations.</p>

<table width="100%" border="0" cellspacing="0" cellpadding="5">
  <tr>
    <td align="center" scope="col">${ pgForm4Data?.Submitted_date }<br /> Date of Submission by <br /> <strong>Head of the Deptt.</strong></td>
    <td align="center" scope="col">${ pgForm4Data?.Approved_date_Dean }<br /> Date of Submission by <br /> <strong>Dean of the College of Agricultural Engineering & Technology</strong></td>
  </tr>
  <tr>
    <td colspan="2" align="center" scope="col">${ pgForm4Data?.Approved_date_DOE }<br /> Date of Approval by <br /> <strong>Director of Education</strong></td>
  </tr>
</table>
<p style="color:#FF0000;  font-size:18px; font-weight:600;">After Selection of the Examiner, this report will become Confidential and will not be Visible to anyone except DOE.</p>
</div>
</body>
</html>
`,
        fileName: `PG-Form4`,
        directory: 'Documents',
        base64: true,
      };

      let file = await RNHTMLtoPDF.convert( options );
      const pdfFilePath = file.filePath;
      const newFilePath =
        Platform.OS === 'ios'
          ? `${ RNFS.DocumentDirectoryPath }/PG-Form4_${ timestamp }.pdf`
          : `${ RNFS.DownloadDirectoryPath }/PG-Form4_${ timestamp }.pdf`;
      //@ts-ignore
      await RNFS.moveFile( pdfFilePath, newFilePath );
      hideLoader();
      if ( newFilePath ) {
        showAlert(
          'Download successfully!',
          'Student PG-Form4 download successfully in download folder.',
          'View',
          () => {
            requestToViewPDF( newFilePath );
          },
        );
      } else {
        showAlert(
          'Something went wrong!',
          'There is some issue in dowload Student PG-Form4 Please try again.',
          'Continue',
          () => hideAlert(),
        );
      }
    } catch ( error ) {
      console.log( 'Error in generate Student PG-Form4' + error );
    } finally {
      hideLoader();
    }

  }

  const createPgForm6 = async ( data: any ) => {
    const form6PDFUrl = `http://52.172.10.1/RPCAU_DOCUMENTS/PG_Form/PG_Form6/${ data }`;

    try {
      showLoader();
      const {
        dirs: { DownloadDir, DocumentDir },
      } = RNFetchBlob.fs;
      const { config } = RNFetchBlob;
      const isIOS = Platform.OS === 'ios';
      const aPath = Platform.select( { ios: DocumentDir, android: DownloadDir } );
      const fPath = `${ aPath }/Form6_${ new Date().getTime() }.pdf`;

      const configOptions: any = Platform.select( {
        ios: {
          fileCache: true,
          path: fPath,
          notification: true,
        },
        android: {
          fileCache: false,
          addAndroidDownloads: {
            useDownloadManager: true,
            notification: true,
            path: fPath,
            description: 'Downloading Form 6...',
          },
        },
      } );

      hideLoader();

      if ( isIOS ) {
        config( configOptions )
          .fetch( 'GET', form6PDFUrl )
          .then( res => {
            setTimeout( () => {
              RNFetchBlob.ios.openDocument( res.data );
            }, 300 );
          } )
          .catch( errorMessage => {
            console.log( 'Error in Download Form6 (iOS)', errorMessage );
          } );
      } else {
        config( configOptions )
          .fetch( 'GET', form6PDFUrl )
          .then( res => {
            showAlert(
              'Download successfully!',
              'Form 6 downloaded successfully in download folder.',
              'View',
              () => {
                requestToViewPDF( res?.path() ); // use path() instead of data
              },
            );
          } )
          .catch( errorMessage => {
            console.log( 'Error in Download Form6 (Android)', errorMessage );
          } );
      }
    } catch ( error ) {
      hideLoader();
      showAlert(
        'Something went wrong!',
        'There is some issue in downloading Form 6. Please try again.',
        'Continue',
        () => hideAlert(),
      );
      console.log( 'Error in create Form6 file', error );
    } finally {
      hideLoader();
    }
  };


  const createPgForm7 = async ( data: any ) => {
    try {
      showLoader();
      const pgForm7Data = data?.Table[ 0 ];
      let options = {
        html: `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>PG-Form7</title>
<style>
/*this css work on print page default date time and page title print on page */
/*@page { size: auto;  margin: 5mm 5mm; }*/
/*End of this css work on print page default date time and page title print on page */
body {
	font-family:Arial, Helvetica, sans-serif;
	font-size:14px;
	line-height:20px;
	color:#000;
  margin:35px 35px 0;
}
.prgp p{margin-bottom:2px;}
.logo {
	float:left;
	margin-right:10px;
}
.logo_name {
	float:left;
	margin-top:13px;
	font-size:15px;
	font-weight:bold;
}
table tr td {
	padding:3px 4px;
}
/* this css work on page break to nest page */
@media print {
	table { page-break-inside:auto }
	tr { page-break-inside:avoid; page-break-after:auto }
}
/* End of this css work on page break to nest page */
</style>
</head>

<body class="prgp">
<table width="100%" border="0" cellspacing="0" cellpadding="0">
  
  <tr>
    <td align="left" width="15%"><img src=${ Images.logoUrlImage } width="90" height="90" /></td>
    <td align="center" style="font-size:14px;"><strong>DR. RAJENDRA PRASAD CENTRAL AGRICULTURAL UNIVERSITY<br/>
      PUSA, SAMASTIPUR (BIHAR)-848125<br/><br/>
      <u>CERTIFICATE OF PRELIMINARY ORAL EXAMINATION OF PH.D</u></strong></td>
      <td align="right" valign="bottom"> <strong>${ pgForm7Data?.SrNo }</strong></td>
  </tr>
</table>
<p style="text-align:right">Date:${ pgForm7Data?.Approved_date_DOE } </p>
<p> This is to certify that Sri  <strong>${ pgForm7Data?.fullname }</strong>  Roll No <strong>${ pgForm7Data?.rollno }</strong> /Reg.No <strong>${ pgForm7Data?.regNo }</strong> .of the <br />
department of  <strong>${ pgForm7Data?.Subject }</strong> has been examined by us. The oral examination was held on <strong>${ pgForm7Data?.date }</strong>. The <br />
performance in the examination has been found satisfactory/unsatisfactory.</p>
<table width="100%" border="0" cellspacing="0" cellpadding="5" style="border-collapse: collapse; border-color: #000;">
  <tr>
    <td> ${ pgForm7Data?.Major_advisor }<br />(Major)</td>
    <td style="text-align:right;">${ pgForm7Data?.Approved_ExternalMember1 } <br /><br /><br /> (External Examiner)</td>
  </tr>
 
  <tr>
    <td>  <br /><br /><br />${ pgForm7Data?.Major }<br /> (Member Major)</td>
    <td style="text-align:right;"> <br /><br /><br />${ pgForm7Data?.Minor }<br /> (Member Minor) </td>
  </tr>
 
  <tr>
    <td> <br /><br /><br />${ pgForm7Data?.Supporting } <br /> (Member, Supporting subject) </td>
    <td style="text-align:right;"> <br /><br /><br />${ pgForm7Data?.nominee }<br /> (Director Education’s Nominee)</td>
  </tr>
  
  <tr>
    <td> <br /><br /><br />${ pgForm7Data?.Approved_date_Dean }<br />Dean</td>
    <td style="text-align:right;"> <br /><br /><br /> ${ pgForm7Data?.Submittedby_HOD_date }<br /> Head of the Deptt.</td>
  </tr> 
</table>
<br /><br /><br />
<p style="text-align:right"><strong> Director of Education<br />
RPCAU, Pusa</strong></p>
</body>
</html>
`,
        fileName: `PG-Form7`,
        directory: 'Documents',
        base64: true,
      };

      let file = await RNHTMLtoPDF.convert( options );
      const pdfFilePath = file.filePath;
      const newFilePath =
        Platform.OS === 'ios'
          ? `${ RNFS.DocumentDirectoryPath }/PG-Form7_${ timestamp }.pdf`
          : `${ RNFS.DownloadDirectoryPath }/PG-Form7_${ timestamp }.pdf`;
      //@ts-ignore
      await RNFS.moveFile( pdfFilePath, newFilePath );
      hideLoader();
      if ( newFilePath ) {
        showAlert(
          'Download successfully!',
          'Student PG-Form7 download successfully in download folder.',
          'View',
          () => {
            requestToViewPDF( newFilePath );
          },
        );
      } else {
        showAlert(
          'Something went wrong!',
          'There is some issue in dowload Student PG-Form7 Please try again.',
          'Continue',
          () => hideAlert(),
        );
      }
    } catch ( error ) {
      console.log( 'Error in generate Student PG-Form7' + error );
    } finally {
      hideLoader();
    }

  }
  //! Done but OGPA dynamic value not set
  const createPgForm8 = async ( data: any ) => {
    try {
      showLoader();
      console.log( "createPgForm8data:", data );
      const pgForm8Details = data?.Table[ 0 ];
      let options = {
        html: `<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>PG-Form8</title>
<style>
/*this css work on print page default date time and page title print on page */
/*@page { size: auto;  margin: 5mm 5mm; }*/
/*End of this css work on print page default date time and page title print on page */
body {
	font-family:Arial, Helvetica, sans-serif;
	font-size:14px;
	line-height:20px;
	color:#000;
  margin:0 20px;
}
.prgp p{margin-bottom:2px;}
.logo {
	float:left;
	margin-right:10px;
}
.logo_name {
	float:left;
	margin-top:13px;
	font-size:15px;
	font-weight:bold;
}
table tr td {
	padding:3px 4px;
}
/* this css work on page break to nest page */
@media print {
	table { page-break-inside:auto }
	tr { page-break-inside:avoid; page-break-after:auto }
}
/* End of this css work on page break to nest page */
</style>
</head>

<body class="prgp">
<table width="100%" border="0" cellspacing="0" cellpadding="0">
  
  <tr>
    <td align="left" width="15%"><img src=${ Images.logoUrlImage } width="90" height="90" /></td>
    <td align="center" style="font-size:14px;"><strong>CERTIFICATE FROM HEAD OF THE DEPARTMENT TO THE DIRECTOR OF<br/>
      EDUCATION TO ACCOMPANY EXAMINING COMMITTEES REPORT ON THE FINAL<br/> 
    ORAL EXAMINATION OF A POST GRADUATE STUDENT</strong></td>
      <td align="right" valign="bottom">PG Form- <br />${ pgForm8Details?.Formno }</td>
  </tr>
</table>
<p><strong>1</strong>. Name of the student : <strong>${ pgForm8Details?.fullname }</strong><br /><strong>2</strong>.  Father’s Name :<strong>${ pgForm8Details?.fname }</strong><br />
<strong>3</strong>.   Roll. No/ Regis. No. and date of Admission :Roll No. <strong>${ pgForm8Details?.rollno }</strong> Registration No. <strong>${ pgForm8Details?.registartion },   ${ pgForm8Details?.adm_date }</strong>
<br /><strong>4.</strong>.  Programme and Subjects: <br /> a)      Major subject: <strong>${ pgForm8Details?.Major_subject }</strong> <br /> b)      Minor subject: <strong>${ pgForm8Details?.Minor_Subject }</strong>
<br />c)      Field of specialization: <strong>${ pgForm8Details?.Specialization }</strong> <br />[Title of the thesis ]: ${ pgForm8Details?.TitleofResearch }<br />

5.</strong> Was there any change of subject? If so give details. – No.
</p>
<p> [a] New subject:</p>
<p>i.     Major <br />  ii.    Minor  <br /> iii.   Field of specialization <br />(Title of thesis)<br />[b] Approved Vide Letter No : <br />

<strong>6</strong>.      Name of the members of the Advisory Committee appointed on  ${ pgForm8Details?.DOE_Approve_date }. <br />[a] Major advisor :<strong>  ${ pgForm8Details?.Major_advisor }/Soil Science, SRI</strong><br />[b]Other members proposed by the Major Advisor through the Head of the Deptt. and approved by the   Director of Resident Instruction.</p>

<br />Major subject : <strong>${ pgForm8Details?.MajorSubject_advisor }</strong>

<br />Minor subject : <strong>${ pgForm8Details?.MinorSubject_advisor }</strong><br />

Supporting subject  : <strong>${ pgForm8Details?.SupportingSubject_advisor }</strong>
<br />[c] Nominee of Director of Education to represent him:  <strong>${ pgForm8Details?.nominee }</strong>

<br /><strong>7.</strong>     Coursework and Credit Hours completed and the OGPA.<br /><strong>OGPA: 8.14</strong> <br />

<strong>8</strong>.  Preliminary written examination of Major subject By __      NA__
</p>

<p><strong>9</strong>.  Preliminary written examination of Minor subject By       __NA__</p>

<p><strong>10</strong>.  Final oral examination By <strong>${ pgForm8Details?.Ext_member_Name }</strong>  </p>


<p>Major Advisor                                          <strong>${ pgForm8Details?.Major_advisor }</strong></p>
<p>Member (Major) <strong>${ pgForm8Details?.MajorSubject_advisor }.</strong> </p>
<p> Member (Minor) <strong>${ pgForm8Details?.MinorSubject_advisor }</strong></p>
<p> Member (Supporting) <strong>${ pgForm8Details?.SupportingSubject_advisor }</strong> </p>
<p> Member (DOE Nominee)                        <strong>${ pgForm8Details?.nominee }</strong></p>
<p>Others                                                         </p>
<p style="padding-top:25px;"> <strong>11</strong>. Recommendations of the Examining Committee: Satisfactory/ Unsatisfactory </p>
<p><strong>12</strong>. Change(s) in the membership of the Advisory Committee, if any with reasons. NA .</p>
<table width="100%" border="1" cellspacing="0" cellpadding="5" style="border-collapse: collapse; border-color: #000;">
  <tr>
    <td>Original member</td>
    <td>New member</td>
    <td>Date of which change was <br />approved by DOE</td>
    <td>Reason for change</td>
  </tr>
 <tr>
   
    <td>&nbsp;</td>
    <td>&nbsp;</td>
    <td>&nbsp;</td>
    <td>&nbsp;</td>
  </tr>
</table>
<p style="text-align:center"><strong>Certificate</strong></p>
<p> <strong>13</strong>. It is hereby certified that:</p>
<p>[a] The examination has been conducted strictly in a accordance with the rules and procedures as laid down by   the university.</p>
<p> [b] The student has fulfilled all the graduation requirement prescribed by the university and he/she has   completed the programme of work prescribed for him/her by the advisory committee and approved by the DOE</p>
<p>[c] Advisory committee has been constituted strictly in accordance with rules.</p>
<p>[d] No change has been made in the advisory committee/ the above change have been made in the advisory   committee and these changes are strictly in accordance with rules.</p>
<table width="100%" border="0" cellspacing="0" cellpadding="5" style="border-collapse: collapse; border-color: #000;">
  <tr>
    <td>${ pgForm8Details?.Submittedby_HOD_date }</td>
    <td style="text-align:right;">${ pgForm8Details?.Approveby_DOE_date }</td>
  </tr>
  <tr>
    <td>Date of Approval By</td>
    <td style="text-align:right;">Date of Approval By</td>
  </tr>
  <tr>
    <td>Head of Deptt.</td>
    <td style="text-align:right;">Director of Education</td>
  </tr>
</table>
<p> [To be filled by the Registrar’s Office]</p>
<p> Certified that the above particulars have been checked from the record maintained in this office and found   correct. The above-named student has completed all the course requirements and is eligible for being declared   to have successfully completed the course and research requirements for the award of Master degree of this   <br /> university.</p>
<table width="100%" border="0" cellspacing="0" cellpadding="5" style="border-collapse: collapse; border-color: #000;">
  <tr>
    <td>Dealing Asstt.</td>
    <td>O. Supt. Exam</td>
    <td>Registrar</td>
  </tr>
</table>
</body>
</html>
`,
        fileName: `PG-Form8`,
        directory: 'Documents',
        base64: true,
      };

      let file = await RNHTMLtoPDF.convert( options );
      const pdfFilePath = file.filePath;
      const newFilePath =
        Platform.OS === 'ios'
          ? `${ RNFS.DocumentDirectoryPath }/PG-Form8_${ timestamp }.pdf`
          : `${ RNFS.DownloadDirectoryPath }/PG-Form8_${ timestamp }.pdf`;
      //@ts-ignore
      await RNFS.moveFile( pdfFilePath, newFilePath );
      hideLoader();
      if ( newFilePath ) {
        showAlert(
          'Download successfully!',
          'Student PG-Form8  download successfully in download folder.',
          'View',
          () => {
            requestToViewPDF( newFilePath );
          },
        );
      } else {
        showAlert(
          'Something went wrong!',
          'There is some issue in dowload Student PG-Form8 Please try again.',
          'Continue',
          () => hideAlert(),
        );
      }
    } catch ( error ) {
      console.log( 'Error in generate Student PG-Form8' + error );
    } finally {
      hideLoader();
    }
  }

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
      console.log( 'Error in opening PDF:', error );
      showAlert(
        'Something went wrong!',
        'There is some issue in view file Please check in your download folder.',
        'Continue',
        () => hideAlert(),
      );
    }
  };



  // Render function for each result item
  const renderPgForms = ( {
    item,
    index,
  }: {
    item: any;
    index: number;
  } ) => {
    return (
      <View style={ styles.textBodyContainer }>
        <View style={ styles.textBody }>
          <FloatingText
            value={ index + 1 }
            label={ 'S. No. ' }
            iconType={ 'MaterialCommunityIcons' }
            iconName={ 'book-education' }
          />
          <FloatingText
            value={ `PF-Forms ${ item?.PGForm }` }
            label={ `PF Forms` }
            iconType={ 'MaterialCommunityIcons' }
            iconName={ 'book-education' }
          />
        </View>
        {/* { item?.isVisible === true && ( */ }
        {/* <Button
          style={ styles.button }
          showIcon={ true }
          icon={ Images.ic_pdf }
          title="Download"
          onPress={ () => {
            handleDownload( item );
          } }
          showfileSize={ true }
          pdfFileSize={ '50 KB' }
        /> */}
        {/* ) } */ }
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
      <CustomHeader title="Pg Forms" onBack={ () => navigation.goBack() } />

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
            <Label text="Download Pg Forms" />
            <FlatList
              data={ pgFormsDetails }
              renderItem={ renderPgForms }
              keyExtractor={ ( item, index ) => `regPay-${ index }` }
              ListEmptyComponent={ <EmptyFlatList message='No Pg Forms Available' /> }
              scrollEnabled={ false }
            />
          </View>
        ) }
      </ScrollView>
    </ImageBackground>
  );
};

export default DownloadPgForms;
