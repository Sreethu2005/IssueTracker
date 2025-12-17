import React, { useState, useEffect } from 'react';
import { Plus, MoreHorizontal, X, Pencil, Trash2 } from 'lucide-react';

const StatusBadge = ({ status }) => {
  // Kept these distinct so they stand out against the green theme
  const styles = {
    'New': 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm',
    'In Progress': 'bg-amber-50 text-amber-700 border border-amber-200 shadow-sm',
    'Closed': 'bg-emerald-100 text-emerald-800 border border-emerald-200 shadow-sm',
  };
  
  const icons = {
    'New': '●',
    'In Progress': '◐',
    'Closed': '✓',
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${styles[status] || 'bg-gray-50 text-gray-600'}`}>
      <span className="text-base">{icons[status]}</span>
      {status}
    </span>
  );
};

const AddIssueModal = ({ onClose, onAdd, editIssue, onUpdate }) => {
  const [formData, setFormData] = useState(
    editIssue ? {
      title: editIssue.title || '',
      description: editIssue.description || '',
      owner: editIssue.owner || '',
      status: editIssue.status || 'New',
      effort: editIssue.effort || '',
      due: editIssue.due ? new Date(editIssue.due).toISOString().split('T')[0] : ''
    } : {
      title: '',
      description: '',
      owner: '',
      status: 'New',
      effort: '',
      due: ''
    }
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editIssue) {
      await onUpdate(editIssue._id, formData);
    } else {
      await onAdd(formData);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-teal-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg transform transition-all border border-emerald-100">
        
        <div className="flex justify-between items-center p-6 border-b border-emerald-100 bg-gradient-to-r from-emerald-50 to-teal-50">
          <h2 className="text-xl font-bold text-teal-900">
            {editIssue ? '✏️ Edit Issue' : '✨ Create New Issue'}
          </h2>
          <button onClick={onClose} className="text-teal-600 hover:text-teal-800 transition-colors hover:rotate-90 transform duration-200">
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Title *</label>
            <input 
              type="text" 
              required
              placeholder="Brief description of the issue" 
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full px-4 py-2.5 border-2 border-emerald-100 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all hover:border-emerald-300"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
            <textarea 
              rows="3"
              placeholder="Detailed description..." 
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full px-4 py-2.5 border-2 border-emerald-100 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none resize-none transition-all hover:border-emerald-300"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Owner *</label>
              <input 
                type="text" 
                required
                placeholder="Assigned to"
                value={formData.owner}
                onChange={(e) => setFormData({...formData, owner: e.target.value})}
                className="w-full px-4 py-2.5 border-2 border-emerald-100 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all hover:border-emerald-300" 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
              <select 
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                className="w-full px-4 py-2.5 border-2 border-emerald-100 bg-white rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all hover:border-emerald-300"
              >
                <option>New</option>
                <option>In Progress</option>
                <option>Closed</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Effort (days)</label>
              <input 
                type="number" 
                placeholder="Days"
                value={formData.effort}
                onChange={(e) => setFormData({...formData, effort: e.target.value})}
                className="w-full px-4 py-2.5 border-2 border-emerald-100 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all hover:border-emerald-300" 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Due Date</label>
              <input 
                type="date"
                placeholder="dd-mm-yyyy"
                value={formData.due}
                onChange={(e) => setFormData({...formData, due: e.target.value})}
                className="w-full px-4 py-2.5 border-2 border-emerald-100 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all hover:border-emerald-300" 
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-emerald-50">
            <button 
              type="button"
              onClick={onClose} 
              className="px-5 py-2.5 border-2 border-emerald-200 rounded-lg text-emerald-700 hover:bg-emerald-50 font-semibold transition-all hover:border-emerald-300"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:from-emerald-700 hover:to-teal-700 font-semibold shadow-md hover:shadow-lg transition-all transform hover:scale-105"
            >
              {editIssue ? '✓ Update Issue' : '+ Create Issue'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

const ActionMenu = ({ issue, onEdit, onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="text-emerald-400 hover:text-teal-600 p-1.5 hover:bg-emerald-50 rounded-lg transition-all"
      >
        <MoreHorizontal size={20} />
      </button>
      
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-emerald-100 z-20 overflow-hidden">
            <button
              onClick={() => {
                onEdit(issue);
                setIsOpen(false);
              }}
              className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 flex items-center gap-3 transition-all font-medium"
            >
              <Pencil size={16} className="text-emerald-600" />
              Edit
            </button>
            <div className="border-t border-emerald-50"></div>
            <button
              onClick={() => {
                onDelete(issue._id);
                setIsOpen(false);
              }}
              className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-gradient-to-r hover:from-red-50 hover:to-rose-50 flex items-center gap-3 transition-all font-medium"
            >
              <Trash2 size={16} />
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default function IssueTracker() {
  // NOTE: API fetch logic replaced with local state for demo preview purposes
  // To use real backend, uncomment the fetch logic below
  const [issues, setIssues] = useState([
    { _id: '1', title: 'UI Color Updates', status: 'In Progress', owner: 'Param', effort: 2, created: new Date(), due: new Date(Date.now() + 86400000*5) },
    { _id: '2', title: 'Database Connection', status: 'Closed', owner: 'Admin', effort: 5, created: new Date(Date.now() - 86400000*2), due: new Date() },
    { _id: '3', title: 'Fix Responsive Layout', status: 'New', owner: 'Dev Team', effort: 3, created: new Date(), due: new Date(Date.now() + 86400000*10) },
  ]);
  const [filter, setFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIssue, setEditingIssue] = useState(null);
  const [loading, setLoading] = useState(false);

  /* // REAL BACKEND LOGIC (Uncomment when running with local backend)
  const fetchIssues = async () => {
    try {
      const response = await fetch('/api/issues');
      const data = await response.json();
      setIssues(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching issues:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);
  */

  const handleAddIssue = async (formData) => {
    // Mock add
    const newIssue = { ...formData, _id: Date.now().toString(), created: new Date() };
    setIssues([newIssue, ...issues]);
    
    /* REAL BACKEND:
    try {
      const response = await fetch('/api/issues', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const newIssue = await response.json();
      setIssues([newIssue, ...issues]);
    } catch (error) {
      console.error('Error adding issue:', error);
    }
    */
  };

  const handleUpdateIssue = async (id, formData) => {
    // Mock update
    setIssues(issues.map(issue => issue._id === id ? { ...issue, ...formData } : issue));

    /* REAL BACKEND:
    try {
      const response = await fetch(`/api/issues/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const updatedIssue = await response.json();
      setIssues(issues.map(issue => issue._id === id ? updatedIssue : issue));
    } catch (error) {
      console.error('Error updating issue:', error);
    }
    */
  };

  const handleDeleteIssue = async (id) => {
    if (window.confirm('Are you sure you want to delete this issue?')) {
      // Mock delete
      setIssues(issues.filter(issue => issue._id !== id));

      /* REAL BACKEND:
      try {
        await fetch(`/api/issues/${id}`, {
          method: 'DELETE'
        });
        setIssues(issues.filter(issue => issue._id !== id));
      } catch (error) {
        console.error('Error deleting issue:', error);
      }
      */
    }
  };

  const handleEditClick = (issue) => {
    setEditingIssue(issue);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingIssue(null);
  };

  const filteredIssues = filter === 'All' 
    ? issues 
    : issues.filter(issue => issue.status === filter);

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <div className="max-w-7xl mx-auto p-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Issue Tracker</h1>
            <p className="text-teal-700/70 mt-2">Manage and track your project issues</p>
          </div>
          <button 
            onClick={() => {
              setEditingIssue(null);
              setIsModalOpen(true);
            }}
            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 transition-all transform hover:scale-105"
          >
            <Plus size={20} /> New Issue
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4 mb-6 bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-emerald-100">
          <span className="text-sm font-semibold text-teal-900">Filter:</span>
          <div className="flex gap-2">
            {['All', 'New', 'In Progress', 'Closed'].map((f) => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all transform hover:scale-105 ${
                  filter === f 
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/30' 
                    : 'bg-white text-gray-600 hover:bg-emerald-50 border border-transparent hover:border-emerald-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm font-semibold text-teal-600">{filteredIssues.length}</span>
            <span className="text-sm text-gray-500">issues</span>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white/90 backdrop-blur rounded-2xl border border-emerald-100 overflow-hidden shadow-xl shadow-emerald-500/5">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100">
              <tr>
                <th className="text-left px-6 py-4 text-xs font-bold text-teal-800/70 uppercase tracking-wider">Status</th>
                <th className="text-left px-6 py-4 text-xs font-bold text-teal-800/70 uppercase tracking-wider">Issue Title</th>
                <th className="text-left px-6 py-4 text-xs font-bold text-teal-800/70 uppercase tracking-wider">Owner</th>
                <th className="text-left px-6 py-4 text-xs font-bold text-teal-800/70 uppercase tracking-wider">Created</th>
                <th className="text-left px-6 py-4 text-xs font-bold text-teal-800/70 uppercase tracking-wider">Effort</th>
                <th className="text-left px-6 py-4 text-xs font-bold text-teal-800/70 uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-50">
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
                      <span className="text-teal-500 font-medium">Loading issues...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredIssues.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-gray-500 font-medium">
                    No issues found
                  </td>
                </tr>
              ) : (
                filteredIssues.map((issue) => (
                  <tr key={issue._id} className="hover:bg-gradient-to-r hover:from-emerald-50/50 hover:to-teal-50/50 transition-all">
                    <td className="px-6 py-4">
                      <StatusBadge status={issue.status} />
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-800">{issue.title}</td>
                    <td className="px-6 py-4 text-gray-600 font-medium">{issue.owner}</td>
                    <td className="px-6 py-4 text-gray-500 text-sm">{formatDate(issue.created)}</td>
                    <td className="px-6 py-4 text-gray-500 text-sm font-medium">
                      {issue.effort ? (
                        <span className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded-md border border-emerald-100">{issue.effort} days</span>
                      ) : '—'}
                    </td>
                    <td className="px-6 py-4 text-gray-500 text-sm">{formatDate(issue.due)}</td>
                    <td className="px-6 py-4 text-right">
                      <ActionMenu 
                        issue={issue}
                        onEdit={handleEditClick}
                        onDelete={handleDeleteIssue}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {isModalOpen && (
          <AddIssueModal 
            onClose={handleCloseModal} 
            onAdd={handleAddIssue}
            editIssue={editingIssue}
            onUpdate={handleUpdateIssue}
          />
        )}

      </div>
    </div>
  );
}




