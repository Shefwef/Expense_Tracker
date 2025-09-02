import { useRouter } from "expo-router";
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useExpenses } from "../contexts/ExpenseContext";

export default function ExpenseDetailsScreen() {
  const router = useRouter();
  const { selectedExpense, deleteExpense } = useExpenses();

  const handleEdit = () => {
    router.push("/EditExpenseScreen");
  };

  const handleDelete = () => {
    if (!selectedExpense) return;

    Alert.alert(
      "Delete Expense",
      "Are you sure you want to delete this expense?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteExpense(selectedExpense.id);
            Alert.alert("Success", "Expense deleted successfully!", [
              {
                text: "OK",
                onPress: () => router.push("/(tabs)"),
              },
            ]);
          },
        },
      ]
    );
  };

  if (!selectedExpense) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#007AFF" />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Expense Details</Text>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>No expense selected</Text>
          <TouchableOpacity
            style={styles.backToHomeButton}
            onPress={() => router.push("/(tabs)")}
          >
            <Text style={styles.backToHomeButtonText}>Back to Expenses</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#007AFF" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Expense Details</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.expenseHeader}>
          <Text style={styles.expenseIcon}>{selectedExpense.icon}</Text>
          <Text style={styles.expenseTitle}>{selectedExpense.title}</Text>
          <Text style={styles.expenseAmount}>
            ${selectedExpense.amount.toFixed(2)}
          </Text>
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Category:</Text>
            <Text style={styles.detailValue}>{selectedExpense.category}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Date:</Text>
            <Text style={styles.detailValue}>{selectedExpense.date}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Description:</Text>
            <Text style={styles.detailValue}>
              {selectedExpense.description || "No description"}
            </Text>
          </View>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
            <Text style={styles.deleteButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  expenseHeader: {
    alignItems: "center",
    paddingVertical: 40,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  expenseIcon: {
    fontSize: 80,
    marginBottom: 16,
  },
  expenseTitle: {
    fontSize: 24,
    fontWeight: "600",
    color: "#1D1D1F",
    marginBottom: 8,
  },
  expenseAmount: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FF3B30",
  },
  detailsContainer: {
    paddingVertical: 30,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  detailLabel: {
    fontSize: 16,
    color: "#8E8E93",
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1D1D1F",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 15,
    marginTop: 30,
    marginBottom: 40,
  },
  editButton: {
    flex: 1,
    backgroundColor: "#007AFF",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
  },
  editButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "#FF3B30",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  backToHomeButton: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  backToHomeButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
