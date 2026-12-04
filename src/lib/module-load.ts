/** Share only immutable code-module work, never requests or user data. */
export function shareModuleLoads<T>() {
  const pending = new Map<string, Promise<T>>();
  return (key: string, loader: () => Promise<T>): Promise<T> => {
    const existing = pending.get(key);
    if (existing) return existing;
    const work = Promise.resolve()
      .then(loader)
      .finally(() => pending.delete(key));
    pending.set(key, work);
    return work;
  };
}
