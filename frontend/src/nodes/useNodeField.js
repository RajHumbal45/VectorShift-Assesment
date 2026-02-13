import { useEffect, useState } from 'react';
import { useStore } from '../store';

export const useNodeField = (id, data, fieldName, defaultValue = '') => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const initialValue = data?.[fieldName] ?? defaultValue;
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  const onChange = (nextValue) => {
    setValue(nextValue);
    updateNodeField(id, fieldName, nextValue);
  };

  return [value, onChange];
};
