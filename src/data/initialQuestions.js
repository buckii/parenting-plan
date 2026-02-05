export const initialQuestions = [
    {
        id: 'parent_name',
        text: "What is your full legal name?",
        type: 'text',
        placeholder: "e.g., Jane Marie Doe",
        category: 'Parent Information',
        childFocus: "This information is used to legally identify you as one of the guardians responsible for the child's care.",
        required: true
    },
    {
        id: 'parent_address',
        text: "Where do you currently run your household?",
        type: 'address',
        category: 'Parent Information',
        childFocus: "Stability is key for children. Knowing where they will sleep and spend time is the first step in a safety plan.",
        required: true
    },
    {
        id: 'child_name',
        text: "What is your child's full name?",
        type: 'text',
        placeholder: "e.g., Alex Jordan Doe",
        category: 'Child Information',
        childFocus: "We focus on one child at a time to ensure their specific needs are met. You can duplicate this plan for siblings later.",
        required: true
    },
    {
        id: 'child_dob',
        text: "What is your child's date of birth?",
        type: 'date',
        category: 'Child Information',
        childFocus: "Age-appropriate schedules are critical for development. Infants need frequent contact, while teenagers need flexibility.",
        required: true
    },
    {
        id: 'decision_making',
        text: "How should major decisions (education, health, religion) be made?",
        type: 'choice',
        options: [
            { value: 'joint', label: 'Joint decision making (parents consult and agree)' },
            { value: 'sole_mother', label: 'Sole decision making to Mother' },
            { value: 'sole_father', label: 'Sole decision making to Father' },
            { value: 'allocated', label: 'Allocated (Different parents decide different topics)' }
        ],
        category: 'Legal Decision Making',
        childFocus: "Conflict between parents is damaging to children. Choose a method that minimizes conflict and ensures timely decisions.",
        disclaimer: "Joint decision making works best when parents can communicate effectively. If there is a history of domestic violence, sole decision making may be safer.",
        links: [
            { text: "Learn about Decision Making types", url: "#" }
        ]
    },
    {
        id: 'communication_method',
        text: "What is the primary way parents will communicate about the child?",
        type: 'choice',
        options: [
            { value: 'app', label: 'Parenting App (e.g., TalkingParents, OurFamilyWizard)' },
            { value: 'email', label: 'Email Only' },
            { value: 'text', label: 'Text Message' },
            { value: 'phone', label: 'Phone Calls' }
        ],
        category: 'Communication',
        childFocus: "Shielding children from adult conflict is priority #1. Written communication provides a clear record and allows parents to respond calmly.",
        recommended: 'app'
    }
];
