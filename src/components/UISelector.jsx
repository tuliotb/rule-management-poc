import { Layers } from 'lucide-react';

const UISelector = ({ currentView, onViewChange }) => {
  const views = [
    { id: 'original', name: 'Original (Multi-Table)', description: 'All tables visible at once' },
    { id: 'workflow', name: 'Workflow Wizard', description: 'Provider-first step-by-step approach' },
    { id: 'kanban', name: 'Kanban Board', description: 'Visual drag-and-drop cards' },
    { id: 'tree', name: 'Tree View', description: 'Hierarchical spreadsheet-style' },
    { id: 'rulecentric', name: 'Rule-Centric Matrix', description: 'Select rules, see all providers' },
  ];

  return (
    <div className="bg-white rounded-lg shadow mb-6 p-6">
      <div className="flex items-center gap-4 mb-4">
        <Layers className="text-blue-600" size={24} />
        <div>
          <h2 className="text-xl font-semibold text-gray-900">UI/UX Design Selector</h2>
          <p className="text-sm text-gray-600">Compare different interface approaches for rule management</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {views.map((view) => (
          <button
            key={view.id}
            onClick={() => onViewChange(view.id)}
            className={`p-4 border-2 rounded-lg text-left transition-all ${
              currentView === view.id
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
            }`}
          >
            <div className="font-semibold text-gray-900 mb-1">{view.name}</div>
            <div className="text-sm text-gray-600">{view.description}</div>
            {currentView === view.id && (
              <div className="mt-2 text-xs font-medium text-blue-600">ACTIVE</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default UISelector;
