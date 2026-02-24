import React, { FC } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeStackProps } from '../@types';
import {
  Home,
  Profile,
  ProfileDetails,
  currentSessionDetails,
  AcademicDetails,
  BasicDetails,
  CertificateDetails,
  BankDetails,
  ChangePassword,
  DownloadForms,
  DownloadRegPayReceipt,
  DownloadRegCard,
  DownloadFeeDetails,
  DownloadPgForms,
  DownloadRegForms,
  AttendanceDetails,
  DownloadResult,
  UploadDocs,
  FeeDetails,
  SubjectDetails,
  UpdatePersonalInfo,
  BankDetailsUpdate,
  SemesterAttendanceDetails,
  CourseProgram,
  Departments,
  MinorPapers,
  SupportingPapers,
  PgPapers,
  LanguagePapers,
  LocalWeather,
  NoticeBoard,
  PollResult,
  ViewGrievance,
  ListPreviousDegreeCourseDetail,
  EditPastEducationDetails,
  AddPastEducationDetails,
} from '../screens/index';
import DrawerNavigator from './drawerStackNavigator';

const HomeStackNavigator: FC = () => {

  const HomeStack = createNativeStackNavigator<HomeStackProps>();

  return (
    <HomeStack.Navigator screenOptions={ { headerShown: false } }>
      <HomeStack.Screen
        name="DrawerNavigator"
        component={ DrawerNavigator }
        options={ { headerShown: false } }
      />
      <HomeStack.Screen name="Dashboard" component={ Home } />
      <HomeStack.Screen name="Profile" component={ Profile } />
      <HomeStack.Screen name="ProfileDetails" component={ ProfileDetails } />
      <HomeStack.Screen
        name="currentSessionDetails"
        component={ currentSessionDetails }
      />
      <HomeStack.Screen name="BasicDetails" component={ BasicDetails } />
      <HomeStack.Screen name="DownloadResult" component={ DownloadResult } />
      <HomeStack.Screen name="AcademicDetails" component={ AcademicDetails } />
      <HomeStack.Screen
        name="CertificateDetails"
        component={ CertificateDetails }
      />
      <HomeStack.Screen name="UploadDocs" component={ UploadDocs } />
      <HomeStack.Screen name="BankDetails" component={ BankDetails } />
      <HomeStack.Screen name="ChangePassword" component={ ChangePassword } />
      <HomeStack.Screen name="DownloadForms" component={ DownloadForms } />
      <HomeStack.Screen
        name="DownloadRegPayFormsReceipt"
        component={ DownloadRegPayReceipt }
      />
      <HomeStack.Screen name="DownloadRegCard" component={ DownloadRegCard } />
      <HomeStack.Screen
        name="DownloadFeeDetails"
        component={ DownloadFeeDetails }
      />
      <HomeStack.Screen name="DownloadPgForms" component={ DownloadPgForms } />
      <HomeStack.Screen name="DownloadRegForms" component={ DownloadRegForms } />
      <HomeStack.Screen
        name="AttendanceDetails"
        component={ AttendanceDetails }
      />
      <HomeStack.Screen
        name="SemesterAttendanceDetails"
        component={ SemesterAttendanceDetails }
      />
      <HomeStack.Screen name="FeeDetails" component={ FeeDetails } />
      <HomeStack.Screen name="SubjectDetails" component={ SubjectDetails } />
      <HomeStack.Screen
        name="UpdatePersonalInfo"
        component={ UpdatePersonalInfo }
      />
      <HomeStack.Screen
        name="BankDetailsUpdate"
        component={ BankDetailsUpdate }
      />
      <HomeStack.Screen name="CourseProgram" component={ CourseProgram } />
      <HomeStack.Screen name="Departments" component={ Departments } />
      <HomeStack.Screen name="MinorPapers" component={ MinorPapers } />
      <HomeStack.Screen name="SupportingPapers" component={ SupportingPapers } />
      <HomeStack.Screen name="PgPapers" component={ PgPapers } />
      <HomeStack.Screen name="LanguagePapers" component={ LanguagePapers } />
      <HomeStack.Screen name="LocalWeather" component={ LocalWeather } />
      <HomeStack.Screen name="NoticeBoard" component={ NoticeBoard } />
      <HomeStack.Screen name="PollResult" component={ PollResult } />
      <HomeStack.Screen name="ViewGrievance" component={ ViewGrievance } />
      <HomeStack.Screen name="ListPreviousDegreeCourseDetail" component={ ListPreviousDegreeCourseDetail } />
      <HomeStack.Screen name="EditPastEducationDetails" component={ EditPastEducationDetails } />
      <HomeStack.Screen name="AddPastEducationDetails" component={ AddPastEducationDetails } />
    </HomeStack.Navigator>
  );
};

export default HomeStackNavigator;
