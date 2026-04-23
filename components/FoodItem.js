import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const FoodItem = ({ food, onAdd }) => {
  return (
    <View style={styles.item}>
      <View style={styles.info}>
        <Text style={styles.name}>{food.name}</Text>
        <Text style={styles.calories}>{food.calories} kcal</Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={() => onAdd(food)}>
        <Text style={styles.buttonText}>+ Agregar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E2E',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    elevation: 3,
  },
  info: { flex: 1 },
  name: {
    color: '#E0E0E0',
    fontSize: 15,
    fontWeight: '600',
  },
  calories: {
    color: '#FF6B6B',
    fontSize: 13,
    marginTop: 2,
  },
  button: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 13,
  },
});

export default FoodItem;