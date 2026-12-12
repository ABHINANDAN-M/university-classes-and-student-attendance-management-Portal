import React, { useState, useEffect } from 'react';
import { Batch, Subject } from '../../types/User';
import { GraduationCap, Plus, Edit, Trash2, BookOpen, Save, X } from 'lucide-react';

export const BatchManager: React.FC = () => {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [showAddBatch, setShowAddBatch] = useState(false);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [editingBatch, setEditingBatch] = useState<Batch | null>(null);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);

  const [batchForm, setBatchForm] = useState({
    name: '',
    program: '',
    year: 1,
    semester: 1,
  });

  const [subjectForm, setSubjectForm] = useState({
    name: '',
    code: '',
    credits: 3,
    batchId: '',
  });

  useEffect(() => {
    fetchBatches();
    fetchSubjects();
  }, []);

  const fetchBatches = async () => {
    const res = await fetch("http://localhost:5000/api/batches");
    const data = await res.json();
    setBatches(data);
  };

  const fetchSubjects = async () => {
    const res = await fetch("http://localhost:5000/api/subjects");
    const data = await res.json();
    setSubjects(data);
  };
  

  const programs = ['B.Tech', 'MCA', 'MBA', 'BCA', 'M.Tech', 'BBA'];

  // useEffect(() => {
  //   const savedBatches = JSON.parse(localStorage.getItem('batches') || '[]');
  //   const savedSubjects = JSON.parse(localStorage.getItem('subjects') || '[]');
  //   setBatches(savedBatches);
  //   setSubjects(savedSubjects);
  // }, []);

  // const saveBatches = (newBatches: Batch[]) => {
  //   setBatches(newBatches);
  //   localStorage.setItem('batches', JSON.stringify(newBatches));
  // };

  // const saveSubjects = (newSubjects: Subject[]) => {
  //   setSubjects(newSubjects);
  //   localStorage.setItem('subjects', JSON.stringify(newSubjects));
  // };
  const handleAddBatch = async () => {
  if (!batchForm.name || !batchForm.program) return;

  const res = await fetch("http://localhost:5000/api/batches", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(batchForm)
  });

  await res.json();
  fetchBatches();
  setBatchForm({ name: '', program: '', year: 1, semester: 1 });
  setShowAddBatch(false);
};


  const handleEditBatch = (batch: Batch) => {
    setEditingBatch(batch);
    setBatchForm({
      name: batch.name,
      program: batch.program,
      year: batch.year,
      semester: batch.semester,
    });
  };

  const handleUpdateBatch = async () => {
  if (!editingBatch) return;

  await fetch(`http://localhost:5000/api/batches/${editingBatch._id}`, {

    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(batchForm)
  });

  fetchBatches();
  setEditingBatch(null);
};


  const handleDeleteBatch = async (id: string) => {
  if (!confirm("Are you sure?")) return;

  await fetch(`http://localhost:5000/api/batches/${id}`, {
    method: "DELETE"
  });

  fetchBatches();
  fetchSubjects();
};


  const handleAddSubject = async () => {
  if (!subjectForm.name || !subjectForm.code || !subjectForm.batchId) return;

  await fetch("http://localhost:5000/api/subjects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(subjectForm)
  });

  fetchSubjects();
  setSubjectForm({ name: '', code: '', credits: 3, batchId: '' });
  setShowAddSubject(false);
};


  const handleEditSubject = (subject: Subject) => {
    setEditingSubject(subject);
    setSubjectForm({
      name: subject.name,
      code: subject.code,
      credits: subject.credits,
      batchId: subject.batchId,
    });
  };

  const handleUpdateSubject = async () => {
  if (!editingSubject) return;

  await fetch(`http://localhost:5000/api/subjects/${editingSubject._id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(subjectForm)
  });

  fetchSubjects();
  setEditingSubject(null);
};


 const handleDeleteSubject = async (id: string) => {
  if (!confirm("Are you sure?")) return;

  await fetch(`http://localhost:5000/api/subjects/${id}`, {
    method: "DELETE"
  });

  fetchSubjects();
};


  return (
    <div className="space-y-6">
      {/* Batches Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
            <GraduationCap className="w-6 h-6 text-blue-600" />
            <span>Batch Management</span>
          </h3>
          <button
            onClick={() => setShowAddBatch(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Batch</span>
          </button>
        </div>

        {/* Add/Edit Batch Form */}
        {(showAddBatch || editingBatch) && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h4 className="font-medium text-gray-900 mb-4">
              {editingBatch ? 'Edit Batch' : 'Add New Batch'}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Batch Name</label>
                <input
                  type="text"
                  value={batchForm.name}
                  onChange={(e) => setBatchForm({ ...batchForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., CSE-A, IT-B"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Program</label>
                <select
                  value={batchForm.program}
                  onChange={(e) => setBatchForm({ ...batchForm, program: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Program</option>
                  {programs.map(program => (
                    <option key={program} value={program}>{program}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                <select
                  value={batchForm.year}
                  onChange={(e) => setBatchForm({ ...batchForm, year: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {[1, 2, 3, 4].map(year => (
                    <option key={year} value={year}>Year {year}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Semester</label>
                <select
                  value={batchForm.semester}
                  onChange={(e) => setBatchForm({ ...batchForm, semester: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                    <option key={sem} value={sem}>Semester {sem}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex space-x-3 mt-4">
              <button
                onClick={editingBatch ? handleUpdateBatch : handleAddBatch}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>{editingBatch ? 'Update' : 'Save'}</span>
              </button>
              <button
                onClick={() => {
                  setShowAddBatch(false);
                  setEditingBatch(null);
                  setBatchForm({ name: '', program: '', year: 1, semester: 1 });
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Cancel</span>
              </button>
            </div>
          </div>
        )}

        {/* Batches List */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-500">Batch Name</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Program</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Year</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Semester</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Students</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {batches.map((batch) => (
                <tr key={batch._id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{batch.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{batch.program}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">Year {batch.year}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">Semester {batch.semester}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{(batch.students || []).length}</td>
                  <td className="py-3 px-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditBatch(batch)}
                        className="p-1 text-blue-600 hover:bg-blue-100 rounded transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteBatch(batch._id)}
                        className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {batches.length === 0 && (
            <div className="text-center py-8">
              <GraduationCap className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No batches created yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Subjects Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
            <BookOpen className="w-6 h-6 text-green-600" />
            <span>Subject Management</span>
          </h3>
          <button
            onClick={() => setShowAddSubject(true)}
            disabled={batches.length === 0}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Subject</span>
          </button>
        </div>

        {batches.length === 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-yellow-800">Please create at least one batch before adding subjects.</p>
          </div>
        )}

        {/* Add/Edit Subject Form */}
        {(showAddSubject || editingSubject) && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h4 className="font-medium text-gray-900 mb-4">
              {editingSubject ? 'Edit Subject' : 'Add New Subject'}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject Name</label>
                <input
                  type="text"
                  value={subjectForm.name}
                  onChange={(e) => setSubjectForm({ ...subjectForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Data Structures"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject Code</label>
                <input
                  type="text"
                  value={subjectForm.code}
                  onChange={(e) => setSubjectForm({ ...subjectForm, code: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., CS201"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Credits</label>
                <select
                  value={subjectForm.credits}
                  onChange={(e) => setSubjectForm({ ...subjectForm, credits: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {[1, 2, 3, 4, 5, 6].map(credit => (
                    <option key={credit} value={credit}>{credit} Credit{credit > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Batch</label>
                <select
                  value={subjectForm.batchId}
                  onChange={(e) => setSubjectForm({ ...subjectForm, batchId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Batch</option>
                  {batches.map(batch => (
                    <option key={batch._id} value={batch._id}>
                      {batch.name} ({batch.program})
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex space-x-3 mt-4">
              <button
                onClick={editingSubject ? handleUpdateSubject : handleAddSubject}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>{editingSubject ? 'Update' : 'Save'}</span>
              </button>
              <button
                onClick={() => {
                  setShowAddSubject(false);
                  setEditingSubject(null);
                  setSubjectForm({ name: '', code: '', credits: 3, batchId: '' });
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Cancel</span>
              </button>
            </div>
          </div>
        )}

        {/* Subjects List */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-500">Subject Name</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Code</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Credits</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Batch</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((subject) => {
                const batch = batches.find(b => b._id === subject.batchId);
                return (
                  <tr key={subject._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm font-medium text-gray-900">{subject.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{subject.code}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{subject.credits}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">
                      {batch ? `${batch.name} (${batch.program})` : 'Unknown Batch'}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEditSubject(subject)}
                          className="p-1 text-blue-600 hover:bg-blue-100 rounded transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteSubject(subject._id)}
                          className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {subjects.length === 0 && (
            <div className="text-center py-8">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No subjects created yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};