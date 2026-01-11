// Étape 4 : Créer le pied de page (AppFooter)
// Ce composant affiche le copyright en bas de l'écran

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AppFooter() {
  return (
    <View style={styles.container}>
      <Text style={styles.footerText}>All rights reserved by My Restaurant, 2025</Text>
    </View>
  );
}

// Styles pour le footer
// Le footer est sur fond #EE9972 (orange), avec un texte centré
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#EE9972',
    paddingVertical: 10,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 14,
    fontStyle: 'italic',
    color: '#333333',
  },
});

