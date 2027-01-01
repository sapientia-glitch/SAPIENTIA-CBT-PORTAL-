const questionBank = [

    {
        id: 1,
        course: "CHM111",
        topic: "Atomic Structure",
        difficulty: "Easy",
        question: "Which particle carries a negative electrical charge?",
        options: {
            A: "Proton",
            B: "Neutron",
            C: "Electron",
            D: "Nucleus"
        },
        answer: "C",
        explanation: "An electron carries a negative electrical charge."
    },

    {
        id: 2,
        course: "CHM111",
        topic: "Mole Concept",
        difficulty: "Easy",
        question: "What is the SI unit of amount of substance?",
        options: {
            A: "Gram",
            B: "Mole",
            C: "Kilogram",
            D: "Litre"
        },
        answer: "B",
        explanation: "The mole is the SI unit of amount of substance."
    },

    {
        id: 3,
        course: "CHM111",
        topic: "Periodic Table",
        difficulty: "Easy",
        question: "What is the horizontal arrangement of elements in the periodic table called?",
        options: {
            A: "Group",
            B: "Family",
            C: "Period",
            D: "Block"
        },
        answer: "C",
        explanation: "Horizontal rows in the periodic table are called periods."
    }
    {
        id: 4,
        course: "CHM111",
        topic: "Atomic Structure",
        difficulty: "Easy",
        question: "Which subatomic particle has no electrical charge?",
        options: {
            A: "Proton",
            B: "Electron",
            C: "Neutron",
            D: "Positron"
        },
        answer: "C",
        explanation: "A neutron is electrically neutral."
    },
    {
        id: 5,
        course: "CHM111",
        topic: "Mole Concept",
        difficulty: "Easy",
        question: "What is the approximate value of Avogadro's constant?",
        options: {
            A: "6.02 × 10²³",
            B: "3.00 × 10⁸",
            C: "9.81",
            D: "1.60 × 10⁻¹⁹"
        },
        answer: "A",
        explanation: "Avogadro's constant is approximately 6.02 × 10²³ entities per mole."
    },
          {
        id: 6,
        course: "CHM111",
        topic: "Atomic Structure",
        difficulty: "Easy",
        question: "What determines the atomic number of an element?",
        options: {
            A: "Number of neutrons",
            B: "Number of protons",
            C: "Number of electron shells",
            D: "Mass number"
        },
        answer: "B",
        explanation: "Atomic number is the number of protons in the nucleus."
    },

    {
        id: 7,
        course: "CHM111",
        topic: "Atomic Structure",
        difficulty: "Difficult",
        question: "An atom has 17 protons and 18 neutrons. What is its mass number?",
        options: {
            A: "17",
            B: "18",
            C: "35",
            D: "36"
        },
        answer: "C",
        explanation: "Mass number = protons + neutrons = 17 + 18 = 35."
    },

    {
        id: 8,
        course: "CHM111",
        topic: "Atomic Structure",
        difficulty: "Advanced",
        question: "How many electrons are present in an Al³⁺ ion? (Atomic number of Al = 13)",
        options: {
            A: "10",
            B: "13",
            C: "16",
            D: "3"
        },
        answer: "A",
        explanation: "Aluminium loses three electrons to form Al³⁺. Therefore, 13 - 3 = 10 electrons."
    },

    {
        id: 9,
        course: "CHM111",
        topic: "Mole Concept",
        difficulty: "Easy",
        question: "How many particles are contained in one mole of a substance?",
        options: {
            A: "6.02 × 10²²",
            B: "6.02 × 10²³",
            C: "3.01 × 10²³",
            D: "1.00 × 10²³"
        },
        answer: "B",
        explanation: "One mole contains approximately 6.02 × 10²³ elementary entities."
    },

    {
        id: 10,
        course: "CHM111",
        topic: "Mole Concept",
        difficulty: "Difficult",
        question: "How many moles are present in 36 g of water? (H = 1, O = 16)",
        options: {
            A: "1 mole",
            B: "2 moles",
            C: "3 moles",
            D: "4 moles"
        },
        answer: "B",
        explanation: "Molar mass of water = 18 g/mol. Moles = 36/18 = 2 mol."
    },

    {
        id: 11,
        course: "CHM111",
        topic: "Mole Concept",
        difficulty: "Advanced",
        question: "How many molecules are present in 0.5 mole of oxygen gas?",
        options: {
            A: "6.02 × 10²³",
            B: "3.01 × 10²³",
            C: "1.20 × 10²⁴",
            D: "0.50 × 10²²"
        },
        answer: "B",
        explanation: "Number of molecules = 0.5 × 6.02 × 10²³ = 3.01 × 10²³."
    },

    {
        id: 12,
        course: "CHM111",
        topic: "Periodic Table",
        difficulty: "Easy",
        question: "What are the vertical columns in the periodic table called?",
        options: {
            A: "Periods",
            B: "Groups",
            C: "Blocks",
            D: "Series"
        },
        answer: "B",
        explanation: "The vertical columns in the periodic table are called groups."
    },

    {
        id: 13,
        course: "CHM111",
        topic: "Periodic Table",
        difficulty: "Difficult",
        question: "Which of the following elements belongs to Group 1?",
        options: {
            A: "Calcium",
            B: "Sodium",
            C: "Magnesium",
            D: "Aluminium"
        },
        answer: "B",
        explanation: "Sodium is an alkali metal in Group 1."
    },

    {
        id: 14,
        course: "CHM111",
        topic: "Periodic Table",
        difficulty: "Advanced",
        question: "Across a period from left to right, what generally happens to atomic radius?",
        options: {
            A: "It increases",
            B: "It decreases",
            C: "It remains constant",
            D: "It becomes zero"
        },
        answer: "B",
        explanation: "Atomic radius generally decreases across a period because effective nuclear attraction increases."
    },

    {
        id: 15,
        course: "CHM111",
        topic: "Atomic Structure",
        difficulty: "Difficult",
        question: "Which principle states that no two electrons in an atom can have the same set of four quantum numbers?",
        options: {
            A: "Aufbau principle",
            B: "Hund's rule",
            C: "Pauli exclusion principle",
            D: "Heisenberg uncertainty principle"
        },
        answer: "C",
        explanation: "The Pauli exclusion principle states that no two electrons in an atom can possess identical sets of four quantum numbers."
    }
        ];
