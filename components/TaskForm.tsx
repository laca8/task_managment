import React, { useState } from 'react';
import {
    View,
    TextInput,
    TouchableOpacity,
    Text,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    Alert
} from 'react-native';
import { TaskFormProps } from '../types/task';


const TaskForm: React.FC<TaskFormProps> = ({ onAddTask }) => {
    const [inputText, setInputText] = useState<string>('');

    /**
     * Handles adding a new task
     * Validates input before calling parent's onAddTask
     */
    const handleAddTask = () => {
        const trimmedText = inputText.trim();

        // Validation: Check if input is empty
        if (trimmedText === '') {
            if (Platform.OS === 'web') {
                window.alert('Please enter a task description.');
            } else {
                Alert.alert('Error', 'Please enter a task description.');
            }
            return;
        }

        // Validation: Check minimum length
        if (trimmedText.length < 3) {
            if (Platform.OS === 'web') {
                window.alert('Task description must be at least 3 characters long.');
            } else {
                Alert.alert('Error', 'Task description must be at least 3 characters long.');
            }
            return;
        }

        onAddTask(trimmedText);
        setInputText(''); // Clear input after adding
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Add task description..."
                    placeholderTextColor="#999"
                    value={inputText}
                    onChangeText={setInputText}
                    onSubmitEditing={handleAddTask}
                    returnKeyType="done"
                    maxLength={200}
                />
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={handleAddTask}
                    activeOpacity={0.7}
                >
                    <Text style={styles.addButtonText}>+</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderWidth: 0,
        borderRadius: 10,
        paddingHorizontal: 16,
        paddingVertical: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        borderColor: '#4CAF50',
    },
    input: {

        flex: 1,
        fontSize: 16,
        color: '#333',
        paddingVertical: 10,
        outlineColor: 'transparent'

    },
    addButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#4CAF50',
        justifyContent: 'center',
        alignItems: 'center',
        // marginLeft: 5,
    },
    addButtonText: {
        fontSize: 24,
        color: '#fff',
        fontWeight: 'bold',
    },
});

export default TaskForm;