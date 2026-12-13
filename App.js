
import { Text } from 'react-native';


// ==========================================
// NAVİGASYON KÜTÜPHANELERİ
// ==========================================

// Bütün navigasyon sistemini kapsayan ana bileşen
import { NavigationContainer } from '@react-navigation/native';

// Ekranlar arasında ileri ve geri geçiş için
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Alt sekmeleri oluşturmak için
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Telefonun güvenli ekran alanını yönetmek için
import { SafeAreaProvider } from 'react-native-safe-area-context';


// ==========================================
// EKRAN DOSYALARINI IMPORT ET
// ==========================================

import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import SavedScreen from './screens/SavedScreen';

// Kalıcı kayıt sistemini uygulamaya bağlamak için
import { SavedProvider } from './context/SavedContext';


// Stack Navigator nesnesini oluştur.
const Stack = createNativeStackNavigator();

// Bottom Tab Navigator nesnesini oluştur.
const Tab = createBottomTabNavigator();


// ==========================================
// 1. BOTTOM TAB NAVIGATOR
// ==========================================

// Bu fonksiyon uygulamanın alt sekmelerini oluşturur.
// İller ve Kaydedilenler olmak üzere iki sekmemiz var.

function MainTabs() {

  return (

    <Tab.Navigator

      // Uygulama açıldığında ilk olarak liste ekranı açılsın.
      initialRouteName="List"

      // Bütün alt sekmeler için ortak ayarlar
      screenOptions={{

        // Kendi başlık tasarımımız olduğu için
        // varsayılan navigasyon başlığını gizle.
        headerShown: false,

        // Seçili sekmenin rengi
        tabBarActiveTintColor: '#193B54',

        // Seçili olmayan sekmenin rengi
        tabBarInactiveTintColor: '#94A3B8',

        // Alt sekme yazılarının tasarımı
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },

        // Alt sekme çubuğunun tasarımı
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E2E8F0',
        },

      }}

    >

      {/* BİRİNCİ SEKME: İller */}
      <Tab.Screen

        // Navigasyon içerisinde kullanılan ekran adı
        name="List"

        // Bu sekmede açılacak ekran dosyası
        component={ListScreen}

        options={{

          // Kullanıcının göreceği sekme adı
          tabBarLabel: 'İller',

          // Sekmenin simgesi
          tabBarIcon: ({ color, size }) => (

            <Text style={{ color, fontSize: size }}>
              ☰
            </Text>

          ),

        }}

      />


      {/* İKİNCİ SEKME: Kaydedilenler */}
      <Tab.Screen

        name="Saved"

        component={SavedScreen}

        options={{

          tabBarLabel: 'Kaydedilenler',

          // Favori sekmesinin simgesi
          tabBarIcon: ({ color, size, focused }) => (

            <Text style={{ color, fontSize: size }}>
              {focused ? '★' : '☆'}
            </Text>

          ),

          // Ek kuralımız olan tabBarBadge
          // özelliğini kayıt sistemiyle birlikte ekleyeceğiz.

        }}

      />

    </Tab.Navigator>

  );

}


// ==========================================
// 2. STACK NAVIGATOR
// ==========================================

// Uygulamanın ana navigasyon sistemi.
// MainTabs ve Detail ekranını yönetir.

export default function App() {

  return (

    <SafeAreaProvider>

      {/* Bütün ekranların ortak kayıtlara erişmesini sağlar. */}
      <SavedProvider>

        <NavigationContainer>

        <Stack.Navigator

          // İlk açılacak ekran alt sekmeler olsun.
          initialRouteName="Main"

          // Bütün Stack ekranlarının ortak başlık tasarımı
          screenOptions={{

            headerStyle: {
              backgroundColor: '#193B54',
            },

            // Başlık ve geri düğmesinin rengi
            headerTintColor: '#FFFFFF',

            headerTitleStyle: {
              fontWeight: 'bold',
            },

          }}

          >

          {/* Liste ve Kaydedilenler sekmelerini içeren ekran */}
          <Stack.Screen

            name="Main"

            component={MainTabs}

            // Çift başlık oluşmasını engelle.
            options={{
              headerShown: false,
            }}

          />


          {/* İl detay ekranı */}
          <Stack.Screen

            name="Detail"

            component={DetailScreen}

            // Seçilen ilin adını ekran başlığında göster.
            options={({ route }) => ({

              title: route.params.city.name,

            })}

          />

        </Stack.Navigator>

          </NavigationContainer>

        </SavedProvider>

      </SafeAreaProvider>

  );

}
