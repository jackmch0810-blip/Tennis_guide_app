import { Image } from 'expo-image';
import { ImageBackground, ScrollView, StyleSheet, Animated, Text, View, TouchableOpacity } from 'react-native';
import { Fonts } from '@/constants/theme';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState, useEffect, useRef } from 'react';
import { useColorScheme } from 'nativewind';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LanguageModal from '@/components/languageModal';

export default function TabTwoScreen() {
  const [greeting, setGreeting] = useState('Good day');
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const iconOpacity = useRef(new Animated.Value(1)).current;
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

  // Program data with translations
  const programs = [
    {
      id: 'beginner',
      bgColor: 'bg-[#78C517]/60',
      darkbgColor: 'bg-[#16315B]/60',
      darkTextColor: 'dark:text-[#fff]',
      duration: t('trainingPlans.beginner.duration'),
      title: t('trainingPlans.beginner.title'),
      description: t('trainingPlans.beginner.description'),
      schedule: [
        t('trainingPlans.beginner.schedule.mon'),
        t('trainingPlans.beginner.schedule.wed'),
        t('trainingPlans.beginner.schedule.fri'),
      ]
    },
    {
      id: 'intermediate',
      bgColor: 'bg-[#3A7717]/60',
      darkbgColor: 'bg-[#0E1D35]/80',
      darkTextColor: 'dark:text-[#fff]',
      duration: t('trainingPlans.intermediate.duration'),
      title: t('trainingPlans.intermediate.title'),
      description: t('trainingPlans.intermediate.description'),
      schedule: [
        t('trainingPlans.intermediate.schedule.mon'),
        t('trainingPlans.intermediate.schedule.wed'),
        t('trainingPlans.intermediate.schedule.sat'),
      ]
    },
    {
      id: 'advanced',
      bgColor: 'bg-[#043F2E]/60',
      darkbgColor: 'bg-[#0A1931]/80',
      darkTextColor: 'dark:text-[#fff]',
      duration: t('trainingPlans.advanced.duration'),
      title: t('trainingPlans.advanced.title'),
      description: t('trainingPlans.advanced.description'),
      schedule: [
        t('trainingPlans.advanced.schedule.mon'),
        t('trainingPlans.advanced.schedule.wed'),
        t('trainingPlans.advanced.schedule.fri'),
      ]
    }
  ];

  return (
    <View style={{ flex: 1 }}>
      {/* Background Image - Absolute positioned to cover entire screen */}
      <ImageBackground
        source={isDark ? require('../../../assets/images/programblue-bg.png') : require('../../../assets/images/program-bg.png')}
        style={StyleSheet.absoluteFillObject} 
        resizeMode="cover"
      />
      
      {/* Scrollable Content */}
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ 
          flexGrow: 1,
          paddingBottom: insets.bottom + 70 
        }}
      >
        <View style={styles.headerContainer}>
          <Image
            source={isDark ? require('../../../assets/images/blueprogram-bg.png') : require('../../../assets/images/programdark-bg.png')}
            style={styles.image}
          />

          <SafeAreaView style={styles.overlayContainer}>
            <View style={styles.topBar}>
              <View style={styles.profileSection}>
                <View style={styles.profilePicWrapper}>
                  <Image
                    style={styles.profilePic}
                    source={require('../../../assets/images/profile-pic.png')}
                  />
                </View>
                <View>
                  <Text className='text-[#EAFDE7] dark:text-[#fff]' style={[styles.welcomeText, { fontFamily: Fonts.oswald }]}>
                    {greeting},
                  </Text>
                  <Text className='text-[#EAFDE7] dark:text-[#FFF]' style={[styles.nameText, { fontFamily: Fonts.oswald }]}>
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
                        : require('../../../assets/icons/dark-mode.png')
                    }
                  />
                </TouchableOpacity>

                {/* Language Switcher with Globe Icon */}
                <TouchableOpacity
                  onPress={() => setShowLanguageModal(true)}
                  style={{ position: 'relative' }}
                >
                  <Image
                    source={isDark ? require('../../../assets/icons/globe-green.png') : require('../../../assets/icons/globe-icon.png')}
                    style={{
                      width: 18, height: 18,
                      tintColor: isDark ? '#00D4ED' : ''

                    }}
                  />
                </TouchableOpacity>

                <Image
                  source={isDark ? require('../../../assets/icons/notification-green.png') : require('../../../assets/icons/notification-icon.png')}
                  style={{
                    width: 18, height: 18,
                    tintColor: isDark ? '#00D4ED' : ''

                  }}
                />
              </View>
            </View>

            <View className='px-5'>
              <Text className='text-[#78C517] dark:text-[#FFF] text-2xl font-medium' style={{ fontFamily: Fonts.oswald }}>
                {t('trainingPlans.title')}
              </Text>
              <Text className='text-[#EAFDE7] dark:text-[#fff] mt-2.5 text-2xl font-medium' style={{ fontFamily: Fonts.oswald }}>
                {t('trainingPlans.coachBuilt')}
              </Text>

              <Text className='text-[#EAFDE7] dark:text-[#fff] mt-2.5 text-lg font-medium' style={{ fontFamily: Fonts.oswald }}>
                {t('trainingPlans.description')}
              </Text>
            </View>
          </SafeAreaView>
        </View>

        <View className='px-5 pt-0' style={{ flexGrow: 1 }}>
          {programs.map((program) => (
            <View key={program.id} style={{
              shadowColor: '#000',
              shadowOffset: { width: 2, height: 4 },
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 8,
            }} className={`${isDark ? program.darkbgColor : program.bgColor} p-5 shadow-3xl rounded-xl mb-4`}>
              <Text className={`text-[#EAFDE7] ${program.darkTextColor} text-sm font-medium`} style={{ fontFamily: Fonts.oswald }}>
                {program.duration}
              </Text>
              <Text className={`text-[#EAFDE7] text-xl font-medium ${program.darkTextColor}`} style={{ fontFamily: Fonts.oswald }}>
                {program.title}
              </Text>
              <Text className={`text-[#EAFDE7] ${program.darkTextColor} text-sm font-medium`} style={{ fontFamily: Fonts.oswald }}>
                {program.description}
              </Text>
              <View>
                {program.schedule.map((scheduleItem, index) => (
                  <Text
                    key={index}
                    className={`text-[#EAFDE7] text-sm font-medium ${program.darkTextColor}`}
                    style={{ fontFamily: Fonts.oswald }}
                  >
                    {scheduleItem}
                  </Text>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Language Modal */}
        <LanguageModal
          visible={showLanguageModal}
          onClose={() => setShowLanguageModal(false)}
          isDark={isDark}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    position: 'relative',
    width: '100%',
    height: 313,
  },
  container: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 313,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  overlayContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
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