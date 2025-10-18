import CustomPicker from '@/components/custom-picker';
import DateSelector from '@/components/dateSelector';
import LanguageModal from '@/components/languageModal';
import { Fonts } from '@/constants/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { useColorScheme } from 'nativewind';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// import LanguageModal from ''; // If you created the modal

const BOOKMARKS_STORAGE_KEY = '@training_drills_bookmarks';

// Helper function to get today's day index
const getTodayIndex = () => {
  const today = new Date();
  return today.getDay(); // Returns 0-6 (Sun-Sat)
};

export default function TabThreeScreen() {
  const [selectedCategory, setSelectedCategory] = useState('');
    const insets = useSafeAreaInsets();

  const { colorScheme, toggleColorScheme } = useColorScheme();
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const iconOpacity = useRef(new Animated.Value(1)).current;
  const isDark = colorScheme === 'dark';
  const [bookmarkedDrills, setBookmarkedDrills] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(getTodayIndex());
  const { t, i18n } = useTranslation();
  const [showLanguageModal, setShowLanguageModal] = useState(false);


  const categories = [
    { label: t('drills.categories.groundstrokes'), value: 'groundstrokes' },
    { label: t('drills.categories.serve'), value: 'serve' },
    { label: t('drills.categories.netplay'), value: 'netplay' },
    { label: t('drills.categories.footwork'), value: 'footwork' },
    { label: t('drills.categories.mental'), value: 'mental' },
  ];

  // Load bookmarks on mount
  useEffect(() => {
    loadBookmarks();
  }, []);

  // Save bookmarks whenever they change
  useEffect(() => {
    const saveBookmarks = async () => {
      try {
        await AsyncStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarkedDrills));
      } catch (error) {
        console.error('Error saving bookmarks:', error);
      }
    };

    if (bookmarkedDrills.length >= 0) { // Only save if state is initialized
      saveBookmarks();
    }
  }, [bookmarkedDrills]);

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

  const loadBookmarks = async () => {
    try {
      const saved = await AsyncStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (saved) {
        setBookmarkedDrills(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading bookmarks:', error);
    }
  };

  const handleBookmarkToggle = (index: number) => {
    setBookmarkedDrills(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const drillList = [
    {
      image: require('../../../assets/images/drills-img.png'),
      title: t('drills.drillList.crossCourtRally.title'),
      description: t('drills.drillList.crossCourtRally.description'),
      category: t('drills.difficultyLevels.beginner'),
      drillCategory: 'groundstrokes',
      rating: '4.8',
      time: 15,
    },
    {
      image: require('../../../assets/images/drills-img.png'),
      title: t('drills.drillList.servePractice.title'),
      description: t('drills.drillList.servePractice.description'),
      category: t('drills.difficultyLevels.intermediate'),
      drillCategory: 'serve',
      rating: '4.5',
      time: 20,
    },
    {
      image: require('../../../assets/images/drills-img.png'),
      title: t('drills.drillList.advancedFootwork.title'),
      description: t('drills.drillList.advancedFootwork.description'),
      category: t('drills.difficultyLevels.advanced'),
      drillCategory: 'footwork',
      rating: '4.9',
      time: 25,
    },
    {
      image: require('../../../assets/images/drills-img.png'),
      title: t('drills.drillList.baselineDrill.title'),
      description: t('drills.drillList.baselineDrill.description'),
      category: t('drills.difficultyLevels.beginner'),
      drillCategory: 'groundstrokes',
      rating: '4.6',
      time: 15,
    },
    {
      image: require('../../../assets/images/drills-img.png'),
      title: t('drills.drillList.volleyTraining.title'),
      description: t('drills.drillList.volleyTraining.description'),
      category: t('drills.difficultyLevels.intermediate'),
      drillCategory: 'netplay',
      rating: '4.7',
      time: 18,
    },
    {
      image: require('../../../assets/images/drills-img.png'),
      title: t('drills.drillList.mentalToughness.title'),
      description: t('drills.drillList.mentalToughness.description'),
      category: t('drills.difficultyLevels.advanced'),
      drillCategory: 'mental',
      rating: '4.8',
      time: 30,
    },
  ];

  const difficulties = [
    { label: t('drills.difficultyLevels.all'), value: 'all', flex: 0.2 },
    { label: t('drills.difficultyLevels.beginner'), value: 'beginner', flex: 0.25 },
    { label: t('drills.difficultyLevels.intermediate'), value: 'intermediate', flex: 0.3 },
    { label: t('drills.difficultyLevels.advanced'), value: 'advanced', flex: 0.25 },
  ];

  // Filter drills based on search query, selected difficulty AND category
  const filteredDrills = drillList.filter(drill => {
    const matchesDifficulty = selectedDifficulty === 'all' ||
      drill.category.toLowerCase() === selectedDifficulty;

    const matchesCategory = !selectedCategory ||
      drill.drillCategory === selectedCategory;

    const matchesSearch = !searchQuery ||
      drill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      drill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      drill.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      drill.drillCategory.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesDifficulty && matchesCategory && matchesSearch;
  });

  return (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1,  paddingBottom: insets.bottom + 70 }}>
      {/* 🔹 Header Section */}
      <View style={styles.headerContainer}>
        <Image
          source={isDark ? require('../../../assets/images/drills-bluebg.png') : require('../../../assets/images/drills-bg.png')}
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
                  {t('home.welcome')}
                </Text>
                <Text className='text-[#EAFDE7] dark:text-[#ff]' style={[styles.nameText, { fontFamily: Fonts.oswald }]}>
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
                    width: 18,
                    height: 18,
                    tintColor: isDark ? 'rgba(0, 212, 237, 1)' : ''

                  }}
                />
                {/* Language Badge */}

              </TouchableOpacity>

              <Image
                source={isDark ? require('../../../assets/icons/notification-green.png') : require('../../../assets/icons/notification-icon.png')}
                style={{
                  width: 18,
                  height: 18,
                  tintColor: isDark ? 'rgba(0, 212, 237, 1)' : ''

                }}
              />
            </View>
          </View>

          <View className='px-5'>
            <Text className='text-[#EAFDE7] dark:text-[#fff] text-2xl font-medium' style={{ fontFamily: Fonts.oswald }}>
              {t('drills.title')}
            </Text>
            <DateSelector selectedDate={selectedDate} onDateSelect={setSelectedDate} />
          </View>
        </SafeAreaView>
      </View>

      {/* 🔹 Content BELOW the header */}
      <View className='bg-[#eafde7] dark:bg-[#0A1931] p-5' style={{ flexGrow: 1, backgroundColor: isDark ? '#0A1931' : '#eafde7' }}>
        <View
          style={[
            isDark ? styles.searchContainerDark : styles.searchContainer,
            {
              shadowColor: '#000',
              shadowOffset: { width: 2, height: 4 },
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 8,
            },
          ]}
          >

          <Image
            source={isDark ? require('../../../assets/icons/search-dark.png') : require('../../../assets/icons/search-light.png')}
            style={[
              styles.searchIcon,
              { tintColor: isDark ? '#00D4ED' : '' }
            ]}
          />
          <TextInput
            placeholder={t('drills.searchPlaceholder')}
            style={[styles.searchInput, { color: isDark ? '#fff' : '#000' }]}
            placeholderTextColor={isDark ? "#EAFDE7/20" : '#666'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <CustomPicker
          label={t('drills.categoryLabel')}
          options={categories}
          value={selectedCategory}
          onChange={setSelectedCategory}
          placeholder={t('drills.selectCategory')}
          modalTitle={t('drills.selectCategory')}
          dropdownIcon={require('../../../assets/icons/dropdown-icon.png')}
        />

        <View className='my-4'>
          <Text style={{ fontFamily: Fonts.oswald }} className='text-base text-[#043F2E] dark:text-[#fff]'>
            {t('drills.difficulty')}
          </Text>

          <View style={{ width: '100%' }} className='gap-3 py-3 flex flex-row'>
            {difficulties.map((difficulty) => (
              <TouchableOpacity
                key={difficulty.value}
                style={{ flex: difficulty.flex }}
                onPress={() => setSelectedDifficulty(difficulty.value)}
              >
                <Text
                  className={`px-3 text-center rounded-full py-1.5 ${selectedDifficulty === difficulty.value
                    ? 'bg-[#3A7717] text-[#EAFDE7] dark:bg-[#00D4ED] dark:text-[#0A1931]'
                    : 'bg-[#3A7717]/30 text-[#3A7717] dark:bg-[#00D4ED]/30 dark:text-[#0A1931]'
                    }`}
                  style={{ fontFamily: Fonts.oswald, minHeight: 32 }}
                  numberOfLines={1}
                  adjustsFontSizeToFit={true}
                  minimumFontScale={0.7}
                >
                  {difficulty.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className='px-2'>
          {filteredDrills.length > 0 ? (
            filteredDrills.map((item, index) => {
              const originalIndex = drillList.indexOf(item);
              return (
                <View
                  key={originalIndex}
                  className='flex flex-row mb-4'
                  style={{
                    shadowColor: '#000',
                    shadowOffset: {
                      width: 2,
                      height: 4,
                    },
                    shadowOpacity: 0.55,
                    shadowRadius: 10,
                    elevation: 8,
                  }}
                >
                  <Image
                    source={item.image}
                    style={{ width: 105, height: 98, borderTopLeftRadius: 12, borderBottomLeftRadius: 12 }}
                  />
                  <View className='bg-[#01312D]/30 dark:bg-[#122442]/30 rounded-r-xl px-3.5 py-3 flex-1 flex justify-between' style={{ height: 98 }}>
                    {/* Header with title and bookmark */}
                    <View className='flex flex-row items-start justify-between mb-1'>
                      <Text 
                        className='text-[#043F2E] dark:text-[#fff] text-sm flex-1 pr-2' 
                        style={{ fontFamily: Fonts.oswald, fontWeight: 500 }}
                        numberOfLines={2}
                      >
                        {item.title}
                      </Text>
                      <TouchableOpacity onPress={() => handleBookmarkToggle(originalIndex)} style={{ marginTop: 2 }}>
                        {bookmarkedDrills.includes(originalIndex) ? (
                          <Image
                            source={require('../../../assets/icons/filled-bookmark.png')}
                            style={{ width: 10, height: 12.5, tintColor: isDark ? '#00D4ED' : '' }}
                          />
                        ) : (
                          <Image
                            source={require('../../../assets/icons/bookmark-icon.png')}
                            style={{ width: 10, height: 12.5, tintColor: isDark ? '#00D4ED' : '' }}
                          />
                        )}
                      </TouchableOpacity>
                    </View>

                    {/* Description */}
                    <View className='flex-1 mb-2'>
                      <Text 
                        className='text-xs font-normal text-[#043F2E] dark:text-[#fff] leading-4' 
                        style={{ fontFamily: Fonts.oswald }}
                        numberOfLines={2}
                      >
                        {item.description}
                      </Text>
                    </View>

                    {/* Bottom section with metadata and start button */}
                    <View className='flex flex-row items-center justify-between'>
                      <View className='flex flex-row items-center gap-2 flex-1'>
                        <View className='flex flex-row gap-1 items-center'>
                          <Image
                            source={require('../../../assets/icons/clock-icon.png')}
                            style={{
                              width: 12,
                              height: 12,
                              tintColor: isDark ? '#00D4ED' : undefined
                            }}
                          />
                          <Text style={{ fontFamily: Fonts.oswald }} className='text-[#043F2E] dark:text-[#fff] text-xs'>
                            {item.time} {t('drills.min')}
                          </Text>
                        </View>

                        <Text className='px-2 py-1 bg-[#3A7717]/30 rounded-full text-xs text-[#3A7717] dark:text-[#fff] dark:bg-[#16315B]/30' style={{ fontFamily: Fonts.oswald }}>
                          {item.category}
                        </Text>

                        <View className='flex items-center flex-row gap-1'>
                          <Image source={require('../../../assets/icons/star-icon.png')} style={{
                            width: 8, height: 8,
                            tintColor: isDark ? '#00D4ED' : undefined
                          }} />
                          <Text className='text-xs text-[#043F2E] dark:text-[#FFF]' style={{ fontFamily: Fonts.oswald }}>
                            {item.rating}
                          </Text>
                        </View>
                      </View>

                      <TouchableOpacity className='bg-[#3A7717] dark:bg-[#00D4ED] px-3 py-1 rounded-full ml-2'>
                        <Text className='text-xs text-[#EAFDE7] dark:text-[#0A1931]' style={{ fontFamily: Fonts.oswald }}>
                          {t('drills.start')}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              );
            })
          ) : (
            <View className='py-10 items-center'>
              <Text style={{ fontFamily: Fonts.oswald }} className='text-[#043F2E] dark:text-[#fff] text-base'>
                {t('drills.noDrillsFound')}
              </Text>
            </View>
          )}
        </View>
      </View>

      <LanguageModal
        visible={showLanguageModal}
        onClose={() => setShowLanguageModal(false)}
        isDark={isDark}
      />
    </ScrollView>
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
    gap: 12,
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
    width: 24,
    height: 24,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchContainerDark: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0C1C36',
    borderRadius: 12,
    paddingHorizontal: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontFamily: Fonts.oswald,
    height: 40,
    fontSize: 16,
  },
});