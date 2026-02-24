import { StyleSheet } from 'react-native';
import { Colors } from '../../../../../constant';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.SECONDARY[300],
  },
  backgroundImage: {
    flex: 1,
  },
  mainContent: {
    width: wp(93),
    marginTop: hp(1),
    margin: hp(1),
    padding: hp(1),
    alignSelf: 'center',
    marginBottom: hp(1),
    borderRadius: 12,
    elevation: 2,
    backgroundColor: Colors.PRIMARY[300],
  },
  header: {
    backgroundColor: Colors.PRIMARY[300],
    padding: 16,
    marginVertical: 4,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  headerText: {
    fontSize: 16,
    fontWeight: '500' as const,
    color: Colors.PRIMARY[400],
  },
  content: {
    backgroundColor: Colors.PRIMARY[300],
    padding: 16,
    marginTop: -4,
    marginBottom: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  contentText: {
    fontSize: 14,
    color: Colors.SECONDARY[400],
    marginBottom: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center' as const,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.SECONDARY[400],
    textAlign: 'center' as const,
  },
});

export default styles;
