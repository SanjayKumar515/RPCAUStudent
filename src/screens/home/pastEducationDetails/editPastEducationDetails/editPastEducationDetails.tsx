import { ImageBackground, View } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { HomeStackProps } from '../../../../@types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Images } from '../../../../constant';
import {
    Button,
    CommonLoader,
    CustomDropdown,
    CustomHeader,
    CustomTextInput,
    Headline,
} from '../../../../components';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import styles from './editPastEducationDetails.styles';
import { showError, showSuccess } from '../../../../components/Flashmessge';
import { UserService } from '../../../../service';
import { formatDropdown } from '../../../../helpers/helpers';
import { UserData, UserDataContext } from '../../../../context/userDataContext';

type RouteParams = {
    item?: any;
};

type DropdownItem = {
    label: string;
    value: any;
    key: string;
};

type EditPastEducationDetailsScreenNavigationType = NativeStackNavigationProp<
    HomeStackProps,
    'EditPastEducationDetails'
>;

const EditPastEducationDetails = () => {
    const navigation = useNavigation<EditPastEducationDetailsScreenNavigationType>();
    const { userData } = useContext<UserData>( UserDataContext );
    const [ pastEduData, setPastEduData ] = useState<any>( {} );
    const [ selectedPreviousEducation, setSelectedPreviousEducation ] = useState( '' );
    const [ educationOptions, setEducationOptions ] = useState<DropdownItem[]>( [] );
    const [ streamOptions, setStreamOptions ] = useState<DropdownItem[]>( [] );
    const [ universityOptions, setUniversityOptions ] = useState<DropdownItem[]>( [] );
    const [ passingYearOptions, setPassingYearOptions ] = useState<DropdownItem[]>( [] );
    const [ selectedStream, setSelectedStream ] = useState( '' );
    const [ selectedBoard, setSelectedBoard ] = useState( '' );
    const [ selectedYear, setSelectedYear ] = useState( '' );
    const [ selectedGradingSystem, setSelectedGradingSystem ] = useState( '' );
    const [ otherUniversity, setOtherUniversity ] = useState( '' );
    const [ cgpa, setCgpa ] = useState( '' );
    const [ maxMark, setMaxMark ] = useState( '' );
    const [ markObtain, setMarkObtain ] = useState( '' );
    const [ percentage, setPercentage ] = useState( '' );
    const { showLoader, hideLoader } = CommonLoader();
    const route = useRoute();
    const params = route.params as RouteParams;
    const eduRouteDetails = params?.item;

    useEffect( () => {
        fetchInitialDropdowns();
        if ( !selectedPreviousEducation ) return;
        getStreamDropDown();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ selectedPreviousEducation, pastEduData ] );

    const fetchInitialDropdowns = async () => {
        showLoader();
        try {
            const preEduPayload = {
                StoredProcedureName: 'ACD_PreviousExam_DDL',
                Parameters: {},
            };

            const universityPayload = {
                StoredProcedureName: 'Pa_FillBoard_Mst',
                Parameters: {},
            };

            const passingYearPayload = {
                StoredProcedureName: 'PA_Year_DDL_Examform',
                Parameters: {},
            };

            const [ preEduResponse, universityResponse, passingYearResponse ] = await Promise.all( [
                UserService.commonApiEndpoint( JSON.stringify( preEduPayload ) ),
                UserService.commonApiEndpoint( JSON.stringify( universityPayload ) ),
                UserService.commonApiEndpoint( JSON.stringify( passingYearPayload ) ),
            ] );

            // Previous Education
            if ( preEduResponse?.data?.Table ) {
                const updatedPreEdu = formatDropdown(
                    preEduResponse.data.Table,
                    'PreviousExam',
                    'Pk_PrevExamId'
                );

                setEducationOptions( updatedPreEdu );
                if ( pastEduData?.Pk_PrevExamId ) {
                    const matchEdu: any = updatedPreEdu.find(
                        x => x.value === pastEduData?.Pk_PrevExamId
                    );
                    setSelectedPreviousEducation( matchEdu?.value );
                }
            } else {
                showError( 'Failed to load Previous Education' );
                setEducationOptions( [] );
            }

            // University Dropdown
            if ( universityResponse?.data?.Table ) {
                const updatedUniversity = formatDropdown(
                    universityResponse.data.Table,
                    'description',
                    'Pk_BoardId'
                );
                setUniversityOptions( updatedUniversity );
                if ( pastEduData?.Pk_BoardId ) {
                    const matchBoard: any = updatedUniversity.find( x => x.value === pastEduData?.Pk_BoardId );
                    setSelectedBoard( matchBoard?.value )
                }

            } else {
                showError( 'Failed to load University options' );
                setUniversityOptions( [] );
            }

            // Passing Year Dropdown
            if ( passingYearResponse?.data?.Table ) {
                const updatedPassingYear = formatDropdown(
                    passingYearResponse.data.Table,
                    'description',
                    'pk_yearID'
                );
                setPassingYearOptions( updatedPassingYear );
                if ( pastEduData?.pk_yearID ) {
                    const matchYear: any = updatedPassingYear.find( x => x.value === pastEduData?.pk_yearID );
                    setSelectedYear( matchYear?.value )
                }

            } else {
                showError( 'Failed to load passing year options' );
                setPassingYearOptions( [] );
            }
        } catch ( error ) {
            console.log( 'Dropdown fetch error:', error );
            showError( 'Something went wrong while loading dropdowns' );
        } finally {
            hideLoader();
        }
    };

    const getStreamDropDown = async () => {
        if ( !selectedPreviousEducation ) return;

        showLoader();
        try {
            const payload = {
                StoredProcedureName: 'PA_PrevExam_Stream_Mst_ddl',
                Parameters: { Fk_PrevExamId: selectedPreviousEducation },
            };

            const response = await UserService.commonApiEndpoint( JSON.stringify( payload ) );

            if ( response?.data?.Table ) {
                const updatedStream = formatDropdown(
                    response.data.Table,
                    'Description',
                    'Pk_PEStreamId'
                );
                setStreamOptions( updatedStream );
                if ( pastEduData?.Pk_PEStreamId ) {
                    const matchStream: any = updatedStream.find( x => x.value === pastEduData?.Pk_PEStreamId );
                    setSelectedStream( matchStream?.value )
                }

            } else {
                showError( 'Something went wrong while loading stream data' );
                setStreamOptions( [] );
            }
        } catch ( error ) {
            console.log( 'Stream API error:', error );
            showError( 'Failed to load stream options' );
        } finally {
            hideLoader();
        }
    };

    const gradingOptions = [
        { value: '1', label: 'Yes' },
        { value: '0', label: 'No' },
    ];
    useEffect( () => {
        if ( !pastEduData ) return;
        const matchedGrading = gradingOptions.find(
            x => x.value === pastEduData?.isgradeid
        );
        setSelectedGradingSystem( matchedGrading?.value ?? '' );
        setCgpa( pastEduData?.pk_cgpaid )
        setMaxMark( pastEduData?.maxmmarks )
        setMarkObtain( pastEduData?.marks )
        setPercentage( pastEduData?.Marks_Per )
        if ( !selectedBoard ) {
            setOtherUniversity( pastEduData?.univboard )
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ pastEduData ] );
   
    const handleReset = () => {
        setSelectedPreviousEducation( '' );
        setSelectedStream( '' );
        setSelectedBoard( '' );
        setSelectedYear( '' );
        setSelectedGradingSystem( '' );
        setOtherUniversity( '' );
        setCgpa( '' );
        setMaxMark( '' );
        setMarkObtain( '' );
        setPercentage( '' );
    };

    const validateFormFields = (): boolean => {
        if ( !selectedPreviousEducation ) {
            showError( 'Please Select Previous Education' );
            return false;
        }
        if ( !selectedStream ) {
            showError( 'Please Select Stream' );
            return false;
        }
        if ( !selectedBoard ) {
            showError( 'Please Select University/Board' );
            return false;
        }
        if ( !selectedYear ) {
            showError( 'Please Select Passing Year' );
            return false;
        }
        if ( !selectedGradingSystem ) {
            showError( 'Please Select Grading System' );
            return false;
        }

        const isGrade = selectedGradingSystem === '1';

        if ( isGrade ) {
            if ( !cgpa ) {
                showError( 'Please Enter CGPA' );
                return false;
            }
        } else {
            if ( !maxMark ) {
                showError( 'Please Enter Maximum Marks' );
                return false;
            }
            if ( !markObtain ) {
                showError( 'Please Enter Marks Obtained' );
                return false;
            }
            if ( !percentage ) {
                showError( 'Please Enter Percentage' );
                return false;
            }
        }

        return true;
    };

    const handleSubmit = async () => {
        try {
            showLoader();

            if ( !validateFormFields() ) {
                hideLoader();
                return;
            }

            const boardName =
                universityOptions.find( x => x.value === selectedBoard )?.label ||
                universityOptions.find( x => x.value === pastEduData?.Pk_BoardId )?.label;

            const xmlData = {
                Pk_PrevExamId: selectedPreviousEducation ?? pastEduData?.Pk_PrevExamId,
                Pk_PEStreamId: selectedStream ?? pastEduData?.Pk_PEStreamId,
                pk_yearID: selectedYear ?? pastEduData?.pk_yearID,
                Pk_BoardId: selectedBoard ?? pastEduData?.Pk_BoardId,
                univboard: boardName,
                isgradeid:
                    selectedGradingSystem !== undefined
                        ? selectedGradingSystem === '1'
                            ? 'Yes'
                            : 'No'
                        : pastEduData?.isgradeid,
                pk_cgpaid: cgpa ?? pastEduData?.pk_cgpaid,
                maxmmarks: maxMark ?? pastEduData?.maxmmarks,
                marks: markObtain ?? pastEduData?.marks,
                Marks_Per: percentage ?? pastEduData?.Marks_Per,
                fk_exstuId: userData?.pk_stuid ?? userData?.user?.pk_stuid,
            };


            const payload = {
                StoredProcedureName: 'ExamForm_EducationDtl_Update',
                Parameters: {
                    xmlDoc: {
                        Data: JSON.stringify( xmlData ),
                        CollectionName: 'ACD_Student_Education_Dtl',
                    },
                },
            };
            const response = await UserService.commonApiEndpoint( JSON.stringify( payload ) );
            if ( response.data.Table[ 0 ].Msg === "SUCCESS" ) {
                handleReset();
                showSuccess( 'Education is updated successfully!' );
                navigation.goBack();
            } else {
                showError( 'Something went wrong!' );
            }
        } catch ( error ) {
            console.log( 'Submit Error:', error );
        } finally {
            hideLoader();
        }
    };

    useEffect( () => {
        getEditEducationDetails();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [] );

    const getEditEducationDetails = async () => {
        showLoader();
        try {
            const payload = {
                StoredProcedureName: 'ExamForm_EducationDetails_Edit',
                Parameters: {
                    fk_exstuId: eduRouteDetails?.fk_stuid,
                    Pk_PrevExamId: eduRouteDetails?.Pk_PrevExamId,
                },
            };

            const response = await UserService.commonApiEndpoint( payload );

            if ( response?.data ) {
                setPastEduData( response.data.Table[ 0 ] );
            } else {
                showError( 'Something went wrong while loading data' );
            }
        } catch ( error ) {
            console.log( 'Load Edit Data Error:', error );
            showError( 'Failed to load stream options' );
        } finally {
            hideLoader();
        }
    };

    return (
        <ImageBackground
            source={ Images.img_dashboardBackground }
            style={ { flex: 1 } }
            resizeMode="cover"
        >
            <CustomHeader title="Past Education Details" onBack={ () => navigation.goBack() } />

            <KeyboardAwareScrollView
                showsVerticalScrollIndicator={ false }
                enableOnAndroid
                enableAutomaticScroll
                extraHeight={ hp( 2 ) }
                extraScrollHeight={ hp( 7 ) }
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={ { paddingBottom: hp( 2 ), flexGrow: 1 } }
            >
                <View style={ styles.mainContainer }>
                    <Headline title="Education Details" icon={ Images.ic_edit } />

                    <View style={ { marginTop: hp( 1 ) } }>
                        <CustomDropdown
                            label="Previous Education"
                            value={ selectedPreviousEducation }
                            items={ educationOptions }
                            setValue={ setSelectedPreviousEducation }
                            placeholder={ 'Select Previous Education' }
                            dropDownLabel="Previous Education"
                            isTypeLabel
                            isRequired
                            width={ wp( 85 ) }
                            borderColor="#cecece"
                            dropDownLabelStyle={ styles.labelStyle }
                        />

                        <CustomDropdown
                            label="Stream"
                            value={ selectedStream }
                            items={ streamOptions }
                            setValue={ setSelectedStream }
                            placeholder={ 'Select Stream' }
                            dropDownLabel="Stream"
                            isTypeLabel
                            isRequired
                            width={ wp( 85 ) }
                            borderColor="#cecece"
                            dropDownLabelStyle={ styles.labelStyle }
                            isEnabled={ !!selectedPreviousEducation }
                        />

                        <CustomDropdown
                            label="University/Board"
                            value={ selectedBoard }
                            items={ universityOptions }
                            setValue={ setSelectedBoard }
                            placeholder={ 'Select University/Board' }
                            dropDownLabel="University/Board (विश्वविद्यालय / बोर्ड)*"
                            isTypeLabel
                            isRequired
                            width={ wp( 85 ) }
                            borderColor="#cecece"
                            dropDownLabelStyle={ styles.labelStyle }
                            isEnabled={ !otherUniversity }
                        />

                        <CustomTextInput
                            label="Other University/Board (अन्य विश्वविद्यालय / बोर्ड)"
                            placeholder="Enter Other University/Board"
                            value={ otherUniversity }
                            onChangeText={ setOtherUniversity }
                            placeholderTextColor="#000"
                            inputStyle={ styles.input }
                            labelStyle={ styles.labelStyle }
                            style={ styles.textInputContainer }
                            borderWidth={ 0 }
                            editable={ !selectedBoard }
                        />

                        <CustomDropdown
                            label="Is Grading System"
                            value={ selectedGradingSystem }
                            items={ gradingOptions }
                            setValue={ setSelectedGradingSystem }
                            placeholder={ 'Select Grading System' }
                            dropDownLabel="Is Grading System (ग्रेडिंग सिस्टम है)*"
                            isTypeLabel
                            isRequired
                            width={ wp( 85 ) }
                            borderColor="#cecece"
                            dropDownLabelStyle={ styles.labelStyle }
                        />

                        <CustomTextInput
                            label="CGPA(सी.जी.पी.ए.)"
                            placeholder="Enter CGPA"
                            value={ cgpa }
                            onChangeText={ setCgpa }
                            placeholderTextColor="#000"
                            inputStyle={ styles.input }
                            labelStyle={ styles.labelStyle }
                            style={ styles.textInputContainer }
                            borderWidth={ 0 }
                            editable={ selectedGradingSystem === '1' }
                        />

                        <CustomTextInput
                            label="Maximum Marks(अधिकतम अंक)"
                            placeholder="Enter Maximum Marks"
                            value={ maxMark }
                            onChangeText={ setMaxMark }
                            placeholderTextColor="#000"
                            inputStyle={ styles.input }
                            labelStyle={ styles.labelStyle }
                            style={ styles.textInputContainer }
                            borderWidth={ 0 }
                            editable={ selectedGradingSystem !== '1' }
                        />

                        <CustomTextInput
                            label="Marks Obtained(प्राप्तांक)"
                            placeholder="Enter Marks Obtained"
                            value={ markObtain }
                            onChangeText={ setMarkObtain }
                            placeholderTextColor="#000"
                            inputStyle={ styles.input }
                            labelStyle={ styles.labelStyle }
                            style={ styles.textInputContainer }
                            borderWidth={ 0 }
                            editable={ selectedGradingSystem !== '1' }
                        />

                        <CustomDropdown
                            value={ selectedYear }
                            items={ passingYearOptions }
                            setValue={ setSelectedYear }
                            placeholder={ 'Select Passing Year' }
                            dropDownLabel="Passing Year(उत्तीर्ण वर्ष)*"
                            isTypeLabel
                            isRequired
                            width={ wp( 85 ) }
                            borderColor="#cecece"
                            dropDownLabelStyle={ styles.labelStyle }
                        />

                        <CustomTextInput
                            label="Percentage(प्रतिशत)"
                            placeholder="Enter Percentage"
                            value={ percentage }
                            onChangeText={ setPercentage }
                            placeholderTextColor="#000"
                            inputStyle={ styles.input }
                            labelStyle={ styles.labelStyle }
                            style={ styles.textInputContainer }
                            borderWidth={ 0 }
                            editable={ selectedGradingSystem !== '1' }
                        />
                    </View>
                </View>
            </KeyboardAwareScrollView>

            <Button
                onPress={ handleSubmit }
                title={ 'Update' }
                buttonWidth={ wp( 92 ) }
                style={ { marginBottom: hp( 2 ) } }
            />
        </ImageBackground>
    );
};

export default EditPastEducationDetails;
