import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  FlatList, StyleSheet, StatusBar, Alert, SafeAreaView, ScrollView,
} from 'react-native';
import SummaryCard from '../components/SummaryCard';
import FoodItem from '../components/FoodItem';
import { FOOD_LIST } from '../data/foods';

const DAILY_GOAL = 2000;

export default function App() {
  const [log, setLog] = useState([]);
  const [customName, setCustomName] = useState('');
  const [customCal, setCustomCal] = useState('');
  const [search, setSearch] = useState('');

  // Suma total de calorías
  const totalCalories = log.reduce((sum, item) => sum + item.calories, 0);

  // Agregar alimento al log
  const addFood = (food) => {
    const newEntry = { ...food, logId: Date.now().toString() };
    setLog(prev => [newEntry, ...prev]);
  };

  // Agregar alimento personalizado
  const addCustomFood = () => {
    if (!customName.trim()) {
      Alert.alert('Error', 'Escribe el nombre del alimento');
      return;
    }
    const cal = parseInt(customCal);
    if (isNaN(cal) || cal <= 0) {
      Alert.alert('Error', 'Ingresa calorías válidas (número positivo)');
      return;
    }
    addFood({ id: 'custom', name: `✏️ ${customName}`, calories: cal });
    setCustomName('');
    setCustomCal('');
  };

  // Eliminar entrada del log
  const removeEntry = (logId) => {
    setLog(prev => prev.filter(item => item.logId !== logId));
  };

  // Resetear el día
  const resetDay = () => {
    Alert.alert(
      'Reiniciar día',
      '¿Seguro que quieres borrar todo el registro de hoy?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sí, reiniciar', onPress: () => setLog([]), style: 'destructive' },
      ]
    );
  };

  // Filtrar lista de alimentos
  const filteredFoods = FOOD_LIST.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#12121F" />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.appTitle}>💪 CalorieTracker</Text>
          <TouchableOpacity onPress={resetDay} style={styles.resetBtn}>
            <Text style={styles.resetText}>Reiniciar</Text>
          </TouchableOpacity>
        </View>

        {/* Tarjeta resumen */}
        <SummaryCard total={totalCalories} goal={DAILY_GOAL} />

        {/* Alimento personalizado */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>✏️ Agregar personalizado</Text>
          <TextInput
            style={styles.input}
            placeholder="Nombre del alimento"
            placeholderTextColor="#555"
            value={customName}
            onChangeText={setCustomName}
          />
          <TextInput
            style={styles.input}
            placeholder="Calorías (kcal)"
            placeholderTextColor="#555"
            keyboardType="numeric"
            value={customCal}
            onChangeText={setCustomCal}
          />
          <TouchableOpacity style={styles.addBtn} onPress={addCustomFood}>
            <Text style={styles.addBtnText}>➕ Agregar al registro</Text>
          </TouchableOpacity>
        </View>

        {/* Buscador + lista de alimentos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🍽️ Alimentos rápidos</Text>
          <TextInput
            style={styles.input}
            placeholder="Buscar alimento..."
            placeholderTextColor="#555"
            value={search}
            onChangeText={setSearch}
          />
          {filteredFoods.map(food => (
            <FoodItem key={food.id} food={food} onAdd={addFood} />
          ))}
        </View>

        {/* Log del día */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 Registro de hoy ({log.length})</Text>
          {log.length === 0 ? (
            <Text style={styles.emptyText}>Aún no has agregado nada 🥗</Text>
          ) : (
            log.map(item => (
              <View key={item.logId} style={styles.logItem}>
                <View style={styles.logInfo}>
                  <Text style={styles.logName}>{item.name}</Text>
                  <Text style={styles.logCal}>{item.calories} kcal</Text>
                </View>
                <TouchableOpacity onPress={() => removeEntry(item.logId)}>
                  <Text style={styles.deleteBtn}>🗑️</Text>
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#12121F' },
  scroll: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  appTitle: {
    color: '#FF6B6B',
    fontSize: 24,
    fontWeight: '800',
  },
  resetBtn: {
    backgroundColor: '#2A2A3E',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
  },
  resetText: { color: '#FF6B6B', fontWeight: '600' },
  section: { marginTop: 8, marginBottom: 4 },
  sectionTitle: {
    color: '#E0E0E0',
    fontSize: 16,
    fontWeight: '700',
    marginHorizontal: 16,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#1E1E2E',
    color: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginBottom: 10,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#2A2A3E',
  },
  addBtn: {
    backgroundColor: '#FF6B6B',
    marginHorizontal: 16,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 8,
  },
  addBtnText: { color: '#FFF', fontWeight: '700', fontSize: 15 },
  emptyText: { color: '#555', textAlign: 'center', marginVertical: 20 },
  logItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E2E',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  logInfo: { flex: 1 },
  logName: { color: '#E0E0E0', fontSize: 14, fontWeight: '600' },
  logCal: { color: '#FF6B6B', fontSize: 13 },
  deleteBtn: { fontSize: 20, paddingLeft: 10 },
});