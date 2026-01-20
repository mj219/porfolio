import Redis from 'ioredis';
import type { CacheConfig } from '@/types';

class RedisClient {
  private client: Redis | null = null;
  private static instance: RedisClient;
  private isConnected = false;

  private constructor() {
    // Only initialize Redis if connection details are provided
    // This prevents connection attempts in serverless environments without Redis
    if (process.env.REDIS_HOST || process.env.REDIS_URL) {
      try {
        this.client = new Redis({
          host: process.env.REDIS_HOST || 'localhost',
          port: parseInt(process.env.REDIS_PORT || '6379'),
          password: process.env.REDIS_PASSWORD,
          lazyConnect: true,
          enableOfflineQueue: false,
          connectTimeout: 5000,
        });

        this.client.on('error', (error) => {
          console.error('Redis connection error:', error);
          this.isConnected = false;
        });

        this.client.on('connect', () => {
          console.log('Connected to Redis');
          this.isConnected = true;
        });

        this.client.on('close', () => {
          this.isConnected = false;
        });
      } catch (error) {
        console.warn('Redis initialization failed, continuing without cache:', error);
        this.client = null;
      }
    }
  }

  public static getInstance(): RedisClient {
    if (!RedisClient.instance) {
      RedisClient.instance = new RedisClient();
    }
    return RedisClient.instance;
  }

  async get<T>(key: string): Promise<T | null> {
    if (!this.client) {
      return null;
    }
    try {
      const data = await this.client.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error(`Redis GET error for key ${key}:`, error);
      return null;
    }
  }

  async set<T>(key: string, value: T, ttl?: number): Promise<boolean> {
    if (!this.client) {
      return false;
    }
    try {
      const serialized = JSON.stringify(value);
      if (ttl) {
        await this.client.setex(key, ttl, serialized);
      } else {
        await this.client.set(key, serialized);
      }
      return true;
    } catch (error) {
      console.error(`Redis SET error for key ${key}:`, error);
      return false;
    }
  }

  async del(key: string): Promise<boolean> {
    if (!this.client) {
      return false;
    }
    try {
      await this.client.del(key);
      return true;
    } catch (error) {
      console.error(`Redis DEL error for key ${key}:`, error);
      return false;
    }
  }

  async incr(key: string): Promise<number> {
    if (!this.client) {
      return 0;
    }
    try {
      return await this.client.incr(key);
    } catch (error) {
      console.error(`Redis INCR error for key ${key}:`, error);
      return 0;
    }
  }

  async exists(key: string): Promise<boolean> {
    if (!this.client) {
      return false;
    }
    try {
      const result = await this.client.exists(key);
      return result === 1;
    } catch (error) {
      console.error(`Redis EXISTS error for key ${key}:`, error);
      return false;
    }
  }

  async invalidatePattern(pattern: string): Promise<void> {
    if (!this.client) {
      return;
    }
    try {
      const keys = await this.client.keys(pattern);
      if (keys.length > 0) {
        await this.client.del(...keys);
      }
    } catch (error) {
      console.error(`Redis pattern invalidation error for ${pattern}:`, error);
    }
  }

  async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.disconnect();
    }
  }
}

export const redis = RedisClient.getInstance();

// Cache utility functions
export const CACHE_KEYS = {
  PROJECTS: 'projects:all',
  PROJECT: (id: string) => `project:${id}`,
  SKILLS: 'skills:all',
  EXPERIENCE: 'experience:all',
  ANALYTICS: 'analytics:general',
  PROJECT_VIEWS: (id: string) => `views:project:${id}`,
  PAGE_VIEWS: 'views:page',
  RATE_LIMIT: (ip: string) => `rate_limit:${ip}`,
} as const;

export const CACHE_TTL = {
  SHORT: 300, // 5 minutes
  MEDIUM: 1800, // 30 minutes
  LONG: 3600, // 1 hour
  DAY: 86400, // 24 hours
} as const;

export async function withCache<T>(
  config: CacheConfig,
  fetchFn: () => Promise<T>
): Promise<{ data: T; cached: boolean }> {
  try {
    const cached = await redis.get<T>(config.key);
    
    if (cached) {
      return { data: cached, cached: true };
    }
  } catch (error) {
    console.warn('Cache read failed, fetching fresh data:', error);
  }

  // Always fetch fresh data if cache fails or is unavailable
  try {
    const fresh = await fetchFn();
    
    // Try to cache, but don't fail if it doesn't work
    try {
      await redis.set(config.key, fresh, config.ttl);
    } catch (error) {
      console.warn('Cache write failed, continuing without cache:', error);
    }
    
    return { data: fresh, cached: false };
  } catch (error) {
    console.error('Failed to fetch data:', error);
    throw error;
  }
}