import { Image, View, ImageSourcePropType,Text } from "react-native"

interface IconProps {
    source: ImageSourcePropType; // Changed from 'type' to 'source' and proper typing
    name?: string;
    color?: string;
}

export const Icon = ({ source, name, color }: IconProps) => {
    return (
        <View>
            <Image source={source} />
            {name && (
                <Text style={{ color: color }}> {/* Fixed the color syntax */}
                    {name}
                </Text>
            )}
        </View>
    )
}