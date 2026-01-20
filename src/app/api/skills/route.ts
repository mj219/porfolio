import { NextRequest, NextResponse } from 'next/server';
import { redis, CACHE_KEYS, CACHE_TTL, withCache } from '@/lib/redis';
import { sampleSkills } from '@/lib/data';
import type { Skill, ApiResponse } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    const { data: skills, cached } = await withCache<Skill[]>(
      { key: CACHE_KEYS.SKILLS, ttl: CACHE_TTL.LONG },
      async () => sampleSkills
    );

    let filteredSkills = skills;

    // Filter by category
    if (category) {
      filteredSkills = skills.filter(skill =>
        skill.category === category
      );
    }

    const response: ApiResponse<Skill[]> = {
      data: filteredSkills,
      success: true,
      cached,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching skills:', error);
    
    const response: ApiResponse<Skill[]> = {
      data: [],
      success: false,
      message: 'Failed to fetch skills',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newSkill: Skill = {
      ...body,
      id: Date.now().toString(),
    };

    // Get existing skills
    const existingSkills = await redis.get<Skill[]>(CACHE_KEYS.SKILLS) || [];
    const updatedSkills = [...existingSkills, newSkill];

    // Update cache
    await redis.set(CACHE_KEYS.SKILLS, updatedSkills, CACHE_TTL.LONG);

    const response: ApiResponse<Skill> = {
      data: newSkill,
      success: true,
      message: 'Skill created successfully',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error('Error creating skill:', error);
    
    const response: ApiResponse<Skill> = {
      data: {} as Skill,
      success: false,
      message: 'Failed to create skill',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 500 });
  }
}