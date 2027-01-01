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
    
    {
        id: 16,
        course: "CHM111",
        topic: "Atomic Structure",
        difficulty: "Easy",
        question: "Which scientist discovered the electron?",
        options: {
            A: "Ernest Rutherford",
            B: "J.J. Thomson",
            C: "James Chadwick",
            D: "Niels Bohr"
        },
        answer: "B",
        explanation: "J.J. Thomson discovered the electron through cathode-ray experiments."
    },

    {
        id: 17,
        course: "CHM111",
        topic: "Atomic Structure",
        difficulty: "Difficult",
        question: "Which quantum number describes the orientation of an orbital in space?",
        options: {
            A: "Principal quantum number",
            B: "Azimuthal quantum number",
            C: "Magnetic quantum number",
            D: "Spin quantum number"
        },
        answer: "C",
        explanation: "The magnetic quantum number (mₗ) describes the spatial orientation of an orbital."
    },

    {
        id: 18,
        course: "CHM111",
        topic: "Atomic Structure",
        difficulty: "Advanced",
        question: "What is the maximum number of electrons that can occupy the third principal energy level?",
        options: {
            A: "8",
            B: "18",
            C: "32",
            D: "9"
        },
        answer: "B",
        explanation: "Maximum electrons = 2n². For n = 3, 2(3²) = 18."
    },

    {
        id: 19,
        course: "CHM111",
        topic: "Mole Concept",
        difficulty: "Easy",
        question: "What is the molar mass of carbon dioxide (CO₂)? (C = 12, O = 16)",
        options: {
            A: "28 g/mol",
            B: "32 g/mol",
            C: "44 g/mol",
            D: "48 g/mol"
        },
        answer: "C",
        explanation: "Molar mass = 12 + 2(16) = 44 g/mol."
    },

    {
        id: 20,
        course: "CHM111",
        topic: "Mole Concept",
        difficulty: "Difficult",
        question: "Calculate the number of moles in 22 g of CO₂. (Molar mass = 44 g/mol)",
        options: {
            A: "0.25 mol",
            B: "0.5 mol",
            C: "1 mol",
            D: "2 mol"
        },
        answer: "B",
        explanation: "Moles = mass/molar mass = 22/44 = 0.5 mol."
    },

    {
        id: 21,
        course: "CHM111",
        topic: "Mole Concept",
        difficulty: "Advanced",
        question: "How many atoms are present in 2 moles of helium?",
        options: {
            A: "6.02 × 10²³",
            B: "1.204 × 10²⁴",
            C: "3.01 × 10²³",
            D: "2.00 × 10²³"
        },
        answer: "B",
        explanation: "Number of atoms = 2 × 6.02 × 10²³ = 1.204 × 10²⁴ atoms."
    },

    {
        id: 22,
        course: "CHM111",
        topic: "Periodic Table",
        difficulty: "Easy",
        question: "Which group contains the noble gases?",
        options: {
            A: "Group 1",
            B: "Group 2",
            C: "Group 17",
            D: "Group 18"
        },
        answer: "D",
        explanation: "Noble gases occupy Group 18 of the modern periodic table."
    },

    {
        id: 23,
        course: "CHM111",
        topic: "Periodic Table",
        difficulty: "Difficult",
        question: "Which element has the highest electronegativity?",
        options: {
            A: "Oxygen",
            B: "Chlorine",
            C: "Fluorine",
            D: "Nitrogen"
        },
        answer: "C",
        explanation: "Fluorine is the most electronegative element."
    },

    {
        id: 24,
        course: "CHM111",
        topic: "Periodic Table",
        difficulty: "Advanced",
        question: "Which element has the electronic configuration 1s² 2s² 2p⁶ 3s¹?",
        options: {
            A: "Neon",
            B: "Magnesium",
            C: "Sodium",
            D: "Aluminium"
        },
        answer: "C",
        explanation: "The configuration contains 11 electrons, corresponding to sodium."
    },

    {
        id: 25,
        course: "CHM111",
        topic: "Atomic Structure",
        difficulty: "Easy",
        question: "Where are protons and neutrons located in an atom?",
        options: {
            A: "Electron cloud",
            B: "Nucleus",
            C: "Outer shell",
            D: "Orbitals only"
        },
        answer: "B",
        explanation: "Protons and neutrons are found in the atomic nucleus."
    },

    {
        id: 26,
        course: "CHM111",
        topic: "Atomic Structure",
        difficulty: "Difficult",
        question: "Which subatomic particle has approximately the same mass as a proton?",
        options: {
            A: "Electron",
            B: "Neutron",
            C: "Photon",
            D: "Positron"
        },
        answer: "B",
        explanation: "A neutron has approximately the same mass as a proton."
    },

    {
        id: 27,
        course: "CHM111",
        topic: "Atomic Structure",
        difficulty: "Advanced",
        question: "How many orbitals are present in a p subshell?",
        options: {
            A: "1",
            B: "3",
            C: "5",
            D: "7"
        },
        answer: "B",
        explanation: "A p subshell contains three orbitals: px, py and pz."
    },

    {
        id: 28,
        course: "CHM111",
        topic: "Mole Concept",
        difficulty: "Easy",
        question: "Which formula is used to calculate the number of moles from mass?",
        options: {
            A: "Moles = mass × molar mass",
            B: "Moles = mass / molar mass",
            C: "Moles = molar mass / mass",
            D: "Moles = volume × pressure"
        },
        answer: "B",
        explanation: "The number of moles is calculated by dividing mass by molar mass."
    },

    {
        id: 29,
        course: "CHM111",
        topic: "Mole Concept",
        difficulty: "Difficult",
        question: "What mass of NaOH is present in 2 moles? (Na = 23, O = 16, H = 1)",
        options: {
            A: "40 g",
            B: "60 g",
            C: "80 g",
            D: "100 g"
        },
        answer: "C",
        explanation: "Molar mass of NaOH = 23 + 16 + 1 = 40 g/mol. Mass = 2 × 40 = 80 g."
    },

    {
        id: 30,
        course: "CHM111",
        topic: "Mole Concept",
        difficulty: "Advanced",
        question: "How many moles are contained in 11.2 L of an ideal gas at STP, assuming a molar gas volume of 22.4 L/mol?",
        options: {
            A: "0.25 mol",
            B: "0.5 mol",
            C: "1 mol",
            D: "2 mol"
        },
        answer: "B",
        explanation: "Moles = volume/molar volume = 11.2/22.4 = 0.5 mol."
    },

    {
        id: 31,
        course: "CHM111",
        topic: "Periodic Table",
        difficulty: "Easy",
        question: "Which of these is an alkali metal?",
        options: {
            A: "Calcium",
            B: "Potassium",
            C: "Aluminium",
            D: "Chlorine"
        },
        answer: "B",
        explanation: "Potassium belongs to Group 1, the alkali metals."
    },

    {
        id: 32,
        course: "CHM111",
        topic: "Periodic Table",
        difficulty: "Difficult",
        question: "Which property generally increases down Group 1?",
        options: {
            A: "First ionization energy",
            B: "Atomic radius",
            C: "Electronegativity",
            D: "Nuclear charge decreases"
        },
        answer: "B",
        explanation: "Atomic radius generally increases down Group 1 because additional electron shells are added."
    },

    {
        id: 33,
        course: "CHM111",
        topic: "Periodic Table",
        difficulty: "Advanced",
        question: "Which oxide is generally amphoteric?",
        options: {
            A: "Na₂O",
            B: "MgO",
            C: "Al₂O₃",
            D: "CO₂"
        },
        answer: "C",
        explanation: "Aluminium oxide reacts with both acids and bases, making it amphoteric."
    },

    {
        id: 34,
        course: "CHM111",
        topic: "Atomic Structure",
        difficulty: "Difficult",
        question: "What is the maximum number of electrons that can occupy one orbital?",
        options: {
            A: "1",
            B: "2",
            C: "6",
            D: "8"
        },
        answer: "B",
        explanation: "Each orbital can hold a maximum of two electrons with opposite spins."
    },

    {
        id: 35,
        course: "CHM111",
        topic: "Atomic Structure",
        difficulty: "Advanced",
        question: "Which rule states that electrons occupy degenerate orbitals singly before pairing?",
        options: {
            A: "Pauli exclusion principle",
            B: "Aufbau principle",
            C: "Hund's rule",
            D: "Octet rule"
        },
        answer: "C",
        explanation: "Hund's rule states that electrons occupy orbitals of equal energy singly before pairing."
    }
];
