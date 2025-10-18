// import React, { useEffect, useReducer, useRef } from 'react';
// import { useColorScheme as useNativeWindColorScheme } from 'nativewind';
// import {
//   StyleSheet,
//   View,
//   Text,
//   LayoutChangeEvent,
//   Image,
//   Animated as RNAnimated
// } from 'react-native';
// import { Tabs } from 'expo-router';
// import { BottomTabBarProps, BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// // svg
// import Svg, { Path, G } from 'react-native-svg';
// // reanimated
// import Animated, {
//   useAnimatedStyle,
//   withTiming,
//   useDerivedValue,
//   withSpring,
//   withSequence,
//   useSharedValue
// } from 'react-native-reanimated';

// // Your existing components/icons
// import { HapticTab } from '@/components/haptic-tab';
// import { Colors, Fonts } from '@/constants/theme';
// import { useColorScheme } from '@/hooks/use-color-scheme';
// import CustomTabBarButton from '@/components/CustomTabBarButton';
// // ------------------------------------------------------------------

// const AnimatedSvg = Animated.createAnimatedComponent(Svg);

// // ------------------------------------------------------------------

// const AnimatedTabBar = ({ state: { index: activeIndex, routes }, navigation, descriptors }: BottomTabBarProps) => {
//   const { bottom } = useSafeAreaInsets();
//   const { colorScheme } = useNativeWindColorScheme();
//   const isDark = colorScheme === 'dark';

//   // Create refs for each tab's Lottie animation
//   const lottieRefs = useRef<(any)[]>(routes.map(() => React.createRef())).current;

//   // Define colors based on theme
//   const bgColor = isDark ? '#0A1931' : '#34A353';
//   const bubbleBorderColor = isDark ? '#00D4ED' : '#EAFDE7';
//   const labelColor = isDark ? '#00D4ED' : '#01312D';
//   const inactiveIconColor = isDark ? '#4A7FA7' : '#FFFFFF';

//   // Shared value for bubble scale animation
//   const bubbleScale = useSharedValue(1);

//   // get information about the components position on the screen -----

//   const reducer = (state: any, action: { x: number, index: number }) => {
//     // Add the new value to the state
//     return [...state, { x: action.x, index: action.index }];
//   };

//   const [layout, dispatch] = useReducer(reducer, []);

//   const handleLayout = (event: LayoutChangeEvent, index: number) => {
//     dispatch({ x: event.nativeEvent.layout.x, index });
//   };

//   // Handle Lottie animation when active tab changes (only for Lottie icons)
//   useEffect(() => {
//     const activeRef = lottieRefs[activeIndex];
//     if (activeRef?.current && typeof activeRef.current.play === 'function') {
//       activeRef.current.play();
//     }
//   }, [activeIndex, lottieRefs]);

//   // Trigger bubble animation when tab changes
//   useEffect(() => {
//     bubbleScale.value = withSequence(
//       withSpring(0.85, { damping: 10, stiffness: 400 }),
//       withSpring(1.1, { damping: 10, stiffness: 400 }),
//       withSpring(1, { damping: 12, stiffness: 300 })
//     );
//   }, [activeIndex, bubbleScale]);



//   const xOffset = useDerivedValue(() => {
//     if (layout.length !== routes.length) return 0;
//     return [...layout].find(({ index }) => index === activeIndex)!.x - 39;
//   }, [activeIndex, layout]);

//   const bubbleXOffset = useDerivedValue(() => {

//     if (layout.length !== routes.length) return 0;

//     return [...layout].find(({ index }) => index === activeIndex)!.x + 30 - 30; // Center the 60px bubble
//   }, [activeIndex, layout]);

//   const animatedStyles = useAnimatedStyle(() => {
//     return {
//       // translateX to the calculated offset with a smooth transition
//       transform: [{ translateX: withSpring(xOffset.value, { damping: 15, stiffness: 150 }) }],
//       // Scale the background in/out
//       opacity: withTiming(1, { duration: 250 }),
//     };
//   });

//   const bubbleAnimatedStyles = useAnimatedStyle(() => {
//     return {
//       transform: [
//         { translateX: withSpring(bubbleXOffset.value, { damping: 15, stiffness: 150 }) },
//         { scale: bubbleScale.value }
//       ],
//       opacity: 1,
//     };
//   });

