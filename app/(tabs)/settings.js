import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  SafeAreaView,
  ScrollView,
  TextInput,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTodoStore } from '../../src/store/todoStore';
import { authService } from '../../src/services/authService';
import { router } from 'expo-router';

export default function SettingsScreen() {
  const { user, logout, setUser } = useTodoStore();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editedName, setEditedName] = useState(user?.name || '');
  const [editedAvatar, setEditedAvatar] = useState(user?.picture || '');

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('Starting logout process...');
              // First clear the stored user data
              await authService.signOut();
              console.log('User data cleared from storage');
              
              // Then clear the store
              logout();
              console.log('User cleared from store');
              
              // Show success message
              Alert.alert(
                'Logged Out',
                'You have been successfully logged out.',
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      // Redirect to auth screen
                      console.log('Redirecting to auth screen');
                      router.replace('/auth');
                    }
                  }
                ]
              );
            } catch (error) {
              console.error('Logout error:', error);
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
        },
      ]
    );
  };

  const handleEditProfile = () => {
    setIsEditingProfile(true);
    setEditedName(user?.name || '');
    setEditedAvatar(user?.picture || '');
  };

  const handleSaveProfile = () => {
    if (!editedName.trim()) {
      Alert.alert('Error', 'Please enter a valid name');
      return;
    }

    const updatedUser = {
      ...user,
      name: editedName.trim(),
      picture: editedAvatar.trim() || user?.picture,
    };

    setUser(updatedUser);
    setIsEditingProfile(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleCancelEdit = () => {
    setIsEditingProfile(false);
    setEditedName(user?.name || '');
    setEditedAvatar(user?.picture || '');
  };

  const handleAvatarPress = () => {
    Alert.prompt(
      'Change Avatar',
      'Enter avatar URL:',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Set',
          onPress: (url) => {
            if (url && url.trim()) {
              setEditedAvatar(url.trim());
            }
          }
        }
      ],
      'plain-text',
      editedAvatar
    );
  };

  const renderSettingItem = (icon, title, subtitle, onPress, showArrow = true) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.settingLeft}>
        <View style={[styles.iconContainer, { backgroundColor: '#007AFF20' }]}>
          <Ionicons name={icon} size={20} color="#007AFF" />
        </View>
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {showArrow && (
        <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileHeader}>
            <TouchableOpacity onPress={handleAvatarPress} disabled={!isEditingProfile}>
              {user?.picture ? (
                <Image source={{ uri: user.picture }} style={styles.profileImage} />
              ) : (
                <View style={styles.profilePlaceholder}>
                  <Text style={styles.profileInitial}>
                    {user?.name?.charAt(0) || 'U'}
                  </Text>
                </View>
              )}
              {isEditingProfile && (
                <View style={styles.editAvatarOverlay}>
                  <Ionicons name="camera" size={16} color="#ffffff" />
                </View>
              )}
            </TouchableOpacity>
            <View style={styles.profileInfo}>
              {isEditingProfile ? (
                <View style={styles.editNameContainer}>
                  <TextInput
                    style={styles.editNameInput}
                    value={editedName}
                    onChangeText={setEditedName}
                    placeholder="Enter your name"
                    placeholderTextColor="#8E8E93"
                    autoFocus
                  />
                </View>
              ) : (
                <TouchableOpacity onPress={handleEditProfile} style={styles.nameContainer}>
                  <Text style={styles.profileName}>{user?.name || 'User'}</Text>
                  <Ionicons name="pencil" size={16} color="#007AFF" style={styles.editIcon} />
                </TouchableOpacity>
              )}
              <Text style={styles.profileEmail}>{user?.email || 'user@example.com'}</Text>
            </View>
          </View>
          
          {isEditingProfile && (
            <View style={styles.editActions}>
              <TouchableOpacity style={styles.cancelButton} onPress={handleCancelEdit}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Settings Section */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Account</Text>
          
          {renderSettingItem(
            'person-outline',
            'Edit Profile',
            'Update your name and avatar',
            handleEditProfile
          )}

          {renderSettingItem(
            'notifications-outline',
            'Notifications',
            'Manage notification preferences',
            () => {
              // Navigate to notifications settings
            }
          )}

          {renderSettingItem(
            'shield-outline',
            'Privacy & Security',
            'Manage your privacy settings',
            () => {
              // Navigate to privacy settings
            }
          )}
        </View>

        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>App</Text>
          
          {renderSettingItem(
            'help-circle-outline',
            'Help & Support',
            'Get help and contact support',
            () => {
              // Navigate to help screen
            }
          )}

          {renderSettingItem(
            'document-text-outline',
            'Terms of Service',
            'Read our terms and conditions',
            () => {
              // Navigate to terms screen
            }
          )}

          {renderSettingItem(
            'shield-checkmark-outline',
            'Privacy Policy',
            'Read our privacy policy',
            () => {
              // Navigate to privacy policy screen
            }
          )}

          {renderSettingItem(
            'information-circle-outline',
            'About',
            'App version and information',
            () => {
              // Navigate to about screen
            }
          )}
        </View>

        {/* Logout Section */}
        <View style={styles.settingsSection}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <View style={styles.logoutContent}>
              <View style={[styles.iconContainer, { backgroundColor: '#FF3B3020' }]}>
                <Ionicons name="log-out-outline" size={20} color="#FF3B30" />
              </View>
              <Text style={styles.logoutText}>Logout</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>TodoApp v1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  profileSection: {
    backgroundColor: '#ffffff',
    marginBottom: 16,
    padding: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 16,
  },
  profilePlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileInitial: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  editAvatarOverlay: {
    position: 'absolute',
    bottom: 0,
    right: 12,
    backgroundColor: '#007AFF',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  editIcon: {
    marginLeft: 8,
  },
  editNameContainer: {
    marginBottom: 4,
  },
  editNameInput: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#007AFF',
    paddingVertical: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#8E8E93',
  },
  editActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    marginRight: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#8E8E93',
    fontWeight: '500',
  },
  saveButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#007AFF',
    marginLeft: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '500',
  },
  settingsSection: {
    backgroundColor: '#ffffff',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    color: '#1a1a1a',
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  logoutButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  logoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutText: {
    fontSize: 16,
    color: '#FF3B30',
    marginLeft: 12,
    fontWeight: '500',
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  versionText: {
    fontSize: 14,
    color: '#8E8E93',
  },
}); 