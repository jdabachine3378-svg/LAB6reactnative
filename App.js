// Étape 10 : Intégrer tous les composants dans App.js
// Ce fichier est le point d'entrée de l'application
// Il assemble tous les composants : AppHeader, MenuItems, et AppFooter

import * as React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import AppHeader from './components/AppHeader';
import AppFooter from './components/AppFooter';
import MenuItems from './components/MenuItems';

export default function App() {
  return (
    <>
      {/* StatusBar avec texte clair pour s'adapter au fond sombre */}
      <StatusBar barStyle="light-content" />
      
      {/* Container principal qui contient le header et la liste */}
      {/* Le header reste fixe en haut */}
      {/* La SectionList occupe tout l'espace central */}
      <View style={styles.container}>
        <AppHeader />
        <MenuItems />
      </View>
      
      {/* Container pour le footer */}
      {/* Le footer de l'app reste en bas de l'écran, en dehors de la zone scrollable de SectionList */}
      <View style={styles.footerContainer}>
        <AppFooter />
      </View>
    </>
  );
}

// Styles pour le layout principal
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#333333',
  },
  footerContainer: {
    backgroundColor: '#333333',
  },
});

