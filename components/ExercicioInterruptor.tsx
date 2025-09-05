import { useState } from 'react';
import { StyleSheet, Text, View, Button, SafeAreaView } from 'react-native';

export default function ExercicioInterruptor() {
  // 1. Estado para controlar se a luz está ligada ou não. Começa 'false' (apagada).
  const [luzLigada, setLuzLigada] = useState(false);

  // 2. Função para alternar (toggle) o estado booleano.
  const handleToggleLuz = () => {
    setLuzLigada(!luzLigada);
  };

  // 3. Estilos dinâmicos: definimos a cor de fundo com base no estado.
  const containerStyle = {
    backgroundColor: luzLigada ? '#FFFFE0' : '#2c2c2c', // Amarelo claro ou cinza escuro
  };
  const textStyle = {
    color: luzLigada ? '#000000' : '#FFFFFF', // Preto ou branco para contraste
  };

  return (
    // 4. Usamos um array de estilos: o estilo base 'container' e o dinâmico 'containerStyle'.
    <SafeAreaView style={[styles.container, containerStyle]}>
      {/* 5. Usamos um operador ternário para mudar o texto exibido com base no estado. */}
      <Text style={[styles.text, textStyle]}>
        A luz está {luzLigada ? 'Acesa' : 'Apagada'}
      </Text>
      <Button title="Interruptor" onPress={handleToggleLuz} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});