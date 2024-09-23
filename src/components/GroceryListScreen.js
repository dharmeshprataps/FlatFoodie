import React from 'react';
import { 
    View, 
    Text, 
    FlatList, 
    TouchableOpacity, 
    StyleSheet,
} from 'react-native';

const GroceryListScreen = ({ route, navigation }) => {
    const { mealPlan } = route.params; // Get the mealPlan from navigation params

    // TODO: Process mealPlan to generate a list of grocery items
    // For now, let's simulate a sample grocery list
    const groceryList = [
        { item: 'Rice', quantity: '2 kg' },
        { item: 'Potatoes', quantity: '1 kg' },
        { item: 'Onions', quantity: '500 g' },
        // ... add more items based on the mealPlan
    ];

    const handleAddToFlipkart = () => {
        // TODO: Implement Flipkart Grocery integration to add items to cart
        // You'll likely need to use their API if available
    };

    const renderGroceryItem = ({ item }) => (
        <View style={styles.groceryItem}>
            <Text>{item.item} - {item.quantity}</Text>
            {/* Add checkbox or other UI to mark items as purchased */}
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Grocery List</Text>

            <FlatList
                data={groceryList}
                renderItem={renderGroceryItem}
                keyExtractor={(item) => item.item}
            />

            <TouchableOpacity style={styles.button} onPress={handleAddToFlipkart}>
                <Text style={styles.buttonText}>Add to Flipkart</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    // ... (Add your styles here)
});

export default GroceryListScreen;