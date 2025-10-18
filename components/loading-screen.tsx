import React, { useState, useEffect, useMemo, useRef } from "react";
import {
    View,
    Text,
    ImageBackground,
    Image,
} from "react-native";
import { Audio } from 'expo-av';
import { Fonts } from "@/constants/theme";
import { Bar as ProgressBar } from "react-native-progress";

interface LoadingScreenProps {
    onLoadComplete?: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoadComplete }) => {
    const [progress, setProgress] = useState(0);
    const [loadingText, setLoadingText] = useState("Loading drill library...");
    const soundRef = useRef<Audio.Sound | null>(null);

    const progressBarWidth = 300;
    const ballSize = 40;

    const loadingMessages = useMemo(
        () => [
            "Loading drill library...",
            "Preparing training sessions...",
            "Setting up your court...",
            "Almost ready..."
        ],
        []
    );

    // Load and play audio
    useEffect(() => {
        const loadAndPlayAudio = async () => {
            try {
                // Set audio mode
                await Audio.setAudioModeAsync({
                    playsInSilentModeIOS: true,
                    staysActiveInBackground: false,
                });

                // Load the sound
                const { sound } = await Audio.Sound.createAsync(
                    require("../assets/audio/loading-music.mp3"),
                    { 
                        shouldPlay: true,
                        isLooping: true,
                        volume: 0.5,
                        rate: 1.25,
                        shouldCorrectPitch: true
                    }
                );
                
                soundRef.current = sound;
            } catch (error) {
                console.log("Error loading audio:", error);
            }
        };

        loadAndPlayAudio();

        // Cleanup: unload sound when component unmounts
        return () => {
            if (soundRef.current) {
                soundRef.current.unloadAsync();
            }
        };
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prevProgress) => {
                const newProgress = prevProgress + 0.005;

                if (newProgress >= 0.25 && newProgress < 0.5) {
                    setLoadingText(loadingMessages[1]);
                } else if (newProgress >= 0.5 && newProgress < 0.75) {
                    setLoadingText(loadingMessages[2]);
                } else if (newProgress >= 0.75 && newProgress < 1) {
                    setLoadingText(loadingMessages[3]);
                }

                if (newProgress >= 1) {
                    clearInterval(interval);
                    
                    // Stop and unload audio before transitioning
                    if (soundRef.current) {
                        soundRef.current.stopAsync();
                        soundRef.current.unloadAsync();
                    }
                    
                    setTimeout(() => {
                        onLoadComplete?.();
                    }, 500);
                    return 1;
                }

                return newProgress;
            });
        }, 50);

        return () => clearInterval(interval);
    }, [onLoadComplete, loadingMessages]);

    const percentage = Math.round(progress * 100);

    // Calculate ball position - center the ball on the progress point
    const ballPosition = (progress * progressBarWidth) - (ballSize / 2);

    return (
        <ImageBackground
            source={require("../assets/images/splash-overlaybg.png")}
            className="flex-1 justify-center items-center"
            resizeMode="cover"
        >
            <View className="absolute inset-0 bg-black/20" />

            <View className="items-center px-8 z-10">
                <Text
                    style={{ fontFamily: Fonts.bebas }}
                    className="text-5xl font-bold text-[#EAFDE7] text-center mb-3"
                >
                    Tennis Guide
                </Text>

                <Text
                    style={{ fontFamily: Fonts.oswald }}
                    className="text-lg text-[#EAFDE7]/90 text-center mb-16"
                >
                    Your expert training companion
                </Text>

                <View className="w-full max-w-sm">
                    <View className="flex-row justify-between items-center mb-2">
                        <Text
                            style={{ fontFamily: Fonts.oswald }}
                            className="text-[#EAFDE7] text-base"
                        >
                            Loading
                        </Text>
                        <Text
                            style={{ fontFamily: Fonts.oswald }}
                            className="text-[#EAFDE7] text-base font-semibold"
                        >
                            {percentage}%
                        </Text>
                    </View>

                    <View className="relative items-center" style={{ width: progressBarWidth, height: 40 }}>
                        <View style={{ position: 'absolute', top: 16 }}>
                            <ProgressBar
                                progress={progress}
                                width={progressBarWidth}
                                height={8}
                                color="rgba(58, 119, 23, 0.8)"
                                unfilledColor="rgba(0, 0, 0, 0.1)"
                                borderWidth={0}
                                borderRadius={4}
                                animated={false}
                                animationType="timing"
                            />
                        </View>

                        <View
                            style={{
                                position: "absolute",
                                left: Math.max(-ballSize / 2, Math.min(ballPosition, progressBarWidth - ballSize / 2)),
                                top: 0,
                            }}
                        >
                            <Image
                                source={require("../assets/icons/tennis-ballicon.png")}
                                style={{ width: ballSize, height: ballSize }}
                                resizeMode="contain"
                            />
                        </View>
                    </View>

                    <Text
                        style={{ fontFamily: Fonts.oswald }}
                        className="text-[#EAFDE7]/80 text-sm text-center mt-4"
                    >
                        {loadingText}
                    </Text>
                </View>
            </View>
        </ImageBackground>
    );
};

export default LoadingScreen;