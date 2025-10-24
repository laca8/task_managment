import React from 'react';
import {
    View,
    FlatList,
    Text,
    StyleSheet,
} from 'react-native';
import { TaskListProps, Task } from '../types/task';
import TaskItem from './TaskItem';


const TaskList: React.FC<TaskListProps> = ({ tasks, onToggle, onDelete }) => {
    const getStatistics = () => {
        const total = tasks.length;
        const completed = tasks.filter(task => task.completed).length;
        const pending = total - completed;

        return { total, completed, pending };
    };

    const stats = getStatistics();

    /**
     * Renders individual task item
     */
    const renderItem = ({ item }: { item: Task }) => (
        <TaskItem
            task={item}
            onToggle={onToggle}
            onDelete={onDelete}
        />
    );

    /**
     * Renders empty state when no tasks exist
     */
    const renderEmptyState = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={styles.emptyText}>Not tasks found</Text>
            <Text style={styles.emptySubtext}>Add your first task to get started!</Text>
        </View>
    );

    /**
     * Renders statistics header
     */
    const renderHeader = () => {
        if (tasks.length === 0) return null;

        return (
            <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{stats.pending}</Text>
                    <Text style={styles.statLabel}>Pending</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                    <Text style={[styles.statNumber, styles.completedNumber]}>
                        {stats.completed}
                    </Text>
                    <Text style={styles.statLabel}>Completed</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{stats.total}</Text>
                    <Text style={styles.statLabel}>Total</Text>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            {renderHeader()}
            <FlatList
                data={tasks}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={[
                    styles.listContent,
                    tasks.length === 0 && styles.listContentEmpty
                ]}
                ListEmptyComponent={renderEmptyState}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    statsContainer: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    completedNumber: {
        color: '#4CAF50',
    },
    statLabel: {
        fontSize: 14,
        color: '#666',
    },
    statDivider: {
        width: 1,
        backgroundColor: '#eee',
        marginHorizontal: 12,
    },
    listContent: {
        paddingBottom: 20,
    },
    listContentEmpty: {
        flexGrow: 1,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 60,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    emptyText: {
        fontSize: 20,
        fontWeight: '600',
        color: '#666',
        marginBottom: 8,
        textAlign: 'center',
    },
    emptySubtext: {
        fontSize: 16,
        color: '#999',
        textAlign: 'center',
    },
});

export default TaskList;