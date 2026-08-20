export interface RedisKey {
  id: string;
  timestamp: string;
  keyName: string;
  keyType: string; // string, hash, list, set, zset
  keyValue: string;
  ttlSeconds: number;
  memoryBytes: number;
}

export interface CommandLog {
  id: string;
  timestamp: string;
  commandStr: string;
  status: string;
}

export interface MemoryStat {
  usedMemoryBytes: number;
  totalKeysCount: number;
  connectionUptimeSeconds: number;
}
