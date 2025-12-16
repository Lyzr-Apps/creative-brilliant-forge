# Lyzr Credit Calculator - Agent API Reference

## Agent System Architecture

The Lyzr Credit Calculator implements a three-agent hierarchical system orchestrated through Lyzr's agent platform.

---

## Agent IDs and Configuration

### Manager Agent: Credit Estimation Coordinator

```
Agent ID: 6941178a3cc5fbe223af93c4
Name: Credit Estimation Coordinator
Type: Manager
Model: gpt-4.1
Provider: OpenAI
```

**Invocation Pattern:**
```
Input: Problem statement (user-provided text describing the system requirements)
Sub-agents Managed:
  - 694117324f5531c6f3c6ab65 (Architecture Designer Agent)
  - 6941177d4f5531c6f3c6ab82 (Cost Calculator Agent)
Output: Comprehensive estimation report (JSON + formatted narrative)
```

**Temperature Configuration:**
- Temperature: 0.3 (Lower temperature for consistent orchestration)
- Top-p: 1 (Full probability distribution for flexible reasoning)

---

### Sub-Agent 1: Architecture Designer Agent

```
Agent ID: 694117324f5531c6f3c6ab65
Name: Architecture Designer Agent
Type: Sub-Agent
Model: gpt-4.1
Provider: OpenAI
```

**Invocation Pattern:**
```
Input: {
  "problem_statement": "string - user's system requirements",
  "context": "additional context from manager"
}

Output: {
  "problem_analysis": {
    "summary": "string",
    "complexity_level": "Low|Medium|High",
    "estimated_scope": "string"
  },
  "required_components": {
    "agents": [
      {
        "name": "string",
        "type": "Manager|SubAgent|Specialized",
        "purpose": "string",
        "trigger": "string",
        "estimated_cost_factor": "number"
      }
    ],
    "knowledge_bases": [
      {
        "name": "string",
        "purpose": "string",
        "estimated_documents": "number"
      }
    ],
    "tools": [
      {
        "name": "string",
        "type": "integration|api|database",
        "purpose": "string"
      }
    ],
    "rai_components": [
      {
        "component": "string",
        "requirement": "string"
      }
    ],
    "session_requirements": {
      "session_type": "stateful|stateless",
      "persistence_needed": "boolean",
      "memory_strategy": "string"
    }
  },
  "architecture_notes": "string"
}
```

**Temperature Configuration:**
- Temperature: 0.4 (Moderate temperature for balanced analysis)
- Top-p: 1 (Full probability distribution)

---

### Sub-Agent 2: Cost Calculator Agent

```
Agent ID: 6941177d4f5531c6f3c6ab82
Name: Cost Calculator Agent
Type: Sub-Agent
Model: gpt-4.1
Provider: OpenAI
```

**Invocation Pattern:**
```
Input: {
  "component_inventory": "JSON from Architecture Designer Agent",
  "analysis_date": "YYYY-MM-DD"
}

Output: {
  "cost_analysis": {
    "analysis_date": "YYYY-MM-DD",
    "total_estimated_monthly_cost": "string (amount)",
    "one_time_setup_cost": "string (amount)",
    "cost_projection": {
      "monthly": "string (amount)",
      "quarterly": "string (amount)",
      "annual": "string (amount)"
    }
  },
  "agent_costs": [
    {
      "agent_name": "string",
      "agent_type": "string",
      "model": "string",
      "creation_cost": "string (amount)",
      "monthly_operational_cost": "string (amount)",
      "monthly_token_budget": "number",
      "estimated_monthly_tokens": "number",
      "cost_breakdown": {
        "base_cost": "string (amount)",
        "input_token_cost": "string (amount)",
        "output_token_cost": "string (amount)",
        "total": "string (amount)"
      }
    }
  ],
  "knowledge_base_costs": [
    {
      "kb_name": "string",
      "estimated_documents": "number",
      "monthly_cost": "string (amount)",
      "storage_tier": "Small|Medium|Large"
    }
  ],
  "tool_costs": [
    {
      "tool_name": "string",
      "monthly_cost": "string (amount)",
      "estimated_api_calls": "number",
      "cost_per_call": "string (amount)"
    }
  ],
  "cost_optimization_recommendations": ["string", "string"],
  "financial_notes": "string"
}
```

