import React, { useState } from 'react';
import { 
    View, 
    Text, 
    TextInput, 
    TouchableOpacity, 
    StyleSheet,
    Picker, // Or any other component for selecting dietary preferences
} from 'react-native';

const MealGenerationScreen = ({ navigation }) => {
    const [numberOfPeople, setNumberOfPeople] = useState('3'); // Default to 3 bachelors
    const [dietaryPreference, setDietaryPreference] = useState('both'); // Default to both veg & non-veg

    const handleGenerateMealPlan = () => {
        // TODO: Make API call to your backend to generate the meal plan
        // Pass numberOfPeople and dietaryPreference as parameters
        // For now, let's just navigate back to Home screen
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Generate Meal Plan</Text>

            <TextInput
                style={styles.input}
                placeholder="Number of People"
                keyboardType="numeric"
                value={numberOfPeople}
                onChangeText={setNumberOfPeople}
            />

            <Picker
                selectedValue={dietaryPreference}
                onValueChange={(itemValue) => setDietaryPreference(itemValue)}
            >
                <Picker.Item label="Vegetarian" value="veg" />
                <Picker.Item label="Non-Vegetarian" value="non-veg" />
                <Picker.Item label="Both" value="both" />
            </Picker>

            <TouchableOpacity style={styles.button} onPress={handleGenerateMealPlan}>
                <Text style={styles.buttonText}>Generate</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    // ... (Add your styles here)
});

export default MealGenerationScreen;