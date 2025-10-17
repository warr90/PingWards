import React from 'react';
import { View, Text, TouchableOpacity, Alert, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { signOut } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { useRouter } from 'expo-router';

const AppHeader = ({ title, showProfile = true, showLogout = true, customActions = [], leftActions = [], justifyContent = 'space-between' }) => {
  const router = useRouter();

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      if (window.confirm("Are you sure you want to logout?")) {
        signOut(auth).then(() => router.replace("/login")).catch(error => console.error(error));
      }
    } else {
      Alert.alert(
        "Logout",
        "Are you sure you want to logout?",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Logout", onPress: async () => {
            try {
              await signOut(auth);
              router.replace("/login");
            } catch (error) {
              console.error("Error signing out:", error);
              Alert.alert("Error", "Failed to sign out. Please try again.");
            }
          }},
        ]
      );
    }
  };

  const handleProfile = () => {
    router.push("/profile");
  };

  return (
    <View style={[styles.header, { justifyContent }]}>
      <View style={styles.leftActions}>
        {leftActions.map((action, index) => (
          <TouchableOpacity
            key={index}
            style={styles.leftAction}
            onPress={action.onPress}
          >
            {action.icon}
          </TouchableOpacity>
        ))}
      </View>
      {/* Conditionally render the title only if it's provided and not empty */}
      {title && title.trim() !== '' && <Text style={styles.heading}>{title}</Text>}
      <View style={styles.headerActions}>
        {customActions.map((action, index) => (
          <TouchableOpacity
            key={index}
            style={styles.customAction}
            onPress={action.onPress}
          >
            {action.icon}
          </TouchableOpacity>
        ))}
        {showProfile && (
          <TouchableOpacity
            style={styles.profileButton}
            onPress={handleProfile}
            accessibilityLabel="Profile"
          >
            <Ionicons name="person-circle" size={24} color="#fff" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = {
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',  // Ensures even spacing
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftAction: {
    padding: 8,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  profileButton: {
    padding: 8,
  },
  customAction: {
    padding: 8,
  },
};

export default AppHeader;