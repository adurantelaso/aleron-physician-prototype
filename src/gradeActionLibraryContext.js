import {
  GRADE_ACTION_LIBRARY,
  GRADE_ACTION_RECORDS,
  RISK_DOMAINS,
  projectGradeTherapeuticItem,
  resolveGradeAction,
} from './gradeActionLibrary.js';

function array(value) {
  return Array.isArray(value) ? value : [];
}

function stableSlug(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function emittedItems(caseBundle) {
  return array(caseBundle?.action_map_state?.scored_items).map((sourceItem) => {
    const item = projectGradeTherapeuticItem(sourceItem);
    return {
      id: item.id ?? item.candidate_id ?? item.library_item_id ?? null,
      label: item.label ?? null,
      kind: item.kind ?? item.type ?? null,
      recommendation_eligible: item.recommendation_eligible === true,
      grade_library: item.grade_library ?? null,
      patient_value: item.grade_library_blocked === true ? null : item.patient_value ?? null,
      trace_status: item.trace_status ?? item.provenance?.trace_status ?? null,
    };
  });
}

function laneCandidates(mappedRecordIds) {
  return GRADE_ACTION_RECORDS.map((record) => ({
    id: record.id,
    name: record.name,
    domain: record.domain,
    endpoint_lane: record.endpointLane,
    catalog_state: record.catalogState,
    native_effect: {
      measure: record.nativeEffect.measure,
      estimate: record.nativeEffect.estimate,
      interval_95: {
        lower: record.nativeEffect.lower,
        upper: record.nativeEffect.upper,
      },
      contrast: record.nativeEffect.contrast,
    },
    matrix_confidence: record.matrixConfidence,
    clinical_use_prohibited: true,
    patient_disposition: mappedRecordIds.has(record.id) ? 'emitted' : 'not_evaluated',
  }));
}

function trayCandidates(mappedRecordIds) {
  return RISK_DOMAINS.flatMap((domain) => array(domain.tray).map(([name, reason, confidence]) => {
    const id = stableSlug(name);
    return {
      id,
      name,
      domain: domain.id,
      endpoint_lane: 'outside_relative_benefit_plot',
      catalog_state: confidence
        ? 'production_ready_native_effect_outside_plot'
        : 'not_production_ready',
      not_ready_or_plot_reason: reason ?? null,
      matrix_confidence: confidence ?? 'NOT_ADMITTED',
      clinical_use_prohibited: true,
      patient_disposition: mappedRecordIds.has(id) ? 'emitted' : 'not_evaluated',
    };
  }));
}

export function buildGradeActionLibraryContext(caseBundle) {
  const patientItems = emittedItems(caseBundle);
  const mappedRecordIds = new Set(array(caseBundle?.action_map_state?.scored_items)
    .map((item) => resolveGradeAction(item)?.id)
    .filter(Boolean));
  const candidates = [...laneCandidates(mappedRecordIds), ...trayCandidates(mappedRecordIds)];

  return {
    schema_version: 'aleron.grade-action-library-context.v1',
    authority: {
      library_id: GRADE_ACTION_LIBRARY.libraryId,
      display_name: GRADE_ACTION_LIBRARY.displayName,
      authority_role: GRADE_ACTION_LIBRARY.authorityRole,
      source_id: GRADE_ACTION_LIBRARY.sourceId,
      source_path: GRADE_ACTION_LIBRARY.sourcePath,
      source_sha256: GRADE_ACTION_LIBRARY.sourceSha256,
      browser_projection_path: 'apps/physician/src/gradeActionLibrary.js',
      declared_candidate_count: GRADE_ACTION_LIBRARY.declaredCandidateCount,
      declared_production_ready_count: GRADE_ACTION_LIBRARY.declaredProductionReadyCount,
      named_projection_candidate_count: candidates.length,
    },
    interpretation: {
      catalog_role: 'Sole application-facing authority for therapeutic action names, domains, endpoint lanes, readiness states, and matrix confidence.',
      patient_map_role: 'Catalog membership does not establish patient eligibility, selection, or a recommendation. Only patient_action_map.emitted_items came from this patient run.',
      absence_rule: 'A catalog candidate absent from emitted_items is not_evaluated unless an explicit patient disposition says otherwise. Never infer exclusion, contraindication, or lack of indication from absence alone.',
      mapping_rule: 'An emitted therapeutic action without a deterministic Grade record match is blocked and carries no application-facing therapeutic label or patient value.',
      value_rule: 'Native population effects and matrix confidence are not patient-specific ARR, NNT, QALY, eligibility, or treatment advice.',
    },
    comparison_semantics: {
      scope_order: [
        'requested_domain',
        'requested_endpoint_lane',
        'requested_patient_disposition',
        'requested_evidence_tier',
        'requested_metric',
      ],
      evidence_order: ['HIGH', 'MODERATE', 'LOW', 'NOT_ADMITTED'],
      metrics: {
        effect_size: {
          field: 'candidates[].native_effect',
          meaning: 'Population relative effect in its named endpoint lane, expressed as the emitted HR, RR, or other native measure.',
        },
        evidence_strength: {
          field: 'candidates[].matrix_confidence',
          meaning: 'Grade matrix confidence for translation of the named native effect.',
        },
        patient_net_value: {
          field: 'patient_action_map.emitted_items[].patient_value',
          meaning: 'Patient-specific net value such as QALY, only when emitted by an admitted mapped action.',
        },
      },
      metric_selection_rule: 'Use the field matching the comparison the physician requested. Do not substitute patient net value for native effect size or matrix confidence, and do not suppress QALY when net value or QALY is the requested comparison.',
      compound_comparison_rule: 'When the physician asks for the largest effect within the highest evidence, first retain the highest matrix_confidence stratum available in the requested scope, then compare native_effect only inside that stratum. A larger native effect from a lower-confidence stratum cannot win. If endpoint lanes differ, return lane-specific results or state that one universal winner is invalid.',
      comparability_rule: 'Compare candidates only after applying the requested domain and endpoint lane. If endpoints or native measures differ materially, report them separately or state that a single ranking is not valid.',
    },
    candidates,
    patient_action_map: {
      emitted_items: patientItems,
      per_candidate_dispositions_complete: false,
      missing_disposition_behavior: 'Say that the candidate was not evaluated in the emitted patient action map. Do not invent a reason.',
    },
  };
}

function projectArray(value) {
  return array(value).map((item) => projectGradeTherapeuticItem(item));
}

export function buildGradeSafeCaseRecord(caseBundle) {
  const safe = structuredClone(caseBundle ?? {});
  const actionMap = safe.action_map_state;
  if (actionMap && typeof actionMap === 'object' && !Array.isArray(actionMap)) {
    for (const key of ['scored_items', 'optional_actions', 'excluded_items', 'candidates', 'action_candidates']) {
      if (Array.isArray(actionMap[key])) actionMap[key] = projectArray(actionMap[key]);
    }
    const traceCandidates = actionMap.action_selection_trace?.candidates;
    if (Array.isArray(traceCandidates)) {
      actionMap.action_selection_trace.candidates = projectArray(traceCandidates);
    }
  }
  const plan = safe.clinical_plan;
  if (plan && typeof plan === 'object' && !Array.isArray(plan)) {
    if (Array.isArray(plan.recommended_next_steps)) {
      plan.recommended_next_steps = projectArray(plan.recommended_next_steps);
    }
    if (Array.isArray(plan.deferred_not_selected)) {
      plan.deferred_not_selected = projectArray(plan.deferred_not_selected);
    }
  }
  return safe;
}
