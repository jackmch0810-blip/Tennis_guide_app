import {  useEffect, useRef } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ImageStyle,
  Animated,
  StyleProp,
  ScrollView,
} from "react-native";
import { Fonts } from '@/constants/theme';
import { Image } from 'expo-image';
import { useColorScheme } from 'nativewind';

interface DateSelectorProps {
  selectedDate: number;
  onDateSelect: (index: number) => void;
}

const DateSelector = ({ selectedDate, onDateSelect }: DateSelectorProps) => {
  const { colorScheme } = useColorScheme();
  const iconOpacity = useRef(new Animated.Value(1)).current;
  const isDark = colorScheme === 'dark';
  
  // Generate dates for the current week
  const generateWeekDates = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const currentDay = today.getDay();

    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - currentDay);

    const weekDates = [];

    const drillStatus = [true, false, true, null, null, null, null]; // Example data

    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + i);

      weekDates.push({
        day: days[i],
        date: date.getDate(),
        fullDate: date,
        completed: drillStatus[i],
      });
    }

    return weekDates;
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

  const weekDates = generateWeekDates();
  const today = new Date().setHours(0, 0, 0, 0);

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {weekDates.map((item, index) => {
          const itemDate = item.fullDate.setHours(0, 0, 0, 0);
          const isToday = itemDate === today;
          const isSelected = selectedDate === index;

          // View-only styles
          const cardStyle: StyleProp<ViewStyle>[] = [styles.dateCard];
          if (isToday && !isDark) {
            cardStyle.push(styles.dateCardToday);
          } else if (isToday && isDark) {
            cardStyle.push(styles.dateCardTodayDark);
          }
          if (isSelected && !isToday) cardStyle.push(styles.dateCardSelectedBorder);

          // Date number container styles
          const dateNumberContainerStyle: StyleProp<ViewStyle>[] = [styles.dateNumberContainer];
          if (isToday && !isDark) {
            dateNumberContainerStyle.push(styles.dateNumberContainerToday);
          } else if (isToday && isDark) {
            dateNumberContainerStyle.push(styles.dateNumberContainerTodayDark);
          }

          // Text-only styles
          const textStyle: StyleProp<TextStyle>[] = [styles.dayName];
          if (isToday) textStyle.push(styles.textToday);

          return (
            <TouchableOpacity
              key={index}
              onPress={() => onDateSelect(index)}
              style={styles.dateCardWrapper}
            >
              <View style={cardStyle}>
                <View style={dateNumberContainerStyle}>
                  <Text 
                    style={styles.dateNumber} 
                    className={isToday ? 'text-[#3A7717] dark:text-[#0A1931]' : 'text-[#EAFDE7]'}
                  >
                    {String(item.date).padStart(2, '0')}
                  </Text>
                </View>
                <Text style={textStyle} className={isToday ? 'text-[#3A7717] dark:text-[#0A1931]' : 'text-white'}>
                  {item.day}
                </Text>
                <Image
                  source={
                    itemDate >= today
                      ? require('../assets/icons/empty-checkbox.png')
                      : item.completed === true
                        ? require('../assets/icons/succes-checkboxicon.png')
                        : item.completed === false
                          ? require('../assets/icons/fail-checkboxicon.png')
                          : require('../assets/icons/empty-checkbox.png')
                  }
                  style={styles.checkboxIcon}
                />
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  } as ViewStyle,
  scrollContent: {
    gap: 12,
  } as ViewStyle,
  dateCardWrapper: {
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: '#EAFDE7',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 7,
    elevation: 5,
  } as ViewStyle,
  dateCard: {
    width: 60,
    height: 100,
    borderRadius: 30,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingVertical: 6,
    backgroundColor: 'rgba(83,93,103,0.3)',
  } as ViewStyle,
  dateCardToday: {
    backgroundColor: '#EAFDE7',
  } as ViewStyle,
  dateCardTodayDark: {
  backgroundColor: '#00D4ED', // <- your requested dark mode bg
} as ViewStyle,

  dateCardSelectedBorder: {
    borderWidth: 2,
    borderColor: '#3A7717',
  } as ViewStyle,
  dateNumberContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(1, 49, 45, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  } as ViewStyle,
  dateNumberContainerToday: {
    // backgroundColor: '#3A7717',
  } as ViewStyle,
  dateNumberContainerTodayDark: {
    backgroundColor: 'rgba(1, 49, 45, 0.3)',
  } as ViewStyle,
  dateNumber: {
    fontSize: 19,
    fontWeight: '700',
    fontFamily: Fonts.oswald,
  } as TextStyle,
  dayName: {
    fontSize: 12,
    fontWeight: '500',
    fontFamily: Fonts.oswald,
  } as TextStyle,
  textToday: {
  } as TextStyle,
  checkboxIcon: {
    width: 13,
    height: 13,
    marginTop: 2,
  } as ImageStyle,
});

export default DateSelector;