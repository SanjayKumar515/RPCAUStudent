
import {
    ImageBackground,
} from 'react-native';
import React from 'react';
import { CustomHeader } from '../../../../components'
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Images } from '../../../../constant';



type ProfileDetailsScreenNavigationType = NativeStackNavigationProp<
    HomeStackProps,
    'ProfileDetails'
>;
const ProfileDetails = () => {
    const navigation = useNavigation<ProfileDetailsScreenNavigationType>();

    //   const [majorPaper, setMajorPaper] = useState<any>([]);
    //   const [supportingPaper, setSupportingPaper] = useState<any>([]);
    //   const [minorPaper, setMinorPaper] = useState<any>([]);
    //   const [selectedCourses, setSelectedCourses] = useState<any[]>([]);

    //   useEffect(() => {
    //     loadPapers();
    //   }, []);

    //   useEffect(() => {
    //     if (majorPaper?.Table) {
    //       const preSelected = majorPaper.Table.filter((c: any) => c.IsChkEnable);
    //       setSelectedCourses(preSelected);
    //     }
    //   }, [majorPaper]);

    //   // ✅ toggle selection
    //   const handleCheck = (checked: boolean, item: any) => {
    //     if (checked) {
    //       setSelectedCourses(prev => [...prev, item]);
    //     } else {
    //       setSelectedCourses(prev => prev.filter(c => c.code !== item.code));
    //     }
    //   };

    //   const loadPapers = async () => {
    //     try {
    //       showLoader();
    //       const [majorRes, supportRes, minorRes] = await Promise.all([
    //         getMajorPaper(),
    //         getSupportingPaper(),
    //         getMinorPaper(),
    //       ]);
    //       if (!majorRes?.data?.Table)
    //         showAlert(
    //           'No Data Found',
    //           'There is no major paper available for this student.',
    //           'Continue',
    //           () => hideAlert(),
    //         );
    //       if (!supportRes?.data?.Table)
    //         showAlert(
    //           'No Data Found',
    //           'There is no supporting paper available for this student.',
    //           'Continue',
    //           () => hideAlert(),
    //         );

    //       if (!minorRes?.data?.Table)
    //         showAlert(
    //           'No Data Found',
    //           'There is no minor paper available for this student.',
    //           'Continue',
    //           () => hideAlert(),
    //         );

    //       setMajorPaper(majorRes.data);
    //       setSupportingPaper(supportRes.data);
    //       setMinorPaper(minorRes.data);
    //       hideLoader();
    //     } catch (err) {
    //       console.error('Failed to load papers:', err);
    //       hideLoader();
    //       showAlert('No Data Found', 'Something went wrong.', 'Continue', () =>
    //         hideAlert(),
    //       );
    //     }
    //   };

    //   const getMajorPaper = async () => {
    //     const payload = {
    //       StoredProcedureName: 'ACD_Course_Mst_SSP_Dtl',
    //       Parameters: {
    //         fk_sid: userData?.pk_stuid || userData?.user?.pk_stuid,
    //       },
    //     };
    //     const majorPaper = await UserService.commonApiEndpoint(payload);
    //     return majorPaper;
    //   };

    //   const getSupportingPaper = async () => {
    //     const payload = {
    //       StoredProcedureName: 'ACD_Course_Mst_SupPaper',
    //       Parameters: {
    //         fk_sid: userData?.pk_stuid || userData?.user?.pk_stuid,
    //       },
    //     };
    //     const supportingPaper = await UserService.commonApiEndpoint(payload);
    //     return supportingPaper;
    //   };

    //   const getMinorPaper = async () => {
    //     const payload = {
    //       StoredProcedureName: 'ACD_Course_Mst_MinorPaper',
    //       Parameters: {
    //         fk_sid: userData?.pk_stuid || userData?.user?.pk_stuid,
    //       },
    //     };
    //     const minorPaperList = await UserService.commonApiEndpoint(payload);
    //     return minorPaperList;
    //   };

    return (

        <ImageBackground
            source={ Images.img_dashboardBackground }
            style={ { flex: 1 } }
            resizeMode="cover"
        >
            <CustomHeader
                title="Profile Details"
                onBack={ () => navigation.goBack() }

            />

        </ImageBackground>

    )
}

export default ProfileDetails