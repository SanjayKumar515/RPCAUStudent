import { ImageBackground, Keyboard, View, TouchableWithoutFeedback } from 'react-native'
import React, { useContext, useState } from 'react'
import { HomeStackProps } from '../../../../@types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Button, CommonLoader, CustomDropdown, CustomHeader, CustomTextInput, Headline } from '../../../../components';
import { Images } from '../../../../constant';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,

} from 'react-native-responsive-screen';
import styles from './listPreviousDegreeCourseDetail.styles';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { showError, showSuccess } from '../../../../components/Flashmessge';
import { UserData, UserDataContext } from '../../../../context/userDataContext';
import { UserService } from '../../../../service';


type EditPreviousDegreeCourseDetailScreenNavigationType = NativeStackNavigationProp<
    HomeStackProps,
    'ListPreviousDegreeCourseDetail'
>;

const ListPreviousDegreeCourseDetail = () => {
    const navigation = useNavigation<EditPreviousDegreeCourseDetailScreenNavigationType>();
    const { userData } = useContext<UserData>( UserDataContext );

    const [ selectedGroup, setSelectedGroup ] = useState( '' );
    const [ courseNo, setCourseNo ] = useState( '' );
    const [ courseTaken, setCourseTaken ] = useState( '' );
    const [ credit, setCredit ] = useState( '' );
    const [ gradePoint, setGradePoint ] = useState( '' );
    const { showLoader, hideLoader } = CommonLoader();



    const subjectGroupOptions = [
        { value: 'MJ', label: 'Major' },
        { value: 'MI', label: 'Minor' },

    ];


    const handleSubmit = async () => {
        try {
            if ( !selectedGroup ) {
                showError( "Please select Previous Education" );
                return;
            }

            if ( !courseNo ) {
                showError( "Please enter Course No" );
                return;
            }

            if ( !courseTaken ) {
                showError( "Please enter Course Taken" );
                return;
            }

            if ( !credit ) {
                showError( "Please enter Credit" );
                return;
            }

            if ( !gradePoint ) {
                showError( "Please enter Grade Point" );
                return;
            }

            showLoader()

            const dataObject = {
                pk_stuid: userData?.user?.pk_stuid || userData?.pk_stuid,
                group: selectedGroup,
                courseno: courseNo,
                coursename: courseTaken,
                credits: credit,
                gradepoint: gradePoint
            };
            const payload = {
                StoredProcedureName: "ACD_Student_UG_SubjectCourse_Dtl_Ins",
                Parameters: {
                    "xmlDoc": {
                        "Data": JSON.stringify( dataObject ),
                        "CollectionName": "ACD_Student_UG_SubjectCourse_Dtl"
                    }
                }
            };

            const response = await UserService.commonApiEndpoint(
                JSON.stringify( payload )
            );
            if ( response?.data?.Table ) {
                showSuccess( "Course is added successfully !" )
                handleReset();
                navigation.navigate( "PreviousDegreeCourseDetail" );
            } else {
                showError( "Something went wrong !" )
            }
        } catch ( error ) {
            console.log( "This is error", error );

        } finally {
            hideLoader()

        }
    };

    const handleReset = () => {
        setSelectedGroup( '' );
        setCourseNo( '' );
        setCourseTaken( '' );
        setCredit( '' );
        setGradePoint( '' );
    }


    return (
        <ImageBackground
            source={ Images.img_dashboardBackground }
            style={ { flex: 1 } }
            resizeMode="cover"
        >

            <CustomHeader title="Previous Degree Course Detail" onBack={ () => navigation.goBack() } />
            <TouchableWithoutFeedback onPress={ Keyboard.dismiss }>
                <KeyboardAwareScrollView
                    showsVerticalScrollIndicator={ false }
                    enableOnAndroid={ true }
                    enableAutomaticScroll={ true }
                    extraHeight={ hp( 2 ) }
                    extraScrollHeight={ hp( 6 ) }
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={ { paddingBottom: hp( 2 ), flexGrow: 1 } }
                >



                    <View style={ styles.mainContainer }>
                        <Headline title="Course Details" icon={ Images.ic_edit } />
                        <View style={ { marginTop: hp( 1 ) } }>


                            <CustomDropdown
                                label="Select Group"
                                value={ selectedGroup }
                                items={ subjectGroupOptions }
                                setValue={ setSelectedGroup }
                                placeholder={ "Select Group" }
                                dropDownLabel="Select Group"
                                isTypeLabel={ true }
                                isRequired={ true }
                                width={ wp( 85 ) }
                                borderColor='#cecece'
                                dropDownLabelStyle={ styles.labelStyle }
                            />
                            <CustomTextInput
                                label="Course No* ."
                                placeholder="Enter Course No."
                                value={ courseNo }
                                onChangeText={ setCourseNo }
                                placeholderTextColor="#000"
                                inputStyle={ styles.input }
                                labelStyle={ styles.labelStyle }
                                style={ styles.textInputContainer }
                                borderWidth={ 0 }

                            />
                            <CustomTextInput
                                label="Course/Subject Taken*"
                                placeholder="Enter Course/Subject Taken*"
                                value={ courseTaken }
                                onChangeText={ setCourseTaken }
                                placeholderTextColor="#000"
                                inputStyle={ styles.input }
                                labelStyle={ styles.labelStyle }
                                style={ styles.textInputContainer }
                                borderWidth={ 0 }
                            />
                            <CustomTextInput
                                label="Credits*"
                                placeholder="Enter Credits"
                                value={ credit }
                                onChangeText={ setCredit }
                                placeholderTextColor="#000"
                                inputStyle={ styles.input }
                                labelStyle={ styles.labelStyle }
                                style={ styles.textInputContainer }
                                borderWidth={ 0 }
                            />
                            <CustomTextInput
                                label="Grade Point*"
                                placeholder="Enter Grade Point*"
                                value={ gradePoint }
                                onChangeText={ setGradePoint }
                                placeholderTextColor="#000"
                                inputStyle={ styles.input }
                                labelStyle={ styles.labelStyle }
                                style={ styles.textInputContainer }
                                borderWidth={ 0 }
                            />
                        </View>


                        <View style={ styles.buttonContainer }>
                            <Button onPress={ handleSubmit } title={ "Save" } buttonWidth={ wp( 40 ) } style={ { marginTop: hp( 2 ) } } />

                            <Button onPress={ handleReset } title={ "Reset" } buttonWidth={ wp( 40 ) } style={ { marginTop: hp( 2 ) } } />
                        </View>
                    </View>


                </KeyboardAwareScrollView>
            </TouchableWithoutFeedback>
        </ImageBackground>
    )
}

export default ListPreviousDegreeCourseDetail;
