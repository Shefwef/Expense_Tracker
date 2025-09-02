import React, { createContext, useContext, useState } from "react";

const ExpenseContext = createContext();

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error("useExpenses must be used within an ExpenseProvider");
  }
  return context;
};

const categoryIcons = {
  Food: "🍔",
  Transportation: "🚗",
  Entertainment: "🎬",
  Shopping: "🛍️",
  Bills: "💡",
  Health: "🏥",
  Education: "📚",
  Others: "📝",
};

const categoryColors = {
  Food: "#FF6B6B",
  Transportation: "#4ECDC4",
  Entertainment: "#45B7D1",
  Shopping: "#96CEB4",
  Bills: "#FFEAA7",
  Health: "#DDA0DD",
  Education: "#98D8C8",
  Others: "#F7DC6F",
};

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([
    {
      id: "1",
      title: "Grocery Shopping",
      category: "Food",
      amount: 45.6,
      date: "Today, 2:30 PM",
      description: "Weekly groceries",
      icon: categoryIcons.Food,
      color: categoryColors.Food,
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      title: "Gas Station",
      category: "Transportation",
      amount: 32.0,
      date: "Yesterday",
      description: "Fuel for car",
      icon: categoryIcons.Transportation,
      color: categoryColors.Transportation,
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: "3",
      title: "Coffee",
      category: "Food",
      amount: 5.5,
      date: "2 days ago",
      description: "Morning coffee",
      icon: categoryIcons.Food,
      color: categoryColors.Food,
      createdAt: new Date(Date.now() - 172800000).toISOString(),
    },
    {
      id: "4",
      title: "Movie Tickets",
      category: "Entertainment",
      amount: 24.0,
      date: "3 days ago",
      description: "Weekend movie",
      icon: categoryIcons.Entertainment,
      color: categoryColors.Entertainment,
      createdAt: new Date(Date.now() - 259200000).toISOString(),
    },
  ]);

  const [selectedExpense, setSelectedExpense] = useState(null);

  const addExpense = (expenseData) => {
    const newExpense = {
      id: Date.now().toString(),
      ...expenseData,
      icon: categoryIcons[expenseData.category] || categoryIcons.Others,
      color: categoryColors[expenseData.category] || categoryColors.Others,
      createdAt: new Date().toISOString(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
    return newExpense;
  };

  const updateExpense = (id, updatedData) => {
    setExpenses((prev) =>
      prev.map((expense) =>
        expense.id === id
          ? {
              ...expense,
              ...updatedData,
              icon: categoryIcons[updatedData.category] || expense.icon,
              color: categoryColors[updatedData.category] || expense.color,
            }
          : expense
      )
    );
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
    if (selectedExpense?.id === id) {
      setSelectedExpense(null);
    }
  };

  const getExpenseById = (id) => {
    return expenses.find((expense) => expense.id === id);
  };

  const getCategoryIcon = (category) =>
    categoryIcons[category] || categoryIcons.Others;
  const getCategoryColor = (category) =>
    categoryColors[category] || categoryColors.Others;

  const value = {
    expenses,
    selectedExpense,
    setSelectedExpense,
    addExpense,
    updateExpense,
    deleteExpense,
    getExpenseById,
    getCategoryIcon,
    getCategoryColor,
    categoryIcons,
    categoryColors,
  };

  return (
    <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>
  );
};
