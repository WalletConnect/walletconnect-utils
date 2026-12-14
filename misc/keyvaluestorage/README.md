# keyvaluestorage [![npm version](https://badge.fury.io/js/keyvaluestorage.svg)](https://badge.fury.io/js/keyvaluestorage)

Isomorphic Key-Value Storage

## Example

```typescript
import KeyValueStorage from "keyvaluestorage";

const options = {
  // required for React-Native platform
  // package from @react-native-async-storage/async-storage
  asyncStorage: AsyncStorage
  // required for NodeJS platform
  // sqlite database connection (in-memory supported)
  database: 'foobar.db'
  // optional for NodeJS platform
  // sqlite table name (default: 'keyvaluestorage')
  tableName: 'keyvaluestorage'
}

const storage = new KeyValueStorage(options)

// setItem
await storage.setItem('user1', { name: 'John Doe', age: 21 })

// getItem
const item = await storage.getItem('user1')

// removeItem
await storage.removeItem('user1')
```

## API

```typescript
export class IKeyValueStorage {
  public getKeys(): Promise<string[]>;
  public getEntries<T = any>(): Promise<[string, T][]>;
  public getItem<T = any>(key: string): Promise<T | undefined>;
  public setItem<T = any>(key: string, value: T): Promise<void>;
  public removeItem(key: string): Promise<void>;
}
```

### Reading mixed entries

`getEntries()` returns every entry, even when values have different shapes. The generic
argument only changes the TypeScript return type; it does not validate or filter values.
For a mixed store, use `getEntries<unknown>()` and narrow each value before reading it:

```typescript
import type { IKeyValueStorage } from "@walletconnect/keyvaluestorage";

type User = { name: string; age: number };

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string" &&
    "age" in value &&
    typeof value.age === "number"
  );
}

async function getUsers(storage: IKeyValueStorage): Promise<[string, User][]> {
  const users: [string, User][] = [];
  for (const [key, value] of await storage.getEntries<unknown>()) {
    if (isUser(value)) {
      users.push([key, value]);
    }
  }
  return users;
}
```
