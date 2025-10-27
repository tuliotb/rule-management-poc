import { useState, useMemo } from 'react';
import { Search, Save, CheckSquare, Square, MinusSquare, Filter, ToggleLeft, ToggleRight, Users, FileCode } from 'lucide-react';

const Proposal4RuleCentric = ({ data, onUpdate }) => {
  const { providers, triggers, ruleDefs, triggerRules, overrides } = data;
  const [selectedRules, setSelectedRules] = useState(new Set([1])); // Default to first rule selected
  const [selectedTrigger, setSelectedTrigger] = useState('all');
  const [ruleSearch, setRuleSearch] = useState('');
  const [providerSearch, setProviderSearch] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [showOnlyEnabled, setShowOnlyEnabled] = useState(false);

  const getRuleName = (ruleId) => ruleDefs.find(r => r.id === ruleId)?.rule || '';
  const getTriggerName = (triggerId) => triggers.find(t => t.id === triggerId)?.type || '';

  const getCombinedRulesForProvider = (providerId) => {
    const providerOverrides = overrides.filter(o => o.providerId === providerId);
    const overrideMap = new Map(providerOverrides.map(o => [o.triggerRuleId, o]));

    return triggerRules.map(tr => {
      const override = overrideMap.get(tr.id);
      return {
        triggerRuleId: tr.id,
        ruleId: tr.ruleId,
        triggerId: tr.triggerId,
        enabled: override ? override.enabled : tr.enabled,
        isOverride: !!override,
        overrideId: override?.id
      };
    });
  };

  const updateCombinedRule = (triggerRuleId, field, value, isOverride, overrideId, providerId) => {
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
        providerId: providerId,
        enabled: field === 'enabled' ? value : triggerRule.enabled,
        ruleOrder: field === 'order' ? value : triggerRule.order,
        defaultConfig: '',
      };
      onUpdate({ ...data, overrides: [...overrides, newOverride] });
    }
  };

  // Get unique trigger-rule combinations for selected rules
  const relevantTriggerRules = useMemo(() => {
    let filtered = triggerRules.filter(tr => selectedRules.has(tr.ruleId));

    if (selectedTrigger !== 'all') {
      filtered = filtered.filter(tr => tr.triggerId === parseInt(selectedTrigger));
    }

    return filtered;
  }, [triggerRules, selectedRules, selectedTrigger]);

  // Get filtered rules for left panel
  const filteredRuleDefs = useMemo(() => {
    return ruleDefs.filter(r =>
      r.rule.toLowerCase().includes(ruleSearch.toLowerCase())
    );
  }, [ruleDefs, ruleSearch]);

  // Get filtered providers
  const filteredProviders = useMemo(() => {
    return providers.filter(p =>
      p.name.toLowerCase().includes(providerSearch.toLowerCase()) ||
      p.id.toString().includes(providerSearch)
    );
  }, [providers, providerSearch]);

  // Build provider-rule matrix data
  const matrixData = useMemo(() => {
    const matrix = [];

    filteredProviders.forEach(provider => {
      const providerRules = getCombinedRulesForProvider(provider.id);

      // For each selected rule, find all trigger combinations
      selectedRules.forEach(ruleId => {
        const triggerRulesForRule = relevantTriggerRules.filter(tr => tr.ruleId === ruleId);

        triggerRulesForRule.forEach(tr => {
          const providerRule = providerRules.find(pr => pr.triggerRuleId === tr.id);

          if (providerRule) {
            // Only add if we're not filtering or if it matches the filter
            if (!showOnlyEnabled || providerRule.enabled) {
              matrix.push({
                providerId: provider.id,
                providerName: provider.name,
                ruleId: ruleId,
                ruleName: getRuleName(ruleId),
                triggerId: tr.triggerId,
                triggerName: getTriggerName(tr.triggerId),
                triggerRuleId: tr.id,
                enabled: providerRule.enabled,
                isOverride: providerRule.isOverride,
                overrideId: providerRule.overrideId
              });
            }
          }
        });
      });
    });

    return matrix;
  }, [filteredProviders, selectedRules, relevantTriggerRules, overrides, showOnlyEnabled]);

  // Group matrix data by provider for grid view
  const matrixByProvider = useMemo(() => {
    const grouped = {};
    matrixData.forEach(item => {
      if (!grouped[item.providerId]) {
        grouped[item.providerId] = {
          providerId: item.providerId,
          providerName: item.providerName,
          rules: []
        };
      }
      grouped[item.providerId].rules.push(item);
    });
    return Object.values(grouped);
  }, [matrixData]);

  const toggleRuleSelection = (ruleId) => {
    const newSelected = new Set(selectedRules);
    if (newSelected.has(ruleId)) {
      newSelected.delete(ruleId);
    } else {
      newSelected.add(ruleId);
    }
    setSelectedRules(newSelected);
  };

  const selectAllRules = () => {
    setSelectedRules(new Set(filteredRuleDefs.map(r => r.id)));
  };

  const clearAllRules = () => {
    setSelectedRules(new Set());
  };

  const bulkEnableForProvider = (providerId, ruleItems) => {
    ruleItems.forEach(item => {
      if (!item.enabled) {
        updateCombinedRule(
          item.triggerRuleId,
          'enabled',
          true,
          item.isOverride,
          item.overrideId,
          providerId
        );
      }
    });
  };

  const bulkDisableForProvider = (providerId, ruleItems) => {
    ruleItems.forEach(item => {
      if (item.enabled) {
        updateCombinedRule(
          item.triggerRuleId,
          'enabled',
          false,
          item.isOverride,
          item.overrideId,
          providerId
        );
      }
    });
  };

  const allRulesSelected = filteredRuleDefs.length > 0 && filteredRuleDefs.every(r => selectedRules.has(r.id));
  const someRulesSelected = filteredRuleDefs.some(r => selectedRules.has(r.id)) && !allRulesSelected;

  return (
    <div className="bg-white rounded-lg shadow">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Rule-Centric Provider Matrix</h2>
            <p className="text-sm text-gray-600 mt-1">Select rules to see which providers have them enabled</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Save size={18} />
            Save Changes
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Trigger</label>
            <select
              value={selectedTrigger}
              onChange={(e) => setSelectedTrigger(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Triggers</option>
              {triggers.map(t => (
                <option key={t.id} value={t.id}>{t.type}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowOnlyEnabled(!showOnlyEnabled)}
              className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors ${
                showOnlyEnabled
                  ? 'bg-green-50 border-green-300 text-green-700'
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Filter size={18} />
              Only Enabled
            </button>

            <button
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {viewMode === 'grid' ? <Users size={18} /> : <FileCode size={18} />}
              {viewMode === 'grid' ? 'List View' : 'Grid View'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex" style={{ height: 'calc(100vh - 350px)' }}>
        {/* Left Panel - Rule Selection */}
        <div className="w-96 bg-gray-50 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200 bg-white">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Select Rules</h3>
            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search rules..."
                value={ruleSearch}
                onChange={(e) => setRuleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={selectAllRules}
                className="flex-1 px-3 py-1.5 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              >
                Select All
              </button>
              <button
                onClick={clearAllRules}
                className="flex-1 px-3 py-1.5 text-xs bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="p-2">
              <div className="mb-2 px-3 py-2 bg-blue-50 border border-blue-200 rounded text-xs text-blue-700">
                {selectedRules.size} rule{selectedRules.size !== 1 ? 's' : ''} selected
              </div>
              {filteredRuleDefs.map((rule) => {
                const isSelected = selectedRules.has(rule.id);
                const enabledCount = matrixData.filter(m => m.ruleId === rule.id && m.enabled).length;
                const totalCount = relevantTriggerRules.filter(tr => tr.ruleId === rule.id).length * filteredProviders.length;

                return (
                  <button
                    key={rule.id}
                    onClick={() => toggleRuleSelection(rule.id)}
                    className={`w-full p-3 text-left transition-colors border rounded-lg mb-2 ${
                      isSelected
                        ? 'bg-blue-50 border-blue-300'
                        : 'bg-white border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <div className="mt-0.5">
                        {isSelected ? (
                          <CheckSquare size={18} className="text-blue-600" />
                        ) : (
                          <Square size={18} className="text-gray-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`font-medium text-sm truncate ${
                          isSelected ? 'text-blue-900' : 'text-gray-900'
                        }`}>
                          {rule.rule}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          ID: {rule.id}
                        </div>
                        {isSelected && totalCount > 0 && (
                          <div className="mt-2 text-xs">
                            <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded font-medium">
                              {enabledCount} enabled
                            </span>
                            <span className="text-gray-500 ml-1">
                              of {totalCount}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Panel - Provider Matrix */}
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b border-gray-200 bg-white">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-900">
                Provider Status for {selectedRules.size} Selected Rule{selectedRules.size !== 1 ? 's' : ''}
              </h3>
              <div className="text-sm text-gray-600">
                {matrixByProvider.length} provider{matrixByProvider.length !== 1 ? 's' : ''}
              </div>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search providers..."
                value={providerSearch}
                onChange={(e) => setProviderSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {selectedRules.size === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <CheckSquare size={64} className="mb-4" />
                <p className="text-lg font-medium">No Rules Selected</p>
                <p className="text-sm mt-2">Select one or more rules from the left panel to see provider status</p>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {matrixByProvider.map((providerData) => {
                  const enabledRules = providerData.rules.filter(r => r.enabled);
                  const allEnabled = providerData.rules.length > 0 && providerData.rules.every(r => r.enabled);

                  return (
                    <div
                      key={providerData.providerId}
                      className="bg-white border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 truncate" title={providerData.providerName}>
                            {providerData.providerName}
                          </h4>
                          <div className="text-xs text-gray-500 mt-1">
                            Provider ID: {providerData.providerId}
                          </div>
                        </div>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          allEnabled ? 'bg-green-100' : enabledRules.length > 0 ? 'bg-yellow-100' : 'bg-gray-100'
                        }`}>
                          <span className={`text-xs font-bold ${
                            allEnabled ? 'text-green-700' : enabledRules.length > 0 ? 'text-yellow-700' : 'text-gray-500'
                          }`}>
                            {enabledRules.length}/{providerData.rules.length}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2 mb-3">
                        {providerData.rules.map((item) => (
                          <div
                            key={`${item.ruleId}-${item.triggerId}`}
                            className="flex items-center justify-between p-2 bg-gray-50 rounded"
                          >
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-medium text-gray-900 truncate">
                                {item.ruleName}
                              </div>
                              <div className="text-xs text-gray-500">
                                {item.triggerName}
                                {item.isOverride && (
                                  <span className="ml-1 px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded">
                                    Override
                                  </span>
                                )}
                              </div>
                            </div>
                            <button
                              onClick={() => updateCombinedRule(
                                item.triggerRuleId,
                                'enabled',
                                !item.enabled,
                                item.isOverride,
                                item.overrideId,
                                item.providerId
                              )}
                              className="ml-2"
                            >
                              {item.enabled ? (
                                <ToggleRight size={24} className="text-green-600" />
                              ) : (
                                <ToggleLeft size={24} className="text-gray-400" />
                              )}
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-2 pt-2 border-t border-gray-200">
                        <button
                          onClick={() => bulkEnableForProvider(providerData.providerId, providerData.rules)}
                          className="flex-1 px-3 py-1.5 text-xs bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                        >
                          Enable All
                        </button>
                        <button
                          onClick={() => bulkDisableForProvider(providerData.providerId, providerData.rules)}
                          className="flex-1 px-3 py-1.5 text-xs bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
                        >
                          Disable All
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2">
                {matrixData.map((item, index) => (
                  <div
                    key={`${item.providerId}-${item.ruleId}-${item.triggerId}`}
                    className={`flex items-center justify-between p-3 rounded-lg border ${
                      item.enabled
                        ? 'bg-green-50 border-green-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex-1 grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-xs text-gray-500">Provider</div>
                        <div className="font-medium text-sm text-gray-900">{item.providerName}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Rule</div>
                        <div className="font-medium text-sm text-gray-900">{item.ruleName}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Trigger</div>
                        <div className="font-medium text-sm text-gray-900">{item.triggerName}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {item.isOverride && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                          Override
                        </span>
                      )}
                      <button
                        onClick={() => updateCombinedRule(
                          item.triggerRuleId,
                          'enabled',
                          !item.enabled,
                          item.isOverride,
                          item.overrideId,
                          item.providerId
                        )}
                      >
                        {item.enabled ? (
                          <ToggleRight size={32} className="text-green-600" />
                        ) : (
                          <ToggleLeft size={32} className="text-gray-400" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Stats */}
      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div>
            Selected Rules: {selectedRules.size} | Total Enabled Instances: {matrixData.filter(m => m.enabled).length} of {matrixData.length}
          </div>
          <div>
            Viewing: {matrixByProvider.length} provider{matrixByProvider.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Proposal4RuleCentric;
