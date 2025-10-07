import { View, Text, Image } from 'react-native';
import styles from '../../Styles.js';

export default function Comprar() {
    return (
        <View style={styles.comprar}>
            <Text style={styles.title}>Comprar iPhone 17 Pro</Text>
            
            <Image
                source={require('../Images/modelos.jpg')}
                style={styles.image}
                resizeMode="contain"
            />

            <View>
                <Text style={styles.title}>iPhone 17 Pro</Text>
                <Text style={styles.desc}>Tela de 6,3 polegadas</Text>
                <Text style={styles.desc}>A partir de R$ 12.499</Text>
            </View>
        </View>
    )
}
