import { StyleSheet } from 'react-native';
import { Colors, Fonts, Typography } from '../../constant';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create( {
  accordionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: wp( 90 ),
    padding: hp( 1 ),
    alignSelf: 'center',
  },
  accordionTitle: {
    ...Typography.BodyBold14,
    color: Colors.PRIMARY[ 400 ],
  },
  accordionTitleDate: {
    fontFamily: Fonts.Bold,
    fontSize: wp( 2.5 ),
    color: Colors.PRIMARY[ 400 ],
  },

  accordionTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: wp( 90 ),
    paddingHorizontal: wp( 4 ),
  },

  accordionChild: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp( 4 ),
    alignItems: 'center',
    width: wp( 90 ),
  },
  accordionItemKey: {
    fontFamily: Fonts.Bold,
    fontSize: 12,
    color: Colors.PRIMARY[ 400 ],
  },
  accordionItemValue: {
    fontFamily: Fonts.SemiBold,
    fontSize: 12,
    color: Colors.PRIMARY[ 400 ],
  },
} );

export default styles;