**Temperature Configuration:**
- Temperature: 0.2 (Low temperature for precise financial calculations)
- Top-p: 1 (Full probability distribution)

---

## Workflow Orchestration

### Manager Agent Responsibilities

The Credit Estimation Coordinator coordinates the following workflow:

**Step 1: Input Reception**
- Receives problem statement from Calculator Screen UI
- Validates input format and content
- Logs request metadata

**Step 2: Delegation to Architecture Designer**
```python
# Pseudo-code
component_inventory = invoke_agent(
  agent_id="694117324f5531c6f3c6ab65",
  input=problem_statement,
  timeout=60  # seconds
)
```

**Step 3: Delegation to Cost Calculator**
```python
# Pseudo-code
cost_analysis = invoke_agent(
  agent_id="6941177d4f5531c6f3c6ab82",
  input=component_inventory,
  timeout=60  # seconds
)
```

**Step 4: Aggregation and Report Generation**
```python
# Pseudo-code
comprehensive_report = {
  "report_metadata": {
    "report_id": generate_uuid(),
    "generated_timestamp": iso_8601_timestamp(),
    "problem_statement": original_input,
    "estimation_type": "credit_calculator"
  },
  "executive_summary": extract_summary(component_inventory, cost_analysis),
  "architectural_design": component_inventory,
  "financial_estimation": cost_analysis,
  "implementation_roadmap": generate_roadmap(component_inventory),
  "risk_assessment": generate_risk_assessment(component_inventory),
  "next_steps": generate_next_steps(cost_analysis)
}
```

---

## Integration with Calculator UI

### Trigger Point

The manager agent is triggered when the user clicks the "Calculate Estimate" button on the Calculator Screen.

```javascript
// Frontend trigger
document.getElementById('calculateBtn').addEventListener('click', async () => {
  const problemStatement = document.getElementById('problemInput').value;

  const response = await fetch('/api/credit-calculator', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      agent_id: '6941178a3cc5fbe223af93c4',
      problem_statement: problemStatement
    })
  });

  const comprehensiveReport = await response.json();
  displayReport(comprehensiveReport);
});
```

### Expected Response Format

```json
{
  "success": true,
  "report_id": "uuid-string",
  "report": {
    "report_metadata": {...},
    "executive_summary": {...},
    "architectural_design": {...},
    "financial_estimation": {...},
    "implementation_roadmap": {...},
    "risk_assessment": {...},
    "next_steps": [...]
  },
  "processing_time_ms": 15000,
  "timestamp": "2025-12-16T10:30:00Z"
}
```

---

## Pricing Framework Reference

This framework is embedded in the Cost Calculator Agent instructions for accurate cost computation.

### Agent Creation Costs
- **Manager Agent:** $100 base + model tier cost
- **Sub-Agent:** $75 base + model tier cost
- **Specialized Agent:** $50 base + model tier cost

### Model Tier Costs (per 1M tokens)

| Model | Input | Output |
|-------|-------|--------|
| GPT-4 Turbo | $30 | $60 |
| GPT-4o | $5 | $15 |
| GPT-4o mini | $0.15 | $0.60 |
| Claude 3.5 Sonnet | $3 | $15 |
| Claude 3 Opus | $15 | $30 |

### Knowledge Base Costs

| Tier | Document Count | Monthly Cost |
|------|-----------------|--------------|
| Small | < 100 | $10 |
| Medium | 100-1000 | $25 |
| Large | 1000+ | $100 |

### Tool/Integration Costs

| Type | Cost |
|------|------|
| API Integration (base) | $5/month + usage |
| Database Connection | $10/month |
| Third-party Service | Variable |

### Monthly Usage Estimation Factors

| Usage Level | Tokens/Month |
|-------------|--------------|
| Low | 10K |
| Medium | 100K |
| High | 1M |

---

## Error Handling

### Manager Agent Error Handling

