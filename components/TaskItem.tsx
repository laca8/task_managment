import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
    Platform,
} from 'react-native';
import { TaskItemProps } from '../types/task';


const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
    /**
     * Handles task deletion with confirmation
     */
    const handleDelete = () => {
        if (Platform.OS === 'web') {
            const confirmed = window.confirm('Are you sure you want to delete this task?');
            if (confirmed) {
                onDelete(task.id);
            }

        } else {
            Alert.alert(
                'Delete Task',
                'Are you sure you want to delete this task?',
                [
                    { text: 'Cancel', style: 'cancel' },
                    {
                        text: 'Delete',
                        style: 'destructive',
                        onPress: () => onDelete(task.id)
                    }
                ]
            );
        }


    };

    /**
     * Formats the creation date for display
     */
    const formatDate = (date: Date): string => {
        const d = new Date(date);
        const hours = d.getHours().toString().padStart(2, '0');
        const minutes = d.getMinutes().toString().padStart(2, '0');
        return `${hours}:${minutes}`;
    };

    return (
        <View style={styles.container}>
            {/* Checkbox and Task Text */}
            <TouchableOpacity
                style={styles.taskContent}
                onPress={() => onToggle(task.id)}
                activeOpacity={0.7}
            >
                {/* Custom Checkbox */}
                <View style={[
                    styles.checkbox,
                    task.completed && styles.checkboxCompleted
                ]}>
                    {task.completed && (
                        <Text style={styles.checkmark}>✓</Text>
                    )}
                </View>

                {/* Task Description */}
                <View style={styles.textContainer}>
                    <Text
                        style={[
                            styles.taskText,
                            task.completed && styles.taskTextCompleted
                        ]}
                        numberOfLines={2}
                    >
                        {task.description}
                    </Text>
                    <Text style={styles.timeText}>
                        {formatDate(task.createdAt)}
                    </Text>
                </View>
            </TouchableOpacity>

            {/* Delete Button */}
            <TouchableOpacity
                style={styles.deleteButton}
                onPress={handleDelete}
                activeOpacity={0.7}
            >
                <Text style={styles.deleteButtonText}>🗑️</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        elevation: 2,
    },
    taskContent: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#ddd',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 12,
    },
    checkboxCompleted: {
        backgroundColor: '#4CAF50',
        borderColor: '#4CAF50',
    },
    checkmark: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    textContainer: {
        flex: 1,
        marginRight: 12,
    },
    taskText: {
        fontSize: 16,
        color: '#333',
        textAlign: 'right',
        marginBottom: 4,
    },
    taskTextCompleted: {
        textDecorationLine: 'line-through',
        color: '#999',
        opacity: 0.6,
    },
    timeText: {
        fontSize: 12,
        color: '#999',
        textAlign: 'right',
    },
    deleteButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        backgroundColor: '#ffebee',
    },
    deleteButtonText: {
        fontSize: 20,
    },
});

export default TaskItem;