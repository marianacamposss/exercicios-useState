import { useState } from 'react';
import { StyleSheet, Text, View, Button, SafeAreaView } from 'react-native';

export default function ExercicioVisibilidade() {
  // 1. Declaramos o estado 'estaVisivel' com valor inicial 'true'.
  // O TypeScript infere que o tipo é 'boolean'.
  const [estaVisivel, setEstaVisivel] = useState(true);

  // 2. A função de 'toggle'. A expressão '!estaVisivel' inverte
  // o valor booleano atual (true vira false, false vira true).
  const handleToggleVisibilidade = () => {
    setEstaVisivel(!estaVisivel);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Button title="Mostrar/Ocultar" onPress={handleToggleVisibilidade} />

      {/* 3. Renderização Condicional: A expressão lógica '&&' (E) significa
          que o componente <Text> à direita SÓ será renderizado se a condição
          à esquerda ('estaVisivel') for verdadeira. */}
      {estaVisivel && <Text style={styles.text}>Estou aqui!</Text>}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 24, marginTop: 20, fontWeight: 'bold' },
});