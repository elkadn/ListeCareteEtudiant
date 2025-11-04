import React from 'react';
import { View, StatusBar, StyleSheet } from 'react-native';

// On importe le composant CardList pour afficher la liste des cartes
import { CardList } from './components/CardList';


// C'est le composant principal de l'application : une vue qui contient la liste des cartes
// La focntion est nommée App et est exportée par défaut
export default function App() {
  return (
    // On affiche la vue principale avec le style défini en bas
    < View style={styles.screen}>
      {/* On affiche la barre de statut : un composant natif pour gérer la barre de statut du téléphone */}
      <StatusBar />
            {/* On affiche la barre de statut : un composant natif pour gérer la barre de statut du téléphone */}
      <CardList />
    </ View >
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f7fb' }
});
