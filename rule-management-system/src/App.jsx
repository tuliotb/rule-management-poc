import { useState, useMemo } from 'react';
import { Plus, Trash2, Save, Search, Code } from 'lucide-react';
import './App.css';

const RULES_LIST = [
  { id: 1, rule: 'AccidentRule' },
  { id: 2, rule: 'AddPatientResponsiblePartyRule' },
  { id: 3, rule: 'ChargeRule' },
  { id: 4, rule: 'DropPatientResponsiblePartyRule' },
  { id: 5, rule: 'HcpcsModifierBlankRule' },
  { id: 6, rule: 'HcpcsModifierEtRule' },
  { id: 7, rule: 'HcpcsModifierGyRule' },
  { id: 8, rule: 'HcpcsModifierIiRule' },
  { id: 9, rule: 'HcpcsModifierQlRule' },
  { id: 10, rule: 'HcpcsModifierU8Rule' },
  { id: 11, rule: 'MedicalNecessityRule' },
  { id: 12, rule: 'NmMedicaidMileageRule' },
  { id: 13, rule: 'PayorCoverageRule' },
  { id: 14, rule: 'PlaceOfServiceAmbulanceAirOrWaterRule' },
  { id: 15, rule: 'PlaceOfServiceEmergencyRoomHospitalRule' },
  { id: 16, rule: 'SupplementalCodeAmRule' },
  { id: 17, rule: 'SupplementalCodeD9Rule' },
  { id: 18, rule: 'ZipSupplementalCode' },
];

const TRIGGERS_LIST = [
  { id: 1, type: 'Post Approval' },
  { id: 2, type: 'Post Creation' },
  { id: 3, type: 'Post Eligibility Check' },
  { id: 4, type: 'Post Track Change' },
];

