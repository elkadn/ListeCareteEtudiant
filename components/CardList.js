import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';

// on importe le composant CardItem
import CardItem from './CardItem';

// on importe les données des cartes depuis le fichier JSON
import cards from '../data/cards.json';






// On définit et on exporte le composant CardList qui affiche une liste de cartes (basé sur CardItem)
export function CardList() {
  // Le renderItem est une fonction qui retourne un composant CardItem pour chaque élément de la liste
  const renderItem = ({ item }) => (
    <CardItem // Pour chaque CardItem, on passe les props title, description et image à partir de l'élément courant (item)
      title={item.title}
      description={item.description}
      image={item.image}
      url={item.url}
    />
  );

  return (
    <View style={styles.container}>
      {/* Après cela, on utilise un FlatList pour afficher la liste des cartes */}
      <FlatList
      // Le FlatList prend les données (cards), une fonction pour extraire la clé unique (keyExtractor) et la fonction renderItem définie plus haut
        data={cards}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        // On applique aussi quelques styles pour le conteneur et le FlatList lui-même
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

// On définit les styles pour le composant principal CardList
const styles = StyleSheet.create({
  container: { flex: 1 }
});
