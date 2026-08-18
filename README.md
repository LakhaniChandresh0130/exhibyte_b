# Exhibyte — Project Detail & Task Management Frontend

A production-grade, centralized **Project Detail Page** built with **Next.js 14 (App Router), React, TanStack Query (React Query) v5, and Tailwind CSS**.

This project implements full task management, real-time-like activity feeds, per-task comments, optimistic updates with automatic rollback on server errors, role-based permission handling (Owner, Admin, Member, Viewer), and responsive mobile/tablet/desktop layouts.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser. The app will automatically navigate to `/projects/proj-101`.

### 3. Production Build
```bash
npm run build
npm run start
```

---

## 🌟 Key Features & Requirements Matrix

| Requirement | Implementation & File Location |
|---|---|
| **Tasks Management** | `components/project/TaskBoard/TaskBoard.jsx` — 3-column Kanban board (`todo`, `in_progress`, `done`) with drag-and-drop, quick status select, and mobile tab bar. |
| **Search & Filters** | `components/project/TaskBoard/TaskFilters.jsx` — Real-time search by title/keyword, status filter, assignee filter, and reset filters. |
| **Task Creation** | `components/project/TaskBoard/TaskCreateModal.jsx` — Form validation via **React Hook Form + Zod**. Protected by role permissions (Owner/Admin only). |
| **Task Details & Comments** | `components/project/TaskDetail/TaskDetailDrawer.jsx`, `CommentList.jsx`, `CommentForm.jsx` — Slide-over drawer with task info, live status update, and comment thread. |
| **Recent Activity Feed** | `components/project/Activity/ActivityFeed.jsx`, `ActivityItem.jsx`, `lib/activityCopy.js` — Project-level feed formatting actions into human-readable text. |
| **Optimistic Updates + Rollback** | `lib/hooks/useUpdateTaskStatus.js` — Instant UI status update on card drag/select, snapshot rollback on 403 or network errors, cache resynchronization on settle. |
| **Granular Loading States** | `components/ui/Skeleton.jsx`, `app/projects/[projectId]/loading.jsx` — Independent skeletons for task board, comments, and activity feed without blocking other panels. |
| **Per-Panel Error Handling** | `components/ui/ErrorState.jsx` — Independent error retry per panel; distinguishes **401 Unauthorized** (login prompt) vs **403 Forbidden** (inline permission message). |
| **Interactive Role Simulator** | `components/project/SimulationBar.jsx` — Top toolbar to test `Owner`, `Admin`, `Member`, `Viewer` roles and toggle "Simulate API Failure" to verify optimistic rollback live. |
| **Backend Integration Ready** | `lib/api/client.js` — Configurable with `NEXT_PUBLIC_API_BASE_URL` or runs seamlessly standalone with built-in Next.js Route Handlers. |

---

## 🔄 Optimistic Update + Rollback Flow

Located in `lib/hooks/useUpdateTaskStatus.js`:

```javascript
export function useUpdateTaskStatus(projectId) {
  const queryClient = useQueryClient();
  const tasksKey = ['tasks', projectId];

  return useMutation({
    mutationFn: ({ taskId, status }) =>
      updateTask(projectId, taskId, { status }),

    // 1. Optimistically update the cache before the network request resolves
    onMutate: async ({ taskId, status }) => {
      await queryClient.cancelQueries({ queryKey: tasksKey });
      const previousTasksData = queryClient.getQueryData(tasksKey);

      queryClient.setQueryData(tasksKey, (old) => {
        if (!old) return old;
        if (Array.isArray(old)) return old.map((t) => (t.id === taskId ? { ...t, status } : t));
        if (old.tasks) return { ...old, tasks: old.tasks.map((t) => (t.id === taskId ? { ...t, status } : t)) };
        return old;
      });

      return { previousTasksData };
    },

    // 2. Roll back to snapshotted cache on failure and alert user
    onError: (err, variables, context) => {
      if (context?.previousTasksData) {
        queryClient.setQueryData(tasksKey, context.previousTasksData);
      }
      toast.error(err?.message || 'Could not update task status — reverted.');
    },

    // 3. Always resynchronize cache with server truth
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: tasksKey });
      queryClient.invalidateQueries({ queryKey: ['activity', projectId] });
    },
  });
}
```

### How to test optimistic rollback live in the UI:
1. In the top **Simulation Bar**, click **"Simulate API Failure (Test Rollback)"**.
2. Drag any task card to another column or change status in the dropdown.
3. Observe that the card immediately updates in the UI, but upon server rejection, it automatically snaps back to its original column and displays a toast: *"Simulated API Failure: Update rejected by server (testing rollback)."*

---

## 👥 Role-Based Permission Matrix

| Action | Owner | Admin | Member | Viewer |
|---|:---:|:---:|:---:|:---:|
| **View Tasks & Activity** | ✅ | ✅ | ✅ | ✅ |
| **Move / Update Task Status** | ✅ | ✅ | ✅ | ❌ (403 Forbidden) |
| **Create Task** | ✅ | ✅ | ❌ (403 Forbidden) | ❌ (403 Forbidden) |
| **Add Comments** | ✅ | ✅ | ✅ | ❌ (403 Forbidden) |

You can toggle between any role anytime using the Simulation Bar at the top of the screen.

---

## 📱 Responsive Layout Breakdown

- **Desktop (`lg+` / 1024px+)**: 3-column layout. Left & Center (8 cols) hosts the Kanban board; Right (4 cols) hosts the sticky live Activity Feed.
- **Tablet (`md` / 768px - 1023px)**: Stacked responsive layout with horizontally scrollable columns and full-width activity feed below.
- **Mobile (`< md` / <768px)**: Tabbed column view (`All`, `To Do`, `In Progress`, `Done`) with quick status selection pills on cards, full-width detail drawer, and bottom activity feed.

---

## ⚙️ Environment Variables

Create a `.env.local` file to point to an external Node/Express + Sequelize backend:

```env
# Optional: defaults to built-in Next.js Route Handlers if omitted
NEXT_PUBLIC_API_BASE_URL=https://api.yourdomain.com
```
