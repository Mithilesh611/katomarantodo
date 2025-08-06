import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTodoStore } from '../../src/store/todoStore';
import { PieChart, ProgressChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;

export default function ProgressScreen() {
  const { getStats, tasks } = useTodoStore();
  const stats = getStats();

  const completionRate = stats.total > 0 ? stats.completed / stats.total : 0;
  const overdueRate = stats.total > 0 ? stats.overdue / stats.total : 0;

  const pieChartData = [
    {
      name: 'Completed',
      population: stats.completed,
      color: '#34C759',
      legendFontColor: '#1a1a1a',
      legendFontSize: 12,
    },
    {
      name: 'Open',
      population: stats.open,
      color: '#007AFF',
      legendFontColor: '#1a1a1a',
      legendFontSize: 12,
    },
    {
      name: 'Overdue',
      population: stats.overdue,
      color: '#FF3B30',
      legendFontColor: '#1a1a1a',
      legendFontSize: 12,
    },
  ].filter(item => item.population > 0);

  const progressData = {
    data: [completionRate],
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(26, 26, 26, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#007AFF',
    },
  };

  const renderStatCard = (title, value, icon, color) => (
    <View style={styles.statCard}>
      <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <View style={styles.statContent}>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statTitle}>{title}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Progress Overview</Text>
          <Text style={styles.subtitle}>
            Track your productivity and task completion
          </Text>
        </View>

        {/* Completion Rate Chart */}
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Completion Rate</Text>
          <View style={styles.progressChart}>
            <ProgressChart
              data={progressData}
              width={screenWidth - 64}
              height={180}
              strokeWidth={16}
              radius={64}
              chartConfig={chartConfig}
              hideLegend={false}
            />
            <View style={styles.progressText}>
              <Text style={styles.progressPercentage}>
                {Math.round(completionRate * 100)}%
              </Text>
              <Text style={styles.progressLabel}>Completed</Text>
            </View>
          </View>
        </View>

        {/* Task Distribution Chart */}
        {pieChartData.length > 0 && (
          <View style={styles.chartContainer}>
            <Text style={styles.chartTitle}>Task Distribution</Text>
            <PieChart
              data={pieChartData}
              width={screenWidth - 64}
              height={220}
              chartConfig={chartConfig}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          </View>
        )}

        {/* Statistics Cards */}
        <View style={styles.statsGrid}>
          {renderStatCard('Total Tasks', stats.total, 'list', '#007AFF')}
          {renderStatCard('Completed', stats.completed, 'checkmark-circle', '#34C759')}
          {renderStatCard('Open', stats.open, 'ellipse-outline', '#007AFF')}
          {renderStatCard('Overdue', stats.overdue, 'time', '#FF3B30')}
        </View>

        {/* Productivity Tips */}
        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>Productivity Tips</Text>
          <View style={styles.tipItem}>
            <Ionicons name="bulb-outline" size={20} color="#007AFF" />
            <Text style={styles.tipText}>
              Break large tasks into smaller, manageable subtasks
            </Text>
          </View>
          <View style={styles.tipItem}>
            <Ionicons name="time-outline" size={20} color="#007AFF" />
            <Text style={styles.tipText}>
              Set realistic due dates to avoid feeling overwhelmed
            </Text>
          </View>
          <View style={styles.tipItem}>
            <Ionicons name="checkmark-done-outline" size={20} color="#007AFF" />
            <Text style={styles.tipText}>
              Celebrate small wins to stay motivated
            </Text>
          </View>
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
  header: {
    padding: 16,
    backgroundColor: '#ffffff',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#8E8E93',
  },
  chartContainer: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  progressChart: {
    alignItems: 'center',
  },
  progressText: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressPercentage: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  progressLabel: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    marginHorizontal: '1%',
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  statTitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  tipsContainer: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: '#666666',
    marginLeft: 12,
    lineHeight: 20,
  },
}); 