import {
  TouchableOpacity,
  View,
  Image,
  Text,
  Dimensions,
} from "react-native";
import React from "react";

const { width } = Dimensions.get("window");

const ProductCard = (props: any) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={props.onPress}
      className="bg-white rounded-2xl mx-4 mb-5 overflow-hidden shadow-md shadow-black/10"
    >
      {/* Image */}
      <View
        className="relative bg-gray-100"
        style={{ height: width * 0.55 }}
      >
        <Image
          source={{ uri: props.image }}
          className="w-full h-full"
          resizeMode="cover"
        />

        {/* Overlay */}
        <View className="absolute inset-0 bg-black/20" />

        {/* Title on Image */}
        <Text
          className="absolute bottom-3 left-3 right-3 text-white text-xl font-bold leading-6"
          numberOfLines={2}
        >
          {props.name}
        </Text>
      </View>

      {/* Content */}
      <View className="p-4">
        {props.description && (
          <Text
            className="text-sm text-gray-500 mb-3"
            numberOfLines={2}
          >
            {props.description}
          </Text>
        )}

        {/* Price */}
        <View className="flex-row justify-end">
          <View className="flex-row items-center bg-blue-600 px-4 py-1.5 rounded-full">
            <Text className="text-white text-sm font-semibold mr-0.5">
              ฿
            </Text>
            <Text className="text-white text-base font-bold">
              {props.price.toLocaleString()}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;
