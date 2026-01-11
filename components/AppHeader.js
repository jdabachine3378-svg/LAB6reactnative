// Étape 3 : Créer l'en-tête de l'application (AppHeader)
// Ce composant affiche le nom du restaurant en haut de l'écran

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AppHeader() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Restaurant</Text>
    </View>
  );
}

// Styles pour l'en-tête
// Le fond de l'en-tête utilise la couleur #F4CE14 (jaune)
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F4CE14',
    paddingTop: 50,
    paddingBottom: 16,
  },
  title: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: 'bold',
    color: 'black',
  },
});

