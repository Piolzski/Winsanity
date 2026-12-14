import { useEffect, useState } from 'react';

import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/constants/colors';

import {
    getUserProfile,
    saveUserProfile,
} from '@/services/storage';

// Available personal goals
const goalLabels: Record<string, string> = {
  routine: 'Build healthier daily routines',
  confidence: 'Improve my self-confidence',
  comfort: 'Step outside my comfort zone',
  wellbeing: 'Manage overwhelming feelings',
  productivity: 'Become more productive',
  achievements: 'Celebrate my small achievements',
};

export default function ProfileScreen() {

  const [name, setName] = useState('');
  const [goals, setGoals] = useState<string[]>([]);

  // Name editing states
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState('');

  // Goal editing states
  const [isEditingGoals, setIsEditingGoals] = useState(false);
  const [editedGoals, setEditedGoals] = useState<string[]>([]);

  // Saving state
  const [isSaving, setIsSaving] = useState(false);

  // Retrieve saved profile
  useEffect(() => {

    const loadProfile = async () => {
      try {
        const profile = await getUserProfile();

        if (profile) {
          setName(profile.name);
          setGoals(profile.goals ?? []);
        }

      } catch (error) {
        console.error('Failed to load profile:', error);
      }
    };

    loadProfile();

  }, []);

  // Start editing name
  const handleEditName = () => {
    setEditedName(name);
    setIsEditingName(true);
  };

  // Cancel name editing
  const handleCancelName = () => {
    setEditedName(name);
    setIsEditingName(false);
  };

  // Save updated name
  const handleSaveName = async () => {

    const trimmedName = editedName.trim();

    if (!trimmedName) {
      Alert.alert(
        'Name required',
        'Please enter your preferred name.'
      );
      return;
    }

    try {
      setIsSaving(true);

      const profile = await getUserProfile();

      if (!profile) {
        Alert.alert('Error', 'User profile not found.');
        return;
      }

      await saveUserProfile({
        ...profile,
        name: trimmedName,
      });

      setName(trimmedName);
      setIsEditingName(false);

    } catch (error) {

      console.error('Failed to update name:', error);

      Alert.alert(
        'Unable to save',
        'Please try again.'
      );

    } finally {
      setIsSaving(false);
    }
  };

  // Start editing goals
  const handleEditGoals = () => {
    setEditedGoals([...goals]);
    setIsEditingGoals(true);
  };

  // Select or deselect a goal
  const toggleGoal = (goal: string) => {

    setEditedGoals((previousGoals) =>
      previousGoals.includes(goal)
        ? previousGoals.filter((item) => item !== goal)
        : [...previousGoals, goal]
    );
  };

  // Cancel goal editing
  const handleCancelGoals = () => {
    setEditedGoals([...goals]);
    setIsEditingGoals(false);
  };

  // Save updated goals
  const handleSaveGoals = async () => {

    try {
      setIsSaving(true);

      const profile = await getUserProfile();

      if (!profile) {
        Alert.alert('Error', 'User profile not found.');
        return;
      }

      await saveUserProfile({
        ...profile,
        goals: editedGoals,
      });

      setGoals([...editedGoals]);
      setIsEditingGoals(false);

    } catch (error) {

      console.error('Failed to update goals:', error);

      Alert.alert(
        'Unable to save',
        'Please try again.'
      );

    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >

        {/* Profile header */}

        <Text style={styles.title}>
          My Profile
        </Text>

        <Text style={styles.subtitle}>
          Make Winsanity your own.
        </Text>

        {/* Personal information header */}

        <View style={styles.sectionHeader}>

          <Text style={styles.sectionTitle}>
            Personal Information
          </Text>

          {!isEditingName && (

            <TouchableOpacity
              onPress={handleEditName}
              disabled={isEditingGoals || isSaving}
            >
              <Text style={styles.editText}>
                Edit Name
              </Text>
            </TouchableOpacity>

          )}

        </View>

        {/* Personal information card */}

        <View style={styles.card}>

          <Text style={styles.label}>
            Preferred Name
          </Text>

          {isEditingName ? (

            <>

              <TextInput
                style={styles.input}
                value={editedName}
                onChangeText={setEditedName}
                placeholder="Enter your name"
                placeholderTextColor={Colors.textMuted}
                maxLength={50}
                editable={!isSaving}
                autoFocus
              />

              <View style={styles.buttonRow}>

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancelName}
                  disabled={isSaving}
                >
                  <Text style={styles.cancelText}>
                    Cancel
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={handleSaveName}
                  disabled={isSaving}
                >
                  <Text style={styles.saveText}>
                    {isSaving ? 'Saving...' : 'Save'}
                  </Text>
                </TouchableOpacity>

              </View>

            </>

          ) : (

            <Text style={styles.name}>
              {name}
            </Text>

          )}

        </View>

        {/* Personal goals header */}

        <View style={styles.sectionHeader}>

          <Text style={styles.sectionTitle}>
            Personal Goals
          </Text>

          {!isEditingGoals && (

            <TouchableOpacity
              onPress={handleEditGoals}
              disabled={isEditingName || isSaving}
            >
              <Text style={styles.editText}>
                Edit Goals
              </Text>
            </TouchableOpacity>

          )}

        </View>

        {/* Personal goals card */}

        <View style={styles.card}>

          {isEditingGoals ? (

            <>

              <Text style={styles.label}>
                Choose the goals that matter to you.
              </Text>

              {Object.entries(goalLabels).map(
                ([goal, label]) => {

                  const isSelected =
                    editedGoals.includes(goal);

                  return (

                    <TouchableOpacity
                      key={goal}
                      disabled={isSaving}
                      onPress={() => toggleGoal(goal)}
                      accessibilityRole="checkbox"
                      accessibilityState={{
                        checked: isSelected,
                        disabled: isSaving,
                      }}
                      style={[
                        styles.goalOption,
                        isSelected && styles.selectedGoal,
                      ]}
                    >

                      <Ionicons
                        name={
                          isSelected
                            ? 'checkmark-circle'
                            : 'ellipse-outline'
                        }
                        size={22}
                        color={
                          isSelected
                            ? Colors.primary
                            : Colors.textMuted
                        }
                      />

                      <Text style={styles.goalOptionText}>
                        {label}
                      </Text>

                    </TouchableOpacity>

                  );
                }
              )}

              <View style={styles.buttonRow}>

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancelGoals}
                  disabled={isSaving}
                >
                  <Text style={styles.cancelText}>
                    Cancel
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={handleSaveGoals}
                  disabled={isSaving}
                >
                  <Text style={styles.saveText}>
                    {isSaving ? 'Saving...' : 'Save'}
                  </Text>
                </TouchableOpacity>

              </View>

            </>

          ) : goals.length > 0 ? (

            goals.map((goal) => (

              <Text
                key={goal}
                style={styles.goalText}
              >
                • {goalLabels[goal] ?? goal}
              </Text>

            ))

          ) : (

            <Text style={styles.emptyText}>
              No personal goals selected yet.
            </Text>

          )}

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

// Screen-level styling

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: 24,
    paddingBottom: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
  },

  subtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    marginTop: 8,
  },

  // Shared section header
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 32,
    marginBottom: 16,
  },

  // Shared section title
  sectionTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    color: Colors.text,
  },

  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  label: {
    fontSize: 13,
    color: Colors.textMuted,
    marginBottom: 12,
  },

  name: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.text,
  },

  // Shared edit button
  editText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },

  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: Colors.text,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 16,
  },

  cancelButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },

  cancelText: {
    color: Colors.textMuted,
    fontWeight: '600',
  },

  saveButton: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },

  saveText: {
    color: Colors.white,
    fontWeight: '600',
  },

  goalText: {
    fontSize: 15,
    color: Colors.textMuted,
    lineHeight: 24,
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 14,
    color: Colors.textMuted,
  },

  goalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },

  selectedGoal: {
    borderColor: Colors.primary,
  },

  goalOptionText: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    lineHeight: 20,
  },

});