import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { updateDoc, doc, increment } from 'firebase/firestore';
import { db, auth } from '../firebaseConfig';

const WishDetailScreen = ({ route }) => {
  const { wish } = route.params;
  const [loading, setLoading] = useState(false);

  const handleGiftWish = async () => {
    if (!auth.currentUser) {
      Alert.alert('Error', 'You must be logged in to gift');
      return;
    }

    Alert.alert(
      'Confirm Gift',
      `Are you sure you want to gift this item for ₹${wish.price}?`,
      [
        { text: 'Cancel' },
        {
          text: 'Confirm',
          onPress: async () => {
            setLoading(true);
            try {
              await updateDoc(doc(db, 'wishes', wish.id), {
                totalGiftsReceived: increment(1),
                lastGiftFrom: auth.currentUser.displayName,
                lastGiftDate: new Date(),
              });

              await updateDoc(doc(db, 'users', auth.currentUser.uid), {
                totalGiftsGiven: increment(1),
                totalAmountDonated: increment(wish.price),
              });

              Alert.alert('Success', 'Gift sent successfully! 🎁');
            } catch (error) {
              Alert.alert('Error', 'Failed to send gift: ' + error.message);
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {wish.imageUrl && (
        <Image source={{ uri: wish.imageUrl }} style={styles.image} />
      )}

      <View style={styles.content}>
        <Text style={styles.title}>{wish.title}</Text>

        <View style={styles.priceContainer}>
          <Text style={styles.price}>₹{wish.price}</Text>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>{wish.status}</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{wish.totalGiftsReceived || 0}</Text>
            <Text style={styles.statLabel}>Gifts Received</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>About This Wish</Text>
        <Text style={styles.description}>{wish.description}</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>From</Text>
        <View style={styles.userCard}>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{wish.userName}</Text>
            <Text style={styles.userEmail}>User has not shared email</Text>
          </View>
          <View style={styles.userAvatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Why This Matters</Text>
        <View style={styles.reasonBox}>
          <Text style={styles.reasonIcon}>💝</Text>
          <Text style={styles.reasonText}>
            Your gift will make someone's dream come true and you'll earn points towards premium membership!
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.giftButton, loading && styles.giftButtonDisabled]}
          onPress={handleGiftWish}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.giftButtonText}>🎁 Send This Gift</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.shareButton}>
          <Text style={styles.shareButtonText}>↗ Share This Wish</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  statusBadge: {
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4CAF50',
    textTransform: 'capitalize',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 20,
  },
  userCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  userEmail: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 24,
  },
  reasonBox: {
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  reasonIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  reasonText: {
    flex: 1,
    fontSize: 13,
    color: '#333',
    lineHeight: 20,
  },
  giftButton: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  giftButtonDisabled: {
    opacity: 0.6,
  },
  giftButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  shareButton: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  shareButtonText: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default WishDetailScreen;
