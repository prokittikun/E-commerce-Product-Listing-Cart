type FlattenValue = string | number | boolean | null;

export function flattenObject(
  value: unknown,
  parentKey = "",
  result: Record<string, FlattenValue> = {},
): Record<string, FlattenValue> {
  if (value === null || value === undefined) {
    if (parentKey) {
      result[parentKey] = null;
    }

    return result;
  }

  if (typeof value !== "object") {
    if (parentKey) {
      result[parentKey] = value as FlattenValue;
    }

    return result;
  }

  if (Array.isArray(value)) {
    if (value.length === 0 && parentKey) {
      result[parentKey] = null;
      return result;
    }

    value.forEach((item, index) => {
      const nextKey = parentKey ? `${parentKey}.${index}` : `${index}`;
      flattenObject(item, nextKey, result);
    });

    return result;
  }

  const entries = Object.entries(value as Record<string, unknown>);

  if (entries.length === 0 && parentKey) {
    result[parentKey] = null;
    return result;
  }

  entries.forEach(([key, nestedValue]) => {
    const nextKey = parentKey ? `${parentKey}.${key}` : key;
    flattenObject(nestedValue, nextKey, result);
  });

  return result;
}
