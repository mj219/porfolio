import { NextRequest, NextResponse } from 'next/server';
import { redis, CACHE_KEYS, CACHE_TTL, withCache } from '@/lib/redis';
import { sampleProjects } from '@/lib/data';
import type { Project, ApiResponse } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const tech = searchParams.get('tech');
    const featured = searchParams.get('featured');

    const { data: projects, cached } = await withCache<Project[]>(
      { key: CACHE_KEYS.PROJECTS, ttl: CACHE_TTL.MEDIUM },
      async () => sampleProjects
    );

    let filteredProjects = projects;

    // Filter by technology
    if (tech) {
      filteredProjects = projects.filter(project =>
        project.techStack.some(t => 
          t.toLowerCase().includes(tech.toLowerCase())
        )
      );
    }

    // Filter by featured
    if (featured === 'true') {
      filteredProjects = filteredProjects.filter(project => project.featured);
    }

    const response: ApiResponse<Project[]> = {
      data: filteredProjects,
      success: true,
      cached,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching projects:', error);
    
    const response: ApiResponse<Project[]> = {
      data: [],
      success: false,
      message: 'Failed to fetch projects',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newProject: Project = {
      ...body,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      viewCount: 0,
    };

    // Get existing projects (fallback to sample data if Redis unavailable)
    let existingProjects: Project[];
    try {
      existingProjects = await redis.get<Project[]>(CACHE_KEYS.PROJECTS) || sampleProjects;
    } catch (error) {
      existingProjects = sampleProjects;
    }
    const updatedProjects = [...existingProjects, newProject];

    // Update cache (don't fail if Redis unavailable)
    try {
      await redis.set(CACHE_KEYS.PROJECTS, updatedProjects, CACHE_TTL.MEDIUM);
    } catch (error) {
      console.warn('Failed to update cache, continuing:', error);
    }

    const response: ApiResponse<Project> = {
      data: newProject,
      success: true,
      message: 'Project created successfully',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error('Error creating project:', error);
    
    const response: ApiResponse<Project> = {
      data: {} as Project,
      success: false,
      message: 'Failed to create project',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 500 });
  }
}