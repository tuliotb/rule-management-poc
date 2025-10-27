import { useState, useMemo } from 'react';
import { Plus, Trash2, Save, Search, Code, ChevronUp, ChevronDown } from 'lucide-react';
import './App.css';
import UISelector from './components/UISelector';
import Proposal1Workflow from './proposals/Proposal1Workflow';
import Proposal2Kanban from './proposals/Proposal2Kanban';
import Proposal3TreeView from './proposals/Proposal3TreeView';
import Proposal4RuleCentric from './proposals/Proposal4RuleCentric';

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
  // UI View Selection
  const [currentView, setCurrentView] = useState('original');

  // Initial data
  const [providers] = useState([
    { id: 1, name: 'Mercy Ambulance Services' },
    { id: 2, name: 'City Fire Department - EMS' },
    { id: 3, name: 'LifeLine Emergency Transport' },
    { id: 4, name: 'Regional Medical Transport' },
    { id: 5, name: 'Community Health Paramedics' },
    { id: 6, name: 'Premier Critical Care' },
    { id: 7, name: 'Mountain Rescue EMS' },
    { id: 8, name: 'Metro Emergency Response' },
    { id: 9, name: 'Advanced Life Support Inc' },
    { id: 10, name: 'County Emergency Services' },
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
          defaultConfig: '{age:21}',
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



    // Trigger Rules sorting
    const [triggerRuleSort, setTriggerRuleSort] = useState({ column: null, direction: 'asc' });

     // Trigger Rules column filters
     const [triggerRuleColumnFilters, setTriggerRuleColumnFilters] = useState({
       id: '',
       rule: '',
       trigger: '',
       order: '',
       enabled: null
     });

     // Expanded overrides state
     const [expandedOverrides, setExpandedOverrides] = useState(new Set());

     // Combined Rules View state
     const [selectedProviderId, setSelectedProviderId] = useState(providers[0]?.id || 1);
     const [showDisabledRules, setShowDisabledRules] = useState(true);
     const [combinedRulesSort, setCombinedRulesSort] = useState({ column: 'order', direction: 'asc' });
     const [combinedRulesColumnFilters, setCombinedRulesColumnFilters] = useState({
       id: '',
       rule: '',
       trigger: '',
       order: '',
       enabled: null,
       source: ''
     });
     const [expandedCombinedRules, setExpandedCombinedRules] = useState(new Set());

   // Helper functions
   const getRuleName = (ruleId) => ruleDefs.find(r => r.id === ruleId)?.rule || '';
   const getTriggerName = (triggerId) => triggers.find(t => t.id === triggerId)?.type || '';
   const getProviderName = (providerId) => providers.find(p => p.id === providerId)?.name || '';

   const getTriggerRuleFilterOptions = (column) => {
     const values = new Set();
     triggerRules.forEach(tr => {
       if (column === 'id') values.add(tr.id.toString());
       else if (column === 'rule') values.add(getRuleName(tr.ruleId));
       else if (column === 'trigger') values.add(getTriggerName(tr.triggerId));
       else if (column === 'order') values.add(tr.order.toString());
       else if (column === 'enabled') values.add(tr.enabled.toString());
     });
     return Array.from(values).sort();
   };

   const getCombinedRulesForProvider = (providerId) => {
     // Get overrides for this provider
     const providerOverrides = overrides.filter(o => o.providerId === providerId);

     // Create a map of triggerRuleId -> override for O(1) lookup
     const overrideMap = new Map(
       providerOverrides.map(o => [o.triggerRuleId, o])
     );

     // For each trigger rule, create a combined entry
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

   const getCombinedRulesFilterOptions = (column) => {
     const combinedRules = getCombinedRulesForProvider(selectedProviderId);
     const values = new Set();
     combinedRules.forEach(cr => {
       if (column === 'id') values.add(cr.triggerRuleId.toString());
       else if (column === 'rule') values.add(cr.ruleName);
       else if (column === 'trigger') values.add(cr.triggerName);
       else if (column === 'order') values.add(cr.order.toString());
       else if (column === 'enabled') values.add(cr.enabled.toString());
       else if (column === 'source') values.add(cr.isOverride ? 'Override' : 'Global');
     });
     return Array.from(values).sort();
   };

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

    const toggleOverrideExpansion = (id) => {
      setExpandedOverrides(prev => {
        const newSet = new Set(prev);
        if (newSet.has(id)) {
          newSet.delete(id);
        } else {
          newSet.add(id);
        }
        return newSet;
      });
    };

    const toggleCombinedRuleExpansion = (id) => {
      setExpandedCombinedRules(prev => {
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
    };

    const handleTriggerRuleSort = (column) => {
      setTriggerRuleSort(prev => ({
        column,
        direction: prev.column === column && prev.direction === 'asc' ? 'desc' : 'asc'
      }));
    };



    const addOverride = () => {
      const newId = Math.max(...overrides.map(o => o.id), 0) + 1;
      setOverrides([...overrides, {
        id: newId,
        triggerRuleId: triggerRules[0]?.id || 1,
        providerId: providers[0]?.id || 1,
        enabled: true,
        ruleOrder: 1000,
        defaultConfig: '{age:21}',
      }]);
    };

  const deleteOverride = (id) => {
    setOverrides(overrides.filter(o => o.id !== id));
  };

  const updateOverride = (id, field, value) => {
    setOverrides(overrides.map(o => o.id === id ? { ...o, [field]: value } : o));
  };

  const updateCombinedRule = (triggerRuleId, field, value, isOverride, overrideId) => {
    if (isOverride) {
      // Update existing override
      if (field === 'order') {
        updateOverride(overrideId, 'ruleOrder', value);
      } else {
        updateOverride(overrideId, field, value);
      }
    } else {
      // Create new override for this provider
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
      setOverrides([...overrides, newOverride]);
    }
  };

  const toggleAllCombinedRules = () => {
    const combinedRules = getCombinedRulesForProvider(selectedProviderId);
    const allEnabled = combinedRules.every(cr => cr.enabled);

    combinedRules.forEach(cr => {
      updateCombinedRule(cr.triggerRuleId, 'enabled', !allEnabled, cr.isOverride, cr.overrideId);
    });
  };

  const handleCombinedRulesSort = (column) => {
    setCombinedRulesSort(prev => ({
      column,
      direction: prev.column === column && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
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

   const filteredTriggerRules = useMemo(() => {
     let filtered = triggerRules.filter(tr => {
       const ruleName = getRuleName(tr.ruleId);
       const triggerName = getTriggerName(tr.triggerId);
       
       const matchesGlobalFilter = tr.id.toString().includes(triggerRuleFilter) ||
         ruleName.toLowerCase().includes(triggerRuleFilter.toLowerCase()) ||
         triggerName.toLowerCase().includes(triggerRuleFilter.toLowerCase()) ||
         tr.order.toString().includes(triggerRuleFilter);

       const matchesIdFilter = triggerRuleColumnFilters.id === '' || tr.id.toString().includes(triggerRuleColumnFilters.id);
       const matchesRuleFilter = triggerRuleColumnFilters.rule === '' || ruleName.toLowerCase().includes(triggerRuleColumnFilters.rule.toLowerCase());
       const matchesTriggerFilter = triggerRuleColumnFilters.trigger === '' || triggerName.toLowerCase().includes(triggerRuleColumnFilters.trigger.toLowerCase());
       const matchesOrderFilter = triggerRuleColumnFilters.order === '' || tr.order.toString().includes(triggerRuleColumnFilters.order);
       const matchesEnabledFilter = triggerRuleColumnFilters.enabled === null || tr.enabled === triggerRuleColumnFilters.enabled;

       return matchesGlobalFilter && matchesIdFilter && matchesRuleFilter && matchesTriggerFilter && matchesOrderFilter && matchesEnabledFilter;
     });

     if (triggerRuleSort.column) {
       filtered.sort((a, b) => {
         let aVal, bVal;
         
         if (triggerRuleSort.column === 'id') {
           aVal = a.id;
           bVal = b.id;
         } else if (triggerRuleSort.column === 'rule') {
           aVal = getRuleName(a.ruleId);
           bVal = getRuleName(b.ruleId);
         } else if (triggerRuleSort.column === 'trigger') {
           aVal = getTriggerName(a.triggerId);
           bVal = getTriggerName(b.triggerId);
         } else if (triggerRuleSort.column === 'order') {
           aVal = a.order;
           bVal = b.order;
         } else if (triggerRuleSort.column === 'enabled') {
           aVal = a.enabled;
           bVal = b.enabled;
         }

         if (typeof aVal === 'string') {
           aVal = aVal.toLowerCase();
           bVal = bVal.toLowerCase();
         }

         if (triggerRuleSort.direction === 'asc') {
           return aVal > bVal ? 1 : -1;
         } else {
           return aVal < bVal ? 1 : -1;
         }
       });
     }

     return filtered;
   }, [triggerRules, triggerRuleFilter, triggerRuleSort, triggerRuleColumnFilters]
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
        o.defaultConfig.toLowerCase().includes(overrideFilter.toLowerCase());
    }), [overrides, overrideFilter, triggerRules]
  );

  const filteredCombinedRules = useMemo(() => {
    let filtered = getCombinedRulesForProvider(selectedProviderId);

    // Apply show/hide disabled rules filter
    if (!showDisabledRules) {
      filtered = filtered.filter(cr => cr.enabled);
    }

    // Apply column filters
    filtered = filtered.filter(cr => {
      const matchesIdFilter = combinedRulesColumnFilters.id === '' || cr.triggerRuleId.toString().includes(combinedRulesColumnFilters.id);
      const matchesRuleFilter = combinedRulesColumnFilters.rule === '' || cr.ruleName.toLowerCase().includes(combinedRulesColumnFilters.rule.toLowerCase());
      const matchesTriggerFilter = combinedRulesColumnFilters.trigger === '' || cr.triggerName.toLowerCase().includes(combinedRulesColumnFilters.trigger.toLowerCase());
      const matchesOrderFilter = combinedRulesColumnFilters.order === '' || cr.order.toString().includes(combinedRulesColumnFilters.order);
      const matchesEnabledFilter = combinedRulesColumnFilters.enabled === null || cr.enabled === combinedRulesColumnFilters.enabled;
      const matchesSourceFilter = combinedRulesColumnFilters.source === '' || (cr.isOverride ? 'Override' : 'Global').toLowerCase().includes(combinedRulesColumnFilters.source.toLowerCase());

      return matchesIdFilter && matchesRuleFilter && matchesTriggerFilter && matchesOrderFilter && matchesEnabledFilter && matchesSourceFilter;
    });

    // Apply sorting
    if (combinedRulesSort.column) {
      filtered.sort((a, b) => {
        let aVal, bVal;

        if (combinedRulesSort.column === 'id') {
          aVal = a.triggerRuleId;
          bVal = b.triggerRuleId;
        } else if (combinedRulesSort.column === 'rule') {
          aVal = a.ruleName;
          bVal = b.ruleName;
        } else if (combinedRulesSort.column === 'trigger') {
          aVal = a.triggerName;
          bVal = b.triggerName;
        } else if (combinedRulesSort.column === 'order') {
          aVal = a.order;
          bVal = b.order;
        } else if (combinedRulesSort.column === 'enabled') {
          aVal = a.enabled;
          bVal = b.enabled;
        } else if (combinedRulesSort.column === 'source') {
          aVal = a.isOverride ? 'Override' : 'Global';
          bVal = b.isOverride ? 'Override' : 'Global';
        }

        if (typeof aVal === 'string') {
          aVal = aVal.toLowerCase();
          bVal = bVal.toLowerCase();
        }

        if (combinedRulesSort.direction === 'asc') {
          return aVal > bVal ? 1 : -1;
        } else {
          return aVal < bVal ? 1 : -1;
        }
      });
    }

    return filtered;
  }, [selectedProviderId, showDisabledRules, combinedRulesSort, combinedRulesColumnFilters, triggerRules, overrides]);

  // Prepare data object for proposals
  const dataForProposals = {
    providers,
    triggers,
    ruleDefs,
    triggerRules,
    overrides
  };

  const handleDataUpdate = (newData) => {
    setRuleDefs(newData.ruleDefs);
    setTriggerRules(newData.triggerRules);
    setOverrides(newData.overrides);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Rule Management System</h1>
        <p className="text-gray-600 mt-2">Proof of Concept - Business Demo</p>
      </div>

      {/* UI Selector */}
      <UISelector currentView={currentView} onViewChange={setCurrentView} />

      {/* Render selected view */}
      {currentView === 'workflow' && (
        <Proposal1Workflow data={dataForProposals} onUpdate={handleDataUpdate} />
      )}

      {currentView === 'kanban' && (
        <Proposal2Kanban data={dataForProposals} onUpdate={handleDataUpdate} />
      )}

      {currentView === 'tree' && (
        <Proposal3TreeView data={dataForProposals} onUpdate={handleDataUpdate} />
      )}

      {currentView === 'rulecentric' && (
        <Proposal4RuleCentric data={dataForProposals} onUpdate={handleDataUpdate} />
      )}

      {currentView === 'original' && (
        <>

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
                   <th 
                     className="px-6 py-4 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                     onClick={() => handleTriggerRuleSort('id')}
                   >
                     <div className="flex items-center gap-2">
                       ID
                       {triggerRuleSort.column === 'id' && (
                         triggerRuleSort.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                       )}
                     </div>
                   </th>
                   <th 
                     className="px-6 py-4 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                     onClick={() => handleTriggerRuleSort('rule')}
                   >
                     <div className="flex items-center gap-2">
                       Rule
                       {triggerRuleSort.column === 'rule' && (
                         triggerRuleSort.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                       )}
                     </div>
                   </th>
                   <th 
                     className="px-6 py-4 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                     onClick={() => handleTriggerRuleSort('trigger')}
                   >
                     <div className="flex items-center gap-2">
                       Trigger
                       {triggerRuleSort.column === 'trigger' && (
                         triggerRuleSort.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                       )}
                     </div>
                   </th>
                   <th 
                     className="px-6 py-4 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                     onClick={() => handleTriggerRuleSort('order')}
                   >
                     <div className="flex items-center gap-2">
                       Order
                       {triggerRuleSort.column === 'order' && (
                         triggerRuleSort.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                       )}
                     </div>
                   </th>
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
                  <tr className="bg-gray-100">
                    <th className="px-6 py-2">
                      <select
                        value={triggerRuleColumnFilters.id}
                        onChange={(e) => setTriggerRuleColumnFilters({ ...triggerRuleColumnFilters, id: e.target.value })}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">All</option>
                        {getTriggerRuleFilterOptions('id').map(val => (
                          <option key={val} value={val}>{val}</option>
                        ))}
                      </select>
                    </th>
                    <th className="px-6 py-2">
                      <select
                        value={triggerRuleColumnFilters.rule}
                        onChange={(e) => setTriggerRuleColumnFilters({ ...triggerRuleColumnFilters, rule: e.target.value })}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">All</option>
                        {getTriggerRuleFilterOptions('rule').map(val => (
                          <option key={val} value={val}>{val}</option>
                        ))}
                      </select>
                    </th>
                    <th className="px-6 py-2">
                      <select
                        value={triggerRuleColumnFilters.trigger}
                        onChange={(e) => setTriggerRuleColumnFilters({ ...triggerRuleColumnFilters, trigger: e.target.value })}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">All</option>
                        {getTriggerRuleFilterOptions('trigger').map(val => (
                          <option key={val} value={val}>{val}</option>
                        ))}
                      </select>
                    </th>
                    <th className="px-6 py-2">
                      <select
                        value={triggerRuleColumnFilters.order}
                        onChange={(e) => setTriggerRuleColumnFilters({ ...triggerRuleColumnFilters, order: e.target.value })}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">All</option>
                        {getTriggerRuleFilterOptions('order').map(val => (
                          <option key={val} value={val}>{val}</option>
                        ))}
                      </select>
                    </th>
                    <th className="px-6 py-2">
                      <select
                        value={triggerRuleColumnFilters.enabled === null ? '' : triggerRuleColumnFilters.enabled}
                        onChange={(e) => setTriggerRuleColumnFilters({ ...triggerRuleColumnFilters, enabled: e.target.value === '' ? null : e.target.value === 'true' })}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">All</option>
                        <option value="true">true</option>
                        <option value="false">false</option>
                      </select>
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
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Rule</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Trigger</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Provider</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Enabled</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOverrides.map((override, index) => {
                 return (
                   <>
                     <tr key={override.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                       <td className="px-6 py-4 text-sm text-gray-900">{override.id}</td>
                        <td className="px-6 py-4 text-sm">
                          <select
                            value={(() => {
                              const tr = triggerRules.find(t => t.id === override.triggerRuleId);
                              return tr?.ruleId || ruleDefs[0]?.id;
                            })()}
                            onChange={(e) => {
                              const ruleId = parseInt(e.target.value);
                              const tr = triggerRules.find(t => t.id === override.triggerRuleId);
                              const triggerId = tr?.triggerId || triggers[0]?.id;
                              const newTriggerRule = triggerRules.find(t => t.ruleId === ruleId && t.triggerId === triggerId);
                              if (newTriggerRule) {
                                updateOverride(override.id, 'triggerRuleId', newTriggerRule.id);
                              }
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            {ruleDefs.map(r => (
                              <option key={r.id} value={r.id}>
                                {r.rule}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <select
                            value={(() => {
                              const tr = triggerRules.find(t => t.id === override.triggerRuleId);
                              return tr?.triggerId || triggers[0]?.id;
                            })()}
                            onChange={(e) => {
                              const triggerId = parseInt(e.target.value);
                              const tr = triggerRules.find(t => t.id === override.triggerRuleId);
                              const ruleId = tr?.ruleId || ruleDefs[0]?.id;
                              const newTriggerRule = triggerRules.find(t => t.ruleId === ruleId && t.triggerId === triggerId);
                              if (newTriggerRule) {
                                updateOverride(override.id, 'triggerRuleId', newTriggerRule.id);
                              }
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            {triggers.map(t => (
                              <option key={t.id} value={t.id}>
                                {t.type}
                              </option>
                            ))}
                          </select>
                        </td>
                       <td className="px-6 py-4 text-sm" style={{ minWidth: '250px' }}>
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
                       <td className="px-6 py-4 text-sm flex justify-center">
                          <input
                            type="checkbox"
                            checked={override.enabled}
                            onChange={(e) => updateOverride(override.id, 'enabled', e.target.checked)}
                            className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                          />
                        </td>
                       <td className="px-6 py-4 text-sm">
                         <div className="flex items-center justify-center gap-2">
                           <button
                             onClick={() => toggleOverrideExpansion(override.id)}
                             className={`p-2 rounded hover:bg-gray-100 transition-colors ${
                               expandedOverrides.has(override.id) ? 'text-blue-600' : 'text-gray-600'
                             }`}
                           >
                             <Code size={20} />
                           </button>
                           <button
                             onClick={() => deleteOverride(override.id)}
                             className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                           >
                             <Trash2 size={20} />
                           </button>
                         </div>
                       </td>
                     </tr>
                     {expandedOverrides.has(override.id) && (
                       <tr key={`${override.id}-config`} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                         <td colSpan="6" className="px-6 py-4">
                           <div className="grid gap-6" style={{ gridTemplateColumns: '1fr 30%' }}>
                             <div>
                               <label className="block text-sm font-semibold text-gray-700 mb-2">
                                 Default Config
                               </label>
                               <input
                                 type="text"
                                 value={override.defaultConfig}
                                 onChange={(e) => updateOverride(override.id, 'defaultConfig', e.target.value)}
                                 className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                               />
                             </div>
                             <div>
                               <label className="block text-sm font-semibold text-gray-700 mb-2">
                                 Rule Order
                               </label>
                               <input
                                 type="number"
                                 value={override.ruleOrder}
                                 onChange={(e) => updateOverride(override.id, 'ruleOrder', parseInt(e.target.value) || 0)}
                                 className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                               />
                             </div>
                           </div>
                         </td>
                       </tr>
                     )}
                   </>
                 );
               })}
             </tbody>
          </table>
        </div>
      </div>

      {/* Combined Rules View */}
      <div className="bg-white rounded-lg shadow mb-6 p-6">
        <div className="mb-4">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Combined Rules View</h2>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <label className="text-sm font-semibold text-gray-700">Provider:</label>
              <select
                value={selectedProviderId}
                onChange={(e) => setSelectedProviderId(parseInt(e.target.value))}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {providers.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="showDisabledRules"
                  checked={showDisabledRules}
                  onChange={(e) => setShowDisabledRules(e.target.checked)}
                  className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                />
                <label htmlFor="showDisabledRules" className="text-sm text-gray-700">
                  Show disabled rules
                </label>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              Viewing rules for: <span className="font-semibold">{getProviderName(selectedProviderId)}</span>
            </div>
          </div>
        </div>
        <div className="overflow-auto" style={{ maxHeight: '600px' }}>
          <table className="w-full">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th
                  className="px-6 py-4 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleCombinedRulesSort('id')}
                >
                  <div className="flex items-center gap-2">
                    ID
                    {combinedRulesSort.column === 'id' && (
                      combinedRulesSort.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                    )}
                  </div>
                </th>
                <th
                  className="px-6 py-4 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleCombinedRulesSort('rule')}
                >
                  <div className="flex items-center gap-2">
                    Rule
                    {combinedRulesSort.column === 'rule' && (
                      combinedRulesSort.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                    )}
                  </div>
                </th>
                <th
                  className="px-6 py-4 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleCombinedRulesSort('trigger')}
                >
                  <div className="flex items-center gap-2">
                    Trigger
                    {combinedRulesSort.column === 'trigger' && (
                      combinedRulesSort.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                    )}
                  </div>
                </th>
                <th
                  className="px-6 py-4 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleCombinedRulesSort('order')}
                >
                  <div className="flex items-center gap-2">
                    Order
                    {combinedRulesSort.column === 'order' && (
                      combinedRulesSort.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                    )}
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  <input
                    type="checkbox"
                    checked={filteredCombinedRules.every(cr => cr.enabled)}
                    ref={(el) => {
                      if (el) el.indeterminate = filteredCombinedRules.some(cr => cr.enabled) && !filteredCombinedRules.every(cr => cr.enabled);
                    }}
                    onChange={toggleAllCombinedRules}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  />
                </th>
                <th
                  className="px-6 py-4 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleCombinedRulesSort('source')}
                >
                  <div className="flex items-center gap-2">
                    Source
                    {combinedRulesSort.column === 'source' && (
                      combinedRulesSort.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                    )}
                  </div>
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Actions</th>
              </tr>
              <tr className="bg-gray-100">
                <th className="px-6 py-2">
                  <select
                    value={combinedRulesColumnFilters.id}
                    onChange={(e) => setCombinedRulesColumnFilters({ ...combinedRulesColumnFilters, id: e.target.value })}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All</option>
                    {getCombinedRulesFilterOptions('id').map(val => (
                      <option key={val} value={val}>{val}</option>
                    ))}
                  </select>
                </th>
                <th className="px-6 py-2">
                  <select
                    value={combinedRulesColumnFilters.rule}
                    onChange={(e) => setCombinedRulesColumnFilters({ ...combinedRulesColumnFilters, rule: e.target.value })}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All</option>
                    {getCombinedRulesFilterOptions('rule').map(val => (
                      <option key={val} value={val}>{val}</option>
                    ))}
                  </select>
                </th>
                <th className="px-6 py-2">
                  <select
                    value={combinedRulesColumnFilters.trigger}
                    onChange={(e) => setCombinedRulesColumnFilters({ ...combinedRulesColumnFilters, trigger: e.target.value })}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All</option>
                    {getCombinedRulesFilterOptions('trigger').map(val => (
                      <option key={val} value={val}>{val}</option>
                    ))}
                  </select>
                </th>
                <th className="px-6 py-2">
                  <select
                    value={combinedRulesColumnFilters.order}
                    onChange={(e) => setCombinedRulesColumnFilters({ ...combinedRulesColumnFilters, order: e.target.value })}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All</option>
                    {getCombinedRulesFilterOptions('order').map(val => (
                      <option key={val} value={val}>{val}</option>
                    ))}
                  </select>
                </th>
                <th className="px-6 py-2">
                  <select
                    value={combinedRulesColumnFilters.enabled === null ? '' : combinedRulesColumnFilters.enabled}
                    onChange={(e) => setCombinedRulesColumnFilters({ ...combinedRulesColumnFilters, enabled: e.target.value === '' ? null : e.target.value === 'true' })}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All</option>
                    <option value="true">true</option>
                    <option value="false">false</option>
                  </select>
                </th>
                <th className="px-6 py-2">
                  <select
                    value={combinedRulesColumnFilters.source}
                    onChange={(e) => setCombinedRulesColumnFilters({ ...combinedRulesColumnFilters, source: e.target.value })}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All</option>
                    {getCombinedRulesFilterOptions('source').map(val => (
                      <option key={val} value={val}>{val}</option>
                    ))}
                  </select>
                </th>
                <th className="px-6 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {filteredCombinedRules.map((cr, index) => (
                <>
                  <tr key={cr.triggerRuleId} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 text-sm text-gray-900">{cr.triggerRuleId}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{cr.ruleName}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{cr.triggerName}</td>
                    <td className="px-6 py-4 text-sm">
                      <input
                        type="number"
                        value={cr.order}
                        onChange={(e) => updateCombinedRule(cr.triggerRuleId, 'order', parseInt(e.target.value) || 0, cr.isOverride, cr.overrideId)}
                        className="w-32 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <input
                        type="checkbox"
                        checked={cr.enabled}
                        onChange={(e) => updateCombinedRule(cr.triggerRuleId, 'enabled', e.target.checked, cr.isOverride, cr.overrideId)}
                        className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        cr.isOverride ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {cr.isOverride ? 'Override' : 'Global'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <button
                        onClick={() => toggleCombinedRuleExpansion(cr.triggerRuleId)}
                        className={`p-2 rounded hover:bg-gray-100 transition-colors ${
                          expandedCombinedRules.has(cr.triggerRuleId) ? 'text-blue-600' : 'text-gray-600'
                        }`}
                      >
                        <Code size={20} />
                      </button>
                    </td>
                  </tr>
                  {expandedCombinedRules.has(cr.triggerRuleId) && (
                    <tr key={`${cr.triggerRuleId}-config`} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td colSpan="7" className="px-6 py-4">
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Config for {cr.ruleName} - {cr.triggerName}
                        </label>
                        <textarea
                          value={cr.defaultConfig}
                          onChange={(e) => updateCombinedRule(cr.triggerRuleId, 'defaultConfig', e.target.value, cr.isOverride, cr.overrideId)}
                          rows="5"
                          className="w-full px-3 py-2 border border-gray-300 rounded font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter configuration..."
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
        </>
      )}
      </div>
    </div>
   );
 }
 
 export default App;
