import { Text, View, Image, TouchableOpacity } from 'react-native';
import styles from '../../Styles.js';

export default function Home() {
    return (
        <View style={styles.container}>
      <Image
        source={require('../Images/home.jpg')}
        style={styles.imageHome}
        resizeMode="contain"
      />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Comprar</Text>
      </TouchableOpacity>

      <Text style={styles.price}>
        A partir de R$ 958,25/mês ou R$ 12.499
      </Text>
    </View>
  )
}
