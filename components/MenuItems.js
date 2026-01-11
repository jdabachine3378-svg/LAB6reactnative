// Étape 5 : Définir les données du menu et la SectionList (MenuItems)
// Ce composant affiche le menu du restaurant organisé par sections

import React from 'react';
import { View, Text, StyleSheet, SectionList } from 'react-native';

// Données du menu organisées par sections
// Chaque section a un titre et un tableau de plats (nom + prix)
const menuItemsToDisplay = [
  {
    title: 'Appetizers',
    data: [
      { name: 'Hummus', price: '$5.00' },
      { name: 'Moutabal', price: '$5.00' },
      { name: 'Falafel', price: '$7.50' },
      { name: 'Marinated Olives', price: '$5.00' },
      { name: 'Kofta', price: '$5.00' },
      { name: 'Eggplant Salad', price: '$8.50' },
    ],
  },
  {
    title: 'Main Dishes',
    data: [
      { name: 'Lentil Burger', price: '$10.00' },
      { name: 'Smoked Salmon', price: '$14.00' },
      { name: 'Kofta Burger', price: '$11.00' },
      { name: 'Turkish Kebab', price: '$15.50' },
    ],
  },
  {
    title: 'Sides',
    data: [
      { name: 'Fries', price: '$3.00' },
      { name: 'Buttered Rice', price: '$3.00' },
      { name: 'Bread Sticks', price: '$3.00' },
      { name: 'Pita Pocket', price: '$3.00' },
      { name: 'Lentil Soup', price: '$3.75' },
      { name: 'Greek Salad', price: '$6.00' },
      { name: 'Rice Pilaf', price: '$4.00' },
    ],
  },
  {
    title: 'Desserts',
    data: [
      { name: 'Baklava', price: '$3.00' },
      { name: 'Tartufo', price: '$3.00' },
      { name: 'Tiramisu', price: '$5.00' },
      { name: 'Panna Cotta', price: '$5.00' },
    ],
  },
];

// Étape 6 : Créer le composant Item pour une ligne du menu
// Item reçoit un nom et un prix en props
// La ligne sera affichée sur un fond sombre avec texte clair
const Item = ({ name, price }) => (
  <View style={styles.itemRow}>
    <Text style={styles.itemText}>{name}</Text>
    <Text style={styles.itemPrice}>{price}</Text>
  </View>
);

// Étape 8 : Ajouter un séparateur et un pied de page SectionList
// ItemSeparatorComponent ajoute une fine ligne entre chaque plat
const Separator = () => <View style={styles.separator} />;

// ListFooterComponent ajoute un texte en bas de la liste (dans la zone scrollable)
const ListFooter = () => (
  <Text style={styles.listFooterText}>
    All rights reserved by My Restaurant, 2025
  </Text>
);

// Étape 7 : Configurer SectionList (renderItem + renderSectionHeader)
// Composant principal MenuItems qui utilise SectionList
export default function MenuItems() {
  // Fonction appelée pour chaque élément de chaque section
  // renderItem affiche chaque plat via le composant Item
  const renderItem = ({ item }) => <Item name={item.name} price={item.price} />;

  // Fonction appelée pour chaque en-tête de section
  // renderSectionHeader affiche les titres de sections (Appetizers, Main Dishes, etc.)
  const renderSectionHeader = ({ section: { title } }) => (
    <Text style={styles.sectionHeader}>{title}</Text>
  );

  return (
    <View style={styles.container}>
      <SectionList
        sections={menuItemsToDisplay}
        keyExtractor={(item, index) => item.name + index}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        ItemSeparatorComponent={Separator}
        ListFooterComponent={ListFooter}
      />
    </View>
  );
}

// Étape 9 : Ajouter les styles (MenuItems – styles complets)
// Les sections sont en jaune #F4CE14
// Le fond général est gris foncé #333333
// Les textes des plats et prix sont clairs #EDEFEE
// Le séparateur est une simple bordure horizontale
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#333333',
  },
  sectionHeader: {
    backgroundColor: '#F4CE14',
    color: 'black',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 8,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#333333',
  },
  itemText: {
    color: '#EDEFEE',
    fontSize: 18,
  },
  itemPrice: {
    color: '#EDEFEE',
    fontSize: 18,
  },
  separator: {
    borderBottomWidth: 1,
    borderColor: '#EDEFEE',
  },
  listFooterText: {
    paddingVertical: 10,
    textAlign: 'center',
    fontSize: 14,
    fontStyle: 'italic',
    color: '#EDEFEE',
    backgroundColor: '#333333',
  },
});

