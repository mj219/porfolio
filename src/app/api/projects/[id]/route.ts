import { NextRequest, NextResponse } from 'next/server';
import { redis, CACHE_KEYS, CACHE_TTL } from '@/lib/redis';
import { sampleProjects } from '@/lib/data';
import type { Project, ApiResponse } from '@/types';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // Get all projects from cache (fallback to sample data if Redis unavailable)
    let projects: Project[];
    try {
      projects = await redis.get<Project[]>(CACHE_KEYS.PROJECTS) || sampleProjects;
    } catch (error) {
      projects = sampleProjects;
    }
    const project = projects.find(p => p.id === id);

    if (!project) {
      const response: ApiResponse<Project> = {
        data: {} as Project,
        success: false,
        message: 'Project not found',
        timestamp: new Date().toISOString(),
      };

      return NextResponse.json(response, { status: 404 });
    }

    // Increment view count (don't fail if Redis unavailable)
    let viewCount = project.viewCount;
    try {
      viewCount = await redis.incr(CACHE_KEYS.PROJECT_VIEWS(id));
    } catch (error) {
      console.warn('Failed to increment view count:', error);
    }
    const updatedProject = { ...project, viewCount };

    // Update project in cache (don't fail if Redis unavailable)
    const updatedProjects = projects.map(p => 
      p.id === id ? updatedProject : p
    );
    try {
      await redis.set(CACHE_KEYS.PROJECTS, updatedProjects, CACHE_TTL.MEDIUM);
    } catch (error) {
      console.warn('Failed to update cache:', error);
    }

    const response: ApiResponse<Project> = {
      data: updatedProject,
      success: true,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching project:', error);
    
    const response: ApiResponse<Project> = {
      data: {} as Project,
      success: false,
      message: 'Failed to fetch project',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    // Get all projects from cache (fallback to sample data if Redis unavailable)
    let projects: Project[];
    try {
      projects = await redis.get<Project[]>(CACHE_KEYS.PROJECTS) || sampleProjects;
    } catch (error) {
      projects = sampleProjects;
    }
    const projectIndex = projects.findIndex(p => p.id === id);

    if (projectIndex === -1) {
      const response: ApiResponse<Project> = {
        data: {} as Project,
        success: false,
        message: 'Project not found',
        timestamp: new Date().toISOString(),
      };

      return NextResponse.json(response, { status: 404 });
    }

    // Update project
    const updatedProject = {
      ...projects[projectIndex],
      ...body,
      id,
      updatedAt: new Date().toISOString(),
    };

    projects[projectIndex] = updatedProject;

    // Update cache (don't fail if Redis unavailable)
    try {
      await redis.set(CACHE_KEYS.PROJECTS, projects, CACHE_TTL.MEDIUM);
    } catch (error) {
      console.warn('Failed to update cache:', error);
    }

    const response: ApiResponse<Project> = {
      data: updatedProject,
      success: true,
      message: 'Project updated successfully',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error updating project:', error);
    
    const response: ApiResponse<Project> = {
      data: {} as Project,
      success: false,
      message: 'Failed to update project',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // Get all projects from cache (fallback to sample data if Redis unavailable)
    let projects: Project[];
    try {
      projects = await redis.get<Project[]>(CACHE_KEYS.PROJECTS) || sampleProjects;
    } catch (error) {
      projects = sampleProjects;
    }
    const filteredProjects = projects.filter(p => p.id !== id);

    if (projects.length === filteredProjects.length) {
      const response: ApiResponse<null> = {
        data: null,
        success: false,
        message: 'Project not found',
        timestamp: new Date().toISOString(),
      };

      return NextResponse.json(response, { status: 404 });
    }

    // Update cache (don't fail if Redis unavailable)
    try {
      await redis.set(CACHE_KEYS.PROJECTS, filteredProjects, CACHE_TTL.MEDIUM);
    } catch (error) {
      console.warn('Failed to update cache:', error);
    }

    const response: ApiResponse<null> = {
      data: null,
      success: true,
      message: 'Project deleted successfully',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error deleting project:', error);
    
    const response: ApiResponse<null> = {
      data: null,
      success: false,
      message: 'Failed to delete project',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 500 });
  }
}