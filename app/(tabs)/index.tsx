import datos from '@/assets/DataLocal/menu.json';
import MenuButton from '@/components/MenuButton';
import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from "react-native";
export default function Index() {
  const dataComica = datos;
  const router=useRouter()
  const funcionDePaso = (id:number)=>{
    router.push(`/${id}`)
  }
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <FlatList
        data={dataComica}
        renderItem={({ item }) => (
          <View>
            <MenuButton
              item={item}
              onPress={()=>funcionDePaso(item.id)}
              >
              
            </MenuButton>
          </View>
        )}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.container}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 8,
  },
  row: {
    justifyContent: 'space-between',
    gap: 12,
  },
});
