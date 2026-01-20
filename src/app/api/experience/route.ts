import { NextRequest, NextResponse } from 'next/server';
import { redis, CACHE_KEYS, CACHE_TTL, withCache } from '@/lib/redis';
import { sampleExperience } from '@/lib/data';
import type { Experience, ApiResponse } from '@/types';

export async function GET() {
  try {
    const { data: experience, cached } = await withCache<Experience[]>(
      { key: CACHE_KEYS.EXPERIENCE, ttl: CACHE_TTL.LONG },
      async () => sampleExperience
    );

    // Sort by start date (most recent first)
    const sortedExperience = experience.sort((a, b) => 
      new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
    );

    const response: ApiResponse<Experience[]> = {
      data: sortedExperience,
      success: true,
      cached,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching experience:', error);
    
    const response: ApiResponse<Experience[]> = {
      data: [],
      success: false,
      message: 'Failed to fetch experience',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newExperience: Experience = {
      ...body,
      id: Date.now().toString(),
    };

    // Get existing experience
    const existingExperience = await redis.get<Experience[]>(CACHE_KEYS.EXPERIENCE) || [];
    const updatedExperience = [...existingExperience, newExperience];

    // Update cache
    await redis.set(CACHE_KEYS.EXPERIENCE, updatedExperience, CACHE_TTL.LONG);

    const response: ApiResponse<Experience> = {
      data: newExperience,
      success: true,
      message: 'Experience created successfully',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error('Error creating experience:', error);
    
    const response: ApiResponse<Experience> = {
      data: {} as Experience,
      success: false,
      message: 'Failed to create experience',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 500 });
  }
}