//   const iconOpacity = useRef(new RNAnimated.Value(1)).current;

//   // Smooth icon transition
//   useEffect(() => {
//     RNAnimated.sequence([
//       RNAnimated.timing(iconOpacity, {
//         toValue: 0,
//         duration: 100,
//         useNativeDriver: true,
//       }),
//       RNAnimated.timing(iconOpacity, {
//         toValue: 1,
//         duration: 100,
//         useNativeDriver: true,
//       }),
//     ]).start();
//   }, [colorScheme, iconOpacity]);

//   return (
//     <View style={[isDark ? styles.tabBarDark : styles.tabBar, { paddingBottom: bottom }]}>
//       {/* Cut-out background SVG - stays at tab bar level */}
//       <AnimatedSvg
//         width={138}
//         height={89}
//         viewBox="0 0 138 89"
//         style={[styles.curvedBackground, animatedStyles]}
//       >
//         <G>
//           <Path
//             fill={bgColor}
//             d="M0 0 L0 70 Q0 89 19 89 L119 89 Q138 89 138 70 L138 0 Z"
//           />
//         </G>
//       </AnimatedSvg>

//       {/* Floating circular bubble - elevated above */}
//       <Animated.View style={[styles.floatingBubble, bubbleAnimatedStyles]}>
//         <View style={[styles.bubbleCircle, { backgroundColor: bgColor, borderColor: bubbleBorderColor }]}>
//           {/* Render the active tab's Lottie icon inside the bubble */}
//           {routes.map((route, index) => {
//             if (index !== activeIndex) return null;
//             const { options } = descriptors[route.key];

//             return (
//               <View key={route.key} style={styles.bubbleContent}>
//                 <View style={styles.bubbleIcon}>
//                   {/* @ts-ignore */}
//                   {options.tabBarIcon ? options.tabBarIcon({ ref: lottieRefs[index], focused: true }) : <Text>?</Text>}
//                 </View>
//                 <Text style={[styles.bubbleLabel, { color: labelColor }]}>{options.title}</Text>
//               </View>
//             );
//           })}
//         </View>
//       </Animated.View>

//       <View style={styles.tabBarContainer}>
//         {routes.map((route, index) => {
//           const active = index === activeIndex;
//           const { options } = descriptors[route.key];

//           return (
//             <TabBarComponent
//               key={route.key}
//               active={active}
//               options={options}
//               onLayout={(e) => handleLayout(e, index)}
//               onPress={() => navigation.navigate(route.name)}
//               lottieRef={lottieRefs[index]}
//               isDark={isDark}
//               labelColor={labelColor}
//               inactiveIconColor={inactiveIconColor}
//             />
//           );
//         })}
//       </View>
//     </View>
//   );
// };

// // ------------------------------------------------------------------

// type TabBarComponentProps = {
//   active?: boolean;
//   options: BottomTabNavigationOptions;
//   onLayout: (e: LayoutChangeEvent) => void;
//   onPress: () => void;
//   lottieRef: React.RefObject<any>;
//   isDark: boolean;
//   labelColor: string;
//   inactiveIconColor?: string;
// };

// const TabBarComponent = ({ active, options, onLayout, onPress, lottieRef, isDark, labelColor, inactiveIconColor }: TabBarComponentProps) => {
//   // Shared value for icon scale animation
//   const iconScale = useSharedValue(1);

//   // Handle lottie animation when this tab becomes active (only for Lottie icons)
//   useEffect(() => {
//     if (active && lottieRef?.current && typeof lottieRef.current.play === 'function') {
//       lottieRef.current.play();
//     }
//   }, [active, lottieRef]);

//   // Trigger icon scale animation when becoming inactive
//   useEffect(() => {
//     if (!active) {
//       iconScale.value = withSequence(
//         withSpring(1.2, { damping: 10, stiffness: 400 }),
//         withSpring(1, { damping: 12, stiffness: 300 })
//       );
//     }
//   }, [active]);

//   // animations ------------------------------------------------------

//   const animatedComponentCircleStyles = useAnimatedStyle(() => {
//     return {
//       transform: [
//         {
//           scale: withTiming(active ? 1 : 0, { duration: 250 })
//         }
//       ]
//     };
//   });

