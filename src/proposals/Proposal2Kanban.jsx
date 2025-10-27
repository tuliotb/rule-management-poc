import { useState, useMemo } from 'react';
import { Settings, Eye, EyeOff, Save, Filter, Grid3x3, List } from 'lucide-react';

const Proposal2Kanban = ({ data, onUpdate }) => {
  const { providers, triggers, ruleDefs, triggerRules, overrides } = data;
  const [selectedProviderId, setSelectedProviderId] = useState(providers[0]?.id || 1);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'compact'
  const [showDisabled, setShowDisabled] = useState(true);
  const [expandedCards, setExpandedCards] = useState(new Set());
  const [filterText, setFilterText] = useState('');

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

      if (filterText) {
        rules = rules.filter(r =>
          r.ruleName.toLowerCase().includes(filterText.toLowerCase())
        );
      }

      grouped[t.id] = rules.sort((a, b) => a.order - b.order);
    });
    return grouped;
  }, [combinedRules, triggers, showDisabled, filterText]);

  const toggleCardExpansion = (cardId) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(cardId)) {
      newExpanded.delete(cardId);
    } else {
      newExpanded.add(cardId);
    }
    setExpandedCards(newExpanded);
  };

  const triggerColors = {
    1: { bg: 'bg-blue-50', border: 'border-blue-200', header: 'bg-blue-100', text: 'text-blue-900' },
    2: { bg: 'bg-green-50', border: 'border-green-200', header: 'bg-green-100', text: 'text-green-900' },
    3: { bg: 'bg-purple-50', border: 'border-purple-200', header: 'bg-purple-100', text: 'text-purple-900' },
    4: { bg: 'bg-orange-50', border: 'border-orange-200', header: 'bg-orange-100', text: 'text-orange-900' },
  };

  return (
    <div className="bg-white rounded-lg shadow">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Kanban Board View</h2>
            <p className="text-sm text-gray-600 mt-1">Drag and drop rules between triggers</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Save size={18} />
            Save Changes
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[200px]">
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

          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">Filter Rules</label>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search rules..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex items-end gap-2">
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

            <button
              onClick={() => setViewMode(viewMode === 'grid' ? 'compact' : 'grid')}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {viewMode === 'grid' ? <List size={18} /> : <Grid3x3 size={18} />}
              {viewMode === 'grid' ? 'Compact' : 'Grid'}
            </button>
          </div>
        </div>
      </div>

      {/* Kanban Columns */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {triggers.map((trigger) => {
            const rules = rulesByTrigger[trigger.id] || [];
            const enabledCount = rules.filter(r => r.enabled).length;
            const colors = triggerColors[trigger.id] || triggerColors[1];

            return (
              <div key={trigger.id} className="flex flex-col" style={{ minHeight: '500px' }}>
                {/* Column Header */}
                <div className={`${colors.header} ${colors.border} border-2 rounded-t-lg p-4`}>
                  <h3 className={`font-semibold ${colors.text} mb-2`}>{trigger.type}</h3>
                  <div className="flex items-center gap-2 text-sm">
                    <span className={`px-2 py-1 ${colors.bg} ${colors.text} rounded font-medium`}>
                      {rules.length} rules
                    </span>
                    <span className="text-gray-600">
                      {enabledCount} enabled
                    </span>
                  </div>
                </div>

                {/* Cards Container */}
                <div className={`flex-1 ${colors.bg} ${colors.border} border-x-2 border-b-2 rounded-b-lg p-3 overflow-y-auto space-y-2`}>
                  {rules.length === 0 ? (
                    <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
                      No rules in this trigger
                    </div>
                  ) : (
                    rules.map((rule) => {
                      const isExpanded = expandedCards.has(rule.triggerRuleId);

                      return (
                        <div
                          key={rule.triggerRuleId}
                          className={`bg-white rounded-lg shadow-sm border-2 transition-all ${
                            rule.enabled
                              ? 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                              : 'border-gray-100 bg-gray-50 opacity-75'
                          }`}
                        >
                          {/* Card Header */}
                          <div className={`p-3 ${viewMode === 'compact' ? '' : 'pb-2'}`}>
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div className="flex-1 min-w-0">
                                <div className="font-medium text-gray-900 text-sm truncate" title={rule.ruleName}>
                                  {rule.ruleName}
                                </div>
                                {viewMode === 'grid' && (
                                  <div className="text-xs text-gray-500 mt-1">
                                    Order: {rule.order}
                                  </div>
                                )}
                              </div>
                              <button
                                onClick={() => toggleCardExpansion(rule.triggerRuleId)}
                                className="p-1 text-gray-400 hover:text-blue-600 rounded transition-colors"
                              >
                                <Settings size={16} />
                              </button>
                            </div>

                            {viewMode === 'grid' && (
                              <div className="flex items-center gap-2 mt-2">
                                {rule.isOverride && (
                                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                                    Override
                                  </span>
                                )}
                                <label className="relative inline-flex items-center cursor-pointer">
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
                                    className="sr-only peer"
                                  />
                                  <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                                  <span className="ml-2 text-xs text-gray-600">
                                    {rule.enabled ? 'Enabled' : 'Disabled'}
                                  </span>
                                </label>
                              </div>
                            )}
                          </div>

                          {/* Expanded Config */}
                          {isExpanded && (
                            <div className="border-t border-gray-200 p-3 bg-gray-50">
                              <div className="space-y-3">
                                <div>
                                  <label className="block text-xs font-medium text-gray-700 mb-1">Order</label>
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
                                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  />
                                </div>
                                <div>
                                  <label className="block text-xs font-medium text-gray-700 mb-1">Config</label>
                                  <textarea
                                    value={rule.defaultConfig}
                                    onChange={(e) => updateCombinedRule(
                                      rule.triggerRuleId,
                                      'defaultConfig',
                                      e.target.value,
                                      rule.isOverride,
                                      rule.overrideId
                                    )}
                                    placeholder="{key:value}"
                                    rows="2"
                                    className="w-full px-2 py-1 border border-gray-300 rounded text-xs font-mono focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  />
                                </div>
                                <div className="flex items-center justify-between pt-2">
                                  <label className="relative inline-flex items-center cursor-pointer">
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
                                      className="sr-only peer"
                                    />
                                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                                    <span className="ml-2 text-xs text-gray-600">
                                      {rule.enabled ? 'Enabled' : 'Disabled'}
                                    </span>
                                  </label>
                                  {rule.isOverride && (
                                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                                      Override
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Proposal2Kanban;
