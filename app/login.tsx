import { Fonts } from "@/constants/theme";
import { AuthContext } from "@/utils/authContext";
import { useContext, useState } from "react";
import { View, Text,  ImageBackground, Image, TextInput, Pressable, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AnimatedCheckbox from 'react-native-checkbox-reanimated'
import { router } from "expo-router";

interface InputFormProps {
    label: string;
    placeholder?: string;
    value?: string;
    onChangeText?: (text: string) => void;
    secureTextEntry?: boolean;
}

export const InputForm = ({ label, placeholder, value, onChangeText, secureTextEntry }: InputFormProps) => {
    return (
        <View className="mb-5">
            <Text className="mb-1 text-sm font-bold" style={{ color: '#01312D', fontFamily: Fonts.oswald }}>{label}</Text>
            <TextInput
                placeholder={placeholder}
                placeholderTextColor="#EAFDE7"
                className="px-4 py-3 rounded-lg font-bebas text-[#EAFDE7] border border-white/30"
                style={{ backgroundColor: '#01312D', opacity: 0.6, fontFamily: Fonts.oswald }}
                secureTextEntry={secureTextEntry}
                value={value}
                onChangeText={onChangeText}
            />
        </View>
    );
}

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [checked, setChecked] = useState<boolean>(false)
    const [password, setPassword] = useState('');
    const authContext = useContext(AuthContext)

    const handleCheckboxPress = () => {
        setChecked(prev => {
            return !prev
        })
    }

    return (
        <ImageBackground
            source={require('../assets/images/authpage-bg5.png')}
            style={{ flex: 1 }}
            resizeMode="cover"
        >
            <SafeAreaView className="flex-1 relative">
                {/* Union image positioned at bottom */}
                <View className="relative flex ">
                    <Image
                        style={{ top: 95, }}
                        className="w-full"
                        source={require('../assets/images/Union.png')}
                        resizeMode="contain"
                    />

                    {/* Content positioned over the Union image */}
                    <View className="absolute" style={{ top: 155, width: '100%' }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 16 }}>
                            <Image
                                source={require('../assets/images/login-text.png')}
                                resizeMode="contain"
                            />
                        </View>

                        <View className="px-10">
                            {/* Email Input with Label */}
                            <InputForm label="Email" placeholder="johndoe@email.com" value={email}
                                onChangeText={setEmail} />

                            {/* Password Input with Label */}
                            <InputForm label="Password" placeholder="Password" value={password}
                                onChangeText={setPassword} secureTextEntry={true} />
                            <View className="flex justify-between flex-row">
                                <View className="flex flex-row gap-1 items-center">
                                    <Pressable className="w-8 h-8 " onPress={handleCheckboxPress} >
                                        <AnimatedCheckbox

                                            checked={checked}
                                            highlightColor="#01312DB2"
                                            checkmarkColor="#3A7717"
                                            boxOutlineColor="#01312DB2"

                                        />
                                    </Pressable>
                                    <Text style={{ fontFamily: Fonts.oswald, color: '#01312D' }} className="text-lg">Remember me</Text>
                                </View>

                                <View className="flex flex-row gap-1 items-center">
                                    <Text style={{ fontFamily: Fonts.oswald, color: '#EAFDE7' }} className="text-lg">Forgot Password?</Text>
                                </View>
                            </View>
                            <TouchableOpacity
                                className="flex justify-center items-center bg-[#3A7717] px-8 py-3 rounded-lg  "
                                style={{ alignSelf: 'center', marginBottom: 60, marginTop: 32 }}
                                onPress={authContext.logIn}
                            >
                                <Text style={{ fontFamily: Fonts.oswald, color: '#EAFDE7' }} className="text-base font-medium">
                                    Log in
                                </Text>
                            </TouchableOpacity>

                            <View className="flex-row mb-5 items-center ">
                                {/* Left Line */}
                                <View
                                    className="flex-1 h-px"
                                    style={{ backgroundColor: '#01312D' }}
                                />

                                {/* Text with background */}
                                <Text
                                    className="px-4 font-normal text-center text-base"
                                    style={{
                                        opacity: 0.5,
                                        fontFamily: Fonts.oswald,
                                        color: '#01312D',
                                    }}
                                >
                                    Log in with
                                </Text>

                                {/* Right Line */}
                                <View
                                    className="flex-1 h-px"
                                    style={{ backgroundColor: '#01312D' }}
                                />
                            </View>

                            <View className="flex items-center flex-row  justify-center" style={{ marginBottom: 50 }}>
                                <Pressable>
                                    <Image source={require('../assets/icons/apple-icon.png')} />
                                </Pressable>
                                <Text className="font-medium text-xs text-[#01312D] px-6" style={{ fontFamily: Fonts.oswald, color: '#01312D', opacity: 0.5 }}>or</Text>
                                <Pressable>
                                    <Image source={require('../assets/icons/android-icon.png')} />
                                </Pressable>
                            </View>

                            <View className="flex justify-center  flex-row items-center">
                                <Text className="text-[#01312D] px-3 text-xs font-medium" style={{ color: '#01312D', opacity: 0.7 }}>Already have an account?</Text>
                                <TouchableOpacity onPress={()=> router.replace('/signup')}>
                                    <Text className="text-[#EAFDE7] font-bold"> Sign up</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                    </View>


                </View>
            </SafeAreaView>
        </ImageBackground>
    )
}