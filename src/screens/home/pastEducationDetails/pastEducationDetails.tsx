import { View, Text, ImageBackground, TouchableOpacity, ScrollView, FlatList } from 'react-native'
import React, { useCallback, useContext, useState } from 'react'
import { HomeStackProps } from '../../../@types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Colors, Icon, Images } from '../../../constant';
import { Button, CustomHeader, EmptyFlatList, FloatingText } from '../../../components';
import styles from './pastEducationDetails.styles';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { UserData, UserDataContext } from '../../../context/userDataContext';
import { UserService } from '../../../service';
import { showError } from '../../../components/Flashmessge';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';


type PastEducationDetailsScreenNavigationType = NativeStackNavigationProp<
    HomeStackProps,
    'PastEducationDetails'
>;
const PastEducationDetails = () => {
    const navigation = useNavigation<PastEducationDetailsScreenNavigationType>();
    const { userData, profileDetails } = useContext<UserData>( UserDataContext );
    const [ data, setData ] = useState( [] );
    const [ isLoading, setIsLoading ] = useState<boolean>( true );
    const degreeType = profileDetails?.Table2[ 0 ]?.DegreeType

    useFocusEffect(
        useCallback( () => {
            getEducationList();
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [ userData ] )
    );

    const getEducationList = async () => {
        try {
            const payload = {
                StoredProcedureName: "ExamForm_EducationDetails_Select",
                Parameters: {
                    fk_exstuId: userData?.user?.pk_stuid || userData?.pk_stuid
                },
            };
            const response = await UserService.commonApiEndpoint(
                JSON.stringify( payload )
            );

            if ( response?.data?.Table ) {
                setData( response?.data?.Table )
            } else {
                showError( "Something went wrong while loading data" );
            }

        } catch ( error ) {
            console.log( "Get EducationList API error:", error );

        } finally {
            setIsLoading( false )
        }
    };

    const handleEdit = ( item: any ) => {
        navigation.navigate( "EditPastEducationDetails", { item: item } )
    }


    const canAddMore =
        ( degreeType === 'PG' && data.length < 3 ) ||
        ( degreeType !== 'PG' && data.length < 2 );


    const eduListDetails = ( { item, index }: { item: any, index: number } ) => (

        <View style={ styles.sectionContainer }>
            {/* Header */ }
            <View style={ styles.headerRow }>
                <View style={ styles.leftHeaderItem }>
                    <Text style={ styles.snoText }>S.No - { index + 1 }</Text>
                </View>

                {/* Edit BUTTON */ }
                <TouchableOpacity
                    style={ [ styles.rightHeaderItem ] }
                    onPress={ () => handleEdit( item ) }
                >
                    <Icon
                        family='FontAwesome'
                        name='edit'
                        color='red'
                        size={ wp( 6 ) }
                    />
                </TouchableOpacity>



            </View>

            <View style={ styles.textBody }>
                <FloatingText label={ "Previous Exam" } value={ item.EducationName } />
                <FloatingText label={ "Stream" } value={ item.StreamName } />
            </View>

            <FloatingText label={ "Passing Year" } value={ item.pk_yearID } multiline={ true } />

            {
                item.BoardName && <FloatingText label={ "University/Board" } value={ item.BoardName } multiline={ true } />
            }

            {
                item.univboard && <FloatingText label={ "Other University/Board" } value={ item.univboard } multiline={ true } />
            }

            {
                item.maxmmarks ? <View style={ styles.textBody }>
                    <FloatingText label={ "CGPA" } value={ item.CGPA } />

                    <FloatingText label={ "Maximum Marks" } value={ item.maxmmarks } />
                </View> : <FloatingText label={ "CGPA" } value={ item.CGPA } multiline={ true } />
            }

            {
                item.marks && item.percentage ? <View style={ styles.textBody }>
                    <FloatingText label={ "Marks Obt." } value={ item.marks } />
                    <FloatingText label={ "Per.(%)" } value={ item.percentage } />
                </View> : null
            }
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
            <CustomHeader title="List of Education Details" onBack={ () => navigation.goBack() } />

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
                            renderItem={ eduListDetails }
                            keyExtractor={ ( _, index ) => `list-item-${ index }` }
                            scrollEnabled={ false }
                            ListEmptyComponent={ <EmptyFlatList message='No Education Details' /> }
                        />


                        { canAddMore && (

                            <Button
                                title={ data.length === 0 ? 'Add' : 'Add More' }
                                //@ts-ignore
                                onPress={ () => { navigation.navigate( "AddPastEducationDetails" ) } }
                                buttonWidth={ wp( 45 ) }
                            />
                        ) }
                    </View>
                </ScrollView> ) }
        </ImageBackground>
    )
}

export default PastEducationDetails