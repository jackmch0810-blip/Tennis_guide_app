import LanguageModal from '@/components/languageModal';
import { Fonts } from '@/constants/theme';
import { useColorScheme } from 'nativewind';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, Image, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabFiveScreen() {
    const [greeting, setGreeting] = useState('Good day');
    const { colorScheme, toggleColorScheme } = useColorScheme();
    const iconOpacity = useRef(new Animated.Value(1)).current;
    const { t, i18n } = useTranslation();
    const [showLanguageModal, setShowLanguageModal] = useState(false);
    const isDark = colorScheme === 'dark';
    const insets = useSafeAreaInsets();

    // Smooth icon transition
    useEffect(() => {
        Animated.sequence([
            Animated.timing(iconOpacity, {
                toValue: 0,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.timing(iconOpacity, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
            }),
        ]).start();
    }, [colorScheme, iconOpacity]);

    useEffect(() => {
        const updateGreeting = () => {
            const currentHour = new Date().getHours();
            let greetingKey = 'profile.greeting.morning';

            if (currentHour >= 5 && currentHour < 12) {
                greetingKey = 'profile.greeting.morning';
            } else if (currentHour >= 12 && currentHour < 17) {
                greetingKey = 'profile.greeting.afternoon';
            } else if (currentHour >= 17 && currentHour < 21) {
                greetingKey = 'profile.greeting.evening';
            } else {
                greetingKey = 'profile.greeting.night';
            }

            setGreeting(t(greetingKey));
        };

        // Update greeting immediately
        updateGreeting();

        // Update greeting every minute
        const interval = setInterval(updateGreeting, 60000);

        return () => clearInterval(interval);
    }, [t]);

    const activityArray = [
        {
            tag: 'completed',
            drillHeader: t('training.weekSchedule.drills.ballHandling'),
            drillDescription: t('training.weekSchedule.schedule.today'),
            drillSchedule: t('training.weekSchedule.time'),
        },
        {
            tag: 'scheduled',
            drillHeader: t('training.weekSchedule.drills.shootingDrills'),
            drillDescription: t('training.weekSchedule.schedule.tomorrow'),
            drillSchedule: t('training.weekSchedule.time'),
        },
        {
            tag: 'upcoming',
            drillHeader: t('training.weekSchedule.drills.conditioning'),
            drillDescription: t('training.weekSchedule.schedule.friday'),
            drillSchedule: t('training.weekSchedule.time'),
        },
    ];

    const actionArray = [
        {
            icon: require('../../../assets/icons/target-blue.png'),
            darkicon: require('../../../assets/icons/blue-target.png'),
            drillHeader: t('training.quickDrills.warmUp.title'),
            drillDescription: t('training.quickDrills.warmUp.description'),
        },
        {
            icon: require('../../../assets/icons/green-shoot.png'),
            darkicon: require('../../../assets/icons/blue-shoot.png'),
            drillHeader: t('training.quickDrills.dynamicStretches.title'),
            drillDescription: t('training.quickDrills.dynamicStretches.description'),
        },
        {
            icon: require('../../../assets/icons/badge.png'),
            darkicon: require('../../../assets/icons/blue-badge.png'),
            drillHeader: t('training.quickDrills.skillsChallenge.title'),
            drillDescription: t('training.quickDrills.skillsChallenge.description'),
        },
    ];

    return (
        <ScrollView 
            className='bg-[#EAFDE7] dark:bg-[#0A1931]' 
            style={{ backgroundColor: isDark ? '#0A1931' : '#EAFDE7' }}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: insets.bottom + 70 }}
        >
            <SafeAreaView>
                <View style={styles.topBar}>
                    <View style={styles.profileSection}>
                        <View style={styles.profilePicWrapper}>
                            <Image
                                style={styles.profilePic}
                                source={require('../../../assets/images/profile-pic.png')}
                            />
                        </View>
                        <View>
                            <Text className='text-[#01312D] dark:text-[#FFF]' style={[styles.welcomeText, { fontFamily: Fonts.oswald }]}>
                                {greeting},
                            </Text>
                            <Text className='text-[#01312D] dark:text-[#FFF]' style={[styles.nameText, { fontFamily: Fonts.oswald }]}>
                                {t('home.userName')}
                            </Text>
                        </View>
                    </View>

                    <View className='flex flex-row items-center' style={{ gap: 10, marginRight: 10 }}>
                        <TouchableOpacity
                            onPress={toggleColorScheme}
                            style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}
                        >
                            <Animated.Image
                                style={{
                                    width: isDark ? 34 : 18,
                                    height: isDark ? 34 : 18,
                                    opacity: iconOpacity,
                                    tintColor: isDark ? '#00D4ED' : ''
                                }}
                                source={
                                    isDark
                                        ? require('../../../assets/icons/light-mode.png')
                                        : require('../../../assets/icons/dark-modeblack.png')
                                }
                            />
                        </TouchableOpacity>

                        {/* Language Switcher with Globe Icon */}
                        <TouchableOpacity
                            onPress={() => setShowLanguageModal(true)}
                            style={{ position: 'relative' }}
                        >
                            <Image
                                source={isDark ? require('../../../assets/icons/globe-green.png') : require('../../../assets/icons/globe-blackicon.png')}
                                style={{
                                    width: 18, height: 18,
                                    tintColor: isDark ? '#00D4ED' : ''

                                }}
                            />
                        </TouchableOpacity>

                        <Image source={isDark ? require('../../../assets/icons/notification-green.png') : require('../../../assets/icons/notification-blackicon.png')} style={{
                            width: 18, height: 18,
                            tintColor: isDark ? '#00D4ED' : ''

                        }} />
                    </View>
                </View>

                <View className='flex items-center mt-4'>
                    <ImageBackground source={require('../../../assets/images/training-img.png')} style={{ width: 350, height: 181 }}>
                        <View className='p-5'>
                            <View className='flex mb-4 items-center flex-row justify-between'>
                                <Text className='text-[#EAFDE7] text-base font-medium dark:text-[#FFF]' style={{ fontFamily: Fonts.oswald }}>
                                    {t('training.todaysTraining')}
                                </Text>

                                <Text className='text-[#EAFDE7] text-xs font-medium dark:text-[#00D4ED]' style={{ fontFamily: Fonts.oswald }}>
                                    {t('training.dayProgress')}
                                </Text>
                            </View>

                            <View>
                                <Text className='text-[#EAFDE7] text-sm font-medium dark:text-[#FFF]' style={{ fontFamily: Fonts.oswald }}>
                                    {t('training.ballHandlingFundamentals')}
                                </Text>
                            </View>

                            <View className='flex flex-row gap-3 items-center my-3'>
                                <View className='flex flex-row gap-1.5 items-center'>
                                    <Image source={require('../../../assets/icons/clock-white.png')} style={{
                                        width: 12, height: 12,
                                        tintColor: isDark ? '#00D4ED' : ''

                                    }} />
                                    <Text className='text-[#EAFDE7] dark:text-white text-base font-medium' style={{ fontFamily: Fonts.oswald }}>
                                        {t('training.duration')}
                                    </Text>
                                </View>
                                <View className='flex flex-row gap-1.5 items-center'>
                                    <Image source={require('../../../assets/icons/target-white.png')} style={{
                                        width: 12, height: 12,
                                        tintColor: isDark ? '#00D4ED' : ''

                                    }} />
                                    <Text className='text-[#EAFDE7] dark:text-white text-base font-medium' style={{ fontFamily: Fonts.oswald }}>
                                        {t('training.exercises')}
                                    </Text>
                                </View>
                            </View>
                            <View className='flex items-center justify-center' >
                                <TouchableOpacity className='bg-[#3A7717] dark:bg-[#00D4ED] shadow-3xl flex items-center flex-row gap-2 justify-center' style={{ width: 310, height: 34, borderRadius: 5 }}>
                                    <Image source={require('../../../assets/icons/play-icon.png')} style={{
                                        tintColor: isDark ? '#FFF' : ''
                                    }} />
                                    <Text className='text-[#EAFDE7] dark:text-white text-lg' style={{ fontFamily: Fonts.oswald }}>
                                        {t('training.startTraining')}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </ImageBackground>
                </View>

                <View style={{ alignItems: 'center' }} className='mt-5'>
                    <View style={{
                        width: 350,
                        shadowColor: '#000',
                        shadowOffset: { width: 2, height: 4 },
                        shadowOpacity: 0.25,
                        shadowRadius: 10,
                        elevation: 8,
                    }} className=' p-5 bg-[#01312D]/40 dark:bg-[#0E1D35]/40 shadow-3xl shadow-[#00000040] rounded-xl flex gap-6 justify-center '>
                        <Text className='text-[#EAFDE7] dark:text-[#fff] text-base font-medium' style={{ fontFamily: Fonts.oswald }}>
                            {t('training.thisWeek')}
                        </Text>

                        <View className='flex flex-row items-center justify-around'>
                            <View className='flex items-center'>
                                <Text
                                    className='text-[#EAFDE7] dark:text-[#00D4ED] text-4xl font-medium'
                                    style={{
                                        fontFamily: Fonts.oswald,
                                        textShadowColor: '#00000040',
                                        textShadowOffset: { width: 0, height: 4 },
                                        textShadowRadius: 7,
                                    }}
                                >
                                    3
                                </Text>
                                <Text className='text-[#EAFDE7] dark:text-[#FFF] text-sm font-medium' style={{ fontFamily: Fonts.oswald }}>
                                    {t('training.stats.workouts')}
                                </Text>
                            </View>
                            <View className='flex items-center'>
                                <Text
                                    className='text-[#EAFDE7] dark:text-[#00D4ED] text-4xl font-medium'
                                    style={{
                                        fontFamily: Fonts.oswald,
                                        textShadowColor: '#00000040',
                                        textShadowOffset: { width: 0, height: 4 },
                                        textShadowRadius: 7,
                                    }}
                                >
                                    85
                                </Text>
                                <Text className='text-[#EAFDE7] dark:text-[#FFF] text-sm font-medium' style={{ fontFamily: Fonts.oswald }}>
                                    {t('training.stats.minutes')}
                                </Text>
                            </View>
                            <View className='flex items-center'>
                                <Text
                                    className='text-[#EAFDE7] dark:text-[#00D4ED] text-4xl font-medium'
                                    style={{
                                        fontFamily: Fonts.oswald,
                                        textShadowColor: '#00000040',
                                        textShadowOffset: { width: 0, height: 4 },
                                        textShadowRadius: 7,
                                    }}
                                >
                                    2
                                </Text>
                                <Text className='text-[#EAFDE7] dark:text-[#FFF] text-sm font-medium' style={{ fontFamily: Fonts.oswald }}>
                                    {t('training.stats.dayStreak')}
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>

                <View className='p-7 drop-shadow-xl shadow-[#00000040] mt-5 bg-[#78C517]/50 dark:bg-[#0E1D35] shadow-3xl' style={{
                    borderRadius: 12, width: 350, margin: 'auto',
                    shadowColor: '#000',
                    shadowOffset: { width: 2, height: 4 },
                    shadowOpacity: 0.25,
                    shadowRadius: 10,
                    elevation: 8,
                }}>
                    <Text className='text-xl font-medium text-[#EAFDE7] dark:text-[#FFF]' style={{ fontFamily: Fonts.oswald }}>
                        {t('training.quickTraining')}
                    </Text>

                    <View className='mt-5' style={{ gap: 12 }}>
                        {actionArray.map((item, index) => {
                            return (
                                <View
                                    key={index}
                                    style={{ borderRadius: 12 }}
                                    className={`px-2.5 py-3 ${isDark ? 'bg-[#0A1931]/80' : 'bg-[#EAFDE7]/80'}`}
                                >
                                    <View className='flex flex-row items-center justify-between'>
                                        <View className='flex flex-row gap-1.5 items-center'>
                                            <Image source={isDark ? item.darkicon : item.icon} style={{ width: 38, height: 38 }} resizeMode="contain" />
                                            <View className='flex gap-1'>
                                                <Text style={{ fontFamily: Fonts.oswald }} className='text-[#043F2E] text-base dark:text-[#FFF]'>{item.drillHeader}</Text>
                                                <Text style={{ fontFamily: Fonts.oswald }} className='text-xs text-[#043F2E] dark:text-[#FFF]'>{item.drillDescription}</Text>
                                            </View>
                                        </View>

                                        <View className=''>
                                            <Image source={require('../../../assets/icons/right-icon.png')} style={{
                                                width: 5.31, height: 11.08,
                                                tintColor: isDark ? '#00D4ED' : ''

                                            }} />
                                        </View>
                                    </View>
                                </View>
                            )
                        })}
                    </View>
                </View>

                <View style={{ alignItems: 'center' }} className='mt-5'>
                    <View
                        className='px-7 py-6'
                        style={{
                            backgroundColor: isDark ? '#0A1931' : 'rgba(234, 253, 231, 0.8)',
                            borderRadius: 12,
                            shadowColor: '#000',
                            shadowOffset: { width: 2, height: 4 },
                            shadowOpacity: 0.25,
                            shadowRadius: 10,
                            elevation: 8,
                            width: 350,
                            borderWidth: 1,
                            borderColor: 'rgba(0, 0, 0, 0.1)',
                        }}
                    >
                        <View className='flex flex-row justify-between items-center'>
                            <Text className='text-[#01312D] font-medium text-xl dark:text-[#fff]' style={{ fontFamily: Fonts.oswald }}>
                                {t('training.weekSchedule.title')}
                            </Text>
                            <Text style={{ fontFamily: Fonts.oswald }} className='text-[#34A353] font-medium text-xs dark:text-[#fff]'>
                                {t('training.weekSchedule.viewAll')}
                            </Text>
                        </View>

                        <View className='mt-5' style={{ gap: 12 }}>
                            {activityArray.map((item, index) => {
                                return (
                                    <View
                                        key={index}
                                        style={{
                                            borderRadius: 12,
                                            paddingVertical: 12
                                        }}
                                    >
                                        <View className='flex flex-row items-center justify-between'>
                                            <View className='flex flex-row gap-1.5 items-center'>
                                                <View className='flex gap-1'>
                                                    <Text style={{ fontFamily: Fonts.oswald }} className='text-[#043F2E] dark:text-[#fff] text-base'>{item.drillHeader}</Text>
                                                    <View className='flex flex-row gap-1 items-center'>
                                                        <Text style={{ fontFamily: Fonts.oswald }} className='text-xs text-[#043F2E] dark:text-[#fff]'>{item.drillDescription}</Text>
                                                        <Image source={require('../../../assets/icons/dot.png')} />
                                                        <Text style={{ fontFamily: Fonts.oswald }} className='text-xs text-[#043F2E] dark:text-[#fff]'>{item.drillSchedule}</Text>
                                                    </View>
                                                </View>
                                            </View>

                                            <View className=''>
                                                {item.tag === 'scheduled' && <View>
                                                    <Text className='px-3 py-1 rounded-full text-[#4280EF]  text-xs bg-[#4280EF]/30 dark:bg-[#00D4ED]/30 dark:text-[#00D4ED]' style={{ fontFamily: Fonts.oswald }}>
                                                        {t('training.weekSchedule.tags.scheduled')}
                                                    </Text>
                                                </View>}

                                                {item.tag === 'completed' && <View>
                                                    <Text className='px-3 py-1 rounded-full text-[#34A353] text-xs bg-[#34A353]/30 dark:bg-[#00D4ED]/30 dark:text-[#00D4ED]' style={{ fontFamily: Fonts.oswald }}>
                                                        {t('training.weekSchedule.tags.completed')}
                                                    </Text>
                                                </View>}

                                                {item.tag === 'upcoming' && <View>
                                                    <Text className='px-3 py-1 rounded-full text-[#01312D] text-xs bg-[#01312D]/30 dark:bg-[#00D4ED]/30 dark:text-[#00D4ED]' style={{ fontFamily: Fonts.oswald }}>
                                                        {t('training.weekSchedule.tags.upcoming')}
                                                    </Text>
                                                </View>}
                                            </View>
                                        </View>
                                    </View>
                                )
                            })}
                        </View>
                    </View>
                </View>
            </SafeAreaView>

            {/* Language Modal */}
            <LanguageModal
                visible={showLanguageModal}
                onClose={() => setShowLanguageModal(false)}
                isDark={isDark}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
    },
    profileSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    profilePicWrapper: {
        borderRadius: 37.5,
        overflow: 'hidden',
    },
    profilePic: {
        width: 75,
        height: 75,
    },
    welcomeText: {
        fontSize: 16,
        fontWeight: '400',
    },
    nameText: {
        fontSize: 20,
        fontWeight: '500',
    },
    iconsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginRight: 5,
    },
    icon: {
        width: 18,
        height: 18,
    },
});