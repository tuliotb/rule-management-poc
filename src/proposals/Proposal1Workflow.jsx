import { useState, useMemo } from 'react';
import { Search, Save, Star, ChevronRight, Check, X, Settings } from 'lucide-react';

const Proposal1Workflow = ({ data, onUpdate }) => {
  const { providers, triggers, ruleDefs, triggerRules, overrides } = data;
  const [selectedProviderId, setSelectedProviderId] = useState(providers[0]?.id || 1);
  const [activeTab, setActiveTab] = useState('enabled');
  const [providerSearch, setProviderSearch] = useState('');
  const [favorites, setFavorites] = useState(new Set([1, 3])); // Demo favorites
  const [expandedTriggers, setExpandedTriggers] = useState(new Set([1]));
  const [editingConfig, setEditingConfig] = useState(null);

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

  const filteredProviders = useMemo(() => {
    return providers
      .filter(p =>
        p.name.toLowerCase().includes(providerSearch.toLowerCase()) ||
        p.id.toString().includes(providerSearch)
      )
      .sort((a, b) => {
        const aFav = favorites.has(a.id);
        const bFav = favorites.has(b.id);
        if (aFav && !bFav) return -1;
        if (!aFav && bFav) return 1;
        return 0;
      });
  }, [providers, providerSearch, favorites]);

  const combinedRules = getCombinedRulesForProvider(selectedProviderId);
  const enabledRules = combinedRules.filter(r => r.enabled);
  const rulesByTrigger = useMemo(() => {
    const grouped = {};
    triggers.forEach(t => {
      grouped[t.id] = combinedRules.filter(r => r.triggerId === t.id);
    });
    return grouped;
  }, [combinedRules, triggers]);

  const toggleFavorite = (providerId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(providerId)) {
      newFavorites.delete(providerId);
    } else {
      newFavorites.add(providerId);
    }
    setFavorites(newFavorites);
  };

  const toggleTrigger = (triggerId) => {
    const newExpanded = new Set(expandedTriggers);
    if (newExpanded.has(triggerId)) {
      newExpanded.delete(triggerId);
    } else {
      newExpanded.add(triggerId);
    }
    setExpandedTriggers(newExpanded);
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="flex" style={{ height: 'calc(100vh - 300px)' }}>
        {/* Left Sidebar - Provider Selection */}
        <div className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200 bg-white">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Select Provider</h3>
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

          <div className="flex-1 overflow-y-auto">
            {filteredProviders.map((provider) => (
              <button
                key={provider.id}
                onClick={() => setSelectedProviderId(provider.id)}
                className={`w-full p-4 text-left transition-colors border-b border-gray-200 ${
                  selectedProviderId === provider.id
                    ? 'bg-blue-50 border-l-4 border-l-blue-500'
                    : 'hover:bg-gray-100'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-sm font-medium ${
                        selectedProviderId === provider.id ? 'text-blue-900' : 'text-gray-900'
                      }`}>
                        {provider.name}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500">ID: {provider.id}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {getCombinedRulesForProvider(provider.id).filter(r => r.enabled).length} rules enabled
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(provider.id);
                    }}
                    className={`p-1 rounded ${
                      favorites.has(provider.id) ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'
                    }`}
                  >
                    <Star size={16} fill={favorites.has(provider.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-gray-200 bg-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{getProviderName(selectedProviderId)}</h2>
                <p className="text-sm text-gray-600 mt-1">Configure rules for this provider</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 px-6 bg-gray-50 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('enabled')}
              className={`px-4 py-3 font-medium text-sm transition-colors ${
                activeTab === 'enabled'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Enabled Rules ({enabledRules.length})
            </button>
            <button
              onClick={() => setActiveTab('byTrigger')}
              className={`px-4 py-3 font-medium text-sm transition-colors ${
                activeTab === 'byTrigger'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              By Trigger Type
            </button>
            <button
              onClick={() => setActiveTab('config')}
              className={`px-4 py-3 font-medium text-sm transition-colors ${
                activeTab === 'config'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Configuration
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'enabled' && (
              <div className="space-y-2">
                <div className="mb-4 text-sm text-gray-600">
                  Showing all enabled rules for this provider. Toggle switches to enable/disable.
                </div>
                {enabledRules.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    No enabled rules for this provider
                  </div>
                ) : (
                  enabledRules.map((rule) => (
                    <div
                      key={rule.triggerRuleId}
                      className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 mb-1">{rule.ruleName}</div>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                            {rule.triggerName}
                          </span>
                          <span>Order: {rule.order}</span>
                          {rule.isOverride && (
                            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                              Override
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setEditingConfig(rule.triggerRuleId)}
                          className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                        >
                          <Settings size={18} />
                        </button>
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
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'byTrigger' && (
              <div className="space-y-3">
                <div className="mb-4 text-sm text-gray-600">
                  Rules grouped by trigger type. Click to expand/collapse each group.
                </div>
                {triggers.map((trigger) => {
                  const rulesInTrigger = rulesByTrigger[trigger.id] || [];
                  const enabledCount = rulesInTrigger.filter(r => r.enabled).length;

                  return (
                    <div key={trigger.id} className="border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => toggleTrigger(trigger.id)}
                        className="w-full p-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <ChevronRight
                            size={20}
                            className={`text-gray-600 transition-transform ${
                              expandedTriggers.has(trigger.id) ? 'transform rotate-90' : ''
                            }`}
                          />
                          <div className="text-left">
                            <div className="font-semibold text-gray-900">{trigger.type}</div>
                            <div className="text-sm text-gray-600">
                              {enabledCount} of {rulesInTrigger.length} rules enabled
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                            {rulesInTrigger.length} rules
                          </span>
                        </div>
                      </button>

                      {expandedTriggers.has(trigger.id) && (
                        <div className="bg-white">
                          {rulesInTrigger.map((rule, index) => (
                            <div
                              key={rule.triggerRuleId}
                              className={`p-4 flex items-center justify-between ${
                                index !== rulesInTrigger.length - 1 ? 'border-b border-gray-100' : ''
                              }`}
                            >
                              <div className="flex items-center gap-3 flex-1">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                  rule.enabled ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                                }`}>
                                  {rule.enabled ? <Check size={16} /> : <X size={16} />}
                                </div>
                                <div>
                                  <div className="font-medium text-gray-900">{rule.ruleName}</div>
                                  <div className="text-sm text-gray-600">
                                    Order: {rule.order}
                                    {rule.isOverride && (
                                      <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                                        Override
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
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
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                              </label>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'config' && (
              <div className="space-y-4">
                <div className="mb-4 text-sm text-gray-600">
                  Configure advanced settings and overrides for this provider.
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Provider-Specific Overrides</h3>
                  <p className="text-sm text-blue-700 mb-3">
                    Overrides allow this provider to have custom configuration, rule ordering, or enabled/disabled states
                    different from global defaults.
                  </p>
                  <div className="text-sm text-blue-600">
                    Active overrides: {combinedRules.filter(r => r.isOverride).length} of {combinedRules.length} rules
                  </div>
                </div>

                {combinedRules.filter(r => r.isOverride).map((rule) => (
                  <div key={rule.triggerRuleId} className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="font-semibold text-gray-900">{rule.ruleName}</div>
                        <div className="text-sm text-gray-600">{rule.triggerName}</div>
                      </div>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                        Override Active
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Order</label>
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
                          className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Config</label>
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
                          placeholder="{key:value}"
                          className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Proposal1Workflow;
