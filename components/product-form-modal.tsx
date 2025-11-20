import { useCallback, useEffect, useMemo, useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

import { ProductActionResult, ProductDraft } from '@/context/ProductContext';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type ProductFormModalProps = {
  visible: boolean;
  onClose: () => void;
  onSubmit: (draft: ProductDraft) => Promise<ProductActionResult> | ProductActionResult;
  isLimitReached: boolean;
};

export function ProductFormModal({ visible, onClose, onSubmit, isLimitReached }: ProductFormModalProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [imageUri, setImageUri] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

useEffect(() => {
  if (!visible) {
    resetForm();
  }
}, [resetForm, visible]);

  const borderColor = useMemo(() => Colors[colorScheme].border, [colorScheme]);

  const resetForm = useCallback(() => {
    setName('');
    setPrice('');
    setImageUri(undefined);
    setError(null);
    setSubmitting(false);
  }, []);

  const handlePickImage = useCallback(async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      setError('Media access is required to choose a photo.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'images',
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0]?.uri);
    }
  }, []);

  const handleSubmit = useCallback(async () => {
    if (isLimitReached) {
      setError('You have reached the upload limit.');
      return;
    }

    if (!name.trim()) {
      setError('Product name is required.');
      return;
    }

    const numericPrice = Number(price);
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setError('Enter a valid price greater than zero.');
      return;
    }

    setSubmitting(true);
    const result = await Promise.resolve(
      onSubmit({
        name: name.trim(),
        price: numericPrice,
        imageUri,
      })
    );
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    resetForm();
    onClose();
  }, [imageUri, isLimitReached, name, onClose, onSubmit, price, resetForm]);

  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={[styles.sheet, { backgroundColor: Colors[colorScheme].surface }]}>
          <View style={styles.sheetHeader}>
            <ThemedText type="subtitle">Add a product</ThemedText>
            <Pressable onPress={onClose} accessibilityLabel="Close form">
              <Ionicons name="close" size={22} color={Colors[colorScheme].muted} />
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.formContent}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="interactive">
            <View style={styles.field}>
              <ThemedText style={styles.label}>Product name</ThemedText>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="e.g. Summer linen shirt"
                placeholderTextColor={Colors[colorScheme].muted}
                style={[
                  styles.input,
                  {
                    borderColor,
                    color: Colors[colorScheme].text,
                    backgroundColor: Colors[colorScheme].surfaceMuted,
                  },
                ]}
              />
            </View>

            <View style={styles.field}>
              <ThemedText style={styles.label}>Price (USD)</ThemedText>
              <TextInput
                value={price}
                onChangeText={setPrice}
                keyboardType="decimal-pad"
                placeholder="e.g. 39.99"
                placeholderTextColor={Colors[colorScheme].muted}
                style={[
                  styles.input,
                  {
                    borderColor,
                    color: Colors[colorScheme].text,
                    backgroundColor: Colors[colorScheme].surfaceMuted,
                  },
                ]}
              />
            </View>

            <View style={styles.field}>
              <ThemedText style={styles.label}>Photo</ThemedText>
              <Pressable
                onPress={handlePickImage}
                style={[
                  styles.photoPicker,
                  {
                    borderColor,
                    backgroundColor: Colors[colorScheme].surfaceMuted,
                  },
                ]}>
                {imageUri ? (
                  <Image source={{ uri: imageUri }} style={styles.previewImage} contentFit="cover" />
                ) : (
                  <View style={styles.placeholder}>
                    <Ionicons name="cloud-upload-outline" size={22} color={Colors[colorScheme].muted} />
                    <ThemedText style={styles.placeholderText}>Tap to upload</ThemedText>
                  </View>
                )}
              </Pressable>
              {imageUri ? (
                <Pressable style={styles.clearImage} onPress={() => setImageUri(undefined)}>
                  <Ionicons name="trash-outline" size={18} color={Colors[colorScheme].muted} />
                  <ThemedText style={styles.clearImageText}>Remove photo</ThemedText>
                </Pressable>
              ) : null}
            </View>

            {error ? <ThemedText style={styles.errorText}>{error}</ThemedText> : null}
          </ScrollView>

          <View style={styles.sheetFooter}>
            <Pressable
              accessibilityState={{ disabled: submitting }}
              disabled={submitting}
              onPress={handleSubmit}
              style={({ pressed }) => [
                styles.primaryButton,
                {
                  backgroundColor: isLimitReached ? Colors[colorScheme].muted : Colors[colorScheme].tint,
                  opacity: pressed || submitting ? 0.8 : 1,
                },
              ]}>
              <ThemedText style={styles.primaryText}>
                {isLimitReached ? 'Product limit reached' : submitting ? 'Saving…' : 'Save product'}
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: Platform.OS === 'ios' ? 32 : 24,
    gap: 16,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  formContent: {
    gap: 16,
    paddingBottom: 8,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },
  photoPicker: {
    height: 160,
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  placeholderText: {
    fontSize: 13,
  },
  previewImage: {
    height: '100%',
    width: '100%',
  },
  clearImage: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  clearImageText: {
    fontSize: 14,
  },
  errorText: {
    color: '#C62828',
    fontSize: 14,
  },
  sheetFooter: {
    marginTop: 8,
  },
  primaryButton: {
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
});

