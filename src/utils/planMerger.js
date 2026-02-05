/**
 * Merges two parenting plans to find agreements and conflicts.
 * 
 * @param {Object} planA - The first parent's answers (map of questionId -> value)
 * @param {Object} planB - The second parent's answers
 * @param {Array} questions - The list of question definitions
 * @returns {Object} - Result containing 'agreements', 'conflicts', and 'safetyFlags'
 */
export function mergePlans(planA, planB, questions) {
    const result = {
        agreements: [],
        conflicts: [],
        safetyFlags: [] // Special attention needed
    };

    questions.forEach(q => {
        const ansA = planA[q.id];
        const ansB = planB[q.id];

        if (!ansA && !ansB) return; // Skip if neither answered

        const comparison = {
            questionId: q.id,
            questionText: q.text,
            category: q.category,
            parentAValue: ansA,
            parentBValue: ansB
        };

        // 1. Check for Agreement
        if (isEqual(ansA, ansB)) {
            result.agreements.push(comparison);
        } else {
            // 2. Conflict Handling
            result.conflicts.push(comparison);

            // 3. Safety Check (Mock logic: if categories involve "Safety" or "Decision Making")
            if (q.category === 'Safety' || q.category === 'Legal Decision Making') {
                result.safetyFlags.push({
                    ...comparison,
                    severity: 'high',
                    message: 'Disagreement on critical safety/legal matter.'
                });
            }
        }
    });

    return result;
}

function isEqual(a, b) {
    // Simple equality for text/choice. 
    // Arrays (multi-choice) need specialized check.
    if (Array.isArray(a) && Array.isArray(b)) {
        return JSON.stringify(a.sort()) === JSON.stringify(b.sort());
    }
    return a === b;
}
