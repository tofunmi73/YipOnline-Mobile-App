import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useProducts } from '@/context/ProductContext';

const tips = [
  {
    title: 'Stay within five uploads',
    body: 'The catalog enforces a five-product cap. Remove an item whenever you want to open a slot.',
    icon: 'leaf-outline',
  },
  {
    title: 'Keep entries clean',
    body: 'Names are trimmed, prices validated, and images optional.',
    icon: 'pricetag-outline',
  },
];

export default function GuideScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const { products, maxProducts } = useProducts();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: Colors[colorScheme].background }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Ionicons name="sparkles-outline" size={32} color={Colors[colorScheme].tint} />
          <ThemedText type="title">Workflow guide</ThemedText>
          <ThemedText style={styles.headerCopy}>
            Quick reference notes for using and extending the Yiponline product uploader.
          </ThemedText>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, { borderColor: Colors[colorScheme].border }]}>
            <ThemedText type="subtitle">{products.length}</ThemedText>
            <ThemedText style={styles.statLabel}>Products right now</ThemedText>
          </View>
          <View style={[styles.statCard, { borderColor: Colors[colorScheme].border }]}>
            <ThemedText type="subtitle">{maxProducts}</ThemedText>
            <ThemedText style={styles.statLabel}>Max upload count</ThemedText>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle">Tips</ThemedText>
          <View style={styles.tipList}>
            {tips.map((tip) => (
              <View key={tip.title} style={[styles.tipCard, { borderColor: Colors[colorScheme].border }]}>
                <Ionicons name={tip.icon as any} size={22} color={Colors[colorScheme].accent} />
                <ThemedText type="defaultSemiBold">{tip.title}</ThemedText>
                <ThemedText style={styles.tipBody}>{tip.body}</ThemedText>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle">Final Note</ThemedText>
          <ThemedText style={styles.tipBody}>
            Thank you for using YipOnline Products. We hope you find it useful.
          </ThemedText>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    gap: 24,
  },
  header: {
    alignItems: 'center',
    gap: 12,
  },
  headerCopy: {
    textAlign: 'center',
    fontSize: 15,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    gap: 6,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 13,
    textAlign: 'center',
  },
  section: {
    gap: 12,
  },
  tipList: {
    gap: 12,
  },
  tipCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  tipBody: {
    fontSize: 14,
    lineHeight: 20,
  },
});

