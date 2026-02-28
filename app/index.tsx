import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from "react-native";
import { useFonts } from "expo-font";

type GoalItem = {
  key: string;
  value: string;
  done: boolean;
};

function GoalCard({
  item,
  onToggle,
  onDelete,
}: {
  item: GoalItem;
  onToggle: () => void;
  onDelete: () => void;
}) {
  const fadeAnim = React.useRef(new Animated.Value(1)).current;

  const handleDelete = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start(onDelete);
  };

  return (
    <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
      <TouchableOpacity style={styles.cardLeft} onPress={onToggle} activeOpacity={0.7}>
        <View style={[styles.checkbox, item.done && styles.checkboxDone]}>
          {item.done && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={[styles.cardText, item.done && styles.cardTextDone]}>
          {item.value}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn} activeOpacity={0.6}>
        <Text style={styles.deleteText}>×</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function Index() {
  const [goal, setGoal] = useState<string>("");
  const [goalList, setGoalList] = useState<GoalItem[]>([]);

  const [fontsLoaded] = useFonts({
    "Roboto-Bold": require("../assets/fonts/Roboto-VariableFont_wdth,wght.ttf"),
    "Roboto-Italic": require("../assets/fonts/Roboto-Italic-VariableFont_wdth,wght.ttf"),
  });
  if (!fontsLoaded) return null;

  const addGoalHandler = () => {
    if (!goal.trim()) return;
    setGoalList((current) => [
      { key: Math.random().toString(), value: goal, done: false },
      ...current,
    ]);
    setGoal("");
  };

  const toggleGoal = (key: string) => {
    setGoalList((current) =>
      current.map((item) =>
        item.key === key ? { ...item, done: !item.done } : item
      )
    );
  };

  const deleteGoal = (key: string) => {
    setGoalList((current) => current.filter((item) => item.key !== key));
  };

  const remaining = goalList.filter((g) => !g.done).length;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: COLORS.bg }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerAccentLine} />
        <Text style={styles.headerEyebrow}>YOUR GOALS</Text>
        <Text style={styles.title}>To-Do List</Text>
        <View style={styles.headerStats}>
          <Text style={styles.statsText}>
            {remaining} task{remaining !== 1 ? "s" : ""} remaining
          </Text>
        </View>
        <View style={styles.headerAccentLine} />
      </View>

      <View style={styles.container}>
        {/* Input Row */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="What needs to be done?"
            placeholderTextColor={COLORS.muted}
            value={goal}
            onChangeText={setGoal}
            onSubmitEditing={addGoalHandler}
            returnKeyType="done"
          />
          <TouchableOpacity
            style={[styles.addButton, !goal.trim() && styles.addButtonDisabled]}
            onPress={addGoalHandler}
            activeOpacity={0.8}
          >
            <Text style={styles.addButtonText}>ADD</Text>
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerDot}>◆</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* List */}
        <FlatList
          data={goalList}
          contentContainerStyle={{ paddingBottom: 40 }}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>☆</Text>
              <Text style={styles.emptyText}>No goals yet.</Text>
              <Text style={styles.emptySubText}>Add one above to get started.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <GoalCard
              item={item}
              onToggle={() => toggleGoal(item.key)}
              onDelete={() => deleteGoal(item.key)}
            />
          )}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const COLORS = {
  bg: "#FAF7F2",
  surface: "#FFFFFF",
  border: "#E8E0D0",
  teal: "#2A7C6F",
  tealLight: "#E8F3F1",
  tealDark: "#1D5C52",
  gold: "#C9963A",
  text: "#1C1A16",
  muted: "#A89F8F",
  danger: "#C05050",
  done: "#A89F8F",
};

const styles = StyleSheet.create({
  header: {
    paddingTop: 60,
    paddingBottom: 28,
    paddingHorizontal: 28,
    backgroundColor: COLORS.bg,
    alignItems: "center",
    gap: 6,
  },
  headerAccentLine: {
    width: 48,
    height: 2,
    backgroundColor: COLORS.gold,
    borderRadius: 1,
    marginVertical: 4,
  },
  headerEyebrow: {
    fontSize: 11,
    letterSpacing: 4,
    color: COLORS.teal,
    fontFamily: "Roboto-Bold",
    marginTop: 4,
  },
  title: {
    fontSize: 38,
    fontFamily: "Roboto-Bold",
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  headerStats: {
    marginTop: 2,
  },
  statsText: {
    fontSize: 13,
    color: COLORS.muted,
    fontFamily: "Roboto-Italic",
    letterSpacing: 0.3,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: COLORS.bg,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 12,
    fontSize: 15,
    fontFamily: "Roboto-Italic",
    color: COLORS.text,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  addButton: {
    backgroundColor: COLORS.teal,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonDisabled: {
    backgroundColor: COLORS.muted,
  },
  addButtonText: {
    fontSize: 12,
    color: "#fff",
    fontFamily: "Roboto-Bold",
    letterSpacing: 1.5,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerDot: {
    fontSize: 8,
    color: COLORS.gold,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    marginBottom: 10,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: COLORS.border,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  cardLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.teal,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxDone: {
    backgroundColor: COLORS.teal,
    borderColor: COLORS.teal,
  },
  checkmark: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Roboto-Bold",
    lineHeight: 14,
  },
  cardText: {
    fontSize: 15,
    fontFamily: "Roboto-Italic",
    color: COLORS.text,
    flex: 1,
  },
  cardTextDone: {
    color: COLORS.done,
    textDecorationLine: "line-through",
  },
  deleteBtn: {
    paddingLeft: 12,
  },
  deleteText: {
    fontSize: 22,
    color: COLORS.muted,
    lineHeight: 24,
  },
  emptyState: {
    alignItems: "center",
    marginTop: 60,
    gap: 6,
  },
  emptyIcon: {
    fontSize: 36,
    color: COLORS.gold,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: "Roboto-Bold",
    color: COLORS.text,
  },
  emptySubText: {
    fontSize: 13,
    fontFamily: "Roboto-Italic",
    color: COLORS.muted,
  },
});