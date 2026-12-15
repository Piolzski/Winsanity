
import {
    createContext,
    useContext,
    useEffect,
    useState,
    useSyncExternalStore,
    type Dispatch,
    type ReactNode,
    type SetStateAction,
} from 'react';

import type { EssentialData } from '@/types/essential';

import {
    createDefaultEssentialData,
    getEssentialData,
    saveEssentialData,
} from '@/services/essentialStorage';

import {
    getStorageGeneration,
    subscribeToStorageGeneration,
} from '@/services/storage';

// 1. Context types

type EssentialsContextType = {
  data: EssentialData;
  setData: Dispatch<SetStateAction<EssentialData>>;
  isLoaded: boolean;
  error: string | null;
  generation: number;
  isActiveSession: () => boolean;
};

// 2. Provider props

type EssentialsProviderProps = {
  children: ReactNode;
};

// 3. Create context

const EssentialsContext =
  createContext<EssentialsContextType | undefined>(
    undefined
  );

// 4. Shared essentials provider

export function EssentialsProvider({
  children,
}: EssentialsProviderProps) {

  // Subscribe to storage generation changes

  const generation = useSyncExternalStore(
    subscribeToStorageGeneration,
    getStorageGeneration,
    getStorageGeneration
  );

  // 5. Shared state

  const [data, setData] = useState<EssentialData>(
    createDefaultEssentialData
  );

  const [loadedGeneration, setLoadedGeneration] =
    useState<number | null>(null);

  const [error, setError] =
    useState<string | null>(null);

  // Verify that the loaded data belongs
  // to the current storage generation

  const isLoaded =
    loadedGeneration === generation;

  // 6. Load or reload saved essentials

  useEffect(() => {

    let isMounted = true;

    // Reset local state without remounting navigation

    setLoadedGeneration(null);
    setError(null);
    setData(createDefaultEssentialData());

    async function loadEssentials() {

      try {

        const savedData = await getEssentialData();

        if (
          isMounted &&
          generation === getStorageGeneration()
        ) {

          setData(savedData);
          setLoadedGeneration(generation);
          setError(null);

        }

      } catch (error) {

        console.error(
          'Error loading essentials:',
          error
        );

        if (
          isMounted &&
          generation === getStorageGeneration()
        ) {

          setError(
            'Unable to load daily essentials.'
          );

        }

      }
    }

    loadEssentials();

    return () => {
      isMounted = false;
    };

  }, [generation]);

  // 7. Persist essentials

  useEffect(() => {

    // Prevent saving data from outdated sessions

    if (
      !isLoaded ||
      loadedGeneration !== generation ||
      generation !== getStorageGeneration()
    ) {
      return;
    }

    let isMounted = true;

    saveEssentialData(data, generation).catch(
      (error) => {

        console.error(
          'Error saving essentials:',
          error
        );

        if (
          isMounted &&
          generation === getStorageGeneration()
        ) {

          setError(
            'Unable to save daily essentials.'
          );

        }

      }
    );

    return () => {
      isMounted = false;
    };

  }, [
    data,
    isLoaded,
    loadedGeneration,
    generation,
  ]);

  // 8. Check active storage session

  function isActiveSession() {

    return (
      isLoaded &&
      loadedGeneration === generation &&
      generation === getStorageGeneration()
    );

  }

  // 9. Provide shared state
  // Navigation remains mounted during resets

  return (
    <EssentialsContext.Provider
      value={{
        data,
        setData,
        isLoaded,
        error,
        generation,
        isActiveSession,
      }}
    >
      {children}
    </EssentialsContext.Provider>
  );
}

// 10. Context consumer hook

export function useEssentialsContext() {

  const context = useContext(EssentialsContext);

  if (!context) {

    throw new Error(
      'useEssentialsContext must be used within EssentialsProvider.'
    );

  }

  return context;
}