//   const animatedIconContainerStyles = useAnimatedStyle(() => {
//     return {
//       // Icon appears instantly when active (opacity 0), visible when inactive
//       opacity: active ? 0 : 0.7,
//       transform: [
//         {
//           translateY: active ? -25 : 0
//         },
//         {
//           scale: iconScale.value
//         }
//       ]
//     };
//   });

//   const animatedLabelStyles = useAnimatedStyle(() => {
//     return {
//       opacity: withTiming(active ? 0 : 0.6, { duration: 250 }),
//     };
//   });

//   return (
//     <HapticTab onPress={onPress} onLayout={onLayout} style={[styles.component, { zIndex: active ? 10 : 1 }]}>
//       <Animated.View
//         style={[styles.componentCircle, animatedComponentCircleStyles]}
//       />
//       <Animated.View style={[styles.iconContainer, animatedIconContainerStyles]}>
//         {/* @ts-ignore */}
//         {options.tabBarIcon ? options.tabBarIcon({ ref: lottieRef, focused: active }) : <Text>?</Text>}
//       </Animated.View>
//       <Animated.Text style={[styles.label, animatedLabelStyles, { color: labelColor }]}>
//         {options.title}
//       </Animated.Text>
//     </HapticTab>
//   );
// };

// // ------------------------------------------------------------------

// export default function TabLayout() {
//   const colorScheme = useColorScheme();
//   const { colorScheme: nativeColorScheme } = useNativeWindColorScheme();
//   const isDark = nativeColorScheme === 'dark';
//   const inactiveIconColor = isDark ? '#4A7FA7' : '#FFFFFF';

//   return (
//     <Tabs
//       tabBar={(props) => <AnimatedTabBar {...props} />}
//       screenOptions={{
//         tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
//         headerShown: false,
//       }}>
//       <Tabs.Screen
//         name="index"
//         options={{
//           title: 'Home',
//           headerShown: false,
//           tabBarButton: props => CustomTabBarButton {...props} />

//           // @ts-ignore - Custom ref prop for consistency with Lottie
//           tabBarIcon: ({ ref, focused, color, size }) => (
//             <Image
//               source={require('../../../assets/icons/home-icon.png')}
//               style={[
//                 styles.icon,
//                 {
//                   tintColor: focused ? isDark ? '#4A7FA7' : '#fff' : inactiveIconColor,

//                 }
//               ]}
//               resizeMode="contain"
//             />
//           ),
//         }}
//       />
//       <Tabs.Screen
//         name="drills"
//         options={{
//           title: 'Drills',
//           tabBarButton: props => CustomTabBarButton {...props} />

//           // @ts-ignore - Custom ref prop for consistency with Lottie
//           tabBarIcon: ({ ref, focused, color, size }) => (
//             <Image
//               source={require('../../../assets/icons/drill-icon.png')}
//               style={[
//                 styles.icon,
//                 {
//                   tintColor: focused ? isDark ? '#4A7FA7' : '#fff' : inactiveIconColor,


//                 }
//               ]}
//               resizeMode="contain"
//             />
//           ),
//         }}
//       />

//       <Tabs.Screen
//         name="program"
//         options={{
//           title: 'Programs',
//           tabBarButton: props => CustomTabBarButton {...props} />
//           // @ts-ignore - Custom ref prop for consistency with Lottie
//       tabBarIcon: ({ref, focused, color, size}) => (
//       <Image
//         source={require('../../../assets/icons/progress-icon2.png')}
//         style={[
//           styles.icon,
//           {
//             tintColor: focused ? isDark ? '#4A7FA7' : '#fff' : inactiveIconColor,

//           }
//         ]}
//         resizeMode="contain"
//       />
//       ),
//         }}
//       />
//       <Tabs.Screen
//         name="training"
//         options={{
//           title: 'Training',
//           tabBarButton: props => CustomTabBarButton {...props} />

//           // @ts-ignore - Custom ref prop for consistency with Lottie
//           tabBarIcon: ({ ref, focused, color, size }) => (
//             <Image
//               source={require('../../../assets/icons/training-icon2.png')}
//               style={[
//                 styles.icon,
//                 {
//                   tintColor: focused ? isDark ? '#4A7FA7' : '#fff' : inactiveIconColor,

//                 }
//               ]}
//               resizeMode="contain"
//             />
//           ),
//         }}
//       />

