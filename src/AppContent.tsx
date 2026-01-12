/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { StyleSheet } from 'react-native-unistyles';
import { TextInput } from './TextInput';

// Generate 100 items for heavy list
const ITEMS = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  title: `Item ${i + 1}`,
  description: `This is the description for item number ${
    i + 1
  }. It contains some sample text to make the list more realistic.`,
  category: ['Personal', 'Work', 'Shopping', 'Health', 'Finance'][i % 5],
  priority: ['Low', 'Medium', 'High', 'Urgent'][i % 4],
  status: ['Pending', 'In Progress', 'Completed', 'Cancelled'][i % 4],
}));

function AppContent() {
  const [searchQuery, setSearchQuery] = useState('');

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'Low':
        return styles.badgeLow;
      case 'Medium':
        return styles.badgeMedium;
      case 'High':
        return styles.badgeHigh;
      case 'Urgent':
        return styles.badgeUrgent;
      default:
        return styles.badgeLow;
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Pending':
        return styles.statusPending;
      case 'In Progress':
        return styles.statusInProgress;
      case 'Completed':
        return styles.statusCompleted;
      case 'Cancelled':
        return styles.statusCancelled;
      default:
        return styles.statusPending;
    }
  };

  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        bottomOffset={20}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.header]}>
          <Text style={styles.title}>Heavy List Demo</Text>
          <Text style={styles.subtitle}>100 Items • Performance Test</Text>
        </View>

        {/* Search Input */}
        <View style={styles.searchContainer}>
          <TextInput
            label="Search"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search items..."
            variant="outlined"
          />
        </View>

        {ITEMS.map(item => (
          <View key={item.id} style={styles.itemCard}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <View style={[styles.badge, getPriorityStyle(item.priority)]}>
                <Text style={styles.badgeText}>{item.priority}</Text>
              </View>
            </View>

            <Text style={styles.itemDescription}>{item.description}</Text>

            <View style={styles.itemFooter}>
              <View style={styles.categoryContainer}>
                <Text style={styles.categoryLabel}>Category:</Text>
                <Text style={styles.categoryValue}>{item.category}</Text>
              </View>

              <View style={styles.statusContainer}>
                <View style={[styles.statusDot, getStatusStyle(item.status)]} />
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>🚀 Heavy List Test • 100 Items</Text>
          <Text style={[styles.footerText, { marginTop: 8 }]}>
            ✨ Smooth Scrolling • Performance Test
          </Text>
        </View>
      </KeyboardAwareScrollView>
    </View>
  );
}

export default AppContent;

const styles = StyleSheet.create((theme, rt) => ({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: rt.insets.top,
    paddingBottom: rt.insets.bottom,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
    backgroundColor: '#6366f1',
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  itemCard: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    flex: 1,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },
  badgeLow: {
    backgroundColor: '#e0f2fe',
  },
  badgeMedium: {
    backgroundColor: '#fef3c7',
  },
  badgeHigh: {
    backgroundColor: '#fed7aa',
  },
  badgeUrgent: {
    backgroundColor: '#fecaca',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1f2937',
  },
  itemDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    marginBottom: 12,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryLabel: {
    fontSize: 12,
    color: '#9ca3af',
    marginRight: 4,
  },
  categoryValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6366f1',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusPending: {
    backgroundColor: '#fbbf24',
  },
  statusInProgress: {
    backgroundColor: '#3b82f6',
  },
  statusCompleted: {
    backgroundColor: '#10b981',
  },
  statusCancelled: {
    backgroundColor: '#ef4444',
  },
  statusText: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
}));
