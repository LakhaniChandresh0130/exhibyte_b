'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Users, FolderKanban, CheckCircle2, Clock, Shield, Edit3, ExternalLink, FolderPlus } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { useRoleSimulator } from '../providers/RoleSimulatorProvider';
import { MOCK_USERS } from '@/lib/types';
import { createProject } from '@/lib/api/projects';
import { toast } from 'sonner';

export function ProjectHeader({
  project,
  taskStats = { total: 0, todo: 0, inProgress: 0, done: 0 },
  onOpenCreateTask,
}) {
  const { activeRole, permissions } = useRoleSimulator();
  const router = useRouter();

  const [isSwitchModalOpen, setIsSwitchModalOpen] = useState(false);
  const [isCreateProjectModalOpen, setIsCreateProjectModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState('switch'); // 'switch' | 'create'
  const [customProjectId, setCustomProjectId] = useState(project?.id || '');

  // Project creation form state
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');
  const [isCreatingProject, setIsCreatingProject] = useState(false);

  const canCreate = permissions.canCreateTask;

  const handleSwitchProject = (e) => {
    e.preventDefault();
    if (customProjectId && customProjectId.trim()) {
      setIsSwitchModalOpen(false);
      router.push(`/projects/${customProjectId.trim()}`);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) {
      toast.error('Please enter a project name');
      return;
    }
    try {
      setIsCreatingProject(true);
      const res = await createProject({
        name: newProjectName.trim(),
        description: newProjectDesc.trim() || undefined,
      });
      const createdId = res?.id || res?.data?.id;
      toast.success('Project created successfully!');
      setIsSwitchModalOpen(false);
      setIsCreateProjectModalOpen(false);
      setNewProjectName('');
      setNewProjectDesc('');
      if (createdId) {
        router.push(`/projects/${createdId}`);
      }
    } catch (err) {
      toast.error(err?.message || 'Failed to create project');
    } finally {
      setIsCreatingProject(false);
    }
  };

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Left: Title, Key, Description & Switcher */}
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-xs shrink-0">
                {project?.key || 'EXB'}
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 truncate">
                {project?.name || 'Project Dashboard'}
              </h1>
              <button
                type="button"
                onClick={() => {
                  setCustomProjectId(project?.id || '');
                  setIsSwitchModalOpen(true);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 hover:text-indigo-600 bg-slate-100 hover:bg-indigo-50 px-2 py-0.5 rounded-md border border-slate-200 transition"
                title="Click to switch or paste backend project UUID"
              >
                <span>ID: {project?.id ? `${String(project.id).slice(0, 8)}...` : 'Switch'}</span>
                <Edit3 className="w-3 h-3" />
              </button>
              <Badge
                variant={activeRole === 'viewer' ? 'warning' : 'purple'}
                size="sm"
                icon={Shield}
                className="capitalize"
              >
                Role: {activeRole}
              </Badge>
            </div>
            <p className="text-sm text-slate-500 line-clamp-1 sm:line-clamp-2 max-w-2xl">
              {project?.description ||
                'Collaborative project workspace for managing issues, tracking progress, and team communication.'}
            </p>
          </div>

          {/* Right: Team Avatars & Actions */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0 flex-wrap">
            {/* Team Avatars */}
            <div className="flex items-center -space-x-2 overflow-hidden py-1">
              {MOCK_USERS.map((user) => (
                <div
                  key={user.id}
                  title={`${user.name} (${user.role})`}
                  className="relative inline-block w-8 h-8 rounded-full ring-2 ring-white overflow-hidden bg-slate-200"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className={`w-full h-full flex items-center justify-center text-[10px] font-bold text-white ${user.color}`}>
                    {user.name.slice(0, 2).toUpperCase()}
                  </div>
                </div>
              ))}
            </div>

            {/* New Project Button */}
            <Button
              variant="outline"
              size="md"
              onClick={() => {
                setModalTab('create');
                setIsSwitchModalOpen(true);
              }}
              icon={FolderPlus}
              className="shadow-xs font-medium"
            >
              New Project
            </Button>

            {/* Create Task Button */}
            <div className="relative group">
              <Button
                variant="primary"
                size="md"
                onClick={onOpenCreateTask}
                disabled={!canCreate}
                icon={Plus}
                className="shadow-sm font-semibold"
              >
                New Task
              </Button>
              {!canCreate && (
                <div className="absolute right-0 top-full mt-1.5 hidden group-hover:block z-20 bg-slate-900 text-white text-xs rounded-lg px-2.5 py-1.5 whitespace-nowrap shadow-lg">
                  Only Project Owners & Admins can create tasks
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
              <FolderKanban className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">Total Tasks</div>
              <div className="text-lg font-bold text-slate-900">{taskStats.total}</div>
            </div>
          </div>

          <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">To Do</div>
              <div className="text-lg font-bold text-slate-900">{taskStats.todo}</div>
            </div>
          </div>

          <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">In Progress</div>
              <div className="text-lg font-bold text-blue-700">{taskStats.inProgress}</div>
            </div>
          </div>

          <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">Completed</div>
              <div className="text-lg font-bold text-emerald-700">{taskStats.done}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Switch or Create Project Modal */}
      <Modal
        isOpen={isSwitchModalOpen}
        onClose={() => setIsSwitchModalOpen(false)}
        title={modalTab === 'create' ? 'Create New Project' : 'Switch Project UUID'}
        description={
          modalTab === 'create'
            ? 'Create a new project workspace in your backend database.'
            : 'Enter an existing project UUID to load its tasks, comments, and activity.'
        }
      >
        <div className="space-y-4">
          {/* Tabs */}
          <div className="flex border-b border-slate-200 gap-4 mb-2">
            <button
              type="button"
              onClick={() => setModalTab('switch')}
              className={`pb-2 text-xs font-semibold transition-colors border-b-2 ${
                modalTab === 'switch'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              Switch by UUID
            </button>
            <button
              type="button"
              onClick={() => setModalTab('create')}
              className={`pb-2 text-xs font-semibold transition-colors border-b-2 ${
                modalTab === 'create'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              Create New Project
            </button>
          </div>

          {modalTab === 'switch' ? (
            <form onSubmit={handleSwitchProject} className="space-y-4">
              <Input
                label="Project UUID"
                value={customProjectId}
                onChange={(e) => setCustomProjectId(e.target.value)}
                placeholder="e.g. 123e4567-e89b-12d3-a456-426614174000"
                helperText="Enter a valid UUID corresponding to a project in your database."
              />

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="outline" size="sm" onClick={() => setIsSwitchModalOpen(false)} type="button">
                  Cancel
                </Button>
                <Button variant="primary" size="sm" type="submit" icon={ExternalLink}>
                  Load Project
                </Button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleCreateProject} className="space-y-4">
              <Input
                label="Project Name *"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                placeholder="e.g. Customer Portal Redesign"
                required
              />

              <Textarea
                label="Description"
                value={newProjectDesc}
                onChange={(e) => setNewProjectDesc(e.target.value)}
                placeholder="Scope, objectives, and team notes..."
                rows={3}
              />

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="outline" size="sm" onClick={() => setIsSwitchModalOpen(false)} type="button">
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  type="submit"
                  icon={FolderPlus}
                  isLoading={isCreatingProject}
                >
                  Create Project
                </Button>
              </div>
            </form>
          )}
        </div>
      </Modal>
    </header>
  );
}
