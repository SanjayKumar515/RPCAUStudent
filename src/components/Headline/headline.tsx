import { Image, Pressable, View, ViewStyle } from "react-native";
import styles from "./styles";
import { FC } from "react";
import TextView from "../TextView/textView";
import { Colors, Images } from "../../constant";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

interface HeadlineProps {
  title?: string;
  icon?: _SourceUri;
  color?: string;
  style?: ViewStyle;
  onHeadLinePress?: any;
  isButtonEnable?: boolean;
  buttonPress?: any;
  width?: any;
}

const Headline: FC<HeadlineProps> = ( {
  title,
  icon,
  color,
  style,
  onHeadLinePress,
  isButtonEnable,
  buttonPress,
  width,
} ) => {
  const {
    detailHeadingView,
    verticalLineSepreator,
    editIcon,
    headingText,
    headlineButtonView,
    headlineButtonText,
  } = styles;

  return (
    <Pressable onPress={ () => ( onHeadLinePress ? onHeadLinePress() : undefined ) }>
      <View
        style={ [
          style ? style : detailHeadingView,
          {
            backgroundColor: color ? color : Colors.NEUTRAL[ 100 ],
            width: width ? width : wp( 85 ),
          },
        ] }
      >
        <View style={ verticalLineSepreator } />

        { icon && (
          <Image source={ icon ? icon : Images.ic_edit } style={ editIcon } />
        ) }

        <TextView style={ headingText }>{ title }</TextView>

        { isButtonEnable && (
          <Pressable
            style={ headlineButtonView }
            onPress={ () => ( buttonPress ? buttonPress() : undefined ) }
          >
            <TextView style={ headlineButtonText }>Add/Modify</TextView>
          </Pressable>
        ) }
      </View>
    </Pressable>
  );
};

export default Headline;
