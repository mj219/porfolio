import { NextRequest, NextResponse } from 'next/server';
import { redis, CACHE_KEYS } from '@/lib/redis';
import type { Analytics, ApiResponse } from '@/types';

export async function GET() {
  try {
    // Get page views
    const pageViews = await redis.get<number>(CACHE_KEYS.PAGE_VIEWS) || 0;
    
    // Get project clicks (simplified - in real app you'd aggregate all project view counts)
    const projectClicks: Record<string, number> = {};
    
    // This is a simplified version - in production you'd use Redis SCAN or maintain a separate index
    const projects = ['1', '2', '3', '4']; // Sample project IDs
    for (const projectId of projects) {
      const views = await redis.get<number>(CACHE_KEYS.PROJECT_VIEWS(projectId)) || 0;
      projectClicks[projectId] = views;
    }

    const analytics: Analytics = {
      pageViews,
      projectClicks,
      totalVisitors: Math.floor(pageViews * 0.7), // Rough estimate
      lastUpdated: new Date().toISOString(),
    };

    const response: ApiResponse<Analytics> = {
      data: analytics,
      success: true,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching analytics:', error);
    
    const response: ApiResponse<Analytics> = {
      data: {
        pageViews: 0,
        projectClicks: {},
        totalVisitors: 0,
        lastUpdated: new Date().toISOString(),
      },
      success: false,
      message: 'Failed to fetch analytics',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { type, projectId } = await request.json();

    if (type === 'page_view') {
      await redis.incr(CACHE_KEYS.PAGE_VIEWS);
    } else if (type === 'project_click' && projectId) {
      await redis.incr(CACHE_KEYS.PROJECT_VIEWS(projectId));
    }

    const response: ApiResponse<{ success: boolean }> = {
      data: { success: true },
      success: true,
      message: 'Analytics updated',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error updating analytics:', error);
    
    const response: ApiResponse<{ success: boolean }> = {
      data: { success: false },
      success: false,
      message: 'Failed to update analytics',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response, { status: 500 });
  }
}