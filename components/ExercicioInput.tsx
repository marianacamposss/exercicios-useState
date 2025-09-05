import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, SafeAreaView } from 'react-native';

export default function ExercicioInput() {
  // 1. Declaramos o estado 'texto' com valor inicial de string vazia.
  const [texto, setTexto] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Digite algo..."
        // 2. A prop 'value' força o input a exibir sempre o valor do nosso estado.
        // Isso é o que o torna um "componente controlado".
        value={texto}
        // 3. A prop 'onChangeText' é uma função chamada a cada dígito.
        // Ela nos dá o novo texto, que usamos para atualizar nosso estado com 'setTexto'.
        onChangeText={setTexto}
      />
      {/* 4. Este Text simplesmente reflete o valor atual do estado, criando o efeito de 'espelho'. */}
      <Text style={styles.text}>Você digitou: {texto}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    fontSize: 18,
  },
  text: { fontSize: 20, marginTop: 20 },
});