function App() {
  // Initial data
  const [providers] = useState([
    { id: 1, name: 'Provider 1' },
    { id: 2, name: 'Provider 2' },
    { id: 3, name: 'Provider 3' },
    { id: 4, name: 'Provider 4' },
    { id: 5, name: 'Provider 5' },
    { id: 6, name: 'Provider 6' },
    { id: 7, name: 'Provider 7' },
    { id: 8, name: 'Provider 8' },
    { id: 9, name: 'Provider 9' },
    { id: 10, name: 'Provider 10' },
  ]);

  const [triggers] = useState(TRIGGERS_LIST);

  const [ruleDefs, setRuleDefs] = useState([
    { id: 1, rule: 'AccidentRule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 2, rule: 'AddPatientResponsiblePartyRule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 3, rule: 'ChargeRule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 4, rule: 'DropPatientResponsiblePartyRule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 5, rule: 'HcpcsModifierBlankRule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 6, rule: 'HcpcsModifierEtRule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 7, rule: 'HcpcsModifierGyRule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 8, rule: 'HcpcsModifierIiRule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 9, rule: 'HcpcsModifierQlRule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 10, rule: 'HcpcsModifierU8Rule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 11, rule: 'MedicalNecessityRule', defaultConfig: '{age:18}', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 12, rule: 'NmMedicaidMileageRule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 13, rule: 'PayorCoverageRule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 14, rule: 'PlaceOfServiceAmbulanceAirOrWaterRule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 15, rule: 'PlaceOfServiceEmergencyRoomHospitalRule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 16, rule: 'SupplementalCodeAmRule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 17, rule: 'SupplementalCodeD9Rule', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
    { id: 18, rule: 'ZipSupplementalCode', defaultConfig: '', dsl: '{\n  "conditions": [\n    {\n      "field": "age",\n      "operator": ">=",\n      "value": 18\n    }\n  ],\n  "actions": [\n    {\n      "type": "approve",\n      "priority": "high"\n    }\n  ]\n}' },
  ]);

   const generateTriggerRules = () => {
     const rules = [];
     let id = 1;
     let order = 1000;
     for (const trigger of TRIGGERS_LIST) {
       for (const rule of RULES_LIST) {
         rules.push({
           id: id++,
           ruleId: rule.id,
           triggerId: trigger.id,
           order: order,
           enabled: Math.random() > 0.4,
         });
         order += 1;
       }
     }
     return rules;
   };

   const [triggerRules, setTriggerRules] = useState(generateTriggerRules());

   const generateOverrides = () => {
     const medicalNecessityTriggerRule = generateTriggerRules().find(
       tr => tr.ruleId === 11 && tr.triggerId === 1
     );
     return [
       {
         id: 1,
         triggerRuleId: medicalNecessityTriggerRule?.id || 1,
         providerId: 1,
         enabled: true,
         ruleOrder: 1000,
         ageOverride: 21,
       },
     ];
   };

   const [overrides, setOverrides] = useState(generateOverrides());

  // Search filters
  const [providerFilter, setProviderFilter] = useState('');
  const [triggerFilter, setTriggerFilter] = useState('');
  const [ruleDefFilter, setRuleDefFilter] = useState('');
  const [triggerRuleFilter, setTriggerRuleFilter] = useState('');
  const [overrideFilter, setOverrideFilter] = useState('');

  // Expanded DSL state
   const [expandedRules, setExpandedRules] = useState(new Set());

   // Trigger Rules all enabled state
   const [allTriggerRulesEnabled, setAllTriggerRulesEnabled] = useState(null);

  // Helper functions
  const getRuleName = (ruleId) => ruleDefs.find(r => r.id === ruleId)?.rule || '';
  const getTriggerName = (triggerId) => triggers.find(t => t.id === triggerId)?.type || '';
  const getProviderName = (providerId) => providers.find(p => p.id === providerId)?.name || '';

  const updateRuleDefConfig = (id, value) => {
    setRuleDefs(ruleDefs.map(r => r.id === id ? { ...r, defaultConfig: value } : r));
  };

  const updateRuleDefDsl = (id, value) => {
    setRuleDefs(ruleDefs.map(r => r.id === id ? { ...r, dsl: value } : r));
  };

  const updateTriggerRuleOrder = (id, value) => {
    setTriggerRules(triggerRules.map(tr => tr.id === id ? { ...tr, order: parseInt(value) || 0 } : tr));
  };

  const updateTriggerRuleEnabled = (id, value) => {
    setTriggerRules(triggerRules.map(tr => tr.id === id ? { ...tr, enabled: value } : tr));
  };

   const toggleRuleExpansion = (id) => {
     setExpandedRules(prev => {
       const newSet = new Set(prev);
       if (newSet.has(id)) {
         newSet.delete(id);
       } else {
         newSet.add(id);
       }
       return newSet;
     });
   };

   const toggleAllTriggerRules = () => {
     const allEnabled = triggerRules.every(tr => tr.enabled);
     setTriggerRules(triggerRules.map(tr => ({ ...tr, enabled: !allEnabled })));
     setAllTriggerRulesEnabled(!allEnabled);
   };

   const addOverride = () => {
     const newId = Math.max(...overrides.map(o => o.id), 0) + 1;
     setOverrides([...overrides, {
       id: newId,
       triggerRuleId: triggerRules[0]?.id || 1,
       providerId: providers[0]?.id || 1,
       enabled: true,
       ruleOrder: 1000,
       ageOverride: 18,
     }]);
   };

  const deleteOverride = (id) => {
    setOverrides(overrides.filter(o => o.id !== id));
  };

  const updateOverride = (id, field, value) => {
    setOverrides(overrides.map(o => o.id === id ? { ...o, [field]: value } : o));
  };

  const saveAllChanges = () => {
    const allData = {
      providers,
      triggers,
      ruleDefs,
      triggerRules,
      overrides
    };
    console.log('All Data:', allData);
    alert('All changes saved! Check console for details.');
  };

  // Filtered data using useMemo
  const filteredProviders = useMemo(() =>
    providers.filter(p =>
      p.id.toString().includes(providerFilter) ||
      p.name.toLowerCase().includes(providerFilter.toLowerCase())
    ), [providers, providerFilter]
  );

  const filteredTriggers = useMemo(() =>
    triggers.filter(t =>
      t.id.toString().includes(triggerFilter) ||
      t.type.toLowerCase().includes(triggerFilter.toLowerCase())
    ), [triggers, triggerFilter]
  );

  const filteredRuleDefs = useMemo(() =>
    ruleDefs.filter(r =>
      r.id.toString().includes(ruleDefFilter) ||
      r.rule.toLowerCase().includes(ruleDefFilter.toLowerCase()) ||
      r.defaultConfig.toLowerCase().includes(ruleDefFilter.toLowerCase())
    ), [ruleDefs, ruleDefFilter]
  );

  const filteredTriggerRules = useMemo(() =>
    triggerRules.filter(tr => {
      const ruleName = getRuleName(tr.ruleId);
      const triggerName = getTriggerName(tr.triggerId);
      return tr.id.toString().includes(triggerRuleFilter) ||
        ruleName.toLowerCase().includes(triggerRuleFilter.toLowerCase()) ||
        triggerName.toLowerCase().includes(triggerRuleFilter.toLowerCase()) ||
        tr.order.toString().includes(triggerRuleFilter);
    }), [triggerRules, triggerRuleFilter]
  );

  const filteredOverrides = useMemo(() =>
    overrides.filter(o => {
      const triggerRule = triggerRules.find(tr => tr.id === o.triggerRuleId);
      const ruleName = triggerRule ? getRuleName(triggerRule.ruleId) : '';
      const triggerName = triggerRule ? getTriggerName(triggerRule.triggerId) : '';
      const providerName = getProviderName(o.providerId);

      return o.id.toString().includes(overrideFilter) ||
        ruleName.toLowerCase().includes(overrideFilter.toLowerCase()) ||
        triggerName.toLowerCase().includes(overrideFilter.toLowerCase()) ||
        providerName.toLowerCase().includes(overrideFilter.toLowerCase()) ||
        o.config.toLowerCase().includes(overrideFilter.toLowerCase());
    }), [overrides, overrideFilter, triggerRules]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Rule Management System</h1>
        <p className="text-gray-600 mt-2">Proof of Concept - Business Demo</p>
      </div>

      {/* Providers and Triggers Tables */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Providers Table */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold text-gray-800">Providers</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search providers..."
                value={providerFilter}
                onChange={(e) => setProviderFilter(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="overflow-auto" style={{ maxHeight: '400px' }}>
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Name</th>
                </tr>
              </thead>
              <tbody>
                {filteredProviders.map((provider, index) => (
                  <tr key={provider.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 text-sm text-gray-900">{provider.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{provider.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Triggers Table */}
        <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-800">Triggers</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search triggers..."
              value={triggerFilter}
              onChange={(e) => setTriggerFilter(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="overflow-auto" style={{ maxHeight: '400px' }}>
           <table className="w-full">
             <thead className="bg-gray-50 sticky top-0">
               <tr>
                 <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ID</th>
                 <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Type</th>
               </tr>
             </thead>
             <tbody>
               {filteredTriggers.map((trigger, index) => (
                <tr key={trigger.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 text-sm text-gray-900">{trigger.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{trigger.type}</td>
                </tr>
              ))}
             </tbody>
           </table>
         </div>
        </div>
      </div>

      {/* Rule Definitions Table */}
      <div className="bg-white rounded-lg shadow mb-6 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-800">Rule Definitions</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search rules..."
              value={ruleDefFilter}
              onChange={(e) => setRuleDefFilter(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="overflow-auto" style={{ maxHeight: '600px' }}>
           <table className="w-full">
             <thead className="bg-gray-50 sticky top-0">
               <tr>
                 <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ID</th>
                 <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Rule</th>
                 <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Default Config</th>
                 <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
               </tr>
             </thead>
             <tbody>
              {filteredRuleDefs.map((rule, index) => (
                <>
                  <tr key={rule.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 text-sm text-gray-900">{rule.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{rule.rule}</td>
                    <td className="px-6 py-4 text-sm">
                      <input
                        type="text"
                        value={rule.defaultConfig}
                        onChange={(e) => updateRuleDefConfig(rule.id, e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <button
                        onClick={() => toggleRuleExpansion(rule.id)}
                        className={`p-2 rounded hover:bg-gray-100 transition-colors ${
                          expandedRules.has(rule.id) ? 'text-blue-600' : 'text-gray-600'
                        }`}
                      >
                        <Code size={20} />
                      </button>
                    </td>
                  </tr>
                  {expandedRules.has(rule.id) && (
                    <tr key={`${rule.id}-dsl`} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td colSpan="4" className="px-6 py-4">
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          JSON Rule (DSL) for {rule.rule}
                        </label>
                        <textarea
                          value={rule.dsl}
                          onChange={(e) => updateRuleDefDsl(rule.id, e.target.value)}
                          rows="30"
                          className="w-full px-3 py-2 border border-gray-300 rounded font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent overflow-y-auto"
                        />
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </div>

        {/* Trigger Rules Table */}
        <div className="bg-white rounded-lg shadow mb-6 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold text-gray-800">Trigger Rules</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search trigger rules..."
                value={triggerRuleFilter}
                onChange={(e) => setTriggerRuleFilter(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
         <div className="overflow-auto" style={{ maxHeight: '600px' }}>
           <table className="w-full">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Rule</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Trigger</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Order</th>
                   <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                     <input
                       type="checkbox"
                       checked={triggerRules.every(tr => tr.enabled)}
                       ref={(el) => {
                         if (el) el.indeterminate = triggerRules.some(tr => tr.enabled) && !triggerRules.every(tr => tr.enabled);
                       }}
                       onChange={toggleAllTriggerRules}
                       className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                     />
                   </th>
                </tr>
              </thead>
             <tbody>
               {filteredTriggerRules.map((tr, index) => (
                <tr key={tr.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 text-sm text-gray-900">{tr.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{getRuleName(tr.ruleId)}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{getTriggerName(tr.triggerId)}</td>
                  <td className="px-6 py-4 text-sm">
                    <input
                      type="number"
                      value={tr.order}
                      onChange={(e) => updateTriggerRuleOrder(tr.id, e.target.value)}
                      className="w-32 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <input
                      type="checkbox"
                      checked={tr.enabled}
                      onChange={(e) => updateTriggerRuleEnabled(tr.id, e.target.checked)}
                      className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

       {/* Provider Trigger Rule Overrides Table */}
       <div className="bg-white rounded-lg shadow mb-6 p-6">
         <div className="flex justify-between items-center mb-4">
           <h2 className="text-2xl font-semibold text-gray-800">Provider Trigger Rule Overrides</h2>
           <div className="flex gap-4">
             <div className="relative">
               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
               <input
                 type="text"
                 placeholder="Search overrides..."
                 value={overrideFilter}
                 onChange={(e) => setOverrideFilter(e.target.value)}
                 className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
               />
             </div>
             <button
               onClick={addOverride}
               className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
             >
               <Plus size={20} />
               Add Override
             </button>
           </div>
         </div>
         <div className="overflow-auto" style={{ maxHeight: '600px' }}>
           <table className="w-full">
             <thead className="bg-gray-50 sticky top-0">
               <tr>
                 <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ID</th>
                 <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Trigger Rule</th>
                 <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Provider</th>
                 <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Enabled</th>
                 <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Age Override</th>
                 <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Rule Order</th>
                 <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
               </tr>
             </thead>
             <tbody>
               {filteredOverrides.map((override, index) => {
                return (
                  <tr key={override.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 text-sm text-gray-900">{override.id}</td>
                    <td className="px-6 py-4 text-sm">
                      <select
                        value={override.triggerRuleId}
                        onChange={(e) => updateOverride(override.id, 'triggerRuleId', parseInt(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        {triggerRules.map(tr => (
                          <option key={tr.id} value={tr.id}>
                            {getRuleName(tr.ruleId)} - {getTriggerName(tr.triggerId)}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <select
                        value={override.providerId}
                        onChange={(e) => updateOverride(override.id, 'providerId', parseInt(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        {providers.map(p => (
                          <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-6 py-4 text-sm">
                       <input
                         type="checkbox"
                         checked={override.enabled}
                         onChange={(e) => updateOverride(override.id, 'enabled', e.target.checked)}
                         className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                       />
                     </td>
                     <td className="px-6 py-4 text-sm">
                       <input
                         type="number"
                         value={override.ageOverride}
                         onChange={(e) => updateOverride(override.id, 'ageOverride', parseInt(e.target.value) || 0)}
                         className="w-20 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                       />
                     </td>
                     <td className="px-6 py-4 text-sm">
                       <input
                         type="number"
                         value={override.ruleOrder}
                         onChange={(e) => updateOverride(override.id, 'ruleOrder', parseInt(e.target.value) || 0)}
                         className="w-32 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                       />
                     </td>
                    <td className="px-6 py-4 text-sm">
                      <button
                        onClick={() => deleteOverride(override.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
         <button
           onClick={saveAllChanges}
           className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
         >
           <Save size={20} />
           Save All Changes
         </button>
       </div>
      </div>
    </div>
   );
 }
 
 export default App;