//       <Tabs.Screen
//         name="profile"
//         options={{
//           title: 'Profile',
//           tabBarButton: props => CustomTabBarButton {...props} />

//           // @ts-ignore - Custom ref prop for consistency with Lottie
//           tabBarIcon: ({ ref, focused, color, size }) => (
//             <Image
//               source={require('../../../assets/icons/profile-icon.png')}
//               style={[
//                 styles.icon,
//                 {
//                   tintColor: focused ? '#FFFFFF' : inactiveIconColor,
//                 }
//               ]}
//               resizeMode="contain"
//             />
//           ),
//         }}
//       />
//     </Tabs>
//   );
// }

// // ------------------------------------------------------------------

// const styles = StyleSheet.create({
//   tabBar: {
//     backgroundColor: '#34A353',
//     position: 'relative',
//   },

//   tabBarDark: {
//     backgroundColor: '#0A1931',
//     position: 'relative',
//   },

//   curvedBackground: {
//     position: 'absolute',
//     top: 0,
//     zIndex: 1,
//   },
//   floatingBubble: {
//     position: 'absolute',
//     top: -35,
//     zIndex: 3,
//     width: 60,
//     height: 60,
//   },
//   bubbleCircle: {
//     width: 70,
//     height: 70,
//     borderRadius: 50,
//     borderWidth: 6,
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 6,
//     },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 30,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   bubbleContent: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   bubbleIcon: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 2,
//   },
//   bubbleLabel: {
//     fontSize: 9,
//     fontFamily: Fonts.oswald,
//     fontWeight: '600',
//     textAlign: 'center',
//   },
//   tabBarContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-evenly',
//     zIndex: 2,
//   },
//   component: {
//     height: 60,
//     width: 60,
//     marginTop: -5,
//   },
//   componentCircle: {
//     flex: 1,
//     borderRadius: 30,
//     backgroundColor: 'transparent',
//   },
//   iconContainer: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     justifyContent: 'center',
//     alignItems: 'center'
//   },
//   icon: {
//     height: 26,
//     width: 26,
//   },
//   label: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     textAlign: 'center',
//     fontFamily: Fonts.oswald,
//     fontSize: 10,
//     fontWeight: '600',
//   }
// });
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AnimatedTabBar, { TabsConfigsType } from 'curved-bottom-navigation-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Image, StyleSheet, View, Text } from 'react-native';
import Animated, { useAnimatedStyle, interpolate, SharedValue } from 'react-native-reanimated';
import HomeScreen from '.';
import TabFourScreen from './profile';
import TabThreeScreen from './drills';
import TabTwoScreen from './program';
import TabFiveScreen from './training';
import { Fonts } from '@/constants/theme';
import { useColorScheme as useNativeWindColorScheme } from 'nativewind';

const Tab = createBottomTabNavigator();

// Create icon with embedded label for floating bubble
const TabIcon = ({ 
  iconSource, 
  focused, 
  isDark, 
  inactiveIconColor, 
  label 
}: { 
  iconSource: any, 
  focused: boolean, 
  isDark: boolean, 
  inactiveIconColor: string,
  label: string 
}) => {
  return (
    <View style={styles.iconContainer}>
      <Image
        source={iconSource}
        style={[
          styles.icon,
          {
            tintColor: focused ? (isDark ? '#00D4ED' : '#fff') : inactiveIconColor,
          }
        ]}
        resizeMode="contain"
      />
      {focused && (
        <Text style={[styles.iconLabel, { color: isDark ? '#00D4ED' : '#fff' }]}>
          {label}
        </Text>
      )}
    </View>
  );
};

// Animated title for the bar
const AnimatedTitle = ({ 
  progress, 
  title, 
  activeColor, 
  inactiveColor 
}: { 
  progress: SharedValue<number>, 
  title: string, 
  activeColor: string,
  inactiveColor: string 
}) => {
  const animatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      progress.value,
      [0, 1],
      [1, 1]
    );
    
    const color = interpolate(
      progress.value,
      [0, 1],
      [0, 1]
    );
    
    return {
      opacity,
    };
  });

  const colorStyle = useAnimatedStyle(() => {
    return {
      color: progress.value > 0.5 ? activeColor : inactiveColor,
    };
  });

  return (
    <Animated.Text style={[styles.title, animatedStyle, colorStyle]}>
      {title}
    </Animated.Text>
  );
};

