import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where, 
  onSnapshot,
  serverTimestamp,
  orderBy
} from 'firebase/firestore';
import { db } from './firebaseConfig';

const COLLECTION_NAME = 'inventory';

/**
 * Add a new item to the user's inventory
 */
export const addItem = async (userId, itemData) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...itemData,
      userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { id: docRef.id, success: true };
  } catch (error) {
    console.error("Error adding document: ", error);
    throw error;
  }
};

/**
 * Get real-time updates for a user's inventory
 */
export const subscribeToInventory = (userId, callback) => {
  const q = query(
    collection(db, COLLECTION_NAME), 
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(q, (querySnapshot) => {
    const items = [];
    querySnapshot.forEach((doc) => {
      items.push({ id: doc.id, ...doc.data() });
    });
    callback(items);
  }, (error) => {
    console.error("Error subscribing to inventory: ", error);
  });
};

/**
 * Update an existing inventory item
 */
export const updateItem = async (itemId, updatedData) => {
  try {
    const itemRef = doc(db, COLLECTION_NAME, itemId);
    await updateDoc(itemRef, {
      ...updatedData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error("Error updating document: ", error);
    throw error;
  }
};

/**
 * Delete an inventory item
 */
export const deleteItem = async (itemId) => {
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, itemId));
    return { success: true };
  } catch (error) {
    console.error("Error deleting document: ", error);
    throw error;
  }
};
