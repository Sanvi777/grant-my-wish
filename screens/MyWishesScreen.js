import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { collection, query, where, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';

const MyWishesScreen = () => {
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'wishes'),
      where('userId', '==', auth.currentUser?.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const wishesData = [];
        snapshot.forEach((doc) => {
          wishesData.push({ id: doc.id, ...doc.data() });
        });
        setWishes(wishesData);
        setLoading(false);
      },
      (error) => {
        console.error('Error fetching wishes:', error);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const handleDeleteWish = (wishId) => {
    Alert.alert('Delete Wish', 'Are you sure you want to delete this wish?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        onPress: async () => {
          try {
            await deleteDoc(doc(db, 'wishes', wishId));
            Alert.alert('Success', 'Wish deleted successfully');
          } catch (error) {
            Alert.alert('Error', 'Failed to delete wish');
          }
        },
      },
    ]);
  };

  const WishCard = ({ wish }) => (
    <View style={styles.card}>
      {wish.imageUrl && (
        <Image source={{ uri: wish.imageUrl }} style={styles.image} />
      )}
      <View style={styles.cardContent}>
        <Text style={styles.title} numberOfLines={2}>
          {wish.title}
        </Text>
        <Text style={styles.price}>₹{wish.price}</Text>
        <View style={styles.statusContainer}>
          <View
            style={[
              styles.status,
              wish.status === 'available'
                ? styles.statusAvailable
                : styles.statusGifted,
            ]}
          >
            <Text style={styles.statusText}>{wish.status}</Text>
          </View>
          <Text style={styles.giftsCount}>
            {wish.totalGiftsReceived || 0} gifts received
          </Text>
        </View>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteWish(wish.id)}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#FF6B6B" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {wishes.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyText}>No wishes created yet</Text>
          <Text style={styles.emptySubtext}>Create your first wish now!</Text>
        </View>
      ) : (
        <FlatList
          data={wishes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <WishCard wish={item} />}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  listContent: {
    padding: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    height: 180,
    backgroundColor: '#f0f0f0',
  },
  cardContent: {
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 12,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  status: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusAvailable: {
    backgroundColor: '#e8f5e9',
  },
  statusGifted: {
    backgroundColor: '#fff3e0',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  giftsCount: {
    fontSize: 12,
    color: '#666',
  },
  deleteButton: {
    backgroundColor: '#ffebee',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#FF6B6B',
    fontWeight: 'bold',
    fontSize: 14,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
});

export default MyWishesScreen;
