import LanguageModal from '@/components/languageModal';
import { Fonts } from '@/constants/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'nativewind';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, Dimensions, Image, ImageBackground, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import * as Progress from 'react-native-progress';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const iconOpacity = useRef(new Animated.Value(1)).current;
  const { t, i18n } = useTranslation();
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const isDark = colorScheme === 'dark';

  // Get screen width for responsive progress bar
  const screenWidth = Dimensions.get('window').width;
  const progressBarWidth = screenWidth * 0.78; // 85% of screen width

  // Function to toggle language
  const toggleLanguage = async () => {
    const newLang = i18n.language === 'en' ? 'de' : 'en';
    await i18n.changeLanguage(newLang);
    await AsyncStorage.setItem('userLanguage', newLang);
  };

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

  const itemArray = [
    {
      id: 1,
      icon: require('../../../assets/icons/fire-icon.png'),
      darkicon: require('../../../assets/icons/dark-flame.png'),
      description: t('home.stats.dayStreak'),
      title: '1',
    },
    {
      id: 2,
      icon: require('../../../assets/icons/target-icon.png'),
      darkicon: require('../../../assets/icons/dark-target.png'),
      description: t('home.stats.completed'),
      title: '2',
    },
    {
      id: 3,
      icon: require('../../../assets/icons/clock.png'),
      darkicon: require('../../../assets/icons/dark-clock.png'),
      description: t('home.stats.today'),
      title: '0',
    }
  ];

  const activityArray = [
    {
      icon: require('../../../assets/icons/trophy-icon.png'),
      darkicon: require('../../../assets/icons/blue-champion.png'),
      tag: 'daily',
      drillHeader: t('home.recentActivity.completedBallHandling'),
      drillDescription: t('home.recentActivity.xpEarned'),
    },
    {
      icon: require('../../../assets/icons/target.png'),
      darkicon: require('../../../assets/icons/blue-target.png'),
      tag: 'achievment',
      drillHeader: t('home.recentActivity.newPersonalBest'),
      drillDescription: t('home.recentActivity.achievement'),
    },
    {
      icon: require('../../../assets/icons/fire.png'),
      darkicon: require('../../../assets/icons/blue-flame.png'),
      tag: 'milestone',
      drillHeader: t('home.recentActivity.dayStreakAchieved'),
      drillDescription: t('home.recentActivity.milestone'),
    },
  ];

  const actionArray = [
    {
      icon: require('../../../assets/icons/blue-playicon.png'),
      darkicon: require('../../../assets/icons/play-dark.png'),
      drillHeader: t('home.quickAction.todaysTraining'),
      drillDescription: t('home.quickAction.ballHandlingDrills'),
    },
    {
      icon: require('../../../assets/icons/action-drills.png'),
      darkicon: require('../../../assets/icons/target-bluedark.png'),
      drillHeader: t('home.quickAction.browseDrills'),
      drillDescription: t('home.quickAction.exercises'),
    },
    {
      icon: require('../../../assets/icons/programs-icon.png'),
      darkicon: require('../../../assets/icons/calendar-bluedark.png'),
      drillHeader: t('home.quickAction.myPrograms'),
      drillDescription: t('home.quickAction.structuredPlans'),
    },
  ];

  const progressArray = [
    {
      drillHeader: t('home.weeklyProgress.trainingSessions'),
      drillDescription: t('home.weeklyProgress.sessionsCompleted'),
      progress: '4/5',
      color: '#4280EF'
    },
    {
      icon: require('../../../assets/icons/lgreen-playicon.png'),
      drillHeader: t('home.weeklyProgress.weeklyGoal'),
      drillDescription: t('home.weeklyProgress.minutesCompleted'),
      progress: '180/200',
      color: '#78C517'
    },
  ];

  return (
    <ImageBackground
      source={
        isDark
          ? require('../../../assets/images/darkmode-bgblue.png')
          : require('../../../assets/images/home-bg.png')
      }
      style={{ flex: 1,  paddingBottom: insets.bottom + 70 }}
      resizeMode="cover"
    >
      <View className='flex-1 bg-transparent'>
        <ScrollView showsVerticalScrollIndicator={false}>
          <SafeAreaView style={{ flex: 1 }}>
            <View>
              {/* Header Section */}
              <View className='flex flex-row items-center justify-between'>
                <View className='flex items-center flex-row'>
                  <View className='rounded-full overflow-hidden'>
                    <Image
                      style={{ width: 75, height: 75 }}
                      source={require('../../../assets/images/profile-pic.png')}
                    />
                  </View>
                  <View>
                    <Text
                      className='text-base text-[#EAFDE7]'
                      style={{ fontFamily: Fonts.oswald, fontSize: 16, fontWeight: '400' }}
                    >
                      {t('home.welcome')}
                    </Text>
                    <Text
                      className='font-medium text-xl text-[#EAFDE7]'
                      style={{ fontFamily: Fonts.oswald, fontSize: 20 }}
                    >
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
                        tintColor: isDark ? 'rgba(0, 212, 237, 1)' : ''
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
                      source={require('../../../assets/icons/globe-icon.png')}
                      style={{
                        width: 18,
                        height: 18,
                      }}
                    />
                    {/* Language Badge */}

                  </TouchableOpacity>

                  <Image
                    source={require('../../../assets/icons/notification-icon.png')}
                    style={{
                      width: 18,
                      height: 18,
                    }}
                  />
                </View>
              </View>

              {/* Greeting Section */}
              <View style={{ marginTop: 20, paddingHorizontal: 20 }}>
                <Text
                  className='text-center text-[#EAFDE7]'
                  style={{ fontSize: 28, fontFamily: Fonts.oswald, fontWeight: '600' }}
                >
                  {t('home.readyToTrain')}
                </Text>
                <Text
                  className='text-center text-[#EAFDE7] text-sm'
                  style={{ fontFamily: Fonts.oswald, fontSize: 16, marginTop: 8, opacity: 0.9 }}
                >
                  {t('home.makeItCount')}
                </Text>
              </View>

              {/* Stats Cards */}
              <View className='flex flex-row justify-center' style={{ marginTop: 30, gap: 12, paddingHorizontal: 20 }}>
                {itemArray.map((item) => {
                  return (
                    <View
                      key={item.id}
                      className='rounded-xl'
                      style={{
                        flex: 1,
                        backgroundColor: '#FFFFFF',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 20,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.15,
                        shadowRadius: 12,
                        elevation: 6,
                      }}
                    >
                      <Image 
                        source={item.icon} 
                        resizeMode="contain"
                        style={{
                          width: 24,
                          height: 24,
                          marginBottom: 8
                        }}
                      />
                      <Text
                        className='text-[#01312D] font-bold'
                        style={{ fontSize: 28, fontFamily: Fonts.oswald }}
                      >
                        {item.title} {item.id === 3 ? t('home.stats.min') : ''}
                      </Text>
                      <Text
                        className='text-[#01312D] text-xs'
                        style={{ fontFamily: Fonts.oswald, fontSize: 12, marginTop: 4 }}
                        numberOfLines={1}
                      >
                        {item.description}
                      </Text>
                    </View>
                  )
                })}
              </View>

              {/* Quick Action Section */}
              <View style={{ marginTop: 30, paddingHorizontal: 20 }}>
                <View
                  style={{
                    backgroundColor: '#1A1A1A',
                    borderRadius: 16,
                    padding: 24,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.15,
                    shadowRadius: 12,
                    elevation: 6,
                  }}
                >
                  <Text
                    className='text-white font-bold'
                    style={{ fontFamily: Fonts.oswald, fontSize: 20 }}
                  >
                    {t('home.quickAction.title')}
                  </Text>

                  <View style={{ marginTop: 20, gap: 16 }}>
                    {actionArray.map((item, index) => {
                      return (
                        <TouchableOpacity
                          key={index}
                          style={{
                            backgroundColor: '#2A2A2A',
                            borderRadius: 12,
                            padding: 16,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.08,
                            shadowRadius: 6,
                            elevation: 3,
                          }}
                        >
                          <View className='flex flex-row items-center justify-between'>
                            <View className='flex flex-row gap-3 items-center'>
                              <Image 
                                source={item.icon} 
                                style={{ width: 24, height: 24 }}
                              />
                              <View className='flex gap-1'>
                                <Text
                                  style={{ fontFamily: Fonts.oswald, fontSize: 16 }}
                                  className='text-white font-semibold'
                                >
                                  {item.drillHeader}
                                </Text>
                                <Text
                                  style={{ fontFamily: Fonts.oswald, fontSize: 14 }}
                                  className='text-gray-300'
                                >
                                  {item.drillDescription}
                                </Text>
                              </View>
                            </View>

                            <Image 
                              source={require('../../../assets/icons/right-icon.png')} 
                              style={{ width: 16, height: 16, tintColor: '#34A353' }}
                            />
                          </View>
                        </TouchableOpacity>
                      )
                    })}
                  </View>
                </View>
              </View>

              {/* Recent Activity Section */}
              <View style={{ marginTop: 20, paddingHorizontal: 20 }}>
                <View
                  style={{
                    backgroundColor: '#1A1A1A',
                    borderRadius: 16,
                    padding: 24,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.15,
                    shadowRadius: 12,
                    elevation: 6,
                  }}
                >
                  <View className='flex flex-row justify-between items-center'>
                    <Text
                      className='text-white font-bold'
                      style={{ fontFamily: Fonts.oswald, fontSize: 20 }}
                    >
                      {t('home.recentActivity.title')}
                    </Text>
                    <TouchableOpacity>
                      <Text
                        style={{ fontFamily: Fonts.oswald, fontSize: 14 }}
                        className='text-blue-400 font-semibold'
                      >
                        {t('home.recentActivity.viewAll')}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <View style={{ marginTop: 20, gap: 16 }}>
                    {activityArray.map((item, index) => {
                      return (
                        <View
                          key={index}
                          style={{
                            backgroundColor: '#2A2A2A',
                            borderRadius: 12,
                            padding: 16,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.08,
                            shadowRadius: 6,
                            elevation: 3,
                          }}
                        >
                          <View className='flex flex-row items-center justify-between'>
                            <View className='flex flex-row gap-3 items-center'>
                              <Image 
                                source={item.icon} 
                                style={{ width: 24, height: 24 }}
                              />
                              <View className='flex gap-1'>
                                <Text
                                  style={{ fontFamily: Fonts.oswald, fontSize: 16 }}
                                  className='text-white font-semibold'
                                >
                                  {item.drillHeader}
                                </Text>
                                <Text
                                  style={{ fontFamily: Fonts.oswald, fontSize: 14 }}
                                  className='text-gray-300'
                                >
                                  {item.drillDescription}
                                </Text>
                              </View>
                            </View>

                            <View>
                              {item.tag === 'daily' && (
                                <View>
                                  <Text
                                    className='px-3 py-1 rounded-full text-blue-400 text-xs bg-blue-400/20'
                                    style={{ fontFamily: Fonts.oswald, fontSize: 12 }}
                                  >
                                    +50 XP
                                  </Text>
                                </View>
                              )}

                              {item.tag === 'achievment' && (
                                <View>
                                  <Text
                                    className='px-3 py-1 rounded-full text-green-400 text-xs bg-green-400/20'
                                    style={{ fontFamily: Fonts.oswald, fontSize: 12 }}
                                  >
                                    Achievement
                                  </Text>
                                </View>
                              )}

                              {item.tag === 'milestone' && (
                                <View>
                                  <Text
                                    className='px-3 py-1 rounded-full text-orange-400 text-xs bg-orange-400/20'
                                    style={{ fontFamily: Fonts.oswald, fontSize: 12 }}
                                  >
                                    Awesome!
                                  </Text>
                                </View>
                              )}
                            </View>
                          </View>
                        </View>
                      )
                    })}
                  </View>
                </View>
              </View>

              {/* Weekly Progress Section */}
              <View style={{ marginTop: 20, paddingHorizontal: 20, marginBottom: 20 }}>
                <View
                  style={{
                    backgroundColor: '#1A1A1A',
                    borderRadius: 16,
                    padding: 24,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.15,
                    shadowRadius: 12,
                    elevation: 6,
                  }}
                >
                  <Text
                    className='text-white font-bold'
                    style={{ fontFamily: Fonts.oswald, fontSize: 20 }}
                  >
                    {t('home.weeklyProgress.title')}
                  </Text>

                  <View style={{ marginTop: 20, gap: 16 }}>
                    {progressArray.map((item, index) => {
                      const [current, total] = item.progress.split('/').map(Number);
                      const progressValue = current / total;

                      return (
                        <View
                          key={index}
                          style={{
                            backgroundColor: '#2A2A2A',
                            borderRadius: 12,
                            padding: 16,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.08,
                            shadowRadius: 6,
                            elevation: 3,
                          }}
                        >
                          <View className='flex flex-row items-center justify-between mb-3'>
                            <Text
                              style={{ fontFamily: Fonts.oswald, fontSize: 16 }}
                              className='text-white font-semibold'
                            >
                              {item.drillHeader}
                            </Text>
                            <Text
                              style={{ fontFamily: Fonts.oswald, fontSize: 14 }}
                              className='text-gray-300'
                            >
                              {item.progress}
                            </Text>
                          </View>
                          <Progress.Bar
                            color={item.color}
                            unfilledColor='#404040'
                            borderColor='#404040'
                            progress={progressValue}
                            width={screenWidth * 0.7}
                            height={8}
                            borderRadius={4}
                          />
                        </View>
                      )
                    })}

                    <TouchableOpacity 
                      style={{
                        backgroundColor: '#34A353',
                        borderRadius: 12,
                        padding: 16,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 4,
                        elevation: 2,
                      }}
                      className='flex flex-row justify-center items-center gap-3'
                    >
                      <Image 
                        source={require('../../../assets/icons/progress-icon3.png')} 
                        style={{ 
                          width: 20, 
                          height: 20, 
                          tintColor: '#FFFFFF' 
                        }} 
                      />
                      <Text 
                        style={{ fontFamily: Fonts.oswald, fontSize: 16 }} 
                        className='text-white font-semibold'
                      >
                        View detailed progress
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </SafeAreaView>
          <LanguageModal
            visible={showLanguageModal}
            onClose={() => setShowLanguageModal(false)}
            isDark={isDark}
          />
        </ScrollView>
      </View>
    </ImageBackground>
  );
}