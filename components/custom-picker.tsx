import { Fonts } from '@/constants/theme';
import { useState } from 'react';
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    ImageSourcePropType,
} from 'react-native';
import { Image } from 'expo-image';
import { useColorScheme } from 'nativewind';
import { BlurView } from 'expo-blur';

interface PickerOption {
    label: string;
    value: string;
}

interface CustomPickerProps {
    options?: PickerOption[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    dropdownIcon?: ImageSourcePropType;
    label?: string;
    modalTitle?: string;
}

export default function CustomPicker({
    options = [],
    value,
    onChange,
    placeholder = 'Select an option',
    dropdownIcon,
    label,
    modalTitle = 'Select Option',
}: CustomPickerProps) {
    const [showPicker, setShowPicker] = useState(false);
    const { colorScheme } = useColorScheme();
    const isDark = colorScheme === 'dark';

    const handleSelectOption = (optionValue: string) => {
        onChange(optionValue);
        setShowPicker(false);
    };

    const selectedOption = options.find((opt) => opt.value === value);

    return (
        <View style={styles.container}>
            {/* Label */}
            {label && (
                <Text
                    style={[
                        styles.pickerLabel,
                        { color: isDark ? '#fff' : '#043F2E' },
                    ]}
                >
                    {label}
                </Text>
            )}

            {/* Picker Button */}
            <TouchableOpacity
                style={[
                    styles.pickerButton,
                    isDark ? styles.pickerButtonDark : styles.pickerButtonLight,
                    {
                        borderColor: isDark ? '#00D4ED' : '#3A7717',
                    },
                ]}
                onPress={() => setShowPicker(true)}
            >
                <Text
                    style={[
                        styles.pickerButtonText,
                        { color: isDark ? 'rgba(179, 207, 229, 1)' : '#043F2E' },
                    ]}
                >
                    {selectedOption ? selectedOption.label : placeholder}
                </Text>
                {dropdownIcon && (
                    <Image
                        source={dropdownIcon}
                        style={{
                            width: 15.31,
                            height: 11.08,
                            tintColor: isDark ? '#00D4ED' : '#043F2E',
                        }}
                    />
                )}
            </TouchableOpacity>

            {/* Modal with Custom Picker */}
            <Modal
                visible={showPicker}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setShowPicker(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowPicker(false)}
                >
                    <BlurView
                        intensity={isDark ? 0 : 20}
                        tint={isDark ? 'dark' : 'light'}
                        style={styles.blurContainer}
                    >
                        <TouchableOpacity
                            style={[
                                styles.modalContent,
                                { backgroundColor: isDark ? 'rgba(10, 25, 49, 0.9)' : '#3A7717' },
                            ]}
                            activeOpacity={1}
                            onPress={(e) => e.stopPropagation()}
                        >
                            <View style={styles.modalHeader}>
                                <Text
                                    style={[
                                        styles.modalTitle,
                                        { color: isDark ? 'rgba(0, 212, 237, 0.9)' : '#EAFDE7' },
                                    ]}
                                >
                                    {modalTitle}
                                </Text>
                                <TouchableOpacity onPress={() => setShowPicker(false)}>
                                    <Text
                                        style={[
                                            styles.doneButton,
                                            { color: isDark ? 'rgba(0, 212, 237, 0.9)' : '#EAFDE7' },
                                        ]}
                                    >
                                        Done
                                    </Text>
                                </TouchableOpacity>
                            </View>

                            {/* Custom Picker Options */}
                            <ScrollView style={styles.optionsContainer}>
                                <TouchableOpacity
                                    style={[
                                        styles.optionItem,
                                        value === '' && styles.optionItemSelected,
                                    ]}
                                    onPress={() => handleSelectOption('')}
                                >
                                    <Text
                                        style={[
                                            isDark ? styles.optionTextDark : styles.optionText,
                                            value === '' && styles.optionTextSelected,
                                        ]}
                                    >
                                        {placeholder}
                                    </Text>
                                </TouchableOpacity>

                                {options.map((option) => (
                                    <TouchableOpacity
                                        key={option.value}
                                        style={[
                                            styles.optionItem,
                                            value === option.value && styles.optionItemSelected,
                                        ]}
                                        onPress={() => handleSelectOption(option.value)}
                                    >
                                        <Text
                                            style={[
                                                isDark ? styles.optionTextDark : styles.optionText,
                                                value === option.value && styles.optionTextSelected,
                                            ]}
                                        >
                                            {option.label}
                                        </Text>
                                        {value === option.value && (
                                            <Text style={styles.checkmark}>✓</Text>
                                        )}
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </TouchableOpacity>
                    </BlurView>
                </TouchableOpacity>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    pickerLabel: {
        fontSize: 16,
        fontWeight: '400',
        fontFamily: Fonts.oswald,
    },
    pickerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        gap: 20,
        paddingVertical: 8,
        paddingHorizontal: 6,
    },
    pickerButtonLight: {
        backgroundColor: '#EAFDE7',
        shadowColor: '#EAFDE7',
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.25,
        shadowRadius: 7,
        elevation: 5,
    },
    pickerButtonDark: {
        backgroundColor: '#0A1931',
    },
    pickerButtonText: {
        fontSize: 16,
        fontFamily: Fonts.oswald,
    },

    // Modal Styles
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    blurContainer: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: 'hidden',
        maxHeight: '70%',
    },
    modalContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: '100%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(234, 253, 231, 0.1)',
    },
    modalTitle: {
        fontSize: 16,
        fontWeight: '400',
        fontFamily: Fonts.oswald,
    },
    doneButton: {
        fontSize: 16,
        fontWeight: '400',
        fontFamily: Fonts.oswald,
    },

    // Custom Picker Options
    optionsContainer: {
        maxHeight: 300,
    },
    optionItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(234, 253, 231, 0.1)',
    },
    optionItemSelected: {
        backgroundColor: 'rgba(234, 253, 231, 0.1)',
    },
    optionText: {
        fontSize: 16,
        fontFamily: Fonts.oswald,
        color: '#043F2E',
        fontWeight: '400',
    },
    optionTextDark: {
        fontSize: 16,
        fontFamily: Fonts.oswald,
        color: 'rgba(0, 212, 237, 1)',
        fontWeight: '400',
    },
    optionTextSelected: {
        fontWeight: '500',
        color: '#EAFDE7',
    },
    checkmark: {
        fontSize: 18,
        color: '#EAFDE7',
        fontWeight: 'bold',
    },
});