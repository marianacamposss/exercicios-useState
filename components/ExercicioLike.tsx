import { useState } from 'react';
import { StyleSheet, Text, View, Button, SafeAreaView } from 'react-native';

export default function ExercicioLike() {
  // 1. Estado para o número total de likes.
  const [likes, setLikes] = useState(23);
  // 2. Estado booleano para controlar se o usuário JÁ curtiu ou não.
  const [curtido, setCurtido] = useState(false);

  const handleLike = () => {
    // 3. Lógica condicional principal
    if (curtido) {
      // 4. Se já estava curtido, vamos descurtir:
      // Subtraímos 1 dos likes e definimos 'curtido' como false.
      setLikes(likes - 1);
      setCurtido(false);
    } else {
      // 5. Se não estava curtido, vamos curtir:
      // Somamos 1 aos likes e definimos 'curtido' como true.
      setLikes(likes + 1);
      setCurtido(true);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>❤️ {likes} likes</Text>
      <Button
        // 6. O texto do botão também é dinâmico, baseado no estado 'curtido'.
        title={curtido ? 'Descurtir' : 'Curtir'}
        onPress={handleLike}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 24, marginBottom: 20 },
});