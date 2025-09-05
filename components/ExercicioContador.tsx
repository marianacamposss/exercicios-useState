import { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { counterEvent } from 'react-native/Libraries/Performance/Systrace';

export default function ExercicioContador() {
    const [contador, setContador] = useState<number>(0)
  // TODO: Crie o estado 'contador' aqui, inicializado com 0.

  const handleIncrementar = () => {
    setContador(contador+1)
    // TODO: Implemente a lógica para aumentar o contador.
  };

  const handleDecrementar = () => {
    setContador(contador-1)
    // TODO: Implemente a lógica para diminuir o contador.
  };

  return (
    <View style={styles.container}>
      <Text style={styles.counterText}>Contador: {contador}</Text>
      <Button title="Incrementar" onPress={handleIncrementar} />
      <Button title="Decrementar" onPress={handleDecrementar} />
    </View>
  );
}

const styles = StyleSheet.create({ 
    container:{
        flex:1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20
    },
    counterText:{
        color: 'red',
        fontSize: 36,
        textAlign: 'center',
    }
 });