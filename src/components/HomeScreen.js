import React, { useState, useEffect } from 'react';
import { 
    View, 
    Text, 
    TouchableOpacity, 
    StyleSheet,
    FlatList, // For displaying the meal plan
} from 'react-native';

const HomeScreen = ({ navigation }) => {
    const [currentMealPlan, setCurrentMealPlan] = useState(null); // Initially no meal plan

    useEffect(() => {
        // TODO: Fetch the current meal plan from your backend (if one exists)
        // For now, let's simulate a sample meal plan
        const sampleMealPlan = [
            { day: 'Monday', breakfast: 'Poha', lunch: 'Rajma Chawal', dinner: 'Chicken Curry & Rice' },
            { day: 'Tuesday', breakfast: 'Idli Sambar', lunch: 'Paneer Butter Masala & Roti', dinner: 'Vegetable Biryani' },
            // ... add more days and meals
        ];
        setCurrentMealPlan(sampleMealPlan);
    }, []);

    const handleGenerateMealPlan = () => {
        navigation.navigate('MealGeneration');
    };

    const handleViewGroceryList = () => {
        // TODO: Navigate to Grocery List screen
        // You'll need to pass the currentMealPlan as a prop to the GroceryList screen
    };

    const renderMealItem = ({ item }) => (
        <View style={styles.mealItem}>
            <Text style={styles.mealDay}>{item.day}</Text>
            <Text>Breakfast: {item.breakfast}</Text>
            <Text>Lunch: {item.lunch}</Text>
            <Text>Dinner: {item.dinner}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Home</Text>

            {currentMealPlan ? (
                <FlatList
                    data={currentMealPlan}
                    renderItem={renderMealItem}
                    keyExtractor={(item) => item.day}
                />
            ) : (
                <Text>No meal plan yet. Generate one!</Text>
            )}

            <TouchableOpacity style={styles.button} onPress={handleGenerateMealPlan}>
                <Text style={styles.buttonText}>Generate Meal Plan</Text>
            </TouchableOpacity>

            {currentMealPlan && (
                <TouchableOpacity style={styles.button} onPress={handleViewGroceryList}>
                    <Text style={styles.buttonText}>View Grocery List</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    // ... (Add your styles here)
});

export default HomeScreen;