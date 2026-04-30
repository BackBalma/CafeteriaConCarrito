import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
const images: { [key: string]: any } = {
    'cafe.png': require('@/assets/images/cafe.png'),
    'completo.jpg': require('@/assets/images/completo.jpg')
}
export default function MenuButton({ item, onPress }: { item: any;onPress?:()=>void }) {
    const imageSource = images[item.imagen as string] || images['cafe.png']
    const cambioADetalles = () =>{
        onPress?.();
    }
    return (
        <Pressable style={style.card} onPress={cambioADetalles}>
            <View >
                <Image style={style.image} source={imageSource} />
            </View>
            <View>
                <Text>{item.nombre}</Text>
                <Text>{item.descripcion}</Text>
                <Text>{item.precio}</Text>
            </View>
        </Pressable>
    )
}
const style = StyleSheet.create({
    image: {
        width: 180,
        height: 180,
        resizeMode: 'cover'
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginHorizontal: 12,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
})