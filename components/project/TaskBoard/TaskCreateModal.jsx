'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '../../ui/Modal';
import { Input } from '../../ui/Input';
import { Textarea } from '../../ui/Textarea';
import { Select } from '../../ui/Select';
import { Button } from '../../ui/Button';
import { useCreateTask } from '@/lib/hooks/useCreateTask';
import { MOCK_USERS, TASK_STATUSES } from '@/lib/types';
import { useRoleSimulator } from '../../providers/RoleSimulatorProvider';

const taskSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(120, 'Title cannot exceed 120 characters'),
  description: z.string().max(1000, 'Description cannot exceed 1000 characters').optional(),
  status: z.enum(['todo', 'in_progress', 'done']),
  assigneeId: z.string().optional(),
});

export function TaskCreateModal({
  isOpen,
  onClose,
  projectId,
}) {
  const { currentUser } = useRoleSimulator();
  const createTaskMutation = useCreateTask(projectId);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: '',
      description: '',
      status: TASK_STATUSES.TODO,
      assigneeId: '',
    },
  });

  const onSubmit = (values) => {
    const cleanAssignee =
      values.assigneeId && values.assigneeId.trim() !== '' && values.assigneeId !== 'unassigned'
        ? values.assigneeId.trim()
        : null;

    createTaskMutation.mutate(
      {
        title: values.title.trim(),
        description: values.description?.trim() || '',
        status: values.status,
        assigneeId: cleanAssignee,
        actor: currentUser,
      },
      {
        onSuccess: () => {
          reset();
          onClose();
        },
      }
    );
  };

  const statusOptions = [
    { value: 'todo', label: 'To Do' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'done', label: 'Done' },
  ];

  const assigneeOptions = [
    { value: '', label: 'Unassigned (No assignee)' },
    ...MOCK_USERS.map((u) => ({ value: u.id, label: `${u.name} (${u.role})` })),
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Task"
      description="Add a task to the project board and assign team members."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Title */}
        <Input
          label="Task Title"
          placeholder="e.g. Implement OAuth2 Google Login"
          error={errors.title?.message}
          {...register('title')}
        />

        {/* Description */}
        <Textarea
          label="Description (Optional)"
          placeholder="Provide context, acceptance criteria, or design references..."
          rows={3}
          error={errors.description?.message}
          {...register('description')}
        />

        {/* Status & Assignee in 2 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Initial Status"
            options={statusOptions}
            error={errors.status?.message}
            {...register('status')}
          />

          <Select
            label="Assignee (Optional)"
            options={assigneeOptions}
            error={errors.assigneeId?.message}
            {...register('assigneeId')}
          />
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <Button variant="outline" size="md" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            type="submit"
            isLoading={createTaskMutation.isPending}
          >
            {createTaskMutation.isPending ? 'Creating Task...' : 'Create Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
