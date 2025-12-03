import React from "react";
import { View, Image, Text, ImageSourcePropType } from "react-native";
import useAvatarStyles from "./avatar.style";
import ThemedIcon from "../../../components/atoms/icon";

export type AvatarProps = {
  size?: "lg" | "md" | "sm";
  image?: ImageSourcePropType;
  imageUrl?: string;
  icon?: string;
  initials?: string;
};

const Avatar: React.FC<AvatarProps> = ({
  size = "md",
  image,
  imageUrl,
  icon,
  initials = "??",
}) => {
  const style = useAvatarStyles(size);

  return (
    <View style={style.container}>
      {image ? (
        <Image resizeMode="cover" source={image} style={style.image} />
      ) : imageUrl ? (
        <Image
          resizeMode="cover"
          source={{ uri: imageUrl }}
          style={style.image}
        />
      ) : icon ? (
        <ThemedIcon name={icon} />
      ) : (
        <Text style={style.initials}>{initials}</Text>
      )}
    </View>
  );
};

export default Avatar;
