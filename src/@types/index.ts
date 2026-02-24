export type AuthStackProps = {
  Onboarding: undefined;
  Signin: undefined;
  ForgotPassword: undefined;
};

export type HomeStackProps = {
  DrawerNavigator: undefined;
  Dashboard: undefined;
  Profile: undefined;
  ProfileDetails: undefined;
  currentSessionDetails: undefined;
  AcademicDetails: undefined;
  BasicDetails: undefined;
  BankDetails: undefined;
  CertificateDetails: undefined;
  ChangePassword: undefined;
  DownloadResult: undefined;
  DownloadForms: undefined;
  DownloadRegForms: undefined;
  DownloadRegPayFormsReceipt: undefined;
  DownloadRegCard: undefined;
  DownloadPgForms: undefined;
  DownloadFeeDetails: undefined;
  DownloadFeeReceipt: undefined;
  AttendanceDetails: { item: any };
  SemesterAttendanceDetails: { item: any };
  FeeDetails: any;
  SubjectDetails: undefined;
  UpdatePersonalInfo: undefined;
  BankDetailsUpdate: { item: any; bankDetailsDropdown: any };

  PastEducationDetails: undefined;
  AddPastEducationDetails: { item: any };
  EditPastEducationDetails: { item: any };

  UploadDocs: undefined;

  CourseProgram: { item: any };

  PreviousDegreeCourseDetail: undefined;
  ListPreviousDegreeCourseDetail: undefined;

  Departments: { item: any };
  MinorPapers: { item: any };
  SupportingPapers: { item: any };
  PgPapers: { item: any };
  LanguagePapers: undefined;

  LocalWeather: undefined;
  NoticeBoard: undefined;
  PollResult: undefined;
  ViewGrievance: undefined;
};
