import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Button } from 'react-native/types_generated/index';


// On utilise une exportation par défaut c'est à dire que la fonction sera appelé directement lors de l'importation
// La focntion reçoit les arguments title, description et image
export default function CardItem({ title, description, image, url }) {
  return (
    // On retourne une vue avec une image et du texte à l'intérieur
    // On utilise les styles définis en bas du fichier
    <View style={styles.card}>
      {/* C'est le code de l'image ou l'url est l'arguement passé en paramètre de la fonction  */}
      <Image source={{ uri: image }} style={styles.cover} />

      {/* On a une vue à l'intérieur pour le text qui affiche le titre et la description  */}
      {/* On applique le style body défini en bas  */}
      <View style={styles.body}>
        {/* On affiche le titre et on applique le style title défini en bas  */}
        <Text style={styles.title}>{title}</Text>
        {/* On affiche la description et on applique le style desc défini en bas  */}
        <Text style={styles.desc}>{description}</Text>
      </View>

      <Button title="En savoir plus"       onPress={() => Linking.openURL(url)}
 />
    </View>
  );
}

// On définit les styles pour le composant CardItem 
  // On utilise StyleSheet.create pour créer un objet de styles (équivaut du CSS en web)
  // On a 3 styles principaux : card (Pour la vue principale), cover (Pour l'image), body(Pour la vue affichant le titre et la descritpion), title (Pour le titre) et desc (Pour la description)
const styles = StyleSheet.create({
  card: {
    width: '100%', // La carte prend toute la largeur disponible
    backgroundColor: '#fff', // Fond blanc
    borderRadius: 12, // Bords arrondis
    overflow: 'hidden', // Pour que l'image respecte les bords arrondis
    marginBottom: 16, // Marge en bas entre les cartes
    elevation: 3,  // Ombre pour Android
  },
  cover: { width: '100%', height: 150 }, // Style de l'image (largeur complète et hauteur fixe)
  body: { padding: 12 }, // Style de la vue contenant le texte (padding autour)
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 }, // Style du titre (taille, gras, marge en bas)
  desc: { color: '#555' } // Style de la description (couleur gris foncé)
});
