import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
  Dimensions,
  Animated,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RootStackParamList } from '../../navigation/types';
import { onboardingData } from '../../data/onboardingData';
import { Colors } from '../../constants/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const { width, height } = Dimensions.get('window');
const isSmall = height < 700;
const isMedium = height >= 700 && height < 800;

const slideImages: Record<string, any> = {
  onboarding1: require('../../assets/images/onboarding/onboarding1.png'),
  onboarding2: require('../../assets/images/onboarding/onboarding2.png'),
  onboarding3: require('../../assets/images/onboarding/onboarding3.png'),
  onboarding4: require('../../assets/images/onboarding/onboarding4.png'),
  onboarding5: require('../../assets/images/onboarding/onboarding5.png'),
};

const OnboardingScreen = ({ navigation }: Props) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const slide = onboardingData[currentIndex];
  const isLast = currentIndex === onboardingData.length - 1;

  const animateTransition = (callback: () => void) => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: -30,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      callback();
      slideAnim.setValue(30);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const goToMain = async () => {
    await AsyncStorage.setItem('onboarding_done', 'true');
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainApp' }],
    });
  };

  const handleNext = async () => {
    if (isLast) {
      await goToMain();
    } else {
      animateTransition(() => setCurrentIndex(i => i + 1));
    }
  };

  const handleSkip = async () => {
    await goToMain();
  };

  const imageSize = isSmall ? width * 0.48 : isMedium ? width * 0.55 : width * 0.62;
  const skipTop = isSmall ? 52 : isMedium ? 62 : 70;
  const contentMarginTop = isSmall ? 130 : isMedium ? 150 : 165;
  const footerBottom = isSmall ? 40 : isMedium ? 52 : 62;

  return (
    <ImageBackground
      source={require('../../assets/images/backgrounds/loader_bg.png')}
      style={styles.container}
      resizeMode="cover"
    >
      <TouchableOpacity
        style={[styles.skip, { top: skipTop }]}
        onPress={handleSkip}
        activeOpacity={0.8}
      >
        <Text style={[styles.skipText, isSmall && { fontSize: 12 }]}>Skip</Text>
      </TouchableOpacity>

      <Animated.View
        style={[
          styles.imageWrapper,
          {
            marginTop: contentMarginTop,
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <Image
          source={slideImages[slide.image]}
          style={{ width: imageSize, height: imageSize }}
          resizeMode="contain"
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.contentBox,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            marginTop: isSmall ? 10 : isMedium ? 14 : 18,
            paddingVertical: isSmall ? 10 : isMedium ? 13 : 16,
          },
        ]}
      >
        <Text
          style={[
            styles.title,
            isSmall && { fontSize: 16, marginBottom: 5 },
            isMedium && { fontSize: 19, marginBottom: 6 },
          ]}
        >
          {slide.title}
        </Text>
        <Text
          style={[
            styles.description,
            isSmall && { fontSize: 11, lineHeight: 16 },
          ]}
        >
          {slide.description}
        </Text>
      </Animated.View>

      <View style={[styles.footer, { bottom: footerBottom }]}>
        <View style={styles.dots}>
          {onboardingData.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentIndex === index && styles.dotActive,
              ]}
            />
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            isSmall && { paddingHorizontal: 36, paddingVertical: 10, borderRadius: 12 },
          ]}
          onPress={handleNext}
          activeOpacity={0.85}
        >
          <Text
            style={[
              styles.buttonText,
              isSmall && { fontSize: 13 },
            ]}
          >
            {slide.buttonLabel}
          </Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  skip: {
    position: 'absolute',
    right: 16,
    zIndex: 10,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  skipText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  imageWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentBox: {
    marginHorizontal: 24,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.primary,
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  description: {
    fontSize: 14,
    color: Colors.white,
    textAlign: 'center',
    lineHeight: 20,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    gap: 12,
  },
  dots: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 2,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  dotActive: {
    backgroundColor: Colors.primary,
    width: 20,
    borderRadius: 4,
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingHorizontal: 48,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default OnboardingScreen;