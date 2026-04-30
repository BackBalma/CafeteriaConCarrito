import { Tabs } from 'expo-router';
export default function layout(){
    return(
        <Tabs>
        <Tabs.Screen
        name='index'
        options={{
            title:'Menu'
        }}>
        </Tabs.Screen>
        <Tabs.Screen
        name='carrito'
        options={{
            title:'Carrito'
        }}>
        </Tabs.Screen>
    </Tabs>
    );
}