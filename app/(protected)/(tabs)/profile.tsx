import LanguageModal from '@/components/languageModal';
import { Fonts } from '@/constants/theme';
import { AuthContext } from '@/utils/authContext';
import { Image } from 'expo-image';
import { useColorScheme } from 'nativewind';
import { useContext, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabFourScreen() {
    const authState = useContext(AuthContext);
    const [greeting, setGreeting] = useState('Good day');
    const iconOpacity = useRef(new Animated.Value(1)).current;
    const { colorScheme, toggleColorScheme } = useColorScheme();
    const { t, i18n } = useTranslation();
    const [showLanguageModal, setShowLanguageModal] = useState(false);
    const isDark = colorScheme === 'dark';
    const insets = useSafeAreaInsets();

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

    return (
        <ScrollView 
            className='bg-[#EAFDE7] dark:bg-[#0A1931]'
            style={{ backgroundColor: isDark ? '#0A1931' : '#EAFDE7' }}
            contentContainerStyle={{ paddingBottom: insets.bottom + 70 }}

            showsVerticalScrollIndicator={false}>
            <SafeAreaView>
                <View style={styles.topBar}>
                    <View style={styles.profileSection}>
                        <View style={styles.profilePicWrapper} >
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
                    <ImageBackground source={require('../../../assets/images/profile-bg.png')} style={{ width: 350, height: 181 }}>
                        <View className='p-5'>
                            <View className='flex mb-4 items-center '>
                                <View style={{ width: 62, height: 62, borderRadius: 31 }} className='dark:bg-[#1D1B20]/50'>
                                    <Image
                                        source={require('../../../assets/images/profile-img.png')}
                                        style={{
                                            width: 62,
                                            height: 62,
                                            opacity: isDark ? 0.7 : 1
                                        }}
                                    />
                                </View>
                                <Text className='text-[#EAFDE7] dark:text-[#FFF] text-lg font-medium' style={{ fontFamily: Fonts.oswald }}>
                                    {t('profile.todaysTraining')}
                                </Text>
                                <Text className='text-[#EAFDE7] text-sm font-normal dark:text-[#FFF]' style={{ fontFamily: Fonts.oswald }}>
                                    {t('profile.ballHandling')}
                                </Text>
                                <TouchableOpacity className='bg-[#3A771780] py-1 px-2.5 rounded-xl flex dark:border dark:border-[#00D4ED]/70 gap-2 mt-2 items-center flex-row dark:bg-[#00D4ED]' >
                                    <Image source={require('../../../assets/icons/pencil-edit.png')} style={{ width: 15, height: 15, tintColor: isDark ? '#0A1931' : '' }} />
                                    <Text className='text-[#F5FFF4] dark:text-[#0A1931]' style={{ fontFamily: Fonts.oswald }}>
                                        {t('profile.editProfile')}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </ImageBackground>
                </View>

                <View className='my-5' style={{ alignItems: 'center' }}>
                    <View className='' style={{ width: 350 }}>
                        <View className='flex flex-row gap-5'>
                            <View
                                className='bg-[#78C517]/40 dark:bg-[#00D4ED] rounded-xl flex items-center gap-1 justify-center'
                                style={{
                                    width: 165,
                                    height: 124,
                                    shadowColor: '#000000',
                                    shadowOffset: { width: 2, height: 4 },
                                    shadowOpacity: 0.25,
                                    shadowRadius: 10,
                                    elevation: 8,
                                }}
                            >
                                <Image source={require('../../../assets/icons/profile-targeticon.png')} style={{ width: 42, height: 42, tintColor: isDark ? '#0A1931' : '' }} />
                                <Text className='text-[#EAFDE7] text-2xl font-medium dark:text-[#0A1931]' style={{ fontFamily: Fonts.oswald }}>24</Text>
                                <Text className='text-[#EAFDE7] text-sm font-medium dark:text-[#0A1931]' style={{ fontFamily: Fonts.oswald }}>
                                    {t('profile.drillsCompleted')}
                                </Text>
                            </View>

                            <View
                                className='bg-[#4280EF]/40 dark:bg-[#00D4ED] rounded-xl items-center justify-center gap-1'
                                style={{
                                    width: 165,
                                    height: 124,
                                    shadowColor: '#000000',
                                    shadowOffset: { width: 2, height: 4 },
                                    shadowOpacity: 0.25,
                                    shadowRadius: 10,
                                    elevation: 8,
                                }}
                            >
                                <Image source={require('../../../assets/icons/champion.png')} style={{ width: 42, height: 42, tintColor: isDark ? '#0A1931' : '' }} />
                                <Text className='text-[#EAFDE7] text-2xl font-medium dark:text-[#0A1931]' style={{ fontFamily: Fonts.oswald }}>8</Text>
                                <Text className='text-[#EAFDE7] text-sm font-medium dark:text-[#0A1931]' style={{ fontFamily: Fonts.oswald }}>
                                    {t('profile.achievementCompleted')}
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>

                <View style={{ alignItems: 'center' }}>
                    <View >
                        <ImageBackground style={{
                            width: 350, height: 199,

                        }} className='py-5 px-8 ' source={isDark ? require('../../../assets/images/darkprofile-bg3.png') : require('../../../assets/images/grey-bg.png')}>

                            <Text className='text-[#01312D] text-lg font-medium mb-2.5 dark:text-[#FFF]' style={{ fontFamily: Fonts.oswald }}>
                                {t('profile.sections.account')}
                            </Text>
                            <View className='flex items-center flex-row justify-between mb-2.5'>
                                <View className='flex flex-row gap-2.5 items-center'>
                                    <Image source={require('../../../assets/icons/user-icon.png')} style={{ width: 24, height: 24, tintColor: isDark ? '#FFF' : '' }} />
                                    <Text className='text-[#043F2E] dark:text-[#FFF] text-sm font-medium' style={{ fontFamily: Fonts.oswald }}>
                                        {t('profile.accountMenu.personalInfo')}
                                    </Text>
                                </View>
                                <Image source={require('../../../assets/icons/pencil-edit1.png')} style={{ width: 16, height: 16, tintColor: isDark ? '#FFF' : '' }} />
                            </View>

                            <View className='flex items-center flex-row justify-between mb-2.5'>
                                <View className='flex flex-row gap-2.5 items-center'>
                                    <Image source={require('../../../assets/icons/mail-01.png')} style={{ width: 24, height: 24, tintColor: isDark ? '#FFF' : '' }} />
                                    <Text className='text-[#043F2E] text-sm font-medium dark:text-[#FFF]' style={{ fontFamily: Fonts.oswald }}>
                                        {t('profile.accountMenu.emailPreferences')}
                                    </Text>
                                </View>
                                <Image source={require('../../../assets/icons/pencil-edit1.png')} style={{ width: 16, height: 16, tintColor: isDark ? '#FFF' : '' }} />
                            </View>

                            <View className='flex items-center flex-row justify-between mb-2.5'>
                                <View className='flex flex-row gap-2.5 items-center'>
                                    <Image source={require('../../../assets/icons/shield-01.png')} style={{ width: 24, height: 24, tintColor: isDark ? '#FFF' : '' }} />
                                    <Text className='text-[#043F2E] text-sm font-medium dark:text-[#FFF]' style={{ fontFamily: Fonts.oswald }}>
                                        {t('profile.accountMenu.privacySecurity')}
                                    </Text>
                                </View>
                                <Image source={require('../../../assets/icons/pencil-edit1.png')} style={{ width: 16, height: 16, tintColor: isDark ? '#FFF' : '' }} />
                            </View>

                            <View className='flex items-center flex-row justify-between mb-2.5'>
                                <View className='flex flex-row gap-2.5 items-center'>
                                    <Image source={require('../../../assets/icons/credit-card.png')} style={{ width: 24, height: 24, tintColor: isDark ? '#FFF' : '' }} />
                                    <Text className='text-[#043F2E] text-sm font-medium dark:text-[#FFF]' style={{ fontFamily: Fonts.oswald }}>
                                        {t('profile.accountMenu.subscription')}
                                    </Text>
                                </View>
                                <Image source={require('../../../assets/icons/pencil-edit1.png')} style={{ width: 16, height: 16, tintColor: isDark ? '#FFF' : '' }} />
                            </View>
                        </ImageBackground>
                    </View>
                </View>

                <View style={{ alignItems: 'center' }} className='mt-2.5'>
                    <View >
                        <ImageBackground style={{ width: 350, height: 140 }} className='py-5 px-8 ' source={isDark ? require('../../../assets/images/blueprofile-bg2.png') : require('../../../assets/images/grey-bg2.png')}>
                            <Text className='text-[#01312D] dark:text-[#FFF] text-lg font-medium mb-2.5' style={{ fontFamily: Fonts.oswald }}>
                                {t('profile.sections.training')}
                            </Text>
                            <View className='flex items-center flex-row justify-between mb-2.5'>
                                <View className='flex flex-row gap-2.5 items-center'>
                                    <Image source={require('../../../assets/icons/calendar-icon.png')} style={{ width: 24, height: 24, tintColor: isDark ? '#FFF' : '' }} />
                                    <Text className='text-[#043F2E] text-sm font-medium dark:text-[#FFF]' style={{ fontFamily: Fonts.oswald }}>
                                        {t('profile.trainingMenu.trainingSchedules')}
                                    </Text>
                                </View>
                                <Image source={require('../../../assets/icons/pencil-edit1.png')} style={{ width: 16, height: 16, tintColor: isDark ? '#FFF' : '' }} />
                            </View>

                            <View className='flex items-center flex-row justify-between mb-2.5'>
                                <View className='flex flex-row gap-2.5 items-center'>
                                    <Image source={require('../../../assets/icons/target1.png')} style={{ width: 24, height: 24, tintColor: isDark ? '#FFF' : '' }} />
                                    <Text className='text-[#043F2E] text-sm font-medium dark:text-[#FFF]' style={{ fontFamily: Fonts.oswald }}>
                                        {t('profile.trainingMenu.emailPreferences')}
                                    </Text>
                                </View>
                                <Image source={require('../../../assets/icons/pencil-edit1.png')} style={{ width: 16, height: 16, tintColor: isDark ? '#FFF' : '' }} />
                            </View>
                        </ImageBackground>
                    </View>
                </View>

                <View style={{ alignItems: 'center' }} className='mt-3'>
                    <View >
                        <ImageBackground
                            style={{ width: 350, height: 140 }}
                            className='py-5 px-8'
                            source={isDark ? require('../../../assets/images/blueprofile-bg2.png') : require('../../../assets/images/grey-bg2.png')}
                        >
                            <Text className='text-[#01312D] text-lg font-medium mb-2.5 dark:text-[#FFF]' style={{ fontFamily: Fonts.oswald }}>
                                {t('profile.sections.support')}
                            </Text>
                            <View className='flex items-center flex-row justify-between mb-2.5'>
                                <View className='flex flex-row gap-2.5 items-center'>
                                    <Image source={require('../../../assets/icons/help-circle.png')} style={{ width: 24, height: 24, tintColor: isDark ? '#FFF' : '' }} />
                                    <Text className='text-[#043F2E] text-sm font-medium dark:text-[#FFF]' style={{ fontFamily: Fonts.oswald }}>
                                        {t('profile.supportMenu.helpCenter')}
                                    </Text>
                                </View>
                            </View>

                            <View className='flex items-center flex-row justify-between mb-2.5'>
                                <View className='flex flex-row gap-2.5 items-center'>
                                    <Image source={require('../../../assets/icons/settings-black.png')} style={{ width: 24, height: 24, tintColor: isDark ? '#FFF' : '' }} />
                                    <Text className='text-[#043F2E] text-sm font-medium dark:text-[#FFF]' style={{ fontFamily: Fonts.oswald }}>
                                        {t('profile.supportMenu.appSettings')}
                                    </Text>
                                </View>
                            </View>
                        </ImageBackground>
                    </View>
                </View>

                <View style={{ alignItems: 'center' }} className='mt-2.5'>
                    <TouchableOpacity onPress={authState.logOut}>
                        <View >
                            <ImageBackground style={{ width: 350, height: 54 }} className='py-4 px-8 ' source={isDark ? require('../../../assets/images/blue-signout.png') : require('../../../assets/images/auth-bg.png')}>
                                <View className='flex flex-row gap-2.5 items-center'>
                                    <Image source={require('../../../assets/icons/logout-icon.png')} style={{ width: 24, height: 24, tintColor: isDark ? '#00D4ED' : '' }} />
                                    <Text className='text-[#E54335] dark:text-[#00D4ED] text-lg font-medium' style={{ fontFamily: Fonts.oswald }}>
                                        {t('profile.signOut')}
                                    </Text>
                                </View>
                            </ImageBackground>
                        </View>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>

            {/* Language Modal */}
            <LanguageModal
                visible={showLanguageModal}
                onClose={() => setShowLanguageModal(false)}
                isDark={isDark}
            />
        </ScrollView>
    )
};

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