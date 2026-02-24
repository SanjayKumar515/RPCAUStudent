import { ImageBackground, View } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { HomeStackProps } from '../../../../@types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Images } from '../../../../constant';
import { Button, CommonLoader, CustomDropdown, CustomHeader, CustomTextInput, Headline } from '../../../../components';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import styles from './addPastEducationDetails.styles';
import { showError, showSuccess } from '../../../../components/Flashmessge';
import { UserService } from '../../../../service';
import { formatDropdown } from '../../../../helpers/helpers';
import { UserData, UserDataContext } from '../../../../context/userDataContext';



type DropdownItem = {
    label: string;
    value: any;
    key: string;
};
type AddPastEducationDetailsScreenNavigationType = NativeStackNavigationProp<
    HomeStackProps,
    'AddPastEducationDetails'
>;

const AddPastEducationDetails = () => {
    const navigation = useNavigation<AddPastEducationDetailsScreenNavigationType>();
    const { userData } = useContext<UserData>( UserDataContext );
    const [ selectedPreviousEducation, setSelectedPreviousEducation ] = useState( '' );
    const [ educationOptions, setEducationOptions ] = useState<DropdownItem[]>( [] )
    const [ streamOptions, setStreamOptions ] = useState<DropdownItem[]>( [] )
    const [ universityOptions, setUniversityOptions ] = useState<DropdownItem[]>( [] )
    const [ passingYearOptions, setPassingYearOptions ] = useState<DropdownItem[]>( [] )
    const [ selectedStream, setSelectedStream ] = useState( '' );
    const [ selectedBoard, setSelectedBoard ] = useState( '' );
    const [ selectedYear, setSelectedYear ] = useState( '' );
    const [ selectedGradingSystem, setSelectedGradingSystem ] = useState( '' )
    const [ otherUniversity, setOtherUniversity ] = useState( '' );
    const [ cgpa, setCgpa ] = useState( '' );
    const [ maxMark, setMaxMark ] = useState( "" );
    const [ markObtain, setMarkObtain ] = useState( "" );
    const [ percentage, setPercentage ] = useState( "" );
    const { showLoader, hideLoader } = CommonLoader();
  

    useEffect( () => {
        fetchInitialDropdowns()
        if ( !selectedPreviousEducation ) return;
        getStreamDropDown()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ selectedPreviousEducation ] );

    const fetchInitialDropdowns = async () => {
        showLoader()

        try {
            const preEduPayload = {
                StoredProcedureName: 'ACD_PreviousExam_DDL',
                Parameters: {},
            };

            const universityPayload = {
                StoredProcedureName: "Pa_FillBoard_Mst",
                Parameters: {},
            };

            const passingYearPayload = {
                StoredProcedureName: "PA_Year_DDL_Examform",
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
                    "PreviousExam",
                    "Pk_PrevExamId"
                );

                setEducationOptions( updatedPreEdu );
            } else {
                showError( "Failed to load Previous Education" );
                setEducationOptions( [] );
            }
            // University Dropdown
            if ( universityResponse?.data?.Table ) {
                const updatedUniversity = formatDropdown(
                    universityResponse.data.Table,
                    "description",
                    "Pk_BoardId"
                );

                setUniversityOptions( updatedUniversity );
            } else {
                showError( "Failed to load University options" );
                setUniversityOptions( [] );
            }
            // Passing Year Dropdown
            if ( passingYearResponse?.data?.Table ) {
                const updatedPassingYear = formatDropdown(
                    passingYearResponse?.data?.Table,
                    "description",
                    "pk_yearID"
                );
                setPassingYearOptions( updatedPassingYear );
            } else {
                showError( "Failed to load passing year options" );
                setPassingYearOptions( [] );
            }
        } catch ( error ) {
            console.log( "Dropdown fetch error:", error );
            showError( "Something went wrong while loading dropdowns" );
            setEducationOptions( [] );
            setUniversityOptions( [] );
            setPassingYearOptions( [] )
        } finally {
            hideLoader()
        }
    };

    // STREAM API
    const getStreamDropDown = async () => {
        if ( !selectedPreviousEducation ) return;

        showLoader()

        try {
            const payload = {
                StoredProcedureName: 'PA_PrevExam_Stream_Mst_ddl',
                Parameters: { Fk_PrevExamId: selectedPreviousEducation },
            };

            const response = await UserService.commonApiEndpoint(
                JSON.stringify( payload )
            );

            if ( response?.data?.Table ) {
                const streamDropDown = response.data.Table;

                const updatedStream = formatDropdown(
                    streamDropDown,
                    "Description",
                    "Pk_PEStreamId"
                );

                setStreamOptions( updatedStream );
            } else {
                showError( "Something went wrong while loading stream data" );
                setStreamOptions( [] );
            }

        } catch ( error ) {
            console.log( "Stream API error:", error );
            showError( "Failed to load stream options" );
            setStreamOptions( [] );
        } finally {
            hideLoader();
        }
    };


    const gradingOptions = [
        { value: 'true', label: 'Yes' },
        { value: 'false', label: 'No' },
    ]
    const handleReset = () => {
        setSelectedPreviousEducation( '' );
        setSelectedStream( '' );
        setSelectedStream( '' );
        setSelectedBoard( '' );
        setSelectedYear( '' );
        setSelectedGradingSystem( '' );
        setOtherUniversity( '' );
        setCgpa( '' );
        setMaxMark( '' );
        setMarkObtain( '' );
        setPercentage( '' )
    }

    const validateFormFields = (): boolean => {
        if ( !selectedPreviousEducation ) {
            showError( "Please Select Previous Education" );
            return false;
        }
        if ( !selectedStream ) {
            showError( "Please Select Stream" );
            return false;
        }
        if ( !selectedBoard ) {
            showError( "Please Select University/Board" );
            return false;
        }
        if ( !selectedYear ) {
            showError( "Please Select Passing Year" );
            return false;
        }
        if ( !selectedGradingSystem ) {
            showError( "Please Select Grading System" );
            return false;
        }

        const isGrade = selectedGradingSystem === "true";
        if ( isGrade ) {
            if ( !cgpa ) {
                showError( "Please Enter CGPA" );
                return false;
            }
        } else {
            if ( !maxMark ) {
                showError( "Please Enter Maximum Marks" );
                return false;
            }
            if ( !markObtain ) {
                showError( "Please Enter Marks Obtained" );
                return false;
            }
            if ( !percentage ) {
                showError( "Please Enter Percentage" );
                return false;
            }
        }
        return true;
    };

    const handleSubmit = async () => {
        try {
            showLoader()
            if ( !validateFormFields() ) {
                hideLoader();
                return;
            }

            const boardName =
                universityOptions.find( x => x.value === selectedBoard )?.label || "";
            const xmlData = {
                Pk_PrevExamId: selectedPreviousEducation,
                Pk_PEStreamId: selectedStream,
                pk_yearID: selectedYear,
                Pk_BoardId: selectedBoard,
                univboard: boardName,
                isgradeid: selectedGradingSystem === "true" ? "Yes" : "No",
                pk_cgpaid: cgpa,
                maxmmarks: maxMark,
                marks: markObtain,
                Marks_Per: percentage,
                pk_exstuid: userData?.pk_stuid || userData?.user?.pk_stuid,
            };
            const payload = {
                StoredProcedureName: "ExamForm_EducationDtl_Ins_New_",
                Parameters: {
                    xmlDoc: {
                        Data: JSON.stringify( xmlData ),
                        CollectionName: "ACD_Student_Education_Dtl"
                    }
                }
            };
            const response = await UserService.commonApiEndpoint(
                JSON.stringify( payload )
            );

            if ( response.data.Table ) {
                handleReset()
                showSuccess( "Education is added successfully!" )
                navigation.goBack()
            } else {
                showError( "Something went wrong!" )
            }
        } catch ( error ) {
            console.log( "This is error", error );

        } finally {
            hideLoader()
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
                enableOnAndroid={ true }
                enableAutomaticScroll={ true }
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
                            placeholder={ "Select Previous Education" }
                            dropDownLabel="Previous Education"
                            isTypeLabel={ true }
                            isRequired={ true }
                            width={ wp( 85 ) }
                            borderColor='#cecece'
                            dropDownLabelStyle={ styles.labelStyle }
                        />

                        <CustomDropdown
                            label="Stream"
                            value={ selectedStream }
                            items={ streamOptions }
                            setValue={ setSelectedStream }
                            placeholder={ "Select Stream" }
                            dropDownLabel="Stream"
                            isTypeLabel={ true }
                            isRequired={ true }
                            width={ wp( 85 ) }
                            borderColor='#cecece'
                            dropDownLabelStyle={ styles.labelStyle }
                            isEnabled={ !!selectedPreviousEducation }

                        />

                        <CustomDropdown
                            label="University/Board"
                            value={ selectedBoard }
                            items={ universityOptions }
                            setValue={ setSelectedBoard }
                            placeholder={ "Select University/Board" }
                            dropDownLabel="University/Board (विश्वविद्यालय / बोर्ड)*"
                            isTypeLabel={ true }
                            isRequired={ true }
                            width={ wp( 85 ) }
                            borderColor='#cecece'
                            dropDownLabelStyle={ styles.labelStyle }
                        />

                        <CustomTextInput
                            label="Other University/Board (अन्य विश्वविद्यालय / बोर्ड)"
                            placeholder="Enter 0ther University/Board"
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
                            placeholder={ "Select Grading System" }
                            dropDownLabel="Is Grading System (ग्रेडिंग सिस्टम है)*"
                            isTypeLabel={ true }
                            isRequired={ true }
                            width={ wp( 85 ) }
                            borderColor='#cecece'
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
                            editable={ selectedGradingSystem === "true" ? true : false }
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
                            editable={ selectedGradingSystem === "true" ? false : true }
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
                            editable={ selectedGradingSystem === "true" ? false : true }
                        />



                        <CustomDropdown
                            value={ selectedYear }
                            items={ passingYearOptions }
                            setValue={ setSelectedYear }
                            placeholder={ "Select Passing Year" }
                            dropDownLabel="Passing Year(उत्तीर्ण वर्ष)*"
                            isTypeLabel={ true }
                            isRequired={ true }
                            width={ wp( 85 ) }
                            borderColor='#cecece'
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
                            editable={ selectedGradingSystem === "true" ? false : true }
                        />

                    </View>
                </View>

            </KeyboardAwareScrollView>


            <Button onPress={ handleSubmit } title={ "Add Marks Details" } buttonWidth={ wp( 92 ) } style={ { marginBottom: hp( 2 ) } } />

        </ImageBackground>
    )
}

export default AddPastEducationDetails