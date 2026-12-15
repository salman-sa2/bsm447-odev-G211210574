
import { Text, View, StyleSheet } from 'react-native';

// ==========================================
// NAVİGASYON KÜTÜPHANELERİ
// ==========================================

import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Drawer menüsü için gerekli bileşenler
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';

// Parmağımızla menüyü açıp kapatabilmek için
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { SafeAreaProvider } from 'react-native-safe-area-context';


// ==========================================
// EKRAN DOSYALARI
// ==========================================

import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import SavedScreen from './screens/SavedScreen';


// Ortak kayıt sistemimiz
import {
  SavedProvider,
  useSavedCities,
} from './context/SavedContext';


// ==========================================
// NAVIGATOR NESNELERİ
// ==========================================

const Stack = createNativeStackNavigator();

const Tab = createBottomTabNavigator();

// Yeni Drawer Navigator nesnesi
const Drawer = createDrawerNavigator();


// ==========================================
// 1. BOTTOM TAB NAVIGATOR
// ==========================================

function MainTabs() {

  // Context içerisindeki kayıtlı illeri al.
  const { savedCities } = useSavedCities();

  // Ek kuralımız için toplam kayıt sayısını hesapla.
  const savedCount = savedCities.length;

  return (

    <Tab.Navigator

      initialRouteName="List"

      screenOptions={{

        // Ekranlarda kendi başlıklarımız bulunuyor.
        headerShown: false,

        tabBarActiveTintColor: '#193B54',

        tabBarInactiveTintColor: '#94A3B8',

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },

        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E2E8F0',
        },

      }}

    >

      {/* İller sekmesi */}
      <Tab.Screen

        name="List"

        component={ListScreen}

        options={{

          tabBarLabel: 'İller',

          tabBarIcon: ({ color, size }) => (

            <Text style={{ color, fontSize: size }}>
              ☷
            </Text>

          ),

        }}

      />


      {/* Kaydedilenler sekmesi */}
      <Tab.Screen

        name="Saved"

        component={SavedScreen}

        options={{

          tabBarLabel: 'Kaydedilenler',

          tabBarIcon: ({ color, size, focused }) => (

            <Text style={{ color, fontSize: size }}>
              {focused ? '★' : '☆'}
            </Text>

          ),

          // EK KURAL 10: Sekme rozeti
          // Kayıt sayısı değişince rozet güncellenir.
          tabBarBadge: savedCount > 0
            ? savedCount
            : undefined,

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
// 2. DRAWER MENÜSÜNÜN İÇERİĞİ
// ==========================================

// Sol taraftan açılan menünün görünümünü
// ve menüdeki seçenekleri oluşturuyoruz.

function CustomDrawerContent(props) {

  // Ortak kayıt sayısına burada da erişebiliriz.
  const { savedCities } = useSavedCities();

  // Seçilen alt sekmeye geçiş yapan fonksiyon.
  const openTab = (screenName) => {

    // Drawer içindeki HomeTabs ekranına git.
    // screen parametresi ile hangi alt sekmenin
    // açılacağını belirliyoruz.

    props.navigation.navigate('HomeTabs', {
      screen: screenName,
    });

    // Sekmeye geçtikten sonra yan menüyü kapat.
    props.navigation.closeDrawer();

  };


  return (

    <DrawerContentScrollView {...props}>

      {/* Drawer menüsünün üst başlığı */}
      <View style={styles.drawerHeader}>

        <Text style={styles.drawerLogo}>
          📍
        </Text>

        <Text style={styles.drawerTitle}>
          İç Anadolu Rehberi
        </Text>

        <Text style={styles.drawerSubtitle}>
          Türkiye'nin merkezini keşfet
        </Text>

      </View>


      {/* İller menü seçeneği */}
      <DrawerItem

        label="İller"

        labelStyle={styles.drawerLabel}

        icon={() => (
          <Text style={styles.drawerIcon}>☷</Text>
        )}

        // İller alt sekmesini aç.
        onPress={() => openTab('List')}

      />


      {/* Kaydedilenler menü seçeneği */}
      <DrawerItem

        // Menüde de güncel kayıt sayısını göster.
        label={`Kaydedilenler (${savedCities.length})`}

        labelStyle={styles.drawerLabel}

        icon={() => (
          <Text style={styles.drawerIcon}>★</Text>
        )}

        // Kaydedilenler alt sekmesini aç.
        onPress={() => openTab('Saved')}

      />


      {/* Menü seçeneklerinin altındaki çizgi */}
      <View style={styles.drawerDivider} />


      {/* Proje bilgileri */}
      <View style={styles.drawerFooter}>

        <Text style={styles.footerText}>
          BSM447 Mobil Uygulama Geliştirme
        </Text>

        <Text style={styles.footerText}>
          G211210574
        </Text>

        <Text style={styles.footerText}>
          Sürüm 1.0.0
        </Text>

      </View>

    </DrawerContentScrollView>

  );

}


// ==========================================
// 3. DRAWER NAVIGATOR
// ==========================================

// Drawer Navigator, Bottom Tab Navigator'u kapsar.
// Böylece yan menü açıldığında alt sekmeler korunur.

function MainDrawer() {

  return (

    <Drawer.Navigator

      // Kendi hazırladığımız menüyü kullan.
      drawerContent={(props) => (
        <CustomDrawerContent {...props} />
      )}

      screenOptions={{

        // Kendi ekran başlıklarımızı kullanacağız.
        headerShown: false,

        // Menü ekranın sol tarafından açılır.
        drawerPosition: 'left',

        // Menü mevcut ekranın üzerine açılır.
        drawerType: 'front',

        // Parmağımızla kaydırarak menüyü açabiliriz.
        swipeEnabled: true,

        // Drawer menüsünün tasarımı
        drawerStyle: {
          backgroundColor: '#FFFFFF',
          width: 280,
        },

        // Menü açıldığında arka planı karart.
        overlayColor: 'rgba(0, 0, 0, 0.45)',

      }}

    >

      {/* Mevcut alt sekmelerimiz Drawer içerisinde */}
      <Drawer.Screen

        name="HomeTabs"

        component={MainTabs}

      />

    </Drawer.Navigator>

  );

}


// ==========================================
// 4. STACK NAVIGATOR
// ==========================================

export default function App() {

  return (

    // Drawer için dokunma ve kaydırma
    // hareketlerini etkinleştir.
    <GestureHandlerRootView style={{ flex: 1 }}>

      <SafeAreaProvider>

        {/* Ortak kalıcı kayıt sistemimiz */}
        <SavedProvider>

          <NavigationContainer>

            <Stack.Navigator

              initialRouteName="Main"

              screenOptions={{

                headerStyle: {
                  backgroundColor: '#193B54',
                },

                headerTintColor: '#FFFFFF',

                headerTitleStyle: {
                  fontWeight: 'bold',
                },

              }}

            >

              {/* Ana ekran artık Drawer Navigator'u açar. */}
              <Stack.Screen

                name="Main"

                component={MainDrawer}

                options={{
                  headerShown: false,
                }}

              />


              {/* İl detay ekranı */}
              <Stack.Screen

                name="Detail"

                component={DetailScreen}

                // Seçilen ilin adını başlıkta göster.
                options={({ route }) => ({

                  title: route.params.city.name,

                })}

              />

            </Stack.Navigator>

          </NavigationContainer>

        </SavedProvider>

      </SafeAreaProvider>

    </GestureHandlerRootView>

  );

}


// ==========================================
// 5. DRAWER MENÜ TASARIMI
// ==========================================

const styles = StyleSheet.create({

  // Menü üst başlığı
  drawerHeader: {
    backgroundColor: '#193B54',
    padding: 20,
    marginBottom: 15,
    borderRadius: 12,
    marginHorizontal: 10,
  },

  // Menüdeki konum simgesi
  drawerLogo: {
    fontSize: 36,
    marginBottom: 12,
  },

  // Uygulama adı
  drawerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // Uygulama açıklaması
  drawerSubtitle: {
    fontSize: 12,
    color: '#C7DAE8',
    marginTop: 8,
  },

  // Menü seçeneklerinin simgeleri
  drawerIcon: {
    fontSize: 24,
    color: '#193B54',
  },

  // Menü seçeneklerinin yazıları
  drawerLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#193B54',
  },

  // Ayırıcı çizgi
  drawerDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    margin: 15,
  },

  // Proje bilgileri alanı
  drawerFooter: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },

  // Proje bilgilerinin yazı tasarımı
  footerText: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 8,
  },

});
