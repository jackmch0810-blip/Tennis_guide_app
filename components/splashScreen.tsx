import React, { useState, useRef, useEffect, useCallback } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    Dimensions,
    ImageBackground,
    Image
} from "react-native";
import { Fonts } from "@/constants/theme";
import * as Progress from "react-native-progress";

const { width: screenWidth } = Dimensions.get("window");

// Create a context to communicate with RootLayout
export const SplashContext = React.createContext<{
    completeSplash: () => void;
}>({
    completeSplash: () => { }
});

const SLIDE_DURATION = 5000; // 5 seconds per slide
const PROGRESS_INTERVAL = 16; // Update progress every 16ms (~60fps)

const SplashScreen: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [progress, setProgress] = useState(0);
    const scrollViewRef = useRef<ScrollView>(null);
    const splashContext = React.useContext(SplashContext);
    const progressIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const startTimeRef = useRef<number>(Date.now());

    const splashImg1 = require("../assets/images/splash-1.png");
    const splashImg2 = require("../assets/images/splash-2.png");
    const splashImg3 = require("../assets/images/splash-3.png");

    const slides = [
        {
            title: "WELCOME TO TENNIS GUIDE",
            description:
                "Master technique, follow drills, schedule sessions, and track progress – all in one app.",
            img: splashImg1
        },
        {
            title: "Train smarter, play better",
            description:
                "Master technique, follow drills, schedule sessions, and track progress – all in one app.",
            img: splashImg2
        },
        {
            title: "Join the new generation of players",
            description:
                "Tennis Guide connects you with tips, drills, and progress tracking, your journey starts here.",
            img: splashImg3
        }
    ];

    // Clear timers function
    const clearTimers = useCallback(() => {
        if (progressIntervalRef.current) {
            clearInterval(progressIntervalRef.current);
            progressIntervalRef.current = null;
        }
    }, []);

    const nextStep = useCallback(() => {
        if (currentStep < slides.length - 1) {
            const nextIndex = currentStep + 1;
            setCurrentStep(nextIndex);
            scrollViewRef.current?.scrollTo({
                x: nextIndex * screenWidth,
                animated: true
            });
        }
    }, [currentStep, slides.length]);

    const prevStep = useCallback(() => {
        if (currentStep > 0) {
            const prevIndex = currentStep - 1;
            setCurrentStep(prevIndex);
            scrollViewRef.current?.scrollTo({
                x: prevIndex * screenWidth,
                animated: true
            });
        }
    }, [currentStep]);

    const goToSlide = useCallback((index: number) => {
        setCurrentStep(index);
        scrollViewRef.current?.scrollTo({
            x: index * screenWidth,
            animated: true
        });
    }, []);

    const handleScroll = useCallback((event: any) => {
        const slideIndex = Math.round(
            event.nativeEvent.contentOffset.x / screenWidth
        );
        if (slideIndex !== currentStep) {
            setCurrentStep(slideIndex);
        }
    }, [currentStep]);

    const handleStart = useCallback(() => {
        clearTimers();
        splashContext.completeSplash();
    }, [splashContext, clearTimers]);

    const handleSkip = useCallback(() => {
        clearTimers();
        splashContext.completeSplash();
    }, [splashContext, clearTimers]);

    // Timer + progress effect using elapsed time for accuracy
    useEffect(() => {
        clearTimers();
        setProgress(0);
        startTimeRef.current = Date.now();

        // Progress bar animation based on elapsed time
        progressIntervalRef.current = setInterval(() => {
            const elapsed = Date.now() - startTimeRef.current;
            const newProgress = Math.min(elapsed / SLIDE_DURATION, 1);
            
            setProgress(newProgress);

            // Auto-advance when progress reaches 100%
            if (newProgress >= 1) {
                clearInterval(progressIntervalRef.current!);
                progressIntervalRef.current = null;
                
                // Small delay to ensure progress bar visually completes
                setTimeout(() => {
                    if (currentStep < slides.length - 1) {
                        nextStep();
                    } else {
                        handleStart();
                    }
                }, 100);
            }
        }, PROGRESS_INTERVAL);

        return () => clearTimers();
    }, [currentStep, slides.length, nextStep, handleStart, clearTimers]);

    return (
        <ImageBackground
            source={require("../assets/images/splash-bg.png")}
            className="flex-1"
            resizeMode="cover"
        >
            {/* Skip Button */}
            <View className="absolute top-12 right-6 z-10">
                <TouchableOpacity className="px-4 py-2" onPress={handleSkip}>
                    <Text
                        className="text-[#EAFDE7] font-semibold text-xl"
                        style={{ fontFamily: Fonts.oswald }}
                    >
                        Skip
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Progress Bar */}
            <View className="absolute top-24 left-0 right-0 px-6 z-10">
                <View className="flex-row gap-2">
                    {slides.map((_, index) => (
                        <View key={index} className="flex-1">
                            <Progress.Bar
                                progress={
                                    index < currentStep
                                        ? 1
                                        : index === currentStep
                                            ? progress
                                            : 0
                                }
                                width={null}
                                height={4}
                                color="#78C517"
                                unfilledColor="rgba(255, 255, 255, 0.3)"
                                borderWidth={0}
                                borderRadius={2}
                                animated={false}
                            />
                        </View>
                    ))}
                </View>
            </View>

            <ScrollView
                ref={scrollViewRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={handleScroll}
                className="flex-1"
                scrollEnabled={false}
            >
                {slides.map((slide, index) => (
                    <View
                        key={index}
                        style={{ width: screenWidth }}
                        className="flex-1 justify-center items-center px-5"
                    >
                        <View className="items-center flex gap-8">
                            <Text
                                style={{ fontFamily: Fonts.bebas }}
                                className="text-3xl font-normal text-[#EAFDE7] text-center mb-5"
                            >
                                {slide.title}
                            </Text>
                            <View className="relative">
                                <Image source={slide.img} />
                                <View
                                    className="absolute bottom-3.5 bg-[#01312D]/40 pl-5 rounded-lg py-2"
                                    style={{ left: 14, right: 14 }}
                                >
                                    <View
                                        style={{ right: 14 }}
                                        className="relative flex h-8 ml-3 flex-row justify-between"
                                    >
                                        <Text></Text>
                                        <Image
                                            className="relative -top-6 -right-6"
                                            source={require("../assets/icons/tennis-ballicon.png")}
                                        />
                                    </View>
                                    <View style={{ right: 14 }} className="pl-3 py-4">
                                        <Text
                                            className="text-xl font-normal text-[#78C517]"
                                            style={{ fontFamily: Fonts.bebas }}
                                        >
                                            {slide.description}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>
                ))}
            </ScrollView>

            {/* Dots Indicator */}
            <View className="flex-row justify-center items-center py-5">
                {slides.map((_, index) => (
                    <TouchableOpacity
                        key={index}
                        onPress={() => goToSlide(index)}
                        className="mx-1.5"
                    >
                        <View
                            className="items-center justify-center"
                            style={{
                                width: 12,
                                height: 12,
                                justifyContent: "center",
                                alignItems: "center"
                            }}
                        >
                            {currentStep === index ? (
                                <Image
                                    source={require("../assets/icons/tennis-ballicon.png")}
                                    style={{
                                        width: 50,
                                        height: 50
                                    }}
                                    resizeMode="contain"
                                />
                            ) : (
                                <View
                                    style={{
                                        width: 11,
                                        height: 11,
                                        borderRadius: 6,
                                        backgroundColor: "rgba(255, 255, 255, 0.3)"
                                    }}
                                />
                            )}
                        </View>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Navigation Controls */}
            <View className="flex-row justify-between items-center px-8 pb-12">
                {currentStep > 0 && (
                    <TouchableOpacity
                        className="w-12 h-12 justify-center items-center"
                        onPress={prevStep}
                    >
                        <Image source={require("../assets/icons/arrow-left.png")} />
                    </TouchableOpacity>
                )}

                <View className="flex-1" />

                {currentStep < slides.length - 1 ? (
                    <TouchableOpacity
                        className="w-12 h-12 justify-center items-center"
                        onPress={nextStep}
                    >
                        <Image source={require("../assets/icons/arrow-right.png")} />
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity
                        className="px-6 py-3 rounded-lg"
                        onPress={handleStart}
                        style={{ backgroundColor: "#78C517" }}
                    >
                        <Text
                            className="text-[#EAFDE7] font-bold text-xl"
                            style={{ fontFamily: Fonts.bebas }}
                        >
                            Start
                        </Text>
                    </TouchableOpacity>
                )}
            </View>
        </ImageBackground>
    );
};

export default SplashScreen;