```
Input Validation Error
├─ Invalid problem statement format
├─ Missing required fields
└─ Content policy violation

Architecture Designer Error
├─ Unable to parse requirements
├─ Analysis timeout (>60s)
└─ Invalid component specification

Cost Calculator Error
├─ Invalid inventory format
├─ Pricing rule application failure
└─ Calculation timeout (>60s)

Aggregation Error
├─ Missing component inventory
├─ Missing cost analysis
└─ Report generation failure
```

All errors are caught and returned with:
```json
{
  "success": false,
  "error_type": "string",
  "error_message": "string",
  "error_phase": "string (input_validation|architecture|cost|aggregation)",
  "recovery_suggestions": ["string"]
}
```

---

## Performance Optimization

### Temperature Tuning Strategy

- **Manager (0.3):** Lower temperature ensures consistent orchestration and deterministic flow
- **Architecture Designer (0.4):** Moderate temperature balances thoroughness with consistency
- **Cost Calculator (0.2):** Lowest temperature ensures precise, deterministic financial calculations

### Token Consumption Estimates

- **Manager Agent:** ~500-1000 tokens per estimate
- **Architecture Designer:** ~2000-3000 tokens per analysis
- **Cost Calculator:** ~1000-2000 tokens per calculation
- **Total per Estimate:** ~3500-6000 tokens (approximately $0.15-0.25 at GPT-4o rates)

### Timeout Configuration

- **Architecture Designer:** 60 seconds max
- **Cost Calculator:** 60 seconds max
- **Manager Orchestration:** 180 seconds total timeout
- **UI Response Target:** < 30 seconds

---

## Testing Recommendations

### Unit Tests

1. **Architecture Designer Tests**
   - Simple single-agent system
   - Multi-agent hierarchical system
   - Complex system with many tools
   - Edge case: Minimal requirements

2. **Cost Calculator Tests**
   - Single agent cost calculation
   - Multiple agents with various models
   - Cost projection validation
   - Recommendation accuracy

3. **Manager Tests**
   - Sequential workflow execution
   - Error recovery at each phase
   - Output aggregation accuracy
   - Report generation completeness

### Integration Tests

1. **End-to-End Flow**
   - Complete problem statement through report generation
   - Verify data flow between agents
   - Validate report structure and content

2. **Error Scenarios**
   - Invalid problem statements
   - Timeout handling
   - Agent failures and recovery

### Performance Tests

1. **Response Time**
   - Target: < 30 seconds end-to-end
   - Monitor token consumption
   - Track agent initialization time

---

## Monitoring and Logging

### Key Metrics to Track

- **Request Volume:** Estimates per hour/day
- **Average Response Time:** ms per estimate
- **Error Rate:** Failed requests percentage
- **Cost Accuracy:** Variance in actual vs. estimated costs
- **Agent Usage:** Token consumption by agent
- **User Satisfaction:** Report quality ratings

### Logging Points

```
Manager Agent:
  - Request received: problem statement truncated
  - Architecture Designer invoked: timestamp
  - Cost Calculator invoked: timestamp
  - Report generated: report_id
  - Response sent: timestamp

Architecture Designer:
  - Analysis started: problem complexity
  - Agent count identified: number
  - KB requirements: number and sizes
  - Tools mapped: count
  - Analysis completed: component count

Cost Calculator:
  - Calculation started: timestamp
  - Model tier distribution: breakdown
  - Total cost: amount
  - Optimization count: number of recommendations
  - Calculation completed: timestamp
```

---

## API Versioning

**Current Version:** 1.0.0

### Version Compatibility

- Manager Agent: Always compatible with latest sub-agents
- Sub-agents: Compatible with any manager version
- Pricing Framework: Updated independently via Cost Calculator Agent instructions

### Migration Path for Future Versions

1. Create new agent versions alongside existing ones
2. Update Manager to support both versions
3. Deprecate old versions after migration period
4. Maintain backward compatibility for 2 major versions

---

**Last Updated:** 2025-12-16
**API Version:** 1.0.0
**Workflow Version:** 1.0.0
