import { View, ScrollView, ImageBackground, FlatList, Text, TouchableOpacity } from 'react-native'
import React, { useCallback, useContext, useState } from 'react'
import { HomeStackProps } from '../../../@types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Colors, Icon, Images } from '../../../constant';
import { Button, CustomHeader, EmptyFlatList, FloatingText } from '../../../components';
import styles from './previousDegreeCourseDetail.styles';
import {
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { UserService } from '../../../service';
import { showError, showSuccess } from '../../../components/Flashmessge';
import { UserData, UserDataContext } from '../../../context/userDataContext';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';


type PreviousDegreeCourseDetailScreenNavigationType = NativeStackNavigationProp<
    HomeStackProps,
    'PreviousDegreeCourseDetail'
>;
const PreviousDegreeCourseDetail = () => {
    const navigation = useNavigation<PreviousDegreeCourseDetailScreenNavigationType>();
    const { userData } = useContext<UserData>( UserDataContext );
    const [ data, setData ] = useState( [] );
    const [ isLoading, setIsLoading ] = useState<boolean>( true );




    useFocusEffect(
        useCallback( () => {
            getEducationList();
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [ userData ] )
    );

    const getEducationList = async () => {
        try {
            const payload = {
                StoredProcedureName: "ACD_Student_UG_SubjectCourse_Dtl_Get",
                Parameters: {
                    pk_stuid: userData?.user?.pk_stuid || userData?.pk_stuid
                },
            };
            const response = await UserService.commonApiEndpoint(
                JSON.stringify( payload )
            );

            if ( response?.data?.Table ) {
                setData( response?.data?.Table )
            } else {
                showError( "Something went wrong while loading stream data" );
            }

        } catch ( error ) {
            console.log( "Stream API error:", error );

        } finally {
            setIsLoading( false )
        }
    };

    const handleDelete = async ( item: any ) => {
        try {
            const payload = {
                StoredProcedureName: "ACD_Student_UG_SubjectCourse_Dtl_Del",
                Parameters: {
                    pk_id: item.pk_id,
                },
            };

            const response = await UserService.commonApiEndpoint(
                JSON.stringify( payload )
            );
            if ( response?.data?.Table ) {
                showSuccess( "Data is deleted successfully!" )
                await getEducationList();
            } else {
                showError( "Something went wrong while loading stream data" );
            }

        } catch ( error ) {
            console.log( "Stream API error:", error );

        } finally {
            setIsLoading( false )
        }
    };

    const listDetails = ( { item, index }: { item: any, index: number } ) => (
        <View style={ styles.sectionContainer }>
            {/* Header */ }
            <View style={ styles.headerRow }>
                <View style={ styles.leftHeaderItem }>
                    <Text style={ styles.snoText }>S.No - { index + 1 } </Text>
                </View>

                {/* DELETE BUTTON */ }
                <TouchableOpacity
                    style={ styles.rightHeaderItem }
                    onPress={ () => handleDelete( item ) }
                >
                    <Icon
                        family='MaterialIcons'
                        name='delete'
                        color='red'
                        size={ wp( 6 ) }
                    />
                </TouchableOpacity>
            </View>

            <View style={ styles.textBody }>
                <FloatingText label={ "Subject Group" } value={ item.subjectGroup } />
                <FloatingText label={ "Course No." } value={ item.courseNo } />
            </View>

            <FloatingText label={ "Course Name" } value={ item.subjectCourse } multiline={ true } />

            <View style={ styles.textBody }>
                <FloatingText label={ "Credits" } value={ item.creditHour } />
                <FloatingText label={ "Grade Points" } value={ item.gradePoint } />
            </View>
        </View>
    );

    const renderFormSkeleton = () => (
        <View style={ styles.skeletonContainer }>
            <SkeletonPlaceholder
                backgroundColor={ Colors.PRIMARYRGB[ 100 ] }
                highlightColor={ Colors.PRIMARY[ 800 ] }
                speed={ 800 }
            >
                <View>
                    <View style={ styles.skeletonSection } />
                    <View style={ styles.skeletonSection } />
                    <View style={ styles.skeletonSection } />
                    <View style={ styles.skeletonSection } />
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
            <CustomHeader title="List of UG Subject/Course" onBack={ () => navigation.goBack() } />

            { isLoading ? (
                <>
                    { renderFormSkeleton() }
                    { renderFormSkeleton() }
                    { renderFormSkeleton() }
                </>
            ) : (
                <ScrollView contentContainerStyle={ { paddingBottom: 20 } } showsVerticalScrollIndicator={ false }>
                    <View style={ styles.mainContainer }>
                        <FlatList
                            data={ data }
                            renderItem={ listDetails }
                            keyExtractor={ ( _, index ) => `list-item-${ index }` }
                            scrollEnabled={ false }
                            ListEmptyComponent={ <EmptyFlatList message='No Previous Degree Course Details Available' /> }

                        />

                        {/* @ts-ignore */ }
                        <Button title={ data.length === 0 ? "Add" : "Add More" } onPress={ () => { navigation.navigate( "ListPreviousDegreeCourseDetail" ) } } buttonWidth={ wp( 45 ) } />
                    </View>
                </ScrollView> ) }
        </ImageBackground>
    )
}

export default PreviousDegreeCourseDetail