import React from 'react';
import { View, Text, Button, StyleSheet, SafeAreaView } from 'react-native';

const DetailsScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Tela de Detalhes</Text>
        <View style={styles.buttonContainer}>
          <Button
            title="Voltar para Home"
            onPress={() => navigation.goBack()}
            color="#666"
          />
        </View>
        <View style={styles.buttonContainer}>
          <Button
            title="Ver Lista de Filmes"
            onPress={() => navigation.navigate('Movies')}
            color="#f4511e"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    marginBottom: 30,
    color: '#333333',
    fontWeight: 'bold',
  },
  buttonContainer: {
    marginVertical: 10,
    width: '100%',
    maxWidth: 300,
  },
});

export default DetailsScreen;
