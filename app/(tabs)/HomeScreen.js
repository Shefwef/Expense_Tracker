import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";
import { useExpenses } from "../../contexts/ExpenseContext";

const ExpenseItem = ({ expense, onPress }) => (
  <TouchableOpacity style={styles.expenseItem} onPress={onPress}>
    <View style={styles.expenseContent}>
      <Text style={styles.expenseTitle}>{expense.title}</Text>
      <Text style={styles.expenseCategory}>
        {expense.category} • {expense.date}
      </Text>
    </View>
    <Text style={styles.expenseAmount}>${expense.amount.toFixed(2)}</Text>
  </TouchableOpacity>
);

export default function HomeScreen() {
  const router = useRouter();
  const { expenses, setSelectedExpense } = useExpenses();

  const handleExpensePress = (expense) => {
    setSelectedExpense(expense);
    router.push("/ExpenseDetailsScreen");
  };

  const renderExpense = ({ item }) => (
    <ExpenseItem expense={item} onPress={() => handleExpensePress(item)} />
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#007AFF" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Expenses</Text>
      </View>

      <View style={styles.content}>
        <FlatList
          data={expenses}
          renderItem={renderExpense}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
      </View>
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
    backgroundColor: "#FFFFFF",
  },
  listContainer: {
    padding: 0,
  },
  expenseItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
    backgroundColor: "#FFFFFF",
  },
  expenseContent: {
    flex: 1,
  },
  expenseTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1D1D1F",
    marginBottom: 4,
  },
  expenseCategory: {
    fontSize: 14,
    color: "#8E8E93",
  },
  expenseAmount: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FF3B30",
  },
});
