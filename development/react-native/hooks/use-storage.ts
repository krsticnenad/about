import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Keychain from "react-native-keychain";
import useStorage, { UseStorageResult } from "./use-storage-template";

/**
 * React hook for managing secure storage operations using react-native-keychain.
 *
 * @param {string} key - The key used to identify the stored item in secure storage.
 *
 * @returns {UseStorageResult<T>} An object containing:
 * - `value`: The currently stored value, or `null` if no value is stored or an error occurred.
 * - `storeValue`: A function that stores a new value in secure storage. It takes a value of type string and returns a Promise<void>.
 * - `removeValue`: A function that removes the value from secure storage. Returns a Promise<void>.
 * - `error`: An Error object if an error occurred during any operation, or null if no error occurred.
 *
 * @template T - The type of the value to be stored in secure storage.
 */
const useSecureStorage = <T>(key: string): UseStorageResult<T> => {
  const getItem = async (key: string): Promise<string | null> => {
    const credentials = await Keychain.getGenericPassword({ service: key });
    return credentials ? credentials.password : null;
  };

  const setItem = async (key: string, value: string): Promise<void> => {
    await Keychain.setGenericPassword("user", value, { service: key });
  };

  const deleteItem = async (key: string): Promise<void> => {
    await Keychain.resetGenericPassword({ service: key });
  };

  return useStorage(key, getItem, setItem, deleteItem);
};

/**
 * React hook for managing asynchronous storage operations using AsyncStorage.
 *
 * @param {string} key - The key used to identify the stored item in the asynchronous storage.
 *
 * @returns {UseStorageResult<T>} An object containing:
 * - `value`: The currently stored value, or `null` if no value is stored or an error occurred.
 * - `storeValue`: A function that stores a new value in asynchronous storage. It takes a value of type string and returns a Promise<void>.
 * - `removeValue`: A function that removes the value from asynchronous storage. Returns a Promise<void>.
 * - `error`: An Error object if an error occurred during any operation, or null if no error occurred.
 *
 * @template T - The type of the value to be stored in asynchronous storage.
 */
const useAsyncStorage = <T>(key: string): UseStorageResult<T> => {
  return useStorage(
    key,
    AsyncStorage.getItem,
    AsyncStorage.setItem,
    AsyncStorage.removeItem
  );
};

export { useSecureStorage, useAsyncStorage };
