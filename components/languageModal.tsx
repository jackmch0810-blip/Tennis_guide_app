// components/LanguageModal.tsx
import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Fonts } from '@/constants/theme';

interface LanguageModalProps {
  visible: boolean;
  onClose: () => void;
  isDark: boolean;
}

const LanguageModal: React.FC<LanguageModalProps> = ({ visible, onClose, isDark }) => {
  const { i18n } = useTranslation();

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'sk', name: 'Slovenčina', flag: '🇸🇰' },
  ];

  const selectLanguage = async (langCode: string) => {
    await i18n.changeLanguage(langCode);
    await AsyncStorage.setItem('userLanguage', langCode);
    onClose();
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.modalOverlay} 
        activeOpacity={1} 
        onPress={onClose}
      >
        <TouchableOpacity 
          activeOpacity={1}
          style={[
            styles.modalContent, 
            { backgroundColor: isDark ? '#0A1931' : '#EAFDE7' }
          ]}
        >
          <View style={styles.modalHeader}>
            <Text style={[
              styles.modalTitle,
              { color: isDark ? '#FFF' : '#01312D', fontFamily: Fonts.oswald }
            ]}>
              Select Language
            </Text>
            <View style={[styles.indicator, { backgroundColor: isDark ? '#00D4ED' : '#34A353' }]} />
          </View>
          
          <ScrollView showsVerticalScrollIndicator={false} style={styles.languageList}>
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={[
                  styles.languageOption,
                  { 
                    backgroundColor: i18n.language === lang.code 
                      ? (isDark ? '#00D4ED' : '#34A353') 
                      : 'transparent',
                    borderWidth: i18n.language === lang.code ? 0 : 1,
                    borderColor: isDark ? '#00D4ED' : '#34A353'
                  }
                ]}
                onPress={() => selectLanguage(lang.code)}
              >
                <View style={styles.languageContent}>
                  <Text style={styles.flag}>{lang.flag}</Text>
                  <Text style={[
                    styles.languageName,
                    { 
                      color: i18n.language === lang.code 
                        ? '#EAFDE7' 
                        : (isDark ? '#00D4ED' : '#01312D'),
                      fontFamily: Fonts.oswald
                    }
                  ]}>
                    {lang.name}
                  </Text>
                </View>
                {i18n.language === lang.code && (
                  <View style={styles.checkContainer}>
                    <Text style={styles.checkmark}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity
            style={[
              styles.closeButton,
              { backgroundColor: isDark ? '#00D4ED' : '#34A353' }
            ]}
            onPress={onClose}
          >
            <Text style={[styles.closeButtonText, { fontFamily: Fonts.oswald }]}>
              Close
            </Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 30,
    maxHeight: '60%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  indicator: {
    width: 40,
    height: 4,
    borderRadius: 2,
    opacity: 0.3,
  },
  languageList: {
    marginBottom: 15,
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  languageContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  flag: {
    fontSize: 28,
    marginRight: 16,
  },
  languageName: {
    fontSize: 17,
    fontWeight: '500',
  },
  checkContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#0A1931',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    fontSize: 16,
    color: '#EAFDE7',
    fontWeight: 'bold',
  },
  closeButton: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  closeButtonText: {
    color: '#EAFDE7',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default LanguageModal;