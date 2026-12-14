import { useState } from 'react';

export function useSettings() {

  // 1. Profile states

  const [name, setName] = useState('');

  // 2. Loading states

  const [isLoaded, setIsLoaded] = useState(false);

  const [isSaving, setIsSaving] = useState(false);

  // 3. Error state

  const [storageError, setStorageError] = useState('');

  // 4. Export states

  return {
    name,
    setName,
    isLoaded,
    isSaving,
    storageError,
  };

}