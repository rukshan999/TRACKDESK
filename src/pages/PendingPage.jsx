import React, { useState, useMemo, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Filter, SortDesc, SortAsc, Award, Plus, ListChecks, Clock } from 'lucide-react';
import TaskItem from '../components/TaskItem';
import TaskModal from '../components/TaskModal';
import { layoutClasses } from '../assets/dummy';


const sortOptions = [
  { id: 'newest', label: 'Newest', icon: <SortDesc className="w-3 h-3" /> },
  { id: 'oldest', label: 'Oldest', icon: <SortAsc className="w-3 h-3" /> },
  { id: 'priority', label: 'Priority', icon: <Award className="w-3 h-3" /> },
];

const PendingTasks = () => {
  const { tasks = [], refreshTasks } = useOutletContext();
  const [sortBy, setSortBy] = useState('newest');
  const [selectedTask, setSelectedTask] = useState(null);
  const [showModal, setShowModal] = useState(false);

 

  const handleDelete = useCallback(async (id) => {
    await fetch(`${API_BASE}/${id}/gp`, { method: 'DELETE', headers: getHeaders() });
    refreshTasks();
  }, [refreshTasks]);

  const handleToggleComplete = useCallback(async (id, completed) => {
    await fetch(`${API_BASE}/${id}/gp`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ completed: completed ? 'Yes' : 'No' }),
    });
    refreshTasks();
  }, [refreshTasks]);

  const sortedPendingTasks = useMemo(() => {
    const filtered = tasks.filter(
      (t) => !t.completed || (typeof t.completed === 'string' && t.completed.toLowerCase() === 'no')
    );
    return filtered.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
      const order = { high: 3, medium: 2, low: 1 };
      return order[b.priority.toLowerCase()] - order[a.priority.toLowerCase()];
    });
  }, [tasks, sortBy]);

  return (
    <div className={layoutClasses.container}>
      <div className={layoutClasses.headerWrapper}>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1f2937] flex items-center gap-2">
            <ListChecks className="text-[#3b82f6]" /> Pending Tasks
          </h1>
          <p className="text-sm text-[#6b7280]  mt-1 ml-7">
            {sortedPendingTasks.length} task{sortedPendingTasks.length !== 1 && 's'} needing your attention
          </p>
        </div>
        <div className={layoutClasses.sortBox}>
          <div className="flex items-center gap-2 text-[#374151] font-medium">
            <Filter className="w-4 h-4 text-[#3b82f6]" />
            <span className="text-sm">Sort by:</span>
          </div>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={layoutClasses.select}>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priority">By Priority</option>
          </select>
          <div className={layoutClasses.tabWrapper}>
            {sortOptions.map(opt => (
              <button key={opt.id} onClick={() => setSortBy(opt.id)} className={layoutClasses.tabButton(sortBy === opt.id)}>
                {opt.icon}{opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={layoutClasses.addBox} onClick={() => setShowModal(true)}>
        <div className="flex items-center justify-center gap-3 text-[#6b7280] group-hover:text-[#2563eb] transition-colors">
          <div className="w-8 h-8 rounded-full bg-[#ffffff] flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-200">
            <Plus size={18} className="text-[#3b82f6]" />
          </div>
          <span className="font-medium">Add New Task</span>
        </div>
      </div>
      <div className="space-y-4">
        {sortedPendingTasks.length === 0 ? (
          <div className={layoutClasses.emptyState}>
            <div className="max-w-xs mx-auto py-6">
              <div className={layoutClasses.emptyIconBg}><Clock className="w-8 h-8 text-[#3b82f6]" /></div>
              <h3 className="text-lg font-semibold text-[#1f2937] mb-2">All caught up!</h3>
              <p className="text-sm text-[#6b7280] mb-4">No pending tasks - great work!</p>
              <button onClick={() => setShowModal(true)} className={layoutClasses.emptyBtn}>Create New Task</button>
            </div>
          </div>
        ) : (
          sortedPendingTasks.map(task => (
            <TaskItem
              key={task._id || task.id}
              task={task}
              showCompleteCheckbox
              onDelete={() => handleDelete(task._id || task.id)}
              onToggleComplete={() => handleToggleComplete(
                task._id || task.id,
                !t.completed
              )}
              onEdit={() => { setSelectedTask(task); setShowModal(true); }}
              onRefresh={refreshTasks}
            />
          ))
        )}
      </div>
      <TaskModal
        isOpen={!!selectedTask || showModal}
        onClose={() => { setShowModal(false); setSelectedTask(null); refreshTasks(); }}
        taskToEdit={selectedTask}
      />
    </div>
  );
};

export default PendingTasks;