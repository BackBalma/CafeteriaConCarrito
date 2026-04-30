import datos from '@/assets/DataLocal/menu.json';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';
const images: { [key: string]: any } = {
    'cafe.png': require('@/assets/images/cafe.png'),
    'completo.jpg': require('@/assets/images/completo.jpg')
}
export default function DetallesProducto() {
    const data = datos
    const { id } = useLocalSearchParams<{ id: string }>();
    const route = useRouter();
    const item = data.find(item => item.id == parseInt(id || '0'));
    const imageSource = item ? images[item.imagen as string] || images['cafe.png'] : images['cafe.png']
    if(!item){
        return(
            <View>
                <Text>No se encontro el producto</Text>
            </View>
        )
    }
    return (
        <>
            <View>
                <Image style={styles.image}  source={imageSource} />
            </View>
            <View style={styles.contentContainer}>
                <Text>{item.nombre}</Text>
                <Text>${item.precio}</Text>
                <Text>{item.descripcion}</Text>
            </View>
        </>

    );
}
const styles = StyleSheet.create({
    image: {
        width: '100%',
        height: 260,
        resizeMode: 'cover'
    },
    contentContainer: {

        padding: 20,
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: -10,
    },
});