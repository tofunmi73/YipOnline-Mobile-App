import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import { Animated, FlatList, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LimitBanner } from "@/components/limit-banner";
import { ProductCard } from "@/components/product-card";
import { ProductFormModal } from "@/components/product-form-modal";
import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";
import { useProducts, type ProductDraft } from "@/context/ProductContext";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function ProductScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const { products, addProduct, removeProduct, maxProducts, limitReached } =
    useProducts();
  const [showForm, setShowForm] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const feedbackOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    if (feedback) {
      Animated.timing(feedbackOpacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
      timeout = setTimeout(() => {
        Animated.timing(feedbackOpacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }).start(() => setFeedback(null));
      }, 2400);
    }
    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [feedback, feedbackOpacity]);

  useEffect(() => {
    if (limitReached) {
      setFeedback("Product limit reached");
    }
  }, [limitReached]);

  const handleAddProduct = (draft: ProductDraft) => {
    const result = addProduct(draft);
    setFeedback(result.ok ? "Product added" : result.error);
    if (result.ok) {
      setShowForm(false);
    }
    return result;
  };

  const renderProduct = ({ item }: { item: (typeof products)[number] }) => (
    <ProductCard product={item} onRemove={removeProduct} />
  );

  const remainingSlots = Math.max(maxProducts - products.length, 0);

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: Colors[colorScheme].background },
      ]}
    >
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.heroText}>
            <ThemedText type="title">YipOnline Products</ThemedText>
            <ThemedText style={styles.heroSubtitle}>
              Upload up to {maxProducts} products with names, prices, and photos.
            </ThemedText>
          </View>
          <Pressable
            onPress={() => setShowForm(true)}
            disabled={limitReached}
            style={({ pressed }) => [
              styles.primaryButton,
              {
                backgroundColor: limitReached
                  ? Colors[colorScheme].muted
                  : Colors[colorScheme].tint,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <Ionicons name="add" size={20} color="#fff" />
            <ThemedText style={styles.primaryLabel}>
              {limitReached ? "Limit met" : "Add product"}
            </ThemedText>
          </Pressable>
        </View>

        <View style={styles.progressRow}>
          <View
            style={[
              styles.progressBackground,
              { backgroundColor: Colors[colorScheme].surfaceMuted },
            ]}
          >
            <View
              style={[
                styles.progressFill,
                {
                  backgroundColor: Colors[colorScheme].accent,
                  width: `${
                    products.length ? (products.length / maxProducts) * 100 : 0
                  }%`,
                },
              ]}
            />
          </View>
          <ThemedText style={styles.progressText}>
            {products.length}/{maxProducts} uploaded · {remainingSlots}{" "}
            remaining
          </ThemedText>
        </View>

        <LimitBanner
          visible={limitReached}
          text="You've reached the product limit. Remove an item to add another."
        />

        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={renderProduct}
          contentContainerStyle={[
            styles.listContent,
            {
              paddingBottom: 32,
              backgroundColor: Colors[colorScheme].background,
            },
          ]}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          ListEmptyComponent={
            <View
              style={[
                styles.emptyState,
                { borderColor: Colors[colorScheme].border },
              ]}
            >
              <Ionicons
                name="cloud-upload-outline"
                size={28}
                color={Colors[colorScheme].muted}
              />
              <ThemedText type="subtitle">No products yet</ThemedText>
              <ThemedText style={styles.emptyCopy}>
                Upload up to {maxProducts} products to build your lightweight
                catalog. Tap &quot;Add product&quot; to start.
              </ThemedText>
            </View>
          }
          showsVerticalScrollIndicator={false}
        />
      </View>

      <ProductFormModal
        visible={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleAddProduct}
        isLimitReached={limitReached}
      />

      {feedback ? (
        <Animated.View
          style={[
            styles.toast,
            {
              opacity: feedbackOpacity,
              backgroundColor: Colors[colorScheme].surface,
              borderColor: Colors[colorScheme].border,
            },
          ]}
        >
          <ThemedText>{feedback}</ThemedText>
        </Animated.View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 16,
  },
  hero: {
    gap: 12,
  },
  heroText: {
    gap: 6,
  },
  heroSubtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 16,
    gap: 6,
  },
  primaryLabel: {
    color: "#fff",
    fontWeight: "600",
  },
  progressRow: {
    gap: 8,
  },
  progressBackground: {
    height: 6,
    borderRadius: 999,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
  },
  progressText: {
    fontSize: 14,
  },
  listContent: {
    flexGrow: 1,
    paddingVertical: 12,
  },
  emptyState: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 24,
    alignItems: "center",
    gap: 12,
  },
  emptyCopy: {
    textAlign: "center",
  },
  toast: {
    position: "absolute",
    bottom: 24,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 2,
  },
});
