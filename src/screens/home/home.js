import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

const products = [
  {
    name: "Everyday Tote",
    category: "Accessories",
    price: "$24.00",
    icon: "👜",
  },
  {
    name: "Classic Sneakers",
    category: "Footwear",
    price: "$58.00",
    icon: "👟",
  },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good day,</Text>
            <Text style={styles.title}>Find your style</Text>
          </View>
          <View style={styles.bagButton}>
            <Text style={styles.bagIcon}>🛍️</Text>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <Text style={styles.searchText}>Search products</Text>
        </View>

        <View style={styles.promo}>
          <Text style={styles.promoEyebrow}>NEW SEASON</Text>
          <Text style={styles.promoTitle}>Fresh looks, made for you.</Text>
          <Text style={styles.promoCaption}>Discover your new favorites</Text>
          <View style={styles.shopButton}>
            <Text style={styles.shopButtonText}>Shop now</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular right now</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>
        <View style={styles.productList}>
          {products.map((product) => (
            <View key={product.name} style={styles.productCard}>
              <View style={styles.productImage}>
                <Text style={styles.productIcon}>{product.icon}</Text>
              </View>
              <Text style={styles.productCategory}>{product.category}</Text>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productPrice}>{product.price}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { padding: 22, paddingBottom: 36 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  greeting: { color: "#777777", fontSize: 14 },
  title: { color: "#202020", fontSize: 25, fontWeight: "700", marginTop: 4 },
  bagButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#F5F2ED",
    alignItems: "center",
    justifyContent: "center",
  },
  bagIcon: { fontSize: 21 },
  searchBox: {
    height: 50,
    borderRadius: 12,
    backgroundColor: "#F5F5F5",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 22,
  },
  searchIcon: { fontSize: 24, color: "#777777", marginRight: 10 },
  searchText: { color: "#888888", fontSize: 15 },
  promo: {
    backgroundColor: "#EDE8DF",
    borderRadius: 18,
    padding: 22,
    minHeight: 190,
    justifyContent: "center",
    marginBottom: 28,
  },
  promoEyebrow: {
    color: "#7A6248",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  promoTitle: {
    color: "#27231F",
    fontSize: 24,
    fontWeight: "700",
    marginTop: 10,
    maxWidth: 250,
  },
  promoCaption: { color: "#6E675F", fontSize: 13, marginTop: 7 },
  shopButton: {
    alignSelf: "flex-start",
    backgroundColor: "#27231F",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginTop: 16,
  },
  shopButtonText: { color: "#FFFFFF", fontSize: 13, fontWeight: "600" },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: { color: "#202020", fontSize: 18, fontWeight: "700" },
  seeAll: { color: "#8A6B4E", fontSize: 13, fontWeight: "600" },
  productList: { flexDirection: "row", gap: 14 },
  productCard: { flex: 1 },
  productImage: {
    height: 135,
    borderRadius: 14,
    backgroundColor: "#F5F2ED",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  productIcon: { fontSize: 48 },
  productCategory: { color: "#888888", fontSize: 12 },
  productName: {
    color: "#272727",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 4,
  },
  productPrice: {
    color: "#272727",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 5,
  },
});
