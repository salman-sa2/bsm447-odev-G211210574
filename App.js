
import { Text } from 'react-native';

// Bütün navigasyon sistemini kapsayan ana bileşen
import { NavigationContainer } from '@react-navigation/native';

// Ekranlar arasında ileri ve geri geçiş için
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Alt sekmeleri oluşturmak için
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Telefonun güvenli ekran alanını yönetmek için
import { SafeAreaProvider } from 'react-native-safe-area-context';

// EKRAN DOSYALARINI IMPORT ET
import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import SavedScreen from './screens/SavedScreen';

// SavedProvider: Ortak kayıt sistemini sağlar.
// useSavedCities: Kayıt bilgilerine erişmemizi sağlar.
import {
  SavedProvider,
  useSavedCities,
} from './context/SavedContext';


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

  // ==========================================
  // SEKME ROZETİ İÇİN KAYIT SAYISI
  // ==========================================

  // Context içerisindeki kaydedilen illeri al.
  const { savedCities } = useSavedCities();

  // Dizinin length özelliği ile toplam kayıt sayısını al.
  // İl eklenince veya silinince bu değer otomatik güncellenir.
  const savedCount = savedCities.length;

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

        // Navigasyon içerisindeki ekran adı
        name="Saved"

        // Bu sekmede açılacak ekran
        component={SavedScreen}

        options={{

          // Kullanıcıya gösterilecek sekme adı
          tabBarLabel: 'Kaydedilenler',

          // Sekmenin yıldız simgesi
          tabBarIcon: ({ color, size, focused }) => (

            <Text style={{ color, fontSize: size }}>
              {focused ? '★' : '☆'}
            </Text>

          ),

          // ======================================
          // EK KURAL 10: SEKME ROZETİ
          // ======================================

          // Kayıt sayısı 0'dan büyükse rozeti göster.
          // Hiç kayıt yoksa undefined ile rozeti gizle.
          tabBarBadge: savedCount > 0
            ? savedCount
            : undefined,

          // Rozetin görünümünü belirle.
          tabBarBadgeStyle: {
            backgroundColor: '#DC2626',
            color: '#FFFFFF',
            fontSize: 11,
            fontWeight: 'bold',
          },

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
