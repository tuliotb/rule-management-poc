import { useState, useMemo } from 'react';
import { ChevronRight, ChevronDown, Save, CheckSquare, Square, MinusSquare, Eye, EyeOff } from 'lucide-react';

const Proposal3TreeView = ({ data, onUpdate }) => {
  const { providers, triggers, ruleDefs, triggerRules, overrides } = data;
  const [selectedProviderId, setSelectedProviderId] = useState(providers[0]?.id || 1);
  const [expandedTriggers, setExpandedTriggers] = useState(new Set([1, 2, 3, 4])); // All expanded by default
  const [expandedRules, setExpandedRules] = useState(new Set());
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [showDisabled, setShowDisabled] = useState(true);

  const getRuleName = (ruleId) => ruleDefs.find(r => r.id === ruleId)?.rule || '';
  const getTriggerName = (triggerId) => triggers.find(t => t.id === triggerId)?.type || '';
  const getProviderName = (providerId) => providers.find(p => p.id === providerId)?.name || '';

  const getCombinedRulesForProvider = (providerId) => {
    const providerOverrides = overrides.filter(o => o.providerId === providerId);
    const overrideMap = new Map(providerOverrides.map(o => [o.triggerRuleId, o]));

    return triggerRules.map(tr => {
      const override = overrideMap.get(tr.id);
      return {
        triggerRuleId: tr.id,
        ruleId: tr.ruleId,
        triggerId: tr.triggerId,
        ruleName: getRuleName(tr.ruleId),
        triggerName: getTriggerName(tr.triggerId),
        enabled: override ? override.enabled : tr.enabled,
        order: override ? override.ruleOrder : tr.order,
        defaultConfig: override ? override.defaultConfig : '',
        isOverride: !!override,
        overrideId: override?.id
      };
    });
  };

  const updateCombinedRule = (triggerRuleId, field, value, isOverride, overrideId) => {
    if (isOverride) {
      const newOverrides = overrides.map(o =>
        o.id === overrideId
          ? { ...o, [field === 'order' ? 'ruleOrder' : field]: value }
          : o
      );
      onUpdate({ ...data, overrides: newOverrides });
    } else {
      const newId = Math.max(...overrides.map(o => o.id), 0) + 1;
      const triggerRule = triggerRules.find(tr => tr.id === triggerRuleId);
      const newOverride = {
        id: newId,
        triggerRuleId: triggerRuleId,
        providerId: selectedProviderId,
        enabled: field === 'enabled' ? value : triggerRule.enabled,
        ruleOrder: field === 'order' ? value : triggerRule.order,
        defaultConfig: field === 'defaultConfig' ? value : '',
      };
      onUpdate({ ...data, overrides: [...overrides, newOverride] });
    }
  };

  const combinedRules = getCombinedRulesForProvider(selectedProviderId);

  const rulesByTrigger = useMemo(() => {
    const grouped = {};
    triggers.forEach(t => {
      let rules = combinedRules.filter(r => r.triggerId === t.id);
      if (!showDisabled) {
        rules = rules.filter(r => r.enabled);
      }
      grouped[t.id] = rules.sort((a, b) => a.order - b.order);
    });
    return grouped;
  }, [combinedRules, triggers, showDisabled]);

  const toggleTrigger = (triggerId) => {
    const newExpanded = new Set(expandedTriggers);
    if (newExpanded.has(triggerId)) {
      newExpanded.delete(triggerId);
    } else {
      newExpanded.add(triggerId);
    }
    setExpandedTriggers(newExpanded);
  };

  const toggleRuleExpansion = (ruleId) => {
    const newExpanded = new Set(expandedRules);
    if (newExpanded.has(ruleId)) {
      newExpanded.delete(ruleId);
    } else {
      newExpanded.add(ruleId);
    }
    setExpandedRules(newExpanded);
  };

  const toggleRowSelection = (rowId) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(rowId)) {
      newSelected.delete(rowId);
    } else {
      newSelected.add(rowId);
    }
    setSelectedRows(newSelected);
  };

  const toggleTriggerSelection = (triggerId) => {
    const rules = rulesByTrigger[triggerId] || [];
    const allSelected = rules.every(r => selectedRows.has(r.triggerRuleId));
    const newSelected = new Set(selectedRows);

    if (allSelected) {
      rules.forEach(r => newSelected.delete(r.triggerRuleId));
    } else {
      rules.forEach(r => newSelected.add(r.triggerRuleId));
    }
    setSelectedRows(newSelected);
  };

  const bulkEnableSelected = () => {
    selectedRows.forEach(rowId => {
      const rule = combinedRules.find(r => r.triggerRuleId === rowId);
      if (rule && !rule.enabled) {
        updateCombinedRule(rule.triggerRuleId, 'enabled', true, rule.isOverride, rule.overrideId);
      }
    });
    setSelectedRows(new Set());
  };

  const bulkDisableSelected = () => {
    selectedRows.forEach(rowId => {
      const rule = combinedRules.find(r => r.triggerRuleId === rowId);
      if (rule && rule.enabled) {
        updateCombinedRule(rule.triggerRuleId, 'enabled', false, rule.isOverride, rule.overrideId);
      }
    });
    setSelectedRows(new Set());
  };

  return (
    <div className="bg-white rounded-lg shadow">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Tree View</h2>
            <p className="text-sm text-gray-600 mt-1">Hierarchical spreadsheet-style rule management</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Save size={18} />
            Save Changes
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[300px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">Provider</label>
            <select
              value={selectedProviderId}
              onChange={(e) => setSelectedProviderId(parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {providers.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          {selectedRows.size > 0 && (
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg">
              <span className="text-sm font-medium text-blue-900">
                {selectedRows.size} selected
              </span>
              <button
                onClick={bulkEnableSelected}
                className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
              >
                Enable
              </button>
              <button
                onClick={bulkDisableSelected}
                className="px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700 transition-colors"
              >
                Disable
              </button>
              <button
                onClick={() => setSelectedRows(new Set())}
                className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
              >
                Clear
              </button>
            </div>
          )}

          <button
            onClick={() => setShowDisabled(!showDisabled)}
            className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors ${
              showDisabled
                ? 'bg-blue-50 border-blue-300 text-blue-700'
                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {showDisabled ? <Eye size={18} /> : <EyeOff size={18} />}
            {showDisabled ? 'Hide' : 'Show'} Disabled
          </button>
        </div>
      </div>

      {/* Tree Table */}
      <div className="overflow-auto" style={{ maxHeight: 'calc(100vh - 400px)' }}>
        <table className="w-full">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-12">
                <Square size={16} className="text-gray-400" />
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Rule / Trigger
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider w-24">
                Order
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider w-24">
                Enabled
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider w-32">
                Source
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Config
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {triggers.map((trigger) => {
              const rules = rulesByTrigger[trigger.id] || [];
              const isExpanded = expandedTriggers.has(trigger.id);
              const allRulesSelected = rules.length > 0 && rules.every(r => selectedRows.has(r.triggerRuleId));
              const someRulesSelected = rules.some(r => selectedRows.has(r.triggerRuleId)) && !allRulesSelected;
              const enabledCount = rules.filter(r => r.enabled).length;

              return (
                <>
                  {/* Trigger Row (Level 1) */}
                  <tr key={`trigger-${trigger.id}`} className="bg-gray-50 hover:bg-gray-100 transition-colors">
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleTriggerSelection(trigger.id)}
                        className="text-gray-600 hover:text-blue-600"
                      >
                        {allRulesSelected ? (
                          <CheckSquare size={16} className="text-blue-600" />
                        ) : someRulesSelected ? (
                          <MinusSquare size={16} className="text-blue-600" />
                        ) : (
                          <Square size={16} />
                        )}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleTrigger(trigger.id)}
                        className="flex items-center gap-2 font-semibold text-gray-900 hover:text-blue-600 transition-colors"
                      >
                        {isExpanded ? (
                          <ChevronDown size={16} className="text-blue-600" />
                        ) : (
                          <ChevronRight size={16} />
                        )}
                        {trigger.type}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-sm text-gray-600">-</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                        {enabledCount}/{rules.length}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-sm text-gray-600">-</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-600">-</span>
                    </td>
                  </tr>

                  {/* Rule Rows (Level 2) */}
                  {isExpanded && rules.map((rule) => {
                    const isRuleExpanded = expandedRules.has(rule.triggerRuleId);
                    const isSelected = selectedRows.has(rule.triggerRuleId);

                    return (
                      <>
                        <tr
                          key={`rule-${rule.triggerRuleId}`}
                          className={`hover:bg-gray-50 transition-colors ${
                            isSelected ? 'bg-blue-50' : ''
                          }`}
                        >
                          <td className="px-4 py-3 pl-8">
                            <button
                              onClick={() => toggleRowSelection(rule.triggerRuleId)}
                              className="text-gray-600 hover:text-blue-600"
                            >
                              {isSelected ? (
                                <CheckSquare size={16} className="text-blue-600" />
                              ) : (
                                <Square size={16} />
                              )}
                            </button>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => toggleRuleExpansion(rule.triggerRuleId)}
                              className="flex items-center gap-2 text-sm text-gray-900 hover:text-blue-600 transition-colors"
                            >
                              {isRuleExpanded ? (
                                <ChevronDown size={14} className="text-blue-600" />
                              ) : (
                                <ChevronRight size={14} />
                              )}
                              {rule.ruleName}
                            </button>
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="number"
                              value={rule.order}
                              onChange={(e) => updateCombinedRule(
                                rule.triggerRuleId,
                                'order',
                                parseInt(e.target.value) || 0,
                                rule.isOverride,
                                rule.overrideId
                              )}
                              onClick={(e) => e.stopPropagation()}
                              className="w-20 px-2 py-1 text-sm text-center border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </td>
                          <td className="px-4 py-3 text-center">
                            <input
                              type="checkbox"
                              checked={rule.enabled}
                              onChange={(e) => updateCombinedRule(
                                rule.triggerRuleId,
                                'enabled',
                                e.target.checked,
                                rule.isOverride,
                                rule.overrideId
                              )}
                              onClick={(e) => e.stopPropagation()}
                              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                            />
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              rule.isOverride
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}>
                              {rule.isOverride ? 'Override' : 'Global'}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="text"
                              value={rule.defaultConfig}
                              onChange={(e) => updateCombinedRule(
                                rule.triggerRuleId,
                                'defaultConfig',
                                e.target.value,
                                rule.isOverride,
                                rule.overrideId
                              )}
                              onClick={(e) => e.stopPropagation()}
                              placeholder="{key:value}"
                              className="w-full px-2 py-1 text-xs font-mono border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </td>
                        </tr>

                        {/* Expanded Rule Details (Level 3) */}
                        {isRuleExpanded && (
                          <tr key={`rule-detail-${rule.triggerRuleId}`} className="bg-gray-50">
                            <td colSpan="6" className="px-4 py-3 pl-16">
                              <div className="grid grid-cols-2 gap-4 max-w-4xl">
                                <div>
                                  <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Rule ID
                                  </label>
                                  <div className="text-sm text-gray-900">{rule.ruleId}</div>
                                </div>
                                <div>
                                  <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Trigger Rule ID
                                  </label>
                                  <div className="text-sm text-gray-900">{rule.triggerRuleId}</div>
                                </div>
                                {rule.isOverride && (
                                  <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">
                                      Override ID
                                    </label>
                                    <div className="text-sm text-gray-900">{rule.overrideId}</div>
                                  </div>
                                )}
                                <div>
                                  <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Status
                                  </label>
                                  <div className="text-sm">
                                    {rule.enabled ? (
                                      <span className="text-green-600 font-medium">Active</span>
                                    ) : (
                                      <span className="text-gray-500 font-medium">Disabled</span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </>
                    );
                  })}
                </>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer Stats */}
      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div>
            Total Rules: {combinedRules.length} | Enabled: {combinedRules.filter(r => r.enabled).length} |
            Overrides: {combinedRules.filter(r => r.isOverride).length}
          </div>
          <div>
            Keyboard Shortcuts: <kbd className="px-2 py-1 bg-white border border-gray-300 rounded text-xs">Space</kbd> to toggle,
            <kbd className="px-2 py-1 bg-white border border-gray-300 rounded text-xs ml-2">↑↓</kbd> to navigate
          </div>
        </div>
      </div>
    </div>
  );
};

export default Proposal3TreeView;
