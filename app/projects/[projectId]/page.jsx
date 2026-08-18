'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/client';
import { SimulationBar } from '@/components/project/SimulationBar';
import { ProjectHeader } from '@/components/project/ProjectHeader';
import { TaskBoard } from '@/components/project/TaskBoard/TaskBoard';
import { TaskCreateModal } from '@/components/project/TaskBoard/TaskCreateModal';
import { TaskDetailDrawer } from '@/components/project/TaskDetail/TaskDetailDrawer';
import { ActivityFeed } from '@/components/project/Activity/ActivityFeed';
import { useTasks } from '@/lib/hooks/useTasks';
import { TASK_STATUSES, DEFAULT_PROJECT_ID } from '@/lib/types';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isValidUUID(str) {
  return typeof str === 'string' && UUID_REGEX.test(str);
}

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();

  const rawProjectId = typeof params?.projectId === 'string' ? params.projectId : DEFAULT_PROJECT_ID;
  
  // Guarantee that projectId is always a valid UUID for the backend
  const projectId = isValidUUID(rawProjectId) ? rawProjectId : DEFAULT_PROJECT_ID;

  // Auto-redirect URL if a legacy non-UUID slug (like 'proj-101') was accessed
  useEffect(() => {
    if (params?.projectId && !isValidUUID(params.projectId)) {
      router.replace(`/projects/${DEFAULT_PROJECT_ID}`);
    }
  }, [params?.projectId, router]);

  // UI-only states (modal / drawer visibility)
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Fetch project meta
  const { data: project } = useQuery({
    queryKey: ['project', projectId],
    queryFn: () => apiClient(`/api/projects/${projectId}`),
    staleTime: 1000 * 60,
  });

  // Fetch tasks for stats calculation in header
  const { data: allTasksData } = useTasks(projectId);
  const allTasks = useMemo(() => {
    if (!allTasksData) return [];
    if (Array.isArray(allTasksData)) return allTasksData;
    if (allTasksData.tasks) return allTasksData.tasks;
    return [];
  }, [allTasksData]);

  const taskStats = useMemo(() => {
    const total = allTasks.length;
    const todo = allTasks.filter((t) => t.status === TASK_STATUSES.TODO).length;
    const inProgress = allTasks.filter((t) => t.status === TASK_STATUSES.IN_PROGRESS).length;
    const done = allTasks.filter((t) => t.status === TASK_STATUSES.DONE).length;
    return { total, todo, inProgress, done };
  }, [allTasks]);

  const handleSelectTask = (task) => {
    setSelectedTaskId(task.id);
  };

  const handleCloseDrawer = () => {
    setSelectedTaskId(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Dev & Role Simulation Bar */}
      <SimulationBar />

      {/* Project Header */}
      <ProjectHeader
        project={project || { id: projectId, name: 'Project Dashboard', key: 'EXB' }}
        taskStats={taskStats}
        onOpenCreateTask={() => setIsCreateModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Responsive Grid: Desktop (lg+) shows 3-column board left/center & activity feed right sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left / Center Area: Task Management & Kanban Board (8 columns on lg) */}
          <div className="lg:col-span-8 xl:col-span-8 space-y-6">
            <TaskBoard
              projectId={projectId}
              onSelectTask={handleSelectTask}
              onOpenCreateTask={() => setIsCreateModalOpen(true)}
            />
          </div>

          {/* Right Sidebar: Recent Activity Feed (4 columns on lg) */}
          <div className="lg:col-span-4 xl:col-span-4">
            <ActivityFeed projectId={projectId} />
          </div>
        </div>
      </main>

      {/* Create Task Modal */}
      <TaskCreateModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        projectId={projectId}
      />

      {/* Task Detail & Comments Drawer */}
      <TaskDetailDrawer
        isOpen={Boolean(selectedTaskId)}
        onClose={handleCloseDrawer}
        projectId={projectId}
        taskId={selectedTaskId}
      />
    </div>
  );
}