export default function TabLayout() {
  const { colorScheme } = useNativeWindColorScheme();
  const isDark = colorScheme === 'dark';
  const bgColor = isDark ? '#0A1931' : '#34A353';
  const activeLabelColor = isDark ? '#00D4ED' : '#fff';
  const inactiveLabelColor = isDark ? '#4A7FA7' : '#A8D5A8';
  const inactiveIconColor = isDark ? '#4A7FA7' : '#FFFFFF';
  const dotColor = isDark ? '#0A1931' : '#34A353';

  const tabs: TabsConfigsType = {
    Home: {
      icon: ({ progress, focused }) => (
        <TabIcon 
          iconSource={require('../../../assets/icons/home-icon.png')}
          focused={focused}
          isDark={isDark}
          inactiveIconColor={inactiveIconColor}
          label="Home"
        />
      ),
      renderTitle: ({ progress, title }) => (
        <AnimatedTitle 
          progress={progress} 
          title={title} 
          activeColor={activeLabelColor}
          inactiveColor={inactiveLabelColor}
        />
      ),
    },
    Drills: {
      icon: ({ progress, focused }) => (
        <TabIcon 
          iconSource={require('../../../assets/icons/drill-icon.png')}
          focused={focused}
          isDark={isDark}
          inactiveIconColor={inactiveIconColor}
          label="Drills"
        />
      ),
      renderTitle: ({ progress, title }) => (
        <AnimatedTitle 
          progress={progress} 
          title={title} 
          activeColor={activeLabelColor}
          inactiveColor={inactiveLabelColor}
        />
      ),
    },
    Program: {
      icon: ({ progress, focused }) => (
        <TabIcon 
          iconSource={require('../../../assets/icons/progress-icon2.png')}
          focused={focused}
          isDark={isDark}
          inactiveIconColor={inactiveIconColor}
          label="Program"
        />
      ),
      renderTitle: ({ progress, title }) => (
        <AnimatedTitle 
          progress={progress} 
          title={title} 
          activeColor={activeLabelColor}
          inactiveColor={inactiveLabelColor}
        />
      ),
    },
    Training: {
      icon: ({ progress, focused }) => (
        <TabIcon 
          iconSource={require('../../../assets/icons/training-icon2.png')}
          focused={focused}
          isDark={isDark}
          inactiveIconColor={inactiveIconColor}
          label="Training"
        />
      ),
      renderTitle: ({ progress, title }) => (
        <AnimatedTitle 
          progress={progress} 
          title={title} 
          activeColor={activeLabelColor}
          inactiveColor={inactiveLabelColor}
        />
      ),
    },
    Profile: {
      icon: ({ progress, focused }) => (
        <TabIcon 
          iconSource={require('../../../assets/icons/profile-icon.png')}
          focused={focused}
          isDark={isDark}
          inactiveIconColor={inactiveIconColor}
          label="Profile"
        />
      ),
      renderTitle: ({ progress, title }) => (
        <AnimatedTitle 
          progress={progress} 
          title={title} 
          activeColor={activeLabelColor}
          inactiveColor={inactiveLabelColor}
        />
      ),
    },
  };

  return (
    <SafeAreaProvider>
      <Tab.Navigator
        tabBar={props => (
          <AnimatedTabBar 
            tabs={tabs} 
            barColor={bgColor}
            dotColor={dotColor}
            dotSize={70}
            duration={500}
            titleShown={true}
            {...props} 
          />
        )}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Tab.Screen
          name="Drills"
          component={TabThreeScreen}
          options={{ headerShown: false }}
        />
        <Tab.Screen
          name="Program"
          component={TabTwoScreen}
          options={{ headerShown: false }}
        />
        <Tab.Screen
          name="Training"
          component={TabFiveScreen}
          options={{ headerShown: false }}
        />
        <Tab.Screen
          name="Profile"
          component={TabFourScreen}
          options={{ headerShown: false }}
        />
      </Tab.Navigator>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 24,
    height: 24,
  },
  iconLabel: {
    fontSize: 10,
    fontWeight: '700',
    fontFamily: Fonts.oswald,
    marginTop: 4,
    textAlign: 'center',
  },
  title: {
    fontSize: 10,
    fontWeight: '600',
    fontFamily: Fonts.oswald,
    marginTop: 3,
  },
});