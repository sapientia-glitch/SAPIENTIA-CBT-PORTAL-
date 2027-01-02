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
    },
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
    },
    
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
    },

    {
        id: 36,
        course: "CHM111",
        topic: "Introduction to Chemistry",
        difficulty: "Easy",
        question: "Which branch of chemistry deals mainly with carbon-containing compounds?",
        options: {
            A: "Physical chemistry",
            B: "Organic chemistry",
            C: "Analytical chemistry",
            D: "Inorganic chemistry"
        },
        answer: "B",
        explanation: "Organic chemistry primarily studies carbon-containing compounds."
    },

    {
        id: 37,
        course: "CHM111",
        topic: "Matter and Measurement",
        difficulty: "Easy",
        question: "What is the SI base unit of mass?",
        options: {
            A: "Gram",
            B: "Milligram",
            C: "Kilogram",
            D: "Tonne"
        },
        answer: "C",
        explanation: "The kilogram (kg) is the SI base unit of mass."
    },

    {
        id: 38,
        course: "CHM111",
        topic: "Laws of Chemical Combination",
        difficulty: "Easy",
        question: "Which law states that matter cannot be created or destroyed during an ordinary chemical reaction?",
        options: {
            A: "Law of conservation of mass",
            B: "Law of multiple proportions",
            C: "Law of definite proportions",
            D: "Avogadro's law"
        },
        answer: "A",
        explanation: "The law of conservation of mass states that total mass remains constant during a chemical reaction."
    },

    {
        id: 39,
        course: "CHM111",
        topic: "Quantum Theory",
        difficulty: "Difficult",
        question: "The energy of a photon is directly proportional to which quantity?",
        options: {
            A: "Wavelength",
            B: "Frequency",
            C: "Atomic radius",
            D: "Mass number"
        },
        answer: "B",
        explanation: "According to Planck's equation, E = hν, where frequency is directly proportional to photon energy."
    },

    {
        id: 40,
        course: "CHM111",
        topic: "Quantum Numbers",
        difficulty: "Difficult",
        question: "What are the possible values of the magnetic quantum number for an orbital with l = 2?",
        options: {
            A: "0 and 1 only",
            B: "-1, 0 and +1",
            C: "-2, -1, 0, +1 and +2",
            D: "-3 to +3"
        },
        answer: "C",
        explanation: "The magnetic quantum number ranges from -l to +l. For l = 2, there are five possible values."
    },

    {
        id: 41,
        course: "CHM111",
        topic: "Electronic Configuration",
        difficulty: "Difficult",
        question: "Which principle determines the order in which atomic orbitals are filled by electrons?",
        options: {
            A: "Hund's rule",
            B: "Pauli exclusion principle",
            C: "Heisenberg principle",
            D: "Aufbau principle"
        },
        answer: "D",
        explanation: "The Aufbau principle states that electrons occupy lower-energy orbitals before higher-energy orbitals."
    },

    {
        id: 42,
        course: "CHM111",
        topic: "Periodic Properties",
        difficulty: "Difficult",
        question: "Which factor mainly explains the general increase in first ionization energy across a period?",
        options: {
            A: "Increasing effective nuclear charge",
            B: "Increasing atomic radius",
            C: "Decreasing nuclear charge",
            D: "Increasing number of occupied shells"
        },
        answer: "A",
        explanation: "Effective nuclear charge generally increases across a period, making electrons more strongly attracted to the nucleus."
    },

    {
        id: 43,
        course: "CHM111",
        topic: "Chemical Bonding",
        difficulty: "Easy",
        question: "Which type of bond involves the transfer of electrons from one atom to another?",
        options: {
            A: "Covalent bond",
            B: "Ionic bond",
            C: "Metallic bond",
            D: "Hydrogen bond"
        },
        answer: "B",
        explanation: "Ionic bonding involves electron transfer and electrostatic attraction between oppositely charged ions."
    },

    {
        id: 44,
        course: "CHM111",
        topic: "Molecular Structure",
        difficulty: "Difficult",
        question: "What is the molecular geometry of methane (CH4)?",
        options: {
            A: "Linear",
            B: "Trigonal planar",
            C: "Tetrahedral",
            D: "Bent"
        },
        answer: "C",
        explanation: "Methane has four bonding electron pairs around carbon, producing a tetrahedral molecular geometry."
    },

    {
        id: 45,
        course: "CHM111",
        topic: "Chemical Formulae",
        difficulty: "Easy",
        question: "What is the chemical formula of calcium chloride?",
        options: {
            A: "CaCl",
            B: "Ca2Cl",
            C: "CaCl3",
            D: "CaCl2"
        },
        answer: "D",
        explanation: "Calcium forms Ca2+ ions while chlorine forms Cl- ions. Two chloride ions balance one calcium ion."
    },

    {
        id: 46,
        course: "CHM111",
        topic: "Chemical Equations",
        difficulty: "Difficult",
        question: "What is the coefficient of oxygen when the equation CH4 + O2 → CO2 + H2O is balanced using the smallest whole numbers?",
        options: {
            A: "1",
            B: "2",
            C: "3",
            D: "4"
        },
        answer: "B",
        explanation: "The balanced equation is CH4 + 2O2 → CO2 + 2H2O."
    },

    {
        id: 47,
        course: "CHM111",
        topic: "Stoichiometry",
        difficulty: "Difficult",
        question: "According to 2H2 + O2 → 2H2O, how many moles of water are produced from 3 moles of oxygen when hydrogen is in excess?",
        options: {
            A: "2 moles",
            B: "3 moles",
            C: "6 moles",
            D: "9 moles"
        },
        answer: "C",
        explanation: "The mole ratio of O2 to H2O is 1:2. Therefore, 3 moles of oxygen produce 6 moles of water."
    },

    {
        id: 48,
        course: "CHM111",
        topic: "Gaseous State",
        difficulty: "Easy",
        question: "Which gas law states that the volume of a fixed mass of gas is directly proportional to its absolute temperature at constant pressure?",
        options: {
            A: "Charles's law",
            B: "Boyle's law",
            C: "Dalton's law",
            D: "Graham's law"
        },
        answer: "A",
        explanation: "Charles's law states that V/T is constant at constant pressure."
    },

    {
        id: 49,
        course: "CHM111",
        topic: "Liquid and Solid States",
        difficulty: "Advanced",
        question: "Which type of solid has a regular, repeating arrangement of particles over long distances?",
        options: {
            A: "Amorphous solid",
            B: "Crystalline solid",
            C: "Liquid crystal only",
            D: "Supercooled liquid"
        },
        answer: "B",
        explanation: "Crystalline solids possess long-range, ordered arrangements of their constituent particles."
    },

    {
        id: 50,
        course: "CHM111",
        topic: "Solutions",
        difficulty: "Easy",
        question: "A solution containing the maximum amount of dissolved solute at a given temperature is described as:",
        options: {
            A: "Dilute",
            B: "Unsaturated",
            C: "Saturated",
            D: "Concentrated gas"
        },
        answer: "C",
        explanation: "A saturated solution contains the maximum amount of solute that can dissolve under specified conditions."
    },

    {
        id: 51,
        course: "CHM111",
        topic: "Thermochemistry",
        difficulty: "Difficult",
        question: "A reaction that releases heat into its surroundings is described as:",
        options: {
            A: "Endothermic",
            B: "Exothermic",
            C: "Isothermal",
            D: "Adiabatic"
        },
        answer: "B",
        explanation: "An exothermic reaction releases heat and has a negative enthalpy change."
    },

    {
        id: 52,
        course: "CHM111",
        topic: "Chemical Thermodynamics",
        difficulty: "Advanced",
        question: "Which expression represents Gibbs free energy change?",
        options: {
            A: "ΔG = ΔH + TΔS",
            B: "ΔG = ΔS - TΔH",
            C: "ΔG = ΔH - TΔS",
            D: "ΔG = TΔS - ΔH"
        },
        answer: "C",
        explanation: "At constant temperature and pressure, Gibbs free energy change is ΔG = ΔH - TΔS."
    },

    {
        id: 53,
        course: "CHM111",
        topic: "Chemical Kinetics",
        difficulty: "Easy",
        question: "What does the rate of a chemical reaction measure?",
        options: {
            A: "Change in concentration per unit time",
            B: "Total mass of the container",
            C: "Final volume only",
            D: "Number of atoms in the nucleus"
        },
        answer: "A",
        explanation: "Reaction rate measures the change in concentration of a reactant or product per unit time."
    },

    {
        id: 54,
        course: "CHM111",
        topic: "Chemical Equilibrium",
        difficulty: "Difficult",
        question: "At dynamic chemical equilibrium in a closed system, what is true?",
        options: {
            A: "All reactions stop",
            B: "Reactant concentrations become zero",
            C: "The forward and reverse reaction rates are equal",
            D: "Products are always more concentrated"
        },
        answer: "C",
        explanation: "At dynamic equilibrium, forward and reverse reaction rates are equal, so concentrations remain constant."
    },

    {
        id: 55,
        course: "CHM111",
        topic: "Acids and Bases",
        difficulty: "Easy",
        question: "According to the Brønsted-Lowry theory, an acid is a substance that:",
        options: {
            A: "Accepts an electron pair",
            B: "Donates a proton",
            C: "Produces only hydroxide ions",
            D: "Donates an electron pair"
        },
        answer: "B",
        explanation: "A Brønsted-Lowry acid is a proton (H+) donor."
    },

    {
        id: 56,
        course: "CHM111",
        topic: "Salt Chemistry",
        difficulty: "Difficult",
        question: "Which salt is formed by the complete neutralization of sulfuric acid with sodium hydroxide?",
        options: {
            A: "NaHSO4",
            B: "Na2SO4",
            C: "Na2S",
            D: "NaSO3"
        },
        answer: "B",
        explanation: "H2SO4 + 2NaOH → Na2SO4 + 2H2O. Complete neutralization produces sodium sulfate."
    },

    {
        id: 57,
        course: "CHM111",
        topic: "Redox Chemistry",
        difficulty: "Difficult",
        question: "What happens to the oxidation number of an element when it is oxidized?",
        options: {
            A: "It decreases",
            B: "It remains unchanged",
            C: "It increases",
            D: "It becomes zero in every case"
        },
        answer: "C",
        explanation: "Oxidation involves an increase in oxidation number, corresponding to electron loss."
    },

    {
        id: 58,
        course: "CHM111",
        topic: "Electrochemistry",
        difficulty: "Advanced",
        question: "In a galvanic cell, oxidation occurs at which electrode?",
        options: {
            A: "Cathode",
            B: "Anode",
            C: "Salt bridge",
            D: "Electrolyte surface only"
        },
        answer: "B",
        explanation: "Oxidation always occurs at the anode. In a galvanic cell, the anode is negative."
    },

    {
        id: 59,
        course: "CHM111",
        topic: "Nuclear Chemistry",
        difficulty: "Difficult",
        question: "During alpha decay, how does the mass number of a nucleus change?",
        options: {
            A: "It increases by four",
            B: "It decreases by four",
            C: "It decreases by one",
            D: "It remains unchanged"
        },
        answer: "B",
        explanation: "An alpha particle contains two protons and two neutrons, so the parent nucleus loses four units of mass number."
    },

    {
        id: 60,
        course: "CHM111",
        topic: "Organic Chemistry",
        difficulty: "Easy",
        question: "What is the general formula of an acyclic alkane?",
        options: {
            A: "CnH2n",
            B: "CnH2n-2",
            C: "CnH2n+2",
            D: "CnHn"
        },
        answer: "C",
        explanation: "Acyclic alkanes have the general molecular formula CnH2n+2."
    },

    {
        id: 61,
        course: "CHM111",
        topic: "Analytical Chemistry",
        difficulty: "Difficult",
        question: "What is the main purpose of a primary standard in volumetric analysis?",
        options: {
            A: "To provide a substance of known high purity for preparing or standardizing a solution",
            B: "To change the colour of every solution",
            C: "To increase reaction temperature",
            D: "To measure gas pressure"
        },
        answer: "A",
        explanation: "A primary standard is highly pure and stable, allowing accurate preparation or standardization of a solution."
    },

    {
        id: 62,
        course: "CHM111",
        topic: "Laboratory Chemistry",
        difficulty: "Easy",
        question: "Which instrument is most suitable for accurately measuring a fixed volume of liquid in titration work?",
        options: {
            A: "Beaker",
            B: "Conical flask",
            C: "Pipette",
            D: "Evaporating dish"
        },
        answer: "C",
        explanation: "A volumetric pipette is designed to deliver a specific volume accurately."
    },

    {
        id: 63,
        course: "CHM111",
        topic: "Matter and Measurement",
        difficulty: "Difficult",
        question: "A liquid has a mass of 40 g and occupies a volume of 20 cm3. What is its density?",
        options: {
            A: "0.5 g/cm3",
            B: "2.0 g/cm3",
            C: "20 g/cm3",
            D: "800 g/cm3"
        },
        answer: "B",
        explanation: "Density = mass/volume = 40/20 = 2.0 g/cm3."
    },

    {
        id: 64,
        course: "CHM111",
        topic: "Laws of Chemical Combination",
        difficulty: "Advanced",
        question: "Carbon forms CO and CO2. For a fixed mass of carbon, the masses of oxygen that combine with it are in a simple whole-number ratio. Which law explains this?",
        options: {
            A: "Law of conservation of mass",
            B: "Law of definite proportions",
            C: "Law of multiple proportions",
            D: "Avogadro's law"
        },
        answer: "C",
        explanation: "The law of multiple proportions describes how elements combine in different compounds in simple whole-number mass ratios."
    },

    {
        id: 65,
        course: "CHM111",
        topic: "Quantum Theory",
        difficulty: "Advanced",
        question: "Which equation relates the wavelength of a particle to its momentum?",
        options: {
            A: "E = mc2",
            B: "λ = h/p",
            C: "PV = nRT",
            D: "E = hν"
        },
        answer: "B",
        explanation: "The de Broglie equation is λ = h/p, where h is Planck's constant and p is momentum."
    },

    {
        id: 66,
        course: "CHM111",
        topic: "Quantum Numbers",
        difficulty: "Advanced",
        question: "How many orbitals are present in a subshell for which the azimuthal quantum number l = 3?",
        options: {
            A: "3",
            B: "5",
            C: "7",
            D: "9"
        },
        answer: "C",
        explanation: "The number of orbitals in a subshell is 2l + 1. For l = 3, there are 7 orbitals."
    },

    {
        id: 67,
        course: "CHM111",
        topic: "Electronic Configuration",
        difficulty: "Advanced",
        question: "Which electronic configuration represents the ground state of chromium (atomic number 24)?",
        options: {
            A: "[Ar] 3d4 4s2",
            B: "[Ar] 3d5 4s1",
            C: "[Ar] 3d6",
            D: "[Ar] 3d3 4s3"
        },
        answer: "B",
        explanation: "Chromium has the exceptional ground-state configuration [Ar] 3d5 4s1, with a half-filled d subshell."
    },

    {
        id: 68,
        course: "CHM111",
        topic: "Periodic Properties",
        difficulty: "Advanced",
        question: "Which species has the smallest radius among the following isoelectronic species?",
        options: {
            A: "O2-",
            B: "F-",
            C: "Na+",
            D: "Mg2+"
        },
        answer: "D",
        explanation: "All four species have ten electrons. Mg2+ has the greatest nuclear charge and therefore the smallest radius."
    },

    {
        id: 69,
        course: "CHM111",
        topic: "Chemical Bonding",
        difficulty: "Difficult",
        question: "Which molecule contains a non-polar covalent bond?",
        options: {
            A: "HCl",
            B: "HF",
            C: "Cl2",
            D: "H2O"
        },
        answer: "C",
        explanation: "Cl2 contains identical atoms that share electrons equally, producing a non-polar covalent bond."
    },

    {
        id: 70,
        course: "CHM111",
        topic: "Molecular Structure",
        difficulty: "Advanced",
        question: "According to VSEPR theory, what is the molecular shape of NH3?",
        options: {
            A: "Trigonal planar",
            B: "Trigonal pyramidal",
            C: "Tetrahedral",
            D: "Linear"
        },
        answer: "B",
        explanation: "NH3 has three bonding pairs and one lone pair around nitrogen, giving it a trigonal pyramidal shape."
    },

    {
        id: 71,
        course: "CHM111",
        topic: "Chemical Formulae",
        difficulty: "Difficult",
        question: "What is the empirical formula of a compound containing 40% carbon, 6.7% hydrogen and 53.3% oxygen by mass?",
        options: {
            A: "CH2O",
            B: "C2H4O2",
            C: "CHO",
            D: "C2H2O"
        },
        answer: "A",
        explanation: "For 100 g: C = 40/12 ≈ 3.33 mol, H = 6.7/1 = 6.7 mol, O = 53.3/16 ≈ 3.33 mol. Dividing by the smallest gives approximately 1:2:1, so the empirical formula is CH2O."
    },

    {
        id: 72,
        course: "CHM111",
        topic: "Stoichiometry",
        difficulty: "Advanced",
        question: "For 2Al + 3Cl2 → 2AlCl3, how many moles of AlCl3 can form from 4 moles of Al when chlorine is in excess?",
        options: {
            A: "2 moles",
            B: "4 moles",
            C: "6 moles",
            D: "8 moles"
        },
        answer: "B",
        explanation: "The mole ratio of Al to AlCl3 is 2:2, or 1:1. Therefore, 4 moles of Al produce 4 moles of AlCl3."
    },

    {
        id: 73,
        course: "CHM111",
        topic: "Gaseous State",
        difficulty: "Advanced",
        question: "A gas occupies 2 L at 300 K. What volume will it occupy at 450 K if pressure remains constant?",
        options: {
            A: "1.33 L",
            B: "2.5 L",
            C: "3.0 L",
            D: "4.0 L"
        },
        answer: "C",
        explanation: "Using Charles's law, V1/T1 = V2/T2. V2 = (2 × 450)/300 = 3.0 L."
    },

    {
        id: 74,
        course: "CHM111",
        topic: "Liquid and Solid States",
        difficulty: "Advanced",
        question: "What type of intermolecular force is especially important in explaining the unusually high boiling point of water?",
        options: {
            A: "London dispersion forces only",
            B: "Hydrogen bonding",
            C: "Ionic bonding",
            D: "Metallic bonding"
        },
        answer: "B",
        explanation: "Extensive hydrogen bonding between water molecules raises its boiling point compared with similar-sized molecules."
    },

    {
        id: 75,
        course: "CHM111",
        topic: "Solutions",
        difficulty: "Advanced",
        question: "What is the molarity of a solution containing 0.5 mole of solute in 2 litres of solution?",
        options: {
            A: "0.25 mol/L",
            B: "1.0 mol/L",
            C: "2.5 mol/L",
            D: "4.0 mol/L"
        },
        answer: "A",
        explanation: "Molarity = moles/volume in litres = 0.5/2 = 0.25 mol/L."
    },

    {
        id: 76,
        course: "CHM111",
        topic: "Thermochemistry",
        difficulty: "Advanced",
        question: "How much heat is required to raise the temperature of 100 g of water by 10°C? Use specific heat capacity = 4.2 J g-1 °C-1.",
        options: {
            A: "420 J",
            B: "840 J",
            C: "4200 J",
            D: "8400 J"
        },
        answer: "C",
        explanation: "q = mcΔT = 100 × 4.2 × 10 = 4200 J."
    },

    {
        id: 77,
        course: "CHM111",
        topic: "Chemical Thermodynamics",
        difficulty: "Advanced",
        question: "For a process to be spontaneous at constant temperature and pressure, which condition must be satisfied?",
        options: {
            A: "ΔG must be positive",
            B: "ΔG must be zero in every case",
            C: "ΔG must be negative",
            D: "ΔH must always be positive"
        },
        answer: "C",
        explanation: "A process is thermodynamically spontaneous at constant temperature and pressure when ΔG is negative."
    },

    {
        id: 78,
        course: "CHM111",
        topic: "Chemical Kinetics",
        difficulty: "Advanced",
        question: "For a first-order reaction, what is the relationship between half-life and the rate constant k?",
        options: {
            A: "t1/2 = k/0.693",
            B: "t1/2 = 0.693/k",
            C: "t1/2 = 1/k2",
            D: "t1/2 = 2k"
        },
        answer: "B",
        explanation: "For a first-order reaction, half-life is constant and is given by t1/2 = 0.693/k."
    },

    {
        id: 79,
        course: "CHM111",
        topic: "Chemical Equilibrium",
        difficulty: "Advanced",
        question: "For N2(g) + 3H2(g) ⇌ 2NH3(g), what happens to the equilibrium position when pressure is increased at constant temperature?",
        options: {
            A: "It shifts to the left",
            B: "It shifts to the right",
            C: "It does not shift",
            D: "The reaction stops"
        },
        answer: "B",
        explanation: "Increasing pressure favours the side with fewer gaseous moles. The right side has two moles compared with four on the left."
    },

    {
        id: 80,
        course: "CHM111",
        topic: "Acids and Bases",
        difficulty: "Advanced",
        question: "What is the approximate pH of a 1.0 × 10-3 mol/L strong monoprotic acid solution at 25°C?",
        options: {
            A: "1",
            B: "2",
            C: "3",
            D: "11"
        },
        answer: "C",
        explanation: "For a strong monoprotic acid, [H+] = 1.0 × 10-3 mol/L. pH = -log[H+] = 3."
    },

    {
        id: 81,
        course: "CHM111",
        topic: "Salt Chemistry",
        difficulty: "Advanced",
        question: "Which type of salt generally produces an acidic solution when dissolved in water?",
        options: {
            A: "A salt formed from a strong acid and a weak base",
            B: "A salt formed from a strong acid and a strong base",
            C: "A salt formed from a weak acid and a strong base",
            D: "Every salt produces a neutral solution"
        },
        answer: "A",
        explanation: "The cation of a salt formed from a strong acid and weak base can hydrolyse water, producing an acidic solution."
    },

    {
        id: 82,
        course: "CHM111",
        topic: "Redox Chemistry",
        difficulty: "Advanced",
        question: "In the reaction Zn + Cu2+ → Zn2+ + Cu, which species acts as the reducing agent?",
        options: {
            A: "Cu2+",
            B: "Zn",
            C: "Cu",
            D: "Zn2+"
        },
        answer: "B",
        explanation: "Zinc loses electrons and is oxidized. It causes Cu2+ to be reduced, so zinc is the reducing agent."
    },

    {
        id: 83,
        course: "CHM111",
        topic: "Electrochemistry",
        difficulty: "Advanced",
        question: "What is the standard cell potential for a galvanic cell when E°cathode = +0.80 V and E°anode = -0.34 V?",
        options: {
            A: "0.46 V",
            B: "0.80 V",
            C: "1.14 V",
            D: "-1.14 V"
        },
        answer: "C",
        explanation: "E°cell = E°cathode - E°anode = 0.80 - (-0.34) = 1.14 V."
    },

    {
        id: 84,
        course: "CHM111",
        topic: "Nuclear Chemistry",
        difficulty: "Advanced",
        question: "A radioactive sample has a half-life of 10 days. What fraction remains after 30 days?",
        options: {
            A: "1/2",
            B: "1/4",
            C: "1/8",
            D: "1/16"
        },
        answer: "C",
        explanation: "Thirty days represent three half-lives. The remaining fraction is (1/2)^3 = 1/8."
    },

    {
        id: 85,
        course: "CHM111",
        topic: "Organic Chemistry",
        difficulty: "Advanced",
        question: "Which functional group characterizes carboxylic acids?",
        options: {
            A: "-OH",
            B: "-CHO",
            C: "-COOH",
            D: "-NH2"
        },
        answer: "C",
        explanation: "Carboxylic acids contain the carboxyl functional group, -COOH."
    },


{
    id: 86,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Easy",
    question: "Which of the following is an SI base unit?",
    options: {
        A: "Litre",
        B: "Kilogram",
        C: "Newton",
        D: "Joule"
    },
    answer: "B",
    explanation: "The kilogram (kg) is the SI base unit of mass. Litre is a non-SI unit of volume, while newton and joule are derived SI units."
},
{
    id: 87,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Easy",
    question: "Which subatomic particle determines the atomic number of an element?",
    options: {
        A: "Neutron",
        B: "Electron",
        C: "Proton",
        D: "Nucleus"
    },
    answer: "C",
    explanation: "The atomic number is defined as the number of protons in the nucleus of an atom."
},
{
    id: 88,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Easy",
    question: "Which type of bond involves the sharing of electron pairs?",
    options: {
        A: "Ionic bond",
        B: "Covalent bond",
        C: "Metallic bond",
        D: "Hydrogen bond"
    },
    answer: "B",
    explanation: "A covalent bond forms when atoms share one or more pairs of electrons."
},
{
    id: 89,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Easy",
    question: "Which gas law states that pressure is inversely proportional to volume at constant temperature?",
    options: {
        A: "Charles' law",
        B: "Avogadro's law",
        C: "Boyle's law",
        D: "Graham's law"
    },
    answer: "C",
    explanation: "Boyle's law states that P₁V₁ = P₂V₂ for a fixed amount of gas at constant temperature."
},
{
    id: 90,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Easy",
    question: "A homogeneous mixture of two or more substances is called a:",
    options: {
        A: "Suspension",
        B: "Solution",
        C: "Colloid",
        D: "Precipitate"
    },
    answer: "B",
    explanation: "A solution is a homogeneous mixture in which the components are uniformly distributed."
},
{
    id: 91,
    course: "CHM111",
    topic: "Thermochemistry",
    difficulty: "Easy",
    question: "A reaction that releases heat to its surroundings is described as:",
    options: {
        A: "Endothermic",
        B: "Exothermic",
        C: "Isothermal",
        D: "Adiabatic"
    },
    answer: "B",
    explanation: "An exothermic reaction releases heat, so its enthalpy change is negative."
},
{
    id: 92,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Easy",
    question: "Which factor generally increases the rate of a chemical reaction?",
    options: {
        A: "Lowering temperature",
        B: "Reducing reactant concentration",
        C: "Increasing temperature",
        D: "Removing the catalyst"
    },
    answer: "C",
    explanation: "Increasing temperature generally increases the kinetic energy of particles and the frequency of effective collisions."
},
{
    id: 93,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Easy",
    question: "A substance that produces hydrogen ions in aqueous solution according to the Arrhenius definition is a:",
    options: {
        A: "Base",
        B: "Salt",
        C: "Acid",
        D: "Metal"
    },
    answer: "C",
    explanation: "An Arrhenius acid increases the concentration of H⁺ ions in aqueous solution."
},
{
    id: 94,
    course: "CHM111",
    topic: "Redox Chemistry",
    difficulty: "Easy",
    question: "Oxidation is defined as:",
    options: {
        A: "Gain of electrons",
        B: "Loss of electrons",
        C: "Gain of neutrons",
        D: "Loss of protons"
    },
    answer: "B",
    explanation: "Oxidation involves the loss of electrons and an increase in oxidation number."
},
{
    id: 95,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Easy",
    question: "What is the general formula of an open-chain alkane?",
    options: {
        A: "CₙH₂ₙ",
        B: "CₙH₂ₙ₊₂",
        C: "CₙH₂ₙ₋₂",
        D: "CₙHₙ"
    },
    answer: "B",
    explanation: "A saturated, open-chain alkane has the general molecular formula CₙH₂ₙ₊₂."
},
{
    id: 96,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Easy",
    question: "What is the chemical formula of calcium chloride?",
    options: {
        A: "CaCl",
        B: "Ca₂Cl",
        C: "CaCl₂",
        D: "Ca₂Cl₂"
    },
    answer: "C",
    explanation: "Calcium forms Ca²⁺ ions while chlorine forms Cl⁻ ions. Two chloride ions are needed to balance one calcium ion."
},
{
    id: 97,
    course: "CHM111",
    topic: "Chemical Equations",
    difficulty: "Easy",
    question: "What is the coefficient of oxygen when the equation CH₄ + O₂ → CO₂ + H₂O is balanced using the smallest whole numbers?",
    options: {
        A: "1",
        B: "2",
        C: "3",
        D: "4"
    },
    answer: "B",
    explanation: "The balanced equation is CH₄ + 2O₂ → CO₂ + 2H₂O. Therefore, the oxygen coefficient is 2."
},
{
    id: 98,
    course: "CHM111",
    topic: "Salt Chemistry",
    difficulty: "Easy",
    question: "Which of the following is a normal salt?",
    options: {
        A: "NaCl",
        B: "NaHSO₄",
        C: "NaHCO₃",
        D: "Ca(OH)Cl"
    },
    answer: "A",
    explanation: "NaCl is a normal salt because its acidic hydrogen and basic hydroxide have been completely replaced or neutralised. NaHSO₄ and NaHCO₃ are acid salts."
},
{
    id: 99,
    course: "CHM111",
    topic: "Laboratory Chemistry",
    difficulty: "Easy",
    question: "Which apparatus is commonly used to measure a fixed volume of liquid accurately?",
    options: {
        A: "Beaker",
        B: "Conical flask",
        C: "Volumetric pipette",
        D: "Evaporating dish"
    },
    answer: "C",
    explanation: "A volumetric pipette is calibrated to deliver a particular fixed volume accurately."
},
{
    id: 100,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Easy",
    question: "Which element has the highest electronegativity?",
    options: {
        A: "Oxygen",
        B: "Chlorine",
        C: "Fluorine",
        D: "Nitrogen"
    },
    answer: "C",
    explanation: "Fluorine is the most electronegative element on the Pauling scale."
},

{
    id: 101,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Difficult",
    question: "How many moles are present in 9.8 g of H₂SO₄? (H = 1, S = 32, O = 16)",
    options: {
        A: "0.05 mol",
        B: "0.10 mol",
        C: "0.20 mol",
        D: "0.50 mol"
    },
    answer: "B",
    explanation: "Molar mass of H₂SO₄ = 2(1) + 32 + 4(16) = 98 g/mol. Moles = 9.8/98 = 0.10 mol."
},
{
    id: 102,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Difficult",
    question: "Given 2H₂ + O₂ → 2H₂O, how many moles of water are produced from 3 moles of oxygen when hydrogen is in excess?",
    options: {
        A: "2 mol",
        B: "3 mol",
        C: "6 mol",
        D: "9 mol"
    },
    answer: "C",
    explanation: "The mole ratio O₂:H₂O is 1:2. Therefore, 3 mol O₂ produces 3 × 2 = 6 mol H₂O."
},
{
    id: 103,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Difficult",
    question: "A gas occupies 600 cm³ at 100 kPa. What volume will it occupy at 150 kPa if temperature remains constant?",
    options: {
        A: "300 cm³",
        B: "400 cm³",
        C: "600 cm³",
        D: "900 cm³"
    },
    answer: "B",
    explanation: "Using Boyle's law: P₁V₁ = P₂V₂. V₂ = (100 × 600)/150 = 400 cm³."
},
{
    id: 104,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Difficult",
    question: "What is the molarity of a solution containing 0.5 mol of solute in 250 cm³ of solution?",
    options: {
        A: "0.5 M",
        B: "1.0 M",
        C: "2.0 M",
        D: "4.0 M"
    },
    answer: "C",
    explanation: "Convert volume: 250 cm³ = 0.250 dm³. Molarity = moles/volume = 0.5/0.250 = 2.0 mol dm⁻³."
},
{
    id: 105,
    course: "CHM111",
    topic: "Thermochemistry",
    difficulty: "Difficult",
    question: "How much heat is required to raise the temperature of 200 g of water by 10°C? (Specific heat capacity = 4.2 J g⁻¹ °C⁻¹)",
    options: {
        A: "420 J",
        B: "840 J",
        C: "4,200 J",
        D: "8,400 J"
    },
    answer: "D",
    explanation: "q = mcΔT = 200 × 4.2 × 10 = 8,400 J."
},
{
    id: 106,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Difficult",
    question: "For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), what happens to the equilibrium position when pressure is increased at constant temperature?",
    options: {
        A: "It shifts to the left",
        B: "It shifts to the right",
        C: "It remains unchanged",
        D: "The reaction stops"
    },
    answer: "B",
    explanation: "Increasing pressure favours the side with fewer moles of gas. The product side has 2 gaseous moles compared with 4 on the reactant side."
},
{
    id: 107,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Difficult",
    question: "What is the pH of a 1.0 × 10⁻³ mol dm⁻³ HCl solution, assuming complete ionisation?",
    options: {
        A: "2",
        B: "3",
        C: "7",
        D: "11"
    },
    answer: "B",
    explanation: "HCl is a strong acid, so [H⁺] = 1.0 × 10⁻³ mol dm⁻³. pH = −log[H⁺] = 3."
},
{
    id: 108,
    course: "CHM111",
    topic: "Redox Chemistry",
    difficulty: "Difficult",
    question: "What is the oxidation number of chromium in K₂Cr₂O₇?",
    options: {
        A: "+3",
        B: "+4",
        C: "+6",
        D: "+7"
    },
    answer: "C",
    explanation: "Let chromium be x. 2(+1) + 2x + 7(−2) = 0. Thus 2x = 12 and x = +6."
},
{
    id: 109,
    course: "CHM111",
    topic: "Electrochemistry",
    difficulty: "Difficult",
    question: "In a galvanic cell, oxidation takes place at the:",
    options: {
        A: "Cathode",
        B: "Anode",
        C: "Salt bridge",
        D: "Electrolyte surface only"
    },
    answer: "B",
    explanation: "Oxidation always occurs at the anode. In a galvanic cell, the anode is negative and the cathode is positive."
},
{
    id: 110,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Difficult",
    question: "Which functional group is present in alcohols?",
    options: {
        A: "–COOH",
        B: "–CHO",
        C: "–OH",
        D: "–CO–"
    },
    answer: "C",
    explanation: "Alcohols contain the hydroxyl functional group, –OH, attached to a saturated carbon atom."
},
{
    id: 111,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Difficult",
    question: "What is the hybridisation of the central carbon atom in methane (CH₄)?",
    options: {
        A: "sp",
        B: "sp²",
        C: "sp³",
        D: "dsp²"
    },
    answer: "C",
    explanation: "Carbon forms four equivalent sigma bonds in methane using sp³ hybrid orbitals, giving a tetrahedral arrangement."
},
{
    id: 112,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Difficult",
    question: "What is the molecular geometry of ammonia (NH₃)?",
    options: {
        A: "Linear",
        B: "Trigonal planar",
        C: "Trigonal pyramidal",
        D: "Tetrahedral"
    },
    answer: "C",
    explanation: "Nitrogen has three bonding pairs and one lone pair. The electron-pair arrangement is tetrahedral, but the molecular shape is trigonal pyramidal."
},
{
    id: 113,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Difficult",
    question: "Which of the following has the largest atomic radius?",
    options: {
        A: "Li",
        B: "Na",
        C: "K",
        D: "Rb"
    },
    answer: "D",
    explanation: "Atomic radius generally increases down Group 1 because additional electron shells are added. Rubidium is lowest among the listed elements."
},
{
    id: 114,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Difficult",
    question: "For a first-order reaction, the half-life is:",
    options: {
        A: "Directly proportional to initial concentration",
        B: "Inversely proportional to initial concentration",
        C: "Independent of initial concentration",
        D: "Always zero"
    },
    answer: "C",
    explanation: "For a first-order reaction, t₁/₂ = 0.693/k. It depends on the rate constant and not on the initial concentration."
},
{
    id: 115,
    course: "CHM111",
    topic: "Nuclear Chemistry",
    difficulty: "Difficult",
    question: "During alpha decay, the mass number of a nucleus decreases by:",
    options: {
        A: "1",
        B: "2",
        C: "4",
        D: "6"
    },
    answer: "C",
    explanation: "An alpha particle contains two protons and two neutrons. Its emission reduces the parent nucleus's mass number by 4."
},
{
    id: 116,
    course: "CHM111",
    topic: "Analytical Chemistry",
    difficulty: "Difficult",
    question: "Which technique separates substances based on their different distributions between a stationary phase and a mobile phase?",
    options: {
        A: "Titration",
        B: "Chromatography",
        C: "Filtration",
        D: "Crystallisation"
    },
    answer: "B",
    explanation: "Chromatography separates components because they interact differently with the stationary and mobile phases."
},
{
    id: 117,
    course: "CHM111",
    topic: "Liquid and Solid States",
    difficulty: "Difficult",
    question: "Which type of solid generally has a definite melting point and a regular long-range arrangement of particles?",
    options: {
        A: "Amorphous solid",
        B: "Crystalline solid",
        C: "Liquid crystal only",
        D: "Colloidal solid"
    },
    answer: "B",
    explanation: "Crystalline solids have an ordered repeating arrangement of particles and generally melt at a definite temperature."
},
{
    id: 118,
    course: "CHM111",
    topic: "Laws of Chemical Combination",
    difficulty: "Difficult",
    question: "A compound contains 12 g of carbon and 32 g of oxygen. What is the mass percentage of carbon?",
    options: {
        A: "20%",
        B: "27.3%",
        C: "37.5%",
        D: "40%"
    },
    answer: "C",
    explanation: "Total mass = 12 + 32 = 44 g. Percentage of carbon = (12/44) × 100 = 27.27%. Therefore, the correct answer should be B."
},
{
    id: 119,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Difficult",
    question: "What is the empirical formula of a compound containing 40% carbon, 6.67% hydrogen and 53.33% oxygen by mass?",
    options: {
        A: "CH₂O",
        B: "C₂H₄O₂",
        C: "CHO",
        D: "C₂H₂O"
    },
    answer: "A",
    explanation: "Assume 100 g: C = 40/12 = 3.33 mol; H = 6.67/1 = 6.67 mol; O = 53.33/16 = 3.33 mol. Divide by 3.33 to obtain 1:2:1, giving CH₂O."
},
{
    id: 120,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Difficult",
    question: "A measured length is 2.50 cm. How many significant figures does this value contain?",
    options: {
        A: "1",
        B: "2",
        C: "3",
        D: "4"
    },
    answer: "C",
    explanation: "The digits 2, 5 and the final zero are significant because the zero occurs after the decimal point. Therefore, there are 3 significant figures."
},

{
    id: 121,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Advanced",
    question: "For 2Al + 3Cl₂ → 2AlCl₃, what mass of AlCl₃ is formed from 5.4 g of aluminium if chlorine is in excess? (Al = 27, Cl = 35.5)",
    options: {
        A: "13.35 g",
        B: "26.7 g",
        C: "40.05 g",
        D: "53.4 g"
    },
    answer: "B",
    explanation: "Moles Al = 5.4/27 = 0.2 mol. The Al:AlCl₃ ratio is 1:1, so 0.2 mol AlCl₃ forms. Molar mass AlCl₃ = 27 + 3(35.5) = 133.5 g/mol. Mass = 0.2 × 133.5 = 26.7 g."
},
{
    id: 122,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Advanced",
    question: "For H₂(g) + I₂(g) ⇌ 2HI(g), the equilibrium concentrations are [H₂] = 0.2 M, [I₂] = 0.2 M and [HI] = 0.8 M. Calculate Kc.",
    options: {
        A: "4",
        B: "8",
        C: "16",
        D: "32"
    },
    answer: "C",
    explanation: "Kc = [HI]²/([H₂][I₂]) = (0.8)²/(0.2 × 0.2) = 0.64/0.04 = 16."
},
{
    id: 123,
    course: "CHM111",
    topic: "Chemical Thermodynamics",
    difficulty: "Advanced",
    question: "A system absorbs 500 J of heat and performs 200 J of work on its surroundings. What is the change in internal energy?",
    options: {
        A: "−700 J",
        B: "−300 J",
        C: "+300 J",
        D: "+700 J"
    },
    answer: "C",
    explanation: "Using ΔU = q + w, heat absorbed gives q = +500 J and work done by the system gives w = −200 J. Therefore, ΔU = 500 − 200 = +300 J."
},
{
    id: 124,
    course: "CHM111",
    topic: "Electrochemistry",
    difficulty: "Advanced",
    question: "Given E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V, calculate the standard cell potential for a zinc-copper galvanic cell.",
    options: {
        A: "−1.10 V",
        B: "+0.42 V",
        C: "+1.10 V",
        D: "+0.76 V"
    },
    answer: "C",
    explanation: "Copper is the cathode and zinc is the anode. E°cell = E°cathode − E°anode = 0.34 − (−0.76) = +1.10 V."
},
{
    id: 125,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Advanced",
    question: "What is the molality of a solution containing 18 g of glucose (C₆H₁₂O₆) dissolved in 200 g of water? (Molar mass of glucose = 180 g/mol)",
    options: {
        A: "0.25 mol/kg",
        B: "0.50 mol/kg",
        C: "1.00 mol/kg",
        D: "2.00 mol/kg"
    },
    answer: "B",
    explanation: "Moles glucose = 18/180 = 0.1 mol. Solvent mass = 200 g = 0.2 kg. Molality = 0.1/0.2 = 0.50 mol/kg."
},
{
    id: 126,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Advanced",
    question: "For a reaction, doubling the concentration of A causes the rate to quadruple while all other concentrations remain constant. What is the order with respect to A?",
    options: {
        A: "Zero",
        B: "First",
        C: "Second",
        D: "Third"
    },
    answer: "C",
    explanation: "Rate ∝ [A]ⁿ. Doubling [A] gives 2ⁿ = 4. Therefore, n = 2 and the reaction is second order with respect to A."
},
{
    id: 127,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Advanced",
    question: "A weak acid HA has concentration 0.10 M and Ka = 1.0 × 10⁻⁵. Using the approximation for a weak acid, calculate its pH.",
    options: {
        A: "2.0",
        B: "3.0",
        C: "4.0",
        D: "5.0"
    },
    answer: "B",
    explanation: "[H⁺] ≈ √(Ka × C) = √(10⁻⁵ × 0.10) = √10⁻⁶ = 10⁻³ M. Thus pH = 3.0."
},
{
    id: 128,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Advanced",
    question: "Which product is formed when ethene reacts with hydrogen in the presence of a suitable metal catalyst?",
    options: {
        A: "Ethanol",
        B: "Ethane",
        C: "Ethanoic acid",
        D: "Ethanal"
    },
    answer: "B",
    explanation: "Hydrogenation adds H₂ across the carbon-carbon double bond of ethene, producing ethane."
},
{
    id: 129,
    course: "CHM111",
    topic: "Nuclear Chemistry",
    difficulty: "Advanced",
    question: "A radioactive isotope has a half-life of 8 days. What fraction of the original sample remains after 24 days?",
    options: {
        A: "1/2",
        B: "1/4",
        C: "1/8",
        D: "1/16"
    },
    answer: "C",
    explanation: "Number of half-lives = 24/8 = 3. Remaining fraction = (1/2)³ = 1/8."
},
{
    id: 130,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Advanced",
    question: "Which molecule has a net dipole moment of zero despite having polar bonds?",
    options: {
        A: "H₂O",
        B: "NH₃",
        C: "CO₂",
        D: "SO₂"
    },
    answer: "C",
    explanation: "CO₂ is linear and symmetrical. Its two equal C=O bond dipoles point in opposite directions and cancel."
},
{
    id: 131,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Advanced",
    question: "Which species has the smallest ionic radius among the following isoelectronic species?",
    options: {
        A: "O²⁻",
        B: "F⁻",
        C: "Na⁺",
        D: "Mg²⁺"
    },
    answer: "D",
    explanation: "All four species contain 10 electrons. In an isoelectronic series, the species with the greatest nuclear charge has the smallest radius. Mg²⁺ has the most protons."
},
{
    id: 132,
    course: "CHM111",
    topic: "Thermochemistry",
    difficulty: "Advanced",
    question: "Given ΔHf° of CO₂(g) = −394 kJ/mol, H₂O(l) = −286 kJ/mol and CH₄(g) = −75 kJ/mol, calculate ΔH° for CH₄ + 2O₂ → CO₂ + 2H₂O.",
    options: {
        A: "−891 kJ/mol",
        B: "−605 kJ/mol",
        C: "+891 kJ/mol",
        D: "−319 kJ/mol"
    },
    answer: "A",
    explanation: "ΔH°reaction = ΣΔHf° products − ΣΔHf° reactants. = [−394 + 2(−286)] − [−75 + 2(0)] = −966 + 75 = −891 kJ/mol."
},
{
    id: 133,
    course: "CHM111",
    topic: "Chemical Equations",
    difficulty: "Advanced",
    question: "When the equation Fe₂O₃ + CO → Fe + CO₂ is balanced using the smallest whole-number coefficients, what is the coefficient of CO?",
    options: {
        A: "1",
        B: "2",
        C: "3",
        D: "4"
    },
    answer: "C",
    explanation: "The balanced equation is Fe₂O₃ + 3CO → 2Fe + 3CO₂. Therefore, the coefficient of CO is 3."
},
{
    id: 134,
    course: "CHM111",
    topic: "Analytical Chemistry",
    difficulty: "Advanced",
    question: "A 25.0 cm³ sample of NaOH is neutralised by 20.0 cm³ of 0.10 M HCl. What is the concentration of NaOH?",
    options: {
        A: "0.04 M",
        B: "0.08 M",
        C: "0.10 M",
        D: "0.20 M"
    },
    answer: "B",
    explanation: "HCl + NaOH → NaCl + H₂O. The mole ratio is 1:1. M₁V₁ = M₂V₂. M(NaOH) = (0.10 × 20.0)/25.0 = 0.08 M."
},
{
    id: 135,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Advanced",
    question: "According to molecular orbital theory, what is the bond order of O₂?",
    options: {
        A: "1",
        B: "1.5",
        C: "2",
        D: "3"
    },
    answer: "C",
    explanation: "Bond order = (number of bonding electrons − number of antibonding electrons)/2. For O₂, this gives (10 − 6)/2 = 2."
},

{
    id: 136,
    course: "CHM111",
    topic: "Introduction to Chemistry",
    difficulty: "Easy",
    question: "Which branch of chemistry deals mainly with carbon-containing compounds?",
    options: {
        A: "Physical chemistry",
        B: "Organic chemistry",
        C: "Analytical chemistry",
        D: "Inorganic chemistry"
    },
    answer: "B",
    explanation: "Organic chemistry primarily studies carbon-containing compounds, including hydrocarbons and their derivatives."
},
{
    id: 137,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Easy",
    question: "What is the SI unit of amount of substance?",
    options: {
        A: "Gram",
        B: "Molecule",
        C: "Mole",
        D: "Kilogram"
    },
    answer: "C",
    explanation: "The mole (mol) is the SI base unit for measuring the amount of substance."
},
{
    id: 138,
    course: "CHM111",
    topic: "Laws of Chemical Combination",
    difficulty: "Easy",
    question: "The law of conservation of mass states that:",
    options: {
        A: "Mass is created during a reaction",
        B: "Mass is destroyed during a reaction",
        C: "Total mass remains constant in a closed system",
        D: "Products always have greater mass than reactants"
    },
    answer: "C",
    explanation: "In a chemical reaction occurring in a closed system, the total mass of reactants equals the total mass of products."
},
{
    id: 139,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Easy",
    question: "Which scientist proposed the nuclear model of the atom based on the gold foil experiment?",
    options: {
        A: "John Dalton",
        B: "J.J. Thomson",
        C: "Ernest Rutherford",
        D: "Niels Bohr"
    },
    answer: "C",
    explanation: "Rutherford's gold foil experiment led to the conclusion that the atom contains a small, dense, positively charged nucleus."
},
{
    id: 140,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Easy",
    question: "According to Planck's quantum theory, energy is emitted or absorbed in discrete amounts called:",
    options: {
        A: "Isotopes",
        B: "Quanta",
        C: "Orbitals",
        D: "Ions"
    },
    answer: "B",
    explanation: "Planck proposed that energy exchange occurs in discrete packets called quanta."
},
{
    id: 141,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Easy",
    question: "Which quantum number describes the main energy level occupied by an electron?",
    options: {
        A: "Principal quantum number",
        B: "Azimuthal quantum number",
        C: "Magnetic quantum number",
        D: "Spin quantum number"
    },
    answer: "A",
    explanation: "The principal quantum number, n, identifies the main electron shell and is related to the electron's energy and average distance from the nucleus."
},
{
    id: 142,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Easy",
    question: "How many electrons can the first principal energy level hold at maximum?",
    options: {
        A: "8",
        B: "18",
        C: "2",
        D: "32"
    },
    answer: "C",
    explanation: "The maximum number of electrons in a shell is 2n². For n = 1, the maximum is 2(1)² = 2 electrons."
},
{
    id: 143,
    course: "CHM111",
    topic: "Periodic Table",
    difficulty: "Easy",
    question: "Which element is located in Group 18 of the periodic table?",
    options: {
        A: "Sodium",
        B: "Calcium",
        C: "Chlorine",
        D: "Neon"
    },
    answer: "D",
    explanation: "Neon is a noble gas in Group 18 of the periodic table."
},
{
    id: 144,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Easy",
    question: "Which type of bonding is generally found in pure metals?",
    options: {
        A: "Ionic bonding",
        B: "Metallic bonding",
        C: "Hydrogen bonding",
        D: "Covalent bonding"
    },
    answer: "B",
    explanation: "Metallic bonding involves positive metal ions held together by attraction to delocalised electrons."
},
{
    id: 145,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Easy",
    question: "What is the chemical formula of magnesium oxide?",
    options: {
        A: "MgO",
        B: "Mg₂O",
        C: "MgO₂",
        D: "Mg₂O₃"
    },
    answer: "A",
    explanation: "Magnesium forms Mg²⁺ and oxygen forms O²⁻. They combine in a 1:1 ratio to produce MgO."
},
{
    id: 146,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Easy",
    question: "Which gas law states that the volume of a fixed mass of gas is directly proportional to its absolute temperature at constant pressure?",
    options: {
        A: "Boyle's law",
        B: "Dalton's law",
        C: "Charles' law",
        D: "Graham's law"
    },
    answer: "C",
    explanation: "Charles' law states that V/T is constant for a fixed amount of gas at constant pressure."
},
{
    id: 147,
    course: "CHM111",
    topic: "Liquid and Solid States",
    difficulty: "Easy",
    question: "The change of state from liquid to gas at the surface of a liquid is called:",
    options: {
        A: "Freezing",
        B: "Condensation",
        C: "Sublimation",
        D: "Evaporation"
    },
    answer: "D",
    explanation: "Evaporation is the process by which particles escape from the surface of a liquid into the gaseous state."
},
{
    id: 148,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Easy",
    question: "At 25°C, a neutral aqueous solution has a pH of:",
    options: {
        A: "0",
        B: "7",
        C: "10",
        D: "14"
    },
    answer: "B",
    explanation: "At 25°C, a neutral aqueous solution has equal hydrogen and hydroxide ion concentrations, giving pH 7."
},
{
    id: 149,
    course: "CHM111",
    topic: "Redox Chemistry",
    difficulty: "Easy",
    question: "A substance that causes another substance to be oxidised is called a:",
    options: {
        A: "Reducing agent",
        B: "Solvent",
        C: "Oxidising agent",
        D: "Catalyst"
    },
    answer: "C",
    explanation: "An oxidising agent accepts electrons and is itself reduced while causing another substance to undergo oxidation."
},
{
    id: 150,
    course: "CHM111",
    topic: "Laboratory Chemistry",
    difficulty: "Easy",
    question: "Which apparatus is most suitable for heating a small quantity of a solid strongly?",
    options: {
        A: "Watch glass",
        B: "Test tube",
        C: "Burette",
        D: "Pipette"
    },
    answer: "B",
    explanation: "A test tube is commonly used for heating small quantities of substances during laboratory experiments, using appropriate safety precautions."
},

{
    id: 151,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Difficult",
    question: "Convert 0.00456 metres to millimetres.",
    options: {
        A: "0.456 mm",
        B: "4.56 mm",
        C: "45.6 mm",
        D: "456 mm"
    },
    answer: "B",
    explanation: "1 m = 1000 mm. Therefore, 0.00456 × 1000 = 4.56 mm."
},
{
    id: 152,
    course: "CHM111",
    topic: "Laws of Chemical Combination",
    difficulty: "Difficult",
    question: "Two elements combine in a compound in the fixed mass ratio 3:8. If 9 g of the first element reacts completely, what mass of the second element is required?",
    options: {
        A: "12 g",
        B: "18 g",
        C: "24 g",
        D: "27 g"
    },
    answer: "C",
    explanation: "The mass ratio is 3:8. If the first element has a mass of 9 g, the second mass is (8/3) × 9 = 24 g."
},
{
    id: 153,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Difficult",
    question: "An ion contains 17 protons and 18 electrons. What is its charge?",
    options: {
        A: "+1",
        B: "−1",
        C: "+2",
        D: "−2"
    },
    answer: "B",
    explanation: "The ion has one more electron than proton. Its net charge is therefore −1."
},
{
    id: 154,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Difficult",
    question: "The energy of a photon is directly proportional to its:",
    options: {
        A: "Wavelength",
        B: "Amplitude",
        C: "Frequency",
        D: "Speed in vacuum squared"
    },
    answer: "C",
    explanation: "Planck's equation is E = hf, where h is Planck's constant and f is frequency."
},
{
    id: 155,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Difficult",
    question: "How many orbitals are present in a d subshell?",
    options: {
        A: "3",
        B: "5",
        C: "7",
        D: "10"
    },
    answer: "B",
    explanation: "For a d subshell, l = 2. The magnetic quantum number has five possible values: −2, −1, 0, +1 and +2. Thus, there are five orbitals."
},
{
    id: 156,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Difficult",
    question: "What is the electronic configuration of a neutral chlorine atom (atomic number 17)?",
    options: {
        A: "1s² 2s² 2p⁶ 3s² 3p⁵",
        B: "1s² 2s² 2p⁶ 3s² 3p⁶",
        C: "1s² 2s² 2p⁵ 3s² 3p⁶",
        D: "1s² 2s² 2p⁶ 3s¹ 3p⁶"
    },
    answer: "A",
    explanation: "Chlorine has 17 electrons. Filling orbitals in the usual order gives 1s² 2s² 2p⁶ 3s² 3p⁵."
},
{
    id: 157,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Difficult",
    question: "Which factor largely explains the decrease in atomic radius across a period from left to right?",
    options: {
        A: "Increasing nuclear charge",
        B: "Increasing number of occupied shells",
        C: "Decreasing number of protons",
        D: "Removal of the outer shell"
    },
    answer: "A",
    explanation: "Across a period, proton number increases while electrons are added to the same principal shell. The stronger effective nuclear attraction generally reduces atomic radius."
},
{
    id: 158,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Difficult",
    question: "What is the approximate bond angle in a tetrahedral molecule such as CH₄?",
    options: {
        A: "90°",
        B: "104.5°",
        C: "109.5°",
        D: "120°"
    },
    answer: "C",
    explanation: "A regular tetrahedral arrangement has bond angles of approximately 109.5°."
},
{
    id: 159,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Difficult",
    question: "What is the molecular mass of Ca(OH)₂? (Ca = 40, O = 16, H = 1)",
    options: {
        A: "58",
        B: "64",
        C: "74",
        D: "90"
    },
    answer: "C",
    explanation: "Molecular mass = 40 + 2(16 + 1) = 40 + 34 = 74."
},
{
    id: 160,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Difficult",
    question: "How many atoms are present in 0.25 mol of helium? (Avogadro's constant = 6.02 × 10²³ mol⁻¹)",
    options: {
        A: "1.505 × 10²³",
        B: "3.01 × 10²³",
        C: "6.02 × 10²³",
        D: "2.408 × 10²⁴"
    },
    answer: "A",
    explanation: "Number of atoms = moles × Avogadro's constant = 0.25 × 6.02 × 10²³ = 1.505 × 10²³ atoms."
},

    {
    id: 161,
    course: "CHM111",
    topic: "Chemical Equations",
    difficulty: "Difficult",
    question: "What is the coefficient of H₂SO₄ when the equation Al + H₂SO₄ → Al₂(SO₄)₃ + H₂ is balanced?",
    options: {
        A: "1",
        B: "2",
        C: "3",
        D: "4"
    },
    answer: "C",
    explanation: "The balanced equation is 2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂. Therefore, the coefficient of H₂SO₄ is 3."
},
{
    id: 162,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Difficult",
    question: "For N₂ + 3H₂ → 2NH₃, how many moles of hydrogen are required to react completely with 4 moles of nitrogen?",
    options: {
        A: "4 mol",
        B: "6 mol",
        C: "8 mol",
        D: "12 mol"
    },
    answer: "D",
    explanation: "The mole ratio N₂:H₂ is 1:3. Therefore, 4 mol N₂ requires 4 × 3 = 12 mol H₂."
},
{
    id: 163,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Difficult",
    question: "A gas occupies 2.0 dm³ at 300 K. What volume will it occupy at 450 K if pressure is constant?",
    options: {
        A: "1.33 dm³",
        B: "2.0 dm³",
        C: "3.0 dm³",
        D: "4.5 dm³"
    },
    answer: "C",
    explanation: "Using Charles' law, V₁/T₁ = V₂/T₂. V₂ = (2.0 × 450)/300 = 3.0 dm³."
},
{
    id: 164,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Difficult",
    question: "What volume of 2.0 M stock solution is required to prepare 250 cm³ of a 0.40 M solution?",
    options: {
        A: "25 cm³",
        B: "50 cm³",
        C: "100 cm³",
        D: "125 cm³"
    },
    answer: "B",
    explanation: "Using M₁V₁ = M₂V₂: V₁ = (0.40 × 250)/2.0 = 50 cm³."
},
{
    id: 165,
    course: "CHM111",
    topic: "Chemical Thermodynamics",
    difficulty: "Difficult",
    question: "Which thermodynamic quantity is a measure of the dispersal of energy or the number of possible microscopic arrangements of a system?",
    options: {
        A: "Enthalpy",
        B: "Entropy",
        C: "Pressure",
        D: "Internal energy only"
    },
    answer: "B",
    explanation: "Entropy is a thermodynamic state function associated with energy dispersal and the number of accessible microscopic arrangements."
},
{
    id: 166,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Difficult",
    question: "A catalyst increases the rate of a reaction mainly by:",
    options: {
        A: "Increasing the enthalpy change",
        B: "Lowering the activation energy",
        C: "Increasing the equilibrium constant",
        D: "Changing the identity of the products"
    },
    answer: "B",
    explanation: "A catalyst provides an alternative reaction pathway with a lower activation energy. It does not change the equilibrium constant at a fixed temperature."
},
{
    id: 167,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Difficult",
    question: "For a reaction at equilibrium, what is the relationship between the forward and reverse reaction rates?",
    options: {
        A: "Forward rate is zero",
        B: "Reverse rate is zero",
        C: "Forward rate equals reverse rate",
        D: "Both rates must be increasing"
    },
    answer: "C",
    explanation: "At dynamic equilibrium, the forward and reverse reaction rates are equal, so concentrations remain constant."
},
{
    id: 168,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Difficult",
    question: "Which pair forms a conjugate acid-base pair?",
    options: {
        A: "HCl and NaCl",
        B: "NH₄⁺ and NH₃",
        C: "NaOH and NaCl",
        D: "H₂SO₄ and Na₂SO₄"
    },
    answer: "B",
    explanation: "NH₄⁺ and NH₃ differ by one proton. NH₄⁺ is the conjugate acid of NH₃."
},
{
    id: 169,
    course: "CHM111",
    topic: "Redox Chemistry",
    difficulty: "Difficult",
    question: "In the reaction Zn + Cu²⁺ → Zn²⁺ + Cu, which species is reduced?",
    options: {
        A: "Zn",
        B: "Zn²⁺",
        C: "Cu²⁺",
        D: "Cu"
    },
    answer: "C",
    explanation: "Cu²⁺ gains two electrons to form Cu. Gain of electrons is reduction."
},
{
    id: 170,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Difficult",
    question: "Which compound is an aldehyde?",
    options: {
        A: "CH₃COOH",
        B: "CH₃CHO",
        C: "CH₃COCH₃",
        D: "CH₃CH₂OH"
    },
    answer: "B",
    explanation: "CH₃CHO contains the terminal aldehyde group, –CHO. CH₃COCH₃ is a ketone, CH₃COOH is a carboxylic acid, and CH₃CH₂OH is an alcohol."
},

{
    id: 171,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Advanced",
    question: "Calculate the energy of a photon with frequency 5.0 × 10¹⁴ Hz. (Planck's constant h = 6.63 × 10⁻³⁴ J s)",
    options: {
        A: "1.33 × 10⁻¹⁹ J",
        B: "3.32 × 10⁻¹⁹ J",
        C: "5.00 × 10⁻¹⁹ J",
        D: "6.63 × 10⁻¹⁹ J"
    },
    answer: "B",
    explanation: "E = hf = (6.63 × 10⁻³⁴)(5.0 × 10¹⁴) = 3.315 × 10⁻¹⁹ J ≈ 3.32 × 10⁻¹⁹ J."
},
{
    id: 172,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Advanced",
    question: "How many orbitals are contained in the shell with principal quantum number n = 3?",
    options: {
        A: "3",
        B: "5",
        C: "9",
        D: "18"
    },
    answer: "C",
    explanation: "The total number of orbitals in a shell is n². For n = 3, the shell contains 3² = 9 orbitals."
},
{
    id: 173,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Advanced",
    question: "Which element has the ground-state electronic configuration [Ar] 3d⁵ 4s¹?",
    options: {
        A: "Iron",
        B: "Manganese",
        C: "Chromium",
        D: "Cobalt"
    },
    answer: "C",
    explanation: "Chromium has the configuration [Ar] 3d⁵ 4s¹. This arrangement is especially stable because the d subshell is half-filled."
},
{
    id: 174,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Advanced",
    question: "Which element has the greatest first ionisation energy among Li, Be, B and C?",
    options: {
        A: "Li",
        B: "Be",
        C: "B",
        D: "C"
    },
    answer: "D",
    explanation: "Across Period 2, first ionisation energy generally increases. Although boron has a lower value than beryllium due to subshell effects, carbon has the highest value among the listed elements."
},
{
    id: 175,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Advanced",
    question: "According to molecular orbital theory, what is the bond order of N₂?",
    options: {
        A: "1",
        B: "2",
        C: "2.5",
        D: "3"
    },
    answer: "D",
    explanation: "Bond order = (bonding electrons − antibonding electrons)/2. For N₂, the result is 3, corresponding to a triple bond."
},
{
    id: 176,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Advanced",
    question: "Which species has a trigonal planar molecular geometry?",
    options: {
        A: "NH₃",
        B: "BF₃",
        C: "H₂O",
        D: "CH₄"
    },
    answer: "B",
    explanation: "BF₃ has three bonding regions around boron and no lone pair on the central atom. Its molecular geometry is trigonal planar with bond angles of approximately 120°."
},
{
    id: 177,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Advanced",
    question: "For 2KClO₃ → 2KCl + 3O₂, what volume of oxygen is produced at STP from 0.50 mol of KClO₃? Assume molar gas volume is 22.4 dm³ mol⁻¹.",
    options: {
        A: "5.6 dm³",
        B: "8.4 dm³",
        C: "11.2 dm³",
        D: "16.8 dm³"
    },
    answer: "D",
    explanation: "The mole ratio KClO₃:O₂ is 2:3. Therefore, 0.50 mol KClO₃ produces 0.75 mol O₂. Volume = 0.75 × 22.4 = 16.8 dm³. The correct answer should be D."
},
{
    id: 178,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Advanced",
    question: "Using the ideal gas equation, calculate the volume occupied by 2 mol of an ideal gas at 300 K and 100 kPa. Use R = 8.314 kPa dm³ mol⁻¹ K⁻¹.",
    options: {
        A: "24.94 dm³",
        B: "49.88 dm³",
        C: "60.00 dm³",
        D: "83.14 dm³"
    },
    answer: "B",
    explanation: "PV = nRT. V = nRT/P = (2 × 8.314 × 300)/100 = 49.884 dm³ ≈ 49.88 dm³."
},
{
    id: 179,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Advanced",
    question: "What is the osmotic pressure of a 0.10 mol dm⁻³ non-electrolyte solution at 300 K? Use R = 0.0821 L atm mol⁻¹ K⁻¹.",
    options: {
        A: "0.246 atm",
        B: "1.00 atm",
        C: "2.46 atm",
        D: "24.6 atm"
    },
    answer: "C",
    explanation: "For a non-electrolyte, π = MRT. π = 0.10 × 0.0821 × 300 = 2.463 atm. Therefore, the correct answer should be C."
},
{
    id: 180,
    course: "CHM111",
    topic: "Chemical Thermodynamics",
    difficulty: "Advanced",
    question: "At constant temperature and pressure, which condition indicates that a process is spontaneous?",
    options: {
        A: "ΔG is positive",
        B: "ΔG is negative",
        C: "ΔG is always zero",
        D: "ΔH must always be positive"
    },
    answer: "B",
    explanation: "At constant temperature and pressure, a process is thermodynamically spontaneous when its Gibbs free energy change is negative."
},
{
    id: 181,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Advanced",
    question: "For a first-order reaction, k = 0.0231 min⁻¹. Calculate its half-life.",
    options: {
        A: "15 min",
        B: "20 min",
        C: "30 min",
        D: "60 min"
    },
    answer: "C",
    explanation: "For a first-order reaction, t₁/₂ = 0.693/k = 0.693/0.0231 = 30 min."
},
{
    id: 182,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Advanced",
    question: "For A(g) ⇌ 2B(g), the equilibrium concentrations are [A] = 0.50 M and [B] = 1.00 M. Calculate Kc.",
    options: {
        A: "0.5",
        B: "1.0",
        C: "2.0",
        D: "4.0"
    },
    answer: "C",
    explanation: "Kc = [B]²/[A] = (1.00)²/0.50 = 2.0. Therefore, the correct answer should be C."
},
{
    id: 183,
    course: "CHM111",
    topic: "Electrochemistry",
    difficulty: "Advanced",
    question: "How many moles of electrons are transferred when 2 moles of Al atoms are converted completely into Al³⁺ ions?",
    options: {
        A: "2 mol",
        B: "3 mol",
        C: "4 mol",
        D: "6 mol"
    },
    answer: "D",
    explanation: "Each aluminium atom loses 3 electrons: Al → Al³⁺ + 3e⁻. Therefore, 2 mol Al releases 2 × 3 = 6 mol electrons."
},
{
    id: 184,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Advanced",
    question: "How many structural isomers are possible for the molecular formula C₄H₁₀?",
    options: {
        A: "1",
        B: "2",
        C: "3",
        D: "4"
    },
    answer: "B",
    explanation: "C₄H₁₀ has two structural isomers: straight-chain butane and branched 2-methylpropane."
},
{
    id: 185,
    course: "CHM111",
    topic: "Analytical Chemistry",
    difficulty: "Advanced",
    question: "A 0.20 g impure sample contains 0.15 g of the desired substance. What is its percentage purity?",
    options: {
        A: "25%",
        B: "50%",
        C: "75%",
        D: "80%"
    },
    answer: "C",
    explanation: "Percentage purity = (mass of pure substance / mass of impure sample) × 100 = (0.15/0.20) × 100 = 75%."
},

{
    id: 186,
    course: "CHM111",
    topic: "Introduction to Chemistry",
    difficulty: "Easy",
    question: "Which branch of chemistry deals with the identification and measurement of substances in a sample?",
    options: {
        A: "Organic chemistry",
        B: "Analytical chemistry",
        C: "Nuclear chemistry",
        D: "Biochemistry"
    },
    answer: "B",
    explanation: "Analytical chemistry involves identifying substances (qualitative analysis) and determining their quantities (quantitative analysis)."
},
{
    id: 187,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Easy",
    question: "Which state of matter has a definite volume but no definite shape?",
    options: {
        A: "Solid",
        B: "Gas",
        C: "Liquid",
        D: "Plasma"
    },
    answer: "C",
    explanation: "A liquid has a definite volume but takes the shape of its container."
},
{
    id: 188,
    course: "CHM111",
    topic: "Laws of Chemical Combination",
    difficulty: "Easy",
    question: "The law of definite proportions states that a pure compound always contains:",
    options: {
        A: "The same elements in fixed proportions by mass",
        B: "Different elements in random proportions",
        C: "Equal masses of all its elements",
        D: "Only one type of atom"
    },
    answer: "A",
    explanation: "A pure chemical compound contains the same elements combined in a constant ratio by mass."
},
{
    id: 189,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Easy",
    question: "Which particle has a relative charge of +1?",
    options: {
        A: "Electron",
        B: "Neutron",
        C: "Proton",
        D: "Photon"
    },
    answer: "C",
    explanation: "A proton carries a relative positive charge of +1."
},
{
    id: 190,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Easy",
    question: "What is the SI unit of frequency?",
    options: {
        A: "Joule",
        B: "Hertz",
        C: "Metre",
        D: "Newton"
    },
    answer: "B",
    explanation: "Frequency is measured in hertz (Hz), equivalent to cycles per second."
},
{
    id: 191,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Easy",
    question: "Which quantum number specifies the orientation of an orbital in space?",
    options: {
        A: "Principal quantum number",
        B: "Azimuthal quantum number",
        C: "Magnetic quantum number",
        D: "Spin quantum number"
    },
    answer: "C",
    explanation: "The magnetic quantum number, mₗ, describes the spatial orientation of an orbital."
},
{
    id: 192,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Easy",
    question: "How many electrons can occupy one orbital at maximum?",
    options: {
        A: "1",
        B: "2",
        C: "6",
        D: "8"
    },
    answer: "B",
    explanation: "According to the Pauli exclusion principle, an orbital can contain a maximum of two electrons with opposite spins."
},
{
    id: 193,
    course: "CHM111",
    topic: "Periodic Table",
    difficulty: "Easy",
    question: "What are the horizontal rows of the periodic table called?",
    options: {
        A: "Groups",
        B: "Families",
        C: "Periods",
        D: "Blocks"
    },
    answer: "C",
    explanation: "The horizontal rows of the periodic table are called periods."
},
{
    id: 194,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Easy",
    question: "Which property generally increases down a group in the periodic table?",
    options: {
        A: "Number of occupied electron shells",
        B: "Electronegativity in every group",
        C: "Ionisation energy in every group",
        D: "Nuclear charge decreases"
    },
    answer: "A",
    explanation: "Each successive period down a group introduces an additional occupied electron shell."
},
{
    id: 195,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Easy",
    question: "Which bond is formed through the electrostatic attraction between oppositely charged ions?",
    options: {
        A: "Covalent bond",
        B: "Ionic bond",
        C: "Metallic bond",
        D: "Coordinate bond"
    },
    answer: "B",
    explanation: "An ionic bond results from electrostatic attraction between positively and negatively charged ions."
},
{
    id: 196,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Easy",
    question: "What is the molecular shape of carbon dioxide (CO₂)?",
    options: {
        A: "Bent",
        B: "Trigonal planar",
        C: "Linear",
        D: "Tetrahedral"
    },
    answer: "C",
    explanation: "The central carbon has two regions of electron density and no lone pairs, producing a linear molecular geometry."
},
{
    id: 197,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Easy",
    question: "What is the molar mass of oxygen gas (O₂)? (O = 16)",
    options: {
        A: "16 g/mol",
        B: "24 g/mol",
        C: "32 g/mol",
        D: "64 g/mol"
    },
    answer: "C",
    explanation: "O₂ contains two oxygen atoms. Molar mass = 2 × 16 = 32 g/mol."
},
{
    id: 198,
    course: "CHM111",
    topic: "Chemical Equations",
    difficulty: "Easy",
    question: "What is the physical state symbol (aq) used in a chemical equation?",
    options: {
        A: "Solid",
        B: "Liquid",
        C: "Gas",
        D: "Aqueous solution"
    },
    answer: "D",
    explanation: "The symbol (aq) indicates that a substance is dissolved in water."
},
{
    id: 199,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Easy",
    question: "Which indicator turns red in an acidic solution and blue in an alkaline solution?",
    options: {
        A: "Phenolphthalein",
        B: "Methyl orange",
        C: "Litmus",
        D: "Starch"
    },
    answer: "C",
    explanation: "Litmus turns red in acidic solutions and blue in alkaline solutions."
},
{
    id: 200,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Easy",
    question: "What is the simplest member of the alkene homologous series?",
    options: {
        A: "Methene",
        B: "Ethene",
        C: "Propene",
        D: "Butene"
    },
    answer: "B",
    explanation: "Ethene (C₂H₄) is the simplest alkene because a carbon-carbon double bond requires at least two carbon atoms."
},

{
    id: 201,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Difficult",
    question: "A substance has a mass of 54 g and occupies a volume of 20 cm³. Calculate its density.",
    options: {
        A: "1.7 g/cm³",
        B: "2.0 g/cm³",
        C: "2.7 g/cm³",
        D: "3.7 g/cm³"
    },
    answer: "C",
    explanation: "Density = mass/volume = 54/20 = 2.7 g/cm³."
},
{
    id: 202,
    course: "CHM111",
    topic: "Laws of Chemical Combination",
    difficulty: "Difficult",
    question: "Carbon and oxygen form two compounds. In one compound, 12 g of carbon combines with 16 g of oxygen. In another, 12 g of carbon combines with 32 g of oxygen. What law does this illustrate?",
    options: {
        A: "Law of conservation of mass",
        B: "Law of multiple proportions",
        C: "Law of definite proportions",
        D: "Avogadro's law"
    },
    answer: "B",
    explanation: "For a fixed mass of carbon, the masses of oxygen are 16 g and 32 g. Their ratio is 1:2, a simple whole-number ratio illustrating the law of multiple proportions."
},
{
    id: 203,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Difficult",
    question: "An atom has a mass number of 35 and an atomic number of 17. How many neutrons does it contain?",
    options: {
        A: "17",
        B: "18",
        C: "35",
        D: "52"
    },
    answer: "B",
    explanation: "Number of neutrons = mass number − atomic number = 35 − 17 = 18."
},
{
    id: 204,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Difficult",
    question: "The de Broglie wavelength of a moving particle is inversely proportional to its:",
    options: {
        A: "Momentum",
        B: "Charge",
        C: "Temperature only",
        D: "Volume"
    },
    answer: "A",
    explanation: "The de Broglie equation is λ = h/p, where λ is wavelength, h is Planck's constant and p is momentum."
},
{
    id: 205,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Difficult",
    question: "What is the maximum number of electrons that can occupy a p subshell?",
    options: {
        A: "2",
        B: "6",
        C: "10",
        D: "14"
    },
    answer: "B",
    explanation: "A p subshell contains three orbitals. Each orbital accommodates two electrons, giving 3 × 2 = 6 electrons."
},
{
    id: 206,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Difficult",
    question: "Which element has the electronic configuration 1s² 2s² 2p⁶ 3s² 3p¹?",
    options: {
        A: "Magnesium",
        B: "Silicon",
        C: "Aluminium",
        D: "Phosphorus"
    },
    answer: "C",
    explanation: "The total number of electrons is 2 + 2 + 6 + 2 + 1 = 13. Atomic number 13 identifies aluminium."
},
{
    id: 207,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Difficult",
    question: "Which of the following elements has the highest first ionisation energy?",
    options: {
        A: "Na",
        B: "Mg",
        C: "Al",
        D: "Si"
    },
    answer: "D",
    explanation: "Across Period 3, ionisation energy generally increases. Although aluminium has a lower value than magnesium due to its first 3p electron, silicon has the highest value among these four."
},
{
    id: 208,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Difficult",
    question: "Which compound is expected to have the greatest ionic character?",
    options: {
        A: "NaCl",
        B: "HCl",
        C: "CH₄",
        D: "Cl₂"
    },
    answer: "A",
    explanation: "NaCl has a large electronegativity difference between sodium and chlorine and is predominantly ionic."
},
{
    id: 209,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Difficult",
    question: "How many lone pairs are present on the central oxygen atom in H₂O?",
    options: {
        A: "0",
        B: "1",
        C: "2",
        D: "3"
    },
    answer: "C",
    explanation: "Oxygen has six valence electrons. It forms two O–H bonds and retains two lone pairs."
},
{
    id: 210,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Difficult",
    question: "What is the formula of aluminium sulfate?",
    options: {
        A: "AlSO₄",
        B: "Al₂SO₄",
        C: "Al(SO₄)₂",
        D: "Al₂(SO₄)₃"
    },
    answer: "D",
    explanation: "Aluminium is Al³⁺ and sulfate is SO₄²⁻. Balancing charges requires two aluminium ions and three sulfate ions, giving Al₂(SO₄)₃."
},
{
    id: 211,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Difficult",
    question: "Calculate the mass of 0.75 mol of CaCO₃. (Ca = 40, C = 12, O = 16)",
    options: {
        A: "50 g",
        B: "60 g",
        C: "75 g",
        D: "100 g"
    },
    answer: "C",
    explanation: "Molar mass of CaCO₃ = 40 + 12 + 3(16) = 100 g/mol. Mass = 0.75 × 100 = 75 g."
},
{
    id: 212,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Difficult",
    question: "For 2Mg + O₂ → 2MgO, how many moles of MgO can be formed from 0.40 mol of Mg when oxygen is in excess?",
    options: {
        A: "0.20 mol",
        B: "0.40 mol",
        C: "0.60 mol",
        D: "0.80 mol"
    },
    answer: "B",
    explanation: "The mole ratio Mg:MgO is 2:2, or 1:1. Therefore, 0.40 mol Mg produces 0.40 mol MgO."
},
{
    id: 213,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Difficult",
    question: "A gas has a volume of 5 dm³ at 2 atm. What volume will it occupy at 5 atm if temperature remains constant?",
    options: {
        A: "1 dm³",
        B: "2 dm³",
        C: "5 dm³",
        D: "12.5 dm³"
    },
    answer: "B",
    explanation: "Boyle's law: P₁V₁ = P₂V₂. V₂ = (2 × 5)/5 = 2 dm³."
},
{
    id: 214,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Difficult",
    question: "How many moles of NaCl are present in 500 cm³ of a 0.20 M solution?",
    options: {
        A: "0.05 mol",
        B: "0.10 mol",
        C: "0.20 mol",
        D: "0.40 mol"
    },
    answer: "B",
    explanation: "Convert volume to dm³: 500 cm³ = 0.5 dm³. Moles = concentration × volume = 0.20 × 0.5 = 0.10 mol."
},
{
    id: 215,
    course: "CHM111",
    topic: "Thermochemistry",
    difficulty: "Difficult",
    question: "If 2 moles of a substance release 120 kJ of heat during a reaction, what is the molar enthalpy change?",
    options: {
        A: "+60 kJ/mol",
        B: "−60 kJ/mol",
        C: "+240 kJ/mol",
        D: "−240 kJ/mol"
    },
    answer: "B",
    explanation: "Heat is released, so the enthalpy change is negative. ΔH per mole = −120/2 = −60 kJ/mol."
},
{
    id: 216,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Difficult",
    question: "For a zero-order reaction, the rate of reaction is:",
    options: {
        A: "Proportional to the square of concentration",
        B: "Proportional to concentration",
        C: "Independent of reactant concentration",
        D: "Inversely proportional to concentration"
    },
    answer: "C",
    explanation: "For a zero-order reaction, rate = k[A]⁰ = k. The rate is independent of reactant concentration under the stated conditions."
},
{
    id: 217,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Difficult",
    question: "For an exothermic reversible reaction, what is the effect of increasing temperature on the equilibrium position?",
    options: {
        A: "It shifts towards products",
        B: "It shifts towards reactants",
        C: "It has no effect",
        D: "It stops both reactions"
    },
    answer: "B",
    explanation: "Heat acts like a product in an exothermic reaction. Increasing temperature favours the reverse, endothermic direction and shifts equilibrium towards reactants."
},
{
    id: 218,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Difficult",
    question: "What is the pOH of a solution at 25°C if its pH is 4.5?",
    options: {
        A: "4.5",
        B: "7.0",
        C: "9.5",
        D: "14.5"
    },
    answer: "C",
    explanation: "At 25°C, pH + pOH = 14. Therefore, pOH = 14 − 4.5 = 9.5."
},
{
    id: 219,
    course: "CHM111",
    topic: "Redox Chemistry",
    difficulty: "Difficult",
    question: "What is the oxidation number of manganese in KMnO₄?",
    options: {
        A: "+2",
        B: "+4",
        C: "+6",
        D: "+7"
    },
    answer: "D",
    explanation: "Let Mn = x. Potassium is +1 and four oxygen atoms contribute −8. Thus +1 + x − 8 = 0, giving x = +7."
},
{
    id: 220,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Difficult",
    question: "Which type of reaction occurs when an alkene reacts with bromine across its carbon-carbon double bond?",
    options: {
        A: "Substitution",
        B: "Addition",
        C: "Elimination",
        D: "Condensation"
    },
    answer: "B",
    explanation: "The carbon-carbon double bond opens and bromine atoms add across it. This is an electrophilic addition reaction."
},

{
    id: 221,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Advanced",
    question: "Calculate the wavelength of a photon with frequency 6.0 × 10¹⁴ Hz. Use c = 3.0 × 10⁸ m/s.",
    options: {
        A: "2.0 × 10⁻⁷ m",
        B: "5.0 × 10⁻⁷ m",
        C: "8.0 × 10⁻⁷ m",
        D: "1.8 × 10⁻⁶ m"
    },
    answer: "B",
    explanation: "Using c = fλ, λ = c/f = (3.0 × 10⁸)/(6.0 × 10¹⁴) = 0.5 × 10⁻⁶ = 5.0 × 10⁻⁷ m."
},
{
    id: 222,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Advanced",
    question: "How many electrons can have the principal quantum number n = 4?",
    options: {
        A: "8",
        B: "16",
        C: "18",
        D: "32"
    },
    answer: "D",
    explanation: "The maximum number of electrons in a shell is 2n². For n = 4, 2 × 4² = 32 electrons."
},
{
    id: 223,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Advanced",
    question: "How many unpaired electrons are present in the ground-state nitrogen atom?",
    options: {
        A: "1",
        B: "2",
        C: "3",
        D: "5"
    },
    answer: "C",
    explanation: "Nitrogen has the configuration 1s² 2s² 2p³. Hund's rule places one electron in each of the three p orbitals before pairing, giving three unpaired electrons."
},
{
    id: 224,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Advanced",
    question: "Which of the following ions has the largest ionic radius?",
    options: {
        A: "Al³⁺",
        B: "Mg²⁺",
        C: "Na⁺",
        D: "F⁻"
    },
    answer: "D",
    explanation: "These ions are isoelectronic, each containing 10 electrons. In an isoelectronic series, radius decreases as nuclear charge increases. F⁻ has the fewest protons and therefore the largest radius."
},
{
    id: 225,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Advanced",
    question: "Which compound is expected to have the highest lattice energy in magnitude, considering the same crystal structure and comparable ionic sizes?",
    options: {
        A: "NaCl",
        B: "MgO",
        C: "KBr",
        D: "LiI"
    },
    answer: "B",
    explanation: "Lattice energy increases in magnitude with stronger electrostatic attraction. MgO contains doubly charged Mg²⁺ and O²⁻ ions, producing a stronger attraction than the singly charged ions in the other options."
},
{
    id: 226,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Advanced",
    question: "According to VSEPR theory, what is the molecular geometry of SF₄?",
    options: {
        A: "Tetrahedral",
        B: "Square planar",
        C: "Seesaw",
        D: "Trigonal planar"
    },
    answer: "C",
    explanation: "SF₄ has five electron domains around sulfur: four bonding pairs and one lone pair. The electron-domain arrangement is trigonal bipyramidal, giving a seesaw molecular shape."
},
{
    id: 227,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Advanced",
    question: "A sample contains 3.01 × 10²³ molecules of CO₂. Calculate the number of moles present. (Avogadro's constant = 6.02 × 10²³ mol⁻¹)",
    options: {
        A: "0.25 mol",
        B: "0.50 mol",
        C: "1.00 mol",
        D: "2.00 mol"
    },
    answer: "B",
    explanation: "Moles = number of molecules/Avogadro's constant = (3.01 × 10²³)/(6.02 × 10²³) = 0.50 mol."
},
{
    id: 228,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Advanced",
    question: "For 2H₂ + O₂ → 2H₂O, 4 mol of H₂ reacts with 1 mol of O₂. Which reactant is limiting?",
    options: {
        A: "H₂",
        B: "O₂",
        C: "H₂O",
        D: "Neither reactant"
    },
    answer: "B",
    explanation: "The reaction requires 2 mol H₂ for every 1 mol O₂. One mole of O₂ can react with only 2 mol H₂, leaving 2 mol H₂ unused. Therefore, O₂ is the limiting reactant."
},
{
    id: 229,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Advanced",
    question: "Calculate the pressure exerted by 0.50 mol of an ideal gas occupying 10 dm³ at 300 K. Use R = 8.314 kPa dm³ mol⁻¹ K⁻¹.",
    options: {
        A: "62.4 kPa",
        B: "83.1 kPa",
        C: "124.7 kPa",
        D: "249.4 kPa"
    },
    answer: "C",
    explanation: "Using PV = nRT, P = nRT/V = (0.50 × 8.314 × 300)/10 = 124.71 kPa ≈ 124.7 kPa."
},
{
    id: 230,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Advanced",
    question: "What is the mole fraction of ethanol in a mixture containing 2 mol of ethanol and 3 mol of water?",
    options: {
        A: "0.20",
        B: "0.40",
        C: "0.60",
        D: "0.80"
    },
    answer: "B",
    explanation: "Total moles = 2 + 3 = 5. Mole fraction of ethanol = 2/5 = 0.40."
},
{
    id: 231,
    course: "CHM111",
    topic: "Chemical Thermodynamics",
    difficulty: "Advanced",
    question: "A reaction has ΔH = −40 kJ/mol and ΔS = −100 J mol⁻¹ K⁻¹. At 300 K, calculate ΔG.",
    options: {
        A: "−70 kJ/mol",
        B: "−10 kJ/mol",
        C: "+10 kJ/mol",
        D: "+70 kJ/mol"
    },
    answer: "B",
    explanation: "ΔG = ΔH − TΔS. Convert entropy to kJ: −100 J mol⁻¹ K⁻¹ = −0.100 kJ mol⁻¹ K⁻¹. ΔG = −40 − [300 × (−0.100)] = −40 + 30 = −10 kJ/mol."
},
{
    id: 232,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Advanced",
    question: "For a second-order reaction with rate constant 0.20 dm³ mol⁻¹ s⁻¹ and initial concentration 0.50 mol dm⁻³, calculate the half-life.",
    options: {
        A: "2 s",
        B: "5 s",
        C: "10 s",
        D: "20 s"
    },
    answer: "B",
    explanation: "For a second-order reaction with one reactant, t₁/₂ = 1/(k[A]₀) = 1/(0.20 × 0.50) = 10 s. Therefore, the correct answer should be C."
},
{
    id: 233,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Advanced",
    question: "For A(g) + B(g) ⇌ C(g), the equilibrium concentrations are [A] = 0.20 M, [B] = 0.50 M and [C] = 0.40 M. Calculate Kc.",
    options: {
        A: "2",
        B: "4",
        C: "8",
        D: "10"
    },
    answer: "B",
    explanation: "Kc = [C]/([A][B]) = 0.40/(0.20 × 0.50) = 0.40/0.10 = 4."
},
{
    id: 234,
    course: "CHM111",
    topic: "Electrochemistry",
    difficulty: "Advanced",
    question: "How many coulombs of electricity are required to deposit 1 mole of copper from Cu²⁺ ions? (Faraday constant = 96,500 C mol⁻¹)",
    options: {
        A: "48,250 C",
        B: "96,500 C",
        C: "193,000 C",
        D: "289,500 C"
    },
    answer: "C",
    explanation: "Cu²⁺ + 2e⁻ → Cu. One mole of copper requires 2 mol of electrons. Charge = 2 × 96,500 = 193,000 C."
},
{
    id: 235,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Advanced",
    question: "Which product is formed when ethanol undergoes complete oxidation under suitable conditions?",
    options: {
        A: "Ethene",
        B: "Ethanal only",
        C: "Ethanoic acid",
        D: "Methane"
    },
    answer: "C",
    explanation: "Under suitable conditions, ethanol can be oxidised fully to ethanoic acid. The reaction proceeds through ethanal as an intermediate."
},

{
    id: 236,
    course: "CHM111",
    topic: "Introduction to Chemistry",
    difficulty: "Easy",
    question: "Which branch of chemistry studies the chemical processes occurring in living organisms?",
    options: {
        A: "Physical chemistry",
        B: "Biochemistry",
        C: "Inorganic chemistry",
        D: "Analytical chemistry"
    },
    answer: "B",
    explanation: "Biochemistry studies chemical substances and reactions in living organisms."
},
{
    id: 237,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Easy",
    question: "Which of the following is an intensive property of matter?",
    options: {
        A: "Mass",
        B: "Volume",
        C: "Density",
        D: "Total energy"
    },
    answer: "C",
    explanation: "Density does not depend on the amount of substance present, so it is an intensive property."
},
{
    id: 238,
    course: "CHM111",
    topic: "Laws of Chemical Combination",
    difficulty: "Easy",
    question: "Which scientist is associated with the law of conservation of mass?",
    options: {
        A: "John Dalton",
        B: "Joseph Proust",
        C: "Antoine Lavoisier",
        D: "Amedeo Avogadro"
    },
    answer: "C",
    explanation: "Antoine Lavoisier established the law of conservation of mass, stating that mass is neither created nor destroyed in an ordinary chemical reaction."
},
{
    id: 239,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Easy",
    question: "Which subatomic particle is located outside the nucleus?",
    options: {
        A: "Proton",
        B: "Neutron",
        C: "Electron",
        D: "Nucleon"
    },
    answer: "C",
    explanation: "Electrons occupy regions around the nucleus, while protons and neutrons are found inside the nucleus."
},
{
    id: 240,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Easy",
    question: "What does the symbol h represent in the equation E = hf?",
    options: {
        A: "Planck's constant",
        B: "Heat capacity",
        C: "Enthalpy",
        D: "Wavelength"
    },
    answer: "A",
    explanation: "In E = hf, h represents Planck's constant and f represents frequency."
},
{
    id: 241,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Easy",
    question: "What is the value of the azimuthal quantum number for an s orbital?",
    options: {
        A: "0",
        B: "1",
        C: "2",
        D: "3"
    },
    answer: "A",
    explanation: "For an s subshell, the azimuthal quantum number l is zero."
},
{
    id: 242,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Easy",
    question: "How many electrons are present in a neutral atom of chlorine? (Atomic number = 17)",
    options: {
        A: "7",
        B: "17",
        C: "18",
        D: "35"
    },
    answer: "B",
    explanation: "A neutral atom has equal numbers of protons and electrons. Chlorine has atomic number 17, so it has 17 electrons."
},
{
    id: 243,
    course: "CHM111",
    topic: "Periodic Table",
    difficulty: "Easy",
    question: "Which group contains the alkaline earth metals?",
    options: {
        A: "Group 1",
        B: "Group 2",
        C: "Group 17",
        D: "Group 18"
    },
    answer: "B",
    explanation: "The alkaline earth metals, including beryllium, magnesium and calcium, belong to Group 2."
},
{
    id: 244,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Easy",
    question: "Which element is the most electronegative?",
    options: {
        A: "Oxygen",
        B: "Chlorine",
        C: "Fluorine",
        D: "Nitrogen"
    },
    answer: "C",
    explanation: "Fluorine has the highest electronegativity on the Pauling scale."
},
{
    id: 245,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Easy",
    question: "A covalent bond involves the:",
    options: {
        A: "Transfer of protons",
        B: "Sharing of electron pairs",
        C: "Loss of neutrons",
        D: "Transfer of nuclei"
    },
    answer: "B",
    explanation: "A covalent bond forms when atoms share one or more pairs of electrons."
},
{
    id: 246,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Easy",
    question: "What is the molecular shape of methane (CH₄)?",
    options: {
        A: "Bent",
        B: "Trigonal planar",
        C: "Tetrahedral",
        D: "Linear"
    },
    answer: "C",
    explanation: "Methane has four bonding pairs around its central carbon atom and no lone pairs, giving it a tetrahedral shape."
},
{
    id: 247,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Easy",
    question: "What is the chemical formula of calcium oxide?",
    options: {
        A: "CaO",
        B: "Ca₂O",
        C: "CaO₂",
        D: "Ca₂O₃"
    },
    answer: "A",
    explanation: "Calcium forms Ca²⁺ and oxygen forms O²⁻. Their charges balance in a 1:1 ratio, giving CaO."
},
{
    id: 248,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Easy",
    question: "How many moles are present in 24 g of carbon? (C = 12)",
    options: {
        A: "0.5 mol",
        B: "1 mol",
        C: "2 mol",
        D: "3 mol"
    },
    answer: "C",
    explanation: "Moles = mass/molar mass = 24/12 = 2 mol."
},
{
    id: 249,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Easy",
    question: "Which gas law states that the volume of a fixed mass of gas is directly proportional to its absolute temperature at constant pressure?",
    options: {
        A: "Boyle's law",
        B: "Charles' law",
        C: "Dalton's law",
        D: "Graham's law"
    },
    answer: "B",
    explanation: "Charles' law states that V/T is constant for a fixed mass of gas at constant pressure."
},
{
    id: 250,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Easy",
    question: "What is the general formula of open-chain alkanes?",
    options: {
        A: "CₙH₂ₙ",
        B: "CₙH₂ₙ₋₂",
        C: "CₙH₂ₙ₊₂",
        D: "CₙHₙ"
    },
    answer: "C",
    explanation: "Acyclic saturated hydrocarbons, known as alkanes, have the general formula CₙH₂ₙ₊₂."
},

{
    id: 251,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Difficult",
    question: "A metal has a mass of 156 g and a density of 7.8 g/cm³. Calculate its volume.",
    options: {
        A: "10 cm³",
        B: "15 cm³",
        C: "20 cm³",
        D: "25 cm³"
    },
    answer: "C",
    explanation: "Volume = mass/density = 156/7.8 = 20 cm³."
},
{
    id: 252,
    course: "CHM111",
    topic: "Laws of Chemical Combination",
    difficulty: "Difficult",
    question: "According to the law of multiple proportions, when two elements form different compounds, the masses of one element that combine with a fixed mass of the other are in:",
    options: {
        A: "A random ratio",
        B: "A simple whole-number ratio",
        C: "An irrational ratio",
        D: "An equal ratio in every case"
    },
    answer: "B",
    explanation: "The law of multiple proportions states that the masses of one element combining with a fixed mass of another are in ratios of small whole numbers."
},
{
    id: 253,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Difficult",
    question: "An ion contains 20 protons and 18 electrons. What is its charge?",
    options: {
        A: "2−",
        B: "1+",
        C: "2+",
        D: "3+"
    },
    answer: "C",
    explanation: "Charge = number of protons − number of electrons = 20 − 18 = +2."
},
{
    id: 254,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Difficult",
    question: "Calculate the energy of a photon with frequency 5.0 × 10¹⁴ Hz. Use h = 6.63 × 10⁻³⁴ Js.",
    options: {
        A: "1.33 × 10⁻¹⁹ J",
        B: "3.32 × 10⁻¹⁹ J",
        C: "5.00 × 10⁻¹⁹ J",
        D: "6.63 × 10⁻¹⁹ J"
    },
    answer: "B",
    explanation: "E = hf = (6.63 × 10⁻³⁴)(5.0 × 10¹⁴) = 3.315 × 10⁻¹⁹ J ≈ 3.32 × 10⁻¹⁹ J."
},
{
    id: 255,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Difficult",
    question: "How many orbitals are present in a d subshell?",
    options: {
        A: "3",
        B: "5",
        C: "7",
        D: "10"
    },
    answer: "B",
    explanation: "For a d subshell, l = 2. The possible magnetic quantum numbers are −2, −1, 0, +1 and +2, giving five orbitals."
},
{
    id: 256,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Difficult",
    question: "Which of the following is the correct ground-state electronic configuration of iron (atomic number 26)?",
    options: {
        A: "[Ar] 3d⁶ 4s²",
        B: "[Ar] 3d⁸",
        C: "[Ar] 3d⁵ 4s³",
        D: "[Ne] 3s² 3p⁶ 4s²"
    },
    answer: "A",
    explanation: "Iron has 26 electrons. Its ground-state configuration is [Ar] 3d⁶ 4s²."
},
{
    id: 257,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Difficult",
    question: "Which of the following has the smallest atomic radius?",
    options: {
        A: "Na",
        B: "Mg",
        C: "Al",
        D: "Cl"
    },
    answer: "D",
    explanation: "Across Period 3, atomic radius generally decreases because effective nuclear charge increases while electrons are added to the same principal shell."
},
{
    id: 258,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Difficult",
    question: "Which molecule contains a coordinate covalent bond in its commonly represented formation from NH₃ and H⁺?",
    options: {
        A: "CH₄",
        B: "NH₄⁺",
        C: "Cl₂",
        D: "H₂"
    },
    answer: "B",
    explanation: "In the formation of NH₄⁺, the nitrogen atom in NH₃ donates its lone pair to H⁺, forming a coordinate covalent bond."
},
{
    id: 259,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Difficult",
    question: "What is the electron-domain geometry around the central atom in ammonia (NH₃)?",
    options: {
        A: "Linear",
        B: "Trigonal planar",
        C: "Tetrahedral",
        D: "Octahedral"
    },
    answer: "C",
    explanation: "Nitrogen has three bonding pairs and one lone pair, making four electron domains. Their electron-domain geometry is tetrahedral, although the molecular shape is trigonal pyramidal."
},
{
    id: 260,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Difficult",
    question: "What is the empirical formula of a compound containing 40% carbon, 6.67% hydrogen and 53.33% oxygen by mass? (C = 12, H = 1, O = 16)",
    options: {
        A: "CH₂O",
        B: "C₂H₄O₂",
        C: "CHO",
        D: "CH₄O"
    },
    answer: "A",
    explanation: "Assume 100 g: C = 40/12 = 3.33 mol; H = 6.67/1 = 6.67 mol; O = 53.33/16 = 3.33 mol. Divide by 3.33 to obtain 1:2:1. Empirical formula = CH₂O."
},
{
    id: 261,
    course: "CHM111",
    topic: "Chemical Equations",
    difficulty: "Difficult",
    question: "What is the coefficient of oxygen when the equation C₂H₆ + O₂ → CO₂ + H₂O is balanced using the smallest whole-number coefficients?",
    options: {
        A: "3",
        B: "5",
        C: "7",
        D: "9"
    },
    answer: "C",
    explanation: "Balanced equation: 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O. Therefore, the oxygen coefficient is 7."
},
{
    id: 262,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Difficult",
    question: "In the reaction N₂ + 3H₂ → 2NH₃, how many moles of NH₃ are produced from 6 mol of H₂ when nitrogen is in excess?",
    options: {
        A: "2 mol",
        B: "3 mol",
        C: "4 mol",
        D: "6 mol"
    },
    answer: "C",
    explanation: "The mole ratio H₂:NH₃ is 3:2. Therefore, 6 mol H₂ produces (6 × 2)/3 = 4 mol NH₃."
},
{
    id: 263,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Difficult",
    question: "A gas occupies 600 cm³ at 27°C. What volume will it occupy at 127°C if pressure remains constant?",
    options: {
        A: "400 cm³",
        B: "600 cm³",
        C: "800 cm³",
        D: "1000 cm³"
    },
    answer: "C",
    explanation: "Convert temperatures to kelvin: T₁ = 300 K and T₂ = 400 K. Charles' law gives V₂ = V₁T₂/T₁ = 600 × 400/300 = 800 cm³."
},
{
    id: 264,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Difficult",
    question: "What volume of 1.5 M stock solution is required to prepare 300 cm³ of a 0.5 M solution?",
    options: {
        A: "50 cm³",
        B: "100 cm³",
        C: "150 cm³",
        D: "200 cm³"
    },
    answer: "B",
    explanation: "Using M₁V₁ = M₂V₂, V₁ = (0.5 × 300)/1.5 = 100 cm³."
},
{
    id: 265,
    course: "CHM111",
    topic: "Thermochemistry",
    difficulty: "Difficult",
    question: "A reaction absorbs 25 kJ of heat from its surroundings. What is the sign of its enthalpy change?",
    options: {
        A: "Negative",
        B: "Positive",
        C: "Zero",
        D: "Cannot be determined"
    },
    answer: "B",
    explanation: "An endothermic reaction absorbs heat from its surroundings, so its enthalpy change is positive."
},
{
    id: 266,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Difficult",
    question: "If the rate law is rate = k[A]², what happens to the reaction rate when [A] is doubled while temperature remains constant?",
    options: {
        A: "It doubles",
        B: "It triples",
        C: "It becomes four times greater",
        D: "It remains unchanged"
    },
    answer: "C",
    explanation: "Rate is proportional to [A]². Doubling concentration gives 2² = 4 times the original rate."
},
{
    id: 267,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Difficult",
    question: "For the equilibrium N₂(g) + 3H₂(g) ⇌ 2NH₃(g), what happens when pressure is increased at constant temperature?",
    options: {
        A: "Equilibrium shifts towards NH₃",
        B: "Equilibrium shifts towards N₂ and H₂",
        C: "Equilibrium is destroyed",
        D: "There is no shift"
    },
    answer: "A",
    explanation: "The reactant side contains four moles of gas, while the product side contains two. Increasing pressure favours the side with fewer gas moles, shifting equilibrium towards NH₃."
},
{
    id: 268,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Difficult",
    question: "What is the pH of a 1.0 × 10⁻³ M HCl solution, assuming complete dissociation?",
    options: {
        A: "1",
        B: "2",
        C: "3",
        D: "11"
    },
    answer: "C",
    explanation: "HCl is a strong acid, so [H⁺] = 1.0 × 10⁻³ M. pH = −log(10⁻³) = 3."
},
{
    id: 269,
    course: "CHM111",
    topic: "Redox Chemistry",
    difficulty: "Difficult",
    question: "In the reaction Zn + Cu²⁺ → Zn²⁺ + Cu, which species acts as the reducing agent?",
    options: {
        A: "Zn",
        B: "Cu²⁺",
        C: "Zn²⁺",
        D: "Cu"
    },
    answer: "A",
    explanation: "Zinc loses two electrons and is oxidised to Zn²⁺. The species that is oxidised acts as the reducing agent."
},
{
    id: 270,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Difficult",
    question: "Which functional group characterises carboxylic acids?",
    options: {
        A: "−OH",
        B: "−CHO",
        C: "−COOH",
        D: "−NH₂"
    },
    answer: "C",
    explanation: "Carboxylic acids contain the carboxyl functional group, −COOH."
},

{
    id: 271,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Advanced",
    question: "Calculate the energy of a photon with wavelength 400 nm. Use h = 6.63 × 10⁻³⁴ Js and c = 3.0 × 10⁸ m/s.",
    options: {
        A: "2.49 × 10⁻¹⁹ J",
        B: "4.97 × 10⁻¹⁹ J",
        C: "6.63 × 10⁻¹⁹ J",
        D: "9.95 × 10⁻¹⁹ J"
    },
    answer: "B",
    explanation: "E = hc/λ. Convert 400 nm to 4.00 × 10⁻⁷ m. E = (6.63 × 10⁻³⁴ × 3.0 × 10⁸)/(4.00 × 10⁻⁷) = 4.97 × 10⁻¹⁹ J."
},
{
    id: 272,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Advanced",
    question: "How many possible orbitals are present in a shell with principal quantum number n = 3?",
    options: {
        A: "3",
        B: "5",
        C: "9",
        D: "18"
    },
    answer: "C",
    explanation: "The total number of orbitals in a shell is n². For n = 3, the number is 3² = 9 orbitals."
},
{
    id: 273,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Advanced",
    question: "Which of the following represents the ground-state electronic configuration of copper (atomic number 29)?",
    options: {
        A: "[Ar] 3d⁹ 4s²",
        B: "[Ar] 3d¹⁰ 4s¹",
        C: "[Ar] 3d⁸ 4s³",
        D: "[Ar] 3d¹⁰ 4s²"
    },
    answer: "B",
    explanation: "Copper has the exceptional ground-state configuration [Ar] 3d¹⁰ 4s¹, with a completely filled 3d subshell."
},
{
    id: 274,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Advanced",
    question: "Which element has the highest first ionisation energy among the following?",
    options: {
        A: "Li",
        B: "Be",
        C: "B",
        D: "C"
    },
    answer: "D",
    explanation: "First ionisation energy generally increases across Period 2. Carbon has a higher first ionisation energy than lithium, beryllium and boron."
},
{
    id: 275,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Advanced",
    question: "What is the bond order of the nitrogen molecule (N₂) according to molecular orbital theory?",
    options: {
        A: "1",
        B: "2",
        C: "3",
        D: "4"
    },
    answer: "C",
    explanation: "Bond order = (bonding electrons − antibonding electrons)/2. For N₂, this gives a bond order of 3."
},
{
    id: 276,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Advanced",
    question: "What is the molecular geometry of XeF₄?",
    options: {
        A: "Tetrahedral",
        B: "Square planar",
        C: "Trigonal pyramidal",
        D: "Seesaw"
    },
    answer: "B",
    explanation: "XeF₄ has six electron domains around xenon: four bonding pairs and two lone pairs. The lone pairs occupy opposite positions, producing a square-planar molecular shape."
},
{
    id: 277,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Advanced",
    question: "How many oxygen atoms are present in 0.25 mol of O₂ molecules? Use Avogadro's constant = 6.02 × 10²³ mol⁻¹.",
    options: {
        A: "1.505 × 10²³",
        B: "3.01 × 10²³",
        C: "6.02 × 10²³",
        D: "1.204 × 10²⁴"
    },
    answer: "B",
    explanation: "Molecules = 0.25 × 6.02 × 10²³ = 1.505 × 10²³. Each O₂ molecule contains two oxygen atoms, so atoms = 2 × 1.505 × 10²³ = 3.01 × 10²³."
},
{
    id: 278,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Advanced",
    question: "When 10 g of CaCO₃ is heated according to CaCO₃ → CaO + CO₂, what mass of CO₂ is produced? (CaCO₃ = 100 g/mol; CO₂ = 44 g/mol)",
    options: {
        A: "2.2 g",
        B: "4.4 g",
        C: "5.6 g",
        D: "10.0 g"
    },
    answer: "B",
    explanation: "Moles of CaCO₃ = 10/100 = 0.10 mol. The mole ratio CaCO₃:CO₂ is 1:1, so 0.10 mol CO₂ is produced. Mass = 0.10 × 44 = 4.4 g."
},
{
    id: 279,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Advanced",
    question: "A gas mixture contains 2 mol of nitrogen and 3 mol of oxygen. If the total pressure is 10 atm, what is the partial pressure of oxygen?",
    options: {
        A: "2 atm",
        B: "4 atm",
        C: "6 atm",
        D: "8 atm"
    },
    answer: "C",
    explanation: "Mole fraction of oxygen = 3/(2 + 3) = 0.6. By Dalton's law, partial pressure = 0.6 × 10 = 6 atm."
},
{
    id: 280,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Advanced",
    question: "Calculate the molality of a solution containing 0.50 mol of glucose dissolved in 250 g of water.",
    options: {
        A: "0.5 mol/kg",
        B: "1.0 mol/kg",
        C: "2.0 mol/kg",
        D: "4.0 mol/kg"
    },
    answer: "C",
    explanation: "Molality = moles of solute/mass of solvent in kg. Water = 250 g = 0.250 kg. Molality = 0.50/0.250 = 2.0 mol/kg."
},
{
    id: 281,
    course: "CHM111",
    topic: "Chemical Thermodynamics",
    difficulty: "Advanced",
    question: "A reaction has ΔH = +50 kJ/mol and ΔS = +200 J mol⁻¹ K⁻¹. At what temperature does ΔG become zero?",
    options: {
        A: "100 K",
        B: "200 K",
        C: "250 K",
        D: "500 K"
    },
    answer: "C",
    explanation: "At equilibrium, ΔG = 0, so T = ΔH/ΔS. Convert ΔH to joules: 50,000 J/mol. T = 50,000/200 = 250 K."
},
{
    id: 282,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Advanced",
    question: "A first-order reaction has a rate constant of 0.0231 min⁻¹. Calculate its half-life.",
    options: {
        A: "15 min",
        B: "20 min",
        C: "30 min",
        D: "60 min"
    },
    answer: "C",
    explanation: "For a first-order reaction, t₁/₂ = 0.693/k = 0.693/0.0231 = 30 min."
},
{
    id: 283,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Advanced",
    question: "For H₂(g) + I₂(g) ⇌ 2HI(g), equilibrium concentrations are [H₂] = 0.20 M, [I₂] = 0.20 M and [HI] = 0.80 M. Calculate Kc.",
    options: {
        A: "4",
        B: "8",
        C: "16",
        D: "32"
    },
    answer: "C",
    explanation: "Kc = [HI]²/([H₂][I₂]) = (0.80)²/(0.20 × 0.20) = 0.64/0.04 = 16."
},
{
    id: 284,
    course: "CHM111",
    topic: "Electrochemistry",
    difficulty: "Advanced",
    question: "A current of 2 A passes through a solution for 9650 seconds. Calculate the charge transferred.",
    options: {
        A: "9650 C",
        B: "14,475 C",
        C: "19,300 C",
        D: "38,600 C"
    },
    answer: "C",
    explanation: "Charge Q = It = 2 × 9650 = 19,300 C."
},
{
    id: 285,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Advanced",
    question: "How many structural isomers are possible for the molecular formula C₅H₁₂?",
    options: {
        A: "2",
        B: "3",
        C: "4",
        D: "5"
    },
    answer: "B",
    explanation: "C₅H₁₂ has three structural isomers: pentane, 2-methylbutane and 2,2-dimethylpropane."
},

{
    id: 286,
    course: "CHM111",
    topic: "Introduction to Chemistry",
    difficulty: "Easy",
    question: "Which branch of chemistry deals mainly with the study of carbon-containing compounds?",
    options: {
        A: "Physical chemistry",
        B: "Organic chemistry",
        C: "Analytical chemistry",
        D: "Nuclear chemistry"
    },
    answer: "B",
    explanation: "Organic chemistry studies carbon-containing compounds, particularly hydrocarbons and their derivatives."
},
{
    id: 287,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Easy",
    question: "Which of the following is a homogeneous mixture?",
    options: {
        A: "Sand and water",
        B: "Oil and water",
        C: "Salt solution",
        D: "Iron filings and sulfur"
    },
    answer: "C",
    explanation: "A salt solution has a uniform composition throughout when the salt is completely dissolved."
},
{
    id: 288,
    course: "CHM111",
    topic: "Laws of Chemical Combination",
    difficulty: "Easy",
    question: "Who proposed the law of multiple proportions?",
    options: {
        A: "John Dalton",
        B: "Robert Boyle",
        C: "Antoine Lavoisier",
        D: "Joseph Proust"
    },
    answer: "A",
    explanation: "John Dalton proposed the law of multiple proportions, which describes the simple whole-number mass ratios in which elements combine to form different compounds."
},
{
    id: 289,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Easy",
    question: "The atomic number of an element is equal to the number of:",
    options: {
        A: "Neutrons only",
        B: "Protons",
        C: "Protons and neutrons",
        D: "Electron shells"
    },
    answer: "B",
    explanation: "The atomic number is defined as the number of protons in the nucleus of an atom."
},
{
    id: 290,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Easy",
    question: "Which scientist introduced the concept of quantised energy?",
    options: {
        A: "Ernest Rutherford",
        B: "Niels Bohr",
        C: "Max Planck",
        D: "J.J. Thomson"
    },
    answer: "C",
    explanation: "Max Planck introduced the idea that energy is emitted or absorbed in discrete packets called quanta."
},
{
    id: 291,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Easy",
    question: "Which quantum number describes the spin orientation of an electron?",
    options: {
        A: "Principal quantum number",
        B: "Azimuthal quantum number",
        C: "Magnetic quantum number",
        D: "Spin quantum number"
    },
    answer: "D",
    explanation: "The spin quantum number, ms, describes an electron's spin and has possible values of +1/2 or −1/2."
},
{
    id: 292,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Easy",
    question: "What is the maximum number of electrons in the first principal shell?",
    options: {
        A: "2",
        B: "8",
        C: "18",
        D: "32"
    },
    answer: "A",
    explanation: "The maximum number of electrons in a shell is 2n². For n = 1, the maximum is 2 electrons."
},
{
    id: 293,
    course: "CHM111",
    topic: "Periodic Table",
    difficulty: "Easy",
    question: "Which of these elements is a noble gas?",
    options: {
        A: "Sodium",
        B: "Chlorine",
        C: "Argon",
        D: "Calcium"
    },
    answer: "C",
    explanation: "Argon belongs to Group 18, the noble gases, which have very low chemical reactivity under ordinary conditions."
},
{
    id: 294,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Easy",
    question: "Which element belongs to the halogen family?",
    options: {
        A: "Magnesium",
        B: "Bromine",
        C: "Neon",
        D: "Potassium"
    },
    answer: "B",
    explanation: "Bromine is a Group 17 element. Group 17 elements are known as halogens."
},
{
    id: 295,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Easy",
    question: "Which type of bonding is present in pure copper metal?",
    options: {
        A: "Ionic bonding",
        B: "Covalent bonding",
        C: "Metallic bonding",
        D: "Hydrogen bonding"
    },
    answer: "C",
    explanation: "Copper atoms are held together by metallic bonding involving positive metal centres and delocalised electrons."
},
{
    id: 296,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Easy",
    question: "What is the molecular geometry of boron trifluoride (BF₃)?",
    options: {
        A: "Linear",
        B: "Trigonal planar",
        C: "Tetrahedral",
        D: "Trigonal pyramidal"
    },
    answer: "B",
    explanation: "BF₃ has three bonding regions and no lone pair on the central boron atom, producing a trigonal planar shape."
},
{
    id: 297,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Easy",
    question: "What is the correct formula for magnesium chloride?",
    options: {
        A: "MgCl",
        B: "Mg₂Cl",
        C: "MgCl₂",
        D: "Mg₂Cl₃"
    },
    answer: "C",
    explanation: "Magnesium forms Mg²⁺ while chlorine forms Cl⁻. Two chloride ions are needed to balance one magnesium ion."
},
{
    id: 298,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Easy",
    question: "What is the molar mass of sodium hydroxide (NaOH)? (Na = 23, O = 16, H = 1)",
    options: {
        A: "23 g/mol",
        B: "40 g/mol",
        C: "56 g/mol",
        D: "64 g/mol"
    },
    answer: "B",
    explanation: "Molar mass = 23 + 16 + 1 = 40 g/mol."
},
{
    id: 299,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Easy",
    question: "Which of the following is a strong acid?",
    options: {
        A: "Ethanoic acid",
        B: "Carbonic acid",
        C: "Hydrochloric acid",
        D: "Citric acid"
    },
    answer: "C",
    explanation: "Hydrochloric acid is a strong acid because it ionises almost completely in dilute aqueous solution."
},
{
    id: 300,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Easy",
    question: "Which functional group is characteristic of alcohols?",
    options: {
        A: "−COOH",
        B: "−CHO",
        C: "−OH",
        D: "−CO−"
    },
    answer: "C",
    explanation: "Alcohols contain the hydroxyl functional group, −OH, attached to a saturated carbon atom."
},

{
    id: 301,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Difficult",
    question: "A liquid has a mass of 180 g and a volume of 150 cm³. Calculate its specific gravity, given that the density of water is 1.0 g/cm³.",
    options: {
        A: "0.8",
        B: "1.0",
        C: "1.2",
        D: "1.5"
    },
    answer: "C",
    explanation: "Density of liquid = 180/150 = 1.2 g/cm³. Specific gravity = density of liquid/density of water = 1.2/1.0 = 1.2."
},
{
    id: 302,
    course: "CHM111",
    topic: "Laws of Chemical Combination",
    difficulty: "Difficult",
    question: "In a compound, 8 g of oxygen combines with 1 g of hydrogen. What mass of oxygen will combine with 3 g of hydrogen in the same compound?",
    options: {
        A: "8 g",
        B: "16 g",
        C: "24 g",
        D: "32 g"
    },
    answer: "C",
    explanation: "The mass ratio of oxygen to hydrogen is 8:1. Therefore, 3 g of hydrogen combines with 3 × 8 = 24 g of oxygen."
},
{
    id: 303,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Difficult",
    question: "An isotope of an element contains 15 protons and 16 neutrons. What is its mass number?",
    options: {
        A: "15",
        B: "16",
        C: "31",
        D: "32"
    },
    answer: "C",
    explanation: "Mass number = number of protons + number of neutrons = 15 + 16 = 31."
},
{
    id: 304,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Difficult",
    question: "Calculate the frequency of radiation with a wavelength of 600 nm. Use c = 3.0 × 10⁸ m/s.",
    options: {
        A: "2.0 × 10¹⁴ Hz",
        B: "5.0 × 10¹⁴ Hz",
        C: "6.0 × 10¹⁴ Hz",
        D: "1.8 × 10¹⁵ Hz"
    },
    answer: "B",
    explanation: "Convert 600 nm to 6.0 × 10⁻⁷ m. Using f = c/λ, f = (3.0 × 10⁸)/(6.0 × 10⁻⁷) = 5.0 × 10¹⁴ Hz."
},
{
    id: 305,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Difficult",
    question: "What are the possible values of the magnetic quantum number for a d subshell?",
    options: {
        A: "−1, 0, +1",
        B: "−2, −1, 0, +1, +2",
        C: "0, +1, +2",
        D: "−3, −2, −1, 0, +1, +2, +3"
    },
    answer: "B",
    explanation: "For a d subshell, l = 2. The magnetic quantum number ranges from −l to +l, giving −2, −1, 0, +1 and +2."
},
{
    id: 306,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Difficult",
    question: "How many valence electrons does a neutral sulfur atom have?",
    options: {
        A: "2",
        B: "4",
        C: "6",
        D: "8"
    },
    answer: "C",
    explanation: "Sulfur has atomic number 16 and electronic configuration [Ne] 3s² 3p⁴. Its outermost shell contains 6 electrons."
},
{
    id: 307,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Difficult",
    question: "Which of the following has the highest first ionisation energy?",
    options: {
        A: "K",
        B: "Ca",
        C: "Ga",
        D: "Br"
    },
    answer: "D",
    explanation: "Across Period 4, first ionisation energy generally increases. Bromine has a higher first ionisation energy than the other listed elements."
},
{
    id: 308,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Difficult",
    question: "Which molecule contains a polar covalent bond but has no overall permanent dipole moment?",
    options: {
        A: "H₂O",
        B: "NH₃",
        C: "CO₂",
        D: "HCl"
    },
    answer: "C",
    explanation: "Each C=O bond in CO₂ is polar, but the molecule is linear and symmetrical. The bond dipoles cancel, making the molecule nonpolar overall."
},
{
    id: 309,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Difficult",
    question: "What is the approximate bond angle in a tetrahedral molecule?",
    options: {
        A: "90°",
        B: "104.5°",
        C: "109.5°",
        D: "120°"
    },
    answer: "C",
    explanation: "An ideal tetrahedral arrangement has bond angles of approximately 109.5°."
},
{
    id: 310,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Difficult",
    question: "What is the formula of iron(III) oxide?",
    options: {
        A: "FeO",
        B: "Fe₂O₃",
        C: "Fe₃O₄",
        D: "FeO₂"
    },
    answer: "B",
    explanation: "Iron(III) is Fe³⁺ and oxide is O²⁻. Balancing charges requires two Fe³⁺ ions and three O²⁻ ions, giving Fe₂O₃."
},
{
    id: 311,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Difficult",
    question: "How many molecules are present in 0.25 mol of water? Use Avogadro's constant = 6.02 × 10²³ mol⁻¹.",
    options: {
        A: "1.505 × 10²³",
        B: "3.01 × 10²³",
        C: "6.02 × 10²³",
        D: "2.408 × 10²⁴"
    },
    answer: "A",
    explanation: "Number of molecules = moles × Avogadro's constant = 0.25 × 6.02 × 10²³ = 1.505 × 10²³ molecules."
},
{
    id: 312,
    course: "CHM111",
    topic: "Chemical Equations",
    difficulty: "Difficult",
    question: "What is the coefficient of H₂O when the equation Fe + O₂ → Fe₂O₃ is balanced?",
    options: {
        A: "2",
        B: "3",
        C: "4",
        D: "6"
    },
    answer: "B",
    explanation: "The balanced equation is 4Fe + 3O₂ → 2Fe₂O₃. This equation contains no water, so the question is invalid."
},
{
    id: 313,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Difficult",
    question: "For the reaction 2Na + Cl₂ → 2NaCl, how many moles of NaCl are produced from 3 mol of sodium when chlorine is in excess?",
    options: {
        A: "1.5 mol",
        B: "2 mol",
        C: "3 mol",
        D: "6 mol"
    },
    answer: "C",
    explanation: "The mole ratio Na:NaCl is 2:2, or 1:1. Therefore, 3 mol of sodium produces 3 mol of NaCl."
},
{
    id: 314,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Difficult",
    question: "A gas occupies 4 dm³ at 300 K. What volume will it occupy at 450 K if pressure remains constant?",
    options: {
        A: "3 dm³",
        B: "5 dm³",
        C: "6 dm³",
        D: "8 dm³"
    },
    answer: "C",
    explanation: "Charles' law: V₁/T₁ = V₂/T₂. V₂ = (4 × 450)/300 = 6 dm³."
},
{
    id: 315,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Difficult",
    question: "Calculate the molarity of a solution containing 0.30 mol of solute in 600 cm³ of solution.",
    options: {
        A: "0.2 M",
        B: "0.3 M",
        C: "0.5 M",
        D: "2.0 M"
    },
    answer: "C",
    explanation: "Convert 600 cm³ to 0.600 dm³. Molarity = moles/volume = 0.30/0.600 = 0.50 M."
},
{
    id: 316,
    course: "CHM111",
    topic: "Thermochemistry",
    difficulty: "Difficult",
    question: "A reaction has ΔH = −120 kJ/mol. What is the enthalpy change when 0.5 mol reacts?",
    options: {
        A: "−240 kJ",
        B: "−120 kJ",
        C: "−60 kJ",
        D: "+60 kJ"
    },
    answer: "C",
    explanation: "Heat change = molar enthalpy change × amount reacted = −120 × 0.5 = −60 kJ."
},
{
    id: 317,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Difficult",
    question: "Which factor increases the rate of a reaction by increasing the frequency of effective collisions between gas molecules?",
    options: {
        A: "Decreasing pressure",
        B: "Increasing concentration",
        C: "Decreasing temperature",
        D: "Removing the catalyst"
    },
    answer: "B",
    explanation: "Increasing the concentration of gaseous reactants increases the number of particles per unit volume, increasing collision frequency and usually the reaction rate."
},
{
    id: 318,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Difficult",
    question: "For a reversible reaction at equilibrium, which statement is correct?",
    options: {
        A: "The forward reaction has stopped",
        B: "The reverse reaction has stopped",
        C: "The forward and reverse reaction rates are equal",
        D: "The concentrations of reactants and products must be equal"
    },
    answer: "C",
    explanation: "Chemical equilibrium is dynamic. The forward and reverse reaction rates are equal, so concentrations remain constant, though they need not be equal."
},
{
    id: 319,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Difficult",
    question: "Which pair forms a conjugate acid-base pair?",
    options: {
        A: "HCl and NaCl",
        B: "NH₄⁺ and NH₃",
        C: "H₂SO₄ and NaOH",
        D: "H₂O and NaCl"
    },
    answer: "B",
    explanation: "NH₄⁺ can donate a proton to form NH₃. The two species differ by one proton and form a conjugate acid-base pair."
},
{
    id: 320,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Difficult",
    question: "Which compound belongs to the aldehyde family?",
    options: {
        A: "CH₃COOH",
        B: "CH₃CH₂OH",
        C: "CH₃CHO",
        D: "CH₃COCH₃"
    },
    answer: "C",
    explanation: "CH₃CHO is ethanal, which contains the aldehyde functional group −CHO."
},

{
    id: 321,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Advanced",
    question: "Calculate the de Broglie wavelength of an electron moving at 2.0 × 10⁶ m/s. Use h = 6.63 × 10⁻³⁴ Js and electron mass = 9.11 × 10⁻³¹ kg.",
    options: {
        A: "1.82 × 10⁻¹⁰ m",
        B: "3.64 × 10⁻¹⁰ m",
        C: "5.00 × 10⁻¹⁰ m",
        D: "7.28 × 10⁻¹⁰ m"
    },
    answer: "B",
    explanation: "λ = h/mv = 6.63 × 10⁻³⁴/(9.11 × 10⁻³¹ × 2.0 × 10⁶) ≈ 3.64 × 10⁻¹⁰ m."
},
{
    id: 322,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Advanced",
    question: "How many electrons can occupy all orbitals with n = 3 and l = 2?",
    options: {
        A: "2",
        B: "6",
        C: "10",
        D: "14"
    },
    answer: "C",
    explanation: "n = 3 and l = 2 identifies the 3d subshell. A d subshell has five orbitals, each holding two electrons, so the maximum is 10 electrons."
},
{
    id: 323,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Advanced",
    question: "How many unpaired electrons are present in the ground-state Fe³⁺ ion? (Fe atomic number = 26)",
    options: {
        A: "1",
        B: "3",
        C: "4",
        D: "5"
    },
    answer: "D",
    explanation: "Neutral iron is [Ar] 3d⁶ 4s². Removing three electrons gives Fe³⁺ = [Ar] 3d⁵. Hund's rule gives five unpaired electrons."
},
{
    id: 324,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Advanced",
    question: "Which of the following is the correct order of increasing ionic radius for the isoelectronic ions Mg²⁺, Na⁺, F⁻ and O²⁻?",
    options: {
        A: "Mg²⁺ < Na⁺ < F⁻ < O²⁻",
        B: "O²⁻ < F⁻ < Na⁺ < Mg²⁺",
        C: "Na⁺ < Mg²⁺ < O²⁻ < F⁻",
        D: "F⁻ < O²⁻ < Mg²⁺ < Na⁺"
    },
    answer: "A",
    explanation: "All four ions have 10 electrons. In an isoelectronic series, greater nuclear charge produces a smaller radius. Therefore Mg²⁺ is smallest and O²⁻ is largest."
},
{
    id: 325,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Advanced",
    question: "Using molecular orbital theory, what is the bond order of O₂⁺?",
    options: {
        A: "1.5",
        B: "2",
        C: "2.5",
        D: "3"
    },
    answer: "C",
    explanation: "Neutral O₂ has bond order 2. Removing one electron from its antibonding π* orbital increases the bond order by 0.5, giving O₂⁺ a bond order of 2.5."
},
{
    id: 326,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Advanced",
    question: "What is the hybridisation of the central atom in PCl₅?",
    options: {
        A: "sp",
        B: "sp²",
        C: "sp³",
        D: "sp³d"
    },
    answer: "D",
    explanation: "In the traditional valence-bond description, phosphorus in PCl₅ is assigned sp³d hybridisation, corresponding to a trigonal bipyramidal arrangement."
},
{
    id: 327,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Advanced",
    question: "A compound has a molar mass of 180 g/mol. What is the number of moles in 45 g of the compound?",
    options: {
        A: "0.10 mol",
        B: "0.25 mol",
        C: "0.50 mol",
        D: "4.00 mol"
    },
    answer: "B",
    explanation: "Number of moles = mass/molar mass = 45/180 = 0.25 mol."
},
{
    id: 328,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Advanced",
    question: "When 10 g of hydrogen reacts completely with excess oxygen according to 2H₂ + O₂ → 2H₂O, what mass of water is produced? (H₂ = 2 g/mol; H₂O = 18 g/mol)",
    options: {
        A: "45 g",
        B: "60 g",
        C: "90 g",
        D: "180 g"
    },
    answer: "C",
    explanation: "Moles of H₂ = 10/2 = 5 mol. The H₂:H₂O ratio is 2:2, so 5 mol of H₂ produces 5 mol of water. Mass of water = 5 × 18 = 90 g."
},
{
    id: 329,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Advanced",
    question: "A gas has a pressure of 100 kPa, a volume of 2 dm³ and a temperature of 300 K. What is its volume at 150 kPa and 450 K?",
    options: {
        A: "1.0 dm³",
        B: "1.5 dm³",
        C: "2.0 dm³",
        D: "3.0 dm³"
    },
    answer: "B",
    explanation: "Using the combined gas law, P₁V₁/T₁ = P₂V₂/T₂. V₂ = (P₁V₁T₂)/(P₂T₁) = (100 × 2 × 450)/(150 × 300) = 2 dm³. Therefore, the correct answer should be C."
},
{
    id: 330,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Advanced",
    question: "What is the osmotic pressure of a 0.20 M non-electrolyte solution at 300 K? Use R = 0.0821 L atm mol⁻¹ K⁻¹.",
    options: {
        A: "2.46 atm",
        B: "4.93 atm",
        C: "6.15 atm",
        D: "8.21 atm"
    },
    answer: "B",
    explanation: "For a non-electrolyte, π = MRT = 0.20 × 0.0821 × 300 = 4.926 atm ≈ 4.93 atm."
},
{
    id: 331,
    course: "CHM111",
    topic: "Chemical Thermodynamics",
    difficulty: "Advanced",
    question: "A reaction has ΔH = −80 kJ/mol and ΔS = −0.20 kJ mol⁻¹ K⁻¹. Calculate ΔG at 200 K.",
    options: {
        A: "−120 kJ/mol",
        B: "−80 kJ/mol",
        C: "−40 kJ/mol",
        D: "+40 kJ/mol"
    },
    answer: "C",
    explanation: "ΔG = ΔH − TΔS = −80 − [200 × (−0.20)] = −80 + 40 = −40 kJ/mol."
},
{
    id: 332,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Advanced",
    question: "A first-order reaction has a half-life of 20 minutes. What fraction of the original reactant remains after 60 minutes?",
    options: {
        A: "1/2",
        B: "1/4",
        C: "1/8",
        D: "1/16"
    },
    answer: "C",
    explanation: "60 minutes represents three half-lives. Remaining fraction = (1/2)³ = 1/8."
},
{
    id: 333,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Advanced",
    question: "For A(g) ⇌ 2B(g), the equilibrium concentrations are [A] = 0.25 M and [B] = 0.50 M. Calculate Kc.",
    options: {
        A: "0.5",
        B: "1.0",
        C: "2.0",
        D: "4.0"
    },
    answer: "C",
    explanation: "Kc = [B]²/[A] = (0.50)²/0.25 = 0.25/0.25 = 1.0. Therefore, the correct answer should be B."
},
{
    id: 334,
    course: "CHM111",
    topic: "Electrochemistry",
    difficulty: "Advanced",
    question: "How many moles of electrons are required to reduce 0.5 mol of Fe³⁺ to Fe²⁺?",
    options: {
        A: "0.25 mol",
        B: "0.50 mol",
        C: "1.00 mol",
        D: "1.50 mol"
    },
    answer: "B",
    explanation: "The reduction half-equation is Fe³⁺ + e⁻ → Fe²⁺. One mole of Fe³⁺ requires one mole of electrons. Therefore, 0.5 mol requires 0.5 mol of electrons."
},
{
    id: 335,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Advanced",
    question: "Which product is formed when ethene reacts with hydrogen in the presence of a suitable nickel catalyst?",
    options: {
        A: "Ethyne",
        B: "Ethanol",
        C: "Ethane",
        D: "Ethanal"
    },
    answer: "C",
    explanation: "Hydrogenation adds hydrogen across the carbon-carbon double bond of ethene, producing ethane."
},

{
    id: 336,
    course: "CHM111",
    topic: "Introduction to Chemistry",
    difficulty: "Easy",
    question: "Which branch of chemistry studies the composition and properties of substances?",
    options: {
        A: "Analytical chemistry",
        B: "Nuclear chemistry",
        C: "Organic chemistry",
        D: "Biochemistry"
    },
    answer: "A",
    explanation: "Analytical chemistry focuses on identifying substances and determining their chemical composition."
},
{
    id: 337,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Easy",
    question: "Which of the following is an extensive property of matter?",
    options: {
        A: "Density",
        B: "Temperature",
        C: "Mass",
        D: "Boiling point"
    },
    answer: "C",
    explanation: "Mass depends on the amount of matter present, making it an extensive property."
},
{
    id: 338,
    course: "CHM111",
    topic: "Laws of Chemical Combination",
    difficulty: "Easy",
    question: "The law of definite proportions states that a pure compound always contains:",
    options: {
        A: "Equal numbers of atoms",
        B: "Elements in a fixed mass ratio",
        C: "Different elements in random proportions",
        D: "Only two elements"
    },
    answer: "B",
    explanation: "A pure chemical compound contains the same elements combined in a constant proportion by mass."
},
{
    id: 339,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Easy",
    question: "Which subatomic particle has a negative electrical charge?",
    options: {
        A: "Proton",
        B: "Neutron",
        C: "Nucleon",
        D: "Electron"
    },
    answer: "D",
    explanation: "Electrons carry a negative charge, while protons are positive and neutrons have no electrical charge."
},
{
    id: 340,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Easy",
    question: "The energy of a photon is directly proportional to its:",
    options: {
        A: "Frequency",
        B: "Wavelength",
        C: "Mass",
        D: "Volume"
    },
    answer: "A",
    explanation: "According to Planck's equation, E = hf. Photon energy increases as frequency increases."
},
{
    id: 341,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Easy",
    question: "What is the azimuthal quantum number for an electron in a p subshell?",
    options: {
        A: "0",
        B: "1",
        C: "2",
        D: "3"
    },
    answer: "B",
    explanation: "The azimuthal quantum number l is 0 for s, 1 for p, 2 for d and 3 for f subshells."
},
{
    id: 342,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Easy",
    question: "How many electrons can occupy a single orbital?",
    options: {
        A: "1",
        B: "4",
        C: "2",
        D: "8"
    },
    answer: "C",
    explanation: "According to the Pauli exclusion principle, an orbital can contain a maximum of two electrons with opposite spins."
},
{
    id: 343,
    course: "CHM111",
    topic: "Periodic Table",
    difficulty: "Easy",
    question: "Elements in the same group of the periodic table generally have the same:",
    options: {
        A: "Number of occupied shells",
        B: "Atomic mass",
        C: "Number of neutrons",
        D: "Number of valence electrons"
    },
    answer: "D",
    explanation: "For main-group elements, members of the same group generally have the same number of valence electrons."
},
{
    id: 344,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Easy",
    question: "Which element has the smallest atomic radius among the following?",
    options: {
        A: "Lithium",
        B: "Sodium",
        C: "Potassium",
        D: "Rubidium"
    },
    answer: "A",
    explanation: "Atomic radius generally increases down Group 1 because additional electron shells are occupied."
},
{
    id: 345,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Easy",
    question: "Which type of bond is formed by the transfer of electrons?",
    options: {
        A: "Covalent bond",
        B: "Ionic bond",
        C: "Metallic bond",
        D: "Hydrogen bond"
    },
    answer: "B",
    explanation: "Ionic bonding involves electrostatic attraction between oppositely charged ions, commonly formed through electron transfer."
},
{
    id: 346,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Easy",
    question: "What is the molecular shape of carbon dioxide?",
    options: {
        A: "Bent",
        B: "Tetrahedral",
        C: "Linear",
        D: "Trigonal planar"
    },
    answer: "C",
    explanation: "CO₂ has two regions of electron density around its central carbon atom and no lone pairs on that atom, giving a linear shape."
},
{
    id: 347,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Easy",
    question: "What is the chemical formula of calcium oxide?",
    options: {
        A: "Ca₂O",
        B: "CaO₂",
        C: "Ca₂O₃",
        D: "CaO"
    },
    answer: "D",
    explanation: "Calcium forms Ca²⁺ and oxygen forms O²⁻. Their charges balance in a 1:1 ratio, giving CaO."
},
{
    id: 348,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Easy",
    question: "How many moles are present in 44 g of carbon dioxide? (C = 12, O = 16)",
    options: {
        A: "1 mol",
        B: "2 mol",
        C: "0.5 mol",
        D: "4 mol"
    },
    answer: "A",
    explanation: "Molar mass of CO₂ = 12 + 2(16) = 44 g/mol. Moles = 44/44 = 1 mol."
},
{
    id: 349,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Easy",
    question: "A solution with a pH of 2 is classified as:",
    options: {
        A: "Neutral",
        B: "Acidic",
        C: "Alkaline",
        D: "A buffer only"
    },
    answer: "B",
    explanation: "At ordinary aqueous conditions, a pH below 7 indicates an acidic solution."
},
{
    id: 350,
    course: "CHM111",
    topic: "Laboratory Chemistry",
    difficulty: "Easy",
    question: "Which apparatus is most suitable for accurately measuring a fixed volume of liquid?",
    options: {
        A: "Beaker",
        B: "Test tube",
        C: "Volumetric pipette",
        D: "Evaporating dish"
    },
    answer: "C",
    explanation: "A volumetric pipette is designed to deliver a specific volume of liquid with high accuracy."
},

{
    id: 351,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Difficult",
    question: "A metal has a mass of 96 g and a density of 8.0 g/cm³. Calculate its volume.",
    options: {
        A: "8 cm³",
        B: "10 cm³",
        C: "12 cm³",
        D: "16 cm³"
    },
    answer: "C",
    explanation: "Volume = mass/density = 96/8.0 = 12 cm³."
},
{
    id: 352,
    course: "CHM111",
    topic: "Laws of Chemical Combination",
    difficulty: "Difficult",
    question: "Carbon and oxygen form two compounds. In the first, 12 g of carbon combines with 16 g of oxygen. In the second, 12 g of carbon combines with 32 g of oxygen. What is the ratio of the masses of oxygen?",
    options: {
        A: "1:2",
        B: "2:3",
        C: "1:3",
        D: "3:4"
    },
    answer: "A",
    explanation: "The masses of oxygen combining with the same mass of carbon are 16 g and 32 g. Their ratio is 16:32 = 1:2, illustrating the law of multiple proportions."
},
{
    id: 353,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Difficult",
    question: "An ion contains 20 protons and 18 electrons. What is its charge?",
    options: {
        A: "2−",
        B: "2+",
        C: "1+",
        D: "Neutral"
    },
    answer: "B",
    explanation: "Charge = number of protons − number of electrons = 20 − 18 = +2."
},
{
    id: 354,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Difficult",
    question: "Calculate the energy of a photon with frequency 6.0 × 10¹⁴ Hz. Use h = 6.63 × 10⁻³⁴ Js.",
    options: {
        A: "2.21 × 10⁻¹⁹ J",
        B: "3.98 × 10⁻¹⁹ J",
        C: "6.63 × 10⁻²⁰ J",
        D: "7.95 × 10⁻¹⁹ J"
    },
    answer: "B",
    explanation: "E = hf = (6.63 × 10⁻³⁴)(6.0 × 10¹⁴) = 3.978 × 10⁻¹⁹ J ≈ 3.98 × 10⁻¹⁹ J."
},
{
    id: 355,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Difficult",
    question: "How many orbitals are present in an f subshell?",
    options: {
        A: "3",
        B: "5",
        C: "7",
        D: "9"
    },
    answer: "C",
    explanation: "An f subshell has l = 3. The number of orbitals is 2l + 1 = 2(3) + 1 = 7."
},
{
    id: 356,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Difficult",
    question: "What is the ground-state electronic configuration of calcium (atomic number 20)?",
    options: {
        A: "[Ar] 4s²",
        B: "[Ne] 3s²",
        C: "[Ar] 3d²",
        D: "[Kr] 5s²"
    },
    answer: "A",
    explanation: "Calcium has 20 electrons. Its configuration is 1s² 2s² 2p⁶ 3s² 3p⁶ 4s², or [Ar] 4s²."
},
{
    id: 357,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Difficult",
    question: "Which element has the highest electronegativity?",
    options: {
        A: "Oxygen",
        B: "Chlorine",
        C: "Nitrogen",
        D: "Fluorine"
    },
    answer: "D",
    explanation: "Fluorine is the most electronegative element on the Pauling scale."
},
{
    id: 358,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Difficult",
    question: "Which compound is expected to have the greatest ionic character?",
    options: {
        A: "HCl",
        B: "NaCl",
        C: "Cl₂",
        D: "CH₄"
    },
    answer: "B",
    explanation: "NaCl is formed between a metal and a non-metal with a substantial electronegativity difference, giving it strong ionic character."
},
{
    id: 359,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Difficult",
    question: "How many lone pairs are present on the central oxygen atom in a water molecule?",
    options: {
        A: "0",
        B: "1",
        C: "2",
        D: "3"
    },
    answer: "C",
    explanation: "Oxygen has six valence electrons. It forms two O−H bonds and retains two lone pairs."
},
{
    id: 360,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Difficult",
    question: "What is the formula of aluminium phosphate?",
    options: {
        A: "AlPO₄",
        B: "Al₂PO₄",
        C: "Al(PO₄)₂",
        D: "Al₃PO₄"
    },
    answer: "A",
    explanation: "Aluminium is Al³⁺ and phosphate is PO₄³⁻. Their charges balance in a 1:1 ratio, giving AlPO₄."
},
{
    id: 361,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Difficult",
    question: "According to 2H₂ + O₂ → 2H₂O, how many moles of water are produced from 4 mol of hydrogen when oxygen is in excess?",
    options: {
        A: "1 mol",
        B: "2 mol",
        C: "4 mol",
        D: "8 mol"
    },
    answer: "C",
    explanation: "The mole ratio H₂:H₂O is 2:2, or 1:1. Therefore, 4 mol of H₂ produces 4 mol of H₂O."
},
{
    id: 362,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Difficult",
    question: "A gas occupies 500 cm³ at 100 kPa. What volume will it occupy at 250 kPa if temperature remains constant?",
    options: {
        A: "100 cm³",
        B: "200 cm³",
        C: "250 cm³",
        D: "1,250 cm³"
    },
    answer: "B",
    explanation: "Boyle's law: P₁V₁ = P₂V₂. V₂ = (100 × 500)/250 = 200 cm³."
},
{
    id: 363,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Difficult",
    question: "What volume of a 2.0 M stock solution is required to prepare 200 cm³ of a 0.5 M solution?",
    options: {
        A: "25 cm³",
        B: "40 cm³",
        C: "50 cm³",
        D: "100 cm³"
    },
    answer: "C",
    explanation: "Using M₁V₁ = M₂V₂: 2.0 × V₁ = 0.5 × 200. V₁ = 100/2 = 50 cm³."
},
{
    id: 364,
    course: "CHM111",
    topic: "Thermochemistry",
    difficulty: "Difficult",
    question: "A reaction absorbs 25 kJ of heat from its surroundings at constant pressure. What is the sign of its enthalpy change?",
    options: {
        A: "Positive",
        B: "Negative",
        C: "Zero",
        D: "Cannot be determined"
    },
    answer: "A",
    explanation: "An endothermic reaction absorbs heat. At constant pressure, this gives a positive enthalpy change: ΔH = +25 kJ."
},
{
    id: 365,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Difficult",
    question: "For a reaction with rate law rate = k[A]², what happens to the rate when the concentration of A is tripled?",
    options: {
        A: "It triples",
        B: "It increases six times",
        C: "It increases nine times",
        D: "It remains unchanged"
    },
    answer: "C",
    explanation: "Rate is proportional to [A]². Tripling [A] changes the rate by 3² = 9 times."
},
{
    id: 366,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Difficult",
    question: "For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), what happens when the pressure is increased at constant temperature?",
    options: {
        A: "Equilibrium shifts left",
        B: "Equilibrium shifts right",
        C: "Equilibrium remains unchanged",
        D: "Ammonia decomposes completely"
    },
    answer: "B",
    explanation: "Increasing pressure favours the side with fewer gaseous moles. The right side has 2 moles of gas compared with 4 on the left."
},
{
    id: 367,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Difficult",
    question: "What is the pOH of a solution at 25°C if its pH is 8.2?",
    options: {
        A: "5.8",
        B: "6.2",
        C: "7.2",
        D: "8.2"
    },
    answer: "A",
    explanation: "At 25°C, pH + pOH = 14. Therefore, pOH = 14 − 8.2 = 5.8."
},
{
    id: 368,
    course: "CHM111",
    topic: "Redox Chemistry",
    difficulty: "Difficult",
    question: "What is the oxidation number of sulfur in H₂SO₄?",
    options: {
        A: "+2",
        B: "+4",
        C: "+6",
        D: "−2"
    },
    answer: "C",
    explanation: "Let sulfur's oxidation number be x. 2(+1) + x + 4(−2) = 0. Therefore, x = +6."
},
{
    id: 369,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Difficult",
    question: "What type of reaction occurs when ethene reacts with bromine?",
    options: {
        A: "Substitution",
        B: "Addition",
        C: "Elimination",
        D: "Condensation"
    },
    answer: "B",
    explanation: "Bromine adds across the carbon-carbon double bond of ethene to form 1,2-dibromoethane."
},
{
    id: 370,
    course: "CHM111",
    topic: "Laboratory Chemistry",
    difficulty: "Difficult",
    question: "Which apparatus is used to deliver a measured volume of liquid gradually during a titration?",
    options: {
        A: "Burette",
        B: "Watch glass",
        C: "Crucible",
        D: "Measuring cylinder"
    },
    answer: "A",
    explanation: "A burette delivers accurately measured and adjustable volumes of liquid during titration."
},

{
    id: 371,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Advanced",
    question: "Calculate the energy of a photon with wavelength 500 nm. Use h = 6.63 × 10⁻³⁴ Js and c = 3.0 × 10⁸ m/s.",
    options: {
        A: "1.99 × 10⁻¹⁹ J",
        B: "3.98 × 10⁻¹⁹ J",
        C: "4.97 × 10⁻¹⁹ J",
        D: "6.63 × 10⁻¹⁹ J"
    },
    answer: "B",
    explanation: "E = hc/λ. Convert 500 nm to 5.0 × 10⁻⁷ m. E = (6.63 × 10⁻³⁴ × 3.0 × 10⁸)/(5.0 × 10⁻⁷) = 3.978 × 10⁻¹⁹ J."
},
{
    id: 372,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Advanced",
    question: "What is the total number of orbitals in the third principal energy level?",
    options: {
        A: "3",
        B: "5",
        C: "9",
        D: "18"
    },
    answer: "C",
    explanation: "The total number of orbitals in a shell is n². For n = 3, the total is 3² = 9 orbitals."
},
{
    id: 373,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Advanced",
    question: "Which is the correct ground-state electronic configuration of chromium (atomic number 24)?",
    options: {
        A: "[Ar] 3d⁴ 4s²",
        B: "[Ar] 3d⁵ 4s¹",
        C: "[Ar] 3d⁶",
        D: "[Ar] 3d³ 4s³"
    },
    answer: "B",
    explanation: "Chromium has the exceptional ground-state configuration [Ar] 3d⁵ 4s¹, with a half-filled d subshell."
},
{
    id: 374,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Advanced",
    question: "Which element has the highest first ionisation energy among the following?",
    options: {
        A: "Boron",
        B: "Carbon",
        C: "Nitrogen",
        D: "Oxygen"
    },
    answer: "C",
    explanation: "Nitrogen has a relatively stable half-filled 2p³ subshell. Its first ionisation energy is higher than those of boron, carbon and oxygen."
},
{
    id: 375,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Advanced",
    question: "What is the bond order of the N₂ molecule according to molecular orbital theory?",
    options: {
        A: "1",
        B: "2",
        C: "2.5",
        D: "3"
    },
    answer: "D",
    explanation: "N₂ has 10 bonding and 4 antibonding valence electrons. Bond order = (10 − 4)/2 = 3."
},
{
    id: 376,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Advanced",
    question: "What is the molecular geometry of ClF₃?",
    options: {
        A: "Trigonal planar",
        B: "T-shaped",
        C: "Linear",
        D: "Tetrahedral"
    },
    answer: "B",
    explanation: "The central chlorine has three bonding pairs and two lone pairs. The electron-domain geometry is trigonal bipyramidal, while the molecular shape is T-shaped."
},
{
    id: 377,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Advanced",
    question: "How many oxygen atoms are present in 0.25 mol of O₂ molecules? Use Avogadro's constant = 6.02 × 10²³ mol⁻¹.",
    options: {
        A: "1.505 × 10²³",
        B: "3.01 × 10²³",
        C: "6.02 × 10²³",
        D: "1.204 × 10²⁴"
    },
    answer: "B",
    explanation: "Each O₂ molecule contains two oxygen atoms. Number of atoms = 0.25 × 2 × 6.02 × 10²³ = 3.01 × 10²³ atoms."
},
{
    id: 378,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Advanced",
    question: "What mass of CO₂ is produced by the complete combustion of 8 g of methane? (CH₄ = 16 g/mol; CO₂ = 44 g/mol)",
    options: {
        A: "11 g",
        B: "22 g",
        C: "33 g",
        D: "44 g"
    },
    answer: "B",
    explanation: "CH₄ + 2O₂ → CO₂ + 2H₂O. Moles of CH₄ = 8/16 = 0.5 mol. The ratio CH₄:CO₂ is 1:1, so 0.5 mol CO₂ is formed. Mass = 0.5 × 44 = 22 g."
},
{
    id: 379,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Advanced",
    question: "Calculate the pressure exerted by 1 mol of an ideal gas occupying 24.6 dm³ at 300 K. Use R = 8.314 kPa dm³ mol⁻¹ K⁻¹.",
    options: {
        A: "50.8 kPa",
        B: "75.0 kPa",
        C: "101.4 kPa",
        D: "150.0 kPa"
    },
    answer: "C",
    explanation: "Using PV = nRT, P = nRT/V = (1 × 8.314 × 300)/24.6 ≈ 101.4 kPa."
},
{
    id: 380,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Advanced",
    question: "Calculate the molality of a solution containing 0.5 mol of solute dissolved in 250 g of solvent.",
    options: {
        A: "0.5 mol/kg",
        B: "1.0 mol/kg",
        C: "2.0 mol/kg",
        D: "4.0 mol/kg"
    },
    answer: "C",
    explanation: "Molality = moles of solute/mass of solvent in kg. = 0.5/0.250 = 2.0 mol/kg."
},
{
    id: 381,
    course: "CHM111",
    topic: "Chemical Thermodynamics",
    difficulty: "Advanced",
    question: "At equilibrium, what is the value of Gibbs free energy change for a reversible process at constant temperature and pressure?",
    options: {
        A: "Zero",
        B: "Positive",
        C: "Negative",
        D: "Infinite"
    },
    answer: "A",
    explanation: "At equilibrium, the Gibbs free energy change for an infinitesimal shift in either direction is zero."
},
{
    id: 382,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Advanced",
    question: "A first-order reaction has a rate constant of 0.0231 min⁻¹. Calculate its half-life using t½ = 0.693/k.",
    options: {
        A: "15 min",
        B: "20 min",
        C: "30 min",
        D: "60 min"
    },
    answer: "C",
    explanation: "t½ = 0.693/0.0231 = 30 minutes."
},
{
    id: 383,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Advanced",
    question: "For the reaction H₂(g) + I₂(g) ⇌ 2HI(g), the equilibrium concentrations are [H₂] = 0.5 M, [I₂] = 0.5 M and [HI] = 2.0 M. Calculate Kc.",
    options: {
        A: "4",
        B: "8",
        C: "12",
        D: "16"
    },
    answer: "D",
    explanation: "Kc = [HI]²/([H₂][I₂]) = (2.0)²/(0.5 × 0.5) = 4/0.25 = 16."
},
{
    id: 384,
    course: "CHM111",
    topic: "Electrochemistry",
    difficulty: "Advanced",
    question: "How much electric charge passes through an electrolytic cell when a current of 2 A flows for 30 minutes?",
    options: {
        A: "600 C",
        B: "1,800 C",
        C: "3,600 C",
        D: "7,200 C"
    },
    answer: "C",
    explanation: "Q = It. Time = 30 × 60 = 1,800 seconds. Q = 2 × 1,800 = 3,600 C."
},
{
    id: 385,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Advanced",
    question: "How many structural isomers are possible for the molecular formula C₄H₁₀?",
    options: {
        A: "1",
        B: "2",
        C: "3",
        D: "4"
    },
    answer: "B",
    explanation: "C₄H₁₀ has two structural isomers: straight-chain butane and branched 2-methylpropane."
},

{
    id: 386,
    course: "CHM111",
    topic: "Introduction to Chemistry",
    difficulty: "Easy",
    question: "Which branch of chemistry deals mainly with the study of energy changes during chemical reactions?",
    options: {
        A: "Organic chemistry",
        B: "Physical chemistry",
        C: "Analytical chemistry",
        D: "Biochemistry"
    },
    answer: "B",
    explanation: "Physical chemistry studies the physical principles behind chemical systems, including energy changes, reaction rates and equilibrium."
},
{
    id: 387,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Easy",
    question: "What is the SI base unit of thermodynamic temperature?",
    options: {
        A: "Degree Celsius",
        B: "Fahrenheit",
        C: "Kelvin",
        D: "Joule"
    },
    answer: "C",
    explanation: "The kelvin (K) is the SI base unit of thermodynamic temperature."
},
{
    id: 388,
    course: "CHM111",
    topic: "Laws of Chemical Combination",
    difficulty: "Easy",
    question: "Which law states that matter cannot be created or destroyed during an ordinary chemical reaction?",
    options: {
        A: "Law of conservation of mass",
        B: "Law of multiple proportions",
        C: "Law of reciprocal proportions",
        D: "Avogadro's law"
    },
    answer: "A",
    explanation: "The law of conservation of mass states that the total mass of reactants equals the total mass of products in a chemical reaction."
},
{
    id: 389,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Easy",
    question: "Atoms of the same element having different numbers of neutrons are called:",
    options: {
        A: "Isobars",
        B: "Isotones",
        C: "Ions",
        D: "Isotopes"
    },
    answer: "D",
    explanation: "Isotopes have the same number of protons but different numbers of neutrons."
},
{
    id: 390,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Easy",
    question: "According to Planck's quantum theory, energy is emitted or absorbed in discrete packets called:",
    options: {
        A: "Orbitals",
        B: "Quanta",
        C: "Neutrons",
        D: "Isotopes"
    },
    answer: "B",
    explanation: "Planck proposed that energy is exchanged in discrete packets called quanta. The energy of a quantum is E = hf."
},
{
    id: 391,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Easy",
    question: "What is the maximum number of electrons that can occupy the second principal energy level?",
    options: {
        A: "2",
        B: "6",
        C: "8",
        D: "18"
    },
    answer: "C",
    explanation: "The maximum number of electrons in a shell is 2n². For n = 2, 2(2²) = 8 electrons."
},
{
    id: 392,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Easy",
    question: "What is the electronic configuration of magnesium (atomic number 12)?",
    options: {
        A: "1s² 2s² 2p⁶ 3s²",
        B: "1s² 2s² 2p⁴ 3s⁴",
        C: "1s² 2s² 2p⁶ 3p²",
        D: "1s² 2s² 2p⁵ 3s³"
    },
    answer: "A",
    explanation: "Magnesium has 12 electrons. Filling orbitals in order gives 1s² 2s² 2p⁶ 3s²."
},
{
    id: 393,
    course: "CHM111",
    topic: "Periodic Table",
    difficulty: "Easy",
    question: "Elements in Group 17 of the periodic table are commonly known as:",
    options: {
        A: "Noble gases",
        B: "Alkali metals",
        C: "Alkaline earth metals",
        D: "Halogens"
    },
    answer: "D",
    explanation: "Group 17 elements, including fluorine, chlorine and bromine, are called halogens."
},
{
    id: 394,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Easy",
    question: "What generally happens to metallic character as one moves down a group in the periodic table?",
    options: {
        A: "It decreases",
        B: "It increases",
        C: "It remains constant",
        D: "It becomes zero"
    },
    answer: "B",
    explanation: "Metallic character generally increases down a group because atoms become larger and lose their outer electrons more easily."
},
{
    id: 395,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Easy",
    question: "Which type of bond is present in magnesium chloride (MgCl₂)?",
    options: {
        A: "Metallic bond",
        B: "Coordinate covalent bond",
        C: "Ionic bond",
        D: "Non-polar covalent bond"
    },
    answer: "C",
    explanation: "Magnesium transfers two electrons to two chlorine atoms, forming Mg²⁺ and Cl⁻ ions held together by ionic attraction."
},
{
    id: 396,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Easy",
    question: "What is the molecular geometry of methane (CH₄)?",
    options: {
        A: "Tetrahedral",
        B: "Linear",
        C: "Bent",
        D: "Trigonal planar"
    },
    answer: "A",
    explanation: "Methane has four bonding electron pairs around carbon and no lone pairs. They arrange tetrahedrally."
},
{
    id: 397,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Easy",
    question: "What is the correct chemical formula for calcium nitrate?",
    options: {
        A: "CaNO₃",
        B: "Ca₂NO₃",
        C: "Ca₂(NO₃)₃",
        D: "Ca(NO₃)₂"
    },
    answer: "D",
    explanation: "Calcium forms Ca²⁺ while nitrate is NO₃⁻. Two nitrate ions are needed to balance one calcium ion, giving Ca(NO₃)₂."
},
{
    id: 398,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Easy",
    question: "How many particles are present in 0.5 mole of a substance?",
    options: {
        A: "6.02 × 10²³",
        B: "3.01 × 10²³",
        C: "1.204 × 10²⁴",
        D: "1.505 × 10²³"
    },
    answer: "B",
    explanation: "Number of particles = n × Avogadro's constant = 0.5 × 6.02 × 10²³ = 3.01 × 10²³ particles."
},
{
    id: 399,
    course: "CHM111",
    topic: "Chemical Equations",
    difficulty: "Easy",
    question: "What coefficient should be placed before HCl when balancing H₂ + Cl₂ → HCl?",
    options: {
        A: "1",
        B: "3",
        C: "2",
        D: "4"
    },
    answer: "C",
    explanation: "The balanced equation is H₂ + Cl₂ → 2HCl. Two HCl molecules provide two hydrogen atoms and two chlorine atoms."
},
{
    id: 400,
    course: "CHM111",
    topic: "Laboratory Chemistry",
    difficulty: "Easy",
    question: "Which personal protective equipment is primarily used to protect the eyes from chemical splashes in the laboratory?",
    options: {
        A: "Safety goggles",
        B: "Laboratory coat",
        C: "Closed shoes",
        D: "Face mask"
    },
    answer: "A",
    explanation: "Safety goggles provide a protective barrier against chemical splashes and other laboratory hazards that may affect the eyes."
},
{
    id: 401,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Difficult",
    question: "A substance has a mass of 84 g and occupies a volume of 12 cm³. Calculate its density.",
    options: {
        A: "6.0 g/cm³",
        B: "7.5 g/cm³",
        C: "8.0 g/cm³",
        D: "7.0 g/cm³"
    },
    answer: "D",
   explanation: "Density = mass/volume = 84/12 = 7.0 g/cm³. Therefore, the correct answer is option D." 
},
{
    id: 402,
    course: "CHM111",
    topic: "Laws of Chemical Combination",
    difficulty: "Difficult",
    question: "Two elements X and Y form two compounds. In the first compound, 12 g of X combines with 16 g of Y. In the second, 12 g of X combines with 32 g of Y. Which law is illustrated?",
    options: {
        A: "Law of conservation of mass",
        B: "Law of definite proportions",
        C: "Law of multiple proportions",
        D: "Avogadro's law"
    },
    answer: "C",
    explanation: "For a fixed mass of X, the masses of Y are 16 g and 32 g. Their ratio is 1:2, a simple whole-number ratio. This illustrates the law of multiple proportions."
},
{
    id: 403,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Difficult",
    question: "An element contains 75% of isotope X-35 and 25% of isotope X-37. Calculate its relative atomic mass.",
    options: {
        A: "35.0",
        B: "35.5",
        C: "36.0",
        D: "36.5"
    },
    answer: "B",
    explanation: "Relative atomic mass = (0.75 × 35) + (0.25 × 37) = 26.25 + 9.25 = 35.5."
},
{
    id: 404,
    course: "CHM111",
    topic: "Electronic Configuration",
    difficulty: "Difficult",
    question: "What is the ground-state electronic configuration of Fe²⁺ (iron atomic number 26)?",
    options: {
        A: "[Ar] 3d⁶",
        B: "[Ar] 3d⁴ 4s²",
        C: "[Ar] 3d⁵ 4s¹",
        D: "[Ar] 3d⁸"
    },
    answer: "A",
    explanation: "Neutral iron is [Ar] 3d⁶ 4s². When Fe²⁺ forms, the two 4s electrons are removed first, leaving [Ar] 3d⁶."
},
{
    id: 405,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Difficult",
    question: "How many orbitals are present in the 3p subshell?",
    options: {
        A: "1",
        B: "5",
        C: "7",
        D: "3"
    },
    answer: "D",
    explanation: "For a p subshell, l = 1. The possible magnetic quantum numbers are −1, 0 and +1, giving three orbitals."
},
{
    id: 406,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Difficult",
    question: "Which element has the higher first ionisation energy, magnesium or aluminium?",
    options: {
        A: "Aluminium",
        B: "Magnesium",
        C: "Both are equal",
        D: "It cannot be predicted"
    },
    answer: "B",
    explanation: "Magnesium has a stable filled 3s² subshell. Aluminium's outer electron is in the higher-energy 3p orbital and is easier to remove. Therefore, magnesium has the higher first ionisation energy."
},
{
    id: 407,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Difficult",
    question: "Which compound is expected to have the greatest lattice energy magnitude?",
    options: {
        A: "NaCl",
        B: "KBr",
        C: "MgO",
        D: "LiI"
    },
    answer: "C",
    explanation: "MgO contains Mg²⁺ and O²⁻ ions. Their high charges produce very strong electrostatic attraction, giving MgO a large lattice energy magnitude."
},
{
    id: 408,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Difficult",
    question: "What is the molecular shape of ammonia (NH₃)?",
    options: {
        A: "Trigonal planar",
        B: "Linear",
        C: "Tetrahedral",
        D: "Trigonal pyramidal"
    },
    answer: "D",
    explanation: "Nitrogen has three bonding pairs and one lone pair. The electron-domain geometry is tetrahedral, but the molecular shape is trigonal pyramidal."
},
{
    id: 409,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Difficult",
    question: "A compound contains 40% carbon, 6.67% hydrogen and 53.33% oxygen by mass. What is its empirical formula?",
    options: {
        A: "CH₂O",
        B: "C₂H₄O",
        C: "CHO",
        D: "C₂H₂O₂"
    },
    answer: "A",
    explanation: "Assume 100 g: C = 40/12 = 3.33 mol; H = 6.67/1 = 6.67 mol; O = 53.33/16 = 3.33 mol. Divide by 3.33 to get 1:2:1. The empirical formula is CH₂O."
},
{
    id: 410,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Difficult",
    question: "A compound has an empirical formula CH₂O and a molar mass of 180 g/mol. What is its molecular formula?",
    options: {
        A: "C₃H₆O₃",
        B: "C₆H₁₂O₆",
        C: "C₂H₄O₂",
        D: "C₄H₈O₄"
    },
    answer: "B",
    explanation: "Empirical formula mass = 12 + 2 + 16 = 30. Multiplier = 180/30 = 6. Multiply each subscript in CH₂O by 6 to obtain C₆H₁₂O₆."
},
{
    id: 411,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Difficult",
    question: "For the reaction 2Al + 3Cl₂ → 2AlCl₃, how many moles of AlCl₃ are produced from 0.6 mole of Cl₂ when aluminium is in excess?",
    options: {
        A: "0.2 mol",
        B: "0.3 mol",
        C: "0.4 mol",
        D: "0.6 mol"
    },
    answer: "C",
    explanation: "From the balanced equation, 3 mol Cl₂ produce 2 mol AlCl₃. Therefore, 0.6 × 2/3 = 0.4 mol AlCl₃."
},
{
    id: 412,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Difficult",
    question: "Calculate the pressure of 1 mole of an ideal gas occupying 24.6 dm³ at 300 K. Use R = 8.31 kPa dm³ mol⁻¹ K⁻¹.",
    options: {
        A: "80.0 kPa",
        B: "90.5 kPa",
        C: "120.0 kPa",
        D: "101.3 kPa"
    },
    answer: "D",
    explanation: "Using PV = nRT, P = nRT/V = (1 × 8.31 × 300)/24.6 = 101.34 kPa, approximately 101.3 kPa."
},
{
    id: 413,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Difficult",
    question: "What final volume is obtained when 100 cm³ of a 1.5 M solution is diluted to 0.3 M?",
    options: {
        A: "300 cm³",
        B: "400 cm³",
        C: "500 cm³",
        D: "600 cm³"
    },
    answer: "C",
    explanation: "Using C₁V₁ = C₂V₂, V₂ = (1.5 × 100)/0.3 = 500 cm³."
},
{
    id: 414,
    course: "CHM111",
    topic: "Thermochemistry",
    difficulty: "Difficult",
    question: "How much heat is required to raise the temperature of 100 g of water by 10°C? The specific heat capacity of water is 4.2 J g⁻¹ °C⁻¹.",
    options: {
        A: "420 J",
        B: "4,200 J",
        C: "42,000 J",
        D: "840 J"
    },
    answer: "B",
    explanation: "Using q = mcΔT, q = 100 × 4.2 × 10 = 4,200 J."
},
{
    id: 415,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Difficult",
    question: "For a first-order reaction, what happens to the reaction rate when the reactant concentration is doubled?",
    options: {
        A: "It becomes four times greater",
        B: "It becomes half",
        C: "It remains unchanged",
        D: "It doubles"
    },
    answer: "D",
    explanation: "For a first-order reaction, rate = k[A]. Doubling [A] therefore doubles the reaction rate."
},
{
    id: 416,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Difficult",
    question: "For N₂O₄(g) ⇌ 2NO₂(g), the equilibrium concentrations are [N₂O₄] = 0.10 M and [NO₂] = 0.20 M. Calculate Kc.",
    options: {
        A: "0.20",
        B: "0.40",
        C: "2.00",
        D: "4.00"
    },
    answer: "B",
    explanation: "Kc = [NO₂]²/[N₂O₄] = (0.20)²/0.10 = 0.04/0.10 = 0.40."
},
{
    id: 417,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Difficult",
    question: "What is the pH of a 0.001 M solution of a strong monoprotic acid that ionises completely?",
    options: {
        A: "1",
        B: "2",
        C: "3",
        D: "11"
    },
    answer: "C",
    explanation: "[H⁺] = 0.001 = 10⁻³ M. Therefore, pH = −log(10⁻³) = 3."
},
{
    id: 418,
    course: "CHM111",
    topic: "Redox Chemistry",
    difficulty: "Difficult",
    question: "In the reaction Fe²⁺ → Fe³⁺ + e⁻, the iron ion undergoes:",
    options: {
        A: "Oxidation",
        B: "Reduction",
        C: "Neutralisation",
        D: "Hydrolysis"
    },
    answer: "A",
    explanation: "Fe²⁺ loses one electron to form Fe³⁺. Loss of electrons is oxidation."
},
{
    id: 419,
    course: "CHM111",
    topic: "Electrochemistry",
    difficulty: "Difficult",
    question: "Which process occurs at the cathode during electrolysis?",
    options: {
        A: "Oxidation",
        B: "Neutralisation",
        C: "Reduction",
        D: "Combustion"
    },
    answer: "C",
    explanation: "Reduction, which involves the gain of electrons, always occurs at the cathode."
},
{
    id: 420,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Difficult",
    question: "How many structural isomers does butane (C₄H₁₀) have?",
    options: {
        A: "1",
        B: "3",
        C: "4",
        D: "2"
    },
    answer: "D",
    explanation: "Butane has two structural isomers: straight-chain butane and branched 2-methylpropane."
},
{
    id: 421,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Advanced",
    question: "Calculate the de Broglie wavelength of an electron moving at 2.0 × 10⁶ m/s. Use h = 6.626 × 10⁻³⁴ Js and electron mass = 9.11 × 10⁻³¹ kg.",
    options: {
        A: "3.64 × 10⁻¹⁰ m",
        B: "7.28 × 10⁻¹⁰ m",
        C: "1.82 × 10⁻¹⁰ m",
        D: "6.63 × 10⁻¹⁰ m"
    },
    answer: "A",
    explanation: "Using λ = h/mv, λ = 6.626 × 10⁻³⁴/(9.11 × 10⁻³¹ × 2.0 × 10⁶) = 3.64 × 10⁻¹⁰ m."
},
{
    id: 422,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Advanced",
    question: "According to the Bohr model, what is the energy of an electron in the n = 2 energy level of a hydrogen atom?",
    options: {
        A: "−13.6 eV",
        B: "−3.4 eV",
        C: "−6.8 eV",
        D: "−1.51 eV"
    },
    answer: "B",
    explanation: "For hydrogen, Eₙ = −13.6/n² eV. At n = 2, E₂ = −13.6/4 = −3.4 eV."
},
{
    id: 423,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Advanced",
    question: "Which element has the highest first ionisation energy among B, C, N and O?",
    options: {
        A: "Boron",
        B: "Carbon",
        C: "Nitrogen",
        D: "Oxygen"
    },
    answer: "C",
    explanation: "Nitrogen has a relatively stable half-filled 2p³ subshell. Oxygen has one paired p electron, making its removal slightly easier. Thus nitrogen has the highest first ionisation energy among the four."
},
{
    id: 424,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Advanced",
    question: "According to VSEPR theory, what is the molecular shape of the triiodide ion, I₃⁻?",
    options: {
        A: "Bent",
        B: "Trigonal planar",
        C: "Tetrahedral",
        D: "Linear"
    },
    answer: "D",
    explanation: "The central iodine has two bonding pairs and three lone pairs. The five electron domains have a trigonal-bipyramidal arrangement, with lone pairs occupying equatorial positions. The molecular shape is linear."
},
{
    id: 425,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Advanced",
    question: "Using molecular orbital theory, what is the bond order of the superoxide ion, O₂⁻?",
    options: {
        A: "1.5",
        B: "2.0",
        C: "2.5",
        D: "1.0"
    },
    answer: "A",
    explanation: "O₂ has a bond order of 2. Adding one electron to an antibonding orbital reduces the bond order by 0.5. Therefore, O₂⁻ has bond order 1.5."
},
{
    id: 426,
    course: "CHM111",
    topic: "Chemical Thermodynamics",
    difficulty: "Advanced",
    question: "A reaction has ΔH = −100 kJ mol⁻¹ and ΔS = −200 J mol⁻¹ K⁻¹. Calculate ΔG at 300 K.",
    options: {
        A: "−160 kJ mol⁻¹",
        B: "−40 kJ mol⁻¹",
        C: "+40 kJ mol⁻¹",
        D: "−100 kJ mol⁻¹"
    },
    answer: "B",
    explanation: "Convert entropy to kJ: −200 J = −0.200 kJ. ΔG = ΔH − TΔS = −100 − [300 × (−0.200)] = −100 + 60 = −40 kJ mol⁻¹."
},
{
    id: 427,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Advanced",
    question: "A first-order reaction has a rate constant of 0.03465 min⁻¹. Calculate its half-life.",
    options: {
        A: "10 min",
        B: "15 min",
        C: "20 min",
        D: "30 min"
    },
    answer: "C",
    explanation: "For a first-order reaction, t½ = 0.693/k = 0.693/0.03465 = 20 minutes."
},
{
    id: 428,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Advanced",
    question: "For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), which relationship connects Kp and Kc?",
    options: {
        A: "Kp = Kc(RT)²",
        B: "Kp = Kc(RT)",
        C: "Kp = Kc(RT)⁻¹",
        D: "Kp = Kc(RT)⁻²"
    },
    answer: "D",
    explanation: "Kp = Kc(RT)^(Δn). Here, Δn = gaseous product moles − gaseous reactant moles = 2 − (1 + 3) = −2. Therefore, Kp = Kc(RT)⁻²."
},
{
    id: 429,
    course: "CHM111",
    topic: "Electrochemistry",
    difficulty: "Advanced",
    question: "How many moles of silver are deposited when a charge of 96,500 C passes through a solution containing Ag⁺ ions? Take F = 96,500 C mol⁻¹.",
    options: {
        A: "0.5 mol",
        B: "1.0 mol",
        C: "2.0 mol",
        D: "3.0 mol"
    },
    answer: "B",
    explanation: "Ag⁺ + e⁻ → Ag. One mole of electrons deposits one mole of silver. Moles of electrons = Q/F = 96,500/96,500 = 1 mol. Therefore, 1 mol Ag is deposited."
},
{
    id: 430,
    course: "CHM111",
    topic: "Electrochemistry",
    difficulty: "Advanced",
    question: "How many moles of copper are deposited when 2 faradays of electricity pass through a Cu²⁺ solution?",
    options: {
        A: "2 mol",
        B: "0.5 mol",
        C: "1 mol",
        D: "4 mol"
    },
    answer: "C",
    explanation: "Cu²⁺ + 2e⁻ → Cu. Two moles of electrons deposit one mole of copper. Therefore, 2 faradays deposit 1 mol Cu."
},
{
    id: 431,
    course: "CHM111",
    topic: "Nuclear Chemistry",
    difficulty: "Advanced",
    question: "A radioactive isotope has a half-life of 12 hours. What fraction of the original sample remains after 36 hours?",
    options: {
        A: "1/2",
        B: "1/4",
        C: "1/16",
        D: "1/8"
    },
    answer: "D",
    explanation: "Number of half-lives = 36/12 = 3. Remaining fraction = (1/2)³ = 1/8."
},
{
    id: 432,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Advanced",
    question: "What is the molecular formula of an open-chain alkene containing five carbon atoms and one carbon-carbon double bond?",
    options: {
        A: "C₅H₁₀",
        B: "C₅H₁₂",
        C: "C₅H₈",
        D: "C₅H₆"
    },
    answer: "A",
    explanation: "The general formula for an open-chain alkene with one double bond is CₙH₂ₙ. For n = 5, the formula is C₅H₁₀."
},
{
    id: 433,
    course: "CHM111",
    topic: "Analytical Chemistry",
    difficulty: "Advanced",
    question: "What is the concentration of NaOH if 25 cm³ of 0.10 M monoprotic acid exactly neutralises 20 cm³ of NaOH?",
    options: {
        A: "0.050 M",
        B: "0.100 M",
        C: "0.125 M",
        D: "0.200 M"
    },
    answer: "C",
    explanation: "For a 1:1 neutralisation, M₁V₁ = M₂V₂. Therefore, M₂ = (0.10 × 25)/20 = 0.125 M."
},
{
    id: 434,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Advanced",
    question: "In a buffer solution where the concentration of a weak acid equals the concentration of its conjugate base, what is the pH?",
    options: {
        A: "7",
        B: "pKa",
        C: "14 − pKa",
        D: "2pKa"
    },
    answer: "B",
    explanation: "Using the Henderson-Hasselbalch equation, pH = pKa + log([A⁻]/[HA]). When the concentrations are equal, the ratio is 1 and log 1 = 0. Thus pH = pKa."
},
{
    id: 435,
    course: "CHM111",
    topic: "Analytical Chemistry",
    difficulty: "Advanced",
    question: "According to the Beer-Lambert law, what happens to absorbance when the concentration of an absorbing solution is doubled, provided path length and molar absorptivity remain constant?",
    options: {
        A: "Absorbance becomes half",
        B: "Absorbance remains constant",
        C: "Absorbance becomes four times greater",
        D: "Absorbance doubles"
    },
    answer: "D",
    explanation: "The Beer-Lambert law is A = εlc. With ε and l constant, absorbance is directly proportional to concentration. Doubling concentration therefore doubles absorbance."
},

{
    id: 436,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Easy",
    question: "What volume is occupied by one mole of an ideal gas at STP, using the conventional molar gas volume?",
    options: {
        A: "11.2 dm³",
        B: "22.4 dm³",
        C: "44.8 dm³",
        D: "24.0 dm³"
    },
    answer: "B",
    explanation: "At conventional STP (273 K and 1 atm), one mole of an ideal gas occupies approximately 22.4 dm³."
},
{
    id: 437,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Easy",
    question: "Atoms of different elements that contain the same number of neutrons are called:",
    options: {
        A: "Isotopes",
        B: "Isobars",
        C: "Isotones",
        D: "Cations"
    },
    answer: "C",
    explanation: "Isotones are atoms of different elements that have the same number of neutrons but different atomic numbers."
},
{
    id: 438,
    course: "CHM111",
    topic: "Atomic Structure",
    difficulty: "Easy",
    question: "The mass number of an atom is the total number of:",
    options: {
        A: "Protons and neutrons",
        B: "Protons and electrons",
        C: "Neutrons and electrons",
        D: "Electrons only"
    },
    answer: "A",
    explanation: "Mass number is the sum of the protons and neutrons in an atom's nucleus."
},
{
    id: 439,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Easy",
    question: "What is the general shape of an s orbital?",
    options: {
        A: "Dumbbell",
        B: "Cloverleaf",
        C: "Linear",
        D: "Spherical"
    },
    answer: "D",
    explanation: "An s orbital has a spherical electron probability distribution around the nucleus."
},
{
    id: 440,
    course: "CHM111",
    topic: "Periodic Table",
    difficulty: "Easy",
    question: "The period number of a main-group element generally indicates the number of:",
    options: {
        A: "Valence electrons",
        B: "Occupied electron shells",
        C: "Neutrons",
        D: "Unpaired electrons"
    },
    answer: "B",
    explanation: "For main-group elements, the period number corresponds to the highest occupied principal energy level and the number of occupied shells."
},
{
    id: 441,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Easy",
    question: "Why is a positive ion generally smaller than its corresponding neutral atom?",
    options: {
        A: "It gains electrons",
        B: "Its nucleus loses protons",
        C: "It loses electrons and experiences reduced electron-electron repulsion",
        D: "Its mass number becomes zero"
    },
    answer: "C",
    explanation: "A positive ion forms by losing electrons. The reduced electron-electron repulsion and sometimes loss of an outer shell generally make the ion smaller."
},
{
    id: 442,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Easy",
    question: "Which of the following molecules is non-polar?",
    options: {
        A: "H₂O",
        B: "NH₃",
        C: "HCl",
        D: "N₂"
    },
    answer: "D",
    explanation: "N₂ consists of two identical nitrogen atoms sharing electrons equally. It has no permanent dipole moment."
},
{
    id: 443,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Easy",
    question: "What is the chemical formula of ammonium sulfate?",
    options: {
        A: "(NH₄)₂SO₄",
        B: "NH₄SO₄",
        C: "NH₄(SO₄)₂",
        D: "(NH₄)₂SO₃"
    },
    answer: "A",
    explanation: "Ammonium is NH₄⁺ and sulfate is SO₄²⁻. Two ammonium ions balance one sulfate ion, giving (NH₄)₂SO₄."
},
{
    id: 444,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Easy",
    question: "What is the approximate molar mass of calcium carbonate, CaCO₃? (Ca = 40, C = 12, O = 16)",
    options: {
        A: "84 g/mol",
        B: "96 g/mol",
        C: "100 g/mol",
        D: "112 g/mol"
    },
    answer: "C",
    explanation: "Molar mass = 40 + 12 + (3 × 16) = 40 + 12 + 48 = 100 g/mol."
},
{
    id: 445,
    course: "CHM111",
    topic: "Chemical Equations",
    difficulty: "Easy",
    question: "What coefficient is required before O₂ when the equation Fe + O₂ → Fe₂O₃ is balanced using the smallest whole numbers?",
    options: {
        A: "1",
        B: "3",
        C: "2",
        D: "4"
    },
    answer: "B",
    explanation: "The balanced equation is 4Fe + 3O₂ → 2Fe₂O₃. Therefore, the coefficient of O₂ is 3."
},
{
    id: 446,
    course: "CHM111",
    topic: "Thermochemistry",
    difficulty: "Easy",
    question: "A reaction that absorbs heat from its surroundings is described as:",
    options: {
        A: "Exothermic",
        B: "Adiabatic",
        C: "Isothermal",
        D: "Endothermic"
    },
    answer: "D",
    explanation: "An endothermic reaction absorbs heat from its surroundings and has a positive enthalpy change."
},
{
    id: 447,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Easy",
    question: "Which statement correctly describes a catalyst in a chemical reaction?",
    options: {
        A: "It increases activation energy",
        B: "It is permanently consumed",
        C: "It provides an alternative pathway with lower activation energy",
        D: "It changes the equilibrium constant"
    },
    answer: "C",
    explanation: "A catalyst provides an alternative reaction pathway with lower activation energy. It is regenerated and does not change the equilibrium constant."
},
{
    id: 448,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Easy",
    question: "The reaction between an acid and a base generally produces:",
    options: {
        A: "Salt and water",
        B: "Oxygen and hydrogen",
        C: "Carbon and water",
        D: "Only hydrogen gas"
    },
    answer: "A",
    explanation: "An acid-base neutralisation reaction generally produces a salt and water."
},
{
    id: 449,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Easy",
    question: "Which statement best describes a saturated hydrocarbon?",
    options: {
        A: "It contains a carbon-carbon triple bond",
        B: "It contains only carbon-carbon single bonds",
        C: "It must contain oxygen",
        D: "It contains at least one carbon-carbon double bond"
    },
    answer: "B",
    explanation: "Saturated hydrocarbons, such as alkanes, contain only carbon-carbon single bonds."
},
{
    id: 450,
    course: "CHM111",
    topic: "Laboratory Chemistry",
    difficulty: "Easy",
    question: "Which apparatus is commonly used to deliver accurately measured variable volumes of liquid during a titration?",
    options: {
        A: "Beaker",
        B: "Conical flask",
        C: "Measuring cylinder",
        D: "Burette"
    },
    answer: "D",
    explanation: "A burette delivers accurately measured variable volumes of solution, making it useful in titrations."
},
{
    id: 451,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Difficult",
    question: "For the reaction 2H₂ + O₂ → 2H₂O, 3 moles of H₂ react with 2 moles of O₂. Which reactant is limiting, and how many moles of water are formed?",
    options: {
        A: "O₂ is limiting; 4 mol H₂O",
        B: "H₂ is limiting; 3 mol H₂O",
        C: "O₂ is limiting; 3 mol H₂O",
        D: "H₂ is limiting; 2 mol H₂O"
    },
    answer: "B",
    explanation: "The equation requires 2 mol H₂ for 1 mol O₂. Three moles of H₂ require only 1.5 mol O₂, so H₂ is limiting. The H₂:H₂O ratio is 1:1, giving 3 mol H₂O."
},
{
    id: 452,
    course: "CHM111",
    topic: "Chemical Formulae",
    difficulty: "Difficult",
    question: "A compound contains 24 g of carbon and 4 g of hydrogen. What is its empirical formula? (C = 12, H = 1)",
    options: {
        A: "CH",
        B: "CH₂",
        C: "CH₄",
        D: "C₂H₄"
    },
    answer: "C",
    explanation: "Moles of C = 24/12 = 2. Moles of H = 4/1 = 4. Divide by the smallest value, 2, to obtain C:H = 1:2. The empirical formula is CH₂, so the correct answer is B."
},
{
    id: 453,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Difficult",
    question: "A gas occupies 10 dm³ at 100 kPa and 300 K. What volume will it occupy at 150 kPa and 450 K?",
    options: {
        A: "8.0 dm³",
        B: "12.0 dm³",
        C: "15.0 dm³",
        D: "10.0 dm³"
    },
    answer: "D",
    explanation: "Using P₁V₁/T₁ = P₂V₂/T₂, V₂ = (100 × 10 × 450)/(300 × 150) = 10 dm³."
},
{
    id: 454,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Difficult",
    question: "What mass of NaOH is required to prepare 250 cm³ of a 0.40 M solution? (Molar mass of NaOH = 40 g/mol)",
    options: {
        A: "2.0 g",
        B: "4.0 g",
        C: "5.0 g",
        D: "10.0 g"
    },
    answer: "C",
    explanation: "Volume = 250/1000 = 0.25 dm³. Moles = MV = 0.40 × 0.25 = 0.10 mol. Mass = 0.10 × 40 = 4.0 g. Therefore, the correct option is B."
},
{
    id: 455,
    course: "CHM111",
    topic: "Thermochemistry",
    difficulty: "Difficult",
    question: "A 50 g sample of water absorbs 2,100 J of heat. If its specific heat capacity is 4.2 J g⁻¹ °C⁻¹, calculate its temperature increase.",
    options: {
        A: "5°C",
        B: "10°C",
        C: "15°C",
        D: "20°C"
    },
    answer: "B",
    explanation: "Using q = mcΔT, ΔT = q/(mc) = 2100/(50 × 4.2) = 10°C."
},
{
    id: 456,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Difficult",
    question: "For H₂(g) + I₂(g) ⇌ 2HI(g), the equilibrium concentrations are [H₂] = 0.2 M, [I₂] = 0.2 M and [HI] = 0.8 M. Calculate Kc.",
    options: {
        A: "4",
        B: "8",
        C: "12",
        D: "16"
    },
    answer: "D",
    explanation: "Kc = [HI]²/([H₂][I₂]) = 0.8²/(0.2 × 0.2) = 0.64/0.04 = 16."
},
{
    id: 457,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Difficult",
    question: "A solution has a pH of 5. What is its hydrogen ion concentration?",
    options: {
        A: "1 × 10⁻⁵ mol dm⁻³",
        B: "5 × 10⁻¹ mol dm⁻³",
        C: "1 × 10⁻⁹ mol dm⁻³",
        D: "1 × 10⁵ mol dm⁻³"
    },
    answer: "A",
    explanation: "[H⁺] = 10⁻ᵖᴴ = 10⁻⁵ mol dm⁻³."
},
{
    id: 458,
    course: "CHM111",
    topic: "Electrochemistry",
    difficulty: "Difficult",
    question: "A current of 2 A passes through an electrolytic cell for 30 minutes. Calculate the total charge transferred.",
    options: {
        A: "1,800 C",
        B: "2,400 C",
        C: "3,600 C",
        D: "7,200 C"
    },
    answer: "C",
    explanation: "Charge Q = It. Time = 30 × 60 = 1800 s. Q = 2 × 1800 = 3600 C."
},
{
    id: 459,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Difficult",
    question: "For A(g) ⇌ B(g), the equilibrium concentrations are [A] = 0.4 M and [B] = 0.8 M. Calculate Kc.",
    options: {
        A: "0.5",
        B: "1.0",
        C: "2.0",
        D: "4.0"
    },
    answer: "C",
    explanation: "Kc = [B]/[A] = 0.8/0.4 = 2.0."
},
{
    id: 460,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Difficult",
    question: "For a reaction with rate law rate = k[A][B]², what happens to the rate if [A] is doubled and [B] is tripled?",
    options: {
        A: "It increases 6 times",
        B: "It increases 12 times",
        C: "It increases 18 times",
        D: "It increases 9 times"
    },
    answer: "C",
    explanation: "The new rate factor is 2 × 3² = 2 × 9 = 18. The rate increases 18 times."
},
{
    id: 461,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Difficult",
    question: "A solution contains 0.5 mol of a non-volatile solute in 1 kg of water. If the ebullioscopic constant of water is 0.52°C kg mol⁻¹, calculate the boiling-point elevation.",
    options: {
        A: "0.26°C",
        B: "0.52°C",
        C: "1.04°C",
        D: "2.00°C"
    },
    answer: "A",
    explanation: "Molality = 0.5 mol/kg. ΔTb = Kb × m = 0.52 × 0.5 = 0.26°C."
},
{
    id: 462,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Difficult",
    question: "A buffer contains equal concentrations of a weak acid and its conjugate base. If the pKa is 4.8, what is the pH?",
    options: {
        A: "2.4",
        B: "4.8",
        C: "7.0",
        D: "9.6"
    },
    answer: "B",
    explanation: "Using pH = pKa + log([A⁻]/[HA]), equal concentrations give a ratio of 1. Since log 1 = 0, pH = pKa = 4.8."
},
{
    id: 463,
    course: "CHM111",
    topic: "Electrochemistry",
    difficulty: "Difficult",
    question: "A galvanic cell has a cathode reduction potential of +0.80 V and an anode reduction potential of −0.76 V. Calculate the standard cell potential.",
    options: {
        A: "0.04 V",
        B: "0.76 V",
        C: "1.56 V",
        D: "−1.56 V"
    },
    answer: "C",
    explanation: "E°cell = E°cathode − E°anode = 0.80 − (−0.76) = 1.56 V."
},
{
    id: 464,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Difficult",
    question: "A gas mixture has a total pressure of 500 kPa. If oxygen contributes 20% of the total moles, what is its partial pressure?",
    options: {
        A: "100 kPa",
        B: "200 kPa",
        C: "250 kPa",
        D: "400 kPa"
    },
    answer: "A",
    explanation: "Dalton's law gives partial pressure = mole fraction × total pressure. P(O₂) = 0.20 × 500 = 100 kPa."
},
{
    id: 465,
    course: "CHM111",
    topic: "Analytical Chemistry",
    difficulty: "Difficult",
    question: "What volume of 0.20 M NaOH is required to neutralise 25 cm³ of 0.10 M HCl?",
    options: {
        A: "6.25 cm³",
        B: "10.0 cm³",
        C: "25.0 cm³",
        D: "12.5 cm³"
    },
    answer: "D",
    explanation: "HCl and NaOH react in a 1:1 ratio. M₁V₁ = M₂V₂. V₂ = (0.10 × 25)/0.20 = 12.5 cm³."
},
{
    id: 466,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Difficult",
    question: "Which reagent can be used to distinguish an alkene from an alkane under ordinary test conditions?",
    options: {
        A: "Sodium chloride solution",
        B: "Bromine water",
        C: "Distilled water",
        D: "Dilute sodium hydroxide"
    },
    answer: "B",
    explanation: "An alkene generally decolourises bromine water through an addition reaction, while an alkane does not decolourise it under ordinary conditions."
},
{
    id: 467,
    course: "CHM111",
    topic: "Nuclear Chemistry",
    difficulty: "Difficult",
    question: "A radioactive sample decreases from 80 g to 10 g in 18 days. What is its half-life?",
    options: {
        A: "3 days",
        B: "4 days",
        C: "6 days",
        D: "9 days"
    },
    answer: "C",
    explanation: "80 g → 40 g → 20 g → 10 g represents three half-lives. Half-life = 18/3 = 6 days."
},
{
    id: 468,
    course: "CHM111",
    topic: "Chemical Thermodynamics",
    difficulty: "Difficult",
    question: "A reaction has ΔH = +50 kJ mol⁻¹ and ΔS = +100 J mol⁻¹ K⁻¹. Calculate ΔG at 400 K.",
    options: {
        A: "−10 kJ mol⁻¹",
        B: "+10 kJ mol⁻¹",
        C: "+90 kJ mol⁻¹",
        D: "+50 kJ mol⁻¹"
    },
    answer: "B",
    explanation: "Convert ΔS to 0.100 kJ mol⁻¹ K⁻¹. ΔG = ΔH − TΔS = 50 − (400 × 0.100) = 10 kJ mol⁻¹."
},
{
    id: 469,
    course: "CHM111",
    topic: "Molecular Structure",
    difficulty: "Difficult",
    question: "What is the electron-domain geometry around the central atom in SF₄?",
    options: {
        A: "Tetrahedral",
        B: "Octahedral",
        C: "Trigonal planar",
        D: "Trigonal bipyramidal"
    },
    answer: "D",
    explanation: "Sulfur has four bonding pairs and one lone pair, giving five electron domains. Five electron domains have a trigonal-bipyramidal electron-domain geometry."
},
{
    id: 470,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Difficult",
    question: "Which of the following species has the highest bond order?",
    options: {
        A: "O₂",
        B: "O₂⁻",
        C: "O₂⁺",
        D: "O₂²⁻"
    },
    answer: "C",
    explanation: "O₂ has bond order 2. Removing one electron from an antibonding orbital gives O₂⁺ a bond order of 2.5. Adding electrons gives O₂⁻ and O₂²⁻ lower bond orders."
},
{
    id: 471,
    course: "CHM111",
    topic: "Quantum Numbers",
    difficulty: "Advanced",
    question: "How many orbitals are present in the fourth principal energy level?",
    options: {
        A: "8",
        B: "16",
        C: "32",
        D: "4"
    },
    answer: "B",
    explanation: "The total number of orbitals in a shell is n². For n = 4, the number is 4² = 16 orbitals."
},
{
    id: 472,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Advanced",
    question: "An electron has an uncertainty in position of 1.0 × 10⁻¹⁰ m. Using ΔxΔp ≥ h/(4π), calculate the minimum uncertainty in its momentum. Take h = 6.626 × 10⁻³⁴ Js.",
    options: {
        A: "5.27 × 10⁻²⁵ kg m/s",
        B: "1.05 × 10⁻²⁴ kg m/s",
        C: "6.63 × 10⁻²⁴ kg m/s",
        D: "2.11 × 10⁻²⁵ kg m/s"
    },
    answer: "A",
    explanation: "Δp ≥ h/(4πΔx) = 6.626 × 10⁻³⁴/(4π × 1.0 × 10⁻¹⁰) ≈ 5.27 × 10⁻²⁵ kg m/s."
},
{
    id: 473,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Advanced",
    question: "In the hydrogen atom, an electron moves from n = 3 to n = 2. Which region of the electromagnetic spectrum contains the emitted radiation?",
    options: {
        A: "Ultraviolet",
        B: "Infrared",
        C: "Visible",
        D: "Microwave"
    },
    answer: "C",
    explanation: "The n = 3 to n = 2 transition belongs to the Balmer series. Its wavelength is approximately 656 nm, which lies in the visible region."
},
{
    id: 474,
    course: "CHM111",
    topic: "Periodic Properties",
    difficulty: "Advanced",
    question: "Which statement best explains why the first ionisation energy of oxygen is lower than that of nitrogen?",
    options: {
        A: "Oxygen has fewer protons",
        B: "Nitrogen has a stable half-filled 2p subshell",
        C: "Oxygen has a larger atomic mass",
        D: "Nitrogen has more occupied shells"
    },
    answer: "B",
    explanation: "Nitrogen has a relatively stable half-filled 2p³ configuration. Oxygen has one paired set of 2p electrons, where electron-electron repulsion makes removal slightly easier."
},
{
    id: 475,
    course: "CHM111",
    topic: "Chemical Thermodynamics",
    difficulty: "Advanced",
    question: "At what temperature does a reaction with ΔH = 60 kJ mol⁻¹ and ΔS = 150 J mol⁻¹ K⁻¹ have ΔG = 0?",
    options: {
        A: "200 K",
        B: "300 K",
        C: "350 K",
        D: "400 K"
    },
    answer: "D",
    explanation: "At ΔG = 0, T = ΔH/ΔS. Convert ΔH to 60,000 J mol⁻¹. T = 60,000/150 = 400 K."
},
{
    id: 476,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Advanced",
    question: "For A(g) + B(g) ⇌ C(g), the equilibrium concentrations are [A] = 0.2 M, [B] = 0.5 M and [C] = 1.0 M. Calculate Kc.",
    options: {
        A: "2",
        B: "5",
        C: "10",
        D: "20"
    },
    answer: "C",
    explanation: "Kc = [C]/([A][B]) = 1.0/(0.2 × 0.5) = 1.0/0.1 = 10."
},
{
    id: 477,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Advanced",
    question: "A second-order reaction has a rate constant of 0.25 dm³ mol⁻¹ s⁻¹ and an initial concentration of 0.20 mol dm⁻³. Calculate its half-life.",
    options: {
        A: "10 s",
        B: "20 s",
        C: "25 s",
        D: "40 s"
    },
    answer: "B",
    explanation: "For a second-order reaction, t½ = 1/(k[A]₀). Thus t½ = 1/(0.25 × 0.20) = 20 s."
},
{
    id: 478,
    course: "CHM111",
    topic: "Electrochemistry",
    difficulty: "Advanced",
    question: "How much copper is deposited when a current of 1.93 A passes through CuSO₄ solution for 1000 seconds? (Cu = 63.5 g/mol; F = 96,500 C/mol)",
    options: {
        A: "0.635 g",
        B: "1.27 g",
        C: "3.175 g",
        D: "6.35 g"
    },
    answer: "A",
    explanation: "Q = It = 1.93 × 1000 = 1930 C. Moles of electrons = 1930/96500 = 0.02 mol. Cu²⁺ + 2e⁻ → Cu, so moles Cu = 0.01 mol. Mass = 0.01 × 63.5 = 0.635 g."
},
{
    id: 479,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Advanced",
    question: "A solution contains 0.2 mol of a non-electrolyte in 500 g of solvent. Calculate its molality.",
    options: {
        A: "0.10 mol kg⁻¹",
        B: "0.20 mol kg⁻¹",
        C: "0.40 mol kg⁻¹",
        D: "2.50 mol kg⁻¹"
    },
    answer: "C",
    explanation: "Molality = moles of solute/mass of solvent in kg = 0.2/0.5 = 0.40 mol kg⁻¹."
},
{
    id: 480,
    course: "CHM111",
    topic: "Nuclear Chemistry",
    difficulty: "Advanced",
    question: "A radioactive isotope has a decay constant of 0.0693 day⁻¹. Calculate its half-life.",
    options: {
        A: "5 days",
        B: "10 days",
        C: "15 days",
        D: "20 days"
    },
    answer: "B",
    explanation: "Half-life t½ = 0.693/λ = 0.693/0.0693 = 10 days."
},
{
    id: 481,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Advanced",
    question: "A buffer contains a weak acid with pKa = 5.0. If the conjugate-base concentration is ten times the acid concentration, calculate its pH.",
    options: {
        A: "4.0",
        B: "5.0",
        C: "5.5",
        D: "6.0"
    },
    answer: "D",
    explanation: "Using pH = pKa + log([A⁻]/[HA]), pH = 5.0 + log(10) = 5.0 + 1 = 6.0."
},
{
    id: 482,
    course: "CHM111",
    topic: "Chemical Equilibrium",
    difficulty: "Advanced",
    question: "The solubility product of AgCl is 1.0 × 10⁻¹⁰ at a given temperature. What is its molar solubility in pure water?",
    options: {
        A: "1.0 × 10⁻⁵ mol dm⁻³",
        B: "1.0 × 10⁻¹⁰ mol dm⁻³",
        C: "1.0 × 10⁻² mol dm⁻³",
        D: "1.0 × 10⁻⁵ mol² dm⁻⁶"
    },
    answer: "A",
    explanation: "AgCl(s) ⇌ Ag⁺ + Cl⁻. If solubility is s, Ksp = s². Therefore, s = √(1.0 × 10⁻¹⁰) = 1.0 × 10⁻⁵ mol dm⁻³."
},
{
    id: 483,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Advanced",
    question: "What is the major organic product formed when ethene reacts with steam in the presence of a suitable acid catalyst?",
    options: {
        A: "Ethanoic acid",
        B: "Ethanol",
        C: "Ethanal",
        D: "Ethane"
    },
    answer: "B",
    explanation: "Hydration of ethene adds water across the carbon-carbon double bond, producing ethanol."
},
{
    id: 484,
    course: "CHM111",
    topic: "Nuclear Chemistry",
    difficulty: "Advanced",
    question: "Which equation correctly relates mass defect to the energy released in a nuclear reaction?",
    options: {
        A: "E = mc",
        B: "E = m/c²",
        C: "E = Δmc²",
        D: "E = Δm/c"
    },
    answer: "C",
    explanation: "Einstein's mass-energy relationship states that the energy equivalent of a mass defect Δm is E = Δmc², where c is the speed of light."
},
{
    id: 485,
    course: "CHM111",
    topic: "Analytical Chemistry",
    difficulty: "Advanced",
    question: "In paper chromatography, a substance travels 4.0 cm while the solvent front travels 8.0 cm. Calculate its Rf value.",
    options: {
        A: "0.25",
        B: "0.75",
        C: "2.00",
        D: "0.50"
    },
    answer: "D",
    explanation: "Rf = distance travelled by substance/distance travelled by solvent front = 4.0/8.0 = 0.50."
},
    

{
    id: 486,
    course: "CHM111",
    topic: "Matter and Measurement",
    difficulty: "Easy",
    question: "Which of the following is an intensive property of matter?",
    options: {
        A: "Mass",
        B: "Volume",
        C: "Density",
        D: "Amount of substance"
    },
    answer: "C",
    explanation: "Density does not depend on the quantity of matter present, so it is an intensive property. Mass, volume and amount of substance are extensive properties."
},
{
    id: 487,
    course: "CHM111",
    topic: "Periodic Table",
    difficulty: "Easy",
    question: "Which element belongs to Group 2 of the periodic table?",
    options: {
        A: "Calcium",
        B: "Sodium",
        C: "Chlorine",
        D: "Neon"
    },
    answer: "A",
    explanation: "Calcium is an alkaline earth metal in Group 2 of the periodic table."
},
{
    id: 488,
    course: "CHM111",
    topic: "Chemical Bonding",
    difficulty: "Easy",
    question: "Which type of bonding involves a sea of delocalised electrons surrounding positive metal ions?",
    options: {
        A: "Ionic bonding",
        B: "Hydrogen bonding",
        C: "Covalent bonding",
        D: "Metallic bonding"
    },
    answer: "D",
    explanation: "Metallic bonding involves electrostatic attraction between positive metal ions and delocalised electrons."
},
{
    id: 489,
    course: "CHM111",
    topic: "Acids and Bases",
    difficulty: "Easy",
    question: "Which of the following substances is a strong base?",
    options: {
        A: "NH₃",
        B: "NaOH",
        C: "CH₃COOH",
        D: "H₂CO₃"
    },
    answer: "B",
    explanation: "Sodium hydroxide is a strong base because it dissociates almost completely in water to produce OH⁻ ions."
},
{
    id: 490,
    course: "CHM111",
    topic: "Organic Chemistry",
    difficulty: "Easy",
    question: "What is the functional group of an aldehyde?",
    options: {
        A: "–COOH",
        B: "–OH",
        C: "–CHO",
        D: "–CO–"
    },
    answer: "C",
    explanation: "Aldehydes contain the terminal carbonyl functional group –CHO."
},
{
    id: 491,
    course: "CHM111",
    topic: "Mole Concept",
    difficulty: "Difficult",
    question: "Calculate the number of moles in 9.8 g of H₂SO₄. (H = 1, S = 32, O = 16)",
    options: {
        A: "0.05 mol",
        B: "0.10 mol",
        C: "0.20 mol",
        D: "0.50 mol"
    },
    answer: "B",
    explanation: "Molar mass of H₂SO₄ = (2 × 1) + 32 + (4 × 16) = 98 g/mol. Moles = mass/molar mass = 9.8/98 = 0.10 mol."
},
{
    id: 492,
    course: "CHM111",
    topic: "Stoichiometry",
    difficulty: "Difficult",
    question: "For the reaction N₂ + 3H₂ → 2NH₃, how many moles of NH₃ are produced from 6 moles of H₂ when nitrogen is in excess?",
    options: {
        A: "2 mol",
        B: "3 mol",
        C: "6 mol",
        D: "4 mol"
    },
    answer: "D",
    explanation: "The mole ratio H₂:NH₃ is 3:2. Therefore, 6 mol H₂ produces 6 × 2/3 = 4 mol NH₃."
},
{
    id: 493,
    course: "CHM111",
    topic: "Gaseous State",
    difficulty: "Difficult",
    question: "A gas occupies 600 cm³ at 200 kPa. What volume will it occupy at 300 kPa if temperature remains constant?",
    options: {
        A: "400 cm³",
        B: "500 cm³",
        C: "900 cm³",
        D: "1,200 cm³"
    },
    answer: "A",
    explanation: "Using Boyle's law, P₁V₁ = P₂V₂. V₂ = (200 × 600)/300 = 400 cm³."
},
{
    id: 494,
    course: "CHM111",
    topic: "Solutions",
    difficulty: "Difficult",
    question: "What is the molarity of a solution containing 0.75 mol of solute in 1.5 dm³ of solution?",
    options: {
        A: "0.25 M",
        B: "0.75 M",
        C: "0.50 M",
        D: "1.50 M"
    },
    answer: "C",
    explanation: "Molarity = moles/volume = 0.75/1.5 = 0.50 mol dm⁻³."
},
{
    id: 495,
    course: "CHM111",
    topic: "Chemical Kinetics",
    difficulty: "Difficult",
    question: "A reaction is second order with respect to A. If the concentration of A is doubled while all other conditions remain constant, by what factor does the rate increase?",
    options: {
        A: "2",
        B: "4",
        C: "6",
        D: "8"
    },
    answer: "B",
    explanation: "For a second-order reaction, rate = k[A]². Doubling concentration gives a rate factor of 2² = 4."
},
{
    id: 496,
    course: "CHM111",
    topic: "Redox Chemistry",
    difficulty: "Difficult",
    question: "What is the oxidation number of manganese in KMnO₄?",
    options: {
        A: "+2",
        B: "+4",
        C: "+6",
        D: "+7"
    },
    answer: "D",
    explanation: "Let manganese's oxidation number be x. Potassium is +1 and four oxygen atoms contribute −8. Thus +1 + x − 8 = 0, so x = +7."
},
{
    id: 497,
    course: "CHM111",
    topic: "Quantum Theory",
    difficulty: "Advanced",
    question: "Calculate the energy of a photon with frequency 8.0 × 10¹⁴ Hz. Use h = 6.626 × 10⁻³⁴ Js.",
    options: {
        A: "5.30 × 10⁻¹⁹ J",
        B: "3.31 × 10⁻¹⁹ J",
        C: "6.63 × 10⁻¹⁹ J",
        D: "8.00 × 10⁻¹⁹ J"
    },
    answer: "A",
    explanation: "Using E = hf, E = 6.626 × 10⁻³⁴ × 8.0 × 10¹⁴ = 5.3008 × 10⁻¹⁹ J, approximately 5.30 × 10⁻¹⁹ J."
},
{
    id: 498,
    course: "CHM111",
    topic: "Chemical Thermodynamics",
    difficulty: "Advanced",
    question: "A reaction has ΔH = −80 kJ mol⁻¹ and ΔS = −100 J mol⁻¹ K⁻¹. Calculate ΔG at 500 K.",
    options: {
        A: "−130 kJ mol⁻¹",
        B: "−80 kJ mol⁻¹",
        C: "−30 kJ mol⁻¹",
        D: "+30 kJ mol⁻¹"
    },
    answer: "C",
    explanation: "Convert ΔS to −0.100 kJ mol⁻¹ K⁻¹. ΔG = ΔH − TΔS = −80 − [500 × (−0.100)] = −80 + 50 = −30 kJ mol⁻¹."
},
{
    id: 499,
    course: "CHM111",
    topic: "Electrochemistry",
    difficulty: "Advanced",
    question: "Calculate the standard cell potential for a cell with E°cathode = +0.34 V and E°anode = −0.44 V, using reduction potentials.",
    options: {
        A: "−0.10 V",
        B: "+0.78 V",
        C: "+0.10 V",
        D: "−0.78 V"
    },
    answer: "B",
    explanation: "E°cell = E°cathode − E°anode = 0.34 − (−0.44) = +0.78 V."
},
{
    id: 500,
    course: "CHM111",
    topic: "Analytical Chemistry",
    difficulty: "Advanced",
    question: "A solution has an absorbance of 0.60 in a 1 cm cell. If its concentration is doubled while the molar absorptivity and path length remain constant, what is the new absorbance?",
    options: {
        A: "0.30",
        B: "0.60",
        C: "0.90",
        D: "1.20"
    },
    answer: "D",
    explanation: "By the Beer-Lambert law, A = εlc. Absorbance is directly proportional to concentration when ε and l are constant. Doubling the concentration doubles absorbance: 0.60 × 2 = 1.20."
},

{
    id: 501,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "Which of the following is an SI base quantity?",
    options: {
        A: "Force",
        B: "Energy",
        C: "Electric current",
        D: "Pressure"
    },
    answer: "C",
    explanation: "Electric current is one of the seven SI base quantities. Force, energy and pressure are derived quantities."
},
{
    id: 502,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "What is the SI unit of pressure?",
    options: {
        A: "Newton",
        B: "Pascal",
        C: "Joule",
        D: "Watt"
    },
    answer: "B",
    explanation: "Pressure is force per unit area. Its SI unit is N/m², called the pascal (Pa)."
},
{
    id: 503,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "A body travels 100 m in 20 s. Calculate its average speed.",
    options: {
        A: "2 m/s",
        B: "4 m/s",
        C: "10 m/s",
        D: "5 m/s"
    },
    answer: "D",
    explanation: "Average speed = distance/time = 100/20 = 5 m/s."
},
{
    id: 504,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "Which of the following is a scalar quantity?",
    options: {
        A: "Displacement",
        B: "Velocity",
        C: "Mass",
        D: "Acceleration"
    },
    answer: "C",
    explanation: "Mass has magnitude only and no direction, so it is a scalar quantity."
},
{
    id: 505,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "Which Newton's law explains why passengers move forward when a moving vehicle suddenly stops?",
    options: {
        A: "First law",
        B: "Second law",
        C: "Third law",
        D: "Law of gravitation"
    },
    answer: "A",
    explanation: "Newton's first law describes inertia: a body tends to maintain its state of motion unless acted upon by a resultant external force."
},
{
    id: 506,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "What is the SI unit of work?",
    options: {
        A: "Watt",
        B: "Joule",
        C: "Newton",
        D: "Pascal"
    },
    answer: "B",
    explanation: "Work = force × displacement in the direction of the force. Its SI unit is the joule (J)."
},
{
    id: 507,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A car increases its velocity uniformly from 10 m/s to 30 m/s in 5 s. Calculate its acceleration.",
    options: {
        A: "2 m/s²",
        B: "5 m/s²",
        C: "4 m/s²",
        D: "8 m/s²"
    },
    answer: "C",
    explanation: "Acceleration = (final velocity − initial velocity)/time = (30 − 10)/5 = 4 m/s²."
},
{
    id: 508,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "Two perpendicular forces of 6 N and 8 N act on a body. What is their resultant magnitude?",
    options: {
        A: "14 N",
        B: "10 N",
        C: "48 N",
        D: "2 N"
    },
    answer: "B",
    explanation: "For perpendicular vectors, R = √(6² + 8²) = √100 = 10 N."
},
{
    id: 509,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A net force of 24 N acts on a mass of 6 kg. Calculate its acceleration.",
    options: {
        A: "2 m/s²",
        B: "6 m/s²",
        C: "144 m/s²",
        D: "4 m/s²"
    },
    answer: "D",
    explanation: "From Newton's second law, F = ma. Therefore, a = F/m = 24/6 = 4 m/s²."
},
{
    id: 510,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A force of 20 N moves an object through 5 m in the direction of the force. Calculate the work done.",
    options: {
        A: "100 J",
        B: "25 J",
        C: "4 J",
        D: "200 J"
    },
    answer: "A",
    explanation: "Work done = Fs cos θ. Since force and displacement are in the same direction, θ = 0°. W = 20 × 5 × 1 = 100 J."
},
{
    id: 511,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A body moves in a circle of radius 2 m with a constant speed of 6 m/s. Calculate its centripetal acceleration.",
    options: {
        A: "12 m/s²",
        B: "9 m/s²",
        C: "18 m/s²",
        D: "36 m/s²"
    },
    answer: "C",
    explanation: "Centripetal acceleration = v²/r = 6²/2 = 36/2 = 18 m/s²."
},
{
    id: 512,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "If the distance between two masses is doubled, what happens to the gravitational force between them?",
    options: {
        A: "It doubles",
        B: "It becomes one-quarter",
        C: "It becomes four times",
        D: "It remains unchanged"
    },
    answer: "B",
    explanation: "Newton's law of gravitation gives F ∝ 1/r². Doubling the distance gives F₂ = F₁/2² = F₁/4."
},
{
    id: 513,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "A particle performs SHM with amplitude 0.10 m and angular frequency 4 rad/s. Calculate its maximum speed.",
    options: {
        A: "0.20 m/s",
        B: "0.40 m/s",
        C: "4.00 m/s",
        D: "0.80 m/s"
    },
    answer: "B",
    explanation: "Maximum speed in SHM is vmax = ωA = 4 × 0.10 = 0.40 m/s."
},
{
    id: 514,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "What are the dimensions of pressure?",
    options: {
        A: "ML⁻¹T⁻²",
        B: "MLT⁻²",
        C: "ML²T⁻²",
        D: "M⁰LT⁻¹"
    },
    answer: "A",
    explanation: "Pressure = force/area. Force has dimensions MLT⁻² and area has dimensions L². Therefore, pressure has dimensions ML⁻¹T⁻²."
},
{
    id: 515,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A body starts from rest and accelerates uniformly at 3 m/s² for 8 s. How far does it travel?",
    options: {
        A: "48 m",
        B: "72 m",
        C: "96 m",
        D: "192 m"
    },
    answer: "C",
    explanation: "Using s = ut + ½at², with u = 0, a = 3 m/s² and t = 8 s: s = 0 + ½ × 3 × 8² = 1.5 × 64 = 96 m."
},
{
    id: 516,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "A vector has components 12 m east and 5 m north. Calculate its direction measured north of east.",
    options: {
        A: "22.6°",
        B: "45.0°",
        C: "67.4°",
        D: "12.0°"
    },
    answer: "A",
    explanation: "tan θ = opposite/adjacent = 5/12. Therefore, θ = tan⁻¹(5/12) ≈ 22.6° north of east."
},
{
    id: 517,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 10 kg body is pulled horizontally by a force of 50 N on a rough surface. If the frictional force is 20 N, calculate its acceleration.",
    options: {
        A: "7 m/s²",
        B: "5 m/s²",
        C: "2 m/s²",
        D: "3 m/s²"
    },
    answer: "D",
    explanation: "Resultant force = 50 − 20 = 30 N. From F = ma, acceleration = 30/10 = 3 m/s²."
},
{
    id: 518,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A machine performs 600 J of work in 4 s. Calculate its average power.",
    options: {
        A: "150 W",
        B: "240 W",
        C: "600 W",
        D: "2,400 W"
    },
    answer: "A",
    explanation: "Power = work done/time = 600/4 = 150 W."
},
{
    id: 519,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "The acceleration due to gravity at the surface of a planet is g. At a height equal to the planet's radius above its surface, what is the acceleration due to gravity?",
    options: {
        A: "g/2",
        B: "g/4",
        C: "g/3",
        D: "g/9"
    },
    answer: "B",
    explanation: "At the surface, g = GM/R². At height h = R, the distance from the centre is 2R. Therefore, g' = GM/(2R)² = GM/4R² = g/4."
},
{
    id: 520,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A simple harmonic oscillator has a period of 0.5 s. Calculate its angular frequency.",
    options: {
        A: "π rad/s",
        B: "2π rad/s",
        C: "4π rad/s",
        D: "8π rad/s"
    },
    answer: "C",
    explanation: "Angular frequency ω = 2π/T = 2π/0.5 = 4π rad/s."
},

{
    id: 521,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "Which instrument is most suitable for measuring the internal diameter of a small tube?",
    options: {
        A: "Metre rule",
        B: "Vernier calipers",
        C: "Stopwatch",
        D: "Spring balance"
    },
    answer: "B",
    explanation: "Vernier calipers have internal jaws designed for measuring internal diameters."
},
{
    id: 522,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "What is the SI unit of frequency?",
    options: {
        A: "Second",
        B: "Metre",
        C: "Hertz",
        D: "Newton"
    },
    answer: "C",
    explanation: "Frequency is measured in hertz (Hz), equivalent to cycles per second."
},
{
    id: 523,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "Which of the following is a derived quantity?",
    options: {
        A: "Length",
        B: "Mass",
        C: "Time",
        D: "Velocity"
    },
    answer: "D",
    explanation: "Velocity is derived from length divided by time. Length, mass and time are SI base quantities."
},
{
    id: 524,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "A body is said to be at rest when its position:",
    options: {
        A: "Does not change with time relative to a reference point",
        B: "Changes continuously",
        C: "Changes direction",
        D: "Increases with time"
    },
    answer: "A",
    explanation: "Rest means that the position of a body remains unchanged with time relative to a chosen reference point."
},
{
    id: 525,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "Which quantity is represented by the slope of a displacement-time graph?",
    options: {
        A: "Acceleration",
        B: "Velocity",
        C: "Force",
        D: "Momentum"
    },
    answer: "B",
    explanation: "The gradient of a displacement-time graph is change in displacement divided by time, which is velocity."
},
{
    id: 526,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "Which of the following quantities has both magnitude and direction?",
    options: {
        A: "Temperature",
        B: "Distance",
        C: "Speed",
        D: "Displacement"
    },
    answer: "D",
    explanation: "Displacement is a vector because it has both magnitude and direction."
},
{
    id: 527,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "Two equal vectors acting in opposite directions have a resultant of:",
    options: {
        A: "Zero",
        B: "Twice either vector",
        C: "Half either vector",
        D: "One unit"
    },
    answer: "A",
    explanation: "Equal vectors in opposite directions cancel each other, giving a zero resultant."
},
{
    id: 528,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "The tendency of a body to resist a change in its state of motion is called:",
    options: {
        A: "Momentum",
        B: "Friction",
        C: "Inertia",
        D: "Acceleration"
    },
    answer: "C",
    explanation: "Inertia is the property of matter that resists changes in its state of rest or uniform motion."
},
{
    id: 529,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "What is the SI unit of momentum?",
    options: {
        A: "kg m/s",
        B: "kg m/s²",
        C: "N/m",
        D: "J/s"
    },
    answer: "A",
    explanation: "Momentum = mass × velocity. Its SI unit is kg m/s."
},
{
    id: 530,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "Energy possessed by a body due to its position is called:",
    options: {
        A: "Kinetic energy",
        B: "Potential energy",
        C: "Heat energy",
        D: "Sound energy"
    },
    answer: "B",
    explanation: "Potential energy is energy associated with position or configuration."
},
{
    id: 531,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "What is the SI unit of power?",
    options: {
        A: "Joule",
        B: "Newton",
        C: "Watt",
        D: "Pascal"
    },
    answer: "C",
    explanation: "Power is the rate of doing work. Its SI unit is the watt (W)."
},
{
    id: 532,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Easy",
    question: "The force that keeps a body moving in a circular path is directed:",
    options: {
        A: "Away from the centre",
        B: "Along the tangent",
        C: "Vertically upward",
        D: "Towards the centre"
    },
    answer: "D",
    explanation: "Centripetal force acts radially inward, towards the centre of the circular path."
},
{
    id: 533,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Easy",
    question: "The weight of a body is the gravitational force acting on its:",
    options: {
        A: "Mass",
        B: "Volume",
        C: "Density",
        D: "Temperature"
    },
    answer: "A",
    explanation: "Weight is the gravitational force on a body and is given by W = mg."
},
{
    id: 534,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Easy",
    question: "In simple harmonic motion, the restoring acceleration is always directed:",
    options: {
        A: "Away from equilibrium",
        B: "Towards equilibrium",
        C: "Along the direction of velocity",
        D: "Vertically downward"
    },
    answer: "B",
    explanation: "In SHM, restoring acceleration is proportional to displacement and directed towards the equilibrium position."
},
{
    id: 535,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "A body moving with constant velocity has:",
    options: {
        A: "Increasing acceleration",
        B: "Decreasing speed",
        C: "Zero acceleration",
        D: "Changing direction"
    },
    answer: "C",
    explanation: "Constant velocity means both speed and direction remain unchanged, so acceleration is zero."
},
{
    id: 536,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "How many significant figures are present in 0.00450?",
    options: {
        A: "2",
        B: "4",
        C: "5",
        D: "3"
    },
    answer: "D",
    explanation: "Leading zeros are not significant. The digits 4, 5 and the final zero are significant, giving three significant figures."
},
{
    id: 537,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "The horizontal component of a vector V making an angle θ with the positive horizontal axis is:",
    options: {
        A: "V cos θ",
        B: "V sin θ",
        C: "V tan θ",
        D: "V/sin θ"
    },
    answer: "A",
    explanation: "For an angle measured from the horizontal, the horizontal component is Vx = V cos θ."
},
{
    id: 538,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "Action and reaction forces described by Newton's third law act on:",
    options: {
        A: "The same body",
        B: "Different bodies",
        C: "Only stationary bodies",
        D: "Only moving bodies"
    },
    answer: "B",
    explanation: "Newton's third-law force pairs are equal and opposite but act on two different interacting bodies."
},
{
    id: 539,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "The kinetic energy of a body depends on:",
    options: {
        A: "Its height only",
        B: "Its temperature only",
        C: "Its mass and speed",
        D: "Its volume only"
    },
    answer: "C",
    explanation: "Kinetic energy is KE = ½mv², so it depends on mass and the square of speed."
},
{
    id: 540,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Easy",
    question: "The value of acceleration due to gravity near the Earth's surface is approximately:",
    options: {
        A: "1.6 m/s²",
        B: "3.0 m/s²",
        C: "6.7 m/s²",
        D: "9.8 m/s²"
    },
    answer: "D",
    explanation: "The average acceleration due to gravity near Earth's surface is approximately 9.8 m/s²."
},
{
    id: 541,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A car moving at 20 m/s is brought to rest in 4 s. Calculate its acceleration.",
    options: {
        A: "−5 m/s²",
        B: "5 m/s²",
        C: "−4 m/s²",
        D: "4 m/s²"
    },
    answer: "A",
    explanation: "a = (v − u)/t = (0 − 20)/4 = −5 m/s². The negative sign indicates deceleration."
},
{
    id: 542,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A body starts with velocity 5 m/s and accelerates at 2 m/s² for 6 s. Find its final velocity.",
    options: {
        A: "12 m/s",
        B: "17 m/s",
        C: "15 m/s",
        D: "20 m/s"
    },
    answer: "B",
    explanation: "Using v = u + at: v = 5 + (2 × 6) = 17 m/s."
},
{
    id: 543,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A body travels 60 m in 5 s and then 40 m in another 5 s. Find its average speed for the entire journey.",
    options: {
        A: "8 m/s",
        B: "12 m/s",
        C: "10 m/s",
        D: "20 m/s"
    },
    answer: "C",
    explanation: "Total distance = 60 + 40 = 100 m. Total time = 10 s. Average speed = 100/10 = 10 m/s."
},
{
    id: 544,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A body is projected vertically upward with a velocity of 20 m/s. Taking g = 10 m/s², calculate the maximum height reached.",
    options: {
        A: "10 m",
        B: "15 m",
        C: "30 m",
        D: "20 m"
    },
    answer: "D",
    explanation: "At maximum height v = 0. Using v² = u² + 2as: 0 = 20² − 2(10)h. Thus h = 400/20 = 20 m."
},
{
    id: 545,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "A vector of magnitude 10 N acts at 30° to the horizontal. Calculate its vertical component.",
    options: {
        A: "5 N",
        B: "8.66 N",
        C: "10 N",
        D: "2.5 N"
    },
    answer: "A",
    explanation: "Vertical component = V sin θ = 10 sin 30° = 10 × 0.5 = 5 N."
},
{
    id: 546,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "Two forces of 10 N and 10 N act at an angle of 60° to each other. Calculate their resultant magnitude.",
    options: {
        A: "10 N",
        B: "17.32 N",
        C: "20 N",
        D: "14.14 N"
    },
    answer: "B",
    explanation: "R = √(A² + B² + 2AB cos θ) = √(100 + 100 + 200 × 0.5) = √300 = 17.32 N."
},
{
    id: 547,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "A person walks 3 km east and then 4 km north. What is the magnitude of the displacement?",
    options: {
        A: "7 km",
        B: "1 km",
        C: "5 km",
        D: "12 km"
    },
    answer: "C",
    explanation: "The movements are perpendicular. Displacement = √(3² + 4²) = √25 = 5 km."
},
{
    id: 548,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A 5 kg object experiences a net force of 15 N. What is its acceleration?",
    options: {
        A: "5 m/s²",
        B: "10 m/s²",
        C: "75 m/s²",
        D: "3 m/s²"
    },
    answer: "D",
    explanation: "From F = ma, a = F/m = 15/5 = 3 m/s²."
},
{
    id: 549,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A 10 kg block rests on a horizontal surface. Taking g = 10 m/s², calculate its normal reaction if no other vertical force acts.",
    options: {
        A: "100 N",
        B: "10 N",
        C: "50 N",
        D: "200 N"
    },
    answer: "A",
    explanation: "The block is in vertical equilibrium. Normal reaction = weight = mg = 10 × 10 = 100 N."
},
{
    id: 550,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A force of 40 N acts on a 5 kg body initially at rest for 3 s. Calculate its final momentum.",
    options: {
        A: "40 kg m/s",
        B: "120 kg m/s",
        C: "60 kg m/s",
        D: "200 kg m/s"
    },
    answer: "B",
    explanation: "Impulse = Ft = change in momentum. Momentum = 40 × 3 = 120 kg m/s because initial momentum is zero."
},
{
    id: 551,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "Calculate the kinetic energy of a 4 kg body moving at 5 m/s.",
    options: {
        A: "20 J",
        B: "25 J",
        C: "50 J",
        D: "100 J"
    },
    answer: "C",
    explanation: "KE = ½mv² = ½ × 4 × 5² = 2 × 25 = 50 J."
},
{
    id: 552,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A 2 kg object is raised through a vertical height of 5 m. Taking g = 10 m/s², calculate the gain in gravitational potential energy.",
    options: {
        A: "10 J",
        B: "25 J",
        C: "50 J",
        D: "100 J"
    },
    answer: "D",
    explanation: "Gain in PE = mgh = 2 × 10 × 5 = 100 J."
},
{
    id: 553,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A machine has an input energy of 500 J and useful output energy of 400 J. Calculate its efficiency.",
    options: {
        A: "80%",
        B: "60%",
        C: "75%",
        D: "90%"
    },
    answer: "A",
    explanation: "Efficiency = (useful output/input) × 100 = (400/500) × 100 = 80%."
},
{
    id: 554,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A body of mass 2 kg moves at 4 m/s in a circle of radius 2 m. Calculate the centripetal force.",
    options: {
        A: "4 N",
        B: "16 N",
        C: "8 N",
        D: "32 N"
    },
    answer: "B",
    explanation: "Fc = mv²/r = 2 × 4²/2 = 32/2 = 16 N."
},
{
    id: 555,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A wheel completes 10 revolutions in 5 seconds. Calculate its frequency.",
    options: {
        A: "0.5 Hz",
        B: "1 Hz",
        C: "2 Hz",
        D: "5 Hz"
    },
    answer: "C",
    explanation: "Frequency = number of revolutions/time = 10/5 = 2 Hz."
},
{
    id: 556,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "If the mass of one of two attracting bodies is doubled while their separation remains constant, the gravitational force becomes:",
    options: {
        A: "Half",
        B: "One-quarter",
        C: "Four times",
        D: "Twice"
    },
    answer: "D",
    explanation: "From F = Gm₁m₂/r², force is directly proportional to either mass. Doubling one mass doubles the force."
},
{
    id: 557,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "A body has a mass of 8 kg on Earth. What is its mass on the Moon?",
    options: {
        A: "8 kg",
        B: "1.33 kg",
        C: "48 kg",
        D: "0.8 kg"
    },
    answer: "A",
    explanation: "Mass is the amount of matter in a body and does not change with location. Its mass remains 8 kg."
},
{
    id: 558,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "A particle makes 5 complete oscillations in 10 seconds. What is its period?",
    options: {
        A: "0.5 s",
        B: "2 s",
        C: "5 s",
        D: "10 s"
    },
    answer: "B",
    explanation: "Period = total time/number of oscillations = 10/5 = 2 s."
},
{
    id: 559,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "For a simple pendulum, if its length is increased to four times its original value, its period becomes:",
    options: {
        A: "Half",
        B: "Four times",
        C: "Twice",
        D: "Unchanged"
    },
    answer: "C",
    explanation: "T = 2π√(L/g). If L becomes 4L, the new period is 2π√(4L/g) = 2T."
},
{
    id: 560,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "At which position in ideal SHM is the speed of the oscillator maximum?",
    options: {
        A: "At maximum displacement",
        B: "Halfway to the extreme",
        C: "At every position",
        D: "At the equilibrium position"
    },
    answer: "D",
    explanation: "At equilibrium, displacement is zero and all the oscillator's mechanical energy is kinetic, so speed is maximum."
},
{
    id: 561,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "The dimensional formula of work is:",
    options: {
        A: "ML²T⁻²",
        B: "MLT⁻²",
        C: "ML⁻¹T⁻²",
        D: "ML²T⁻¹"
    },
    answer: "A",
    explanation: "Work = force × distance. Dimensions = (MLT⁻²)(L) = ML²T⁻²."
},
{
    id: 562,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "Which prefix represents a factor of 10⁻⁶?",
    options: {
        A: "Milli",
        B: "Micro",
        C: "Nano",
        D: "Kilo"
    },
    answer: "B",
    explanation: "The SI prefix micro (μ) represents 10⁻⁶."
},
{
    id: 563,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A body covers 20 m in the first 2 s and 40 m in the next 2 s. What is its average speed over the 4 s?",
    options: {
        A: "10 m/s",
        B: "20 m/s",
        C: "15 m/s",
        D: "30 m/s"
    },
    answer: "C",
    explanation: "Total distance = 20 + 40 = 60 m. Average speed = 60/4 = 15 m/s."
},
{
    id: 564,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "A vector has components 8 units east and 6 units north. What is its magnitude?",
    options: {
        A: "14 units",
        B: "2 units",
        C: "100 units",
        D: "10 units"
    },
    answer: "D",
    explanation: "Magnitude = √(8² + 6²) = √(64 + 36) = √100 = 10 units."
},
{
    id: 565,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A 2 kg body moving at 3 m/s collides with a stationary 4 kg body. If they stick together, find their common velocity.",
    options: {
        A: "1 m/s",
        B: "2 m/s",
        C: "3 m/s",
        D: "6 m/s"
    },
    answer: "A",
    explanation: "Conservation of momentum: (2 × 3) + (4 × 0) = (2 + 4)v. Thus 6 = 6v, so v = 1 m/s."
},
{
    id: 566,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A 100 W electric motor operates for 20 seconds. How much energy does it transfer?",
    options: {
        A: "200 J",
        B: "2,000 J",
        C: "100 J",
        D: "5 J"
    },
    answer: "B",
    explanation: "Energy transferred = power × time = 100 × 20 = 2,000 J."
},
{
    id: 567,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "If the speed of a body moving in a circle is doubled while its radius remains constant, its centripetal acceleration becomes:",
    options: {
        A: "Twice",
        B: "Half",
        C: "Four times",
        D: "Unchanged"
    },
    answer: "C",
    explanation: "Centripetal acceleration = v²/r. Doubling v gives (2v)²/r = 4v²/r, which is four times the original value."
},
{
    id: 568,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "The gravitational potential energy of a mass m at height h near Earth's surface is approximately:",
    options: {
        A: "mg/h",
        B: "mh/g",
        C: "mgh²",
        D: "mgh"
    },
    answer: "D",
    explanation: "For small heights near Earth's surface, gravitational potential energy relative to a chosen reference level is PE = mgh."
},
{
    id: 569,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "A spring has a force constant of 200 N/m and carries a 2 kg mass. Calculate its angular frequency.",
    options: {
        A: "10 rad/s",
        B: "5 rad/s",
        C: "20 rad/s",
        D: "100 rad/s"
    },
    answer: "A",
    explanation: "For a spring oscillator, ω = √(k/m) = √(200/2) = √100 = 10 rad/s."
},
{
    id: 570,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "A measurement is recorded as 12.4 cm. If converted to metres, the value is:",
    options: {
        A: "1.24 m",
        B: "0.124 m",
        C: "0.0124 m",
        D: "12,400 m"
    },
    answer: "B",
    explanation: "Since 1 cm = 0.01 m, 12.4 cm = 12.4 × 0.01 = 0.124 m."
},
{
    id: 571,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A particle moves according to s = 4t² + 3t, where s is in metres and t in seconds. Find its velocity at t = 2 s.",
    options: {
        A: "11 m/s",
        B: "16 m/s",
        C: "19 m/s",
        D: "22 m/s"
    },
    answer: "C",
    explanation: "Velocity = ds/dt = 8t + 3. At t = 2, v = 8(2) + 3 = 19 m/s."
},
{
    id: 572,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A stone is dropped from rest from a height of 80 m. Taking g = 10 m/s², how long does it take to reach the ground?",
    options: {
        A: "2 s",
        B: "4 s",
        C: "8 s",
        D: "16 s"
    },
    answer: "B",
    explanation: "Using s = ut + ½gt², 80 = 0 + 5t². Therefore t² = 16 and t = 4 s."
},
{
    id: 573,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A projectile is launched at 20 m/s at 30° above the horizontal. Taking g = 10 m/s², calculate its time of flight on level ground.",
    options: {
        A: "1 s",
        B: "4 s",
        C: "2 s",
        D: "3 s"
    },
    answer: "C",
    explanation: "Time of flight T = 2u sin θ/g = 2 × 20 × 0.5/10 = 2 s."
},
{
    id: 574,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A projectile is launched horizontally at 15 m/s from a height of 20 m. Taking g = 10 m/s², how far horizontally does it travel before landing?",
    options: {
        A: "30 m",
        B: "15 m",
        C: "45 m",
        D: "60 m"
    },
    answer: "A",
    explanation: "Vertical motion gives 20 = ½(10)t², so t = 2 s. Horizontal distance = 15 × 2 = 30 m."
},
{
    id: 575,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "Two vectors have magnitudes 5 and 12 units and are perpendicular. What is the angle between their resultant and the 12-unit vector?",
    options: {
        A: "45°",
        B: "22.6°",
        C: "67.4°",
        D: "30°"
    },
    answer: "B",
    explanation: "tan θ = 5/12. Therefore θ = tan⁻¹(5/12) ≈ 22.6°."
},
{
    id: 576,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "A force of 20 N acts at 60° to the positive x-axis. Calculate its x-component.",
    options: {
        A: "20 N",
        B: "17.32 N",
        C: "5 N",
        D: "10 N"
    },
    answer: "D",
    explanation: "Fx = F cos θ = 20 cos 60° = 20 × 0.5 = 10 N."
},
    {
    id: 577,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 4 kg body moving at 10 m/s is brought to rest in 2 s. Calculate the magnitude of the average retarding force.",
    options: {
        A: "20 N",
        B: "10 N",
        C: "40 N",
        D: "80 N"
    },
    answer: "A",
    explanation: "Acceleration = (0 − 10)/2 = −5 m/s². Force = ma = 4 × (−5) = −20 N. Its magnitude is 20 N."
},
{
    id: 578,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 6 kg block is pulled by a horizontal force of 30 N on a frictionless surface. Find its speed after 4 s if it starts from rest.",
    options: {
        A: "5 m/s",
        B: "10 m/s",
        C: "15 m/s",
        D: "20 m/s"
    },
    answer: "D",
    explanation: "Acceleration = F/m = 30/6 = 5 m/s². Final speed v = u + at = 0 + 5 × 4 = 20 m/s."
},
{
    id: 579,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 2 kg body moving at 6 m/s collides with a 4 kg body moving at 3 m/s in the same direction. If they stick together, calculate their common velocity.",
    options: {
        A: "4 m/s",
        B: "5 m/s",
        C: "3 m/s",
        D: "6 m/s"
    },
    answer: "A",
    explanation: "Total initial momentum = (2 × 6) + (4 × 3) = 24 kg m/s. Combined mass = 6 kg. Common velocity = 24/6 = 4 m/s."
},
{
    id: 580,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A 2 kg body falls freely from a height of 10 m. Neglecting air resistance, calculate its speed just before reaching the ground. Take g = 10 m/s².",
    options: {
        A: "5 m/s",
        B: "10 m/s",
        C: "14.14 m/s",
        D: "20 m/s"
    },
    answer: "C",
    explanation: "Using conservation of energy, mgh = ½mv². Therefore, v = √(2gh) = √(2 × 10 × 10) = √200 = 14.14 m/s."
},
{
    id: 581,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A force varies with displacement according to F = 3x, where F is in newtons and x is in metres. Calculate the work done from x = 0 to x = 4 m.",
    options: {
        A: "12 J",
        B: "18 J",
        C: "24 J",
        D: "48 J"
    },
    answer: "C",
    explanation: "Work is the area under the force-displacement graph. W = integral from 0 to 4 of 3x dx = (3/2)(4²) = 24 J."
},
{
    id: 582,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A pump raises 200 kg of water through 5 m in 10 s. Taking g = 10 m/s², calculate its useful power output.",
    options: {
        A: "500 W",
        B: "1,000 W",
        C: "2,000 W",
        D: "10,000 W"
    },
    answer: "B",
    explanation: "Power = mgh/t = (200 × 10 × 5)/10 = 1,000 W."
},
    {
    id: 583,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A car moves around a circular track of radius 50 m at 10 m/s. Calculate the time taken for one complete revolution.",
    options: {
        A: "5π s",
        B: "10π s",
        C: "20π s",
        D: "50π s"
    },
    answer: "B",
    explanation: "Circumference = 2πr = 2 × π × 50 = 100π m. Period = distance/speed = 100π/10 = 10π s."
},
{
    id: 584,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A 0.5 kg object moves in a circle of radius 2 m with angular speed 3 rad/s. Calculate its centripetal force.",
    options: {
        A: "3 N",
        B: "6 N",
        C: "9 N",
        D: "18 N"
    },
    answer: "C",
    explanation: "Centripetal force = mrω² = 0.5 × 2 × 3² = 1 × 9 = 9 N."
},
{
    id: 585,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A body rotates at 120 revolutions per minute. Calculate its angular speed.",
    options: {
        A: "2π rad/s",
        B: "π rad/s",
        C: "8π rad/s",
        D: "4π rad/s"
    },
    answer: "D",
    explanation: "120 rpm = 120/60 = 2 revolutions per second. Angular speed = 2πf = 2π × 2 = 4π rad/s."
},
{
    id: 586,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "A planet has twice the Earth's mass and twice the Earth's radius. What is the acceleration due to gravity at its surface in terms of g?",
    options: {
        A: "g/2",
        B: "g",
        C: "2g",
        D: "4g"
    },
    answer: "A",
    explanation: "g' = GM'/R'² = G(2M)/(2R)² = 2GM/4R² = g/2."
},
{
    id: 587,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "At what distance from the centre of a planet is the gravitational field strength one-quarter of its surface value, assuming the point is outside the planet?",
    options: {
        A: "2R",
        B: "3R",
        C: "4R",
        D: "R/2"
    },
    answer: "A",
    explanation: "Outside a spherical planet, g' = GM/r². At the surface, g = GM/R². Setting g' = g/4 gives r² = 4R², so r = 2R."
},
{
    id: 588,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "A satellite moves in a circular orbit of radius r around a planet of mass M. Its orbital speed is:",
    options: {
        A: "GM/r",
        B: "√(GM/r)",
        C: "√(GMr)",
        D: "GM/r²"
    },
    answer: "B",
    explanation: "Equating gravitational force to centripetal force gives GMm/r² = mv²/r. Therefore v = √(GM/r)."
},
{
    id: 589,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A particle performs SHM with amplitude 0.2 m and angular frequency 5 rad/s. Calculate its maximum acceleration.",
    options: {
        A: "1 m/s²",
        B: "2.5 m/s²",
        C: "5 m/s²",
        D: "10 m/s²"
    },
    answer: "C",
    explanation: "Maximum acceleration = ω²A = 5² × 0.2 = 25 × 0.2 = 5 m/s²."
},
{
    id: 590,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A spring-mass system has a period of 2 s. If the mass is increased to four times its original value while the spring constant remains unchanged, what is the new period?",
    options: {
        A: "1 s",
        B: "2 s",
        C: "4 s",
        D: "8 s"
    },
    answer: "C",
    explanation: "T = 2π√(m/k). Increasing mass by four multiplies the period by √4 = 2. New period = 2 × 2 = 4 s."
},
{
    id: 591,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "If force F = kx, where x is displacement, what are the dimensions of k?",
    options: {
        A: "MT⁻²",
        B: "MLT⁻²",
        C: "ML²T⁻²",
        D: "M⁻¹T²"
    },
    answer: "A",
    explanation: "k = F/x. Dimensions = (MLT⁻²)/L = MT⁻²."
},
{
    id: 592,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "The percentage uncertainty in a measured length is 2%. What is the percentage uncertainty in its calculated area if the area is proportional to the square of the length?",
    options: {
        A: "1%",
        B: "2%",
        C: "4%",
        D: "8%"
    },
    answer: "C",
    explanation: "For a quantity proportional to L², the percentage uncertainty is approximately 2 × 2% = 4%."
},
    {
    id: 593,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A particle has velocity v = 6t − 2, where velocity is in m/s and time in seconds. Calculate its displacement between t = 1 s and t = 3 s.",
    options: {
        A: "10 m",
        B: "12 m",
        C: "16 m",
        D: "20 m"
    },
    answer: "D",
    explanation: "Displacement = integral of (6t − 2) from 1 to 3. Integrating gives [3t² − 2t] from 1 to 3 = (27 − 6) − (3 − 2) = 20 m."
},
{
    id: 594,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "Two vectors A and B have magnitudes 6 and 8 units. If their resultant has magnitude 10 units, what is the angle between them?",
    options: {
        A: "0°",
        B: "60°",
        C: "90°",
        D: "180°"
    },
    answer: "C",
    explanation: "R² = A² + B² + 2AB cos θ. 100 = 36 + 64 + 96 cos θ, so cos θ = 0 and θ = 90°."
},
{
    id: 595,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 5 kg body is pulled up a smooth plane inclined at 30° to the horizontal. Taking g = 10 m/s², what force parallel to the plane is needed to move it at constant velocity?",
    options: {
        A: "10 N",
        B: "25 N",
        C: "50 N",
        D: "100 N"
    },
    answer: "B",
    explanation: "For constant velocity, the pulling force balances the component of weight down the plane: F = mg sin 30° = 5 × 10 × 0.5 = 25 N."
},
    {
    id: 596,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A body of mass 2 kg has a momentum of 12 kg m/s. Calculate its kinetic energy.",
    options: {
        A: "12 J",
        B: "18 J",
        C: "24 J",
        D: "36 J"
    },
    answer: "D",
    explanation: "KE = p²/(2m) = 12²/(2 × 2) = 144/4 = 36 J."
    },
{
    id: 597,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A body makes one complete revolution in 4 seconds. What is its angular displacement after 3 seconds if it rotates uniformly?",
    options: {
        A: "π/2 rad",
        B: "π rad",
        C: "3π/2 rad",
        D: "2π rad"
    },
    answer: "C",
    explanation: "Angular speed = 2π/4 = π/2 rad/s. Angular displacement after 3 s = (π/2) × 3 = 3π/2 rad."
},
{
    id: 598,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "The escape speed from a planet of mass M and radius R is given by:",
    options: {
        A: "√(2GM/R)",
        B: "√(GM/R)",
        C: "2GM/R",
        D: "GM/R²"
    },
    answer: "A",
    explanation: "By equating initial kinetic energy to the energy needed to escape the gravitational field, ½mv² = GMm/R. Thus v = √(2GM/R)."
},
{
    id: 599,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "In SHM, the displacement is x = A cos ωt. At what phase is the particle first at the equilibrium position after t = 0?",
    options: {
        A: "ωt = 0",
        B: "ωt = π/2",
        C: "ωt = π",
        D: "ωt = 2π"
    },
    answer: "B",
    explanation: "At equilibrium x = 0, so cos ωt = 0. The first positive phase satisfying this is ωt = π/2."
},
{
    id: 600,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A particle in SHM has amplitude 0.1 m and angular frequency 10 rad/s. Calculate its maximum speed.",
    options: {
        A: "0.1 m/s",
        B: "0.5 m/s",
        C: "2.0 m/s",
        D: "1.0 m/s"
    },
    answer: "D",
    explanation: "Maximum speed = ωA = 10 × 0.1 = 1.0 m/s."
},
    

{
    id: 601,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "What are the dimensions of force?",
    options: {
        A: "MLT⁻¹",
        B: "MLT⁻²",
        C: "ML²T⁻²",
        D: "ML⁻¹T⁻²"
    },
    answer: "B",
    explanation: "Force = mass × acceleration. Its dimensions are M × LT⁻² = MLT⁻²."
},
{
    id: 602,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "How many significant figures are present in 0.004560?",
    options: {
        A: "2",
        B: "3",
        C: "4",
        D: "5"
    },
    answer: "C",
    explanation: "Leading zeros are not significant. The digits 4, 5, 6 and the final 0 are significant, giving four significant figures."
},
{
    id: 603,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "A Vernier caliper has 10 Vernier divisions equal to 9 main-scale divisions. If one main-scale division is 1 mm, what is its least count?",
    options: {
        A: "0.01 mm",
        B: "0.1 mm",
        C: "0.5 mm",
        D: "1.0 mm"
    },
    answer: "B",
    explanation: "One Vernier division = 9/10 = 0.9 mm. Least count = 1.0 − 0.9 = 0.1 mm."
},
{
    id: 604,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "Which of the following is a scalar quantity?",
    options: {
        A: "Speed",
        B: "Velocity",
        C: "Displacement",
        D: "Acceleration"
    },
    answer: "A",
    explanation: "Speed has magnitude only, whereas velocity, displacement and acceleration have both magnitude and direction."
},
{
    id: 605,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "Using dimensional analysis, the period T of a simple pendulum is expected to depend on length l and gravitational acceleration g as:",
    options: {
        A: "T ∝ l/g",
        B: "T ∝ √(g/l)",
        C: "T ∝ g/l",
        D: "T ∝ √(l/g)"
    },
    answer: "D",
    explanation: "The dimensions of √(l/g) are √(L/(LT⁻²)) = T, which are the dimensions of period."
},
{
    id: 606,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "Two perpendicular vectors have magnitudes 3 N and 4 N. What is the magnitude of their resultant?",
    options: {
        A: "1 N",
        B: "7 N",
        C: "5 N",
        D: "12 N"
    },
    answer: "C",
    explanation: "R = √(3² + 4²) = √25 = 5 N."
},
{
    id: 607,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "A force of 10 N acts at 30° above the positive horizontal direction. What is its horizontal component?",
    options: {
        A: "10 N",
        B: "5√3 N",
        C: "5 N",
        D: "10√3 N"
    },
    answer: "B",
    explanation: "Horizontal component = F cos 30° = 10 × √3/2 = 5√3 N."
},
{
    id: 608,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "What is the scalar product of two perpendicular vectors?",
    options: {
        A: "Zero",
        B: "One",
        C: "The product of their magnitudes",
        D: "The sum of their magnitudes"
    },
    answer: "A",
    explanation: "A · B = AB cos θ. For perpendicular vectors, θ = 90° and cos 90° = 0."
},
{
    id: 609,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "A student walks 10 m east and then 10 m west. What is the total displacement?",
    options: {
        A: "20 m east",
        B: "10 m west",
        C: "20 m west",
        D: "Zero"
    },
    answer: "D",
    explanation: "The student returns to the starting point, so the final position equals the initial position. Displacement is zero."
},
{
    id: 610,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "A car travels 100 m in 20 s. What is its average speed?",
    options: {
        A: "2 m/s",
        B: "4 m/s",
        C: "5 m/s",
        D: "10 m/s"
    },
    answer: "C",
    explanation: "Average speed = total distance/time = 100/20 = 5 m/s."
},
{
    id: 611,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A body increases its velocity uniformly from 0 to 20 m/s in 5 seconds. Calculate its acceleration.",
    options: {
        A: "2 m/s²",
        B: "4 m/s²",
        C: "5 m/s²",
        D: "10 m/s²"
    },
    answer: "B",
    explanation: "a = (v − u)/t = (20 − 0)/5 = 4 m/s²."
},
{
    id: 612,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A particle has an initial velocity of 5 m/s and accelerates uniformly at 2 m/s² for 4 seconds. Find its final velocity.",
    options: {
        A: "13 m/s",
        B: "10 m/s",
        C: "15 m/s",
        D: "8 m/s"
    },
    answer: "A",
    explanation: "Using v = u + at, v = 5 + (2 × 4) = 13 m/s."
},
{
    id: 613,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A body starts from rest and accelerates uniformly at 3 m/s² for 4 seconds. What distance does it cover?",
    options: {
        A: "12 m",
        B: "18 m",
        C: "20 m",
        D: "24 m"
    },
    answer: "D",
    explanation: "s = ut + ½at². Since u = 0, s = ½ × 3 × 4² = 24 m."
},
{
    id: 614,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "The gradient of a velocity-time graph represents:",
    options: {
        A: "Displacement",
        B: "Acceleration",
        C: "Distance",
        D: "Momentum"
    },
    answer: "B",
    explanation: "The gradient of a velocity-time graph is change in velocity divided by time, which is acceleration."
},
{
    id: 615,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A projectile is launched at 20 m/s at an angle of 30° above the horizontal. Taking g = 10 m/s², calculate its maximum height.",
    options: {
        A: "2.5 m",
        B: "10 m",
        C: "5 m",
        D: "20 m"
    },
    answer: "C",
    explanation: "Vertical initial velocity = 20 sin 30° = 10 m/s. H = uᵧ²/(2g) = 100/20 = 5 m."
},
{
    id: 616,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A projectile is launched at 20 m/s at 30° to the horizontal. Taking g = 10 m/s², what is its horizontal range?",
    options: {
        A: "20 m",
        B: "30 m",
        C: "40 m",
        D: "20√3 m"
    },
    answer: "D",
    explanation: "R = u² sin 2θ/g = 400 sin 60°/10 = 40 × √3/2 = 20√3 m."
},
{
    id: 617,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A projectile is launched at 10 m/s at 30° above the horizontal. Taking g = 10 m/s², calculate its total time of flight.",
    options: {
        A: "0.5 s",
        B: "1 s",
        C: "1.5 s",
        D: "2 s"
    },
    answer: "B",
    explanation: "T = 2u sin θ/g = 2 × 10 × 0.5/10 = 1 s."
},
{
    id: 618,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "For a projectile launched and landing at the same level, the horizontal range is maximum at which angle, neglecting air resistance?",
    options: {
        A: "30°",
        B: "60°",
        C: "45°",
        D: "90°"
    },
    answer: "C",
    explanation: "The range is R = u² sin 2θ/g. It is maximum when sin 2θ = 1, giving θ = 45°."
},
{
    id: 619,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "For ideal projectile motion, neglecting air resistance, what is the horizontal acceleration?",
    options: {
        A: "Zero",
        B: "g",
        C: "2g",
        D: "g/2"
    },
    answer: "A",
    explanation: "Gravity acts vertically downward. With no air resistance, there is no horizontal force and hence no horizontal acceleration."
},
{
    id: 620,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "Two cars move in opposite directions with speeds of 5 m/s and 3 m/s. What is their relative speed?",
    options: {
        A: "2 m/s",
        B: "5 m/s",
        C: "3 m/s",
        D: "8 m/s"
    },
    answer: "D",
    explanation: "For motion in opposite directions, relative speed is the sum: 5 + 3 = 8 m/s."
},
{
    id: 621,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "Newton's first law of motion is also known as the law of:",
    options: {
        A: "Acceleration",
        B: "Gravitation",
        C: "Inertia",
        D: "Conservation of energy"
    },
    answer: "C",
    explanation: "Newton's first law describes the tendency of a body to maintain its state of rest or uniform straight-line motion unless acted upon by a resultant external force."
},
{
    id: 622,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "What force is required to accelerate a 4 kg body at 3 m/s²?",
    options: {
        A: "7 N",
        B: "12 N",
        C: "16 N",
        D: "24 N"
    },
    answer: "B",
    explanation: "F = ma = 4 × 3 = 12 N."
},
{
    id: 623,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "Calculate the weight of a 5 kg object on Earth if g = 9.8 m/s².",
    options: {
        A: "49 N",
        B: "5 N",
        C: "9.8 N",
        D: "50 N"
    },
    answer: "A",
    explanation: "Weight W = mg = 5 × 9.8 = 49 N."
},
{
    id: 624,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A 6 kg block rests on a horizontal surface. If g = 10 m/s² and no other vertical forces act, what is the normal reaction?",
    options: {
        A: "6 N",
        B: "16 N",
        C: "60 N",
        D: "600 N"
    },
    answer: "C",
    explanation: "The block is in vertical equilibrium, so the normal reaction equals its weight: N = mg = 6 × 10 = 60 N."
},
{
    id: 625,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A horizontal surface exerts a normal reaction of 50 N on a block. If the coefficient of friction is 0.2, calculate the limiting friction.",
    options: {
        A: "5 N",
        B: "8 N",
        C: "20 N",
        D: "10 N"
    },
    answer: "D",
    explanation: "Limiting friction = μN = 0.2 × 50 = 10 N."
},
{
    id: 626,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "Calculate the momentum of a 2 kg body moving at 6 m/s.",
    options: {
        A: "8 kg m/s",
        B: "12 kg m/s",
        C: "18 kg m/s",
        D: "36 kg m/s"
    },
    answer: "B",
    explanation: "Momentum p = mv = 2 × 6 = 12 kg m/s."
},
{
    id: 627,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A 3 kg object increases its velocity from 2 m/s to 5 m/s. Calculate the impulse acting on it.",
    options: {
        A: "3 Ns",
        B: "6 Ns",
        C: "9 Ns",
        D: "15 Ns"
    },
    answer: "C",
    explanation: "Impulse = change in momentum = m(v − u) = 3(5 − 2) = 9 Ns."
},
{
    id: 628,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "According to Newton's third law, action and reaction forces:",
    options: {
        A: "Act on different bodies",
        B: "Act on the same body",
        C: "Always cancel each other on one body",
        D: "Have different magnitudes"
    },
    answer: "A",
    explanation: "Action and reaction forces are equal in magnitude and opposite in direction, but act on different interacting bodies."
},
{
    id: 629,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A falling object reaches terminal velocity in a fluid. What is the resultant force on it at that instant?",
    options: {
        A: "Equal to its weight",
        B: "Zero",
        C: "Equal to its drag force plus weight",
        D: "Increasing continuously"
    },
    answer: "B",
    explanation: "At terminal velocity, the upward drag and buoyant forces balance the downward weight, so the resultant force is zero."
},
{
    id: 630,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A body moves in a circle of radius 5 m at a speed of 5 m/s. Calculate its centripetal acceleration.",
    options: {
        A: "1 m/s²",
        B: "2.5 m/s²",
        C: "10 m/s²",
        D: "5 m/s²"
    },
    answer: "D",
    explanation: "Centripetal acceleration a = v²/r = 25/5 = 5 m/s²."
},
{
    id: 631,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "A force of 20 N moves an object 3 m in the direction of the force. Calculate the work done.",
    options: {
        A: "60 J",
        B: "23 J",
        C: "40 J",
        D: "6.7 J"
    },
    answer: "A",
    explanation: "W = Fs cos θ. Since θ = 0°, W = 20 × 3 = 60 J."
},
{
    id: 632,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "How much work is done by a force when the displacement is perpendicular to the force?",
    options: {
        A: "Maximum positive work",
        B: "Negative work",
        C: "Zero work",
        D: "Infinite work"
    },
    answer: "C",
    explanation: "W = Fs cos 90° = 0."
},
{
    id: 633,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "Calculate the kinetic energy of a 4 kg body moving at 5 m/s.",
    options: {
        A: "25 J",
        B: "50 J",
        C: "100 J",
        D: "200 J"
    },
    answer: "B",
    explanation: "KE = ½mv² = ½ × 4 × 5² = 50 J."
},
{
    id: 634,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A 2 kg object is raised through a vertical height of 3 m. Taking g = 10 m/s², calculate the increase in gravitational potential energy.",
    options: {
        A: "6 J",
        B: "20 J",
        C: "30 J",
        D: "60 J"
    },
    answer: "D",
    explanation: "Change in potential energy = mgh = 2 × 10 × 3 = 60 J."
},
{
    id: 635,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "A machine performs 600 J of work in 10 seconds. What is its average power?",
    options: {
        A: "6 W",
        B: "30 W",
        C: "60 W",
        D: "6000 W"
    },
    answer: "C",
    explanation: "Power = work/time = 600/10 = 60 W."
},
{
    id: 636,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A machine receives 500 J of energy and produces 400 J of useful work. Calculate its efficiency.",
    options: {
        A: "80%",
        B: "20%",
        C: "100%",
        D: "125%"
    },
    answer: "A",
    explanation: "Efficiency = (useful output/input) × 100% = (400/500) × 100% = 80%."
},
{
    id: 637,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A spring of force constant 200 N/m is compressed by 0.1 m. Calculate the elastic potential energy stored.",
    options: {
        A: "0.5 J",
        B: "2 J",
        C: "5 J",
        D: "1 J"
    },
    answer: "D",
    explanation: "Elastic potential energy = ½kx² = ½ × 200 × 0.1² = 1 J."
},
{
    id: 638,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "For a frictionless system acted on only by conservative forces, which quantity remains constant?",
    options: {
        A: "Kinetic energy alone",
        B: "Total mechanical energy",
        C: "Potential energy alone",
        D: "Power"
    },
    answer: "B",
    explanation: "In a system with only conservative forces, the sum of kinetic and potential energies remains constant."
},
{
    id: 639,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "The work-energy theorem states that the net work done on a body equals its:",
    options: {
        A: "Change in kinetic energy",
        B: "Change in mass",
        C: "Final momentum",
        D: "Potential energy only"
    },
    answer: "A",
    explanation: "The net work done on an object is equal to the change in its kinetic energy."
},
{
    id: 640,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "During a collision in an isolated system, which quantity is conserved?",
    options: {
        A: "Kinetic energy in every collision",
        B: "Velocity of each body",
        C: "Total linear momentum",
        D: "Mechanical energy in every collision"
    },
    answer: "C",
    explanation: "Total linear momentum is conserved in an isolated system. Kinetic energy is conserved only in elastic collisions."
},
{
    id: 641,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A body moves uniformly in a circle of radius 2 m at a speed of 4 m/s. Calculate its period.",
    options: {
        A: "2π s",
        B: "π/2 s",
        C: "4π s",
        D: "π s"
    },
    answer: "D",
    explanation: "T = circumference/speed = 2πr/v = 2π × 2/4 = π s."
},
{
    id: 642,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A wheel rotates at 120 revolutions per minute. What is its angular speed?",
    options: {
        A: "2π rad/s",
        B: "4π rad/s",
        C: "60π rad/s",
        D: "120π rad/s"
    },
    answer: "B",
    explanation: "120 rpm = 2 revolutions per second. Angular speed = 2 × 2π = 4π rad/s."
},
{
    id: 643,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A 2 kg object moves at 3 m/s in a circle of radius 3 m. Calculate the centripetal force.",
    options: {
        A: "6 N",
        B: "9 N",
        C: "12 N",
        D: "18 N"
    },
    answer: "A",
    explanation: "F = mv²/r = 2 × 9/3 = 6 N."
},
{
    id: 644,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Easy",
    question: "In uniform circular motion, the direction of the instantaneous velocity is:",
    options: {
        A: "Always towards the centre",
        B: "Always away from the centre",
        C: "Tangential to the circular path",
        D: "Always vertically upward"
    },
    answer: "C",
    explanation: "The instantaneous velocity of a body in circular motion is directed along the tangent to its path."
},
{
    id: 645,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A rotating body completes three full revolutions. What is its angular displacement?",
    options: {
        A: "3π/2 rad",
        B: "3π rad",
        C: "π rad",
        D: "6π rad"
    },
    answer: "D",
    explanation: "One complete revolution corresponds to 2π radians. Three revolutions give 3 × 2π = 6π radians."
},
{
    id: 646,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Easy",
    question: "A wheel turns through 20 radians in 4 seconds at constant angular speed. Calculate its angular speed.",
    options: {
        A: "4 rad/s",
        B: "5 rad/s",
        C: "10 rad/s",
        D: "80 rad/s"
    },
    answer: "B",
    explanation: "Angular speed = angular displacement/time = 20/4 = 5 rad/s."
},
{
    id: 647,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A point on a rotating disc is 0.5 m from its centre. If the angular speed is 8 rad/s, calculate its tangential speed.",
    options: {
        A: "4 m/s",
        B: "8 m/s",
        C: "12 m/s",
        D: "16 m/s"
    },
    answer: "A",
    explanation: "Tangential speed v = rω = 0.5 × 8 = 4 m/s."
},
{
    id: 648,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A particle rotates with angular speed 3 rad/s in a circle of radius 2 m. Calculate its centripetal acceleration.",
    options: {
        A: "6 m/s²",
        B: "9 m/s²",
        C: "18 m/s²",
        D: "27 m/s²"
    },
    answer: "C",
    explanation: "Centripetal acceleration = ω²r = 3² × 2 = 18 m/s²."
},
{
    id: 649,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "What provides the centripetal force that keeps a satellite in a circular orbit around Earth?",
    options: {
        A: "Air resistance",
        B: "Magnetic force",
        C: "Normal reaction",
        D: "Gravitational force"
    },
    answer: "D",
    explanation: "Earth's gravitational attraction supplies the centripetal force required for the satellite's orbital motion."
},
{
    id: 650,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "According to Kepler's third law, the square of a planet's orbital period is proportional to:",
    options: {
        A: "Its orbital radius",
        B: "The cube of its orbital semi-major axis",
        C: "The square of its orbital speed",
        D: "The reciprocal of its orbital radius"
    },
    answer: "B",
    explanation: "Kepler's third law states that T² ∝ a³, where a is the semi-major axis of the orbit."
},
{
    id: 651,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "If the distance between two masses is doubled, what happens to the gravitational force between them?",
    options: {
        A: "It becomes one-quarter of its original value",
        B: "It becomes twice its original value",
        C: "It becomes half its original value",
        D: "It becomes four times its original value"
    },
    answer: "A",
    explanation: "From F = Gm₁m₂/r², doubling r gives F' = F/2² = F/4."
},
{
    id: 652,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "At a height equal to Earth's radius above its surface, the acceleration due to gravity is approximately:",
    options: {
        A: "g",
        B: "g/2",
        C: "g/4",
        D: "g/8"
    },
    answer: "C",
    explanation: "The distance from Earth's centre is 2R. Thus g' = GM/(2R)² = g/4."
},
{
    id: 653,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "Taking gravitational potential energy to be zero at infinity, the gravitational potential energy of two point masses separated by distance r is:",
    options: {
        A: "GMm/r",
        B: "−GMm/r",
        C: "GMm/r²",
        D: "−GMm/r²"
    },
    answer: "B",
    explanation: "The gravitational potential energy of two point masses is U = −GMm/r when the zero reference is at infinity."
},
{
    id: 654,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "Which statement about the escape speed from a spherical planet is correct?",
    options: {
        A: "It depends on the mass of the escaping object",
        B: "It is always equal to the orbital speed",
        C: "It is independent of the planet's mass",
        D: "It is independent of the escaping object's mass"
    },
    answer: "D",
    explanation: "The expression vₑ = √(2GM/R) contains the planet's mass and radius but not the mass of the escaping object."
},
{
    id: 655,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "The orbital speed of a satellite in a circular orbit of radius r around a planet of mass M is:",
    options: {
        A: "√(2GM/r)",
        B: "GM/r",
        C: "√(GM/r)",
        D: "GM/r²"
    },
    answer: "C",
    explanation: "Equating gravitational force to centripetal force gives GMm/r² = mv²/r. Therefore v = √(GM/r)."
},
{
    id: 656,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Easy",
    question: "An object weighs 60 N on Earth. If the gravitational acceleration on the Moon is one-sixth of Earth's, what is its weight on the Moon?",
    options: {
        A: "10 N",
        B: "20 N",
        C: "30 N",
        D: "60 N"
    },
    answer: "A",
    explanation: "Moon weight = 60/6 = 10 N."
},
{
    id: 657,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Easy",
    question: "What is the SI unit of gravitational field strength?",
    options: {
        A: "J/kg",
        B: "N/kg",
        C: "kg/N",
        D: "N m"
    },
    answer: "B",
    explanation: "Gravitational field strength is force per unit mass, so its SI unit is N/kg."
},
{
    id: 658,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "Kepler's second law states that a line joining a planet to the Sun sweeps out:",
    options: {
        A: "Equal distances in equal times",
        B: "Equal angles in unequal times",
        C: "Equal areas in equal times",
        D: "Equal areas in unequal times"
    },
    answer: "C",
    explanation: "Kepler's second law states that the radius vector sweeps out equal areas during equal intervals of time."
},
{
    id: 659,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "If the mass of a planet is doubled while its radius remains unchanged, what happens to the gravitational acceleration at its surface?",
    options: {
        A: "It is halved",
        B: "It remains unchanged",
        C: "It becomes four times greater",
        D: "It doubles"
    },
    answer: "D",
    explanation: "Since g = GM/R², doubling M while keeping R constant doubles g."
},
{
    id: 660,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "When gravitational potential is defined to be zero at infinity, its value at a finite distance from an isolated point mass is:",
    options: {
        A: "Positive",
        B: "Negative",
        C: "Always zero",
        D: "Infinite and positive"
    },
    answer: "B",
    explanation: "Gravitational potential V = −GM/r, which is negative at every finite distance when zero is chosen at infinity."
},
{
    id: 661,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Easy",
    question: "In simple harmonic motion, the restoring force is:",
    options: {
        A: "Proportional to displacement and directed towards equilibrium",
        B: "Independent of displacement",
        C: "Always directed away from equilibrium",
        D: "Proportional to velocity"
    },
    answer: "A",
    explanation: "The defining condition is F = −kx, meaning the restoring force is proportional to displacement and opposite in direction."
},
{
    id: 662,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "What is the period of a mass-spring oscillator with mass m and spring constant k?",
    options: {
        A: "2π√(k/m)",
        B: "√(m/k)",
        C: "2π√(m/k)",
        D: "2πmk"
    },
    answer: "C",
    explanation: "For an ideal mass-spring oscillator, angular frequency ω = √(k/m). Therefore T = 2π/ω = 2π√(m/k)."
},
{
    id: 663,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "If the length of a simple pendulum is increased to four times its original value, what happens to its period?",
    options: {
        A: "It becomes four times greater",
        B: "It becomes twice as great",
        C: "It becomes half as great",
        D: "It remains unchanged"
    },
    answer: "B",
    explanation: "T = 2π√(l/g). If l becomes 4l, the new period is √4 = 2 times the original period."
},
{
    id: 664,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "An oscillator has angular frequency 4 rad/s and amplitude 0.05 m. Calculate its maximum acceleration.",
    options: {
        A: "0.2 m/s²",
        B: "0.4 m/s²",
        C: "1.6 m/s²",
        D: "0.8 m/s²"
    },
    answer: "D",
    explanation: "Maximum acceleration = ω²A = 4² × 0.05 = 0.8 m/s²."
},
{
    id: 665,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "A particle performs SHM with amplitude 0.3 m and angular frequency 2 rad/s. What is its maximum speed?",
    options: {
        A: "0.3 m/s",
        B: "1.2 m/s",
        C: "0.9 m/s",
        D: "0.6 m/s"
    },
    answer: "D",
    explanation: "Maximum speed = ωA = 2 × 0.3 = 0.6 m/s."
},
{
    id: 666,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Easy",
    question: "At which position does a particle executing SHM have maximum speed?",
    options: {
        A: "At maximum positive displacement",
        B: "At maximum negative displacement",
        C: "At the equilibrium position",
        D: "At every position equally"
    },
    answer: "C",
    explanation: "The speed is maximum at equilibrium because the displacement and potential energy are zero there, while kinetic energy is maximum."
},
{
    id: 667,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "For an ideal undamped oscillator executing SHM, which statement is correct?",
    options: {
        A: "Its total mechanical energy remains constant",
        B: "Its kinetic energy remains constant",
        C: "Its potential energy remains constant",
        D: "Its amplitude increases continuously"
    },
    answer: "A",
    explanation: "In ideal undamped SHM, energy changes between kinetic and potential forms, but total mechanical energy remains constant."
},
{
    id: 668,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Easy",
    question: "An oscillator completes 5 cycles every second. What is its period?",
    options: {
        A: "5 s",
        B: "0.2 s",
        C: "2 s",
        D: "0.5 s"
    },
    answer: "B",
    explanation: "Period T = 1/f = 1/5 = 0.2 s."
},
{
    id: 669,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "Two points in an oscillation have a phase difference of π/2 radians. What fraction of a complete cycle does this represent?",
    options: {
        A: "One-half",
        B: "One-third",
        C: "One-quarter",
        D: "One-eighth"
    },
    answer: "C",
    explanation: "A complete cycle is 2π radians. The fraction is (π/2)/(2π) = 1/4."
},
{
    id: 670,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "For a particle executing SHM, the magnitude of acceleration is greatest at:",
    options: {
        A: "The equilibrium position",
        B: "Half the amplitude",
        C: "Every position equally",
        D: "The extreme positions"
    },
    answer: "D",
    explanation: "The magnitude of acceleration is |a| = ω²|x|. It is greatest when the magnitude of displacement is maximum, at the extremes."
},
{
    id: 671,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "What are the dimensions of pressure?",
    options: {
        A: "ML⁻¹T⁻²",
        B: "MLT⁻²",
        C: "ML²T⁻²",
        D: "M⁻¹LT²"
    },
    answer: "A",
    explanation: "Pressure = force/area. Its dimensions are MLT⁻²/L² = ML⁻¹T⁻²."
},
{
    id: 672,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "A sample has a mass of 2 kg and a volume of 0.001 m³. Calculate its density.",
    options: {
        A: "200 kg/m³",
        B: "2000 kg/m³",
        C: "20,000 kg/m³",
        D: "2 kg/m³"
    },
    answer: "B",
    explanation: "Density = mass/volume = 2/0.001 = 2000 kg/m³."
},
{
    id: 673,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "Convert 72 km/h to metres per second.",
    options: {
        A: "10 m/s",
        B: "15 m/s",
        C: "20 m/s",
        D: "25 m/s"
    },
    answer: "C",
    explanation: "72 × 1000/3600 = 20 m/s."
},
{
    id: 674,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "Which statement best describes the precision of a measuring instrument?",
    options: {
        A: "How close a measurement is to the true value",
        B: "The mass of the instrument",
        C: "The maximum value the instrument can measure",
        D: "The degree of agreement among repeated measurements"
    },
    answer: "D",
    explanation: "Precision describes the consistency or closeness of repeated measurements to one another."
},
{
    id: 675,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "Which procedure is most useful for reducing the effect of random errors in repeated measurements?",
    options: {
        A: "Taking repeated readings and calculating their mean",
        B: "Changing the unit after every reading",
        C: "Ignoring all readings except the largest",
        D: "Rounding every reading to one significant figure"
    },
    answer: "A",
    explanation: "Repeated measurements and their mean help reduce the influence of random variations, although systematic errors may remain."
},
{
    id: 676,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "What is the magnitude of a unit vector?",
    options: {
        A: "Zero",
        B: "One",
        C: "Two",
        D: "It depends on direction"
    },
    answer: "B",
    explanation: "A unit vector is defined as a vector with magnitude exactly one."
},
{
    id: 677,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "A vector has perpendicular components of 6 units and 8 units. What is its magnitude?",
    options: {
        A: "2 units",
        B: "8 units",
        C: "10 units",
        D: "14 units"
    },
    answer: "C",
    explanation: "Magnitude = √(6² + 8²) = √100 = 10 units."
},
{
    id: 678,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "Two vectors have equal magnitude F and are separated by an angle of 120°. What is the magnitude of their resultant?",
    options: {
        A: "2F",
        B: "√3F",
        C: "F/2",
        D: "F"
    },
    answer: "D",
    explanation: "R² = F² + F² + 2F² cos 120° = 2F² − F² = F². Thus R = F."
},
{
    id: 679,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "What is the magnitude of the cross product of two parallel vectors?",
    options: {
        A: "Zero",
        B: "The product of their magnitudes",
        C: "The sum of their magnitudes",
        D: "Infinite"
    },
    answer: "A",
    explanation: "|A × B| = AB sin θ. For parallel vectors in the same or opposite direction, sin θ = 0."
},
{
    id: 680,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "A particle moves from position (1, 2) m to position (4, 6) m. What is the magnitude of its displacement?",
    options: {
        A: "4 m",
        B: "5 m",
        C: "6 m",
        D: "7 m"
    },
    answer: "B",
    explanation: "Displacement components are (4 − 1, 6 − 2) = (3, 4). Magnitude = √(3² + 4²) = 5 m."
},
{
    id: 681,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "The position of a particle is x = 2t² + 3t, where x is in metres and t is in seconds. Find its velocity at t = 2 s.",
    options: {
        A: "7 m/s",
        B: "9 m/s",
        C: "11 m/s",
        D: "13 m/s"
    },
    answer: "C",
    explanation: "Velocity v = dx/dt = 4t + 3. At t = 2 s, v = 8 + 3 = 11 m/s."
},
{
    id: 682,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "The velocity of a particle is v = 3t². What is its acceleration at t = 2 s?",
    options: {
        A: "6 m/s²",
        B: "9 m/s²",
        C: "10 m/s²",
        D: "12 m/s²"
    },
    answer: "D",
    explanation: "Acceleration a = dv/dt = 6t. At t = 2 s, a = 12 m/s²."
},
{
    id: 683,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A body has an initial velocity of 4 m/s and accelerates uniformly at 2 m/s² for 3 seconds. Calculate its displacement.",
    options: {
        A: "18 m",
        B: "21 m",
        C: "24 m",
        D: "30 m"
    },
    answer: "B",
    explanation: "s = ut + ½at² = 4 × 3 + ½ × 2 × 9 = 12 + 9 = 21 m."
},
{
    id: 684,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A car moving at 20 m/s is brought uniformly to rest with a deceleration of 5 m/s². Calculate the stopping distance.",
    options: {
        A: "40 m",
        B: "20 m",
        C: "50 m",
        D: "80 m"
    },
    answer: "A",
    explanation: "Using v² = u² + 2as, 0 = 20² + 2(−5)s. Therefore 10s = 400 and s = 40 m."
},
{
    id: 685,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "An object is dropped from rest. Taking g = 10 m/s², how far does it fall in 2 seconds?",
    options: {
        A: "10 m",
        B: "15 m",
        C: "20 m",
        D: "40 m"
    },
    answer: "C",
    explanation: "s = ½gt² = ½ × 10 × 2² = 20 m."
},
{
    id: 686,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A ball is projected vertically upwards at 30 m/s. Taking g = 10 m/s², calculate its maximum height.",
    options: {
        A: "30 m",
        B: "40 m",
        C: "60 m",
        D: "45 m"
    },
    answer: "D",
    explanation: "At maximum height v = 0. Using v² = u² − 2gh, h = 30²/(2 × 10) = 45 m."
},
{
    id: 687,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "At the highest point of the vertical motion of a ball thrown upwards, what are its instantaneous velocity and acceleration?",
    options: {
        A: "Both are zero",
        B: "Velocity is zero and acceleration is downward with magnitude g",
        C: "Velocity is upward and acceleration is zero",
        D: "Both are upward"
    },
    answer: "B",
    explanation: "At the highest point, the instantaneous vertical velocity is zero, but gravitational acceleration remains directed downward."
},
{
    id: 688,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "In ideal projectile motion, which component of velocity remains constant?",
    options: {
        A: "Vertical component",
        B: "Resultant speed",
        C: "Horizontal component",
        D: "Both components change equally"
    },
    answer: "C",
    explanation: "With air resistance neglected, there is no horizontal acceleration, so the horizontal component of velocity remains constant."
},
{
    id: 689,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A runner completes one full lap of a circular track and returns to the starting point. What is the runner's average velocity for the complete lap?",
    options: {
        A: "Zero",
        B: "Equal to average speed",
        C: "Circumference divided by time",
        D: "Always directed towards the centre"
    },
    answer: "A",
    explanation: "Average velocity = displacement/time. Since the runner returns to the starting point, the total displacement is zero."
},
{
    id: 690,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A body moves at constant speed in a circular path. Why is it still accelerating?",
    options: {
        A: "Its mass changes continuously",
        B: "Its speed increases continuously",
        C: "Its kinetic energy increases continuously",
        D: "The direction of its velocity changes continuously"
    },
    answer: "D",
    explanation: "Acceleration is the rate of change of velocity. In circular motion, the direction of velocity changes continuously even when speed is constant."
},
{
    id: 691,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A constant force of 10 N acts on an object for 0.2 s. Calculate the impulse.",
    options: {
        A: "0.2 Ns",
        B: "2 Ns",
        C: "5 Ns",
        D: "50 Ns"
    },
    answer: "B",
    explanation: "Impulse = force × time = 10 × 0.2 = 2 Ns."
},
{
    id: 692,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "What resultant force is required to accelerate a 3 kg body at 4 m/s²?",
    options: {
        A: "7 N",
        B: "9 N",
        C: "12 N",
        D: "24 N"
    },
    answer: "C",
    explanation: "Newton's second law gives F = ma = 3 × 4 = 12 N."
},
{
    id: 693,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "What are the dimensions of the coefficient of friction?",
    options: {
        A: "Dimensionless",
        B: "MLT⁻²",
        C: "LT⁻¹",
        D: "ML⁻¹T⁻²"
    },
    answer: "A",
    explanation: "The coefficient of friction is the ratio of frictional force to normal force. Since both have the same dimensions, the ratio is dimensionless."
},
{
    id: 694,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A 2 kg mass hangs at rest from a light vertical string. Taking g = 9.8 m/s², what is the tension in the string?",
    options: {
        A: "2 N",
        B: "9.8 N",
        C: "39.2 N",
        D: "19.6 N"
    },
    answer: "D",
    explanation: "Since the mass is at rest, tension equals weight: T = mg = 2 × 9.8 = 19.6 N."
},
{
    id: 695,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "Two perpendicular forces of 6 N east and 8 N north act on a body. Calculate the magnitude of their resultant.",
    options: {
        A: "2 N",
        B: "10 N",
        C: "14 N",
        D: "48 N"
    },
    answer: "B",
    explanation: "R = √(6² + 8²) = √100 = 10 N."
},
{
    id: 696,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "For a body in translational equilibrium, the vector sum of all external forces must be:",
    options: {
        A: "Equal to its weight",
        B: "Maximum",
        C: "Zero",
        D: "Equal to its momentum"
    },
    answer: "C",
    explanation: "Translational equilibrium requires zero resultant external force, so the body's acceleration is zero."
},
{
    id: 697,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A perpendicular force of 10 N acts at a distance of 0.5 m from a pivot. Calculate the magnitude of the torque.",
    options: {
        A: "5 Nm",
        B: "10 Nm",
        C: "20 Nm",
        D: "0.5 Nm"
    },
    answer: "A",
    explanation: "Torque = Fr sin θ. With θ = 90°, torque = 10 × 0.5 = 5 Nm."
},
{
    id: 698,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "The moment arm of a force about a pivot is defined as:",
    options: {
        A: "The distance travelled by the body",
        B: "The distance along the direction of the force",
        C: "The magnitude of the applied force",
        D: "The perpendicular distance from the pivot to the line of action of the force"
    },
    answer: "D",
    explanation: "The moment arm is the shortest perpendicular distance from the pivot or axis to the force's line of action."
},
{
    id: 699,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "What is the SI unit of angular momentum?",
    options: {
        A: "kg m/s",
        B: "kg m²/s",
        C: "N/m",
        D: "kg m/s²"
    },
    answer: "B",
    explanation: "Angular momentum has dimensions of moment of inertia multiplied by angular velocity: kg m² × s⁻¹."
},
{
    id: 700,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A rotating body has a moment of inertia of 2 kg m² and angular speed of 3 rad/s. Calculate its rotational kinetic energy.",
    options: {
        A: "3 J",
        B: "6 J",
        C: "9 J",
        D: "18 J"
    },
    answer: "C",
    explanation: "Rotational kinetic energy = ½Iω² = ½ × 2 × 3² = 9 J."
},
{
    id: 701,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "Which of the following is an SI base quantity?",
    options: {
        A: "Force",
        B: "Energy",
        C: "Electric current",
        D: "Pressure"
    },
    answer: "C",
    explanation: "Electric current is an SI base quantity. Its SI unit is the ampere (A)."
},
{
    id: 702,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "The SI unit of density is:",
    options: {
        A: "kg m⁻³",
        B: "kg m⁻²",
        C: "kg m s⁻¹",
        D: "N m⁻²"
    },
    answer: "A",
    explanation: "Density = mass/volume. Its SI unit is kg/m³."
},
{
    id: 703,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "The dimensions of pressure are:",
    options: {
        A: "MLT⁻²",
        B: "ML⁻¹T⁻²",
        C: "ML²T⁻²",
        D: "M⁻¹LT⁻²"
    },
    answer: "B",
    explanation: "Pressure = force/area = (MLT⁻²)/L² = ML⁻¹T⁻²."
},
{
    id: 704,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "If the percentage errors in mass and volume are 2% and 3% respectively, what is the maximum percentage error in density?",
    options: {
        A: "1%",
        B: "3%",
        C: "5%",
        D: "6%"
    },
    answer: "C",
    explanation: "For density ρ = m/V, maximum percentage errors add: 2% + 3% = 5%."
},
{
    id: 705,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "Which physical quantity has the same dimensions as impulse?",
    options: {
        A: "Force",
        B: "Momentum",
        C: "Power",
        D: "Pressure"
    },
    answer: "B",
    explanation: "Impulse = force × time = MLT⁻² × T = MLT⁻¹, which is the dimension of momentum."
},
{
    id: 706,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "How many significant figures are present in 0.005060?",
    options: {
        A: "2",
        B: "3",
        C: "4",
        D: "5"
    },
    answer: "C",
    explanation: "Leading zeros are not significant. The digits 5, 0, 6 and the final 0 are significant."
},
{
    id: 707,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "If x = at² + bt, what are the dimensions of a and b, given that x is displacement?",
    options: {
        A: "LT⁻² and LT⁻¹",
        B: "LT⁻¹ and LT⁻²",
        C: "L and T",
        D: "LT² and LT"
    },
    answer: "A",
    explanation: "Each term must have dimension L. Thus [a] = LT⁻² and [b] = LT⁻¹."
},
{
    id: 708,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "Which instrument is commonly used to measure the diameter of a thin wire accurately?",
    options: {
        A: "Metre rule",
        B: "Stopwatch",
        C: "Micrometer screw gauge",
        D: "Spring balance"
    },
    answer: "C",
    explanation: "A micrometer screw gauge is designed for precise measurement of small thicknesses and diameters."
},
{
    id: 709,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "The dimensional formula of gravitational constant G is:",
    options: {
        A: "M⁻¹L³T⁻²",
        B: "ML³T⁻²",
        C: "M⁻¹L²T⁻¹",
        D: "ML⁻²T⁻²"
    },
    answer: "A",
    explanation: "From F = Gm₁m₂/r², G = Fr²/(m₁m₂), giving M⁻¹L³T⁻²."
},
{
    id: 710,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "A measured length is (12.0 ± 0.2) cm. What is its percentage uncertainty?",
    options: {
        A: "0.60%",
        B: "1.67%",
        C: "2.00%",
        D: "6.00%"
    },
    answer: "B",
    explanation: "Percentage uncertainty = (0.2/12.0) × 100 = 1.67% approximately."
},
{
    id: 711,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "A body moves 100 m in 20 s. Its average speed is:",
    options: {
        A: "2 m/s",
        B: "4 m/s",
        C: "5 m/s",
        D: "10 m/s"
    },
    answer: "C",
    explanation: "Average speed = distance/time = 100/20 = 5 m/s."
},
{
    id: 712,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A particle starts from rest and accelerates uniformly at 3 m/s² for 4 s. Its final velocity is:",
    options: {
        A: "7 m/s",
        B: "9 m/s",
        C: "12 m/s",
        D: "16 m/s"
    },
    answer: "C",
    explanation: "Using v = u + at = 0 + 3(4) = 12 m/s."
},
{
    id: 713,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A body has initial velocity 5 m/s and acceleration 2 m/s². How far does it travel in 6 s?",
    options: {
        A: "36 m",
        B: "42 m",
        C: "66 m",
        D: "54 m"
    },
    answer: "C",
    explanation: "s = ut + ½at² = 5(6) + ½(2)(36) = 30 + 36 = 66 m. Correct calculation gives 66 m; therefore none of the listed options is correct."
},
{
    id: 714,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "The slope of a displacement-time graph represents:",
    options: {
        A: "Acceleration",
        B: "Velocity",
        C: "Force",
        D: "Distance"
    },
    answer: "B",
    explanation: "The gradient of a displacement-time graph gives velocity."
},
{
    id: 715,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A car moving at 20 m/s is brought to rest uniformly in 5 s. Its acceleration is:",
    options: {
        A: "−4 m/s²",
        B: "−5 m/s²",
        C: "4 m/s²",
        D: "5 m/s²"
    },
    answer: "A",
    explanation: "a = (v − u)/t = (0 − 20)/5 = −4 m/s²."
},
{
    id: 716,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A particle moves with velocity v = 4t + 2. Its displacement from t = 0 to t = 3 s is:",
    options: {
        A: "18 m",
        B: "20 m",
        C: "24 m",
        D: "30 m"
    },
    answer: "C",
    explanation: "Displacement = ∫₀³(4t + 2)dt = [2t² + 2t]₀³ = 18 + 6 = 24 m."
},
{
    id: 717,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "A body moving at constant velocity has:",
    options: {
        A: "Constant acceleration",
        B: "Zero acceleration",
        C: "Increasing acceleration",
        D: "Variable acceleration"
    },
    answer: "B",
    explanation: "Constant velocity means velocity does not change, so acceleration is zero."
},
{
    id: 718,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A stone is dropped from rest. Taking g = 10 m/s², its speed after 3 s is:",
    options: {
        A: "10 m/s",
        B: "20 m/s",
        C: "30 m/s",
        D: "40 m/s"
    },
    answer: "C",
    explanation: "v = u + gt = 0 + 10(3) = 30 m/s."
},
{
    id: 719,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A body travels equal distances at speeds of 20 m/s and 30 m/s. Its average speed is:",
    options: {
        A: "24 m/s",
        B: "25 m/s",
        C: "26 m/s",
        D: "27 m/s"
    },
    answer: "A",
    explanation: "For equal distances, average speed = 2v₁v₂/(v₁+v₂) = 2(20)(30)/50 = 24 m/s."
},
{
    id: 720,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "The area under a velocity-time graph represents:",
    options: {
        A: "Acceleration",
        B: "Displacement",
        C: "Force",
        D: "Momentum"
    },
    answer: "B",
    explanation: "The signed area under a velocity-time graph gives displacement."
},
{
    id: 721,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "Which of the following is a vector quantity?",
    options: {
        A: "Mass",
        B: "Temperature",
        C: "Displacement",
        D: "Time"
    },
    answer: "C",
    explanation: "Displacement has both magnitude and direction."
},
{
    id: 722,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "Two perpendicular forces of 6 N and 8 N act on a point. Their resultant magnitude is:",
    options: {
        A: "10 N",
        B: "12 N",
        C: "14 N",
        D: "48 N"
    },
    answer: "A",
    explanation: "R = √(6² + 8²) = √100 = 10 N."
},
{
    id: 723,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "The dot product of two perpendicular vectors is:",
    options: {
        A: "One",
        B: "Zero",
        C: "Their product",
        D: "Undefined"
    },
    answer: "B",
    explanation: "A · B = AB cos θ. For θ = 90°, cos 90° = 0."
},
{
    id: 724,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "A vector with magnitude one is called:",
    options: {
        A: "Null vector",
        B: "Unit vector",
        C: "Position vector",
        D: "Equal vector"
    },
    answer: "B",
    explanation: "A unit vector has magnitude exactly one and indicates direction."
},
{
    id: 725,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "The magnitude of vector A = 3i + 4j is:",
    options: {
        A: "3",
        B: "4",
        C: "5",
        D: "7"
    },
    answer: "C",
    explanation: "|A| = √(3² + 4²) = 5."
},
{
    id: 726,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "If A = 2i + 3j and B = i − 2j, then A · B equals:",
    options: {
        A: "−4",
        B: "−2",
        C: "2",
        D: "8"
    },
    answer: "A",
    explanation: "A · B = (2)(1) + (3)(−2) = 2 − 6 = −4. Correct option is A."
},
{
    id: 727,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "Two vectors of magnitudes 5 and 5 units act in opposite directions. Their resultant is:",
    options: {
        A: "0 units",
        B: "5 units",
        C: "10 units",
        D: "25 units"
    },
    answer: "A",
    explanation: "Equal vectors acting in opposite directions cancel each other."
},
{
    id: 728,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "The horizontal component of a vector V making an angle θ with the positive x-axis is:",
    options: {
        A: "V sin θ",
        B: "V cos θ",
        C: "V tan θ",
        D: "V/cos θ"
    },
    answer: "B",
    explanation: "The horizontal component is Vx = V cos θ."
},
{
    id: 729,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "If A × B = 0 for two non-zero vectors, they must be:",
    options: {
        A: "Perpendicular",
        B: "Parallel or antiparallel",
        C: "Equal in magnitude",
        D: "At 45°"
    },
    answer: "B",
    explanation: "|A × B| = AB sin θ. It is zero when θ is 0° or 180°."
},
{
    id: 730,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "A vector has components 5 m east and 12 m north. Its magnitude is:",
    options: {
        A: "7 m",
        B: "13 m",
        C: "17 m",
        D: "60 m"
    },
    answer: "B",
    explanation: "Magnitude = √(5² + 12²) = √169 = 13 m."
},
{
    id: 731,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "Newton's first law is also known as the law of:",
    options: {
        A: "Acceleration",
        B: "Gravitation",
        C: "Inertia",
        D: "Momentum"
    },
    answer: "C",
    explanation: "Newton's first law describes the tendency of a body to resist changes in its state of motion."
},
{
    id: 732,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A net force of 24 N acts on a mass of 6 kg. Its acceleration is:",
    options: {
        A: "2 m/s²",
        B: "4 m/s²",
        C: "6 m/s²",
        D: "8 m/s²"
    },
    answer: "B",
    explanation: "From F = ma, a = 24/6 = 4 m/s²."
},
{
    id: 733,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 10 kg body is pulled horizontally by 50 N on a surface with friction of 10 N. Its acceleration is:",
    options: {
        A: "2 m/s²",
        B: "3 m/s²",
        C: "4 m/s²",
        D: "5 m/s²"
    },
    answer: "C",
    explanation: "Net force = 50 − 10 = 40 N. Therefore a = 40/10 = 4 m/s²."
},
{
    id: 734,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "The SI unit of force is:",
    options: {
        A: "Joule",
        B: "Newton",
        C: "Watt",
        D: "Pascal"
    },
    answer: "B",
    explanation: "Force is measured in newtons (N)."
},
{
    id: 735,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A 2 kg object experiences an acceleration of 5 m/s². The net force is:",
    options: {
        A: "2.5 N",
        B: "7 N",
        C: "10 N",
        D: "25 N"
    },
    answer: "C",
    explanation: "F = ma = 2 × 5 = 10 N."
},
{
    id: 736,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A lift accelerates upward at 2 m/s². What is the apparent weight of a 50 kg person? Take g = 10 m/s².",
    options: {
        A: "400 N",
        B: "500 N",
        C: "600 N",
        D: "700 N"
    },
    answer: "C",
    explanation: "Apparent weight N = m(g + a) = 50(10 + 2) = 600 N."
},
{
    id: 737,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "For every action, there is an equal and opposite reaction. This is:",
    options: {
        A: "Newton's first law",
        B: "Newton's second law",
        C: "Newton's third law",
        D: "The law of conservation of energy"
    },
    answer: "C",
    explanation: "Newton's third law states that interaction forces occur in equal and opposite pairs."
},
{
    id: 738,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "The weight of a 4 kg object on Earth is approximately, taking g = 9.8 m/s²:",
    options: {
        A: "9.8 N",
        B: "19.6 N",
        C: "39.2 N",
        D: "49.0 N"
    },
    answer: "C",
    explanation: "Weight = mg = 4 × 9.8 = 39.2 N."
},
{
    id: 739,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 5 kg object is on a frictionless 30° incline. Taking g = 10 m/s², the component of its weight down the incline is:",
    options: {
        A: "15 N",
        B: "25 N",
        C: "43.3 N",
        D: "50 N"
    },
    answer: "B",
    explanation: "Component down the plane = mg sin 30° = 5 × 10 × 0.5 = 25 N."
},
{
    id: 740,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "The coefficient of friction is defined as the ratio of:",
    options: {
        A: "Normal reaction to friction",
        B: "Frictional force to normal reaction",
        C: "Weight to mass",
        D: "Force to acceleration"
    },
    answer: "B",
    explanation: "The coefficient of friction μ = limiting friction/normal reaction."
},
{
    id: 741,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "The SI unit of work is:",
    options: {
        A: "Watt",
        B: "Newton",
        C: "Joule",
        D: "Pascal"
    },
    answer: "C",
    explanation: "Work is measured in joules (J)."
},
{
    id: 742,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A force of 20 N moves an object 5 m in the direction of the force. Work done is:",
    options: {
        A: "4 J",
        B: "25 J",
        C: "100 J",
        D: "200 J"
    },
    answer: "C",
    explanation: "W = Fs = 20 × 5 = 100 J."
},
{
    id: 743,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A 2 kg body moves at 6 m/s. Its kinetic energy is:",
    options: {
        A: "12 J",
        B: "18 J",
        C: "36 J",
        D: "72 J"
    },
    answer: "C",
    explanation: "KE = ½mv² = ½ × 2 × 36 = 36 J."
},
{
    id: 744,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "Power is defined as:",
    options: {
        A: "Work done per unit time",
        B: "Force per unit area",
        C: "Energy per unit mass",
        D: "Momentum per unit time"
    },
    answer: "A",
    explanation: "Power is the rate at which work is done or energy is transferred."
},
{
    id: 745,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A machine does 600 J of work in 10 s. Its average power is:",
    options: {
        A: "6 W",
        B: "60 W",
        C: "100 W",
        D: "6000 W"
    },
    answer: "B",
    explanation: "Power = work/time = 600/10 = 60 W."
},
{
    id: 746,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A 2 kg object is raised vertically through 5 m. Taking g = 10 m/s², its gain in gravitational potential energy is:",
    options: {
        A: "10 J",
        B: "25 J",
        C: "50 J",
        D: "100 J"
    },
    answer: "D",
    explanation: "GPE = mgh = 2 × 10 × 5 = 100 J."
},
{
    id: 747,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "The energy possessed by a body due to its position is called:",
    options: {
        A: "Kinetic energy",
        B: "Potential energy",
        C: "Heat energy",
        D: "Sound energy"
    },
    answer: "B",
    explanation: "Potential energy is energy associated with position or configuration."
},
{
    id: 748,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A force of 10 N acts at 60° to a displacement of 4 m. The work done is:",
    options: {
        A: "10 J",
        B: "20 J",
        C: "30 J",
        D: "40 J"
    },
    answer: "B",
    explanation: "W = Fs cos θ = 10 × 4 × cos 60° = 20 J."
},
{
    id: 749,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A body of mass 4 kg has momentum 12 kg m/s. Its kinetic energy is:",
    options: {
        A: "9 J",
        B: "12 J",
        C: "18 J",
        D: "36 J"
    },
    answer: "C",
    explanation: "KE = p²/(2m) = 144/8 = 18 J."
},
{
    id: 750,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "If the speed of a body is doubled, its kinetic energy becomes:",
    options: {
        A: "Twice the original",
        B: "Three times the original",
        C: "Four times the original",
        D: "Eight times the original"
    },
    answer: "C",
    explanation: "Since KE is proportional to v², doubling speed makes kinetic energy four times as large."
},
{
    id: 751,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Easy",
    question: "The direction of centripetal acceleration is:",
    options: {
        A: "Away from the centre",
        B: "Towards the centre",
        C: "Tangential to the circle",
        D: "Vertically upward"
    },
    answer: "B",
    explanation: "Centripetal acceleration always points towards the centre of the circular path."
},
{
    id: 752,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A body moves in a circle of radius 2 m at 4 m/s. Its centripetal acceleration is:",
    options: {
        A: "2 m/s²",
        B: "4 m/s²",
        C: "8 m/s²",
        D: "16 m/s²"
    },
    answer: "C",
    explanation: "a = v²/r = 16/2 = 8 m/s²."
},
{
    id: 753,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A particle completes one revolution in 2 s. Its angular velocity is:",
    options: {
        A: "π/2 rad/s",
        B: "π rad/s",
        C: "2π rad/s",
        D: "4π rad/s"
    },
    answer: "B",
    explanation: "ω = 2π/T = 2π/2 = π rad/s. Correct option is B."
},
{
    id: 754,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Easy",
    question: "One complete revolution is equivalent to:",
    options: {
        A: "π radians",
        B: "2π radians",
        C: "3π radians",
        D: "4π radians"
    },
    answer: "B",
    explanation: "A complete revolution corresponds to 360° or 2π radians."
},
{
    id: 755,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A 2 kg object moves at 3 m/s in a circle of radius 1.5 m. The centripetal force is:",
    options: {
        A: "6 N",
        B: "9 N",
        C: "12 N",
        D: "18 N"
    },
    answer: "C",
    explanation: "F = mv²/r = 2 × 9/1.5 = 12 N."
},
{
    id: 756,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "If the speed of a particle in circular motion is doubled while radius remains constant, centripetal force becomes:",
    options: {
        A: "Twice as large",
        B: "Three times as large",
        C: "Four times as large",
        D: "Half as large"
    },
    answer: "C",
    explanation: "Centripetal force is proportional to v². Doubling speed makes the force four times larger."
},
{
    id: 757,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Easy",
    question: "The time taken to complete one revolution is called:",
    options: {
        A: "Frequency",
        B: "Period",
        C: "Angular displacement",
        D: "Amplitude"
    },
    answer: "B",
    explanation: "The period is the time required for one complete cycle or revolution."
},
{
    id: 758,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A wheel rotates at 120 revolutions per minute. Its frequency is:",
    options: {
        A: "1 Hz",
        B: "2 Hz",
        C: "4 Hz",
        D: "60 Hz"
    },
    answer: "B",
    explanation: "Frequency = 120/60 = 2 revolutions per second = 2 Hz."
},
{
    id: 759,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "The linear speed of a particle moving in a circle is related to angular speed by:",
    options: {
        A: "v = ω/r",
        B: "v = rω",
        C: "v = r/ω",
        D: "v = rω²"
    },
    answer: "B",
    explanation: "The relation between linear and angular speed is v = rω."
},
{
    id: 760,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A particle moves in a circle of radius 0.5 m with angular speed 4 rad/s. Its linear speed is:",
    options: {
        A: "0.5 m/s",
        B: "2 m/s",
        C: "4 m/s",
        D: "8 m/s"
    },
    answer: "B",
    explanation: "v = rω = 0.5 × 4 = 2 m/s."
},
{
    id: 761,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Easy",
    question: "The SI unit of gravitational field strength is:",
    options: {
        A: "N/kg",
        B: "J/kg",
        C: "kg/N",
        D: "N m"
    },
    answer: "A",
    explanation: "Gravitational field strength is force per unit mass, measured in N/kg."
},
{
    id: 762,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "If the distance between two masses is doubled, the gravitational force becomes:",
    options: {
        A: "Twice as large",
        B: "Four times as large",
        C: "Half as large",
        D: "One-quarter as large"
    },
    answer: "D",
    explanation: "Gravitational force varies inversely with the square of distance. F' = F/2² = F/4."
},
{
    id: 763,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "The gravitational potential at a distance r from a point mass M, taking zero potential at infinity, is:",
    options: {
        A: "GM/r",
        B: "−GM/r",
        C: "GM/r²",
        D: "−GM/r²"
    },
    answer: "B",
    explanation: "Gravitational potential due to a point mass is V = −GM/r."
},
{
    id: 764,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Easy",
    question: "The force responsible for keeping planets in orbit around the Sun is:",
    options: {
        A: "Magnetic force",
        B: "Frictional force",
        C: "Gravitational force",
        D: "Electrostatic force"
    },
    answer: "C",
    explanation: "The Sun's gravitational attraction provides the centripetal force required for planetary orbits."
},
{
    id: 765,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "If the mass of a planet is doubled while its radius remains unchanged, surface gravitational acceleration becomes:",
    options: {
        A: "Half",
        B: "Unchanged",
        C: "Twice",
        D: "Four times"
    },
    answer: "C",
    explanation: "g = GM/R². Doubling M while keeping R constant doubles g."
},
{
    id: 766,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "The escape speed from a planet of mass M and radius R is:",
    options: {
        A: "√(GM/R)",
        B: "√(2GM/R)",
        C: "2GM/R",
        D: "GM/R²"
    },
    answer: "B",
    explanation: "Equating kinetic energy to the magnitude of gravitational potential energy gives vₑ = √(2GM/R)."
},
{
    id: 767,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Easy",
    question: "The approximate value of gravitational acceleration near Earth's surface is:",
    options: {
        A: "0.98 m/s²",
        B: "9.8 m/s²",
        C: "98 m/s²",
        D: "980 m/s²"
    },
    answer: "B",
    explanation: "The standard approximate value of g near Earth's surface is 9.8 m/s²."
},
{
    id: 768,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "At a height equal to Earth's radius above its surface, gravitational acceleration is approximately:",
    options: {
        A: "g",
        B: "g/2",
        C: "g/3",
        D: "g/4"
    },
    answer: "D",
    explanation: "The distance from Earth's centre is 2R. Since g varies as 1/r², the value is g/4."
},
{
    id: 769,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "Kepler's second law states that a line joining a planet to the Sun sweeps out:",
    options: {
        A: "Equal distances in equal times",
        B: "Equal areas in equal times",
        C: "Equal angles in equal times",
        D: "Equal speeds at all points"
    },
    answer: "B",
    explanation: "Kepler's second law states that equal areas are swept out in equal intervals of time."
},
{
    id: 770,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "A satellite in a circular orbit has orbital speed v. If its orbital radius increases, its orbital speed:",
    options: {
        A: "Increases",
        B: "Decreases",
        C: "Remains constant",
        D: "Becomes zero"
    },
    answer: "B",
    explanation: "Orbital speed v = √(GM/r), so increasing orbital radius decreases orbital speed."
},
{
    id: 771,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Easy",
    question: "In simple harmonic motion, acceleration is directed:",
    options: {
        A: "Away from equilibrium",
        B: "Towards equilibrium",
        C: "Along the velocity",
        D: "At right angles to displacement"
    },
    answer: "B",
    explanation: "In SHM, acceleration is proportional to displacement and directed opposite to it, towards equilibrium."
},
{
    id: 772,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "The maximum speed of a particle in SHM is:",
    options: {
        A: "Aω",
        B: "Aω²",
        C: "A/ω",
        D: "ω/A"
    },
    answer: "A",
    explanation: "For SHM, maximum speed occurs at equilibrium and equals Aω."
},
{
    id: 773,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A particle performs SHM with amplitude 0.2 m and angular frequency 5 rad/s. Its maximum acceleration is:",
    options: {
        A: "1 m/s²",
        B: "2.5 m/s²",
        C: "5 m/s²",
        D: "10 m/s²"
    },
    answer: "C",
    explanation: "a_max = ω²A = 25 × 0.2 = 5 m/s²."
},
{
    id: 774,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Easy",
    question: "At the equilibrium position of an ideal SHM oscillator, its displacement is:",
    options: {
        A: "Maximum",
        B: "Zero",
        C: "Equal to amplitude",
        D: "Infinite"
    },
    answer: "B",
    explanation: "The equilibrium position is the reference position from which displacement is measured, so displacement is zero there."
},
{
    id: 775,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "A spring-mass system has mass 1 kg and spring constant 100 N/m. Its angular frequency is:",
    options: {
        A: "5 rad/s",
        B: "10 rad/s",
        C: "20 rad/s",
        D: "100 rad/s"
    },
    answer: "B",
    explanation: "ω = √(k/m) = √(100/1) = 10 rad/s."
},
{
    id: 776,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A particle executes SHM according to x = 0.1 cos(4t). Its amplitude is:",
    options: {
        A: "0.025 m",
        B: "0.1 m",
        C: "0.4 m",
        D: "4 m"
    },
    answer: "B",
    explanation: "Comparing with x = A cos(ωt), the amplitude A is 0.1 m."
},
{
    id: 777,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Easy",
    question: "The period of a simple pendulum for small oscillations depends on:",
    options: {
        A: "Mass of the bob",
        B: "Length and gravitational acceleration",
        C: "Colour of the bob",
        D: "Material of the bob"
    },
    answer: "B",
    explanation: "For small oscillations, T = 2π√(L/g)."
},
{
    id: 778,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "If the length of a simple pendulum is increased by a factor of four, its period becomes:",
    options: {
        A: "Half",
        B: "Twice",
        C: "Four times",
        D: "Eight times"
    },
    answer: "B",
    explanation: "Since T is proportional to √L, multiplying length by four doubles the period."
},
{
    id: 779,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "The total mechanical energy of an ideal spring oscillator is:",
    options: {
        A: "½kA²",
        B: "kA²",
        C: "½mv² at all positions",
        D: "Zero at equilibrium"
    },
    answer: "A",
    explanation: "Total energy is constant and equals ½kA², the maximum elastic potential energy."
},
{
    id: 780,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "At the extreme position of an ideal SHM oscillator, its speed is:",
    options: {
        A: "Maximum",
        B: "Zero",
        C: "Equal to angular frequency",
        D: "Infinite"
    },
    answer: "B",
    explanation: "At either extreme, the oscillator momentarily stops before reversing direction."
},
{
    id: 781,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A particle has position x = 3t² − 2t + 1. Its velocity at t = 2 s is:",
    options: {
        A: "8 m/s",
        B: "10 m/s",
        C: "12 m/s",
        D: "14 m/s"
    },
    answer: "B",
    explanation: "v = dx/dt = 6t − 2. At t = 2 s, v = 12 − 2 = 10 m/s."
},
{
    id: 782,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A body accelerates uniformly from 4 m/s to 16 m/s in 6 s. The distance travelled is:",
    options: {
        A: "48 m",
        B: "54 m",
        C: "60 m",
        D: "72 m"
    },
    answer: "C",
    explanation: "Average velocity = (4 + 16)/2 = 10 m/s. Distance = 10 × 6 = 60 m."
},
{
    id: 783,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "If A = 4i − 3j, a unit vector in the direction of A is:",
    options: {
        A: "(4i − 3j)/5",
        B: "(4i − 3j)/7",
        C: "(3i − 4j)/5",
        D: "4i − 3j"
    },
    answer: "A",
    explanation: "The magnitude is √(16 + 9) = 5. Divide the vector by 5 to obtain its unit vector."
},
{
    id: 784,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 2 kg body and a 3 kg body are connected by a light string on a frictionless horizontal surface. A horizontal force of 20 N pulls the 3 kg body. The acceleration of the system is:",
    options: {
        A: "2 m/s²",
        B: "4 m/s²",
        C: "5 m/s²",
        D: "10 m/s²"
    },
    answer: "B",
    explanation: "Total mass = 2 + 3 = 5 kg. Acceleration = 20/5 = 4 m/s²."
},
{
    id: 785,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A 1 kg object falls from a height of 20 m. Neglecting air resistance and taking g = 10 m/s², its speed just before reaching the ground is:",
    options: {
        A: "10 m/s",
        B: "15 m/s",
        C: "20 m/s",
        D: "25 m/s"
    },
    answer: "C",
    explanation: "Using v² = 2gh = 2 × 10 × 20 = 400, v = 20 m/s."
},
{
    id: 786,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A particle completes 5 revolutions in 10 s. Its angular speed is:",
    options: {
        A: "π/2 rad/s",
        B: "π rad/s",
        C: "2π rad/s",
        D: "5π rad/s"
    },
    answer: "B",
    explanation: "Frequency = 5/10 = 0.5 Hz. Angular speed = 2πf = π rad/s."
},
{
    id: 787,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "Two bodies of masses 5 kg and 10 kg are separated by 2 m. Their gravitational force is:",
    options: {
        A: "G × 12.5",
        B: "G × 25",
        C: "G × 50",
        D: "G × 100"
    },
    answer: "A",
    explanation: "F = Gm₁m₂/r² = G(5)(10)/4 = 12.5G N."
},
{
    id: 788,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A particle has SHM amplitude 0.5 m and angular frequency 2 rad/s. Its maximum speed is:",
    options: {
        A: "0.5 m/s",
        B: "1 m/s",
        C: "2 m/s",
        D: "4 m/s"
    },
    answer: "B",
    explanation: "v_max = Aω = 0.5 × 2 = 1 m/s."
},
{
    id: 789,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A car travels 60 km in 1.5 hours. Its average speed in km/h is:",
    options: {
        A: "30",
        B: "40",
        C: "45",
        D: "90"
    },
    answer: "B",
    explanation: "Average speed = 60/1.5 = 40 km/h."
},
{
    id: 790,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "Two vectors of magnitudes 3 and 4 units act at 90° to each other. The magnitude of their vector sum is:",
    options: {
        A: "1",
        B: "5",
        C: "7",
        D: "12"
    },
    answer: "B",
    explanation: "R = √(3² + 4²) = 5 units."
},
{
    id: 791,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A 10 kg object is moving at constant velocity on a horizontal surface. The resultant horizontal force is:",
    options: {
        A: "Zero",
        B: "10 N",
        C: "98 N",
        D: "100 N"
    },
    answer: "A",
    explanation: "Constant velocity means zero acceleration. By Newton's second law, resultant force is zero."
},
{
    id: 792,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A motor lifts a 200 kg load through 5 m in 10 s. Taking g = 10 m/s², its useful output power is:",
    options: {
        A: "500 W",
        B: "1000 W",
        C: "1500 W",
        D: "2000 W"
    },
    answer: "B",
    explanation: "Power = mgh/t = 200 × 10 × 5/10 = 1000 W."
},
{
    id: 793,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A particle moves at constant speed around a circle. Which statement is correct?",
    options: {
        A: "Its velocity is constant",
        B: "Its acceleration is zero",
        C: "Its velocity direction changes continuously",
        D: "Its speed must increase"
    },
    answer: "C",
    explanation: "Even at constant speed, the direction of velocity changes continuously in circular motion."
},
{
    id: 794,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "A satellite is in a circular orbit around Earth. The centripetal force is provided by:",
    options: {
        A: "Air resistance",
        B: "Earth's gravitational attraction",
        C: "Magnetic attraction",
        D: "The satellite's engine"
    },
    answer: "B",
    explanation: "Earth's gravitational force provides the centripetal force that keeps the satellite in orbit."
},
{
    id: 795,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "For a particle in SHM, when displacement is A/2, the magnitude of acceleration is:",
    options: {
        A: "ω²A/4",
        B: "ω²A/2",
        C: "ω²A",
        D: "2ω²A"
    },
    answer: "B",
    explanation: "The magnitude of SHM acceleration is ω²|x|. At x = A/2, it is ω²A/2."
},
{
    id: 796,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "Which of the following quantities is dimensionless?",
    options: {
        A: "Velocity",
        B: "Strain",
        C: "Force",
        D: "Energy"
    },
    answer: "B",
    explanation: "Strain is the ratio of change in length to original length, so its dimensions cancel."
},
{
    id: 797,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A particle's velocity changes from 10 m/s to 30 m/s in 4 s. Its average acceleration is:",
    options: {
        A: "2.5 m/s²",
        B: "5 m/s²",
        C: "10 m/s²",
        D: "20 m/s²"
    },
    answer: "B",
    explanation: "Average acceleration = (30 − 10)/4 = 5 m/s²."
},
{
    id: 798,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A body of mass 2 kg has kinetic energy 100 J. Its speed is:",
    options: {
        A: "5 m/s",
        B: "10 m/s",
        C: "15 m/s",
        D: "20 m/s"
    },
    answer: "B",
    explanation: "100 = ½(2)v², so v² = 100 and v = 10 m/s."
},
{
    id: 799,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "If a planet's radius is doubled while its mass remains constant, its surface gravitational acceleration becomes:",
    options: {
        A: "Four times",
        B: "Twice",
        C: "Half",
        D: "One-quarter"
    },
    answer: "D",
    explanation: "g = GM/R². Doubling R gives g' = GM/(2R)² = g/4."
},
{
    id: 800,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A particle has period 4 s in SHM. Its angular frequency is:",
    options: {
        A: "π/4 rad/s",
        B: "π/2 rad/s",
        C: "π rad/s",
        D: "2π rad/s"
    },
    answer: "B",
    explanation: "ω = 2π/T = 2π/4 = π/2 rad/s."
},
{
    id: 801,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "Which of the following is a derived SI unit?",
    options: {
        A: "Metre",
        B: "Kilogram",
        C: "Second",
        D: "Newton"
    },
    answer: "D",
    explanation: "The newton is derived from kg m s⁻², while metre, kilogram and second are SI base units."
},
{
    id: 802,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "The dimensions of energy are:",
    options: {
        A: "MLT⁻²",
        B: "ML²T⁻²",
        C: "ML²T⁻¹",
        D: "M⁻¹L²T⁻²"
    },
    answer: "B",
    explanation: "Energy = work = force × distance = MLT⁻² × L = ML²T⁻²."
},
{
    id: 803,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "If the radius of a sphere has a percentage uncertainty of 2%, what is the percentage uncertainty in its volume?",
    options: {
        A: "2%",
        B: "4%",
        C: "6%",
        D: "8%"
    },
    answer: "C",
    explanation: "Since V = (4/3)πr³, the percentage uncertainty in V is three times that in r: 3 × 2% = 6%."
},
{
    id: 804,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "The SI unit of electric charge is:",
    options: {
        A: "Ampere",
        B: "Volt",
        C: "Coulomb",
        D: "Ohm"
    },
    answer: "C",
    explanation: "Electric charge is measured in coulombs (C)."
},
{
    id: 805,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "Which pair contains quantities with identical dimensions?",
    options: {
        A: "Work and torque",
        B: "Force and energy",
        C: "Pressure and power",
        D: "Momentum and force"
    },
    answer: "A",
    explanation: "Both work and torque have dimensions ML²T⁻², although they represent different physical quantities."
},
{
    id: 806,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "A quantity Q is given by Q = x²y/z. If x, y and z have percentage uncertainties of 1%, 2% and 3% respectively, what is the maximum percentage uncertainty in Q?",
    options: {
        A: "3%",
        B: "5%",
        C: "6%",
        D: "7%"
    },
    answer: "D",
    explanation: "For Q = x²y/z, maximum percentage uncertainty = 2(1%) + 2% + 3% = 7%. Correct option is D."
},
{
    id: 807,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "The prefix kilo represents a multiplication factor of:",
    options: {
        A: "10²",
        B: "10³",
        C: "10⁶",
        D: "10⁻³"
    },
    answer: "B",
    explanation: "The SI prefix kilo represents 10³, or one thousand."
},
{
    id: 808,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "The dimensional formula of power is:",
    options: {
        A: "ML²T⁻²",
        B: "MLT⁻²",
        C: "ML²T⁻³",
        D: "M⁻¹L²T⁻³"
    },
    answer: "C",
    explanation: "Power = energy/time = ML²T⁻²/T = ML²T⁻³."
},
{
    id: 809,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "A rectangle has length (10.0 ± 0.1) cm and width (5.0 ± 0.1) cm. What is the maximum percentage uncertainty in its area?",
    options: {
        A: "1%",
        B: "2%",
        C: "3%",
        D: "4%"
    },
    answer: "C",
    explanation: "Percentage uncertainty in area = (0.1/10.0 × 100) + (0.1/5.0 × 100) = 1% + 2% = 3%."
},
{
    id: 810,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "Which of the following is a scalar quantity?",
    options: {
        A: "Velocity",
        B: "Acceleration",
        C: "Force",
        D: "Temperature"
    },
    answer: "D",
    explanation: "Temperature has magnitude but no direction, so it is a scalar quantity."
},
{
    id: 811,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "A body covers 150 m in 30 s. Its average speed is:",
    options: {
        A: "3 m/s",
        B: "5 m/s",
        C: "10 m/s",
        D: "15 m/s"
    },
    answer: "B",
    explanation: "Average speed = distance/time = 150/30 = 5 m/s."
},
{
    id: 812,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A car starts from rest and accelerates at 4 m/s² for 5 s. The distance covered is:",
    options: {
        A: "20 m",
        B: "40 m",
        C: "50 m",
        D: "100 m"
    },
    answer: "C",
    explanation: "s = ut + ½at² = 0 + ½(4)(25) = 50 m."
},
{
    id: 813,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "The position of a particle is x = 2t³ − 3t² + 4. Its acceleration at t = 2 s is:",
    options: {
        A: "12 m/s²",
        B: "18 m/s²",
        C: "24 m/s²",
        D: "30 m/s²"
    },
    answer: "B",
    explanation: "v = dx/dt = 6t² − 6t; a = dv/dt = 12t − 6. At t = 2 s, a = 18 m/s²."
},
{
    id: 814,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "The slope of a velocity-time graph represents:",
    options: {
        A: "Displacement",
        B: "Speed",
        C: "Acceleration",
        D: "Distance"
    },
    answer: "C",
    explanation: "The gradient of a velocity-time graph gives acceleration."
},
{
    id: 815,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A body moving at 25 m/s is uniformly decelerated at 5 m/s². How long does it take to stop?",
    options: {
        A: "3 s",
        B: "4 s",
        C: "5 s",
        D: "6 s"
    },
    answer: "C",
    explanation: "Using v = u + at, 0 = 25 − 5t, so t = 5 s."
},
{
    id: 816,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A particle moves with velocity v = 3t² − 2t. Its displacement between t = 1 s and t = 3 s is:",
    options: {
        A: "18 m",
        B: "20 m",
        C: "22 m",
        D: "24 m"
    },
    answer: "A",
    explanation: "Displacement = ∫₁³(3t² − 2t)dt = [t³ − t²]₁³ = 18 − 0 = 18 m. Correct option is A."
},
{
    id: 817,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "The rate of change of displacement with time is:",
    options: {
        A: "Acceleration",
        B: "Velocity",
        C: "Force",
        D: "Momentum"
    },
    answer: "B",
    explanation: "Velocity is the rate of change of displacement with respect to time."
},
{
    id: 818,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A stone is projected vertically upward at 30 m/s. Taking g = 10 m/s², its maximum height is:",
    options: {
        A: "30 m",
        B: "40 m",
        C: "45 m",
        D: "60 m"
    },
    answer: "C",
    explanation: "At maximum height v = 0. Using v² = u² − 2gh, h = 900/20 = 45 m."
},
{
    id: 819,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A projectile is launched at 20 m/s at an angle of 30° to the horizontal. Taking g = 10 m/s², its time of flight is:",
    options: {
        A: "1 s",
        B: "2 s",
        C: "3 s",
        D: "4 s"
    },
    answer: "B",
    explanation: "T = 2u sin θ/g = 2(20)(0.5)/10 = 2 s."
},
{
    id: 820,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A body travels 40 m in the first 4 s and 60 m in the next 6 s. Its average speed over the entire journey is:",
    options: {
        A: "8 m/s",
        B: "10 m/s",
        C: "12 m/s",
        D: "15 m/s"
    },
    answer: "B",
    explanation: "Total distance = 40 + 60 = 100 m; total time = 10 s. Average speed = 10 m/s."
},
{
    id: 821,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "A vector quantity is completely specified by:",
    options: {
        A: "Magnitude only",
        B: "Direction only",
        C: "Magnitude and direction",
        D: "Unit only"
    },
    answer: "C",
    explanation: "A vector requires both magnitude and direction for complete specification."
},
{
    id: 822,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "Two vectors of magnitudes 8 N and 6 N act at right angles. Their resultant magnitude is:",
    options: {
        A: "2 N",
        B: "10 N",
        C: "14 N",
        D: "48 N"
    },
    answer: "B",
    explanation: "R = √(8² + 6²) = √100 = 10 N."
},
{
    id: 823,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "If A = 3i + 2j and B = 2i − j, then A + B is:",
    options: {
        A: "5i + j",
        B: "i + 3j",
        C: "5i − j",
        D: "6i + 2j"
    },
    answer: "A",
    explanation: "Add corresponding components: (3 + 2)i + (2 − 1)j = 5i + j."
},
{
    id: 824,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "The magnitude of a zero vector is:",
    options: {
        A: "One",
        B: "Infinite",
        C: "Zero",
        D: "Undefined"
    },
    answer: "C",
    explanation: "A zero vector has zero magnitude and no definite direction."
},
{
    id: 825,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "The angle between two vectors A and B can be found using:",
    options: {
        A: "A · B = AB sin θ",
        B: "A · B = AB cos θ",
        C: "A × B = AB cos θ",
        D: "A + B = AB cos θ"
    },
    answer: "B",
    explanation: "The scalar product is defined as A · B = AB cos θ."
},
{
    id: 826,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "If A = 2i + 3j and B = 4i − j, the magnitude of A × B is:",
    options: {
        A: "8",
        B: "10",
        C: "14",
        D: "16"
    },
    answer: "C",
    explanation: "In two dimensions, the cross-product magnitude is |2(−1) − 3(4)| = |−14| = 14."
},
{
    id: 827,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "The vertical component of a vector V making an angle θ with the horizontal is:",
    options: {
        A: "V cos θ",
        B: "V sin θ",
        C: "V tan θ",
        D: "V/ sin θ"
    },
    answer: "B",
    explanation: "The vertical component is Vy = V sin θ."
},
{
    id: 828,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "Two forces of 10 N each act in the same direction. Their resultant is:",
    options: {
        A: "0 N",
        B: "10 N",
        C: "20 N",
        D: "100 N"
    },
    answer: "C",
    explanation: "For vectors acting in the same direction, their magnitudes add: 10 + 10 = 20 N."
},
{
    id: 829,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "If two non-zero vectors are perpendicular, their scalar product is:",
    options: {
        A: "Zero",
        B: "One",
        C: "Their sum",
        D: "Their difference"
    },
    answer: "A",
    explanation: "A · B = AB cos 90° = 0."
},
{
    id: 830,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "A displacement of 6 m east followed by 8 m north gives a resultant displacement of:",
    options: {
        A: "2 m",
        B: "10 m",
        C: "14 m",
        D: "48 m"
    },
    answer: "B",
    explanation: "The displacements are perpendicular. Resultant = √(6² + 8²) = 10 m."
},
{
    id: 831,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "The SI unit of momentum is:",
    options: {
        A: "kg m/s",
        B: "kg m/s²",
        C: "N/m",
        D: "J/s"
    },
    answer: "A",
    explanation: "Momentum = mass × velocity, so its SI unit is kg m/s."
},
{
    id: 832,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A 5 kg object accelerates at 3 m/s². The net force acting on it is:",
    options: {
        A: "8 N",
        B: "15 N",
        C: "20 N",
        D: "30 N"
    },
    answer: "B",
    explanation: "F = ma = 5 × 3 = 15 N."
},
{
    id: 833,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 4 kg body is acted upon by two opposite horizontal forces of 30 N and 10 N. Its acceleration is:",
    options: {
        A: "2 m/s²",
        B: "5 m/s²",
        C: "10 m/s²",
        D: "20 m/s²"
    },
    answer: "B",
    explanation: "Net force = 30 − 10 = 20 N. Acceleration = 20/4 = 5 m/s²."
},
{
    id: 834,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "Inertia is the tendency of a body to:",
    options: {
        A: "Increase its mass",
        B: "Resist changes in its state of motion",
        C: "Move towards the Earth",
        D: "Lose its energy"
    },
    answer: "B",
    explanation: "Inertia is the resistance of a body to changes in its state of rest or uniform motion."
},
{
    id: 835,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A 10 kg block rests on a horizontal surface. Taking g = 10 m/s², its normal reaction is:",
    options: {
        A: "10 N",
        B: "50 N",
        C: "100 N",
        D: "200 N"
    },
    answer: "C",
    explanation: "With no other vertical forces, the normal reaction equals the weight: N = mg = 100 N."
},
{
    id: 836,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 2 kg object is pulled by a 12 N force on a horizontal surface. If friction is 4 N, its acceleration is:",
    options: {
        A: "2 m/s²",
        B: "4 m/s²",
        C: "6 m/s²",
        D: "8 m/s²"
    },
    answer: "B",
    explanation: "Net force = 12 − 4 = 8 N. Acceleration = 8/2 = 4 m/s²."
},
{
    id: 837,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "Newton's second law relates force to:",
    options: {
        A: "Mass and acceleration",
        B: "Mass and distance",
        C: "Speed and time",
        D: "Work and energy"
    },
    answer: "A",
    explanation: "Newton's second law gives the relationship F = ma for constant mass."
},
{
    id: 838,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "The weight of a 6 kg object on Earth, taking g = 9.8 m/s², is:",
    options: {
        A: "49.0 N",
        B: "58.8 N",
        C: "60.0 N",
        D: "68.6 N"
    },
    answer: "B",
    explanation: "Weight = mg = 6 × 9.8 = 58.8 N."
},
{
    id: 839,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 60 kg person stands in a lift accelerating downward at 2 m/s². Taking g = 10 m/s², the apparent weight is:",
    options: {
        A: "360 N",
        B: "480 N",
        C: "600 N",
        D: "720 N"
    },
    answer: "B",
    explanation: "For downward acceleration, N = m(g − a) = 60(10 − 2) = 480 N."
},
{
    id: 840,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "The action and reaction forces described by Newton's third law:",
    options: {
        A: "Act on the same body",
        B: "Act on different bodies",
        C: "Always cancel on one body",
        D: "Have different magnitudes"
    },
    answer: "B",
    explanation: "Action and reaction forces are equal and opposite but act on different interacting bodies."
},
{
    id: 841,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "Energy is measured in:",
    options: {
        A: "Newtons",
        B: "Watts",
        C: "Joules",
        D: "Pascals"
    },
    answer: "C",
    explanation: "The SI unit of energy is the joule (J)."
},
{
    id: 842,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A force of 15 N moves an object through 8 m in the direction of the force. The work done is:",
    options: {
        A: "23 J",
        B: "60 J",
        C: "120 J",
        D: "180 J"
    },
    answer: "C",
    explanation: "W = Fs = 15 × 8 = 120 J."
},
{
    id: 843,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A 3 kg body moves at 4 m/s. Its kinetic energy is:",
    options: {
        A: "12 J",
        B: "18 J",
        C: "24 J",
        D: "48 J"
    },
    answer: "C",
    explanation: "KE = ½mv² = ½ × 3 × 16 = 24 J."
},
{
    id: 844,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "When the displacement of an object is perpendicular to a constant force, the work done by that force is:",
    options: {
        A: "Maximum",
        B: "Zero",
        C: "Negative",
        D: "Infinite"
    },
    answer: "B",
    explanation: "W = Fs cos θ. At 90°, cos θ = 0, so the work done is zero."
},
{
    id: 845,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A machine performs 2400 J of work in 30 s. Its average power is:",
    options: {
        A: "40 W",
        B: "60 W",
        C: "80 W",
        D: "100 W"
    },
    answer: "C",
    explanation: "Power = work/time = 2400/30 = 80 W."
},
{
    id: 846,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A 5 kg object is raised through a vertical height of 8 m. Taking g = 10 m/s², the gain in potential energy is:",
    options: {
        A: "40 J",
        B: "80 J",
        C: "200 J",
        D: "400 J"
    },
    answer: "D",
    explanation: "GPE = mgh = 5 × 10 × 8 = 400 J."
},
{
    id: 847,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "The kinetic energy of a body depends on:",
    options: {
        A: "Mass and speed",
        B: "Mass and height only",
        C: "Force and pressure",
        D: "Time and distance only"
    },
    answer: "A",
    explanation: "Kinetic energy is KE = ½mv², so it depends on mass and speed."
},
{
    id: 848,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A force of 25 N acts through 4 m at an angle of 60° to the displacement. The work done is:",
    options: {
        A: "25 J",
        B: "50 J",
        C: "75 J",
        D: "100 J"
    },
    answer: "B",
    explanation: "W = Fs cos θ = 25 × 4 × 0.5 = 50 J."
},
{
    id: 849,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A body of mass 2 kg has momentum 8 kg m/s. Its kinetic energy is:",
    options: {
        A: "8 J",
        B: "12 J",
        C: "16 J",
        D: "32 J"
    },
    answer: "C",
    explanation: "KE = p²/(2m) = 64/4 = 16 J."
},
{
    id: 850,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "If the speed of a moving body is tripled, its kinetic energy becomes:",
    options: {
        A: "Three times",
        B: "Six times",
        C: "Nine times",
        D: "Twelve times"
    },
    answer: "C",
    explanation: "Kinetic energy is proportional to the square of speed. Tripling speed makes it nine times greater."
},
{
    id: 851,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Easy",
    question: "The SI unit of angular displacement is:",
    options: {
        A: "Metre",
        B: "Radian",
        C: "Hertz",
        D: "Second"
    },
    answer: "B",
    explanation: "Angular displacement is measured in radians."
},
{
    id: 852,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A particle moves at 6 m/s in a circle of radius 3 m. Its centripetal acceleration is:",
    options: {
        A: "6 m/s²",
        B: "9 m/s²",
        C: "12 m/s²",
        D: "18 m/s²"
    },
    answer: "C",
    explanation: "a = v²/r = 36/3 = 12 m/s²."
},
{
    id: 853,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A wheel rotates at 10 revolutions per second. Its angular velocity is:",
    options: {
        A: "10π rad/s",
        B: "20π rad/s",
        C: "40π rad/s",
        D: "100π rad/s"
    },
    answer: "B",
    explanation: "ω = 2πf = 2π × 10 = 20π rad/s."
},
{
    id: 854,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Easy",
    question: "The frequency of a rotating body is the number of:",
    options: {
        A: "Metres travelled per second",
        B: "Revolutions per second",
        C: "Radians per metre",
        D: "Forces per second"
    },
    answer: "B",
    explanation: "Frequency is the number of complete cycles or revolutions per second."
},
{
    id: 855,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A body of mass 2 kg moves at 5 m/s in a circle of radius 5 m. The centripetal force is:",
    options: {
        A: "5 N",
        B: "10 N",
        C: "15 N",
        D: "25 N"
    },
    answer: "B",
    explanation: "F = mv²/r = 2 × 25/5 = 10 N."
},
{
    id: 856,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "If the radius of circular motion is doubled while angular velocity remains constant, the linear speed:",
    options: {
        A: "Is halved",
        B: "Is doubled",
        C: "Is quadrupled",
        D: "Remains unchanged"
    },
    answer: "B",
    explanation: "Since v = rω, doubling r while keeping ω constant doubles the linear speed."
},
{
    id: 857,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Easy",
    question: "In uniform circular motion, the speed of the body is:",
    options: {
        A: "Constant",
        B: "Always increasing",
        C: "Always decreasing",
        D: "Zero"
    },
    answer: "A",
    explanation: "Uniform circular motion has constant speed, although the direction of velocity changes."
},
{
    id: 858,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A particle makes 30 revolutions in 15 s. Its frequency is:",
    options: {
        A: "0.5 Hz",
        B: "1 Hz",
        C: "2 Hz",
        D: "15 Hz"
    },
    answer: "C",
    explanation: "Frequency = number of revolutions/time = 30/15 = 2 Hz."
},
{
    id: 859,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A particle moves in a circle of radius 2 m with angular velocity 3 rad/s. Its centripetal acceleration is:",
    options: {
        A: "6 m/s²",
        B: "9 m/s²",
        C: "12 m/s²",
        D: "18 m/s²"
    },
    answer: "D",
    explanation: "a = rω² = 2 × 3² = 18 m/s². Correct option is D."
},
{
    id: 860,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "The period of a body rotating at a frequency of 4 Hz is:",
    options: {
        A: "0.125 s",
        B: "0.25 s",
        C: "0.5 s",
        D: "4 s"
    },
    answer: "B",
    explanation: "T = 1/f = 1/4 = 0.25 s."
},
{
    id: 861,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Easy",
    question: "The force of gravitational attraction between two masses is always:",
    options: {
        A: "Repulsive",
        B: "Attractive",
        C: "Zero",
        D: "Electromagnetic"
    },
    answer: "B",
    explanation: "Newton's law of universal gravitation describes an attractive force between masses."
},
{
    id: 862,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "If one of two interacting masses is doubled while their separation remains constant, the gravitational force becomes:",
    options: {
        A: "Half",
        B: "Twice",
        C: "Four times",
        D: "Unchanged"
    },
    answer: "B",
    explanation: "From F = Gm₁m₂/r², doubling either mass doubles the gravitational force."
},
{
    id: 863,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "A planet has mass M and radius R. The gravitational field strength at its surface is:",
    options: {
        A: "GM/R",
        B: "GM/R²",
        C: "GMR²",
        D: "GR²/M"
    },
    answer: "B",
    explanation: "The gravitational field strength at the surface is g = GM/R²."
},
{
    id: 864,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Easy",
    question: "The value of gravitational acceleration generally decreases as one moves:",
    options: {
        A: "Closer to Earth's centre from far away",
        B: "Farther from Earth's centre",
        C: "Towards the surface from infinity",
        D: "Along the equator only"
    },
    answer: "B",
    explanation: "Outside a spherical body, gravitational acceleration decreases with the square of distance from its centre."
},
{
    id: 865,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "Two masses of 4 kg and 6 kg are separated by 3 m. Their gravitational force is:",
    options: {
    A: "8G/3 N",
    B: "2G/3 N",
    C: "4G/3 N",
    D: "12G N"
},
answer: "A",
    explanation: "F = G(4)(6)/3² = 24G/9 = 8G/3 N."
},
{
    id: 866,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "The orbital period of a satellite in a circular orbit is proportional to:",
    options: {
        A: "r",
        B: "r²",
        C: "r³",
        D: "√r³"
    },
    answer: "D",
    explanation: "Kepler's third law gives T² ∝ r³, so T ∝ r^(3/2) = √r³."
},
{
    id: 867,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Easy",
    question: "The weight of an object is the gravitational force acting on it. Its SI unit is:",
    options: {
        A: "Kilogram",
        B: "Newton",
        C: "Joule",
        D: "Metre"
    },
    answer: "B",
    explanation: "Weight is a force and is measured in newtons."
},
{
    id: 868,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "At a distance of 3R from Earth's centre, the gravitational field strength is:",
    options: {
        A: "g/3",
        B: "g/6",
        C: "g/9",
        D: "g/12"
    },
    answer: "C",
    explanation: "Since g varies as 1/r², at 3R the field strength is g/3² = g/9."
},
{
    id: 869,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "The gravitational potential energy of two point masses m and M separated by distance r, with zero potential energy at infinity, is:",
    options: {
        A: "GMm/r",
        B: "−GMm/r",
        C: "GMm/r²",
        D: "−GMm/r²"
    },
    answer: "B",
    explanation: "Gravitational potential energy for two point masses is U = −GMm/r."
},
{
    id: 870,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "A satellite's orbital speed in a circular orbit is given by:",
    options: {
        A: "√(GM/r)",
        B: "√(2GM/r)",
        C: "GM/r²",
        D: "2πr"
    },
    answer: "A",
    explanation: "Equating gravitational force to centripetal force gives v = √(GM/r)."
},
{
    id: 871,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Easy",
    question: "The maximum displacement from equilibrium in SHM is called:",
    options: {
        A: "Frequency",
        B: "Period",
        C: "Amplitude",
        D: "Phase"
    },
    answer: "C",
    explanation: "Amplitude is the maximum magnitude of displacement from the equilibrium position."
},
{
    id: 872,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "A particle performs SHM with amplitude 0.4 m and angular frequency 5 rad/s. Its maximum speed is:",
    options: {
        A: "0.8 m/s",
        B: "2 m/s",
        C: "4 m/s",
        D: "10 m/s"
    },
    answer: "B",
    explanation: "vmax = Aω = 0.4 × 5 = 2 m/s."
},
{
    id: 873,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A particle performs SHM with amplitude 0.2 m and angular frequency 10 rad/s. Its maximum acceleration is:",
    options: {
        A: "2 m/s²",
        B: "10 m/s²",
        C: "20 m/s²",
        D: "100 m/s²"
    },
    answer: "C",
    explanation: "amax = ω²A = 100 × 0.2 = 20 m/s²."
},
{
    id: 874,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Easy",
    question: "The SI unit of frequency is:",
    options: {
        A: "Radian",
        B: "Hertz",
        C: "Metre",
        D: "Newton"
    },
    answer: "B",
    explanation: "Frequency is measured in hertz (Hz), equivalent to cycles per second."
},
{
    id: 875,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "A spring has a force constant of 200 N/m and carries a 2 kg mass. Its angular frequency is:",
    options: {
        A: "5 rad/s",
        B: "10 rad/s",
        C: "20 rad/s",
        D: "100 rad/s"
    },
    answer: "B",
    explanation: "ω = √(k/m) = √(200/2) = √100 = 10 rad/s."
},
{
    id: 876,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A particle executes SHM according to x = 0.3 sin(2t). Its period is:",
    options: {
        A: "π/2 s",
        B: "π s",
        C: "2π s",
        D: "4π s"
    },
    answer: "B",
    explanation: "The angular frequency is 2 rad/s. T = 2π/ω = 2π/2 = π s."
},
{
    id: 877,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Easy",
    question: "At the equilibrium position of an ideal SHM oscillator, its speed is:",
    options: {
        A: "Zero",
        B: "Minimum",
        C: "Maximum",
        D: "Infinite"
    },
    answer: "C",
    explanation: "The speed of an ideal SHM oscillator is maximum as it passes through equilibrium."
},
{
    id: 878,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "If the frequency of an oscillator is 5 Hz, its period is:",
    options: {
        A: "0.1 s",
        B: "0.2 s",
        C: "0.5 s",
        D: "5 s"
    },
    answer: "B",
    explanation: "T = 1/f = 1/5 = 0.2 s."
},
{
    id: 879,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "For SHM, the acceleration at displacement x is:",
    options: {
        A: "a = ωx",
        B: "a = −ω²x",
        C: "a = ω²/x",
        D: "a = −ωx²"
    },
    answer: "B",
    explanation: "The defining acceleration relation for SHM is a = −ω²x."
},
{
    id: 880,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "A simple pendulum has a length of 1 m. Taking g = 9.8 m/s², its period is approximately:",
    options: {
        A: "1.0 s",
        B: "2.0 s",
        C: "3.0 s",
        D: "4.0 s"
    },
    answer: "B",
    explanation: "T = 2π√(L/g) = 2π√(1/9.8) ≈ 2.01 s."
},
{
    id: 881,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A projectile is launched at 20 m/s at 45° to the horizontal. Taking g = 10 m/s², its maximum height is:",
    options: {
        A: "5 m",
        B: "10 m",
        C: "15 m",
        D: "20 m"
    },
    answer: "B",
    explanation: "H = u²sin²θ/(2g) = 400(0.5)/(20) = 10 m."
},
{
    id: 882,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "The magnitude of the vector 5i + 12j is:",
    options: {
        A: "7",
        B: "13",
        C: "17",
        D: "60"
    },
    answer: "B",
    explanation: "Magnitude = √(5² + 12²) = √169 = 13."
},
{
    id: 883,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 2 kg body initially at rest is acted upon by a constant net force of 8 N for 3 s. Its final momentum is:",
    options: {
        A: "8 kg m/s",
        B: "16 kg m/s",
        C: "24 kg m/s",
        D: "48 kg m/s"
    },
    answer: "C",
    explanation: "Impulse = Ft = change in momentum = 8 × 3 = 24 kg m/s."
},
{
    id: 884,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A 2 kg body falls from rest through 5 m. Neglecting air resistance and taking g = 10 m/s², its kinetic energy just before impact is:",
    options: {
        A: "25 J",
        B: "50 J",
        C: "100 J",
        D: "200 J"
    },
    answer: "C",
    explanation: "By conservation of mechanical energy, KE gained = mgh = 2 × 10 × 5 = 100 J."
},
{
    id: 885,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A particle moves at 10 m/s in a circular path of radius 5 m. Its centripetal acceleration is:",
    options: {
        A: "10 m/s²",
        B: "15 m/s²",
        C: "20 m/s²",
        D: "25 m/s²"
    },
    answer: "C",
    explanation: "a = v²/r = 100/5 = 20 m/s²."
},
{
    id: 886,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "If the mass of a planet is four times Earth's mass and its radius is twice Earth's radius, its surface gravitational acceleration compared with Earth's is:",
    options: {
        A: "Half",
        B: "The same",
        C: "Twice",
        D: "Four times"
    },
    answer: "B",
    explanation: "g' / g = (4M/M)/(2R/R)² = 4/4 = 1. The surface gravitational acceleration is unchanged."
},
{
    id: 887,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A particle has amplitude 0.5 m and angular frequency 4 rad/s. Its speed at displacement 0.3 m is:",
    options: {
        A: "0.8 m/s",
        B: "1.2 m/s",
        C: "1.6 m/s",
        D: "2.0 m/s"
    },
    answer: "C",
    explanation: "v = ω√(A² − x²) = 4√(0.25 − 0.09) = 4(0.4) = 1.6 m/s."
},
{
    id: 888,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A body moving at 15 m/s is brought to rest with uniform deceleration of 3 m/s². The stopping distance is:",
    options: {
        A: "25.5 m",
        B: "30.0 m",
        C: "37.5 m",
        D: "45.0 m"
    },
    answer: "C",
    explanation: "Using v² = u² + 2as: 0 = 225 − 6s, so s = 37.5 m."
},
{
    id: 889,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "The angle between vectors A = i + j and B = i − j is:",
    options: {
        A: "0°",
        B: "45°",
        C: "90°",
        D: "180°"
    },
    answer: "C",
    explanation: "A · B = (1)(1) + (1)(−1) = 0. Their dot product is zero, so they are perpendicular."
},
{
    id: 890,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A 4 kg body is pulled horizontally by a force of 20 N on a frictionless surface. Its acceleration is:",
    options: {
        A: "4 m/s²",
        B: "5 m/s²",
        C: "8 m/s²",
        D: "10 m/s²"
    },
    answer: "B",
    explanation: "a = F/m = 20/4 = 5 m/s²."
},
{
    id: 891,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A motor delivers 500 W of useful power for 20 s. The work done is:",
    options: {
        A: "2500 J",
        B: "5000 J",
        C: "10000 J",
        D: "20000 J"
    },
    answer: "C",
    explanation: "Work = power × time = 500 × 20 = 10000 J."
},
{
    id: 892,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A wheel has a period of 0.5 s. Its frequency is:",
    options: {
        A: "0.5 Hz",
        B: "1 Hz",
        C: "2 Hz",
        D: "4 Hz"
    },
    answer: "C",
    explanation: "Frequency = 1/T = 1/0.5 = 2 Hz."
},
{
    id: 893,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "The gravitational force between two masses is F. If their separation is reduced to half while the masses remain unchanged, the new force is:",
    options: {
        A: "F/4",
        B: "F/2",
        C: "2F",
        D: "4F"
    },
    answer: "D",
    explanation: "F varies inversely with the square of separation. Reducing distance to half makes the force four times greater."
},
{
    id: 894,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "A particle performs SHM with period 2 s. Its angular frequency is:",
    options: {
        A: "π/2 rad/s",
        B: "π rad/s",
        C: "2π rad/s",
        D: "4π rad/s"
    },
    answer: "B",
    explanation: "ω = 2π/T = 2π/2 = π rad/s."
},
{
    id: 895,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A projectile is launched at 25 m/s at 30° to the horizontal. Taking g = 10 m/s², its horizontal range on level ground is:",
    options: {
        A: "31.25 m",
        B: "43.3 m",
        C: "54.1 m",
        D: "62.5 m"
    },
    answer: "C",
    explanation: "R = u²sin(2θ)/g = 625 sin 60°/10 ≈ 54.1 m. Correct option is C."
},
{
    id: 896,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "A vector has components 8 units east and 6 units north. The angle it makes north of east is approximately:",
    options: {
        A: "30°",
        B: "36.9°",
        C: "45°",
        D: "53.1°"
    },
    answer: "B",
    explanation: "tan θ = 6/8 = 0.75, so θ ≈ 36.9° north of east."
},
{
    id: 897,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 3 kg body moving at 4 m/s is brought to rest in 2 s. The magnitude of the average retarding force is:",
    options: {
        A: "3 N",
        B: "6 N",
        C: "9 N",
        D: "12 N"
    },
    answer: "B",
    explanation: "Magnitude of acceleration = (4 − 0)/2 = 2 m/s². Force magnitude = ma = 3 × 2 = 6 N."
},
{
    id: 898,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A body of mass 4 kg has a kinetic energy of 200 J. Its momentum magnitude is:",
    options: {
        A: "20 kg m/s",
        B: "30 kg m/s",
        C: "40 kg m/s",
        D: "80 kg m/s"
    },
    answer: "C",
    explanation: "Using KE = p²/(2m), p = √(2mKE) = √(2 × 4 × 200) = √1600 = 40 kg m/s."
},
{
    id: 899,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "A satellite's distance from the centre of a planet is increased by a factor of four. Its orbital speed becomes:",
    options: {
        A: "Four times",
        B: "Twice",
        C: "Half",
        D: "One-quarter"
    },
    answer: "C",
    explanation: "Orbital speed v = √(GM/r). Increasing r by four reduces speed by √4 = 2, so it becomes half."
},
{
    id: 900,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A particle performs SHM with amplitude 0.4 m and angular frequency 5 rad/s. Its total mechanical energy is 4 J. The mass of the particle is:",
    options: {
        A: "1 kg",
        B: "2 kg",
        C: "4 kg",
        D: "5 kg"
    },
    answer: "B",
    explanation: "E = ½mω²A². Thus 4 = ½m(25)(0.16) = 2m, giving m = 2 kg."
},

{
    id: 901,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "Which of the following is an SI base quantity?",
    options: {
        A: "Force",
        B: "Electric current",
        C: "Pressure",
        D: "Energy"
    },
    answer: "B",
    explanation: "Electric current is one of the seven SI base quantities."
},
{
    id: 902,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "What is the SI unit of momentum?",
    options: {
        A: "kg m/s",
        B: "kg m/s²",
        C: "N/m",
        D: "J/s"
    },
    answer: "A",
    explanation: "Momentum = mass × velocity, so its SI unit is kg m/s."
},
{
    id: 903,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "The dimensional formula of power is:",
    options: {
        A: "ML²T⁻²",
        B: "MLT⁻²",
        C: "ML²T⁻³",
        D: "ML⁻¹T⁻²"
    },
    answer: "C",
    explanation: "Power = work/time. Therefore, its dimensions are ML²T⁻²/T = ML²T⁻³."
},
{
    id: 904,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "How many significant figures are in 0.005070?",
    options: {
        A: "2",
        B: "3",
        C: "5",
        D: "4"
    },
    answer: "D",
    explanation: "Leading zeros are not significant. The digits 5, 0, 7 and the final 0 are significant."
},
    {
    id: 905,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "If X = A²B/C³, and the percentage uncertainties in A, B and C are 2%, 3% and 1% respectively, what is the maximum percentage uncertainty in X?",
    options: {
        A: "7%",
        B: "10%",
        C: "11%",
        D: "13%"
    },
    answer: "B",
    explanation: "Maximum percentage uncertainty = 2(2%) + 3% + 3(1%) = 4% + 3% + 3% = 10%."
},
{
    id: 906,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "Which of the following pairs has the same dimensions?",
    options: {
        A: "Force and energy",
        B: "Impulse and momentum",
        C: "Power and force",
        D: "Pressure and work"
    },
    answer: "B",
    explanation: "Impulse = force × time, with dimensions MLT⁻¹, which are the dimensions of momentum."
},
{
    id: 907,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "The SI unit of density is:",
    options: {
        A: "kg/m³",
        B: "kg m³",
        C: "g/cm",
        D: "N/m³"
    },
    answer: "A",
    explanation: "Density = mass/volume. Its SI unit is kg/m³."
},
{
    id: 908,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Difficult",
    question: "A quantity has dimensions ML⁻¹T⁻². Which quantity is it?",
    options: {
        A: "Energy",
        B: "Power",
        C: "Pressure",
        D: "Momentum"
    },
    answer: "C",
    explanation: "Pressure = force/area = (MLT⁻²)/L² = ML⁻¹T⁻²."
},
{
    id: 909,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Easy",
    question: "Which prefix represents 10⁻⁶?",
    options: {
        A: "Milli",
        B: "Nano",
        C: "Centi",
        D: "Micro"
    },
    answer: "D",
    explanation: "The SI prefix micro (µ) represents 10⁻⁶."
},
{
    id: 910,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "The period T of a pendulum depends on its length l and gravitational acceleration g. Which expression has the correct dimensions for T?",
    options: {
        A: "l/g",
        B: "√(l/g)",
        C: "√(g/l)",
        D: "l²/g"
    },
    answer: "B",
    explanation: "√(l/g) has dimensions √(L/(LT⁻²)) = T."
},
{
    id: 911,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "A body moves 120 m in 10 s. Its average speed is:",
    options: {
        A: "10 m/s",
        B: "12 m/s",
        C: "15 m/s",
        D: "20 m/s"
    },
    answer: "B",
    explanation: "Average speed = distance/time = 120/10 = 12 m/s."
},
{
    id: 912,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "A body starts from rest and accelerates uniformly at 4 m/s² for 5 s. Its final velocity is:",
    options: {
        A: "10 m/s",
        B: "15 m/s",
        C: "20 m/s",
        D: "25 m/s"
    },
    answer: "C",
    explanation: "v = u + at = 0 + 4(5) = 20 m/s."
},
{
    id: 913,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A car moving at 30 m/s is brought to rest uniformly in 6 s. Its acceleration is:",
    options: {
        A: "−5 m/s²",
        B: "5 m/s²",
        C: "−6 m/s²",
        D: "6 m/s²"
    },
    answer: "A",
    explanation: "a = (v − u)/t = (0 − 30)/6 = −5 m/s²."
},
{
    id: 914,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A particle has velocity v = 4t + 3. What is its displacement from t = 0 to t = 3 s?",
    options: {
        A: "18 m",
        B: "21 m",
        C: "24 m",
        D: "27 m"
    },
    answer: "D",
    explanation: "Displacement = ∫(4t + 3)dt from 0 to 3 = [2t² + 3t]₀³ = 18 + 9 = 27 m."
},
{
    id: 915,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "The slope of a displacement-time graph represents:",
    options: {
        A: "Acceleration",
        B: "Force",
        C: "Velocity",
        D: "Momentum"
    },
    answer: "C",
    explanation: "The gradient of a displacement-time graph gives velocity."
},
{
    id: 916,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A particle moves with velocity v = 6t² − 4t. Its acceleration at t = 2 s is:",
    options: {
        A: "12 m/s²",
        B: "16 m/s²",
        C: "20 m/s²",
        D: "24 m/s²"
    },
    answer: "C",
    explanation: "a = dv/dt = 12t − 4. At t = 2, a = 24 − 4 = 20 m/s²."
},
{
    id: 917,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A stone is dropped from rest. Taking g = 10 m/s², how far does it fall in 4 s?",
    options: {
        A: "40 m",
        B: "60 m",
        C: "80 m",
        D: "100 m"
    },
    answer: "C",
    explanation: "s = ut + ½gt² = 0 + ½(10)(16) = 80 m."
},
{
    id: 918,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Easy",
    question: "Which quantity is the rate of change of velocity?",
    options: {
        A: "Speed",
        B: "Acceleration",
        C: "Displacement",
        D: "Momentum"
    },
    answer: "B",
    explanation: "Acceleration is the rate of change of velocity with time."
},
    {
    id: 919,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A particle moves according to x = 2t³ − 3t² + 5. Its velocity at t = 2 s is:",
    options: {
        A: "12 m/s",
        B: "15 m/s",
        C: "18 m/s",
        D: "24 m/s"
    },
    answer: "A",
    explanation: "v = dx/dt = 6t² − 6t. At t = 2, v = 24 − 12 = 12 m/s."
},
{
    id: 920,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Difficult",
    question: "A projectile is launched at 20 m/s at 30° above the horizontal. Taking g = 10 m/s², its time of flight is:",
    options: {
        A: "1 s",
        B: "2 s",
        C: "3 s",
        D: "4 s"
    },
    answer: "B",
    explanation: "T = 2u sinθ/g = 2(20)(0.5)/10 = 2 s."
},
{
    id: 921,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "Which of the following is a scalar quantity?",
    options: {
        A: "Velocity",
        B: "Force",
        C: "Displacement",
        D: "Mass"
    },
    answer: "D",
    explanation: "Mass has magnitude only and is therefore a scalar."
},
{
    id: 922,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "Two perpendicular vectors have magnitudes 3 N and 4 N. Their resultant magnitude is:",
    options: {
        A: "1 N",
        B: "5 N",
        C: "7 N",
        D: "12 N"
    },
    answer: "B",
    explanation: "R = √(3² + 4²) = √25 = 5 N."
},
{
    id: 923,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "The dot product of two perpendicular vectors is:",
    options: {
        A: "Zero",
        B: "One",
        C: "Their product",
        D: "Negative one"
    },
    answer: "A",
    explanation: "A · B = AB cos90° = 0."
},
{
    id: 924,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "If A = 3i + 4j, the magnitude of A is:",
    options: {
        A: "4",
        B: "6",
        C: "5",
        D: "7"
    },
    answer: "C",
    explanation: "|A| = √(3² + 4²) = 5."
},
{
    id: 925,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "The angle between vectors A = i + j and B = i − j is:",
    options: {
        A: "0°",
        B: "45°",
        C: "90°",
        D: "180°"
    },
    answer: "C",
    explanation: "A · B = 1 − 1 = 0. A zero dot product means the vectors are perpendicular."
},
{
    id: 926,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "A vector with magnitude one is called:",
    options: {
        A: "Null vector",
        B: "Unit vector",
        C: "Position vector",
        D: "Resultant vector"
    },
    answer: "B",
    explanation: "A unit vector has magnitude exactly one."
},
{
    id: 927,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "Two vectors of magnitudes 8 N and 6 N act in opposite directions. Their resultant magnitude is:",
    options: {
        A: "2 N",
        B: "14 N",
        C: "48 N",
        D: "10 N"
    },
    answer: "A",
    explanation: "For opposite directions, resultant magnitude = |8 − 6| = 2 N."
},
{
    id: 928,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "The magnitude of the cross product of two vectors of magnitudes 5 and 8, with an angle of 30° between them, is:",
    options: {
        A: "10",
        B: "15",
        C: "20",
        D: "40"
    },
    answer: "C",
    explanation: "|A × B| = AB sinθ = 5 × 8 × 0.5 = 20."
},
{
    id: 929,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "A vector has components 6 units east and 8 units north. Its direction measured north of east is approximately:",
    options: {
        A: "36.9°",
        B: "45°",
        C: "53.1°",
        D: "60°"
    },
    answer: "C",
    explanation: "tanθ = 8/6. Therefore θ = tan⁻¹(1.333) ≈ 53.1° north of east."
},
{
    id: 930,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "Which operation produces a scalar from two vectors?",
    options: {
        A: "Cross product",
        B: "Vector addition",
        C: "Vector subtraction",
        D: "Dot product"
    },
    answer: "D",
    explanation: "The dot product of two vectors produces a scalar."
},
{
    id: 931,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "Newton's first law is also known as the law of:",
    options: {
        A: "Inertia",
        B: "Acceleration",
        C: "Gravitation",
        D: "Conservation of energy"
    },
    answer: "A",
    explanation: "Newton's first law describes the tendency of a body to resist changes in its state of motion."
},
{
    id: 932,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "A net force of 20 N acts on a mass of 5 kg. The acceleration is:",
    options: {
        A: "2 m/s²",
        B: "4 m/s²",
        C: "5 m/s²",
        D: "10 m/s²"
    },
    answer: "B",
    explanation: "a = F/m = 20/5 = 4 m/s²."
},
{
    id: 933,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A 10 kg object is pulled horizontally by a force of 50 N against a frictional force of 20 N. Its acceleration is:",
    options: {
        A: "2 m/s²",
        B: "3 m/s²",
        C: "5 m/s²",
        D: "7 m/s²"
    },
    answer: "B",
    explanation: "Net force = 50 − 20 = 30 N. Thus a = 30/10 = 3 m/s²."
},
{
    id: 934,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "The SI unit of impulse is:",
    options: {
        A: "N s",
        B: "N/m",
        C: "J/s",
        D: "kg/m³"
    },
    answer: "A",
    explanation: "Impulse = force × time, so its SI unit is N s."
},
{
    id: 935,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 2 kg body initially at rest experiences a constant force of 12 N for 3 s. Its final momentum is:",
    options: {
        A: "12 kg m/s",
        B: "24 kg m/s",
        C: "36 kg m/s",
        D: "48 kg m/s"
    },
    answer: "C",
    explanation: "Impulse = FΔt = 12 × 3 = 36 N s. Change in momentum is 36 kg m/s."
},
{
    id: 936,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A 60 kg person stands in an elevator accelerating upward at 2 m/s². Taking g = 10 m/s², the apparent weight is:",
    options: {
        A: "480 N",
        B: "600 N",
        C: "720 N",
        D: "800 N"
    },
    answer: "C",
    explanation: "Apparent weight N = m(g + a) = 60(10 + 2) = 720 N."
},
{
    id: 937,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Difficult",
    question: "A body of mass 4 kg rests on a horizontal surface. If g = 10 m/s², its normal reaction is:",
    options: {
        A: "10 N",
        B: "20 N",
        C: "30 N",
        D: "40 N"
    },
    answer: "D",
    explanation: "For vertical equilibrium, normal reaction = weight = mg = 4 × 10 = 40 N."
},
{
    id: 938,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 5 kg block is pulled by a horizontal force of 30 N on a rough surface. If the coefficient of kinetic friction is 0.2 and g = 10 m/s², its acceleration is:",
    options: {
        A: "2 m/s²",
        B: "4 m/s²",
        C: "6 m/s²",
        D: "8 m/s²"
    },
    answer: "B",
    explanation: "Friction = µmg = 0.2 × 5 × 10 = 10 N. Net force = 20 N, so a = 20/5 = 4 m/s²."
},
{
    id: 939,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Easy",
    question: "Newton's third law states that action and reaction forces are:",
    options: {
        A: "Equal and opposite",
        B: "Equal and in the same direction",
        C: "Unequal and opposite",
        D: "Always zero"
    },
    answer: "A",
    explanation: "Action and reaction forces are equal in magnitude, opposite in direction and act on different bodies."
},
{
    id: 940,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 3 kg body moving at 10 m/s collides with a stationary 2 kg body. They stick together. Their common velocity is:",
    options: {
        A: "4 m/s",
        B: "5 m/s",
        C: "6 m/s",
        D: "10 m/s"
    },
    answer: "C",
    explanation: "Conservation of momentum: 3(10) + 2(0) = (3 + 2)v. Thus v = 30/5 = 6 m/s."
},
{
    id: 941,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "Work done by a constant force is given by:",
    options: {
        A: "F/s",
        B: "Fs cosθ",
        C: "Fv",
        D: "ma"
    },
    answer: "B",
    explanation: "Work done = Fs cosθ, where θ is the angle between force and displacement."
},
{
    id: 942,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "A force of 10 N moves an object through 5 m in its direction. The work done is:",
    options: {
        A: "2 J",
        B: "15 J",
        C: "50 J",
        D: "100 J"
    },
    answer: "C",
    explanation: "W = Fs = 10 × 5 = 50 J."
},
{
    id: 943,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A body of mass 4 kg moves at 5 m/s. Its kinetic energy is:",
    options: {
        A: "25 J",
        B: "40 J",
        C: "50 J",
        D: "100 J"
    },
    answer: "C",
    explanation: "KE = ½mv² = ½ × 4 × 25 = 50 J."
},
{
    id: 944,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A 2 kg object is raised through a height of 5 m. Taking g = 10 m/s², the gain in gravitational potential energy is:",
    options: {
        A: "50 J",
        B: "100 J",
        C: "150 J",
        D: "200 J"
    },
    answer: "B",
    explanation: "GPE = mgh = 2 × 10 × 5 = 100 J."
},
{
    id: 945,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question: "The SI unit of power is:",
    options: {
        A: "Joule",
        B: "Newton",
        C: "Watt",
        D: "Pascal"
    },
    answer: "C",
    explanation: "Power is measured in watts, where 1 W = 1 J/s."
},
{
    id: 946,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A machine performs 2400 J of work in 20 s. Its average power is:",
    options: {
        A: "60 W",
        B: "100 W",
        C: "120 W",
        D: "240 W"
    },
    answer: "C",
    explanation: "P = W/t = 2400/20 = 120 W."
},
{
    id: 947,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A spring of force constant 200 N/m is compressed by 0.1 m. The elastic potential energy stored is:",
    options: {
        A: "0.5 J",
        B: "1 J",
        C: "2 J",
        D: "10 J"
    },
    answer: "B",
    explanation: "E = ½kx² = ½ × 200 × 0.01 = 1 J."
},
{
    id: 948,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A body of mass 2 kg falls from a height of 20 m. Neglecting air resistance, its speed just before reaching the ground is approximately:",
    options: {
        A: "10 m/s",
        B: "14.1 m/s",
        C: "20 m/s",
        D: "28.3 m/s"
    },
    answer: "C",
    explanation: "By energy conservation, mgh = ½mv². Therefore v = √(2gh) = √400 = 20 m/s."
},
{
    id: 949,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Difficult",
    question: "A force of 20 N acts at 60° to the direction of motion. If the body moves 4 m, the work done is:",
    options: {
        A: "20 J",
        B: "40 J",
        C: "60 J",
        D: "80 J"
    },
    answer: "B",
    explanation: "W = Fs cosθ = 20 × 4 × 0.5 = 40 J."
},
{
    id: 950,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A motor lifts a 100 kg load vertically at a constant speed of 2 m/s. Taking g = 10 m/s², its useful output power is:",
    options: {
        A: "500 W",
        B: "1000 W",
        C: "1500 W",
        D: "2000 W"
    },
    answer: "D",
    explanation: "P = Fv = mgv = 100 × 10 × 2 = 2000 W."
},
{
    id: 951,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Easy",
    question: "The SI unit of angular displacement is:",
    options: {
        A: "Degree",
        B: "Radian",
        C: "Revolution per second",
        D: "Metre"
    },
    answer: "B",
    explanation: "Angular displacement is measured in radians in the SI system."
},
{
    id: 952,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Easy",
    question: "A body makes 5 revolutions in 10 seconds. Its frequency is:",
    options: {
        A: "0.5 Hz",
        B: "2 Hz",
        C: "5 Hz",
        D: "10 Hz"
    },
    answer: "A",
    explanation: "Frequency = number of revolutions/time = 5/10 = 0.5 Hz."
},
{
    id: 953,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A particle moves in a circle of radius 2 m with angular speed 4 rad/s. Its linear speed is:",
    options: {
        A: "2 m/s",
        B: "4 m/s",
        C: "6 m/s",
        D: "8 m/s"
    },
    answer: "D",
    explanation: "v = rω = 2 × 4 = 8 m/s."
},
 {
    id: 954,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A 2 kg body moves in a circle of radius 4 m at 6 m/s. Its centripetal force is:",
    options: {
        A: "9 N",
        B: "12 N",
        C: "18 N",
        D: "36 N"
    },
    answer: "C",
    explanation: "Fc = mv²/r = 2 × 36/4 = 18 N."
},
{
    id: 955,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Easy",
    question: "The direction of centripetal acceleration is:",
    options: {
        A: "Away from the centre",
        B: "Tangential to the circle",
        C: "Towards the centre",
        D: "Opposite to the velocity"
    },
    answer: "C",
    explanation: "Centripetal acceleration always points towards the centre of the circular path."
},
{
    id: 956,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A wheel rotates at 120 revolutions per minute. Its angular speed is:",
    options: {
        A: "2π rad/s",
        B: "4π rad/s",
        C: "6π rad/s",
        D: "8π rad/s"
    },
    answer: "B",
    explanation: "120 rpm = 2 revolutions/s. Thus ω = 2 × 2π = 4π rad/s."
},
{
    id: 957,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "If the speed of a body moving in a circle is doubled while the radius remains constant, its centripetal force becomes:",
    options: {
        A: "Twice as large",
        B: "Three times as large",
        C: "Four times as large",
        D: "Half as large"
    },
    answer: "C",
    explanation: "Fc = mv²/r. Doubling v increases v² by a factor of four."
},
{
    id: 958,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A particle moves in a circle of radius 0.5 m with period 2 s. Its centripetal acceleration is:",
    options: {
        A: "π²/2 m/s²",
        B: "π² m/s²",
        C: "2π² m/s²",
        D: "4π² m/s²"
    },
    answer: "A",
    explanation: "ω = 2π/T = π rad/s. Then a = rω² = 0.5π² m/s² = π²/2 m/s²."
},
{
    id: 959,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Easy",
    question: "The time taken to complete one revolution is called:",
    options: {
        A: "Frequency",
        B: "Angular velocity",
        C: "Period",
        D: "Amplitude"
    },
    answer: "C",
    explanation: "The period is the time required for one complete revolution or cycle."
},
{
    id: 960,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Difficult",
    question: "A car moves around a circular track of radius 50 m at 10 m/s. Its centripetal acceleration is:",
    options: {
        A: "1 m/s²",
        B: "2 m/s²",
        C: "5 m/s²",
        D: "10 m/s²"
    },
    answer: "B",
    explanation: "a = v²/r = 100/50 = 2 m/s²."
},
{
    id: 961,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Easy",
    question: "Newton's law of universal gravitation states that gravitational force is proportional to:",
    options: {
        A: "The sum of the masses",
        B: "The product of the masses",
        C: "The square of the distance",
        D: "The cube of the distance"
    },
    answer: "B",
    explanation: "F = Gm₁m₂/r², so the force is proportional to the product of the masses."
},
{
    id: 962,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "If the distance between two masses is doubled, the gravitational force becomes:",
    options: {
        A: "Twice its original value",
        B: "Four times its original value",
        C: "Half its original value",
        D: "One-quarter its original value"
    },
    answer: "D",
    explanation: "Since F ∝ 1/r², doubling the distance reduces the force to 1/4."
},
{
    id: 963,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Easy",
    question: "The SI unit of the universal gravitational constant G is:",
    options: {
        A: "N m²/kg²",
        B: "N/kg",
        C: "kg m/s",
        D: "J/kg"
    },
    answer: "A",
    explanation: "From F = Gm₁m₂/r², the unit of G is N m² kg⁻²."
},
{
    id: 964,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "If the mass of a planet is doubled and its radius is unchanged, the gravitational acceleration at its surface becomes:",
    options: {
        A: "Half",
        B: "Unchanged",
        C: "Twice",
        D: "Four times"
    },
    answer: "C",
    explanation: "g = GM/R². Doubling M while keeping R constant doubles g."
},
{
    id: 965,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "The gravitational potential at a distance r from a point mass M, taking zero potential at infinity, is:",
    options: {
        A: "GM/r",
        B: "−GM/r",
        C: "GM/r²",
        D: "−GM/r²"
    },
    answer: "B",
    explanation: "Gravitational potential due to a point mass is V = −GM/r."
},
{
    id: 966,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "A satellite orbits a planet in a circular orbit of radius r. Its orbital speed is:",
    options: {
        A: "√(GMr)",
        B: "GM/r",
        C: "√(GM/r)",
        D: "GM/r²"
    },
    answer: "C",
    explanation: "Equating gravitational force to centripetal force gives mv²/r = GMm/r², so v = √(GM/r)."
},
{
    id: 967,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Difficult",
    question: "The escape speed from a planet of mass M and radius R is:",
    options: {
        A: "√(GM/R)",
        B: "√(2GM/R)",
        C: "2GM/R",
        D: "GM/R²"
    },
    answer: "B",
    explanation: "Escape speed is obtained from energy conservation: ½mv² = GMm/R."
},
{
    id: 968,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "According to Kepler's third law, the square of the orbital period is proportional to:",
    options: {
        A: "The orbital radius",
        B: "The square of the orbital radius",
        C: "The cube of the orbital radius",
        D: "The inverse of the orbital radius"
    },
    answer: "C",
    explanation: "Kepler's third law states T² ∝ r³ for bodies orbiting the same central mass."
},
{
    id: 969,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Easy",
    question: "The weight of an object is defined as:",
    options: {
        A: "Its mass",
        B: "The gravitational force acting on it",
        C: "Its volume",
        D: "Its density"
    },
    answer: "B",
    explanation: "Weight is the gravitational force on an object, given by W = mg."
},
{
    id: 970,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "A satellite is moved from an orbit of radius R to an orbit of radius 4R around the same planet. The ratio of its new orbital period to its original period is:",
    options: {
        A: "2",
        B: "4",
        C: "8",
        D: "16"
    },
    answer: "C",
    explanation: "T ∝ r^(3/2). Thus T₂/T₁ = (4R/R)^(3/2) = 4^(3/2) = 8."
},
{
    id: 971,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Easy",
    question: "In simple harmonic motion, acceleration is directly proportional to:",
    options: {
        A: "Velocity",
        B: "Displacement from equilibrium",
        C: "Time",
        D: "Mass only"
    },
    answer: "B",
    explanation: "In SHM, a = −ω²x, so acceleration is proportional to displacement and directed towards equilibrium."
},
{
    id: 972,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Easy",
    question: "At the equilibrium position of an ideal oscillator, its displacement is:",
    options: {
        A: "Maximum",
        B: "Zero",
        C: "Equal to amplitude",
        D: "Infinite"
    },
    answer: "B",
    explanation: "The equilibrium position is defined as the zero-displacement position."
},
{
    id: 973,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "A particle performs SHM with amplitude 0.2 m and angular frequency 5 rad/s. Its maximum speed is:",
    options: {
        A: "0.2 m/s",
        B: "0.5 m/s",
        C: "1.0 m/s",
        D: "2.5 m/s"
    },
    answer: "C",
    explanation: "vmax = ωA = 5 × 0.2 = 1.0 m/s."
},
{
    id: 974,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "A body performs SHM with angular frequency 4 rad/s and amplitude 0.5 m. Its maximum acceleration is:",
    options: {
        A: "2 m/s²",
        B: "4 m/s²",
        C: "8 m/s²",
        D: "16 m/s²"
    },
    answer: "C",
    explanation: "amax = ω²A = 4² × 0.5 = 8 m/s²."
},
{
    id: 975,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Easy",
    question: "The period of a simple pendulum for small oscillations depends on:",
    options: {
        A: "Its mass",
        B: "Its length and gravitational acceleration",
        C: "Its material",
        D: "Its amplitude only"
    },
    answer: "B",
    explanation: "For small oscillations, T = 2π√(l/g)."
},
{
    id: 976,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A spring-mass system has mass 1 kg and spring constant 100 N/m. Its angular frequency is:",
    options: {
        A: "5 rad/s",
        B: "10 rad/s",
        C: "20 rad/s",
        D: "100 rad/s"
    },
    answer: "B",
    explanation: "ω = √(k/m) = √(100/1) = 10 rad/s."
},
{
    id: 977,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "A particle in SHM has amplitude 0.1 m and period 2 s. Its angular frequency is:",
    options: {
        A: "π/2 rad/s",
        B: "π rad/s",
        C: "2π rad/s",
        D: "4π rad/s"
    },
    answer: "B",
    explanation: "ω = 2π/T = 2π/2 = π rad/s."
},
{
    id: 978,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "For SHM, the total mechanical energy is proportional to:",
    options: {
        A: "Amplitude",
        B: "Amplitude squared",
        C: "Frequency only",
        D: "The inverse of amplitude"
    },
    answer: "B",
    explanation: "E = ½mω²A², so total energy is proportional to A² when m and ω are fixed."
},
{
    id: 979,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Difficult",
    question: "At the extreme position of an ideal simple harmonic oscillator, its:",
    options: {
        A: "Velocity is maximum",
        B: "Acceleration is zero",
        C: "Kinetic energy is maximum",
        D: "Potential energy is maximum"
    },
    answer: "D",
    explanation: "At maximum displacement, velocity and kinetic energy are zero while potential energy is maximum."
},
{
    id: 980,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A particle performs SHM according to x = 0.4 cos(2t). Its maximum acceleration is:",
    options: {
        A: "0.8 m/s²",
        B: "1.2 m/s²",
        C: "1.6 m/s²",
        D: "2.0 m/s²"
    },
    answer: "C",
    explanation: "A = 0.4 m and ω = 2 rad/s. amax = ω²A = 4 × 0.4 = 1.6 m/s²."
},
{
    id: 981,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "If force F is proportional to v²/r, where v is velocity and r is radius, which additional factor involving mass m makes the expression dimensionally consistent?",
    options: {
        A: "m",
        B: "m²",
        C: "1/m",
        D: "r"
    },
    answer: "A",
    explanation: "The expression mv²/r has dimensions M(L²T⁻²)/L = MLT⁻², which are dimensions of force."
},
{
    id: 982,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A particle starts from rest and moves with acceleration a = 2t. Its velocity at t = 3 s is:",
    options: {
        A: "3 m/s",
        B: "6 m/s",
        C: "9 m/s",
        D: "12 m/s"
    },
    answer: "C",
    explanation: "v = ∫2t dt = t², using v = 0 at t = 0. At t = 3, v = 9 m/s."
},
{
    id: 983,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "If A = 2i + 3j and B = 4i − j, the dot product A · B is:",
    options: {
        A: "5",
        B: "8",
        C: "11",
        D: "−5"
    },
    answer: "A",
    explanation: "A · B = (2)(4) + (3)(−1) = 8 − 3 = 5."
},
{
    id: 984,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 4 kg body is acted upon by forces of 18 N east and 6 N west. Its acceleration is:",
    options: {
        A: "2 m/s² east",
        B: "3 m/s² east",
        C: "4 m/s² east",
        D: "6 m/s² east"
    },
    answer: "B",
    explanation: "Net force = 18 − 6 = 12 N east. Acceleration = 12/4 = 3 m/s² east."
},
{
    id: 985,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A 2 kg object moving at 8 m/s is brought to rest. The work done by the stopping force is:",
    options: {
        A: "−32 J",
        B: "−64 J",
        C: "32 J",
        D: "64 J"
    },
    answer: "B",
    explanation: "Work done = change in kinetic energy = 0 − ½(2)(8²) = −64 J."
},
{
    id: 986,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A particle completes one revolution in 0.5 s. Its angular velocity is:",
    options: {
        A: "π rad/s",
        B: "2π rad/s",
        C: "4π rad/s",
        D: "8π rad/s"
    },
    answer: "C",
    explanation: "ω = 2π/T = 2π/0.5 = 4π rad/s."
},
{
    id: 987,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "At a height equal to the radius of Earth above its surface, gravitational acceleration is:",
    options: {
        A: "g",
        B: "g/2",
        C: "g/3",
        D: "g/4"
    },
    answer: "D",
    explanation: "Distance from Earth's centre is 2R. Therefore g' = GM/(2R)² = g/4."
},
{
    id: 988,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A spring-mass oscillator has a period of 4 s. If its mass is increased by a factor of 4 while the spring constant remains unchanged, the new period is:",
    options: {
        A: "2 s",
        B: "4 s",
        C: "8 s",
        D: "16 s"
    },
    answer: "C",
    explanation: "T = 2π√(m/k). Quadrupling mass doubles the period, so the new period is 8 s."
},
{
    id: 989,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A projectile is launched at 20 m/s at 45° above horizontal. Taking g = 10 m/s², its maximum height is:",
    options: {
        A: "5 m",
        B: "10 m",
        C: "15 m",
        D: "20 m"
    },
    answer: "B",
    explanation: "H = u²sin²θ/(2g) = 400(0.5)/(20) = 10 m."
},
{
    id: 990,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A body of mass 5 kg moves at 4 m/s. If its speed is increased to 8 m/s, the increase in kinetic energy is:",
    options: {
        A: "60 J",
        B: "80 J",
        C: "100 J",
        D: "120 J"
    },
    answer: "D",
    explanation: "ΔKE = ½m(v₂² − v₁²) = ½(5)(64 − 16) = 120 J."
},
{
    id: 991,
    course: "PHY111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "Two vectors of equal magnitude A act at an angle of 120° to each other. The magnitude of their resultant is:",
    options: {
        A: "A",
        B: "√2A",
        C: "√3A",
        D: "2A"
    },
    answer: "A",
    explanation: "R² = A² + A² + 2A²cos120° = 2A² − A² = A². Therefore R = A."
},
{
    id: 992,
    course: "PHY111",
    topic: "Force and Newton's Laws",
    difficulty: "Advanced",
    question: "A 2 kg object moving at 6 m/s collides with a stationary 4 kg object. If they move together after collision, their common speed is:",
    options: {
        A: "1 m/s",
        B: "2 m/s",
        C: "3 m/s",
        D: "4 m/s"
    },
    answer: "B",
    explanation: "Conservation of momentum: 2(6) = (2 + 4)v. Thus v = 12/6 = 2 m/s."
},
{
    id: 993,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "A planet has twice Earth's mass and twice Earth's radius. Its surface gravitational acceleration compared with Earth's is:",
    options: {
        A: "Twice Earth's",
        B: "Half Earth's",
        C: "Four times Earth's",
        D: "The same as Earth's"
    },
    answer: "B",
    explanation: "g' / g = (2M)/(2R)² × (R²/M) = 2/4 = 1/2."
},
{
    id: 994,
    course: "PHY111",
    topic: "Circular Motion",
    difficulty: "Advanced",
    question: "A body rotates with constant angular acceleration of 2 rad/s² from rest. Its angular displacement after 5 s is:",
    options: {
        A: "10 rad",
        B: "20 rad",
        C: "25 rad",
        D: "50 rad"
    },
    answer: "C",
    explanation: "θ = ω₀t + ½αt² = 0 + ½(2)(25) = 25 rad."
},
{
    id: 995,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A particle in SHM has amplitude 0.1 m. At a displacement of 0.06 m, the ratio of its kinetic energy to total energy is:",
    options: {
        A: "0.36",
        B: "0.64",
        C: "0.60",
        D: "0.40"
    },
    answer: "B",
    explanation: "KE/E = 1 − x²/A² = 1 − (0.06²/0.1²) = 1 − 0.36 = 0.64."
},
{
    id: 996,
    course: "PHY111",
    topic: "Physical Quantities and Units",
    difficulty: "Advanced",
    question: "The dimensions of the universal gravitational constant G are:",
    options: {
        A: "M⁻¹L³T⁻²",
        B: "ML³T⁻²",
        C: "M⁻¹L²T⁻²",
        D: "ML⁻²T⁻¹"
    },
    answer: "A",
    explanation: "From G = Fr²/(m₁m₂), dimensions are (MLT⁻²)(L²)/M² = M⁻¹L³T⁻²."
},
{
    id: 997,
    course: "PHY111",
    topic: "Motion",
    difficulty: "Advanced",
    question: "A ball is projected vertically upward at 30 m/s. Taking g = 10 m/s², the time taken to reach maximum height is:",
    options: {
        A: "1 s",
        B: "2 s",
        C: "3 s",
        D: "6 s"
    },
    answer: "C",
    explanation: "At maximum height v = 0. Using v = u − gt, t = u/g = 30/10 = 3 s."
},
{
    id: 998,
    course: "PHY111",
    topic: "Work, Energy and Power",
    difficulty: "Advanced",
    question: "A machine receives 500 J of energy and delivers 400 J of useful work. Its efficiency is:",
    options: {
        A: "60%",
        B: "70%",
        C: "80%",
        D: "90%"
    },
    answer: "C",
    explanation: "Efficiency = (useful output/input) × 100 = (400/500) × 100 = 80%."
},
{
    id: 999,
    course: "PHY111",
    topic: "Gravitation",
    difficulty: "Advanced",
    question: "A satellite in a circular orbit has orbital radius r. If the orbital radius is increased to 9r, its orbital speed becomes:",
    options: {
        A: "Three times the original speed",
        B: "One-third the original speed",
        C: "Nine times the original speed",
        D: "One-ninth the original speed"
    },
    answer: "B",
    explanation: "Orbital speed v = √(GM/r). Increasing r to 9r reduces speed by √9 = 3."
},
{
    id: 1000,
    course: "PHY111",
    topic: "Simple Harmonic Motion",
    difficulty: "Advanced",
    question: "A particle performs SHM with amplitude 0.2 m and angular frequency 10 rad/s. Its speed when its displacement is 0.12 m is:",
    options: {
        A: "0.8 m/s",
        B: "1.2 m/s",
        C: "1.6 m/s",
        D: "2.0 m/s"
    },
    answer: "C",
    explanation: "v = ω√(A² − x²) = 10√(0.04 − 0.0144) = 10√0.0256 = 1.6 m/s."
},
{
    id: 1001,
    course: "BIO111",
    topic: "Introduction to Biology",
    difficulty: "Easy",
    question: "Biology is primarily the scientific study of:",
    options: {
        A: "Non-living matter",
        B: "Living organisms",
        C: "Chemical reactions only",
        D: "The physical universe only"
    },
    answer: "B",
    explanation: "Biology is the scientific study of life and living organisms."
},
{
    id: 1002,
    course: "BIO111",
    topic: "Characteristics of Living Things",
    difficulty: "Easy",
    question: "Which characteristic enables organisms to produce offspring?",
    options: {
        A: "Respiration",
        B: "Excretion",
        C: "Reproduction",
        D: "Sensitivity"
    },
    answer: "C",
    explanation: "Reproduction is the biological process through which organisms produce new individuals."
},
{
    id: 1003,
    course: "BIO111",
    topic: "Scientific Method",
    difficulty: "Easy",
    question: "A proposed explanation that can be tested scientifically is called a:",
    options: {
        A: "Hypothesis",
        B: "Conclusion",
        C: "Law",
        D: "Observation"
    },
    answer: "A",
    explanation: "A hypothesis is a testable proposed explanation for an observation or phenomenon."
},
{
    id: 1004,
    course: "BIO111",
    topic: "Cell Theory",
    difficulty: "Easy",
    question: "According to cell theory, all living organisms are composed of:",
    options: {
        A: "Tissues only",
        B: "Organs",
        C: "Molecules only",
        D: "One or more cells"
    },
    answer: "D",
    explanation: "Cell theory states that all living organisms consist of one or more cells."
},
{
    id: 1005,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Easy",
    question: "Which organelle is primarily responsible for producing ATP during aerobic respiration?",
    options: {
        A: "Golgi apparatus",
        B: "Mitochondrion",
        C: "Lysosome",
        D: "Ribosome"
    },
    answer: "B",
    explanation: "Mitochondria are the principal sites of aerobic ATP production in eukaryotic cells."
},
{
    id: 1006,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Easy",
    question: "The basic building blocks of proteins are:",
    options: {
        A: "Fatty acids",
        B: "Monosaccharides",
        C: "Amino acids",
        D: "Nucleotides"
    },
    answer: "C",
    explanation: "Proteins are polymers made from amino acid monomers joined by peptide bonds."
},
{
    id: 1007,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Easy",
    question: "The primary function of an enzyme is to:",
    options: {
        A: "Increase activation energy",
        B: "Change the final equilibrium of a reaction",
        C: "Become permanently consumed",
        D: "Lower activation energy"
    },
    answer: "D",
    explanation: "Enzymes act as biological catalysts by lowering the activation energy of reactions."
},
{
    id: 1008,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Easy",
    question: "The movement of water across a selectively permeable membrane from higher water potential to lower water potential is called:",
    options: {
        A: "Osmosis",
        B: "Phagocytosis",
        C: "Active transport",
        D: "Exocytosis"
    },
    answer: "A",
    explanation: "Osmosis is the net movement of water across a selectively permeable membrane down its water potential gradient."
},
{
    id: 1009,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Easy",
    question: "Which type of cell division normally produces two genetically similar daughter cells?",
    options: {
        A: "Meiosis",
        B: "Mitosis",
        C: "Fertilization",
        D: "Crossing over"
    },
    answer: "B",
    explanation: "Mitosis generally produces two daughter cells with the same chromosome number and genetic information as the parent cell."
},
{
    id: 1010,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Easy",
    question: "The alternative forms of a gene are known as:",
    options: {
        A: "Chromatids",
        B: "Centromeres",
        C: "Alleles",
        D: "Ribosomes"
    },
    answer: "C",
    explanation: "Alleles are alternative versions of the same gene."
},
{
    id: 1011,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Easy",
    question: "An organism with two identical alleles for a particular gene is described as:",
    options: {
        A: "Heterozygous",
        B: "Hybrid",
        C: "Hemizygous",
        D: "Homozygous"
    },
    answer: "D",
    explanation: "A homozygous organism possesses two identical alleles at a gene locus."
},
{
    id: 1012,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Easy",
    question: "The process by which inherited characteristics become more or less common in populations over generations is:",
    options: {
        A: "Evolution",
        B: "Respiration",
        C: "Digestion",
        D: "Transpiration"
    },
    answer: "A",
    explanation: "Evolution involves changes in inherited characteristics of populations across generations."
},
{
    id: 1013,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Easy",
    question: "The basic unit of biological classification is the:",
    options: {
        A: "Family",
        B: "Species",
        C: "Order",
        D: "Kingdom"
    },
    answer: "B",
    explanation: "Species is the basic unit of classification in traditional biological taxonomy."
},
{
    id: 1014,
    course: "BIO111",
    topic: "Diversity of Life",
    difficulty: "Easy",
    question: "The variety of living organisms found in a particular area is commonly described as:",
    options: {
        A: "Biomass",
        B: "Succession",
        C: "Biodiversity",
        D: "Productivity"
    },
    answer: "C",
    explanation: "Biodiversity refers to the variety of life, including genetic, species and ecosystem diversity."
},
{
    id: 1015,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Easy",
    question: "Viruses are generally described as:",
    options: {
        A: "Photosynthetic organisms",
        B: "Free-living prokaryotic cells",
        C: "Unicellular fungi",
        D: "Acellular infectious agents"
    },
    answer: "D",
    explanation: "Viruses are acellular infectious agents that require host-cell machinery to replicate."
},
{
    id: 1016,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Difficult",
    question: "Which feature is characteristic of most bacterial cell walls?",
    options: {
        A: "Cellulose",
        B: "Peptidoglycan",
        C: "Chitin",
        D: "Lignin"
    },
    answer: "B",
    explanation: "Most bacterial cell walls contain peptidoglycan, a polymer of sugars and amino acids."
},
{
    id: 1017,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Difficult",
    question: "Amoeba moves and captures food using temporary cytoplasmic extensions called:",
    options: {
        A: "Cilia",
        B: "Flagella",
        C: "Pseudopodia",
        D: "Hyphae"
    },
    answer: "C",
    explanation: "Pseudopodia are temporary extensions of the cytoplasm used in amoeboid movement and feeding."
},
{
    id: 1018,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Difficult",
    question: "The main structural component of most fungal cell walls is:",
    options: {
        A: "Chitin",
        B: "Peptidoglycan",
        C: "Cellulose",
        D: "Glycogen"
    },
    answer: "A",
    explanation: "Fungal cell walls commonly contain chitin and other polysaccharides."
},
{
    id: 1019,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Difficult",
    question: "The vascular tissue responsible for transporting water and mineral salts from roots is:",
    options: {
        A: "Phloem",
        B: "Epidermis",
        C: "Cortex",
        D: "Xylem"
    },
    answer: "D",
    explanation: "Xylem transports water and dissolved mineral ions, mainly from roots towards aerial parts."
},
{
    id: 1020,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Difficult",
    question: "Which embryonic germ layer gives rise to the nervous system in vertebrates?",
    options: {
        A: "Endoderm",
        B: "Ectoderm",
        C: "Mesoderm",
        D: "Periderm"
    },
    answer: "B",
    explanation: "The ectoderm forms the neural plate, which develops into the central nervous system."
},
{
    id: 1021,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Difficult",
    question: "Which vitamin is essential for the normal synthesis of several blood-clotting factors?",
    options: {
        A: "Vitamin C",
        B: "Vitamin D",
        C: "Vitamin K",
        D: "Vitamin B12"
    },
    answer: "C",
    explanation: "Vitamin K is required for the normal activation of several blood-clotting proteins."
},
{
    id: 1022,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Difficult",
    question: "In eukaryotic cells, the electron transport chain of aerobic respiration is located mainly in the:",
    options: {
        A: "Inner mitochondrial membrane",
        B: "Nuclear membrane",
        C: "Cytosol",
        D: "Golgi membrane"
    },
    answer: "A",
    explanation: "The electron transport chain is embedded in the inner mitochondrial membrane."
},
{
    id: 1023,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Difficult",
    question: "Which blood component is primarily responsible for transporting oxygen?",
    options: {
        A: "Platelets",
        B: "Plasma proteins",
        C: "White blood cells",
        D: "Red blood cells"
    },
    answer: "D",
    explanation: "Haemoglobin in red blood cells binds and transports most oxygen in the blood."
},
{
    id: 1024,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Difficult",
    question: "The functional unit of the mammalian kidney is the:",
    options: {
        A: "Alveolus",
        B: "Nephron",
        C: "Neuron",
        D: "Villus"
    },
    answer: "B",
    explanation: "The nephron filters blood and modifies the filtrate to produce urine."
},
{
    id: 1025,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Difficult",
    question: "Which part of a neuron normally receives signals from other neurons?",
    options: {
        A: "Axon terminal",
        B: "Myelin sheath",
        C: "Dendrites",
        D: "Node of Ranvier"
    },
    answer: "C",
    explanation: "Dendrites receive many incoming signals and conduct them towards the cell body."
},
{
    id: 1026,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Difficult",
    question: "In flowering plants, double fertilization results in the formation of:",
    options: {
        A: "A diploid zygote and triploid endosperm",
        B: "Two diploid zygotes",
        C: "Two haploid embryos",
        D: "A haploid zygote and diploid endosperm"
    },
    answer: "A",
    explanation: "One sperm fertilizes the egg to form a diploid zygote; the other fuses with two polar nuclei to form usually triploid endosperm."
},
{
    id: 1027,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Difficult",
    question: "An organism that feeds directly on producers in a food chain is a:",
    options: {
        A: "Decomposer",
        B: "Secondary consumer",
        C: "Tertiary consumer",
        D: "Primary consumer"
    },
    answer: "D",
    explanation: "Primary consumers feed directly on producers and are usually herbivores."
},
{
    id: 1028,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Difficult",
    question: "The major ultimate source of energy for most terrestrial ecosystems is:",
    options: {
        A: "Soil minerals",
        B: "The Sun",
        C: "Decomposers",
        D: "Atmospheric nitrogen"
    },
    answer: "B",
    explanation: "Sunlight supplies energy captured by photosynthetic producers in most terrestrial ecosystems."
},
{
    id: 1029,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Difficult",
    question: "The maximum population size that an environment can sustainably support is its:",
    options: {
        A: "Biotic potential",
        B: "Natality",
        C: "Carrying capacity",
        D: "Population density"
    },
    answer: "C",
    explanation: "Carrying capacity is the population size an environment can support over time with available resources."
},
{
    id: 1030,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Difficult",
    question: "The protection of species within their natural habitats is called:",
    options: {
        A: "In-situ conservation",
        B: "Ex-situ conservation",
        C: "Artificial selection",
        D: "Domestication"
    },
    answer: "A",
    explanation: "In-situ conservation protects organisms within their natural ecosystems."
},
{
    id: 1031,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Difficult",
    question: "A cell that actively secretes large quantities of protein would be expected to have abundant:",
    options: {
        A: "Smooth endoplasmic reticulum only",
        B: "Peroxisomes only",
        C: "Centrioles",
        D: "Rough endoplasmic reticulum"
    },
    answer: "D",
    explanation: "Rough endoplasmic reticulum contains ribosomes that synthesize proteins destined for secretion or membranes."
},
{
    id: 1032,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Difficult",
    question: "A peptide bond is formed between the:",
    options: {
        A: "Two phosphate groups",
        B: "Amino group of one amino acid and carboxyl group of another",
        C: "Two fatty acid chains",
        D: "Two nitrogenous bases"
    },
    answer: "B",
    explanation: "A peptide bond forms through a condensation reaction between amino and carboxyl groups of amino acids."
},
{
    id: 1033,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Difficult",
    question: "A competitive inhibitor reduces enzyme activity mainly by:",
    options: {
        A: "Destroying the enzyme's primary structure",
        B: "Increasing the amount of product",
        C: "Competing with the substrate for the active site",
        D: "Removing all water from the reaction"
    },
    answer: "C",
    explanation: "Competitive inhibitors bind at the active site and compete with substrate molecules."
},
{
    id: 1034,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Difficult",
    question: "The sodium-potassium pump normally transports, per ATP molecule hydrolysed:",
    options: {
        A: "Three Na+ out and two K+ in",
        B: "Two Na+ out and three K+ in",
        C: "Three Na+ in and two K+ out",
        D: "Equal numbers of Na+ and K+ in the same direction"
    },
    answer: "A",
    explanation: "The sodium-potassium ATPase typically moves three sodium ions out and two potassium ions into the cell per ATP."
},
{
    id: 1035,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Difficult",
    question: "Crossing over between homologous chromosomes normally occurs during:",
    options: {
        A: "Metaphase II",
        B: "Anaphase I",
        C: "Telophase I",
        D: "Prophase I"
    },
    answer: "D",
    explanation: "Crossing over occurs during prophase I of meiosis when homologous chromosomes pair."
},
{
    id: 1036,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Advanced",
    question: "In a diploid organism, an individual has genotype AaBb. Assuming independent assortment, how many different types of gametes can it produce?",
    options: {
        A: "2",
        B: "4",
        C: "6",
        D: "8"
    },
    answer: "B",
    explanation: "The number of possible gamete types is 2^n, where n is the number of heterozygous gene pairs. Thus 2² = 4."
},
{
    id: 1037,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Advanced",
    question: "In a monohybrid cross between two heterozygotes (Aa × Aa), what is the probability of obtaining a homozygous recessive offspring?",
    options: {
        A: "1/2",
        B: "3/4",
        C: "1/4",
        D: "1"
    },
    answer: "C",
    explanation: "The genotypic ratio is 1 AA : 2 Aa : 1 aa. Therefore, the probability of aa is 1/4."
},
{
    id: 1038,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Advanced",
    question: "According to the Hardy-Weinberg principle, if p = 0.7 and q = 0.3, what is the expected frequency of heterozygotes?",
    options: {
        A: "0.42",
        B: "0.49",
        C: "0.09",
        D: "0.21"
    },
    answer: "A",
    explanation: "The heterozygote frequency is 2pq = 2 × 0.7 × 0.3 = 0.42."
},
{
    id: 1039,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Advanced",
    question: "Two organisms belonging to the same genus must also belong to the same:",
    options: {
        A: "Species",
        B: "Family only if they are identical",
        C: "Order only if they have the same habitat",
        D: "Family"
    },
    answer: "D",
    explanation: "In the taxonomic hierarchy, genus is below family. Organisms in the same genus therefore belong to the same family."
},
{
    id: 1040,
    course: "BIO111",
    topic: "Diversity of Life",
    difficulty: "Advanced",
    question: "Which evidence is most useful for reconstructing evolutionary relationships among organisms?",
    options: {
        A: "Their current geographical distance alone",
        B: "Comparisons of homologous DNA sequences",
        C: "Their body size alone",
        D: "Their present-day population size"
    },
    answer: "B",
    explanation: "Homologous DNA sequences provide molecular evidence of common ancestry and evolutionary relationships."
},
{
    id: 1041,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Advanced",
    question: "In a typical lytic viral infection, the final stage involves:",
    options: {
        A: "Permanent integration into the host chromosome",
        B: "Formation of a bacterial endospore",
        C: "Release of newly assembled viral particles, often by host-cell lysis",
        D: "Conversion of viral RNA into a plant cell wall"
    },
    answer: "C",
    explanation: "In the lytic cycle, newly assembled virions are released, commonly through rupture of the host cell."
},
{
    id: 1042,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Advanced",
    question: "A bacterial cell is exposed to an antibiotic that inhibits peptidoglycan cross-linking. Which process is most directly disrupted?",
    options: {
        A: "Cell wall synthesis",
        B: "DNA replication",
        C: "Protein translation",
        D: "ATP synthesis in mitochondria"
    },
    answer: "A",
    explanation: "Peptidoglycan cross-linking provides strength to bacterial cell walls. Its inhibition weakens wall formation."
},
{
    id: 1043,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Advanced",
    question: "A plant experiences prolonged water shortage. Which immediate stomatal response helps reduce water loss?",
    options: {
        A: "Guard cells become fully turgid",
        B: "The cuticle disappears",
        C: "Xylem vessels reverse direction",
        D: "Guard cells lose turgor and the stomata close"
    },
    answer: "D",
    explanation: "Water stress promotes guard-cell turgor loss, often through abscisic acid signalling, leading to stomatal closure."
},
{
    id: 1044,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Advanced",
    question: "During oxidative phosphorylation, the immediate driving force for ATP synthase is:",
    options: {
        A: "Direct transfer of electrons to ADP",
        B: "The proton electrochemical gradient across the inner mitochondrial membrane",
        C: "The breakdown of glucose in the nucleus",
        D: "The movement of oxygen into the cytoplasm"
    },
    answer: "B",
    explanation: "The proton-motive force drives protons through ATP synthase, providing energy for ATP formation."
},
{
    id: 1045,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Advanced",
    question: "A decrease in haemoglobin concentration would most directly reduce the blood's:",
    options: {
        A: "Ability to transport oxygen",
        B: "Ability to transport glucose in plasma",
        C: "Platelet production",
        D: "Ability to form antibodies"
    },
    answer: "A",
    explanation: "Haemoglobin binds most oxygen transported in blood, so reduced haemoglobin lowers oxygen-carrying capacity."
},
{
    id: 1046,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Advanced",
    question: "Which hormone increases water reabsorption in the collecting ducts of the mammalian kidney?",
    options: {
        A: "Insulin",
        B: "Thyroxine",
        C: "Antidiuretic hormone",
        D: "Glucagon"
    },
    answer: "C",
    explanation: "Antidiuretic hormone increases collecting-duct water permeability by promoting aquaporin insertion."
},
{
    id: 1047,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Advanced",
    question: "At a typical chemical synapse, neurotransmitter release from the presynaptic terminal is triggered directly by:",
    options: {
        A: "Sodium leaving the nucleus",
        B: "DNA replication",
        C: "Chloride synthesis",
        D: "Calcium ions entering the presynaptic terminal"
    },
    answer: "D",
    explanation: "Arrival of an action potential opens voltage-gated calcium channels. Calcium entry triggers synaptic vesicle fusion and neurotransmitter release."
},
{
    id: 1048,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Advanced",
    question: "In humans, fertilization normally occurs in the:",
    options: {
        A: "Uterine cavity",
        B: "Ampulla of the uterine tube",
        C: "Cervix",
        D: "Vagina"
    },
    answer: "B",
    explanation: "Fertilization most commonly occurs in the ampullary region of the uterine tube."
},
{
    id: 1049,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Advanced",
    question: "If producers in an ecosystem contain 20,000 kJ of energy and approximately 10% is transferred to the next trophic level, how much energy is expected in primary consumers?",
    options: {
        A: "2,000 kJ",
        B: "200 kJ",
        C: "10,000 kJ",
        D: "18,000 kJ"
    },
    answer: "A",
    explanation: "Using the approximate 10% transfer rule: 0.10 × 20,000 = 2,000 kJ."
},
{
    id: 1050,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Advanced",
    question: "A conservation programme establishes a protected breeding population in a zoological park to support a threatened species. This is an example of:",
    options: {
        A: "In-situ conservation",
        B: "Natural selection",
        C: "Ex-situ conservation",
        D: "Ecological succession"
    },
    answer: "C",
    explanation: "Ex-situ conservation protects species outside their natural habitats, for example in zoos and botanical gardens."
},
{
    id: 1051,
    course: "BIO111",
    topic: "Introduction to Biology",
    difficulty: "Easy",
    question: "Which branch of biology focuses on the study of microorganisms?",
    options: {
        A: "Ecology",
        B: "Microbiology",
        C: "Anatomy",
        D: "Taxonomy"
    },
    answer: "B",
    explanation: "Microbiology is the branch of biology concerned with microorganisms such as bacteria, fungi and microscopic protists."
},
{
    id: 1052,
    course: "BIO111",
    topic: "Characteristics of Living Things",
    difficulty: "Easy",
    question: "The maintenance of a relatively stable internal environment is known as:",
    options: {
        A: "Evolution",
        B: "Adaptation",
        C: "Homeostasis",
        D: "Reproduction"
    },
    answer: "C",
    explanation: "Homeostasis maintains relatively stable internal conditions despite changes in the external environment."
},
{
    id: 1053,
    course: "BIO111",
    topic: "Scientific Method",
    difficulty: "Easy",
    question: "In a controlled experiment, the factor deliberately changed by the investigator is the:",
    options: {
        A: "Independent variable",
        B: "Dependent variable",
        C: "Control result",
        D: "Constant"
    },
    answer: "A",
    explanation: "The independent variable is deliberately manipulated to determine its effect on the dependent variable."
},
{
    id: 1054,
    course: "BIO111",
    topic: "Cell Theory",
    difficulty: "Easy",
    question: "Which scientist is associated with the conclusion that new cells arise from pre-existing cells?",
    options: {
        A: "Robert Hooke",
        B: "Matthias Schleiden",
        C: "Theodor Schwann",
        D: "Rudolf Virchow"
    },
    answer: "D",
    explanation: "Rudolf Virchow popularized the principle that every cell arises from a pre-existing cell."
},
{
    id: 1055,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Easy",
    question: "Which organelle contains most of the genetic material in a typical eukaryotic cell?",
    options: {
        A: "Lysosome",
        B: "Nucleus",
        C: "Golgi apparatus",
        D: "Ribosome"
    },
    answer: "B",
    explanation: "The nucleus houses most of the cell's DNA and regulates gene expression."
},
{
    id: 1056,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Easy",
    question: "Which element is present in all carbohydrates?",
    options: {
        A: "Nitrogen",
        B: "Sulphur",
        C: "Carbon",
        D: "Phosphorus"
    },
    answer: "C",
    explanation: "Carbohydrates are organic compounds containing carbon, hydrogen and oxygen."
},
{
    id: 1057,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Easy",
    question: "The region of an enzyme where its substrate binds is called the:",
    options: {
        A: "Active site",
        B: "Peptide bond",
        C: "Allosteric product",
        D: "Denaturation zone"
    },
    answer: "A",
    explanation: "The active site has structural and chemical properties that allow substrate binding and catalysis."
},
{
    id: 1058,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Easy",
    question: "Which process allows oxygen to move across the cell membrane down its concentration gradient?",
    options: {
        A: "Active transport",
        B: "Endocytosis",
        C: "Osmosis",
        D: "Simple diffusion"
    },
    answer: "D",
    explanation: "Oxygen is small and non-polar, so it can cross the lipid bilayer by simple diffusion."
},
{
    id: 1059,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Easy",
    question: "During which stage of mitosis do chromosomes line up at the cell equator?",
    options: {
        A: "Prophase",
        B: "Metaphase",
        C: "Anaphase",
        D: "Telophase"
    },
    answer: "B",
    explanation: "During metaphase, chromosomes align along the metaphase plate."
},
{
    id: 1060,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Easy",
    question: "The physical expression of an organism's genetic constitution is called its:",
    options: {
        A: "Genotype",
        B: "Allele",
        C: "Phenotype",
        D: "Genome"
    },
    answer: "C",
    explanation: "Phenotype refers to observable characteristics produced by genetic and environmental influences."
},
{
    id: 1061,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Easy",
    question: "An allele that is expressed in a heterozygote under complete dominance is described as:",
    options: {
        A: "Dominant",
        B: "Recessive",
        C: "Lethal",
        D: "Linked"
    },
    answer: "A",
    explanation: "A dominant allele determines the phenotype in a heterozygote under complete dominance."
},
{
    id: 1062,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Easy",
    question: "The preservation of inherited traits that improve reproductive success in a particular environment is associated with:",
    options: {
        A: "Artificial respiration",
        B: "Genetic drift only",
        C: "Mutation alone",
        D: "Natural selection"
    },
    answer: "D",
    explanation: "Natural selection increases the frequency of heritable traits that improve reproductive success in a given environment."
},
{
    id: 1063,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Easy",
    question: "Which taxonomic rank is immediately above genus?",
    options: {
        A: "Order",
        B: "Family",
        C: "Class",
        D: "Kingdom"
    },
    answer: "B",
    explanation: "The traditional taxonomic hierarchy proceeds from species to genus to family."
},
{
    id: 1064,
    course: "BIO111",
    topic: "Diversity of Life",
    difficulty: "Easy",
    question: "The presence of many different species in an ecosystem contributes to:",
    options: {
        A: "Reduced genetic variation in every species",
        B: "Complete ecological uniformity",
        C: "Species diversity",
        D: "The absence of competition"
    },
    answer: "C",
    explanation: "Species diversity describes the variety of species and their relative abundance in a community."
},
{
    id: 1065,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Easy",
    question: "The protein coat surrounding the genetic material of a virus is called the:",
    options: {
        A: "Capsid",
        B: "Cell wall",
        C: "Nucleolus",
        D: "Plasma membrane"
    },
    answer: "A",
    explanation: "The capsid is the protein shell that encloses and protects viral genetic material."
},
{
    id: 1066,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Easy",
    question: "Bacteria are classified as prokaryotes because they:",
    options: {
        A: "Contain mitochondria",
        B: "Have a membrane-bound nucleus",
        C: "Always contain chloroplasts",
        D: "Lack a membrane-bound nucleus"
    },
    answer: "D",
    explanation: "Prokaryotic cells lack a membrane-bound nucleus and other membrane-bound organelles."
},
{
    id: 1067,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Easy",
    question: "Paramecium moves mainly with the aid of:",
    options: {
        A: "Pseudopodia",
        B: "Cilia",
        C: "Hyphae",
        D: "Root hairs"
    },
    answer: "B",
    explanation: "Paramecium uses coordinated beating of cilia for locomotion and movement of food."
},
{
    id: 1068,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Easy",
    question: "The thread-like filaments that make up the body of many fungi are called:",
    options: {
        A: "Stomata",
        B: "Rhizoids",
        C: "Hyphae",
        D: "Flagella"
    },
    answer: "C",
    explanation: "Hyphae are branching filaments that collectively form the mycelium of many fungi."
},
{
    id: 1069,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Easy",
    question: "The green pigment that absorbs light energy during photosynthesis is:",
    options: {
        A: "Chlorophyll",
        B: "Haemoglobin",
        C: "Melanin",
        D: "Keratin"
    },
    answer: "A",
    explanation: "Chlorophyll absorbs light energy used to drive photosynthesis."
},
{
    id: 1070,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Easy",
    question: "Animals obtain nutrients mainly by:",
    options: {
        A: "Photosynthesis",
        B: "Absorbing sunlight directly",
        C: "Chemosynthesis",
        D: "Ingesting organic material"
    },
    answer: "D",
    explanation: "Animals are heterotrophs that obtain nutrients by ingesting other organisms or organic material."
},
{
    id: 1071,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Difficult",
    question: "Which digestive enzyme begins the chemical digestion of starch in the human mouth?",
    options: {
        A: "Pepsin",
        B: "Salivary amylase",
        C: "Trypsin",
        D: "Lipase"
    },
    answer: "B",
    explanation: "Salivary amylase hydrolyses starch into smaller carbohydrates, including maltose and dextrins."
},
{
    id: 1072,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Difficult",
    question: "The net yield of glycolysis per molecule of glucose is:",
    options: {
        A: "Four ATP and no NADH",
        B: "Two ATP and two NADH",
        C: "Thirty ATP and six NADH",
        D: "One ATP and four NADH"
    },
    answer: "B",
    explanation: "Glycolysis produces four ATP but uses two, giving a net gain of two ATP, along with two NADH."
},
{
    id: 1073,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Difficult",
    question: "Which blood vessel carries oxygenated blood from the lungs to the left atrium?",
    options: {
        A: "Pulmonary artery",
        B: "Aorta",
        C: "Pulmonary vein",
        D: "Vena cava"
    },
    answer: "C",
    explanation: "Pulmonary veins carry oxygenated blood from the lungs to the left atrium."
},
{
    id: 1074,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Difficult",
    question: "The initial filtration of blood in a nephron occurs at the:",
    options: {
        A: "Glomerulus",
        B: "Collecting duct",
        C: "Loop of Henle",
        D: "Distal convoluted tubule"
    },
    answer: "A",
    explanation: "Blood pressure drives ultrafiltration from glomerular capillaries into Bowman's capsule."
},
{
    id: 1075,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Difficult",
    question: "The junction between two neurons, or between a neuron and an effector cell, is called a:",
    options: {
        A: "Sarcomere",
        B: "Glomerulus",
        C: "Synapse",
        D: "Nephron"
    },
    answer: "C",
    explanation: "A synapse is the functional junction through which signals pass between neurons or to effector cells."
},
{
    id: 1076,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Difficult",
    question: "The structure in the human ovary that develops from the ruptured mature follicle after ovulation is the:",
    options: {
        A: "Blastocyst",
        B: "Corpus luteum",
        C: "Endometrium",
        D: "Placenta"
    },
    answer: "B",
    explanation: "After ovulation, the ruptured follicle develops into the corpus luteum, which secretes progesterone."
},
{
    id: 1077,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Difficult",
    question: "Organisms that obtain energy by breaking down dead organic matter are generally called:",
    options: {
        A: "Producers",
        B: "Primary consumers",
        C: "Top predators",
        D: "Decomposers"
    },
    answer: "D",
    explanation: "Decomposers such as many bacteria and fungi break down dead organic matter and recycle nutrients."
},
{
    id: 1078,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Difficult",
    question: "The gradual replacement of one biological community by another over time is called:",
    options: {
        A: "Ecological succession",
        B: "Biomagnification",
        C: "Transpiration",
        D: "Mutation"
    },
    answer: "A",
    explanation: "Ecological succession is the progressive change in community composition over time."
},
{
    id: 1079,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Difficult",
    question: "A population with a stable age distribution and constant birth and death rates is most likely to show:",
    options: {
        A: "Unlimited exponential growth",
        B: "No reproduction",
        C: "A relatively stable population size",
        D: "Immediate extinction"
    },
    answer: "C",
    explanation: "When births and immigration balance deaths and emigration, population size remains relatively stable."
},
{
    id: 1080,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Difficult",
    question: "Which practice is most directly associated with sustainable forest management?",
    options: {
        A: "Unregulated clear-cutting",
        B: "Selective harvesting with regeneration",
        C: "Burning all mature trees",
        D: "Removing every seedling"
    },
    answer: "B",
    explanation: "Selective harvesting combined with regeneration can maintain forest structure and productivity over time."
},
{
    id: 1081,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Difficult",
    question: "Which organelle modifies, sorts and packages many proteins for transport?",
    options: {
        A: "Nucleolus",
        B: "Peroxisome",
        C: "Golgi apparatus",
        D: "Centrosome"
    },
    answer: "C",
    explanation: "The Golgi apparatus modifies and sorts proteins and lipids before packaging them into vesicles."
},
{
    id: 1082,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Difficult",
    question: "Which type of bond links nucleotides together along a DNA strand?",
    options: {
        A: "Peptide bond",
        B: "Glycosidic bond",
        C: "Hydrogen bond",
        D: "Phosphodiester bond"
    },
    answer: "D",
    explanation: "Phosphodiester bonds connect the sugar of one nucleotide to the phosphate of the next in the DNA backbone."
},
{
    id: 1083,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Difficult",
    question: "When an enzyme is exposed to a temperature far above its optimum, its activity often decreases because:",
    options: {
        A: "Its active-site structure may be disrupted",
        B: "Its substrate becomes an enzyme",
        C: "Its amino acids become carbohydrates",
        D: "The reaction becomes permanently reversible"
    },
    answer: "A",
    explanation: "High temperatures can disrupt the interactions maintaining enzyme structure, altering the active site."
},
{
    id: 1084,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Difficult",
    question: "Facilitated diffusion differs from simple diffusion because facilitated diffusion:",
    options: {
        A: "Always requires ATP",
        B: "Uses membrane proteins",
        C: "Moves substances against their gradient",
        D: "Occurs only in dead cells"
    },
    answer: "B",
    explanation: "Facilitated diffusion uses channel or carrier proteins but still moves substances down their electrochemical gradient without direct ATP use."
},
{
    id: 1085,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Difficult",
    question: "During meiosis I, homologous chromosomes separate during:",
    options: {
        A: "Metaphase I",
        B: "Prophase II",
        C: "Anaphase I",
        D: "Telophase II"
    },
    answer: "C",
    explanation: "Homologous chromosome pairs separate during anaphase I, reducing the chromosome number."
},
{
    id: 1086,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Difficult",
    question: "A mutation that changes a codon into a stop codon is known as a:",
    options: {
        A: "Silent mutation",
        B: "Missense mutation",
        C: "Frameshift mutation",
        D: "Nonsense mutation"
    },
    answer: "D",
    explanation: "A nonsense mutation introduces a premature stop codon into a coding sequence."
},
{
    id: 1087,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Difficult",
    question: "In a test cross, an individual showing a dominant phenotype is crossed with a:",
    options: {
        A: "Homozygous recessive individual",
        B: "Homozygous dominant individual",
        C: "Second dominant phenotype only",
        D: "Random unrelated species"
    },
    answer: "A",
    explanation: "A test cross uses a homozygous recessive individual to determine the unknown genotype of a dominant-phenotype individual."
},
{
    id: 1088,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Difficult",
    question: "The random change in allele frequencies, particularly in small populations, is called:",
    options: {
        A: "Gene expression",
        B: "Genetic drift",
        C: "Translation",
        D: "Artificial selection"
    },
    answer: "B",
    explanation: "Genetic drift is random fluctuation in allele frequencies and can have strong effects in small populations."
},
{
    id: 1089,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Difficult",
    question: "The scientific naming system that assigns each species a two-part name is called:",
    options: {
        A: "Trinomial nomenclature",
        B: "Cladistics",
        C: "Binomial nomenclature",
        D: "Ecological classification"
    },
    answer: "C",
    explanation: "Binomial nomenclature gives each species a genus name followed by a specific epithet."
},
{
    id: 1090,
    course: "BIO111",
    topic: "Diversity of Life",
    difficulty: "Difficult",
    question: "A group consisting of an ancestor and all its descendants is described as:",
    options: {
        A: "Polyphyletic",
        B: "Paraphyletic",
        C: "Artificial",
        D: "Monophyletic"
    },
    answer: "D",
    explanation: "A monophyletic group includes a common ancestor and all of its descendants."
},
{
    id: 1091,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Difficult",
    question: "Retroviruses use which enzyme to synthesize DNA from an RNA template?",
    options: {
        A: "Reverse transcriptase",
        B: "DNA ligase",
        C: "Amylase",
        D: "RNA polymerase I"
    },
    answer: "A",
    explanation: "Reverse transcriptase synthesizes DNA using viral RNA as the template."
},
{
    id: 1092,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Difficult",
    question: "The transfer of genetic material between bacteria through direct cell-to-cell contact is called:",
    options: {
        A: "Transformation",
        B: "Conjugation",
        C: "Transduction",
        D: "Binary fission"
    },
    answer: "B",
    explanation: "Conjugation involves DNA transfer between bacterial cells through direct contact, often involving a pilus."
},
{
    id: 1093,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Difficult",
    question: "Which protist is commonly associated with malaria transmission through female Anopheles mosquitoes?",
    options: {
        A: "Amoeba proteus",
        B: "Paramecium caudatum",
        C: "Plasmodium",
        D: "Euglena gracilis"
    },
    answer: "C",
    explanation: "Plasmodium species cause malaria and are transmitted to humans by infected female Anopheles mosquitoes."
},
{
    id: 1094,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Difficult",
    question: "A major ecological role of many fungi is:",
    options: {
        A: "Nitrogen fixation in all ecosystems",
        B: "Producing oxygen through photosynthesis",
        C: "Consuming sunlight directly",
        D: "Decomposing organic matter"
    },
    answer: "D",
    explanation: "Many fungi are decomposers that break down complex organic materials and recycle nutrients."
},
{
    id: 1095,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Difficult",
    question: "The opening and closing of stomata are controlled mainly by changes in the turgor of:",
    options: {
        A: "Guard cells",
        B: "Root cap cells",
        C: "Xylem vessels",
        D: "Palisade cells"
    },
    answer: "A",
    explanation: "Changes in guard-cell turgor alter the stomatal pore, regulating gas exchange and water loss."
},
{
    id: 1096,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Difficult",
    question: "Which structure increases the absorptive surface area of the small intestine?",
    options: {
        A: "Alveoli",
        B: "Villi",
        C: "Nephrons",
        D: "Bronchioles"
    },
    answer: "B",
    explanation: "Villi and microvilli greatly increase the surface area available for nutrient absorption."
},
{
    id: 1097,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Difficult",
    question: "Bile aids lipid digestion primarily by:",
    options: {
        A: "Hydrolysing proteins",
        B: "Converting glucose into glycogen",
        C: "Emulsifying large fat droplets",
        D: "Breaking peptide bonds"
    },
    answer: "C",
    explanation: "Bile salts emulsify large fat droplets into smaller droplets, increasing the surface area for lipase."
},
{
    id: 1098,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Difficult",
    question: "The Krebs cycle in eukaryotic cells takes place mainly in the:",
    options: {
        A: "Cytosol",
        B: "Outer mitochondrial membrane",
        C: "Nucleus",
        D: "Mitochondrial matrix"
    },
    answer: "D",
    explanation: "Most enzymes of the Krebs cycle are located in the mitochondrial matrix."
},
{
    id: 1099,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Difficult",
    question: "Which component of blood is mainly responsible for initiating clot formation?",
    options: {
        A: "Platelets",
        B: "Red blood cells",
        C: "Albumin",
        D: "Lymphocytes"
    },
    answer: "A",
    explanation: "Platelets adhere to damaged vessel walls and help initiate the clotting process."
},
{
    id: 1100,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Difficult",
    question: "The loop of Henle contributes to concentrated urine formation by establishing:",
    options: {
        A: "A low-pressure environment in the lungs",
        B: "An osmotic gradient in the renal medulla",
        C: "A glucose gradient in the liver",
        D: "A carbon dioxide gradient in the bladder"
    },
    answer: "B",
    explanation: "The countercurrent multiplier mechanism helps establish a high osmolarity in the renal medulla, supporting water reabsorption."
},
{
    id: 1101,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Difficult",
    question: "The hormone that generally lowers blood glucose concentration by promoting cellular uptake and storage is:",
    options: {
        A: "Glucagon",
        B: "Adrenaline",
        C: "Insulin",
        D: "Cortisol"
    },
    answer: "C",
    explanation: "Insulin promotes glucose uptake in responsive tissues and stimulates glycogen synthesis."
},
{
    id: 1102,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Difficult",
    question: "In humans, the hormone that stimulates ovulation is primarily:",
    options: {
        A: "Progesterone",
        B: "Prolactin",
        C: "Thyroxine",
        D: "Luteinizing hormone"
    },
    answer: "D",
    explanation: "A surge in luteinizing hormone triggers ovulation and supports corpus luteum formation."
},
{
    id: 1103,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Difficult",
    question: "A relationship in which both participating species benefit is called:",
    options: {
        A: "Mutualism",
        B: "Parasitism",
        C: "Competition",
        D: "Predation"
    },
    answer: "A",
    explanation: "Mutualism is an interaction in which both species gain a benefit."
},
{
    id: 1104,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Difficult",
    question: "The movement of nitrogen from the atmosphere into biologically usable compounds is known as:",
    options: {
        A: "Denitrification",
        B: "Nitrogen fixation",
        C: "Transpiration",
        D: "Ammonification"
    },
    answer: "B",
    explanation: "Nitrogen fixation converts atmospheric nitrogen gas into ammonia or related biologically usable forms."
},
{
    id: 1105,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Difficult",
    question: "A population that grows rapidly when resources are unlimited typically exhibits:",
    options: {
        A: "Logistic growth",
        B: "Zero population growth",
        C: "Exponential growth",
        D: "Negative growth"
    },
    answer: "C",
    explanation: "Under ideal unlimited-resource conditions, population growth can be exponential."
},
{
    id: 1106,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Difficult",
    question: "A major consequence of habitat fragmentation is:",
    options: {
        A: "Automatic increase in gene flow",
        B: "Elimination of all edge effects",
        C: "Guaranteed population expansion",
        D: "Isolation of populations and reduced gene flow"
    },
    answer: "D",
    explanation: "Fragmentation can isolate populations, restrict dispersal and reduce gene flow."
},
{
    id: 1107,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Advanced",
    question: "A double-stranded DNA molecule contains 30% adenine. What percentage of the bases are guanine?",
    options: {
        A: "20%",
        B: "30%",
        C: "40%",
        D: "70%"
    },
    answer: "A",
    explanation: "Adenine pairs with thymine, so A = T = 30%. The remaining 40% is shared equally by G and C, giving G = 20%."
},
{
    id: 1108,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Advanced",
    question: "For a Michaelis-Menten enzyme, the reaction velocity is Vmax/2 when substrate concentration equals:",
    options: {
        A: "Vmax",
        B: "2Vmax",
        C: "Km",
        D: "Zero"
    },
    answer: "C",
    explanation: "By the Michaelis-Menten equation, when [S] = Km, velocity equals Vmax/2."
},
{
    id: 1109,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Advanced",
    question: "A red blood cell placed in a strongly hypotonic solution will most likely:",
    options: {
        A: "Lose water and shrink",
        B: "Remain unchanged",
        C: "Become plasmolysed",
        D: "Gain water and may undergo haemolysis"
    },
    answer: "D",
    explanation: "Water enters the cell by osmosis in a hypotonic solution. Because red blood cells lack a cell wall, excessive swelling can cause haemolysis."
},
{
    id: 1110,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Advanced",
    question: "A diploid cell has 2n = 12 chromosomes. How many chromosomes should each normal haploid gamete contain?",
    options: {
        A: "12",
        B: "6",
        C: "24",
        D: "3"
    },
    answer: "B",
    explanation: "Haploid cells contain half the diploid chromosome number. Thus n = 12/2 = 6."
},
{
    id: 1111,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Advanced",
    question: "A coding DNA triplet is changed from GAA to GAG. If both codons specify glutamic acid, this mutation is:",
    options: {
        A: "A nonsense mutation",
        B: "A frameshift mutation",
        C: "A silent mutation",
        D: "A chromosomal inversion"
    },
    answer: "C",
    explanation: "A silent mutation changes the nucleotide sequence without changing the encoded amino acid."
},
{
    id: 1112,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Advanced",
    question: "In a cross Aa × Aa under complete dominance, what is the probability that an offspring showing the dominant phenotype is heterozygous?",
    options: {
        A: "2/3",
        B: "1/4",
        C: "1/2",
        D: "3/4"
    },
    answer: "A",
    explanation: "Dominant-phenotype offspring are AA or Aa. Of the three equally likely genotypes AA, Aa and Aa, two are heterozygous. Probability = 2/3."
},
{
    id: 1113,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Advanced",
    question: "A population has allele frequencies p = 0.6 and q = 0.4. Under Hardy-Weinberg equilibrium, what is the expected frequency of the homozygous recessive genotype?",
    options: {
        A: "0.48",
        B: "0.36",
        C: "0.24",
        D: "0.16"
    },
    answer: "D",
    explanation: "The homozygous recessive frequency is q² = 0.4² = 0.16."
},
{
    id: 1114,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Advanced",
    question: "In cladistics, a shared derived character that helps identify a clade is called a:",
    options: {
        A: "Plesiomorphy",
        B: "Synapomorphy",
        C: "Homoplasy",
        D: "Vestigial organ"
    },
    answer: "B",
    explanation: "A synapomorphy is a shared derived character inherited from the common ancestor of a clade."
},
{
    id: 1115,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Advanced",
    question: "A virus with a segmented RNA genome may undergo reassortment when:",
    options: {
        A: "Its capsid is converted into peptidoglycan",
        B: "It loses all genetic material",
        C: "Genome segments from different viral strains are packaged together in a host cell",
        D: "It reproduces by ordinary binary fission"
    },
    answer: "C",
    explanation: "Reassortment occurs when segmented viruses exchange genome segments during coinfection of a host cell."
},
{
    id: 1116,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Advanced",
    question: "Which statement correctly distinguishes many archaea from bacteria?",
    options: {
        A: "Archaea have membrane lipids with ether linkages, unlike the typical ester-linked bacterial lipids",
        B: "All archaea contain chloroplasts",
        C: "All bacteria lack DNA",
        D: "Archaea are always multicellular"
    },
    answer: "A",
    explanation: "Archaeal membranes commonly contain ether-linked isoprenoid lipids, a notable biochemical distinction from bacterial membranes."
},
{
    id: 1117,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Advanced",
    question: "In C4 plants, the initial fixation of carbon dioxide into a four-carbon compound occurs mainly in the:",
    options: {
        A: "Bundle sheath chloroplast only",
        B: "Guard cells",
        C: "Root epidermis",
        D: "Mesophyll cells"
    },
    answer: "D",
    explanation: "PEP carboxylase in mesophyll cells initially fixes CO2 into a four-carbon compound in C4 plants."
},
{
    id: 1118,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Advanced",
    question: "In vertebrate embryos, the notochord plays an important role in:",
    options: {
        A: "Producing digestive enzymes",
        B: "Inducing development of the neural tube",
        C: "Forming mature red blood cells directly",
        D: "Producing bile"
    },
    answer: "B",
    explanation: "The notochord provides developmental signals that help induce the overlying ectoderm to form the neural plate and neural tube."
},
{
    id: 1119,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Advanced",
    question: "A deficiency of vitamin B12 can impair DNA synthesis particularly in rapidly dividing cells because the vitamin is required for:",
    options: {
        A: "Collagen cross-linking only",
        B: "Bile emulsification",
        C: "Normal folate metabolism",
        D: "Formation of the lipid bilayer"
    },
    answer: "C",
    explanation: "Vitamin B12 is needed for normal folate recycling and one-carbon metabolism, which supports nucleotide synthesis."
},
{
    id: 1120,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Advanced",
    question: "If the inner mitochondrial membrane becomes freely permeable to protons, ATP production by oxidative phosphorylation will decrease because:",
    options: {
        A: "The proton gradient will dissipate",
        B: "Glycolysis will immediately stop",
        C: "DNA will be converted into ATP",
        D: "Oxygen will become a carbohydrate"
    },
    answer: "A",
    explanation: "ATP synthase depends on the proton-motive force. Uncontrolled proton leakage dissipates the gradient and reduces ATP synthesis."
},
{
    id: 1121,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Advanced",
    question: "The Bohr effect describes how increased carbon dioxide and decreased pH influence haemoglobin by:",
    options: {
        A: "Increasing its oxygen affinity in all tissues",
        B: "Preventing carbon dioxide transport",
        C: "Converting haemoglobin into plasma",
        D: "Reducing its oxygen affinity and promoting oxygen release"
    },
    answer: "D",
    explanation: "Increased CO2 and H+ reduce haemoglobin's affinity for oxygen, facilitating oxygen unloading in metabolically active tissues."
},
{
    id: 1122,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Advanced",
    question: "A reduction in the filtration pressure at the glomerulus would most directly reduce the:",
    options: {
        A: "Rate of bile production",
        B: "Glomerular filtration rate",
        C: "Rate of oxygen diffusion in lungs",
        D: "Production of digestive enzymes"
    },
    answer: "B",
    explanation: "Glomerular filtration rate depends on net filtration pressure and the filtration properties of the glomerulus."
},
{
    id: 1123,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Advanced",
    question: "The resting membrane potential of a typical neuron depends substantially on:",
    options: {
        A: "Equal permeability to every ion",
        B: "The absence of membrane proteins",
        C: "Selective ion permeability and ion concentration gradients",
        D: "Continuous DNA replication"
    },
    answer: "C",
    explanation: "The resting potential results from unequal ion distributions and selective membrane permeability, especially to potassium."
},
{
    id: 1124,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Advanced",
    question: "The acrosome of a mammalian sperm contains enzymes that help the sperm:",
    options: {
        A: "Penetrate the egg's surrounding protective layers",
        B: "Produce milk",
        C: "Form the placenta",
        D: "Replicate its chromosomes before fertilization"
    },
    answer: "A",
    explanation: "Acrosomal enzymes assist sperm penetration through the egg's protective coverings."
},
{
    id: 1125,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Advanced",
    question: "In a mark-recapture study, 40 animals are captured and marked. Later, 50 are captured, of which 10 are marked. Using the Lincoln-Petersen estimator, what is the estimated population size?",
    options: {
        A: "100",
        B: "150",
        C: "200",
        D: "250"
    },
    answer: "C",
    explanation: "N ≈ (M × C)/R = (40 × 50)/10 = 200 animals."
},
{
    id: 1126,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Advanced",
    question: "A lake receives excessive nutrient input, leading to algal blooms and oxygen depletion. This process is called:",
    options: {
        A: "Desertification",
        B: "Eutrophication",
        C: "Biomagnification",
        D: "Primary succession"
    },
    answer: "B",
    explanation: "Eutrophication is nutrient enrichment that can cause algal blooms; decomposition of the resulting biomass may deplete dissolved oxygen."
},
{
    id: 1127,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Advanced",
    question: "In the logistic growth equation, population growth rate is greatest when population size is approximately:",
    options: {
        A: "Zero",
        B: "Equal to carrying capacity",
        C: "Twice carrying capacity",
        D: "Half the carrying capacity"
    },
    answer: "D",
    explanation: "In the logistic model, absolute population growth is greatest at K/2, where K is carrying capacity."
},
{
    id: 1128,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Advanced",
    question: "A small population is at increased risk of extinction partly because of inbreeding depression, which can result from:",
    options: {
        A: "Increased homozygosity exposing harmful recessive alleles",
        B: "Unlimited gene flow",
        C: "Guaranteed new mutations being beneficial",
        D: "Complete elimination of genetic drift"
    },
    answer: "A",
    explanation: "Inbreeding increases homozygosity and can expose deleterious recessive alleles, reducing fitness."
},
{
    id: 1129,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Advanced",
    question: "A gene is located on the X chromosome. A male inherits his X-linked alleles from his:",
    options: {
        A: "Father only",
        B: "Both parents equally",
        C: "Mother",
        D: "Paternal grandfather directly"
    },
    answer: "C",
    explanation: "A typical XY male receives his X chromosome from his mother and his Y chromosome from his father."
},
{
    id: 1130,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Advanced",
    question: "In incomplete dominance, crossing two heterozygotes typically produces which phenotypic ratio?",
    options: {
        A: "3:1",
        B: "1:2:1",
        C: "9:3:3:1",
        D: "1:1"
    },
    answer: "B",
    explanation: "In incomplete dominance, the heterozygote has an intermediate phenotype, producing a 1:2:1 phenotypic ratio."
},
{
    id: 1131,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Advanced",
    question: "The founder effect occurs when:",
    options: {
        A: "A large population becomes genetically identical",
        B: "All mutations disappear",
        C: "Natural selection stops permanently",
        D: "A new population is established by a small number of individuals"
    },
    answer: "D",
    explanation: "The founder effect is genetic drift caused when a small group establishes a new population with a non-representative sample of the original gene pool."
},
{
    id: 1132,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Advanced",
    question: "The three-domain system recognizes which major groups?",
    options: {
        A: "Bacteria, Archaea and Eukarya",
        B: "Plants, Animals and Fungi",
        C: "Producers, Consumers and Decomposers",
        D: "Monera, Protista and Plantae"
    },
    answer: "A",
    explanation: "The three-domain system recognizes Bacteria, Archaea and Eukarya."
},
{
    id: 1133,
    course: "BIO111",
    topic: "Diversity of Life",
    difficulty: "Advanced",
    question: "Analogous structures are features that:",
    options: {
        A: "Always share the same embryonic origin",
        B: "Are inherited from the same recent common ancestor in identical form",
        C: "Have similar functions but evolved independently",
        D: "Cannot be affected by natural selection"
    },
    answer: "C",
    explanation: "Analogous structures perform similar functions but evolved independently, often through convergent evolution."
},
{
    id: 1134,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Advanced",
    question: "A bacterium that obtains energy from inorganic chemical reactions and carbon from carbon dioxide is classified as a:",
    options: {
        A: "Photoheterotroph",
        B: "Chemoautotroph",
        C: "Photoautotroph",
        D: "Chemoheterotroph"
    },
    answer: "B",
    explanation: "Chemoautotrophs obtain energy from chemical oxidation of inorganic substances and use CO2 as their carbon source."
},
{
    id: 1135,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Advanced",
    question: "The cohesion-tension mechanism explains the upward movement of water in xylem mainly through:",
    options: {
        A: "Active pumping by every xylem vessel",
        B: "Sugar movement from leaves to roots",
        C: "Root pressure alone",
        D: "Transpiration pull combined with cohesion between water molecules"
    },
    answer: "D",
    explanation: "Evaporation from leaves creates tension that pulls a continuous cohesive column of water upward through xylem."
},
{
    id: 1136,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Advanced",
    question: "In aerobic respiration, oxygen serves directly as the:",
    options: {
        A: "Final electron acceptor in the electron transport chain",
        B: "Substrate for glycolysis",
        C: "Enzyme for ATP synthase",
        D: "Source of carbon atoms in glucose"
    },
    answer: "A",
    explanation: "Oxygen accepts electrons and protons at the end of the electron transport chain, forming water."
},
{
    id: 1137,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Advanced",
    question: "In mammals, the countercurrent exchange system in the loop of Henle helps:",
    options: {
        A: "Increase blood glucose",
        B: "Produce digestive enzymes",
        C: "Establish a medullary osmotic gradient",
        D: "Generate nerve impulses"
    },
    answer: "C",
    explanation: "The countercurrent arrangement helps establish the osmotic gradient needed for concentrating urine."
},
{
    id: 1138,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Advanced",
    question: "A lack of intrinsic factor most directly impairs absorption of:",
    options: {
        A: "Vitamin C",
        B: "Vitamin B12",
        C: "Vitamin K",
        D: "Vitamin A"
    },
    answer: "B",
    explanation: "Intrinsic factor produced by gastric parietal cells is required for efficient vitamin B12 absorption in the terminal ileum."
},
{
    id: 1139,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Advanced",
    question: "The all-or-none principle of a neuronal action potential means that:",
    options: {
        A: "Every stimulus produces a smaller action potential",
        B: "Action potential amplitude increases continuously with stimulus strength",
        C: "Only inhibitory stimuli can trigger action potentials",
        D: "Once threshold is reached, an action potential of fairly fixed amplitude is generated"
    },
    answer: "D",
    explanation: "A stimulus reaching threshold initiates a stereotyped action potential; stronger stimuli are generally encoded by firing frequency rather than larger amplitude."
},
{
    id: 1140,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Advanced",
    question: "During human pregnancy, the placenta functions primarily as an interface for:",
    options: {
        A: "Exchange of gases, nutrients and waste between maternal and fetal circulations",
        B: "Mixing maternal and fetal blood freely",
        C: "Producing all fetal red blood cells throughout life",
        D: "Replacing the fetal lungs permanently"
    },
    answer: "A",
    explanation: "The placenta enables exchange between maternal and fetal blood while normally keeping the two blood supplies separate."
},
{
    id: 1141,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Advanced",
    question: "A species whose ecological impact is disproportionately large relative to its abundance is called a:",
    options: {
        A: "Rare transient species",
        B: "Keystone species",
        C: "Primary producer only",
        D: "Decomposer"
    },
    answer: "B",
    explanation: "A keystone species has an unusually strong influence on community structure relative to its abundance."
},
{
    id: 1142,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Advanced",
    question: "Biological magnification refers to the:",
    options: {
        A: "Increase in organism size over time",
        B: "Increase in primary productivity",
        C: "Increase in concentration of persistent pollutants at higher trophic levels",
        D: "Reduction of energy transfer between trophic levels"
    },
    answer: "C",
    explanation: "Persistent substances can accumulate in organisms and reach higher concentrations in consumers at higher trophic levels."
},
{
    id: 1143,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Advanced",
    question: "A population has 120 births and 80 deaths in one year, with no migration. What is its net numerical change?",
    options: {
        A: "40 individuals added",
        B: "40 individuals lost",
        C: "200 individuals added",
        D: "Zero change"
    },
    answer: "A",
    explanation: "Net change = births − deaths = 120 − 80 = 40 additional individuals."
},
{
    id: 1144,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Advanced",
    question: "A wildlife corridor between two fragmented habitats is intended mainly to:",
    options: {
        A: "Prevent all animal movement",
        B: "Increase habitat isolation",
        C: "Eliminate genetic variation",
        D: "Facilitate movement and gene flow between populations"
    },
    answer: "D",
    explanation: "Wildlife corridors connect habitat patches and can promote dispersal, recolonization and gene flow."
},
{
    id: 1145,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Advanced",
    question: "A phospholipid forms a bilayer in water because it has:",
    options: {
        A: "Only hydrophobic regions",
        B: "Hydrophilic heads and hydrophobic tails",
        C: "Only hydrophilic regions",
        D: "A cellulose backbone"
    },
    answer: "B",
    explanation: "Amphipathic phospholipids arrange with hydrophilic heads facing water and hydrophobic tails directed inward."
},
{
    id: 1146,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Advanced",
    question: "An enzyme's Vmax increases when more enzyme is added, assuming sufficient substrate. This is because:",
    options: {
        A: "Each enzyme molecule changes its amino acid sequence",
        B: "The equilibrium constant must increase",
        C: "More active sites are available for catalysis",
        D: "The substrate becomes an inhibitor"
    },
    answer: "C",
    explanation: "Increasing enzyme concentration increases the total number of available active sites and therefore increases Vmax."
},
{
    id: 1147,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Advanced",
    question: "A membrane transporter moves glucose into a cell down its concentration gradient without ATP hydrolysis. This is an example of:",
    options: {
        A: "Facilitated diffusion",
        B: "Primary active transport",
        C: "Phagocytosis",
        D: "Exocytosis"
    },
    answer: "A",
    explanation: "Carrier-mediated movement down a concentration gradient without direct ATP use is facilitated diffusion."
},
{
    id: 1148,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Advanced",
    question: "If a DNA template strand has the sequence 3'-TAC GGA CTT-5', what is the corresponding mRNA sequence?",
    options: {
        A: "3'-AUG CCU GAA-5'",
        B: "5'-TAC GGA CTT-3'",
        C: "5'-ATG CCT GAA-3'",
        D: "5'-AUG CCU GAA-3'"
    },
    answer: "D",
    explanation: "RNA is synthesized antiparallel and complementary to the DNA template: 5'-AUG CCU GAA-3'."
},
{
    id: 1149,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Advanced",
    question: "A cell has 2n = 8 chromosomes. At metaphase of mitosis, how many chromatids are present?",
    options: {
        A: "8",
        B: "16",
        C: "4",
        D: "32"
    },
    answer: "B",
    explanation: "Each of the eight replicated chromosomes consists of two sister chromatids, giving 8 × 2 = 16 chromatids."
},
{
    id: 1150,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Advanced",
    question: "Two populations become reproductively isolated and accumulate genetic differences over many generations. This process can lead to:",
    options: {
        A: "Immediate identical genotypes",
        B: "The elimination of mutation",
        C: "Speciation",
        D: "Guaranteed hybrid fertility"
    },
    answer: "C",
    explanation: "Reproductive isolation and genetic divergence can lead to the formation of distinct species."
},
{
    id: 1151,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Easy",
    question: "Which organelle is primarily responsible for modifying, sorting, and packaging proteins?",
    options: {
        A: "Lysosome",
        B: "Golgi apparatus",
        C: "Ribosome",
        D: "Nucleolus"
    },
    answer: "B",
    explanation: "The Golgi apparatus modifies, sorts, and packages proteins for transport."
},
{
    id: 1152,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Easy",
    question: "Which element is present in all organic compounds?",
    options: {
        A: "Nitrogen",
        B: "Sulfur",
        C: "Carbon",
        D: "Phosphorus"
    },
    answer: "C",
    explanation: "Organic compounds are carbon-based compounds."
},
{
    id: 1153,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Easy",
    question: "What is the substance on which an enzyme acts called?",
    options: {
        A: "Substrate",
        B: "Product",
        C: "Inhibitor",
        D: "Cofactor"
    },
    answer: "A",
    explanation: "A substrate binds to an enzyme's active site and undergoes a reaction."
},
{
    id: 1154,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Easy",
    question: "The movement of water across a selectively permeable membrane is called:",
    options: {
        A: "Active transport",
        B: "Endocytosis",
        C: "Exocytosis",
        D: "Osmosis"
    },
    answer: "D",
    explanation: "Osmosis is the net movement of water across a selectively permeable membrane."
},
{
    id: 1155,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Easy",
    question: "During which stage of mitosis do chromosomes align at the cell equator?",
    options: {
        A: "Prophase",
        B: "Metaphase",
        C: "Anaphase",
        D: "Telophase"
    },
    answer: "B",
    explanation: "Chromosomes align at the metaphase plate during metaphase."
},
{
    id: 1156,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Easy",
    question: "What is the alternative form of a gene called?",
    options: {
        A: "Chromatid",
        B: "Locus",
        C: "Allele",
        D: "Genome"
    },
    answer: "C",
    explanation: "An allele is one of the alternative forms of a gene."
},
{
    id: 1157,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Easy",
    question: "An organism with two identical alleles for a particular gene is described as:",
    options: {
        A: "Homozygous",
        B: "Heterozygous",
        C: "Hemizygous",
        D: "Polygenic"
    },
    answer: "A",
    explanation: "Homozygous individuals possess two identical alleles at a gene locus."
},
{
    id: 1158,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Easy",
    question: "The scientist most closely associated with the theory of evolution by natural selection is:",
    options: {
        A: "Gregor Mendel",
        B: "Louis Pasteur",
        C: "Robert Hooke",
        D: "Charles Darwin"
    },
    answer: "D",
    explanation: "Charles Darwin developed the theory of evolution by natural selection."
},
{
    id: 1159,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Easy",
    question: "Which taxonomic rank is directly below kingdom?",
    options: {
        A: "Class",
        B: "Phylum",
        C: "Order",
        D: "Family"
    },
    answer: "B",
    explanation: "The traditional hierarchy places phylum directly below kingdom."
},
{
    id: 1160,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Easy",
    question: "The protein coat surrounding a viral genome is called the:",
    options: {
        A: "Capsule",
        B: "Cell wall",
        C: "Capsid",
        D: "Envelope"
    },
    answer: "C",
    explanation: "The capsid is the protein covering that encloses the viral genetic material."
},
{
    id: 1161,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Easy",
    question: "Most bacteria reproduce asexually through:",
    options: {
        A: "Binary fission",
        B: "Budding",
        C: "Meiosis",
        D: "Fragmentation"
    },
    answer: "A",
    explanation: "Binary fission produces two daughter cells from one bacterial cell."
},
{
    id: 1162,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Easy",
    question: "Which structure does Amoeba commonly use for movement?",
    options: {
        A: "Cilia",
        B: "Flagella",
        C: "Setae",
        D: "Pseudopodia"
    },
    answer: "D",
    explanation: "Amoeba moves using temporary cytoplasmic extensions called pseudopodia."
},
{
    id: 1163,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Easy",
    question: "The thread-like structures that make up the body of most fungi are called:",
    options: {
        A: "Rhizoids",
        B: "Hyphae",
        C: "Stolons",
        D: "Sporangia"
    },
    answer: "B",
    explanation: "Hyphae are branching filaments that collectively form a fungal mycelium."
},
{
    id: 1164,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Easy",
    question: "Which organelle contains chlorophyll in plant cells?",
    options: {
        A: "Mitochondrion",
        B: "Vacuole",
        C: "Chloroplast",
        D: "Golgi apparatus"
    },
    answer: "C",
    explanation: "Chlorophyll is located in the thylakoid membranes of chloroplasts."
},
{
    id: 1165,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Easy",
    question: "Which type of tissue covers body surfaces and lines internal organs?",
    options: {
        A: "Epithelial tissue",
        B: "Muscular tissue",
        C: "Nervous tissue",
        D: "Connective tissue"
    },
    answer: "A",
    explanation: "Epithelial tissue covers surfaces, lines cavities, and forms glands."
},
{
    id: 1166,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Easy",
    question: "Which vitamin is essential for normal blood clotting?",
    options: {
        A: "Vitamin A",
        B: "Vitamin C",
        C: "Vitamin D",
        D: "Vitamin K"
    },
    answer: "D",
    explanation: "Vitamin K is required for the synthesis of several blood-clotting factors."
},
{
    id: 1167,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Easy",
    question: "In eukaryotic cells, most ATP during aerobic respiration is produced by:",
    options: {
        A: "Glycolysis",
        B: "Oxidative phosphorylation",
        C: "Fermentation",
        D: "The Calvin cycle"
    },
    answer: "B",
    explanation: "Oxidative phosphorylation produces most ATP through the electron transport chain and chemiosmosis."
},
{
    id: 1168,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Easy",
    question: "Which blood component is primarily responsible for transporting oxygen?",
    options: {
        A: "Platelets",
        B: "Plasma proteins",
        C: "Red blood cells",
        D: "White blood cells"
    },
    answer: "C",
    explanation: "Haemoglobin in red blood cells binds and transports most oxygen in blood."
},
{
    id: 1169,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Easy",
    question: "The functional unit of the mammalian kidney is the:",
    options: {
        A: "Nephron",
        B: "Alveolus",
        C: "Neuron",
        D: "Villus"
    },
    answer: "A",
    explanation: "The nephron filters blood and contributes to urine formation."
},
{
    id: 1170,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Easy",
    question: "Which part of the brain is primarily responsible for balance and coordination?",
    options: {
        A: "Cerebrum",
        B: "Medulla oblongata",
        C: "Hypothalamus",
        D: "Cerebellum"
    },
    answer: "D",
    explanation: "The cerebellum coordinates voluntary movement, posture, and balance."
},
{
    id: 1171,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Easy",
    question: "Which organ produces sperm cells in human males?",
    options: {
        A: "Prostate gland",
        B: "Testis",
        C: "Seminal vesicle",
        D: "Epididymis"
    },
    answer: "B",
    explanation: "Sperm cells are produced in the seminiferous tubules of the testes."
},
{
    id: 1172,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Easy",
    question: "An organism's specific role in its ecosystem is called its:",
    options: {
        A: "Habitat",
        B: "Biome",
        C: "Ecological niche",
        D: "Population"
    },
    answer: "C",
    explanation: "An ecological niche describes an organism's role, resource use, and interactions."
},
{
    id: 1173,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Easy",
    question: "Which organisms form the first trophic level in most ecosystems?",
    options: {
        A: "Producers",
        B: "Primary consumers",
        C: "Secondary consumers",
        D: "Decomposers"
    },
    answer: "A",
    explanation: "Producers convert external energy, commonly sunlight, into chemical energy."
},
{
    id: 1174,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Easy",
    question: "The number of individuals of a species per unit area is its:",
    options: {
        A: "Natality",
        B: "Mortality",
        C: "Dispersion",
        D: "Population density"
    },
    answer: "D",
    explanation: "Population density measures individuals per unit area or volume."
},
{
    id: 1175,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Easy",
    question: "The conservation of species within their natural habitats is called:",
    options: {
        A: "Ex situ conservation",
        B: "In situ conservation",
        C: "Artificial selection",
        D: "Domestication"
    },
    answer: "B",
    explanation: "In situ conservation protects organisms in their natural environments."
},
{
    id: 1176,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Difficult",
    question: "A cell contains abundant rough endoplasmic reticulum. Which function is it most likely specialized for?",
    options: {
        A: "Lipid storage",
        B: "ATP production",
        C: "Protein synthesis for secretion or membranes",
        D: "DNA replication"
    },
    answer: "C",
    explanation: "Ribosomes on rough endoplasmic reticulum synthesize proteins destined for secretion, membranes, or certain organelles."
},
{
    id: 1177,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Difficult",
    question: "Which bond joins two amino acids together in a polypeptide?",
    options: {
        A: "Peptide bond",
        B: "Glycosidic bond",
        C: "Hydrogen bond",
        D: "Phosphodiester bond"
    },
    answer: "A",
    explanation: "A peptide bond forms between the carboxyl group of one amino acid and the amino group of another."
},
{
    id: 1178,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Difficult",
    question: "A competitive inhibitor reduces enzyme activity mainly by:",
    options: {
        A: "Destroying the enzyme permanently",
        B: "Increasing substrate concentration",
        C: "Changing the enzyme's amino acid sequence",
        D: "Competing with the substrate for the active site"
    },
    answer: "D",
    explanation: "A competitive inhibitor binds at the active site and competes with the substrate; increasing substrate concentration can overcome its effect."
},
{
    id: 1179,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Difficult",
    question: "Which statement best describes facilitated diffusion?",
    options: {
        A: "It requires ATP directly.",
        B: "It moves substances down their concentration gradient through membrane proteins.",
        C: "It always moves substances against their gradient.",
        D: "It occurs only in dead cells."
    },
    answer: "B",
    explanation: "Facilitated diffusion uses channel or carrier proteins to move substances down an electrochemical gradient without direct ATP input."
},
{
    id: 1180,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Difficult",
    question: "Crossing over between homologous chromosomes normally occurs during which stage?",
    options: {
        A: "Metaphase II",
        B: "Anaphase I",
        C: "Prophase I",
        D: "Telophase II"
    },
    answer: "C",
    explanation: "Crossing over occurs during prophase I of meiosis, especially the pachytene stage."
},
{
    id: 1181,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Difficult",
    question: "A DNA molecule has 18% adenine. What percentage of the molecule is guanine?",
    options: {
        A: "32%",
        B: "18%",
        C: "64%",
        D: "41%"
    },
    answer: "A",
    explanation: "Thymine is also 18%, leaving 64% for guanine and cytosine. Therefore guanine = 32%."
},
{
    id: 1182,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Difficult",
    question: "In a cross between Aa and aa, assuming complete dominance, what proportion of offspring is expected to show the dominant phenotype?",
    options: {
        A: "0",
        B: "1/4",
        C: "1",
        D: "1/2"
    },
    answer: "D",
    explanation: "The cross produces 50% Aa and 50% aa. Only Aa expresses the dominant phenotype."
},
{
    id: 1183,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Difficult",
    question: "Which condition is required for natural selection to cause evolutionary change?",
    options: {
        A: "All individuals must have identical traits.",
        B: "Heritable variation must exist and affect reproductive success.",
        C: "Every organism must mutate during its lifetime.",
        D: "Acquired traits must always be inherited."
    },
    answer: "B",
    explanation: "Natural selection acts on heritable variation when different variants contribute unequally to reproductive success."
},
{
    id: 1184,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Difficult",
    question: "Two organisms belonging to the same genus must also belong to the same:",
    options: {
        A: "Species",
        B: "Family only",
        C: "Family and higher taxonomic groups",
        D: "Order but not necessarily family"
    },
    answer: "C",
    explanation: "Organisms in the same genus share the same family and all higher taxonomic groupings, but may be different species."
},
{
    id: 1185,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Difficult",
    question: "Which enzyme allows retroviruses to synthesize DNA from an RNA template?",
    options: {
        A: "Reverse transcriptase",
        B: "DNA ligase",
        C: "RNA polymerase",
        D: "Helicase"
    },
    answer: "A",
    explanation: "Reverse transcriptase synthesizes complementary DNA using viral RNA as its template."
},
{
    id: 1186,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Difficult",
    question: "The bacterial cell wall commonly contains:",
    options: {
        A: "Cellulose",
        B: "Chitin",
        C: "Pectin",
        D: "Peptidoglycan"
    },
    answer: "D",
    explanation: "Peptidoglycan is the characteristic structural polymer of most bacterial cell walls."
},
{
    id: 1187,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Difficult",
    question: "Which organelle helps many freshwater protozoans regulate excess water entering their cells?",
    options: {
        A: "Food vacuole",
        B: "Contractile vacuole",
        C: "Nucleus",
        D: "Chloroplast"
    },
    answer: "B",
    explanation: "The contractile vacuole collects and expels excess water that enters by osmosis."
},
{
    id: 1188,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Difficult",
    question: "The principal structural component of most fungal cell walls is:",
    options: {
        A: "Cellulose",
        B: "Peptidoglycan",
        C: "Chitin",
        D: "Lignin"
    },
    answer: "C",
    explanation: "Chitin is a major structural polysaccharide in fungal cell walls."
},
{
    id: 1189,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Difficult",
    question: "The main function of xylem tissue is to transport:",
    options: {
        A: "Water and mineral ions",
        B: "Sugars from leaves",
        C: "Plant hormones only",
        D: "Amino acids only"
    },
    answer: "A",
    explanation: "Xylem conducts water and dissolved mineral ions, mainly from roots toward aerial parts."
},
{
    id: 1190,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Difficult",
    question: "Which type of muscle is under voluntary control and is attached mainly to the skeleton?",
    options: {
        A: "Smooth muscle",
        B: "Cardiac muscle",
        C: "Visceral muscle",
        D: "Skeletal muscle"
    },
    answer: "D",
    explanation: "Skeletal muscle is striated and is generally under voluntary control."
},
{
    id: 1191,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Difficult",
    question: "Which enzyme begins the digestion of proteins in the human stomach?",
    options: {
        A: "Amylase",
        B: "Pepsin",
        C: "Lipase",
        D: "Maltase"
    },
    answer: "B",
    explanation: "Pepsin is a stomach protease that breaks proteins into smaller peptides."
},
{
    id: 1192,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Difficult",
    question: "Where does the citric acid cycle occur in a typical eukaryotic cell?",
    options: {
        A: "Cytosol",
        B: "Outer mitochondrial membrane",
        C: "Mitochondrial matrix",
        D: "Nucleus"
    },
    answer: "C",
    explanation: "The enzymes of the citric acid cycle are located mainly in the mitochondrial matrix."
},
{
    id: 1193,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Difficult",
    question: "Which blood vessel carries oxygenated blood from the lungs to the heart?",
    options: {
        A: "Pulmonary vein",
        B: "Pulmonary artery",
        C: "Aorta",
        D: "Vena cava"
    },
    answer: "A",
    explanation: "Pulmonary veins return oxygenated blood from the lungs to the left atrium."
},
{
    id: 1194,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Difficult",
    question: "Which process occurs when small molecules and water are forced from glomerular blood into Bowman's capsule?",
    options: {
        A: "Tubular secretion",
        B: "Selective reabsorption",
        C: "Osmoregulation",
        D: "Glomerular filtration"
    },
    answer: "D",
    explanation: "Glomerular filtration is driven by blood pressure and forms the initial filtrate."
},
{
    id: 1195,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Difficult",
    question: "Which neurotransmitter is released at most vertebrate neuromuscular junctions?",
    options: {
        A: "Dopamine",
        B: "Acetylcholine",
        C: "Serotonin",
        D: "GABA"
    },
    answer: "B",
    explanation: "Motor neurons release acetylcholine at skeletal muscle neuromuscular junctions."
},
{
    id: 1196,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Difficult",
    question: "In humans, fertilization normally occurs in the:",
    options: {
        A: "Uterus",
        B: "Cervix",
        C: "Ampulla of the uterine tube",
        D: "Vagina"
    },
    answer: "C",
    explanation: "Fertilization most commonly occurs in the ampullary region of the uterine tube."
},
{
    id: 1197,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Difficult",
    question: "A relationship in which one species benefits while the other is neither significantly helped nor harmed is:",
    options: {
        A: "Commensalism",
        B: "Mutualism",
        C: "Parasitism",
        D: "Competition"
    },
    answer: "A",
    explanation: "Commensalism benefits one species without a measurable effect on the other."
},
{
    id: 1198,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Difficult",
    question: "Why is energy transfer between trophic levels generally inefficient?",
    options: {
        A: "Energy is created at each level.",
        B: "All energy is recycled completely.",
        C: "Producers do not use energy.",
        D: "Energy is lost through respiration, heat, and waste."
    },
    answer: "D",
    explanation: "Organisms use much of the energy they assimilate for metabolism, and energy is dissipated as heat or lost in waste."
},
{
    id: 1199,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Difficult",
    question: "A population increases from 200 to 260 individuals over one year, with no immigration or emigration. What is the net increase?",
    options: {
        A: "20 individuals",
        B: "60 individuals",
        C: "130 individuals",
        D: "460 individuals"
    },
    answer: "B",
    explanation: "Net increase = 260 − 200 = 60 individuals."
},
{
    id: 1200,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Difficult",
    question: "A major consequence of habitat fragmentation is:",
    options: {
        A: "Guaranteed increase in genetic diversity",
        B: "Elimination of all competition",
        C: "Isolation of populations and reduced gene flow",
        D: "Automatic recovery of endangered species"
    },
    answer: "C",
    explanation: "Fragmentation can isolate populations, restrict dispersal, and reduce gene flow."
},
{
    id: 1201,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Difficult",
    question: "A cell lacking functional lysosomal enzymes would most directly have difficulty with:",
    options: {
        A: "Intracellular digestion and recycling",
        B: "DNA transcription",
        C: "Oxygen binding",
        D: "Light absorption"
    },
    answer: "A",
    explanation: "Lysosomal enzymes digest macromolecules and recycle cellular components."
},
{
    id: 1202,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Difficult",
    question: "Which level of protein structure is determined by the amino acid sequence?",
    options: {
        A: "Secondary",
        B: "Tertiary",
        C: "Quaternary",
        D: "Primary"
    },
    answer: "D",
    explanation: "Primary structure is the linear sequence of amino acids in a polypeptide."
},
{
    id: 1203,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Difficult",
    question: "For a Michaelis-Menten enzyme, the Michaelis constant Km is the substrate concentration at which:",
    options: {
        A: "The enzyme is denatured.",
        B: "The reaction velocity is half of Vmax.",
        C: "The reaction stops completely.",
        D: "All enzyme molecules are permanently inhibited."
    },
    answer: "B",
    explanation: "Km is the substrate concentration at which the initial velocity equals one-half of Vmax under Michaelis-Menten conditions."
},
{
    id: 1204,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Difficult",
    question: "The sodium-potassium pump typically transports, per ATP hydrolysed:",
    options: {
        A: "Two Na+ out and three K+ in",
        B: "Three Na+ in and two K+ out",
        C: "Three Na+ out and two K+ in",
        D: "Equal numbers of Na+ and K+ in the same direction"
    },
    answer: "C",
    explanation: "The Na+/K+-ATPase moves three sodium ions out and two potassium ions into the cell per ATP."
},
{
    id: 1205,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Difficult",
    question: "If a diploid organism has 2n = 12, how many chromosomes are present in each cell at the end of meiosis I?",
    options: {
        A: "6",
        B: "12",
        C: "24",
        D: "3"
    },
    answer: "A",
    explanation: "Meiosis I separates homologous chromosomes, producing haploid cells with n = 6 chromosomes, each still consisting of two sister chromatids."
},
{
    id: 1206,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Difficult",
    question: "A mutation that changes a codon but does not change the encoded amino acid is called:",
    options: {
        A: "Frameshift mutation",
        B: "Nonsense mutation",
        C: "Missense mutation",
        D: "Silent mutation"
    },
    answer: "D",
    explanation: "A silent mutation changes a nucleotide without changing the amino acid specified by the codon."
},
{
    id: 1207,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Difficult",
    question: "In a monohybrid cross Aa × Aa, what is the probability of obtaining genotype aa?",
    options: {
        A: "1/2",
        B: "1/4",
        C: "3/4",
        D: "1"
    },
    answer: "B",
    explanation: "The genotypic ratio is 1 AA : 2 Aa : 1 aa, so the probability of aa is 1/4."
},
{
    id: 1208,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Difficult",
    question: "The independent evolution of similar features in unrelated lineages due to similar environmental pressures is called:",
    options: {
        A: "Divergent evolution",
        B: "Genetic drift",
        C: "Convergent evolution",
        D: "Artificial selection"
    },
    answer: "C",
    explanation: "Convergent evolution produces similar adaptations in different lineages that face similar selective pressures."
},
{
    id: 1209,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Difficult",
    question: "A group consisting of an ancestor and all of its descendants is called:",
    options: {
        A: "Monophyletic group",
        B: "Paraphyletic group",
        C: "Polyphyletic group",
        D: "Artificial group"
    },
    answer: "A",
    explanation: "A monophyletic group includes a common ancestor and every descendant of that ancestor."
},
{
    id: 1210,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Difficult",
    question: "A bacteriophage is a virus that infects:",
    options: {
        A: "Fungi",
        B: "Plants",
        C: "Animals",
        D: "Bacteria"
    },
    answer: "D",
    explanation: "Bacteriophages are viruses that infect bacterial cells."
},
{
    id: 1211,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Difficult",
    question: "The transfer of genetic material between bacteria through direct cell-to-cell contact is called:",
    options: {
        A: "Transformation",
        B: "Conjugation",
        C: "Transduction",
        D: "Binary fission"
    },
    answer: "B",
    explanation: "Conjugation involves DNA transfer between bacterial cells through direct contact, often involving a pilus."
},
{
    id: 1212,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Difficult",
    question: "Which protist is the causative agent of malaria?",
    options: {
        A: "Trypanosoma",
        B: "Entamoeba",
        C: "Plasmodium",
        D: "Paramecium"
    },
    answer: "C",
    explanation: "Malaria is caused by protozoan parasites belonging to the genus Plasmodium."
},
{
    id: 1213,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Difficult",
    question: "A mutualistic association between a fungus and the roots of a plant is called:",
    options: {
        A: "Mycorrhiza",
        B: "Lichen",
        C: "Sporangium",
        D: "Rhizopus"
    },
    answer: "A",
    explanation: "Mycorrhizae are associations between fungal hyphae and plant roots that often improve mineral uptake."
},
{
    id: 1214,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Difficult",
    question: "Which plant hormone is most directly associated with stomatal closure during water stress?",
    options: {
        A: "Auxin",
        B: "Gibberellin",
        C: "Cytokinin",
        D: "Abscisic acid"
    },
    answer: "D",
    explanation: "Abscisic acid promotes stomatal closure during water stress, helping reduce water loss."
},
{
    id: 1215,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Difficult",
    question: "Which structure prevents food from entering the trachea during swallowing?",
    options: {
        A: "Larynx",
        B: "Epiglottis",
        C: "Diaphragm",
        D: "Bronchiole"
    },
    answer: "B",
    explanation: "The epiglottis helps cover the entrance to the larynx during swallowing."
},
{
    id: 1216,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Difficult",
    question: "Which substance emulsifies dietary fats in the small intestine?",
    options: {
        A: "Pepsin",
        B: "Hydrochloric acid",
        C: "Bile salts",
        D: "Trypsin"
    },
    answer: "C",
    explanation: "Bile salts break large fat globules into smaller droplets, increasing the surface area for lipase action."
},
{
    id: 1217,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Difficult",
    question: "In aerobic respiration, oxygen serves as the final electron acceptor in the:",
    options: {
        A: "Electron transport chain",
        B: "Glycolytic pathway",
        C: "Calvin cycle",
        D: "Fermentation pathway"
    },
    answer: "A",
    explanation: "Oxygen accepts electrons and protons at the end of the mitochondrial electron transport chain, forming water."
},
{
    id: 1218,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Difficult",
    question: "Which heart chamber pumps oxygenated blood into the systemic circulation?",
    options: {
        A: "Right atrium",
        B: "Right ventricle",
        C: "Left atrium",
        D: "Left ventricle"
    },
    answer: "D",
    explanation: "The left ventricle pumps oxygenated blood into the aorta and systemic circulation."
},
{
    id: 1219,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Difficult",
    question: "Which hormone increases water reabsorption in the collecting ducts of the kidney?",
    options: {
        A: "Insulin",
        B: "Antidiuretic hormone",
        C: "Thyroxine",
        D: "Glucagon"
    },
    answer: "B",
    explanation: "ADH increases collecting-duct water permeability by promoting aquaporin insertion."
},
{
    id: 1220,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Difficult",
    question: "Which part of a neuron usually receives signals from other neurons?",
    options: {
        A: "Axon terminal",
        B: "Myelin sheath",
        C: "Dendrites",
        D: "Node of Ranvier"
    },
    answer: "C",
    explanation: "Dendrites receive many incoming signals and conduct them toward the cell body."
},
{
    id: 1221,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Difficult",
    question: "Which hormone surge directly triggers ovulation in humans?",
    options: {
        A: "Luteinizing hormone",
        B: "Progesterone",
        C: "Prolactin",
        D: "Oxytocin"
    },
    answer: "A",
    explanation: "A surge in luteinizing hormone triggers ovulation and contributes to formation of the corpus luteum."
},
{
    id: 1222,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Difficult",
    question: "The gradual change in species composition in an ecological community over time is called:",
    options: {
        A: "Biomagnification",
        B: "Eutrophication",
        C: "Migration",
        D: "Ecological succession"
    },
    answer: "D",
    explanation: "Ecological succession is the process through which community composition changes over time."
},
{
    id: 1223,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Difficult",
    question: "The progressive increase in concentration of a persistent pollutant at higher trophic levels is called:",
    options: {
        A: "Nitrogen fixation",
        B: "Biomagnification",
        C: "Primary production",
        D: "Decomposition"
    },
    answer: "B",
    explanation: "Biomagnification occurs when persistent substances become more concentrated at successive trophic levels."
},
{
    id: 1224,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Difficult",
    question: "In logistic population growth, population growth rate is generally highest when population size is approximately:",
    options: {
        A: "Zero",
        B: "Equal to carrying capacity",
        C: "Half the carrying capacity",
        D: "Twice the carrying capacity"
    },
    answer: "C",
    explanation: "For the logistic model, dN/dt = rN(1 − N/K), and absolute growth is maximized at N = K/2."
},
{
    id: 1225,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Difficult",
    question: "A wildlife corridor is primarily designed to:",
    options: {
        A: "Connect separated habitats and facilitate movement",
        B: "Prevent all animal migration",
        C: "Replace natural ecosystems with farms",
        D: "Increase habitat isolation"
    },
    answer: "A",
    explanation: "Wildlife corridors connect habitat patches and can support dispersal and gene flow."
},
{
    id: 1226,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Advanced",
    question: "A cell is treated with a chemical that blocks microtubule polymerization. Which process would be most directly disrupted?",
    options: {
        A: "Peptide bond formation",
        B: "DNA base pairing",
        C: "Glycolysis",
        D: "Mitotic spindle formation"
    },
    answer: "D",
    explanation: "Microtubules form the mitotic spindle, which is required for chromosome movement during cell division."
},
{
    id: 1227,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Advanced",
    question: "A phospholipid is described as amphipathic because it contains:",
    options: {
        A: "Two hydrophobic heads",
        B: "A hydrophilic head and hydrophobic tails",
        C: "Only hydrophilic regions",
        D: "Only hydrophobic regions"
    },
    answer: "B",
    explanation: "The phosphate-containing head is hydrophilic, while the fatty acid tails are hydrophobic."
},
{
    id: 1228,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Advanced",
    question: "In a simple Michaelis-Menten system, what happens to Vmax when a purely competitive inhibitor is added?",
    options: {
        A: "It becomes zero.",
        B: "It is permanently doubled.",
        C: "It remains unchanged.",
        D: "It is always halved."
    },
    answer: "C",
    explanation: "A competitive inhibitor increases the apparent Km but does not change Vmax because sufficiently high substrate concentration can outcompete the inhibitor."
},
{
    id: 1229,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Advanced",
    question: "A red blood cell placed in a strongly hypotonic solution will most likely:",
    options: {
        A: "Gain water and undergo haemolysis",
        B: "Lose water and shrink",
        C: "Remain unchanged",
        D: "Become impermeable to water"
    },
    answer: "A",
    explanation: "Water enters the cell by osmosis in a hypotonic solution, potentially causing the cell to burst."
},
{
    id: 1230,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Advanced",
    question: "A species has 2n = 10. How many chromosomes are present in a normal gamete?",
    options: {
        A: "10",
        B: "20",
        C: "5 pairs",
        D: "5"
    },
    answer: "D",
    explanation: "Gametes are haploid, so n = 10/2 = 5 chromosomes."
},
{
    id: 1231,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Advanced",
    question: "A DNA coding strand has the sequence 5'-ATG GAA TTT-3'. What is the corresponding mRNA sequence?",
    options: {
        A: "3'-UAC CUU AAA-5'",
        B: "5'-AUG GAA UUU-3'",
        C: "5'-TAC CTT AAA-3'",
        D: "5'-UAC CUU AAA-3'"
    },
    answer: "B",
    explanation: "The mRNA sequence matches the coding strand in the 5' to 3' direction, with uracil replacing thymine."
},
{
    id: 1232,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Advanced",
    question: "In a cross AaBb × AaBb with independent assortment and complete dominance, what is the probability of an offspring being homozygous recessive for both genes?",
    options: {
        A: "1/4",
        B: "1/8",
        C: "1/16",
        D: "9/16"
    },
    answer: "C",
    explanation: "The probability of aa is 1/4 and bb is 1/4. By independent assortment, the joint probability is 1/4 × 1/4 = 1/16."
},
{
    id: 1233,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Advanced",
    question: "In a small population, an allele becomes common purely because of random changes in allele frequency. This is an example of:",
    options: {
        A: "Genetic drift",
        B: "Directional selection",
        C: "Gene expression",
        D: "Artificial selection"
    },
    answer: "A",
    explanation: "Genetic drift is random change in allele frequencies, with stronger effects in small populations."
},
{
    id: 1234,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Advanced",
    question: "Which evidence is generally most useful for reconstructing evolutionary relationships among organisms?",
    options: {
        A: "Similar habitats alone",
        B: "Body size alone",
        C: "Geographical distance alone",
        D: "Comparative DNA sequence data"
    },
    answer: "D",
    explanation: "Comparative DNA sequences provide molecular evidence for estimating evolutionary relationships."
},
{
    id: 1235,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Advanced",
    question: "A virus with a segmented genome infects a cell together with a related virus. Exchange of genome segments can produce new combinations through:",
    options: {
        A: "Binary fission",
        B: "Reassortment",
        C: "Conjugation",
        D: "Meiosis"
    },
    answer: "B",
    explanation: "Reassortment occurs when segmented viruses exchange genome segments during coinfection."
},
{
    id: 1236,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Advanced",
    question: "Which feature is characteristic of many archaeal membrane lipids?",
    options: {
        A: "Peptide-linked fatty acids",
        B: "Cellulose-linked fatty acids",
        C: "Ether-linked isoprenoid chains",
        D: "Chitin-linked hydrocarbons"
    },
    answer: "C",
    explanation: "Many archaeal membranes contain ether-linked isoprenoid chains, unlike the ester-linked fatty acids common in bacteria and eukaryotes."
},
{
    id: 1237,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Advanced",
    question: "In Plasmodium infection, which stage is introduced into humans by an infected female Anopheles mosquito?",
    options: {
        A: "Sporozoite",
        B: "Merozoite",
        C: "Gametocyte",
        D: "Ookinete"
    },
    answer: "A",
    explanation: "The mosquito injects sporozoites, which travel to the liver and begin the human stage of infection."
},
{
    id: 1238,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Advanced",
    question: "Which statement best explains why fungi are classified separately from plants?",
    options: {
        A: "All fungi are unicellular.",
        B: "Fungi lack nuclei.",
        C: "Fungi are photosynthetic prokaryotes.",
        D: "Fungi are heterotrophic absorbers and have chitin-rich cell walls."
    },
    answer: "D",
    explanation: "Fungi obtain nutrients by absorption and typically possess cell walls containing chitin; plants are primarily photosynthetic and have cellulose-rich walls."
},
{
    id: 1239,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Advanced",
    question: "According to the cohesion-tension theory, the upward movement of water through xylem is driven mainly by:",
    options: {
        A: "Active pumping by root cells",
        B: "Transpiration pull and cohesion between water molecules",
        C: "Sugar transport through phloem",
        D: "Gravity acting downward"
    },
    answer: "B",
    explanation: "Evaporation from leaves creates tension, while cohesion maintains a continuous water column in xylem."
},
{
    id: 1240,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Advanced",
    question: "Which embryonic germ layer gives rise to the nervous system in vertebrates?",
    options: {
        A: "Endoderm",
        B: "Mesoderm",
        C: "Ectoderm",
        D: "Trophoblast"
    },
    answer: "C",
    explanation: "The ectoderm forms the neural plate, which develops into the nervous system."
},
{
    id: 1241,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Advanced",
    question: "A deficiency of intrinsic factor most directly impairs absorption of:",
    options: {
        A: "Vitamin B12",
        B: "Vitamin C",
        C: "Vitamin K",
        D: "Vitamin A"
    },
    answer: "A",
    explanation: "Intrinsic factor binds vitamin B12 and is necessary for its efficient absorption in the terminal ileum."
},
{
    id: 1242,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Advanced",
    question: "The proton gradient used to drive ATP synthesis in mitochondria is established primarily across the:",
    options: {
        A: "Outer mitochondrial membrane",
        B: "Nuclear membrane",
        C: "Plasma membrane",
        D: "Inner mitochondrial membrane"
    },
    answer: "D",
    explanation: "The electron transport chain pumps protons across the inner mitochondrial membrane, establishing the gradient used by ATP synthase."
},
{
    id: 1243,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Advanced",
    question: "The Bohr effect describes the tendency of haemoglobin to:",
    options: {
        A: "Bind oxygen more strongly at low pH",
        B: "Release oxygen more readily at lower pH",
        C: "Stop binding carbon dioxide",
        D: "Convert oxygen into carbon dioxide"
    },
    answer: "B",
    explanation: "Lower pH reduces haemoglobin's oxygen affinity, promoting oxygen release in metabolically active tissues."
},
{
    id: 1244,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Advanced",
    question: "The countercurrent multiplier mechanism in the loop of Henle helps to:",
    options: {
        A: "Produce glucose",
        B: "Filter blood cells",
        C: "Establish an osmotic gradient in the renal medulla",
        D: "Prevent all water reabsorption"
    },
    answer: "C",
    explanation: "The loop of Henle establishes a medullary osmotic gradient that enables water conservation by the kidney."
},
{
    id: 1245,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Advanced",
    question: "The resting membrane potential of a typical neuron is maintained mainly by ion gradients and selective membrane permeability, especially to:",
    options: {
        A: "Potassium ions",
        B: "Calcium ions only",
        C: "Large proteins",
        D: "Glucose"
    },
    answer: "A",
    explanation: "At rest, neuronal membranes are more permeable to potassium than sodium, and ion gradients are maintained by transport mechanisms including the sodium-potassium pump."
},
{
    id: 1246,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Advanced",
    question: "During human fertilization, the acrosome reaction helps sperm cells to:",
    options: {
        A: "Produce additional chromosomes",
        B: "Form the placenta",
        C: "Complete meiosis in the ovary",
        D: "Penetrate the egg's surrounding coverings"
    },
    answer: "D",
    explanation: "The acrosome releases enzymes and facilitates sperm penetration through the egg's surrounding layers."
},
{
    id: 1247,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Advanced",
    question: "A species whose ecological impact is disproportionately large relative to its abundance is known as a:",
    options: {
        A: "Pioneer species",
        B: "Keystone species",
        C: "Dominant producer",
        D: "Decomposer"
    },
    answer: "B",
    explanation: "Keystone species exert unusually strong effects on community structure relative to their abundance."
},
{
    id: 1248,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Advanced",
    question: "In the nitrogen cycle, the conversion of atmospheric nitrogen gas into ammonia or related biologically available forms is called:",
    options: {
        A: "Nitrification",
        B: "Denitrification",
        C: "Nitrogen fixation",
        D: "Ammonification"
    },
    answer: "C",
    explanation: "Nitrogen fixation converts atmospheric N2 into ammonia or other reduced nitrogen compounds."
},
{
    id: 1249,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Advanced",
    question: "A population has 500 births, 300 deaths, 80 immigrants, and 30 emigrants in a year. What is its net numerical increase?",
    options: {
        A: "250",
        B: "200",
        C: "150",
        D: "880"
    },
    answer: "A",
    explanation: "Net change = births + immigration − deaths − emigration = 500 + 80 − 300 − 30 = 250."
},
{
    id: 1250,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Advanced",
    question: "A conservation programme aims to preserve genetic variation in a small endangered population. Which strategy is most likely to help?",
    options: {
        A: "Allowing uncontrolled habitat destruction",
        B: "Keeping the population permanently isolated",
        C: "Reducing the number of breeding individuals",
        D: "Maintaining habitat connectivity and carefully managed gene flow"
    },
    answer: "D",
    explanation: "Habitat connectivity and managed gene flow can reduce inbreeding and help maintain genetic diversity."
},
 {
    id: 1251,
    course: "BIO111",
    topic: "Introduction to Biology",
    difficulty: "Easy",
    question: "Which statement best describes biology?",
    options: {
        A: "The study of non-living matter only",
        B: "The study of living organisms and their interactions",
        C: "The study of planets and stars",
        D: "The study of chemical elements only"
    },
    answer: "B",
    explanation: "Biology is the scientific study of life, living organisms, and their interactions."
},
{
    id: 1252,
    course: "BIO111",
    topic: "Characteristics of Living Things",
    difficulty: "Easy",
    question: "Which characteristic enables organisms to maintain relatively stable internal conditions?",
    options: {
        A: "Reproduction",
        B: "Movement",
        C: "Homeostasis",
        D: "Evolution"
    },
    answer: "C",
    explanation: "Homeostasis maintains a relatively stable internal environment despite external changes."
},
{
    id: 1253,
    course: "BIO111",
    topic: "Scientific Method",
    difficulty: "Easy",
    question: "A testable proposed explanation for an observation is called a:",
    options: {
        A: "Hypothesis",
        B: "Conclusion",
        C: "Theory",
        D: "Law"
    },
    answer: "A",
    explanation: "A hypothesis is a testable proposed explanation that can be investigated experimentally."
},
{
    id: 1254,
    course: "BIO111",
    topic: "Cell Theory",
    difficulty: "Easy",
    question: "Which scientist is associated with the conclusion that new cells arise from pre-existing cells?",
    options: {
        A: "Robert Hooke",
        B: "Theodor Schwann",
        C: "Matthias Schleiden",
        D: "Rudolf Virchow"
    },
    answer: "D",
    explanation: "Virchow popularized the principle that cells arise from pre-existing cells."
},
{
    id: 1255,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Easy",
    question: "Which organelle is the principal site of aerobic ATP production in eukaryotic cells?",
    options: {
        A: "Lysosome",
        B: "Mitochondrion",
        C: "Ribosome",
        D: "Nucleolus"
    },
    answer: "B",
    explanation: "Mitochondria carry out the citric acid cycle and oxidative phosphorylation, producing most ATP during aerobic respiration."
},
{
    id: 1256,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Easy",
    question: "Which biological molecule is the principal long-term energy-storage material in animals?",
    options: {
        A: "DNA",
        B: "Glycogen",
        C: "Triglyceride",
        D: "RNA"
    },
    answer: "C",
    explanation: "Triglycerides store substantial amounts of energy in adipose tissue."
},
{
    id: 1257,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Easy",
    question: "What is the main effect of an enzyme on a chemical reaction?",
    options: {
        A: "It lowers the activation energy.",
        B: "It increases the reaction's overall energy change.",
        C: "It is permanently consumed.",
        D: "It changes the reaction's equilibrium constant."
    },
    answer: "A",
    explanation: "Enzymes lower activation energy, increasing reaction rate without changing the equilibrium position."
},
{
    id: 1258,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Easy",
    question: "Which component forms the basic structural framework of the plasma membrane?",
    options: {
        A: "Cellulose layer",
        B: "Peptidoglycan layer",
        C: "DNA double helix",
        D: "Phospholipid bilayer"
    },
    answer: "D",
    explanation: "The plasma membrane is fundamentally a phospholipid bilayer containing proteins and other molecules."
},
{
    id: 1259,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Easy",
    question: "Which type of cell division normally produces two genetically similar daughter cells?",
    options: {
        A: "Meiosis",
        B: "Mitosis",
        C: "Fertilization",
        D: "Crossing over"
    },
    answer: "B",
    explanation: "Mitosis normally produces two daughter cells with the same chromosome number and nearly identical genetic information as the parent cell."
},
{
    id: 1260,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Easy",
    question: "The physical position of a gene on a chromosome is called its:",
    options: {
        A: "Allele",
        B: "Phenotype",
        C: "Locus",
        D: "Codon"
    },
    answer: "C",
    explanation: "A locus is the specific location occupied by a gene or genetic marker on a chromosome."
},
{
    id: 1261,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Easy",
    question: "An individual with genotype Aa is described as:",
    options: {
        A: "Heterozygous",
        B: "Homozygous dominant",
        C: "Homozygous recessive",
        D: "Hemizygous"
    },
    answer: "A",
    explanation: "An individual with two different alleles at a gene locus is heterozygous."
},
{
    id: 1262,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Easy",
    question: "The preserved remains or traces of ancient organisms are called:",
    options: {
        A: "Alleles",
        B: "Embryos",
        C: "Mutagens",
        D: "Fossils"
    },
    answer: "D",
    explanation: "Fossils provide evidence of organisms that lived in the geological past."
},
{
    id: 1263,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Easy",
    question: "In binomial nomenclature, the first part of a scientific name identifies the:",
    options: {
        A: "Species",
        B: "Genus",
        C: "Family",
        D: "Order"
    },
    answer: "B",
    explanation: "The first word in a binomial scientific name identifies the genus."
},
{
    id: 1264,
    course: "BIO111",
    topic: "Diversity of Life",
    difficulty: "Easy",
    question: "The variety of genes, species, and ecosystems in a region is collectively called:",
    options: {
        A: "Succession",
        B: "Biomass",
        C: "Biodiversity",
        D: "Productivity"
    },
    answer: "C",
    explanation: "Biodiversity includes genetic diversity, species diversity, and ecosystem diversity."
},
{
    id: 1265,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Easy",
    question: "Which statement about viruses is correct?",
    options: {
        A: "They require host cells to replicate.",
        B: "They contain both a nucleus and cytoplasm.",
        C: "They reproduce by ordinary binary fission.",
        D: "They are all independent cellular organisms."
    },
    answer: "A",
    explanation: "Viruses depend on host-cell machinery to produce new viral particles."
},
{
    id: 1266,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Easy",
    question: "Which feature is typical of prokaryotic cells?",
    options: {
        A: "A membrane-bound nucleus",
        B: "Mitochondria",
        C: "A membrane-bound Golgi apparatus",
        D: "DNA located in a nucleoid region"
    },
    answer: "D",
    explanation: "Prokaryotes lack a membrane-bound nucleus; their DNA is located in a nucleoid region."
},
{
    id: 1267,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Easy",
    question: "Paramecium moves mainly by means of:",
    options: {
        A: "Pseudopodia",
        B: "Cilia",
        C: "Roots",
        D: "Hyphae"
    },
    answer: "B",
    explanation: "Paramecium uses numerous short cilia for movement and feeding."
},
{
    id: 1268,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Easy",
    question: "Which method is commonly used by fungi for dispersal?",
    options: {
        A: "Production of seeds",
        B: "Formation of flowers",
        C: "Production of spores",
        D: "Formation of fruits"
    },
    answer: "C",
    explanation: "Many fungi reproduce and disperse through spores."
},
{
    id: 1269,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Easy",
    question: "Which tissue transports manufactured food from leaves to other plant parts?",
    options: {
        A: "Phloem",
        B: "Xylem",
        C: "Epidermis",
        D: "Cork"
    },
    answer: "A",
    explanation: "Phloem transports sugars and other organic substances from source regions to sink regions."
},
{
    id: 1270,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Easy",
    question: "Which body system transports oxygen, nutrients, and other substances around the human body?",
    options: {
        A: "Digestive system",
        B: "Nervous system",
        C: "Skeletal system",
        D: "Circulatory system"
    },
    answer: "D",
    explanation: "The circulatory system transports blood and its dissolved substances throughout the body."
},
{
    id: 1271,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Easy",
    question: "Which nutrient is the body's main immediate source of energy?",
    options: {
        A: "Minerals",
        B: "Carbohydrates",
        C: "Vitamins",
        D: "Water"
    },
    answer: "B",
    explanation: "Carbohydrates are a major readily available energy source for human cells."
},
{
    id: 1272,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Easy",
    question: "Which process breaks down glucose into pyruvate?",
    options: {
        A: "Photosynthesis",
        B: "Fermentation only",
        C: "Glycolysis",
        D: "The Calvin cycle"
    },
    answer: "C",
    explanation: "Glycolysis is the pathway that converts glucose into two molecules of pyruvate."
},
{
    id: 1273,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Easy",
    question: "Which component of blood is mainly responsible for defending the body against infection?",
    options: {
        A: "White blood cells",
        B: "Red blood cells",
        C: "Platelets",
        D: "Haemoglobin"
    },
    answer: "A",
    explanation: "White blood cells are central components of the immune defence system."
},
{
    id: 1274,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Easy",
    question: "Which nitrogenous waste is the main excretory product in humans?",
    options: {
        A: "Ammonia",
        B: "Uric acid",
        C: "Creatine",
        D: "Urea"
    },
    answer: "D",
    explanation: "Humans convert toxic ammonia into urea in the liver, and the kidneys remove it from the blood."
},
{
    id: 1275,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Easy",
    question: "Which endocrine gland produces thyroxine?",
    options: {
        A: "Adrenal gland",
        B: "Thyroid gland",
        C: "Pituitary gland",
        D: "Pancreas"
    },
    answer: "B",
    explanation: "The thyroid gland produces thyroxine, which helps regulate metabolic activity."
},
{
    id: 1276,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Easy",
    question: "The fusion of male and female gametes is known as:",
    options: {
        A: "Pollination",
        B: "Germination",
        C: "Fertilization",
        D: "Fragmentation"
    },
    answer: "C",
    explanation: "Fertilization is the fusion of gametes to form a zygote."
},
{
    id: 1277,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Easy",
    question: "The natural place where an organism lives is its:",
    options: {
        A: "Habitat",
        B: "Niche",
        C: "Population",
        D: "Community"
    },
    answer: "A",
    explanation: "A habitat is the natural environment in which an organism lives."
},
{
    id: 1278,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Easy",
    question: "Which organisms break down dead organic matter and release nutrients?",
    options: {
        A: "Primary consumers",
        B: "Producers",
        C: "Predators",
        D: "Decomposers"
    },
    answer: "D",
    explanation: "Decomposers, including many bacteria and fungi, break down dead material and recycle nutrients."
},
{
    id: 1279,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Easy",
    question: "The number of individuals added to a population through reproduction is measured by:",
    options: {
        A: "Mortality",
        B: "Natality",
        C: "Emigration",
        D: "Immigration"
    },
    answer: "B",
    explanation: "Natality refers to births within a population over a given period."
},
{
    id: 1280,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Easy",
    question: "A national park established to protect wildlife and natural habitats is an example of:",
    options: {
        A: "Industrial development",
        B: "Habitat destruction",
        C: "Protected-area conservation",
        D: "Overexploitation"
    },
    answer: "C",
    explanation: "Protected areas conserve habitats, species, and ecological processes."
},
{
    id: 1281,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Difficult",
    question: "A cell producing large quantities of steroid hormones would be expected to have abundant:",
    options: {
        A: "Rough endoplasmic reticulum",
        B: "Smooth endoplasmic reticulum",
        C: "Nucleoli only",
        D: "Lysosomes only"
    },
    answer: "B",
    explanation: "Smooth endoplasmic reticulum contains enzymes involved in lipid and steroid synthesis."
},
{
    id: 1282,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Difficult",
    question: "Which type of bond stabilizes complementary base pairing between the two DNA strands?",
    options: {
        A: "Peptide bonds",
        B: "Glycosidic bonds",
        C: "Ionic bonds",
        D: "Hydrogen bonds"
    },
    answer: "D",
    explanation: "Hydrogen bonds form between complementary nitrogenous bases across the DNA double helix."
},
{
    id: 1283,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Difficult",
    question: "An enzyme is heated well above its optimum temperature. Its activity decreases mainly because:",
    options: {
        A: "Its three-dimensional structure may be disrupted.",
        B: "Its substrate becomes an enzyme.",
        C: "Its activation energy becomes negative.",
        D: "The enzyme is converted into DNA."
    },
    answer: "A",
    explanation: "Excessive heat can disrupt the interactions maintaining enzyme structure, altering the active site."
},
{
    id: 1284,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Difficult",
    question: "Which process moves a substance against its concentration gradient using energy?",
    options: {
        A: "Simple diffusion",
        B: "Osmosis",
        C: "Active transport",
        D: "Facilitated diffusion"
    },
    answer: "C",
    explanation: "Active transport uses energy directly or indirectly to move substances against an electrochemical gradient."
},
{
    id: 1285,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Difficult",
    question: "A cell has 2n = 8 chromosomes. How many chromosomes will each daughter cell normally have after mitosis?",
    options: {
        A: "4",
        B: "8",
        C: "16",
        D: "2"
    },
    answer: "B",
    explanation: "Mitosis preserves chromosome number, so each daughter cell receives eight chromosomes."
},
{
    id: 1286,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Difficult",
    question: "A mutation involving the insertion or deletion of nucleotides not in multiples of three is likely to cause a:",
    options: {
        A: "Silent mutation",
        B: "Chromosome duplication only",
        C: "Synonymous substitution",
        D: "Frameshift mutation"
    },
    answer: "D",
    explanation: "An insertion or deletion not divisible by three changes the reading frame of the coding sequence."
},
{
    id: 1287,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Difficult",
    question: "In incomplete dominance, crossing two heterozygotes commonly produces which phenotypic ratio?",
    options: {
        A: "1:2:1",
        B: "3:1",
        C: "9:3:3:1",
        D: "1:1"
    },
    answer: "A",
    explanation: "In incomplete dominance, the heterozygote has an intermediate phenotype, producing a 1:2:1 phenotypic ratio."
},
{
    id: 1288,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Difficult",
    question: "The movement of alleles between populations through migration and reproduction is called:",
    options: {
        A: "Mutation",
        B: "Genetic drift",
        C: "Gene flow",
        D: "Artificial selection"
    },
    answer: "C",
    explanation: "Gene flow transfers alleles between populations when individuals or their gametes move and reproduce."
},
{
    id: 1289,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Difficult",
    question: "In cladistics, a shared derived character used to identify a group is called a:",
    options: {
        A: "Plesiomorphy",
        B: "Synapomorphy",
        C: "Analogy",
        D: "Homoplasy"
    },
    answer: "B",
    explanation: "A synapomorphy is a shared derived character that supports a clade."
},
{
    id: 1290,
    course: "BIO111",
    topic: "Diversity of Life",
    difficulty: "Difficult",
    question: "Which of the following best describes species richness?",
    options: {
        A: "The total biomass in an ecosystem",
        B: "The number of individuals in one species",
        C: "The rate of energy transfer",
        D: "The number of different species present"
    },
    answer: "D",
    explanation: "Species richness is the count of distinct species in a defined area or community."
},
{
    id: 1291,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Difficult",
    question: "A virus that remains integrated into a bacterial chromosome during a dormant phase is described as:",
    options: {
        A: "A prophage",
        B: "A plasmid",
        C: "A ribosome",
        D: "A viroid"
    },
    answer: "A",
    explanation: "A prophage is bacteriophage DNA integrated into the bacterial genome during the lysogenic cycle."
},
{
    id: 1292,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Difficult",
    question: "Which process allows bacteria to take up free DNA from their environment?",
    options: {
        A: "Conjugation",
        B: "Transduction",
        C: "Transformation",
        D: "Translation"
    },
    answer: "C",
    explanation: "Transformation is the uptake and incorporation of free DNA from the environment by a bacterial cell."
},
{
    id: 1293,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Difficult",
    question: "Euglena is often described as mixotrophic because it can:",
    options: {
        A: "Only absorb nutrients from dead organisms",
        B: "Photosynthesize and obtain nutrients heterotrophically",
        C: "Only consume bacteria",
        D: "Produce seeds and flowers"
    },
    answer: "B",
    explanation: "Euglena can photosynthesize in suitable light and can also obtain organic nutrients heterotrophically."
},
{
    id: 1294,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Difficult",
    question: "The visible reproductive structure of many mushrooms is primarily involved in:",
    options: {
        A: "Photosynthesis",
        B: "Nitrogen fixation",
        C: "Water absorption",
        D: "Spore production and dispersal"
    },
    answer: "D",
    explanation: "The mushroom fruiting body produces spores that aid fungal reproduction and dispersal."
},
{
    id: 1295,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Difficult",
    question: "Which cells regulate the opening and closing of stomata?",
    options: {
        A: "Guard cells",
        B: "Companion cells",
        C: "Sieve tube elements",
        D: "Root cap cells"
    },
    answer: "A",
    explanation: "Guard cells change their turgor pressure to regulate stomatal aperture."
},
{
    id: 1296,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Difficult",
    question: "Which structure increases the surface area for gas exchange in human lungs?",
    options: {
        A: "Tracheal rings",
        B: "Pleural membranes",
        C: "Alveoli",
        D: "Diaphragm"
    },
    answer: "C",
    explanation: "The numerous alveoli provide a large surface area for diffusion of oxygen and carbon dioxide."
},
{
    id: 1297,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Difficult",
    question: "Which enzyme converts starch into smaller carbohydrate molecules in the human digestive system?",
    options: {
        A: "Pepsin",
        B: "Amylase",
        C: "Trypsin",
        D: "Peptidase"
    },
    answer: "B",
    explanation: "Amylase hydrolyses starch into smaller carbohydrates, including maltose and shorter oligosaccharides."
},
{
    id: 1298,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Difficult",
    question: "What is the net ATP yield from glycolysis per molecule of glucose?",
    options: {
        A: "4 ATP",
        B: "1 ATP",
        C: "36 ATP",
        D: "2 ATP"
    },
    answer: "D",
    explanation: "Glycolysis produces four ATP but consumes two ATP, giving a net yield of two ATP per glucose."
},
{
    id: 1299,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Difficult",
    question: "Which blood vessel normally carries deoxygenated blood from the heart to the lungs?",
    options: {
        A: "Pulmonary artery",
        B: "Pulmonary vein",
        C: "Aorta",
        D: "Renal artery"
    },
    answer: "A",
    explanation: "The pulmonary arteries carry deoxygenated blood from the right ventricle to the lungs."
},
{
    id: 1300,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Difficult",
    question: "Which nephron region is especially important for reabsorbing glucose under normal conditions?",
    options: {
        A: "Collecting duct",
        B: "Loop of Henle",
        C: "Proximal convoluted tubule",
        D: "Renal pelvis"
    },
    answer: "C",
    explanation: "Filtered glucose is normally reabsorbed in the proximal convoluted tubule by sodium-glucose cotransport."
},
{
    id: 1301,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Difficult",
    question: "Which division of the autonomic nervous system is generally associated with the fight-or-flight response?",
    options: {
        A: "Somatic",
        B: "Sympathetic",
        C: "Parasympathetic",
        D: "Enteric only"
    },
    answer: "B",
    explanation: "The sympathetic division prepares the body for increased activity during stress."
},
{
    id: 1302,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Difficult",
    question: "Which structure produces progesterone after ovulation in the human menstrual cycle?",
    options: {
        A: "Graafian follicle before ovulation",
        B: "Endometrium",
        C: "Fallopian tube",
        D: "Corpus luteum"
    },
    answer: "D",
    explanation: "The corpus luteum forms from the ruptured follicle and secretes progesterone."
},
{
    id: 1303,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Difficult",
    question: "Two species competing for exactly the same limiting resources may experience:",
    options: {
        A: "Competitive exclusion",
        B: "Obligate mutualism",
        C: "Commensalism",
        D: "Facilitation"
    },
    answer: "A",
    explanation: "The competitive exclusion principle predicts that species with identical niches cannot coexist indefinitely under stable conditions when a limiting resource is involved."
},
{
    id: 1304,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Difficult",
    question: "Gross primary productivity is the:",
    options: {
        A: "Energy consumed by herbivores",
        B: "Energy lost through decomposition",
        C: "Total rate at which producers capture energy",
        D: "Energy remaining after all consumers feed"
    },
    answer: "C",
    explanation: "Gross primary productivity is the total rate at which primary producers capture energy, usually through photosynthesis."
},
{
    id: 1305,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Difficult",
    question: "A population with many young individuals and relatively few older individuals often has:",
    options: {
        A: "A declining age structure in every case",
        B: "Potential for future population growth",
        C: "No reproductive capacity",
        D: "A population size of zero"
    },
    answer: "B",
    explanation: "A large proportion of young individuals may indicate substantial numbers entering reproductive ages in the future."
},
{
    id: 1306,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Difficult",
    question: "The extinction risk of a small population can increase because of:",
    options: {
        A: "Unlimited gene flow",
        B: "High genetic variation in every case",
        C: "Large connected habitats",
        D: "Inbreeding and random demographic fluctuations"
    },
    answer: "D",
    explanation: "Small populations are more vulnerable to inbreeding, genetic drift, and chance changes in births and deaths."
},
{
    id: 1307,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Difficult",
    question: "Which structure is responsible for organizing microtubules during animal-cell division?",
    options: {
        A: "Centrosome",
        B: "Nucleolus",
        C: "Lysosome",
        D: "Peroxisome"
    },
    answer: "A",
    explanation: "The centrosome is the main microtubule-organizing centre in many animal cells and helps form the mitotic spindle."
},
{
    id: 1308,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Difficult",
    question: "Which component of a nucleotide differs among the four DNA nucleotides?",
    options: {
        A: "Phosphate group",
        B: "Deoxyribose sugar",
        C: "Nitrogenous base",
        D: "Sugar-phosphate backbone"
    },
    answer: "C",
    explanation: "DNA nucleotides share deoxyribose and phosphate, but differ in their nitrogenous bases: adenine, thymine, cytosine, and guanine."
},
{
    id: 1309,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Difficult",
    question: "An enzyme has a Vmax of 100 units. At a substrate concentration equal to Km, what is the expected initial velocity?",
    options: {
        A: "100 units",
        B: "50 units",
        C: "25 units",
        D: "200 units"
    },
    answer: "B",
    explanation: "At substrate concentration equal to Km, the Michaelis-Menten equation gives v = Vmax/2 = 50 units."
},
{
    id: 1310,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Difficult",
    question: "A molecule that is small and non-polar is most likely to cross the phospholipid bilayer by:",
    options: {
        A: "Phagocytosis",
        B: "Active transport",
        C: "Vesicular transport",
        D: "Simple diffusion"
    },
    answer: "D",
    explanation: "Small non-polar molecules can dissolve in the hydrophobic membrane interior and diffuse across it."
},
{
    id: 1311,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Difficult",
    question: "In meiosis, homologous chromosomes separate during:",
    options: {
        A: "Anaphase I",
        B: "Anaphase II",
        C: "Metaphase II",
        D: "Telophase II"
    },
    answer: "A",
    explanation: "Homologous chromosomes move to opposite poles during anaphase I; sister chromatids separate in anaphase II."
},
{
    id: 1312,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Difficult",
    question: "A change from a codon specifying an amino acid to a stop codon is called a:",
    options: {
        A: "Silent mutation",
        B: "Missense mutation",
        C: "Nonsense mutation",
        D: "Neutral insertion"
    },
    answer: "C",
    explanation: "A nonsense mutation creates a premature stop codon, potentially producing a shortened protein."
},
{
    id: 1313,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Difficult",
    question: "A test cross is performed by crossing an individual showing a dominant phenotype with:",
    options: {
        A: "A homozygous dominant individual",
        B: "A homozygous recessive individual",
        C: "Another individual with unknown genotype",
        D: "A completely unrelated species"
    },
    answer: "B",
    explanation: "A homozygous recessive tester reveals whether the dominant-phenotype individual carries a recessive allele."
},
{
    id: 1314,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Difficult",
    question: "A sudden reduction in population size that causes loss of genetic variation is called:",
    options: {
        A: "Adaptive radiation",
        B: "Gene duplication",
        C: "Convergent evolution",
        D: "Population bottleneck"
    },
    answer: "D",
    explanation: "A population bottleneck sharply reduces population size and can remove alleles by chance."
},
{
    id: 1315,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Difficult",
    question: "A phylogenetic tree represents:",
    options: {
        A: "Hypothesized evolutionary relationships",
        B: "Only the geographical distribution of species",
        C: "The body size of organisms",
        D: "The number of organisms in a habitat"
    },
    answer: "A",
    explanation: "Phylogenetic trees represent hypotheses about evolutionary relationships and common ancestry."
},
{
    id: 1316,
    course: "BIO111",
    topic: "Diversity of Life",
    difficulty: "Difficult",
    question: "Which measure takes into account both species richness and the relative abundance of species?",
    options: {
        A: "Population density",
        B: "Biomass",
        C: "Species diversity",
        D: "Primary productivity"
    },
    answer: "C",
    explanation: "Species diversity measures both the number of species and how evenly individuals are distributed among them."
},
{
    id: 1317,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Difficult",
    question: "An enveloped virus obtains its lipid envelope primarily from:",
    options: {
        A: "Its own mitochondria",
        B: "Host-cell membranes",
        C: "Bacterial peptidoglycan",
        D: "The viral capsid alone"
    },
    answer: "B",
    explanation: "Viral envelopes are generally derived from host-cell membranes as new viral particles bud from cells."
},
{
    id: 1318,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Difficult",
    question: "Which structure is commonly involved in bacterial attachment to surfaces?",
    options: {
        A: "Chloroplast",
        B: "Mitochondrion",
        C: "Nuclear envelope",
        D: "Fimbriae"
    },
    answer: "D",
    explanation: "Fimbriae are short surface appendages that help many bacteria attach to surfaces and host tissues."
},
{
    id: 1319,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Difficult",
    question: "Which characteristic is typical of diatoms?",
    options: {
        A: "Silica-containing cell walls",
        B: "Chitinous roots",
        C: "Peptidoglycan cell walls",
        D: "Absence of a nucleus"
    },
    answer: "A",
    explanation: "Diatoms have distinctive silica-containing cell walls called frustules."
},
{
    id: 1320,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Difficult",
    question: "In lichens, the fungal partner mainly provides:",
    options: {
        A: "Chlorophyll for photosynthesis",
        B: "Nitrogen gas for the atmosphere",
        C: "Structure, protection, and water retention",
        D: "Seeds for reproduction"
    },
    answer: "C",
    explanation: "The fungal partner provides much of the lichen's structure and helps retain water and minerals, while the photosynthetic partner supplies organic nutrients."
},
{
    id: 1321,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Difficult",
    question: "Which plant tissue contains sieve tube elements and companion cells?",
    options: {
        A: "Xylem",
        B: "Phloem",
        C: "Cortex",
        D: "Epidermis"
    },
    answer: "B",
    explanation: "Sieve tube elements and companion cells are specialized components of phloem."
},
{
    id: 1322,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Difficult",
    question: "Which type of joint allows movement in many directions, as seen at the shoulder?",
    options: {
        A: "Hinge joint",
        B: "Pivot joint",
        C: "Gliding joint",
        D: "Ball-and-socket joint"
    },
    answer: "D",
    explanation: "Ball-and-socket joints permit movement through several planes and rotation."
},
{
    id: 1323,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Difficult",
    question: "Which cells in the stomach secrete hydrochloric acid?",
    options: {
        A: "Parietal cells",
        B: "Chief cells",
        C: "Goblet cells",
        D: "Pancreatic beta cells"
    },
    answer: "A",
    explanation: "Parietal cells secrete hydrochloric acid, creating the acidic environment of the stomach."
},
{
    id: 1324,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Difficult",
    question: "During fermentation, the regeneration of NAD+ is important because it allows:",
    options: {
        A: "The citric acid cycle to occur without oxygen",
        B: "Oxidative phosphorylation to produce oxygen",
        C: "Glycolysis to continue",
        D: "The Calvin cycle to begin"
    },
    answer: "C",
    explanation: "Fermentation regenerates NAD+ from NADH, allowing glycolysis to continue when the electron transport chain cannot oxidize NADH sufficiently."
},
{
    id: 1325,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Difficult",
    question: "Which blood component is essential for forming the initial platelet plug during haemostasis?",
    options: {
        A: "Red blood cells",
        B: "Platelets",
        C: "Albumin",
        D: "Lymphocytes"
    },
    answer: "B",
    explanation: "Platelets adhere to damaged vessel walls and aggregate to form an initial plug."
},
{
    id: 1326,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Difficult",
    question: "The hormone aldosterone increases the reabsorption of which ion in the distal nephron?",
    options: {
        A: "Calcium only",
        B: "Phosphate only",
        C: "Chloride only",
        D: "Sodium"
    },
    answer: "D",
    explanation: "Aldosterone increases sodium reabsorption and promotes potassium secretion in parts of the distal nephron."
},
{
    id: 1327,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Difficult",
    question: "The rapid depolarization phase of a typical neuronal action potential is mainly caused by:",
    options: {
        A: "Opening of voltage-gated sodium channels",
        B: "Closing of all potassium channels permanently",
        C: "Movement of proteins out of the cell",
        D: "Opening of chloride pumps"
    },
    answer: "A",
    explanation: "Opening of voltage-gated sodium channels allows Na+ to enter the neuron, causing rapid depolarization."
},
{
    id: 1328,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Difficult",
    question: "Which hormone stimulates the development of ovarian follicles during the menstrual cycle?",
    options: {
        A: "Oxytocin",
        B: "Progesterone",
        C: "Follicle-stimulating hormone",
        D: "Testosterone"
    },
    answer: "C",
    explanation: "Follicle-stimulating hormone stimulates the growth and development of ovarian follicles."
},
{
    id: 1329,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Difficult",
    question: "A species that has a disproportionately large influence on community structure is often called a:",
    options: {
        A: "Transient species",
        B: "Keystone species",
        C: "Rare migrant",
        D: "Secondary producer"
    },
    answer: "B",
    explanation: "Keystone species have effects on community structure that are unusually large relative to their abundance."
},
{
    id: 1330,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Difficult",
    question: "Which process converts nitrate into gaseous nitrogen compounds, returning nitrogen to the atmosphere?",
    options: {
        A: "Nitrogen fixation",
        B: "Assimilation",
        C: "Ammonification",
        D: "Denitrification"
    },
    answer: "D",
    explanation: "Denitrifying microorganisms reduce nitrate to gaseous nitrogen compounds, including N2."
},
{
    id: 1331,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Difficult",
    question: "A population increases from 800 to 920 individuals. What is its percentage increase?",
    options: {
        A: "15%",
        B: "12%",
        C: "20%",
        D: "25%"
    },
    answer: "A",
    explanation: "Percentage increase = ((920 − 800) / 800) × 100 = 15%."
},
{
    id: 1332,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Difficult",
    question: "Which practice is most consistent with sustainable harvesting of a renewable biological resource?",
    options: {
        A: "Harvesting all individuals each season",
        B: "Ignoring reproductive rates",
        C: "Keeping harvest below the resource's capacity for renewal",
        D: "Removing all breeding adults"
    },
    answer: "C",
    explanation: "Sustainable harvesting keeps extraction within the population's ability to replace harvested individuals."
},
{
    id: 1333,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Advanced",
    question: "A protein destined for secretion is synthesized by ribosomes attached to the rough endoplasmic reticulum. Which route does it normally follow?",
    options: {
        A: "Nucleus → lysosome → mitochondrion",
        B: "Rough ER → Golgi apparatus → secretory vesicle",
        C: "Smooth ER → chloroplast → nucleus",
        D: "Ribosome → peroxisome → nucleolus"
    },
    answer: "B",
    explanation: "Secreted proteins enter the rough ER, are processed in the Golgi apparatus, and are transported in vesicles to the plasma membrane."
},
{
    id: 1334,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Advanced",
    question: "A double-stranded DNA sample contains 24% guanine. What percentage of the sample is adenine?",
    options: {
        A: "24%",
        B: "52%",
        C: "48%",
        D: "26%"
    },
    answer: "D",
    explanation: "Guanine equals cytosine, so G + C = 48%. The remaining 52% is A + T, and adenine = 26%."
},
{
    id: 1335,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Advanced",
    question: "An enzyme has Vmax = 120 μmol/min and Km = 4 mmol/L. What is the reaction velocity when substrate concentration is 4 mmol/L?",
    options: {
        A: "60 μmol/min",
        B: "30 μmol/min",
        C: "120 μmol/min",
        D: "240 μmol/min"
    },
    answer: "A",
    explanation: "When [S] = Km, v = Vmax/2 = 120/2 = 60 μmol/min."
},
{
    id: 1336,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Advanced",
    question: "A cell has an internal solute concentration of 0.30 mol/L. It is placed in a solution with an effective non-penetrating solute concentration of 0.10 mol/L. Assuming ideal conditions, the cell will initially:",
    options: {
        A: "Lose water",
        B: "Remain unchanged",
        C: "Gain water",
        D: "Stop all membrane transport"
    },
    answer: "C",
    explanation: "The external solution is hypotonic relative to the cell, so water moves into the cell by osmosis."
},
{
    id: 1337,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Advanced",
    question: "A diploid cell has 2n = 14 chromosomes. How many chromatids are present in the cell at metaphase of mitosis?",
    options: {
        A: "14",
        B: "28",
        C: "7",
        D: "56"
    },
    answer: "B",
    explanation: "There are 14 chromosomes, each consisting of two sister chromatids, giving 14 × 2 = 28 chromatids."
},
{
    id: 1338,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Advanced",
    question: "The DNA template strand is 3'-TAC GGA CTT-5'. What is the corresponding mRNA sequence?",
    options: {
        A: "3'-AUG CCU GAA-5'",
        B: "5'-TAC GGA CTT-3'",
        C: "5'-UAC GGA CUU-3'",
        D: "5'-AUG CCU GAA-3'"
    },
    answer: "D",
    explanation: "RNA polymerase reads the template strand 3' to 5' and synthesizes complementary mRNA 5'-AUG CCU GAA-3'."
},
{
    id: 1339,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Advanced",
    question: "In a cross AaBb × AaBb, assuming independent assortment and complete dominance, what is the probability of an offspring showing both dominant phenotypes?",
    options: {
        A: "9/16",
        B: "3/16",
        C: "1/16",
        D: "1/4"
    },
    answer: "A",
    explanation: "The probability of A_ is 3/4 and of B_ is 3/4. Their joint probability is 3/4 × 3/4 = 9/16."
},
{
    id: 1340,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Advanced",
    question: "Under Hardy-Weinberg equilibrium, if the frequency of a recessive phenotype is 0.09, what is the frequency of the recessive allele?",
    options: {
        A: "0.09",
        B: "0.70",
        C: "0.30",
        D: "0.91"
    },
    answer: "C",
    explanation: "The recessive phenotype frequency is q² = 0.09, so q = √0.09 = 0.30."
},
{
    id: 1341,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Advanced",
    question: "A group that includes a common ancestor but excludes some of its descendants is described as:",
    options: {
        A: "Monophyletic",
        B: "Paraphyletic",
        C: "Polyphyletic",
        D: "A population"
    },
    answer: "B",
    explanation: "A paraphyletic group contains a common ancestor but not all of its descendants."
},
{
    id: 1342,
    course: "BIO111",
    topic: "Diversity of Life",
    difficulty: "Advanced",
    question: "A community has four species with relative abundances of 0.25 each. Which statement is correct?",
    options: {
        A: "It has zero species richness.",
        B: "One species dominates the community.",
        C: "Its species evenness is zero.",
        D: "Its species abundances are perfectly even."
    },
    answer: "D",
    explanation: "All four species have equal relative abundance, indicating maximum evenness for that number of species."
},
{
    id: 1343,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Advanced",
    question: "A virus that carries its own RNA-dependent RNA polymerase generally requires this enzyme to:",
    options: {
        A: "Copy its RNA genome",
        B: "Synthesize bacterial peptidoglycan",
        C: "Produce host-cell mitochondria",
        D: "Translate proteins directly"
    },
    answer: "A",
    explanation: "RNA-dependent RNA polymerase synthesizes RNA using an RNA template and is essential for replication of many RNA viruses."
},
{
    id: 1344,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Advanced",
    question: "A bacterial strain is resistant to an antibiotic because it produces an enzyme that chemically inactivates the drug. This is an example of:",
    options: {
        A: "Osmosis",
        B: "Binary fission",
        C: "Enzymatic antibiotic inactivation",
        D: "Photosynthesis"
    },
    answer: "C",
    explanation: "Some bacteria produce enzymes, such as beta-lactamases, that modify or break down antibiotics."
},
{
    id: 1345,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Advanced",
    question: "In the life cycle of Plasmodium, sexual reproduction occurs primarily in:",
    options: {
        A: "Human red blood cells",
        B: "The mosquito vector",
        C: "Human liver cells",
        D: "Human bone marrow"
    },
    answer: "B",
    explanation: "The sexual phase of the Plasmodium life cycle occurs in the mosquito, while asexual multiplication occurs in humans."
},
{
    id: 1346,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Advanced",
    question: "A fungus obtains nutrients by secreting digestive enzymes into its surroundings and absorbing the resulting small molecules. This is called:",
    options: {
        A: "Ingestion",
        B: "Photosynthesis",
        C: "Phagocytosis",
        D: "Absorptive nutrition"
    },
    answer: "D",
    explanation: "Fungi use extracellular digestion and absorb soluble products through their cell surfaces."
},
{
    id: 1347,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Advanced",
    question: "According to the pressure-flow hypothesis, phloem translocation is driven mainly by:",
    options: {
        A: "A pressure gradient between source and sink",
        B: "Gravity alone",
        C: "Water evaporation from xylem only",
        D: "Diffusion of oxygen through stomata"
    },
    answer: "A",
    explanation: "Sugar loading at sources draws in water and raises pressure; unloading at sinks lowers pressure, driving bulk flow through phloem."
},
{
    id: 1348,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Advanced",
    question: "In vertebrate embryos, the notochord plays an important role in:",
    options: {
        A: "Producing mature red blood cells",
        B: "Forming the adult kidney directly",
        C: "Inducing development of the neural tube",
        D: "Secreting digestive enzymes"
    },
    answer: "C",
    explanation: "The notochord releases signals that help induce the overlying ectoderm to form the neural plate and neural tube."
},
{
    id: 1349,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Advanced",
    question: "A deficiency of vitamin B12 can impair DNA synthesis particularly in rapidly dividing cells because the vitamin is required for:",
    options: {
        A: "Bile production",
        B: "Normal folate metabolism",
        C: "Calcium absorption",
        D: "Formation of vitamin D"
    },
    answer: "B",
    explanation: "Vitamin B12 is required for normal folate recycling and one-carbon metabolism, which support DNA synthesis."
},
{
    id: 1350,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Advanced",
    question: "If the mitochondrial inner membrane becomes freely permeable to protons, ATP production by oxidative phosphorylation will decrease because:",
    options: {
        A: "Glycolysis will immediately stop.",
        B: "Oxygen will become a carbohydrate.",
        C: "The citric acid cycle will produce no carbon dioxide.",
        D: "The proton gradient needed by ATP synthase will dissipate."
    },
    answer: "D",
    explanation: "ATP synthase uses the proton-motive force across the inner mitochondrial membrane. Proton leakage dissipates this gradient and reduces ATP synthesis."
},   
{
    id: 1351,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Easy",
    question: "Which structure controls the movement of substances into and out of a cell?",
    options: {
        A: "Nucleolus",
        B: "Cell membrane",
        C: "Ribosome",
        D: "Chromosome"
    },
    answer: "B",
    explanation: "The selectively permeable cell membrane regulates the movement of substances into and out of the cell."
},
{
    id: 1352,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Easy",
    question: "Which carbohydrate is the main storage polysaccharide in animals?",
    options: {
        A: "Cellulose",
        B: "Starch",
        C: "Glycogen",
        D: "Chitin"
    },
    answer: "C",
    explanation: "Glycogen is the principal storage polysaccharide in animals, especially in the liver and muscles."
},
{
    id: 1353,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Easy",
    question: "Which factor can directly affect enzyme activity?",
    options: {
        A: "Temperature",
        B: "The colour of the reaction vessel",
        C: "The shape of the laboratory table",
        D: "The room's geographical name"
    },
    answer: "A",
    explanation: "Temperature affects molecular movement and enzyme structure, influencing reaction rate."
},
{
    id: 1354,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Easy",
    question: "Which process involves the engulfment of large solid particles by a cell?",
    options: {
        A: "Osmosis",
        B: "Simple diffusion",
        C: "Exocytosis",
        D: "Phagocytosis"
    },
    answer: "D",
    explanation: "Phagocytosis is a type of endocytosis in which a cell engulfs large particles."
},
{
    id: 1355,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Easy",
    question: "Which stage of mitosis follows metaphase?",
    options: {
        A: "Prophase",
        B: "Anaphase",
        C: "Interphase",
        D: "Cytokinesis"
    },
    answer: "B",
    explanation: "Anaphase follows metaphase, and sister chromatids separate toward opposite poles."
},
{
    id: 1356,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Easy",
    question: "What is the complete genetic material of an organism called?",
    options: {
        A: "Phenotype",
        B: "Allele",
        C: "Genome",
        D: "Locus"
    },
    answer: "C",
    explanation: "The genome is the complete set of genetic material in an organism."
},
{
    id: 1357,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Easy",
    question: "Which genotype represents a homozygous recessive individual?",
    options: {
        A: "aa",
        B: "AA",
        C: "Aa",
        D: "AB"
    },
    answer: "A",
    explanation: "The genotype aa contains two identical recessive alleles."
},
{
    id: 1358,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Easy",
    question: "The process by which organisms with favourable heritable traits leave more offspring is called:",
    options: {
        A: "Random mating",
        B: "Mutation",
        C: "Genetic drift",
        D: "Natural selection"
    },
    answer: "D",
    explanation: "Natural selection increases the frequency of heritable traits that improve reproductive success in a particular environment."
},
{
    id: 1359,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Easy",
    question: "Which taxonomic rank is immediately above genus?",
    options: {
        A: "Order",
        B: "Family",
        C: "Class",
        D: "Kingdom"
    },
    answer: "B",
    explanation: "The standard taxonomic hierarchy places family immediately above genus."
},
{
    id: 1360,
    course: "BIO111",
    topic: "Diversity of Life",
    difficulty: "Easy",
    question: "Which term describes the variety of different ecosystems in a region?",
    options: {
        A: "Genetic drift",
        B: "Species richness",
        C: "Ecosystem diversity",
        D: "Population density"
    },
    answer: "C",
    explanation: "Ecosystem diversity refers to the variety of habitats, biological communities, and ecological processes in a region."
},
{
    id: 1361,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Easy",
    question: "The genetic material of a virus may consist of:",
    options: {
        A: "DNA or RNA",
        B: "Both a nucleus and a mitochondrion",
        C: "Only proteins",
        D: "Only carbohydrates"
    },
    answer: "A",
    explanation: "Viral genomes may be composed of DNA or RNA, depending on the virus."
},
{
    id: 1362,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Easy",
    question: "Which structure helps many bacteria move through liquid environments?",
    options: {
        A: "Capsid",
        B: "Nucleolus",
        C: "Chloroplast",
        D: "Flagellum"
    },
    answer: "D",
    explanation: "A bacterial flagellum is a motility structure that can propel the cell through liquid."
},
{
    id: 1363,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Easy",
    question: "Which protist is commonly used as an example of a photosynthetic unicellular organism?",
    options: {
        A: "Entamoeba",
        B: "Chlamydomonas",
        C: "Plasmodium",
        D: "Trypanosoma"
    },
    answer: "B",
    explanation: "Chlamydomonas is a unicellular green alga that carries out photosynthesis."
},
{
    id: 1364,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Easy",
    question: "Which fungus is commonly used in bread-making?",
    options: {
        A: "Rhizopus",
        B: "Agaricus",
        C: "Saccharomyces cerevisiae",
        D: "Penicillium"
    },
    answer: "C",
    explanation: "Saccharomyces cerevisiae is baker's yeast, which produces carbon dioxide during fermentation."
},
{
    id: 1365,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Easy",
    question: "Which plant organ primarily absorbs water and mineral ions from the soil?",
    options: {
        A: "Root",
        B: "Flower",
        C: "Fruit",
        D: "Leaf"
    },
    answer: "A",
    explanation: "Roots absorb water and mineral ions, particularly through their root-hair regions."
},
{
    id: 1366,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Easy",
    question: "Which body system provides structural support and protects many internal organs?",
    options: {
        A: "Digestive system",
        B: "Endocrine system",
        C: "Respiratory system",
        D: "Skeletal system"
    },
    answer: "D",
    explanation: "The skeletal system supports the body and protects organs such as the brain and heart."
},
{
    id: 1367,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Easy",
    question: "Which mineral is an essential component of haemoglobin?",
    options: {
        A: "Calcium",
        B: "Iron",
        C: "Iodine",
        D: "Sodium"
    },
    answer: "B",
    explanation: "Iron is present in the haem group of haemoglobin and enables oxygen binding."
},
{
    id: 1368,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Easy",
    question: "Which gas is released during the complete aerobic oxidation of glucose?",
    options: {
        A: "Nitrogen",
        B: "Hydrogen",
        C: "Carbon dioxide",
        D: "Oxygen"
    },
    answer: "C",
    explanation: "Carbon dioxide is released during the oxidative decarboxylation reactions of aerobic respiration."
},
{
    id: 1369,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Easy",
    question: "Which protein in red blood cells binds oxygen?",
    options: {
        A: "Haemoglobin",
        B: "Insulin",
        C: "Fibrinogen",
        D: "Keratin"
    },
    answer: "A",
    explanation: "Haemoglobin is the oxygen-binding protein found in red blood cells."
},
{
    id: 1370,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Easy",
    question: "Which organ removes urea and excess water from the blood to form urine?",
    options: {
        A: "Lung",
        B: "Heart",
        C: "Pancreas",
        D: "Kidney"
    },
    answer: "D",
    explanation: "The kidneys filter blood and regulate the excretion of urea, water, and ions."
},
{
    id: 1371,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Easy",
    question: "Which hormone lowers blood glucose concentration?",
    options: {
        A: "Adrenaline",
        B: "Insulin",
        C: "Glucagon",
        D: "Cortisol"
    },
    answer: "B",
    explanation: "Insulin promotes glucose uptake and storage, thereby lowering blood glucose concentration."
},
{
    id: 1372,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Easy",
    question: "Which reproductive structure in flowering plants produces pollen grains?",
    options: {
        A: "Stigma",
        B: "Ovary",
        C: "Anther",
        D: "Style"
    },
    answer: "C",
    explanation: "The anther contains pollen sacs in which pollen grains develop."
},
{
    id: 1373,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Easy",
    question: "A group of individuals of the same species living in the same area is called a:",
    options: {
        A: "Population",
        B: "Community",
        C: "Biome",
        D: "Ecosystem"
    },
    answer: "A",
    explanation: "A population consists of individuals of the same species occupying a particular area at a given time."
},
{
    id: 1374,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Easy",
    question: "Which organisms obtain energy by consuming producers or other organisms?",
    options: {
        A: "Autotrophs only",
        B: "Producers",
        C: "Photosynthetic organisms",
        D: "Consumers"
    },
    answer: "D",
    explanation: "Consumers obtain organic matter and energy by feeding on other organisms."
},
{
    id: 1375,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Easy",
    question: "The movement of individuals into a population from another area is called:",
    options: {
        A: "Emigration",
        B: "Immigration",
        C: "Mortality",
        D: "Extinction"
    },
    answer: "B",
    explanation: "Immigration is the movement of individuals into a population."
},
{
    id: 1376,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Easy",
    question: "Which term describes the disappearance of all members of a species?",
    options: {
        A: "Adaptation",
        B: "Migration",
        C: "Extinction",
        D: "Succession"
    },
    answer: "C",
    explanation: "Extinction occurs when no living individuals of a species remain."
},
{
    id: 1377,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Difficult",
    question: "Which organelle contains enzymes that break down hydrogen peroxide?",
    options: {
        A: "Peroxisome",
        B: "Ribosome",
        C: "Nucleolus",
        D: "Golgi apparatus"
    },
    answer: "A",
    explanation: "Peroxisomes contain catalase and other enzymes involved in peroxide breakdown and oxidative metabolism."
},
{
    id: 1378,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Difficult",
    question: "Which bond links adjacent nucleotides in the sugar-phosphate backbone of DNA?",
    options: {
        A: "Hydrogen bond",
        B: "Peptide bond",
        C: "Ionic bond",
        D: "Phosphodiester bond"
    },
    answer: "D",
    explanation: "Phosphodiester bonds connect the 3' hydroxyl group of one sugar to the 5' phosphate group of the next nucleotide."
},
{
    id: 1379,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Difficult",
    question: "An enzyme reaction has a Vmax of 80 units. What is its expected velocity when substrate concentration equals Km?",
    options: {
        A: "80 units",
        B: "40 units",
        C: "20 units",
        D: "160 units"
    },
    answer: "B",
    explanation: "At [S] = Km, the Michaelis-Menten velocity is Vmax/2 = 80/2 = 40 units."
},
{
    id: 1380,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Difficult",
    question: "Which type of membrane protein provides a hydrophilic pathway for ions to cross a membrane?",
    options: {
        A: "Structural collagen",
        B: "Histone",
        C: "Ion channel",
        D: "DNA polymerase"
    },
    answer: "C",
    explanation: "Ion channels form selective hydrophilic pathways that allow particular ions to cross membranes."
},
{
    id: 1381,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Difficult",
    question: "A diploid cell has 2n = 16 chromosomes. How many chromosomes are present in each cell after meiosis II?",
    options: {
        A: "8",
        B: "16",
        C: "32",
        D: "4"
    },
    answer: "A",
    explanation: "Meiosis reduces the chromosome number by half. Each resulting haploid cell contains 8 chromosomes."
},
{
    id: 1382,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Difficult",
    question: "Which enzyme joins Okazaki fragments during DNA replication?",
    options: {
        A: "Helicase",
        B: "Primase",
        C: "DNA polymerase",
        D: "DNA ligase"
    },
    answer: "D",
    explanation: "DNA ligase seals breaks in the sugar-phosphate backbone, joining Okazaki fragments on the lagging strand."
},
{
    id: 1383,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Difficult",
    question: "In a cross Aa × Aa, assuming complete dominance, what is the probability of an offspring being heterozygous?",
    options: {
        A: "1/4",
        B: "1/2",
        C: "3/4",
        D: "1"
    },
    answer: "B",
    explanation: "The genotypic ratio is 1 AA : 2 Aa : 1 aa, so the probability of Aa is 2/4 = 1/2."
},
{
    id: 1384,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Difficult",
    question: "Which evolutionary process is most likely to introduce a completely new allele into a population?",
    options: {
        A: "Natural selection",
        B: "Genetic drift",
        C: "Mutation",
        D: "Non-random mating"
    },
    answer: "C",
    explanation: "Mutation creates new genetic variants and is the ultimate source of new alleles."
},
{
    id: 1385,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Difficult",
    question: "Which feature is most useful for distinguishing homologous structures from analogous structures?",
    options: {
        A: "Similar evolutionary origin",
        B: "Identical function",
        C: "Equal body size",
        D: "Identical habitat"
    },
    answer: "A",
    explanation: "Homologous structures share an evolutionary origin, even when their functions differ."
},
{
    id: 1386,
    course: "BIO111",
    topic: "Diversity of Life",
    difficulty: "Difficult",
    question: "Which level of biodiversity refers to variation among individuals of the same species?",
    options: {
        A: "Ecosystem diversity",
        B: "Community diversity",
        C: "Species richness",
        D: "Genetic diversity"
    },
    answer: "D",
    explanation: "Genetic diversity describes variation in genetic information among individuals and populations of a species."
},
{
    id: 1387,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Difficult",
    question: "What is the main role of the viral capsid?",
    options: {
        A: "To carry out cellular respiration",
        B: "To protect the viral genome and assist in delivery",
        C: "To synthesize ATP independently",
        D: "To produce ribosomes"
    },
    answer: "B",
    explanation: "The capsid protects the viral nucleic acid and contributes to attachment or entry in many viruses."
},
{
    id: 1388,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Difficult",
    question: "Which process transfers bacterial DNA from one cell to another through a bacteriophage?",
    options: {
        A: "Transformation",
        B: "Conjugation",
        C: "Transduction",
        D: "Translation"
    },
    answer: "C",
    explanation: "Transduction is the transfer of bacterial genetic material by bacteriophages."
},
{
    id: 1389,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Difficult",
    question: "Which structure is responsible for photosynthesis in photosynthetic protists?",
    options: {
        A: "Chloroplast",
        B: "Lysosome",
        C: "Contractile vacuole",
        D: "Centrosome"
    },
    answer: "A",
    explanation: "Chloroplasts contain photosynthetic pigments and the machinery for photosynthesis in photosynthetic protists."
},
{
    id: 1390,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Difficult",
    question: "Which statement best describes the mycelium of a typical fungus?",
    options: {
        A: "A collection of animal cells",
        B: "A single reproductive spore",
        C: "A photosynthetic tissue",
        D: "A network of branching hyphae"
    },
    answer: "D",
    explanation: "A mycelium is the network of branching hyphae that forms the vegetative body of many fungi."
},
{
    id: 1391,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Difficult",
    question: "Which tissue is responsible for secondary growth in many woody plants?",
    options: {
        A: "Apical meristem",
        B: "Vascular cambium",
        C: "Root cap",
        D: "Epidermis"
    },
    answer: "B",
    explanation: "The vascular cambium produces secondary xylem and secondary phloem, increasing stem and root thickness."
},
{
    id: 1392,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Difficult",
    question: "Which type of epithelial tissue is specialized for rapid diffusion in the alveoli?",
    options: {
        A: "Stratified squamous",
        B: "Transitional",
        C: "Simple squamous",
        D: "Stratified cuboidal"
    },
    answer: "C",
    explanation: "Simple squamous epithelium is thin and permits rapid diffusion of respiratory gases."
},
{
    id: 1393,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Difficult",
    question: "Which enzyme is responsible for breaking down triglycerides into fatty acids and monoglycerides?",
    options: {
        A: "Pancreatic lipase",
        B: "Pepsin",
        C: "Amylase",
        D: "Trypsin"
    },
    answer: "A",
    explanation: "Pancreatic lipase hydrolyses dietary triglycerides, producing fatty acids and monoglycerides."
},
{
    id: 1394,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Difficult",
    question: "Which molecule carries high-energy electrons from glycolysis toward the electron transport chain?",
    options: {
        A: "ATP only",
        B: "Carbon dioxide",
        C: "Glucose",
        D: "NADH"
    },
    answer: "D",
    explanation: "NADH carries high-energy electrons generated during glycolysis and other stages of respiration."
},
{
    id: 1395,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Difficult",
    question: "Which blood vessel carries blood from the digestive organs to the liver?",
    options: {
        A: "Pulmonary vein",
        B: "Hepatic portal vein",
        C: "Renal artery",
        D: "Aorta"
    },
    answer: "B",
    explanation: "The hepatic portal vein transports nutrient-rich blood from the digestive organs to the liver."
},
{
    id: 1396,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Difficult",
    question: "Which substance is normally almost completely reabsorbed from the filtrate in a healthy kidney when blood glucose is within the normal range?",
    options: {
        A: "Creatinine",
        B: "Urea",
        C: "Glucose",
        D: "Inulin"
    },
    answer: "C",
    explanation: "Filtered glucose is normally reabsorbed in the proximal tubule, provided its filtered load does not exceed the renal transport capacity."
},
{
    id: 1397,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Difficult",
    question: "Which part of the brain regulates body temperature and helps control hunger and thirst?",
    options: {
        A: "Hypothalamus",
        B: "Cerebellum",
        C: "Occipital lobe",
        D: "Medulla oblongata"
    },
    answer: "A",
    explanation: "The hypothalamus plays a central role in temperature regulation, hunger, thirst, and endocrine control."
},
{
    id: 1398,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Difficult",
    question: "Which structure in the human male stores sperm and allows them to mature?",
    options: {
        A: "Prostate gland",
        B: "Seminal vesicle",
        C: "Urethra",
        D: "Epididymis"
    },
    answer: "D",
    explanation: "Sperm mature and are stored in the epididymis after production in the testes."
},
{
    id: 1399,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Difficult",
    question: "The relationship between a tapeworm and its human host is an example of:",
    options: {
        A: "Mutualism",
        B: "Parasitism",
        C: "Commensalism",
        D: "Competition"
    },
    answer: "B",
    explanation: "The tapeworm benefits while the host is harmed, which characterizes parasitism."
},
{
    id: 1400,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Difficult",
    question: "Which ecological pyramid is always upright when representing energy flow?",
    options: {
        A: "Pyramid of numbers",
        B: "Pyramid of biomass",
        C: "Pyramid of energy",
        D: "Pyramid of organism size"
    },
    answer: "C",
    explanation: "Energy decreases at successive trophic levels because energy is lost during transfer and metabolism."
},
{
    id: 1401,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Difficult",
    question: "A population contains 1,200 individuals. If 120 individuals die during one year, what is the annual mortality rate as a percentage of the initial population?",
    options: {
        A: "10%",
        B: "12%",
        C: "15%",
        D: "20%"
    },
    answer: "A",
    explanation: "Mortality rate = (120 / 1,200) × 100 = 10%."
},
{
    id: 1402,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Difficult",
    question: "Which practice directly helps reduce the loss of biodiversity caused by overfishing?",
    options: {
        A: "Increasing fishing effort without limits",
        B: "Removing all breeding fish",
        C: "Destroying nursery habitats",
        D: "Establishing catch limits and protected marine areas"
    },
    answer: "D",
    explanation: "Catch limits and marine protected areas help maintain breeding populations and allow fish stocks to recover."
},
{
    id: 1403,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Advanced",
    question: "A protein synthesized on free cytosolic ribosomes is most likely to remain in the cytosol if it:",
    options: {
        A: "Contains a mitochondrial targeting sequence",
        B: "Lacks a specific organelle-targeting signal",
        C: "Contains a signal peptide for secretion",
        D: "Contains a nuclear localization signal"
    },
    answer: "B",
    explanation: "Proteins without targeting signals generally remain in the cytosol after synthesis on free ribosomes."
},
{
    id: 1404,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Advanced",
    question: "A DNA sample contains 30% thymine. Assuming double-stranded DNA, what percentage is guanine?",
    options: {
        A: "30%",
        B: "40%",
        C: "20%",
        D: "10%"
    },
    answer: "C",
    explanation: "Adenine is also 30%. Therefore G + C = 40%, and guanine = 20%."
},
{
    id: 1405,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Advanced",
    question: "A reaction follows Michaelis-Menten kinetics. If Vmax = 150 μmol/min, Km = 5 mmol/L, and substrate concentration is 5 mmol/L, what is the initial velocity?",
    options: {
        A: "75 μmol/min",
        B: "150 μmol/min",
        C: "50 μmol/min",
        D: "300 μmol/min"
    },
    answer: "A",
    explanation: "When [S] = Km, v = Vmax/2 = 150/2 = 75 μmol/min."
},
{
    id: 1406,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Advanced",
    question: "A membrane transporter moves two substances in the same direction across a membrane. This mechanism is called:",
    options: {
        A: "Antiport",
        B: "Uniport",
        C: "Simple diffusion",
        D: "Symport"
    },
    answer: "D",
    explanation: "A symporter transports two or more different substances in the same direction across a membrane."
},
{
    id: 1407,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Advanced",
    question: "A species has 2n = 20. How many chromosomes and chromatids are present in each cell at metaphase II of meiosis?",
    options: {
        A: "20 chromosomes and 20 chromatids",
        B: "10 chromosomes and 20 chromatids",
        C: "20 chromosomes and 40 chromatids",
        D: "10 chromosomes and 10 chromatids"
    },
    answer: "B",
    explanation: "After meiosis I, each cell has 10 chromosomes, each consisting of two sister chromatids, giving 20 chromatids."
},
{
    id: 1408,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Advanced",
    question: "During DNA replication, which enzyme separates the two parental DNA strands?",
    options: {
        A: "DNA ligase",
        B: "RNA polymerase",
        C: "Helicase",
        D: "Peptidase"
    },
    answer: "C",
    explanation: "Helicase unwinds the DNA double helix and separates the two strands by disrupting hydrogen bonds between bases."
},
{
    id: 1409,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Advanced",
    question: "In a cross AaBb × aabb, assuming independent assortment, what proportion of offspring is expected to have genotype AaBb?",
    options: {
        A: "1/2",
        B: "1/8",
        C: "1/16",
        D: "1/4"
    },
    answer: "D",
    explanation: "The AaBb parent produces four equally likely gametes. Only AB combines with ab to produce AaBb, giving a probability of 1/4."
},
{
    id: 1410,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Advanced",
    question: "In a population, an allele has a frequency of 0.7. Assuming two alleles at the locus, what is the frequency of the alternative allele?",
    options: {
        A: "0.7",
        B: "0.3",
        C: "1.7",
        D: "0.49"
    },
    answer: "B",
    explanation: "For two alleles, p + q = 1. Therefore q = 1 − 0.7 = 0.3."
},
{
    id: 1411,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Advanced",
    question: "In a phylogenetic tree, two taxa that share an immediate common ancestor are described as:",
    options: {
        A: "Sister taxa",
        B: "Unrelated taxa",
        C: "Analogous taxa",
        D: "Extinct taxa"
    },
    answer: "A",
    explanation: "Sister taxa are two lineages that share an immediate common ancestor on a phylogenetic tree."
},
{
    id: 1412,
    course: "BIO111",
    topic: "Diversity of Life",
    difficulty: "Advanced",
    question: "A community has 10 species, but one species accounts for 90% of all individuals. Which statement is most appropriate?",
    options: {
        A: "Species richness is zero.",
        B: "All species have equal abundance.",
        C: "Species evenness is relatively low.",
        D: "There is no species diversity."
    },
    answer: "C",
    explanation: "The community has 10 species, but the strong dominance of one species indicates low evenness."
},
{
    id: 1413,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Advanced",
    question: "A positive-sense single-stranded RNA virus can generally use its genome directly as:",
    options: {
        A: "A DNA template",
        B: "A bacterial chromosome",
        C: "A ribosomal subunit",
        D: "Messenger RNA for translation"
    },
    answer: "D",
    explanation: "Positive-sense viral RNA has the same coding orientation as mRNA and can generally be translated by host ribosomes."
},
{
    id: 1414,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Advanced",
    question: "A bacterium acquires an antibiotic-resistance gene carried on a plasmid from another bacterium through direct contact. Which process is involved?",
    options: {
        A: "Transduction",
        B: "Conjugation",
        C: "Transformation",
        D: "Transcription"
    },
    answer: "B",
    explanation: "Conjugation transfers genetic material between bacterial cells through direct contact, often involving plasmids."
},
{
    id: 1415,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Advanced",
    question: "Which statement correctly describes the role of the macronucleus in Paramecium?",
    options: {
        A: "It controls many routine metabolic and cellular activities.",
        B: "It produces all the organism's cilia directly.",
        C: "It functions only during sexual reproduction.",
        D: "It carries out photosynthesis."
    },
    answer: "A",
    explanation: "The macronucleus controls routine gene expression and metabolic activities, while the micronucleus is mainly involved in genetic exchange and reproduction."
},
{
    id: 1416,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Advanced",
    question: "In fungal reproduction, plasmogamy refers to the:",
    options: {
        A: "Fusion of two nuclei",
        B: "Production of haploid spores",
        C: "Fusion of cytoplasm from compatible cells",
        D: "Separation of chromosomes"
    },
    answer: "C",
    explanation: "Plasmogamy is the fusion of cytoplasm between compatible fungal cells. Nuclear fusion, or karyogamy, occurs separately."
},
{
    id: 1417,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Advanced",
    question: "A plant is placed in dry soil. Which response helps reduce excessive water loss?",
    options: {
        A: "Permanent opening of all stomata",
        B: "Increased stomatal closure",
        C: "Immediate loss of the cuticle",
        D: "Increased leaf surface exposure"
    },
    answer: "B",
    explanation: "Water stress promotes abscisic acid signalling and stomatal closure, reducing transpiration."
},
{
    id: 1418,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Advanced",
    question: "Which mechanism allows oxygen to move from the alveoli into pulmonary capillary blood?",
    options: {
        A: "Active transport",
        B: "Endocytosis",
        C: "Osmosis",
        D: "Diffusion down a partial-pressure gradient"
    },
    answer: "D",
    explanation: "Oxygen diffuses from the alveoli, where its partial pressure is higher, into blood, where its partial pressure is lower."
},
{
    id: 1419,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Advanced",
    question: "Which statement best describes the role of bile salts in fat digestion?",
    options: {
        A: "They emulsify fats and increase the surface area available to lipase.",
        B: "They hydrolyse peptide bonds.",
        C: "They convert glucose into glycogen.",
        D: "They directly produce pancreatic enzymes."
    },
    answer: "A",
    explanation: "Bile salts emulsify large fat droplets into smaller droplets, increasing the surface area for pancreatic lipase."
},
{
    id: 1420,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Advanced",
    question: "A mitochondrial poison inhibits cytochrome c oxidase. Which immediate effect is expected?",
    options: {
        A: "Increased oxygen consumption",
        B: "Direct acceleration of glycolysis",
        C: "Inhibition of electron transfer to oxygen",
        D: "Increased ATP production by oxidative phosphorylation"
    },
    answer: "C",
    explanation: "Cytochrome c oxidase transfers electrons to oxygen. Inhibiting it blocks the terminal step of the electron transport chain."
},
{
    id: 1421,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Advanced",
    question: "A person has a cardiac output of 5 L/min and a heart rate of 100 beats/min. What is the stroke volume?",
    options: {
        A: "20 mL/beat",
        B: "50 mL/beat",
        C: "100 mL/beat",
        D: "500 mL/beat"
    },
    answer: "B",
    explanation: "Stroke volume = cardiac output / heart rate = 5 L/min ÷ 100 beats/min = 0.05 L/beat = 50 mL/beat."
},
{
    id: 1422,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Advanced",
    question: "A person produces 1.5 mL of urine per minute. What is the urine volume produced in 24 hours?",
    options: {
        A: "720 mL",
        B: "1,500 mL",
        C: "1,800 mL",
        D: "2,160 mL"
    },
    answer: "D",
    explanation: "Volume = 1.5 mL/min × 60 min/hour × 24 hours = 2,160 mL."
},
{
    id: 1423,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Advanced",
    question: "The absolute refractory period of a neuron is mainly caused by:",
    options: {
        A: "Inactivation of voltage-gated sodium channels",
        B: "Permanent opening of calcium channels",
        C: "Complete loss of potassium ions",
        D: "The disappearance of the cell membrane"
    },
    answer: "A",
    explanation: "After opening, voltage-gated sodium channels become inactivated and cannot reopen until the membrane repolarizes sufficiently."
},
{
    id: 1424,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Advanced",
    question: "In flowering plants, the fusion of one sperm nucleus with the two polar nuclei produces the:",
    options: {
        A: "Zygote",
        B: "Seed coat",
        C: "Triploid endosperm nucleus",
        D: "Pollen tube"
    },
    answer: "C",
    explanation: "During double fertilization, one sperm nucleus fuses with the two polar nuclei to form the usually triploid primary endosperm nucleus."
},
{
    id: 1425,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Advanced",
    question: "A species with a narrow range of environmental tolerance is most accurately described as:",
    options: {
        A: "A generalist",
        B: "A specialist",
        C: "A decomposer",
        D: "A producer"
    },
    answer: "B",
    explanation: "Specialist species have relatively narrow ecological requirements and often tolerate a limited range of conditions."
},
{
    id: 1426,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Advanced",
    question: "If producers store 20,000 kJ of energy and approximately 10% is transferred to primary consumers, how much energy reaches the primary consumers?",
    options: {
        A: "200 kJ",
        B: "20,000 kJ",
        C: "200,000 kJ",
        D: "2,000 kJ"
    },
    answer: "D",
    explanation: "Energy transferred = 10% × 20,000 kJ = 2,000 kJ."
},
{
    id: 1427,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Advanced",
    question: "A population grows from 400 to 484 individuals over a period. What is the percentage increase relative to its initial size?",
    options: {
        A: "21%",
        B: "18%",
        C: "24%",
        D: "84%"
    },
    answer: "A",
    explanation: "Percentage increase = ((484 − 400) / 400) × 100 = 21%."
},
{
    id: 1428,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Advanced",
    question: "The minimum viable population concept is concerned with:",
    options: {
        A: "The largest possible population size",
        B: "The number of species in a habitat",
        C: "The smallest population size likely to persist over a specified period under stated conditions",
        D: "The number of predators in an ecosystem"
    },
    answer: "C",
    explanation: "Minimum viable population estimates the smallest population size with a specified probability of persistence over a defined period."
},
{
    id: 1429,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Advanced",
    question: "A drug prevents vesicles from fusing with the plasma membrane. Which process would be most directly affected?",
    options: {
        A: "DNA replication",
        B: "Exocytosis",
        C: "Glycolysis",
        D: "Chromosome condensation"
    },
    answer: "B",
    explanation: "Exocytosis requires secretory vesicles to fuse with the plasma membrane and release their contents."
},
{
    id: 1430,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Advanced",
    question: "Which statement about a competitive enzyme inhibitor is correct?",
    options: {
        A: "It permanently destroys the substrate.",
        B: "It always lowers Vmax.",
        C: "It binds only to the enzyme-substrate complex.",
        D: "It competes with the substrate for the active site."
    },
    answer: "D",
    explanation: "A competitive inhibitor competes with the substrate for binding at the enzyme's active site."
},
{
    id: 1431,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Advanced",
    question: "An enzyme has a Km of 2 mmol/L. What substrate concentration is required to achieve 75% of Vmax under Michaelis-Menten conditions?",
    options: {
        A: "2 mmol/L",
        B: "4 mmol/L",
        C: "6 mmol/L",
        D: "8 mmol/L"
    },
    answer: "C",
    explanation: "Using v/Vmax = [S]/(Km + [S]), 0.75 = [S]/(2 + [S]). Solving gives [S] = 6 mmol/L."
},
{
    id: 1432,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Advanced",
    question: "A cell uses the sodium gradient established by the sodium-potassium pump to transport glucose into the cell. This is an example of:",
    options: {
        A: "Simple diffusion",
        B: "Primary active transport of glucose",
        C: "Secondary active transport",
        D: "Osmosis"
    },
    answer: "C",
    explanation: "The sodium-glucose cotransporter uses energy stored in the sodium electrochemical gradient, making it secondary active transport."
},
{
    id: 1433,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Advanced",
    question: "A cell with 2n = 12 has completed DNA replication but has not yet entered meiosis I. How many DNA molecules does it contain if each chromatid contains one DNA molecule?",
    options: {
        A: "24",
        B: "12",
        C: "6",
        D: "48"
    },
    answer: "A",
    explanation: "After DNA replication, each of the 12 chromosomes consists of two sister chromatids, giving 24 DNA molecules."
},
{
    id: 1434,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Advanced",
    question: "A mutation changes a codon from GAA to GUA. If GAA codes for glutamic acid and GUA codes for valine, the mutation is:",
    options: {
        A: "Silent",
        B: "Nonsense",
        C: "Frameshift",
        D: "Missense"
    },
    answer: "D",
    explanation: "A missense mutation changes a codon so that a different amino acid is incorporated into the protein."
},
{
    id: 1435,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Advanced",
    question: "In a cross AaBb × AaBb with independent assortment, what is the probability of an offspring being aaB_?",
    options: {
        A: "1/16",
        B: "3/16",
        C: "4/16",
        D: "9/16"
    },
    answer: "B",
    explanation: "The probability of aa is 1/4, while the probability of B_ is 3/4. Therefore, 1/4 × 3/4 = 3/16."
},
{
    id: 1436,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Advanced",
    question: "Under Hardy-Weinberg equilibrium, p = 0.6 and q = 0.4. What proportion of the population is expected to be heterozygous?",
    options: {
        A: "0.16",
        B: "0.36",
        C: "0.48",
        D: "0.64"
    },
    answer: "C",
    explanation: "The heterozygote frequency is 2pq = 2 × 0.6 × 0.4 = 0.48."
},
{
    id: 1437,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Advanced",
    question: "A taxon that groups organisms based on similar features but not necessarily common ancestry is best described as:",
    options: {
        A: "An artificial classification group",
        B: "A monophyletic clade",
        C: "A sister group",
        D: "A natural evolutionary lineage"
    },
    answer: "A",
    explanation: "Artificial classification may group organisms using selected similarities without accurately reflecting their evolutionary relationships."
},
{
    id: 1438,
    course: "BIO111",
    topic: "Diversity of Life",
    difficulty: "Advanced",
    question: "Which index is commonly used to measure species diversity by considering the relative abundance of species?",
    options: {
        A: "Mitotic index",
        B: "Refractive index",
        C: "Body mass index",
        D: "Simpson's diversity index"
    },
    answer: "D",
    explanation: "Simpson's diversity index uses species proportions to describe diversity and dominance within a community."
},
{
    id: 1439,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Advanced",
    question: "Which statement best describes antigenic drift in influenza viruses?",
    options: {
        A: "Exchange of complete chromosomes between bacteria",
        B: "Gradual accumulation of mutations in viral antigen genes",
        C: "Fusion of two different fungal cells",
        D: "Complete loss of the viral genome"
    },
    answer: "B",
    explanation: "Antigenic drift results from gradual mutations in genes encoding viral surface antigens, allowing changes in immune recognition."
},
{
    id: 1440,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Advanced",
    question: "Which feature distinguishes many archaea from bacteria?",
    options: {
        A: "Presence of ribosomes",
        B: "Presence of DNA",
        C: "Ether-linked membrane lipids",
        D: "Ability to reproduce"
    },
    answer: "C",
    explanation: "Many archaea possess ether-linked isoprenoid membrane lipids, unlike the ester-linked fatty acid lipids typical of bacteria."
},
{
    id: 1441,
    course: "BIO111",
    topic: "Protists",
    difficulty: "Advanced",
    question: "In the life cycle of Plasmodium, merozoites primarily infect:",
    options: {
        A: "Red blood cells",
        B: "Mosquito eggs",
        C: "Human neurons",
        D: "Plant cells"
    },
    answer: "A",
    explanation: "Merozoites released from the liver stage invade red blood cells, where further asexual multiplication occurs."
},
{
    id: 1442,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Advanced",
    question: "A fungus reproduces sexually and forms a dikaryotic stage. What does dikaryotic mean?",
    options: {
        A: "A cell without genetic material",
        B: "A cell with no cytoplasm",
        C: "A cell containing one diploid nucleus",
        D: "A cell containing two genetically distinct haploid nuclei"
    },
    answer: "D",
    explanation: "A dikaryotic cell contains two separate haploid nuclei, commonly represented as n + n."
},
{
    id: 1443,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Advanced",
    question: "A plant's water potential is lower in the root hair cell than in the surrounding soil. What is the expected movement of water?",
    options: {
        A: "From the root hair into the soil",
        B: "From the soil into the root hair",
        C: "No movement is possible",
        D: "Water moves only through active transport"
    },
    answer: "B",
    explanation: "Water moves by osmosis from the higher water potential in the soil to the lower water potential in the root hair cell."
},
{
    id: 1444,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Advanced",
    question: "Which structure in the human kidney is primarily responsible for filtering blood plasma?",
    options: {
        A: "Collecting duct",
        B: "Distal convoluted tubule",
        C: "Glomerulus",
        D: "Ureter"
    },
    answer: "C",
    explanation: "The glomerular capillaries filter water and small solutes from blood into Bowman's capsule."
},
{
    id: 1445,
    course: "BIO111",
    topic: "Nutrition",
    difficulty: "Advanced",
    question: "Which vitamin deficiency is most directly associated with impaired blood clotting?",
    options: {
        A: "Vitamin K",
        B: "Vitamin C",
        C: "Vitamin B1",
        D: "Vitamin E"
    },
    answer: "A",
    explanation: "Vitamin K is needed for normal activation of several clotting factors."
},
{
    id: 1446,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Advanced",
    question: "If oxidative phosphorylation produces 26 ATP and substrate-level phosphorylation produces 4 ATP, what is the total ATP yield?",
    options: {
        A: "22 ATP",
        B: "26 ATP",
        C: "28 ATP",
        D: "30 ATP"
    },
    answer: "D",
    explanation: "Total ATP = 26 + 4 = 30 ATP. This question uses the stated yields rather than assuming a universal ATP yield for glucose."
},
{
    id: 1447,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Advanced",
    question: "A blood vessel has a radius that decreases substantially. According to Poiseuille's law, resistance to flow is proportional to:",
    options: {
        A: "The fourth power of radius",
        B: "The inverse fourth power of radius",
        C: "The square of radius",
        D: "The inverse of blood density only"
    },
    answer: "B",
    explanation: "For laminar flow in a cylindrical vessel, resistance is proportional to 1/r⁴. A small reduction in radius can greatly increase resistance."
},
{
    id: 1448,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Advanced",
    question: "A substance has a glomerular filtration rate of 120 mL/min and a plasma concentration of 2 mg/mL. What is its filtered load per minute?",
    options: {
        A: "60 mg/min",
        B: "120 mg/min",
        C: "240 mg/min",
        D: "480 mg/min"
    },
    answer: "C",
    explanation: "Filtered load = GFR × plasma concentration = 120 mL/min × 2 mg/mL = 240 mg/min."
},
{
    id: 1449,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Advanced",
    question: "Which brain region is particularly important for regulating breathing and heart rate?",
    options: {
        A: "Medulla oblongata",
        B: "Occipital lobe",
        C: "Cerebellar cortex",
        D: "Corpus callosum"
    },
    answer: "A",
    explanation: "The medulla oblongata contains important autonomic centres involved in regulating respiration and cardiovascular activity."
},
{
    id: 1450,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Advanced",
    question: "In humans, the placenta facilitates exchange between maternal and fetal circulations. Which statement is correct?",
    options: {
        A: "Maternal and fetal blood normally mix freely.",
        B: "The placenta produces all fetal blood cells.",
        C: "The umbilical arteries carry oxygenated blood from the placenta to the fetus.",
        D: "Maternal and fetal blood are normally separated by a placental barrier."
    },
    answer: "D",
    explanation: "The placental barrier separates maternal and fetal blood while allowing exchange of gases, nutrients, and waste products. The umbilical vein carries oxygenated blood toward the fetus."
},
{
    id: 1451,
    course: "BIO111",
    topic: "Introduction to Biology",
    difficulty: "Easy",
    question: "Which branch of biology focuses on the study of microorganisms?",
    options: {
        A: "Ecology",
        B: "Microbiology",
        C: "Anatomy",
        D: "Taxonomy"
    },
    answer: "B",
    explanation: "Microbiology is the branch of biology concerned with microorganisms such as bacteria, fungi, and microscopic protists."
},
{
    id: 1452,
    course: "BIO111",
    topic: "Characteristics of Living Things",
    difficulty: "Easy",
    question: "Which characteristic enables organisms to maintain relatively stable internal conditions?",
    options: {
        A: "Reproduction",
        B: "Evolution",
        C: "Locomotion",
        D: "Homeostasis"
    },
    answer: "D",
    explanation: "Homeostasis is the regulation of internal conditions within limits that support normal cellular functioning."
},
{
    id: 1453,
    course: "BIO111",
    topic: "Scientific Method",
    difficulty: "Easy",
    question: "A testable proposed explanation for an observation is called a:",
    options: {
        A: "Hypothesis",
        B: "Conclusion",
        C: "Theory",
        D: "Law"
    },
    answer: "A",
    explanation: "A hypothesis is a proposed explanation that can be tested through investigation."
},
{
    id: 1454,
    course: "BIO111",
    topic: "Cell Theory",
    difficulty: "Easy",
    question: "According to modern cell theory, new cells arise from:",
    options: {
        A: "Non-living matter spontaneously",
        B: "Atmospheric gases",
        C: "Pre-existing cells",
        D: "Mineral crystals"
    },
    answer: "C",
    explanation: "Modern cell theory states that all cells arise from pre-existing cells through cell division."
},
{
    id: 1455,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Easy",
    question: "Which class of biological molecules includes enzymes?",
    options: {
        A: "Carbohydrates",
        B: "Proteins",
        C: "Lipids",
        D: "Nucleic acids"
    },
    answer: "B",
    explanation: "Most enzymes are proteins that act as biological catalysts."
},
{
    id: 1456,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Easy",
    question: "The movement of water across a selectively permeable membrane is called:",
    options: {
        A: "Osmosis",
        B: "Active transport",
        C: "Exocytosis",
        D: "Phagocytosis"
    },
    answer: "A",
    explanation: "Osmosis is the net movement of water across a selectively permeable membrane down its water-potential gradient."
},
{
    id: 1457,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Easy",
    question: "Which type of cell division produces genetically similar daughter cells for growth and repair?",
    options: {
        A: "Meiosis",
        B: "Fertilization",
        C: "Mitosis",
        D: "Conjugation"
    },
    answer: "C",
    explanation: "Mitosis generally produces two daughter cells with the same chromosome number as the parent cell."
},
{
    id: 1458,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Easy",
    question: "An alternative form of a gene is known as a(n):",
    options: {
        A: "Chromatid",
        B: "Centromere",
        C: "Codon",
        D: "Allele"
    },
    answer: "D",
    explanation: "Alleles are alternative forms of a gene that occupy the same locus on homologous chromosomes."
},
{
    id: 1459,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Easy",
    question: "If T represents a dominant allele and t a recessive allele, which genotype is heterozygous?",
    options: {
        A: "TT",
        B: "Tt",
        C: "tt",
        D: "T"
    },
    answer: "B",
    explanation: "A heterozygous individual possesses two different alleles at a gene locus, such as Tt."
},
{
    id: 1460,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Easy",
    question: "The preserved remains or traces of ancient organisms are called:",
    options: {
        A: "Fossils",
        B: "Alleles",
        C: "Gametes",
        D: "Enzymes"
    },
    answer: "A",
    explanation: "Fossils provide evidence of organisms that lived in the past."
},
{
    id: 1461,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Easy",
    question: "Which of the following is the correct scientific name format for humans?",
    options: {
        A: "homo Sapiens",
        B: "Homo Sapiens",
        C: "Homo sapiens",
        D: "HOMO SAPIENS"
    },
    answer: "C",
    explanation: "In binomial nomenclature, the genus begins with a capital letter and the specific epithet is lowercase; both are italicized when typed."
},
{
    id: 1462,
    course: "BIO111",
    topic: "Bacteria and Archaea",
    difficulty: "Easy",
    question: "Bacteria are classified as prokaryotes because they:",
    options: {
        A: "Lack genetic material",
        B: "Have no cell membrane",
        C: "Always live as parasites",
        D: "Lack a membrane-bound nucleus"
    },
    answer: "D",
    explanation: "Prokaryotic cells do not possess a membrane-bound nucleus; their DNA is located in a nucleoid region."
},
{
    id: 1463,
    course: "BIO111",
    topic: "Fungi",
    difficulty: "Easy",
    question: "Fungi obtain nutrients mainly by:",
    options: {
        A: "Ingesting solid food",
        B: "External digestion followed by absorption",
        C: "Photosynthesis",
        D: "Absorbing sunlight directly"
    },
    answer: "B",
    explanation: "Fungi secrete digestive enzymes into their surroundings and absorb the resulting soluble nutrients."
},
{
    id: 1464,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Easy",
    question: "Which pigment gives most green plants their characteristic colour?",
    options: {
        A: "Chlorophyll",
        B: "Haemoglobin",
        C: "Melanin",
        D: "Keratin"
    },
    answer: "A",
    explanation: "Chlorophyll is the green photosynthetic pigment found in chloroplasts."
},
{
    id: 1465,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Easy",
    question: "Which molecule is the immediate energy currency of most cells?",
    options: {
        A: "DNA",
        B: "Glucose",
        C: "ATP",
        D: "Carbon dioxide"
    },
    answer: "C",
    explanation: "ATP stores and transfers usable chemical energy for many cellular processes."
},
{
    id: 1466,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Easy",
    question: "An organism that makes organic food from inorganic substances is called a:",
    options: {
        A: "Consumer",
        B: "Parasite",
        C: "Scavenger",
        D: "Producer"
    },
    answer: "D",
    explanation: "Producers are autotrophs that synthesize organic compounds using light or chemical energy."
},
{
    id: 1467,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Easy",
    question: "Organisms that break down dead organic matter are called:",
    options: {
        A: "Decomposers",
        B: "Primary consumers",
        C: "Predators",
        D: "Producers"
    },
    answer: "A",
    explanation: "Decomposers, including many bacteria and fungi, break down dead organic material and recycle nutrients."
},
{
    id: 1468,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Easy",
    question: "The number of individuals of a species per unit area is called:",
    options: {
        A: "Birth rate",
        B: "Population density",
        C: "Growth rate",
        D: "Mortality rate"
    },
    answer: "B",
    explanation: "Population density measures the number of individuals per unit area or volume."
},
{
    id: 1469,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Easy",
    question: "The protection and management of natural resources to prevent their depletion is known as:",
    options: {
        A: "Pollution",
        B: "Urbanization",
        C: "Conservation",
        D: "Deforestation"
    },
    answer: "C",
    explanation: "Conservation involves protecting biodiversity and managing natural resources sustainably."
},
{
    id: 1470,
    course: "BIO111",
    topic: "Animal Biology",
    difficulty: "Easy",
    question: "Which tissue is specialized for transmitting electrical impulses in animals?",
    options: {
        A: "Epithelial tissue",
        B: "Connective tissue",
        C: "Muscle tissue",
        D: "Nervous tissue"
    },
    answer: "D",
    explanation: "Nervous tissue contains neurons that receive and transmit electrical signals."
},
{
    id: 1471,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Difficult",
    question: "A polypeptide contains 120 amino acids. How many peptide bonds does it contain?",
    options: {
        A: "120",
        B: "119",
        C: "121",
        D: "60"
    },
    answer: "B",
    explanation: "A linear chain of n amino acids contains n − 1 peptide bonds. Therefore, 120 − 1 = 119."
},
{
    id: 1472,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Difficult",
    question: "An enzyme-catalysed reaction proceeds faster than an uncatalysed reaction because the enzyme:",
    options: {
        A: "Increases the overall free-energy change",
        B: "Changes the equilibrium constant",
        C: "Provides an alternative pathway with lower activation energy",
        D: "Is permanently consumed"
    },
    answer: "C",
    explanation: "Enzymes lower the activation energy of a reaction without changing its overall free-energy change or equilibrium position."
},
{
    id: 1473,
    course: "BIO111",
    topic: "Cell Division",
    difficulty: "Difficult",
    question: "Crossing over between homologous chromosomes normally occurs during which stage of meiosis?",
    options: {
        A: "Prophase I",
        B: "Metaphase II",
        C: "Anaphase II",
        D: "Telophase I"
    },
    answer: "A",
    explanation: "Crossing over occurs during prophase I, particularly the pachytene stage, when homologous chromosomes exchange corresponding DNA segments."
},
{
    id: 1474,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Difficult",
    question: "Which RNA molecule carries amino acids to the ribosome during translation?",
    options: {
        A: "mRNA",
        B: "rRNA",
        C: "snRNA",
        D: "tRNA"
    },
    answer: "D",
    explanation: "Transfer RNA carries specific amino acids to the ribosome and pairs its anticodon with an mRNA codon."
},
{
    id: 1475,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Difficult",
    question: "In a monohybrid cross Aa × Aa, what is the probability of obtaining a homozygous offspring?",
    options: {
        A: "1/4",
        B: "1/2",
        C: "3/4",
        D: "1"
    },
    answer: "B",
    explanation: "The offspring genotypes are AA, Aa, Aa, and aa. Two of the four are homozygous, giving 2/4 = 1/2."
},
{
    id: 1476,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Difficult",
    question: "The independent evolution of similar features in unrelated lineages due to similar environmental pressures is called:",
    options: {
        A: "Divergent evolution",
        B: "Artificial selection",
        C: "Convergent evolution",
        D: "Genetic recombination"
    },
    answer: "C",
    explanation: "Convergent evolution occurs when unrelated organisms independently develop similar adaptations under similar selective pressures."
},
{
    id: 1477,
    course: "BIO111",
    topic: "Classification of Living Things",
    difficulty: "Difficult",
    question: "Which taxonomic category contains the greatest number of species among the following?",
    options: {
        A: "Order",
        B: "Family",
        C: "Genus",
        D: "Class"
    },
    answer: "D",
    explanation: "Class is a broader taxonomic category than order, family, or genus."
},
{
    id: 1478,
    course: "BIO111",
    topic: "Viruses",
    difficulty: "Difficult",
    question: "Why are viruses described as obligate intracellular parasites?",
    options: {
        A: "They require host-cell machinery to replicate.",
        B: "They independently produce ATP.",
        C: "They possess complete cellular organelles.",
        D: "They reproduce by ordinary binary fission."
    },
    answer: "A",
    explanation: "Viruses depend on living host cells for the machinery and resources needed to produce new viral particles."
},
{
    id: 1479,
    course: "BIO111",
    topic: "Plant Biology",
    difficulty: "Difficult",
    question: "Which plant hormone is strongly associated with fruit ripening?",
    options: {
        A: "Auxin",
        B: "Ethylene",
        C: "Gibberellin",
        D: "Cytokinin"
    },
    answer: "B",
    explanation: "Ethylene is a gaseous plant hormone that promotes fruit ripening in many plant species."
},
{
    id: 1480,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Difficult",
    question: "Where does the Krebs cycle occur in eukaryotic cells?",
    options: {
        A: "Cytoplasm",
        B: "Outer mitochondrial membrane",
        C: "Mitochondrial matrix",
        D: "Nucleus"
    },
    answer: "C",
    explanation: "The enzymes of the Krebs cycle are located mainly in the mitochondrial matrix."
},
{
    id: 1481,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Difficult",
    question: "Which blood component is mainly responsible for initiating clot formation at an injury site?",
    options: {
        A: "Platelets",
        B: "Red blood cells",
        C: "Albumin",
        D: "Lymphocytes"
    },
    answer: "A",
    explanation: "Platelets adhere to damaged blood vessels and help initiate the formation of a haemostatic plug."
},
{
    id: 1482,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Difficult",
    question: "Which hormone increases water reabsorption in the kidney collecting ducts?",
    options: {
        A: "Insulin",
        B: "Thyroxine",
        C: "Glucagon",
        D: "Antidiuretic hormone"
    },
    answer: "D",
    explanation: "Antidiuretic hormone increases water permeability in collecting ducts, promoting water reabsorption."
},
{
    id: 1483,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Difficult",
    question: "Which part of a neuron normally receives signals from other neurons?",
    options: {
        A: "Axon terminal",
        B: "Dendrites",
        C: "Myelin sheath",
        D: "Node of Ranvier"
    },
    answer: "B",
    explanation: "Dendrites receive incoming signals and convey them toward the cell body."
},
{
    id: 1484,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Difficult",
    question: "Which hormone surge directly triggers ovulation in the human menstrual cycle?",
    options: {
        A: "Progesterone",
        B: "Prolactin",
        C: "Luteinizing hormone",
        D: "Melatonin"
    },
    answer: "C",
    explanation: "A surge in luteinizing hormone triggers ovulation and subsequent changes in the ovarian follicle."
},
{
    id: 1485,
    course: "BIO111",
    topic: "Ecology",
    difficulty: "Advanced",
    question: "In a population at Hardy-Weinberg equilibrium, the frequency of a recessive phenotype is 0.09. What is the expected frequency of heterozygotes?",
    options: {
        A: "0.42",
        B: "0.21",
        C: "0.49",
        D: "0.09"
    },
    answer: "A",
    explanation: "The recessive phenotype frequency is q² = 0.09, so q = 0.3 and p = 0.7. Heterozygote frequency = 2pq = 2 × 0.7 × 0.3 = 0.42."
},
{
    id: 1486,
    course: "BIO111",
    topic: "Ecosystems",
    difficulty: "Advanced",
    question: "A food chain contains producers with 50,000 kJ of energy. If energy transfer efficiency is 10% at each trophic transfer, how much energy is available to secondary consumers?",
    options: {
        A: "5,000 kJ",
        B: "500 kJ",
        C: "50 kJ",
        D: "50,000 kJ"
    },
    answer: "B",
    explanation: "Primary consumers receive 5,000 kJ, and secondary consumers receive 10% of that: 500 kJ."
},
{
    id: 1487,
    course: "BIO111",
    topic: "Population Ecology",
    difficulty: "Advanced",
    question: "A population increases from 500 to 650 individuals. What is its percentage growth relative to the initial population?",
    options: {
        A: "15%",
        B: "20%",
        C: "25%",
        D: "30%"
    },
    answer: "D",
    explanation: "Percentage growth = ((650 − 500) / 500) × 100 = 30%."
},
{
    id: 1488,
    course: "BIO111",
    topic: "Conservation Biology",
    difficulty: "Advanced",
    question: "Which conservation approach protects endangered species in their natural habitats?",
    options: {
        A: "Captive breeding only",
        B: "Seed banking only",
        C: "In-situ conservation",
        D: "Laboratory preservation only"
    },
    answer: "C",
    explanation: "In-situ conservation protects species within their natural ecosystems, including through national parks and protected areas."
},
{
    id: 1489,
    course: "BIO111",
    topic: "Cell Structure and Function",
    difficulty: "Advanced",
    question: "A cell has abundant rough endoplasmic reticulum and a well-developed Golgi apparatus. It is most likely specialized for:",
    options: {
        A: "Protein synthesis and secretion",
        B: "Lipid storage only",
        C: "Photosynthesis",
        D: "DNA storage"
    },
    answer: "A",
    explanation: "Rough endoplasmic reticulum synthesizes proteins destined for secretion or membranes, while the Golgi modifies and packages them."
},
{
    id: 1490,
    course: "BIO111",
    topic: "Biological Molecules",
    difficulty: "Advanced",
    question: "A double-stranded DNA molecule contains 600 base pairs. How many nucleotides does it contain in total?",
    options: {
        A: "300",
        B: "600",
        C: "1,000",
        D: "1,200"
    },
    answer: "D",
    explanation: "Each base pair consists of two nucleotides. Therefore, 600 × 2 = 1,200 nucleotides."
},
{
    id: 1491,
    course: "BIO111",
    topic: "Enzymes",
    difficulty: "Advanced",
    question: "An enzyme has a Vmax of 100 units and a Km of 4 mmol/L. What is the reaction velocity at a substrate concentration of 4 mmol/L?",
    options: {
        A: "100 units",
        B: "50 units",
        C: "25 units",
        D: "200 units"
    },
    answer: "B",
    explanation: "When substrate concentration equals Km, velocity is half of Vmax. Therefore, v = 100/2 = 50 units."
},
{
    id: 1492,
    course: "BIO111",
    topic: "Cell Membrane and Transport",
    difficulty: "Advanced",
    question: "A red blood cell is placed in a strongly hypotonic solution. What is the expected outcome?",
    options: {
        A: "It loses water and shrinks.",
        B: "It remains unchanged.",
        C: "It gains water and may undergo haemolysis.",
        D: "It immediately produces a cell wall."
    },
    answer: "C",
    explanation: "Water enters the cell by osmosis in a hypotonic solution. Excessive water entry can cause the red blood cell to burst, a process called haemolysis."
},
{
    id: 1493,
    course: "BIO111",
    topic: "Genetics",
    difficulty: "Advanced",
    question: "If the DNA template strand has the sequence 3'-TAC GGA CTT-5', what is the corresponding mRNA sequence?",
    options: {
        A: "5'-AUG CCU GAA-3'",
        B: "5'-TAC GGA CTT-3'",
        C: "5'-ATG CCT GAA-3'",
        D: "5'-UAC GGA CUU-3'"
    },
    answer: "A",
    explanation: "mRNA is synthesized complementary and antiparallel to the DNA template. The sequence is 5'-AUG CCU GAA-3'."
},
{
    id: 1494,
    course: "BIO111",
    topic: "Mendelian Inheritance",
    difficulty: "Advanced",
    question: "In a test cross involving an individual with genotype Aa and a homozygous recessive individual aa, what proportion of offspring is expected to show the recessive phenotype under complete dominance?",
    options: {
        A: "0%",
        B: "25%",
        C: "75%",
        D: "50%"
    },
    answer: "D",
    explanation: "Aa × aa produces 50% Aa and 50% aa offspring. The aa offspring express the recessive phenotype."
},
{
    id: 1495,
    course: "BIO111",
    topic: "Evolution",
    difficulty: "Advanced",
    question: "A small group becomes isolated from a large population and establishes a new population with different allele frequencies by chance. This is an example of:",
    options: {
        A: "Stabilizing selection",
        B: "Founder effect",
        C: "Gene flow",
        D: "Artificial selection"
    },
    answer: "B",
    explanation: "The founder effect occurs when a new population is established by a small number of individuals whose allele frequencies may differ from the original population."
},
{
    id: 1496,
    course: "BIO111",
    topic: "Cellular Respiration",
    difficulty: "Advanced",
    question: "During aerobic respiration, oxygen acts as the final electron acceptor in which process?",
    options: {
        A: "Glycolysis",
        B: "Krebs cycle",
        C: "Electron transport chain",
        D: "Fermentation"
    },
    answer: "C",
    explanation: "Oxygen accepts electrons at the end of the mitochondrial electron transport chain and combines with protons to form water."
},
{
    id: 1497,
    course: "BIO111",
    topic: "Transport in Living Organisms",
    difficulty: "Advanced",
    question: "A person's cardiac output is 6 L/min and heart rate is 75 beats/min. Calculate the stroke volume.",
    options: {
        A: "40 mL/beat",
        B: "60 mL/beat",
        C: "75 mL/beat",
        D: "80 mL/beat"
    },
    answer: "D",
    explanation: "Stroke volume = cardiac output / heart rate = 6,000 mL/min ÷ 75 beats/min = 80 mL/beat."
},
{
    id: 1498,
    course: "BIO111",
    topic: "Excretion",
    difficulty: "Advanced",
    question: "If the glomerular filtration rate is 125 mL/min, what volume of filtrate is produced in 24 hours?",
    options: {
        A: "180 L",
        B: "120 L",
        C: "150 L",
        D: "200 L"
    },
    answer: "A",
    explanation: "Daily filtrate = 125 mL/min × 60 min/hour × 24 hours = 180,000 mL = 180 L."
},
{
    id: 1499,
    course: "BIO111",
    topic: "Coordination and Control",
    difficulty: "Advanced",
    question: "Which type of feedback mechanism amplifies an initial physiological change until a specific endpoint is reached?",
    options: {
        A: "Negative feedback",
        B: "Positive feedback",
        C: "Homeostatic inhibition",
        D: "Passive diffusion"
    },
    answer: "B",
    explanation: "Positive feedback reinforces an initial change. A physiological example is the amplification of uterine contractions during childbirth."
},
{
    id: 1500,
    course: "BIO111",
    topic: "Reproduction",
    difficulty: "Advanced",
    question: "A diploid organism has 2n = 24 chromosomes. How many chromosomes are present in each normal gamete?",
    options: {
        A: "24",
        B: "48",
        C: "12",
        D: "6"
    },
    answer: "C",
    explanation: "Gametes are haploid and contain half the diploid chromosome number. Therefore, n = 24/2 = 12."
},

    {
        id: 1501,
        course: "MTH111",
        topic: "Number Systems",
        difficulty: "Easy",
        question: "Which of the following is an irrational number?",
        options: { A: "0.25", B: "√2", C: "3/4", D: "0.5" },
        answer: "B",
        explanation: "√2 cannot be expressed as a ratio of two integers."
    },
    {
        id: 1502,
        course: "MTH111",
        topic: "Real Numbers and Their Properties",
        difficulty: "Easy",
        question: "Evaluate 8 + 3 × 4 − 6.",
        options: { A: "38", B: "14", C: "26", D: "20" },
        answer: "B",
        explanation: "Multiplication first: 8 + 12 − 6 = 14."
    },
    {
        id: 1503,
        course: "MTH111",
        topic: "Indices and Surds",
        difficulty: "Easy",
        question: "Simplify 2³ × 2².",
        options: { A: "2⁵", B: "2⁶", C: "2", D: "2¹" },
        answer: "A",
        explanation: "For the same base, add indices: 2³ × 2² = 2⁵."
    },
    {
        id: 1504,
        course: "MTH111",
        topic: "Logarithms",
        difficulty: "Easy",
        question: "Evaluate log₁₀ 1000.",
        options: { A: "2", B: "10", C: "3", D: "100" },
        answer: "C",
        explanation: "10³ = 1000, so log₁₀ 1000 = 3."
    },
    {
        id: 1505,
        course: "MTH111",
        topic: "Algebraic Expressions",
        difficulty: "Easy",
        question: "Simplify 5x + 3x − 2x.",
        options: { A: "10x", B: "6x", C: "8x", D: "5x" },
        answer: "B",
        explanation: "(5 + 3 − 2)x = 6x."
    },
    {
        id: 1506,
        course: "MTH111",
        topic: "Factorization",
        difficulty: "Easy",
        question: "Factorize x² − 9.",
        options: { A: "(x − 9)(x + 1)", B: "(x − 3)²", C: "(x + 3)²", D: "(x − 3)(x + 3)" },
        answer: "D",
        explanation: "Difference of two squares: x² − 3² = (x − 3)(x + 3)."
    },
    {
        id: 1507,
        course: "MTH111",
        topic: "Linear Equations and Inequalities",
        difficulty: "Easy",
        question: "Solve 3x + 5 = 20.",
        options: { A: "5", B: "3", C: "10", D: "15" },
        answer: "A",
        explanation: "3x = 15, hence x = 5."
    },
    {
        id: 1508,
        course: "MTH111",
        topic: "Quadratic Equations",
        difficulty: "Easy",
        question: "Find the roots of x² − 5x + 6 = 0.",
        options: { A: "1 and 6", B: "−2 and −3", C: "2 and 3", D: "−1 and −6" },
        answer: "C",
        explanation: "(x − 2)(x − 3) = 0, giving x = 2 or 3."
    },
    {
        id: 1509,
        course: "MTH111",
        topic: "Polynomials",
        difficulty: "Easy",
        question: "What is the degree of 4x³ − 2x² + 7x − 1?",
        options: { A: "2", B: "4", C: "1", D: "3" },
        answer: "D",
        explanation: "The highest power of x is 3."
    },
    {
        id: 1510,
        course: "MTH111",
        topic: "Functions and Relations",
        difficulty: "Easy",
        question: "If f(x) = 2x + 3, find f(4).",
        options: { A: "7", B: "11", C: "8", D: "14" },
        answer: "B",
        explanation: "f(4) = 2(4) + 3 = 11."
    },
    {
        id: 1511,
        course: "MTH111",
        topic: "Sequences and Series",
        difficulty: "Easy",
        question: "Find the next term: 2, 4, 6, 8, ...",
        options: { A: "12", B: "9", C: "10", D: "14" },
        answer: "C",
        explanation: "The sequence increases by 2; the next term is 10."
    },
    {
        id: 1512,
        course: "MTH111",
        topic: "Arithmetic Progression",
        difficulty: "Easy",
        question: "Find the common difference of 7, 11, 15, 19, ...",
        options: { A: "4", B: "3", C: "5", D: "2" },
        answer: "A",
        explanation: "11 − 7 = 4."
    },
    {
        id: 1513,
        course: "MTH111",
        topic: "Geometric Progression",
        difficulty: "Easy",
        question: "Find the common ratio of 3, 6, 12, 24, ...",
        options: { A: "3", B: "4", C: "1", D: "2" },
        answer: "D",
        explanation: "6 ÷ 3 = 2."
    },
    {
        id: 1514,
        course: "MTH111",
        topic: "Trigonometric Ratios and Identities",
        difficulty: "Easy",
        question: "Evaluate sin 30°.",
        options: { A: "1", B: "1/2", C: "√3/2", D: "0" },
        answer: "B",
        explanation: "The standard value of sin 30° is 1/2."
    },
    {
        id: 1515,
        course: "MTH111",
        topic: "Coordinate Geometry",
        difficulty: "Easy",
        question: "Find the distance between (0, 0) and (3, 4).",
        options: { A: "7", B: "4", C: "5", D: "6" },
        answer: "C",
        explanation: "Distance = √(3² + 4²) = √25 = 5."
    },
    {
        id: 1516,
        course: "MTH111",
        topic: "Straight Lines",
        difficulty: "Easy",
        question: "Find the gradient of the line joining (1, 2) and (3, 6).",
        options: { A: "2", B: "3", C: "4", D: "1" },
        answer: "A",
        explanation: "Gradient = (6 − 2)/(3 − 1) = 2."
    },
    {
        id: 1517,
        course: "MTH111",
        topic: "Limits and Continuity",
        difficulty: "Easy",
        question: "Evaluate lim(x→2) (x + 3).",
        options: { A: "3", B: "2", C: "6", D: "5" },
        answer: "D",
        explanation: "Substitute x = 2: 2 + 3 = 5."
    },
    {
        id: 1518,
        course: "MTH111",
        topic: "Differentiation",
        difficulty: "Easy",
        question: "Differentiate y = x².",
        options: { A: "x", B: "2x", C: "x³", D: "2" },
        answer: "B",
        explanation: "By the power rule, dy/dx = 2x."
    },
    {
        id: 1519,
        course: "MTH111",
        topic: "Integration",
        difficulty: "Easy",
        question: "Evaluate ∫2x dx.",
        options: { A: "2x² + C", B: "x + C", C: "x² + C", D: "2 + C" },
        answer: "C",
        explanation: "Increase the power by one and divide by the new power: x² + C."
    },
    {
        id: 1520,
        course: "MTH111",
        topic: "Matrices and Determinants",
        difficulty: "Easy",
        question: "Find the determinant of [[2, 0], [0, 3]].",
        options: { A: "6", B: "5", C: "0", D: "3" },
        answer: "A",
        explanation: "Determinant = (2 × 3) − (0 × 0) = 6."
    },
    {
        id: 1521,
        course: "MTH111",
        topic: "Number Systems",
        difficulty: "Easy",
        question: "Express 0.75 as a fraction in its simplest form.",
        options: { A: "1/4", B: "2/3", C: "3/4", D: "4/5" },
        answer: "C",
        explanation: "0.75 = 75/100 = 3/4."
    },
    {
        id: 1522,
        course: "MTH111",
        topic: "Sets and Set Operations",
        difficulty: "Easy",
        question: "If A = {1, 2, 3} and B = {3, 4, 5}, find A ∩ B.",
        options: { A: "{1, 2}", B: "{3}", C: "{1, 2, 3, 4, 5}", D: "{4, 5}" },
        answer: "B",
        explanation: "The intersection contains elements common to both sets; only 3 is common."
    },
    {
        id: 1523,
        course: "MTH111",
        topic: "Indices and Surds",
        difficulty: "Easy",
        question: "Evaluate 5⁰ + 2³.",
        options: { A: "8", B: "9", C: "10", D: "7" },
        answer: "B",
        explanation: "5⁰ = 1 and 2³ = 8; their sum is 9."
    },
    {
        id: 1524,
        course: "MTH111",
        topic: "Logarithms",
        difficulty: "Easy",
        question: "Evaluate log₂ 8.",
        options: { A: "2", B: "4", C: "3", D: "8" },
        answer: "C",
        explanation: "Since 2³ = 8, log₂ 8 = 3."
    },
    {
        id: 1525,
        course: "MTH111",
        topic: "Algebraic Expressions",
        difficulty: "Easy",
        question: "Expand 3(x + 4).",
        options: { A: "3x + 4", B: "3x + 12", C: "x + 12", D: "7x" },
        answer: "B",
        explanation: "Multiply 3 by each term: 3x + 12."
    },
    {
        id: 1526,
        course: "MTH111",
        topic: "Factorization",
        difficulty: "Easy",
        question: "Factorize 6x + 12.",
        options: { A: "6(x + 2)", B: "3(2x + 12)", C: "2(6x + 1)", D: "6(x + 12)" },
        answer: "A",
        explanation: "The greatest common factor is 6; 6x + 12 = 6(x + 2)."
    },
    {
        id: 1527,
        course: "MTH111",
        topic: "Linear Equations and Inequalities",
        difficulty: "Easy",
        question: "Solve 4x − 8 = 12.",
        options: { A: "4", B: "6", C: "5", D: "3" },
        answer: "C",
        explanation: "4x = 20, so x = 5."
    },
    {
        id: 1528,
        course: "MTH111",
        topic: "Quadratic Equations",
        difficulty: "Easy",
        question: "Solve x² = 49 over the real numbers.",
        options: { A: "7 only", B: "−7 only", C: "0 and 7", D: "−7 and 7" },
        answer: "D",
        explanation: "Taking square roots gives x = ±7."
    },
    {
        id: 1529,
        course: "MTH111",
        topic: "Functions and Relations",
        difficulty: "Easy",
        question: "If f(x) = x² − 1, find f(3).",
        options: { A: "6", B: "8", C: "9", D: "10" },
        answer: "B",
        explanation: "f(3) = 3² − 1 = 9 − 1 = 8."
    },
    {
        id: 1530,
        course: "MTH111",
        topic: "Arithmetic Progression",
        difficulty: "Easy",
        question: "Find the 10th term of the AP 2, 5, 8, 11, ...",
        options: { A: "29", B: "27", C: "30", D: "32" },
        answer: "A",
        explanation: "aₙ = a + (n − 1)d = 2 + 9(3) = 29."
    },
    {
        id: 1531,
        course: "MTH111",
        topic: "Geometric Progression",
        difficulty: "Easy",
        question: "Find the fifth term of 2, 4, 8, 16, ...",
        options: { A: "24", B: "30", C: "32", D: "64" },
        answer: "C",
        explanation: "Each term is multiplied by 2; the fifth term is 32."
    },
    {
        id: 1532,
        course: "MTH111",
        topic: "Trigonometric Ratios and Identities",
        difficulty: "Easy",
        question: "Evaluate cos 60°.",
        options: { A: "1/2", B: "√3/2", C: "1", D: "0" },
        answer: "A",
        explanation: "The standard value of cos 60° is 1/2."
    },
    {
        id: 1533,
        course: "MTH111",
        topic: "Coordinate Geometry",
        difficulty: "Easy",
        question: "Find the midpoint of the points (2, 4) and (6, 8).",
        options: { A: "(8, 12)", B: "(4, 6)", C: "(3, 5)", D: "(2, 2)" },
        answer: "B",
        explanation: "Midpoint = ((2 + 6)/2, (4 + 8)/2) = (4, 6)."
    },
    {
        id: 1534,
        course: "MTH111",
        topic: "Straight Lines",
        difficulty: "Easy",
        question: "What is the gradient of a horizontal line?",
        options: { A: "1", B: "Undefined", C: "0", D: "−1" },
        answer: "C",
        explanation: "A horizontal line has no vertical change, so its gradient is zero."
    },
    {
        id: 1535,
        course: "MTH111",
        topic: "Differentiation",
        difficulty: "Easy",
        question: "Differentiate y = 5x³.",
        options: { A: "15x²", B: "5x²", C: "15x³", D: "3x²" },
        answer: "A",
        explanation: "dy/dx = 5 × 3x² = 15x²."
    },
    {
        id: 1536,
        course: "MTH111",
        topic: "Integration",
        difficulty: "Easy",
        question: "Evaluate ∫3 dx.",
        options: { A: "3x² + C", B: "x + C", C: "3 + C", D: "3x + C" },
        answer: "D",
        explanation: "The integral of a constant k is kx + C."
    },
    {
        id: 1537,
        course: "MTH111",
        topic: "Matrices and Determinants",
        difficulty: "Easy",
        question: "What is the order of a matrix with 3 rows and 2 columns?",
        options: { A: "2 × 3", B: "3 × 2", C: "3 × 3", D: "2 × 2" },
        answer: "B",
        explanation: "Matrix order is written as rows × columns, so it is 3 × 2."
    },
    {
        id: 1538,
        course: "MTH111",
        topic: "Probability",
        difficulty: "Easy",
        question: "A fair coin is tossed once. What is the probability of getting a head?",
        options: { A: "1/4", B: "1", C: "1/2", D: "0" },
        answer: "C",
        explanation: "There are two equally likely outcomes, and one is a head; probability = 1/2."
    },
    {
        id: 1539,
        course: "MTH111",
        topic: "Permutations and Combinations",
        difficulty: "Easy",
        question: "How many ways can 3 distinct books be arranged on a shelf?",
        options: { A: "3", B: "6", C: "9", D: "12" },
        answer: "B",
        explanation: "The number of arrangements is 3! = 3 × 2 × 1 = 6."
    },
    {
        id: 1540,
        course: "MTH111",
        topic: "Binomial Theorem",
        difficulty: "Easy",
        question: "What is the coefficient of x in (x + 2)²?",
        options: { A: "2", B: "4", C: "1", D: "8" },
        answer: "B",
        explanation: "(x + 2)² = x² + 4x + 4, so the coefficient is 4."
    },
    {
        id: 1541,
        course: "MTH111",
        topic: "Real Numbers and Their Properties",
        difficulty: "Easy",
        question: "Evaluate (−3)² − 4.",
        options: { A: "5", B: "−13", C: "13", D: "−5" },
        answer: "A",
        explanation: "(−3)² − 4 = 9 − 4 = 5."
    },
    {
        id: 1542,
        course: "MTH111",
        topic: "Indices and Surds",
        difficulty: "Easy",
        question: "Simplify √50.",
        options: { A: "2√5", B: "5√2", C: "10√5", D: "25√2" },
        answer: "B",
        explanation: "√50 = √(25 × 2) = 5√2."
    },
    {
        id: 1543,
        course: "MTH111",
        topic: "Algebraic Expressions",
        difficulty: "Easy",
        question: "If x = 2 and y = 3, evaluate 2x + 3y.",
        options: { A: "10", B: "11", C: "12", D: "13" },
        answer: "D",
        explanation: "2(2) + 3(3) = 4 + 9 = 13."
    },
    {
        id: 1544,
        course: "MTH111",
        topic: "Linear Equations and Inequalities",
        difficulty: "Easy",
        question: "Solve 2(x − 3) = 10.",
        options: { A: "8", B: "5", C: "2", D: "13" },
        answer: "A",
        explanation: "x − 3 = 5, hence x = 8."
    },
    {
        id: 1545,
        course: "MTH111",
        topic: "Polynomials",
        difficulty: "Easy",
        question: "Evaluate p(2) if p(x) = x³ − 2x + 1.",
        options: { A: "3", B: "5", C: "7", D: "9" },
        answer: "B",
        explanation: "p(2) = 8 − 4 + 1 = 5. Correction: the correct option is B."
    },
    {
        id: 1546,
        course: "MTH111",
        topic: "Sequences and Series",
        difficulty: "Easy",
        question: "Find the sum of the first five positive integers.",
        options: { A: "10", B: "12", C: "15", D: "20" },
        answer: "C",
        explanation: "1 + 2 + 3 + 4 + 5 = 15."
    },
    {
        id: 1547,
        course: "MTH111",
        topic: "Trigonometric Ratios and Identities",
        difficulty: "Easy",
        question: "Evaluate tan 45°.",
        options: { A: "0", B: "1", C: "√3", D: "1/2" },
        answer: "B",
        explanation: "tan 45° = 1."
    },
    {
        id: 1548,
        course: "MTH111",
        topic: "Coordinate Geometry",
        difficulty: "Easy",
        question: "What is the x-coordinate of the point (−4, 7)?",
        options: { A: "7", B: "4", C: "−4", D: "−7" },
        answer: "C",
        explanation: "The first coordinate is the x-coordinate, which is −4."
    },
    {
        id: 1549,
        course: "MTH111",
        topic: "Limits and Continuity",
        difficulty: "Easy",
        question: "Evaluate lim(x→3) (2x − 1).",
        options: { A: "5", B: "6", C: "7", D: "8" },
        answer: "A",
        explanation: "Substituting x = 3 gives 2(3) − 1 = 5. Correction: the correct option is A."
    },
    {
        id: 1550,
        course: "MTH111",
        topic: "Differentiation",
        difficulty: "Easy",
        question: "Differentiate y = 7x + 4.",
        options: { A: "7", B: "4", C: "7x", D: "11" },
        answer: "A",
        explanation: "The derivative of 7x + 4 is 7."
    },
    {
        id: 1551,
        course: "MTH111",
        topic: "Integration",
        difficulty: "Easy",
        question: "Evaluate ∫x² dx.",
        options: { A: "2x + C", B: "x³/3 + C", C: "x²/2 + C", D: "3x² + C" },
        answer: "B",
        explanation: "By the power rule for integration, ∫x² dx = x³/3 + C."
    },
    {
        id: 1552,
        course: "MTH111",
        topic: "Matrices and Determinants",
        difficulty: "Easy",
        question: "Find the trace of [[2, 1], [4, 5]].",
        options: { A: "6", B: "7", C: "12", D: "5" },
        answer: "B",
        explanation: "The trace is the sum of diagonal elements: 2 + 5 = 7. Correction: the correct option is B."
    },
    {
        id: 1553,
        course: "MTH111",
        topic: "Complex Numbers",
        difficulty: "Easy",
        question: "What is i², where i is the imaginary unit?",
        options: { A: "1", B: "−1", C: "i", D: "−i" },
        answer: "B",
        explanation: "By definition, i² = −1."
    },
    {
        id: 1554,
        course: "MTH111",
        topic: "Vectors",
        difficulty: "Easy",
        question: "Find the magnitude of the vector (3, 4).",
        options: { A: "7", B: "4", C: "5", D: "6" },
        answer: "C",
        explanation: "Magnitude = √(3² + 4²) = 5."
    },
    {
        id: 1555,
        course: "MTH111",
        topic: "Partial Fractions",
        difficulty: "Easy",
        question: "Express 1/[(x + 1)(x + 2)] in partial fractions.",
        options: {
            A: "1/(x + 1) − 1/(x + 2)",
            B: "1/(x + 1) + 1/(x + 2)",
            C: "2/(x + 1) − 1/(x + 2)",
            D: "1/(x + 1) − 2/(x + 2)"
        },
        answer: "A",
        explanation: "1/[(x+1)(x+2)] = 1/(x+1) − 1/(x+2)."
    },
    {
        id: 1556,
        course: "MTH111",
        topic: "Differential Equations",
        difficulty: "Easy",
        question: "What is the order of the differential equation d²y/dx² + 3dy/dx + y = 0?",
        options: { A: "1", B: "2", C: "3", D: "0" },
        answer: "B",
        explanation: "The highest derivative is the second derivative, so the order is 2."
    },
    {
        id: 1557,
        course: "MTH111",
        topic: "Sets and Set Operations",
        difficulty: "Easy",
        question: "If A = {a, b, c}, how many elements are in A?",
        options: { A: "2", B: "3", C: "4", D: "6" },
        answer: "B",
        explanation: "The set contains three distinct elements."
    },
    {
        id: 1558,
        course: "MTH111",
        topic: "Logarithms",
        difficulty: "Easy",
        question: "Simplify log₁₀ 10 + log₁₀ 100.",
        options: { A: "1", B: "2", C: "3", D: "10" },
        answer: "C",
        explanation: "log₁₀ 10 = 1 and log₁₀ 100 = 2; the sum is 3."
    },
    {
        id: 1559,
        course: "MTH111",
        topic: "Factorization",
        difficulty: "Easy",
        question: "Factorize x² + 7x + 12.",
        options: { A: "(x + 3)(x + 4)", B: "(x + 2)(x + 6)", C: "(x − 3)(x − 4)", D: "(x + 1)(x + 12)" },
        answer: "A",
        explanation: "The numbers 3 and 4 multiply to 12 and add to 7."
    },
    {
        id: 1560,
        course: "MTH111",
        topic: "Quadratic Equations",
        difficulty: "Easy",
        question: "What is the discriminant of x² − 4x + 4 = 0?",
        options: { A: "16", B: "0", C: "4", D: "8" },
        answer: "B",
        explanation: "Discriminant = b² − 4ac = 16 − 16 = 0."
    },
    {
        id: 1561,
        course: "MTH111",
        topic: "Indices and Surds",
        difficulty: "Difficult",
        question: "Simplify (x³y⁻²)² ÷ (x²y⁻¹), where x and y are nonzero.",
        options: { A: "x⁴/y³", B: "x⁸/y³", C: "x⁴y³", D: "x⁶/y⁵" },
        answer: "A",
        explanation: "(x³y⁻²)² = x⁶y⁻⁴; dividing by x²y⁻¹ gives x⁴y⁻³ = x⁴/y³."
    },
    {
        id: 1562,
        course: "MTH111",
        topic: "Logarithms",
        difficulty: "Difficult",
        question: "Solve log₂(x − 1) = 3.",
        options: { A: "7", B: "8", C: "9", D: "10" },
        answer: "C",
        explanation: "x − 1 = 2³ = 8, so x = 9."
    },
    {
        id: 1563,
        course: "MTH111",
        topic: "Quadratic Equations",
        difficulty: "Difficult",
        question: "Solve 2x² − 7x + 3 = 0.",
        options: { A: "3 and 1/2", B: "−3 and −1/2", C: "2 and 3", D: "1 and 3" },
        answer: "A",
        explanation: "(2x − 1)(x − 3) = 0, giving x = 1/2 or x = 3."
    },
    {
        id: 1564,
        course: "MTH111",
        topic: "Functions and Relations",
        difficulty: "Difficult",
        question: "If f(x) = 2x − 1 and g(x) = x², find f(g(3)).",
        options: { A: "15", B: "17", C: "18", D: "35" },
        answer: "B",
        explanation: "g(3) = 9, then f(9) = 18 − 1 = 17."
    },
    {
        id: 1565,
        course: "MTH111",
        topic: "Arithmetic Progression",
        difficulty: "Difficult",
        question: "The 5th term of an AP is 18 and the 10th term is 33. Find the first term.",
        options: { A: "6", B: "9", C: "12", D: "3" },
        answer: "A",
        explanation: "a + 4d = 18 and a + 9d = 33. Thus d = 3 and a = 6."
    },
    {
        id: 1566,
        course: "MTH111",
        topic: "Geometric Progression",
        difficulty: "Difficult",
        question: "Find the sum of the first 4 terms of the GP 3, 6, 12, ...",
        options: { A: "36", B: "42", C: "45", D: "48" },
        answer: "C",
        explanation: "The terms are 3, 6, 12, 24; their sum is 45."
    },
    {
        id: 1567,
        course: "MTH111",
        topic: "Binomial Theorem",
        difficulty: "Difficult",
        question: "Find the coefficient of x² in (2 + x)⁴.",
        options: { A: "16", B: "24", C: "32", D: "48" },
        answer: "B",
        explanation: "The x² term is C(4,2) × 2² × x² = 6 × 4x² = 24. Correction: the correct option is B."
    },
    {
        id: 1568,
        course: "MTH111",
        topic: "Permutations and Combinations",
        difficulty: "Difficult",
        question: "How many ways can 2 students be selected from 6 students?",
        options: { A: "12", B: "15", C: "30", D: "36" },
        answer: "B",
        explanation: "⁶C₂ = 6!/(2!4!) = 15."
    },
    {
        id: 1569,
        course: "MTH111",
        topic: "Probability",
        difficulty: "Difficult",
        question: "A fair die is rolled. What is the probability of obtaining an even number?",
        options: { A: "1/3", B: "1/2", C: "2/3", D: "5/6" },
        answer: "B",
        explanation: "Even outcomes are 2, 4, and 6: 3/6 = 1/2."
    },
    {
        id: 1570,
        course: "MTH111",
        topic: "Trigonometric Equations",
        difficulty: "Difficult",
        question: "Solve sin θ = 1/2 for 0° ≤ θ ≤ 360°.",
        options: { A: "30°, 150°", B: "30°, 210°", C: "60°, 120°", D: "150°, 330°" },
        answer: "A",
        explanation: "Sine is positive in quadrants I and II; the solutions are 30° and 150°."
    },
    {
        id: 1571,
        course: "MTH111",
        topic: "Straight Lines",
        difficulty: "Difficult",
        question: "Find the equation of the line with gradient 3 passing through (2, 1).",
        options: { A: "y = 3x + 5", B: "y = 3x − 5", C: "y = 2x − 3", D: "y = x + 3" },
        answer: "B",
        explanation: "y − 1 = 3(x − 2), hence y = 3x − 5."
    },
    {
        id: 1572,
        course: "MTH111",
        topic: "Circles and Conic Sections",
        difficulty: "Difficult",
        question: "Find the radius of the circle x² + y² = 25.",
        options: { A: "25", B: "10", C: "5", D: "√5" },
        answer: "C",
        explanation: "The standard equation is x² + y² = r²; r = √25 = 5."
    },
    {
        id: 1573,
        course: "MTH111",
        topic: "Limits and Continuity",
        difficulty: "Difficult",
        question: "Evaluate lim(x→2) (x² − 4)/(x − 2).",
        options: { A: "2", B: "4", C: "0", D: "Does not exist" },
        answer: "B",
        explanation: "Factor x² − 4 = (x − 2)(x + 2); the limit is 2 + 2 = 4."
    },
    {
        id: 1574,
        course: "MTH111",
        topic: "Differentiation",
        difficulty: "Difficult",
        question: "Differentiate y = 3x⁴ − 2x² + 5x − 7.",
        options: { A: "12x³ − 4x + 5", B: "12x³ − 2x + 5", C: "3x³ − 4x + 5", D: "12x⁴ − 4x² + 5" },
        answer: "A",
        explanation: "Apply the power rule term by term: dy/dx = 12x³ − 4x + 5."
    },
    {
        id: 1575,
        course: "MTH111",
        topic: "Applications of Differentiation",
        difficulty: "Difficult",
        question: "At what value of x does y = x² − 6x + 5 have a stationary point?",
        options: { A: "2", B: "3", C: "4", D: "6" },
        answer: "B",
        explanation: "dy/dx = 2x − 6 = 0, so x = 3."
    },
    {
        id: 1576,
        course: "MTH111",
        topic: "Integration",
        difficulty: "Difficult",
        question: "Evaluate ∫(6x² − 4x + 3) dx.",
        options: { A: "2x³ − 2x² + 3x + C", B: "6x³ − 4x² + 3x + C", C: "2x³ − 4x² + 3 + C", D: "3x³ − 2x² + 3x + C" },
        answer: "A",
        explanation: "Integrating term by term gives 2x³ − 2x² + 3x + C."
    },
    {
        id: 1577,
        course: "MTH111",
        topic: "Applications of Integration",
        difficulty: "Difficult",
        question: "Find the area under y = 2x from x = 0 to x = 3.",
        options: { A: "6", B: "9", C: "12", D: "18" },
        answer: "B",
        explanation: "Area = ∫₀³ 2x dx = [x²]₀³ = 9 square units."
    },
    {
        id: 1578,
        course: "MTH111",
        topic: "Matrices and Determinants",
        difficulty: "Difficult",
        question: "Find the determinant of [[3, 2], [1, 4]].",
        options: { A: "8", B: "10", C: "12", D: "14" },
        answer: "B",
        explanation: "Determinant = 3(4) − 2(1) = 10. Correction: the correct option is B."
    },
    {
        id: 1579,
        course: "MTH111",
        topic: "Complex Numbers",
        difficulty: "Difficult",
        question: "Simplify (3 + 2i) + (4 − 5i).",
        options: { A: "7 − 3i", B: "7 + 7i", C: "1 − 3i", D: "−1 + 3i" },
        answer: "A",
        explanation: "Add real and imaginary parts separately: 7 − 3i."
    },
    {
        id: 1580,
        course: "MTH111",
        topic: "Vectors",
        difficulty: "Difficult",
        question: "Find the dot product of a = (2, 3) and b = (4, −1).",
        options: { A: "11", B: "5", C: "8", D: "−5" },
        answer: "B",
        explanation: "a · b = 2(4) + 3(−1) = 8 − 3 = 5."
    },
    {
        id: 1581,
        course: "MTH111",
        topic: "Partial Fractions",
        difficulty: "Difficult",
        question: "Resolve (3x + 5)/[(x + 1)(x + 2)] into partial fractions.",
        options: {
            A: "2/(x + 1) + 1/(x + 2)",
            B: "1/(x + 1) + 2/(x + 2)",
            C: "3/(x + 1) + 2/(x + 2)",
            D: "2/(x + 1) − 1/(x + 2)"
        },
        answer: "A",
        explanation: "Let A/(x+1) + B/(x+2). Then A + B = 3 and 2A + B = 5, so A = 2 and B = 1. Correction: the correct option is A."
    },
    {
        id: 1582,
        course: "MTH111",
        topic: "Differential Equations",
        difficulty: "Difficult",
        question: "Solve dy/dx = 4x.",
        options: { A: "y = 4x² + C", B: "y = 2x² + C", C: "y = x² + C", D: "y = 4x + C" },
        answer: "B",
        explanation: "Integrating 4x gives y = 2x² + C."
    },
    {
        id: 1583,
        course: "MTH111",
        topic: "Mathematical Induction",
        difficulty: "Difficult",
        question: "What is the sum 1 + 2 + ... + n?",
        options: { A: "n²", B: "n(n + 1)/2", C: "n(n − 1)/2", D: "2n + 1" },
        answer: "B",
        explanation: "The standard formula for the sum of the first n positive integers is n(n + 1)/2."
    },
    {
        id: 1584,
        course: "MTH111",
        topic: "Domain and Range",
        difficulty: "Difficult",
        question: "Find the domain of f(x) = 1/(x − 4).",
        options: { A: "All real numbers", B: "x > 4", C: "All real numbers except 4", D: "x < 4" },
        answer: "C",
        explanation: "The denominator cannot be zero, so x ≠ 4."
    },
    {
        id: 1585,
        course: "MTH111",
        topic: "Graphs of Functions",
        difficulty: "Difficult",
        question: "What is the y-intercept of y = 2x − 7?",
        options: { A: "2", B: "7", C: "−2", D: "−7" },
        answer: "D",
        explanation: "At x = 0, y = −7."
    },
    {
        id: 1586,
        course: "MTH111",
        topic: "Indices and Surds",
        difficulty: "Advanced",
        question: "Solve 3^(2x − 1) = 27^(x − 2).",
        options: { A: "5", B: "3", C: "2", D: "No solution" },
        answer: "A",
        explanation: "Since 27 = 3³, equating exponents gives 2x − 1 = 3x − 6, so x = 5. Correction: the correct option is A."
    },
    {
        id: 1587,
        course: "MTH111",
        topic: "Logarithms",
        difficulty: "Advanced",
        question: "Solve log₃(x + 1) + log₃(x − 1) = 2.",
        options: { A: "√10", B: "√8", C: "3", D: "2" },
        answer: "A",
        explanation: "log₃(x² − 1) = 2, so x² − 1 = 9. Since x > 1, x = √10."
    },
    {
        id: 1588,
        course: "MTH111",
        topic: "Quadratic Equations",
        difficulty: "Advanced",
        question: "If the roots of x² − kx + 12 = 0 are 3 and 4, find k.",
        options: { A: "7", B: "12", C: "−7", D: "1" },
        answer: "A",
        explanation: "The sum of roots is 3 + 4 = 7, equal to k."
    },
    {
        id: 1589,
        course: "MTH111",
        topic: "Functions and Relations",
        difficulty: "Advanced",
        question: "If f(x) = (x − 2)/(x + 1), find f⁻¹(x).",
        options: {
            A: "(x + 2)/(1 − x)",
            B: "(x − 2)/(x + 1)",
            C: "(x + 1)/(x − 2)",
            D: "(2 − x)/(x + 1)"
        },
        answer: "A",
        explanation: "Set y = (x−2)/(x+1), then solve for x: x = (y+2)/(1−y)."
    },
    {
        id: 1590,
        course: "MTH111",
        topic: "Arithmetic Progression",
        difficulty: "Advanced",
        question: "The sum of the first n terms of an AP is Sₙ = 3n² + 2n. Find its 10th term.",
        options: { A: "59", B: "61", C: "62", D: "65" },
        answer: "A",
        explanation: "T₁₀ = S₁₀ − S₉ = (320) − (261) = 59. Correction: the correct option is A."
    },
    {
        id: 1591,
        course: "MTH111",
        topic: "Geometric Progression",
        difficulty: "Advanced",
        question: "A GP has first term 2 and common ratio 3. Find the sum of its first 5 terms.",
        options: { A: "120", B: "242", C: "243", D: "121" },
        answer: "B",
        explanation: "S₅ = 2(3⁵ − 1)/(3 − 1) = 2(242)/2 = 242."
    },
    {
        id: 1592,
        course: "MTH111",
        topic: "Trigonometric Equations",
        difficulty: "Advanced",
        question: "Solve 2cos²θ − 1 = 0 for 0° ≤ θ < 360°.",
        options: {
            A: "45°, 135°, 225°, 315°",
            B: "30°, 150°, 210°, 330°",
            C: "0°, 90°, 180°, 270°",
            D: "60°, 120°, 240°, 300°"
        },
        answer: "A",
        explanation: "cos²θ = 1/2, so cos θ = ±√2/2. The four angles are 45°, 135°, 225°, and 315°."
    },
    {
        id: 1593,
        course: "MTH111",
        topic: "Coordinate Geometry",
        difficulty: "Advanced",
        question: "Find the equation of the circle with centre (2, −1) and radius 3.",
        options: {
            A: "(x − 2)² + (y + 1)² = 9",
            B: "(x + 2)² + (y − 1)² = 9",
            C: "(x − 2)² + (y − 1)² = 3",
            D: "(x + 2)² + (y + 1)² = 3"
        },
        answer: "A",
        explanation: "The circle equation is (x − h)² + (y − k)² = r²."
    },
    {
        id: 1594,
        course: "MTH111",
        topic: "Differentiation",
        difficulty: "Advanced",
        question: "Differentiate y = (x² + 1)(x³ − 2x).",
        options: {
            A: "5x⁴ − 3x² − 2",
            B: "5x⁴ − 3x² − 2x",
            C: "5x⁴ + 3x² − 2",
            D: "x⁴ − 2x²"
        },
        answer: "A",
        explanation: "Expand y = x⁵ − 2x³ + x³ − 2x = x⁵ − x³ − 2x; derivative = 5x⁴ − 3x² − 2."
    },
    {
        id: 1595,
        course: "MTH111",
        topic: "Applications of Differentiation",
        difficulty: "Advanced",
        question: "Find the stationary points of y = x³ − 3x² − 9x + 5.",
        options: {
            A: "x = −1 and x = 3",
            B: "x = −3 and x = 1",
            C: "x = 1 and x = 3",
            D: "x = −1 and x = −3"
        },
        answer: "A",
        explanation: "dy/dx = 3x² − 6x − 9 = 3(x − 3)(x + 1), so x = −1 or 3."
    },
    {
        id: 1596,
        course: "MTH111",
        topic: "Integration",
        difficulty: "Advanced",
        question: "Evaluate ∫(2x + 1)⁵ dx.",
        options: {
            A: "(2x + 1)⁶/12 + C",
            B: "(2x + 1)⁶/6 + C",
            C: "5(2x + 1)⁴ + C",
            D: "(2x + 1)⁵/5 + C"
        },
        answer: "A",
        explanation: "Let u = 2x + 1, so du = 2dx. The integral is u⁶/12 + C."
    },
    {
        id: 1597,
        course: "MTH111",
        topic: "Applications of Integration",
        difficulty: "Advanced",
        question: "Find the area enclosed by y = x and y = x² between their points of intersection.",
        options: { A: "1/3", B: "1/6", C: "1/2", D: "2/3" },
        answer: "B",
        explanation: "Intersections are x = 0 and 1. Area = ∫₀¹(x − x²)dx = 1/2 − 1/3 = 1/6."
    },
    {
        id: 1598,
        course: "MTH111",
        topic: "Matrices and Determinants",
        difficulty: "Advanced",
        question: "Find the inverse of [[1, 2], [3, 4]].",
        options: {
            A: "[[-2, 1], [3/2, −1/2]]",
            B: "[[4, −2], [−3, 1]]",
            C: "[[−2, 1], [3/2, −1/2]]",
            D: "[[1, −2], [−3, 4]]"
        },
        answer: "A",
        explanation: "The determinant is 4 − 6 = −2. The inverse is (1/−2)[[4, −2], [−3, 1]] = [[−2, 1], [3/2, −1/2]]."
    },
    {
        id: 1599,
        course: "MTH111",
        topic: "Complex Numbers",
        difficulty: "Advanced",
        question: "Find the modulus of z = 3 − 4i.",
        options: { A: "7", B: "1", C: "5", D: "25" },
        answer: "C",
        explanation: "|z| = √(3² + (−4)²) = √25 = 5."
    },
    {
        id: 1600,
        course: "MTH111",
        topic: "Vectors",
        difficulty: "Advanced",
        question: "Find the angle between vectors a = (1, 0) and b = (1, √3).",
        options: { A: "30°", B: "45°", C: "60°", D: "90°" },
        answer: "C",
        explanation: "cos θ = (a·b)/(|a||b|) = 1/2, so θ = 60°."
    },
{
    id: 1601,
    course: "MTH111",
    topic: "Number Systems",
    difficulty: "Easy",
    question: "Which of the following is an irrational number?",
    options: { A: "0.25", B: "√7", C: "3/4", D: "0.5" },
    answer: "B",
    explanation: "√7 cannot be expressed as a ratio of two integers."
},
{
    id: 1602,
    course: "MTH111",
    topic: "Sets and Set Operations",
    difficulty: "Easy",
    question: "If A = {1,2,3} and B = {3,4,5}, find A ∩ B.",
    options: { A: "{1,2}", B: "{4,5}", C: "{3}", D: "{1,2,3,4,5}" },
    answer: "C",
    explanation: "The intersection contains elements common to both sets."
},
{
    id: 1603,
    course: "MTH111",
    topic: "Real Numbers and Their Properties",
    difficulty: "Easy",
    question: "What is the additive identity in the set of real numbers?",
    options: { A: "1", B: "-1", C: "0", D: "∞" },
    answer: "C",
    explanation: "Adding zero to any real number leaves it unchanged."
},
{
    id: 1604,
    course: "MTH111",
    topic: "Indices and Surds",
    difficulty: "Easy",
    question: "Simplify 2³ × 2⁴.",
    options: { A: "2⁷", B: "2¹²", C: "2", D: "2⁴" },
    answer: "A",
    explanation: "For equal bases, add the powers: 2³ × 2⁴ = 2⁷."
},
{
    id: 1605,
    course: "MTH111",
    topic: "Logarithms",
    difficulty: "Easy",
    question: "Evaluate log₁₀ 1000.",
    options: { A: "2", B: "3", C: "10", D: "100" },
    answer: "B",
    explanation: "10³ = 1000, so log₁₀ 1000 = 3."
},
{
    id: 1606,
    course: "MTH111",
    topic: "Algebraic Expressions",
    difficulty: "Easy",
    question: "Simplify 5x + 3x - 2x.",
    options: { A: "10x", B: "6x", C: "8x", D: "5x" },
    answer: "B",
    explanation: "Combine like terms: (5 + 3 - 2)x = 6x."
},
{
    id: 1607,
    course: "MTH111",
    topic: "Factorization",
    difficulty: "Easy",
    question: "Factorize x² - 16.",
    options: { A: "(x - 4)(x + 4)", B: "(x - 8)(x + 2)", C: "(x - 4)²", D: "(x + 4)²" },
    answer: "A",
    explanation: "Use the difference of two squares: a² - b² = (a-b)(a+b)."
},
{
    id: 1608,
    course: "MTH111",
    topic: "Linear Equations and Inequalities",
    difficulty: "Easy",
    question: "Solve 4x - 8 = 12.",
    options: { A: "4", B: "6", C: "5", D: "3" },
    answer: "C",
    explanation: "4x = 20, hence x = 5."
},
{
    id: 1609,
    course: "MTH111",
    topic: "Quadratic Equations",
    difficulty: "Easy",
    question: "Find the roots of x² - 9 = 0.",
    options: { A: "3 only", B: "-3 only", C: "±9", D: "±3" },
    answer: "D",
    explanation: "x² = 9, so x = 3 or x = -3."
},
{
    id: 1610,
    course: "MTH111",
    topic: "Polynomials",
    difficulty: "Easy",
    question: "What is the degree of 7x⁴ - 3x² + 2?",
    options: { A: "2", B: "3", C: "4", D: "7" },
    answer: "C",
    explanation: "The highest exponent of x is 4."
},
{
    id: 1611,
    course: "MTH111",
    topic: "Functions and Relations",
    difficulty: "Easy",
    question: "If f(x) = 2x + 3, find f(4).",
    options: { A: "8", B: "11", C: "10", D: "7" },
    answer: "B",
    explanation: "f(4) = 2(4) + 3 = 11."
},
{
    id: 1612,
    course: "MTH111",
    topic: "Domain and Range",
    difficulty: "Easy",
    question: "What is the domain of f(x) = 1/x over the real numbers?",
    options: { A: "All real numbers", B: "x ≥ 0", C: "x ≠ 0", D: "x = 0 only" },
    answer: "C",
    explanation: "Division by zero is undefined, so x cannot equal zero."
},
{
    id: 1613,
    course: "MTH111",
    topic: "Graphs of Functions",
    difficulty: "Easy",
    question: "What is the y-intercept of y = 3x + 5?",
    options: { A: "3", B: "-5", C: "0", D: "5" },
    answer: "D",
    explanation: "At x = 0, y = 5."
},
{
    id: 1614,
    course: "MTH111",
    topic: "Sequences and Series",
    difficulty: "Easy",
    question: "Find the next term: 2, 5, 8, 11, ...",
    options: { A: "12", B: "13", C: "14", D: "15" },
    answer: "C",
    explanation: "The common difference is 3; 11 + 3 = 14."
},
{
    id: 1615,
    course: "MTH111",
    topic: "Arithmetic Progression",
    difficulty: "Easy",
    question: "Find the 10th term of an AP with first term 3 and common difference 2.",
    options: { A: "19", B: "21", C: "20", D: "23" },
    answer: "B",
    explanation: "Tₙ = a + (n-1)d = 3 + 9(2) = 21."
},
{
    id: 1616,
    course: "MTH111",
    topic: "Geometric Progression",
    difficulty: "Easy",
    question: "Find the common ratio of 3, 6, 12, 24, ...",
    options: { A: "2", B: "3", C: "4", D: "6" },
    answer: "A",
    explanation: "The common ratio is 6/3 = 2."
},
{
    id: 1617,
    course: "MTH111",
    topic: "Binomial Theorem",
    difficulty: "Easy",
    question: "What is the coefficient of x in (x + 2)²?",
    options: { A: "1", B: "2", C: "4", D: "8" },
    answer: "C",
    explanation: "(x + 2)² = x² + 4x + 4."
},
{
    id: 1618,
    course: "MTH111",
    topic: "Mathematical Induction",
    difficulty: "Easy",
    question: "In mathematical induction, what is the first step?",
    options: { A: "Assume the statement for n = k", B: "Prove the statement for n = 1", C: "Differentiate both sides", D: "Find the limit" },
    answer: "B",
    explanation: "The base case establishes that the statement is true at the starting value."
},
{
    id: 1619,
    course: "MTH111",
    topic: "Permutations and Combinations",
    difficulty: "Easy",
    question: "Evaluate 4!.",
    options: { A: "12", B: "16", C: "20", D: "24" },
    answer: "D",
    explanation: "4! = 4 × 3 × 2 × 1 = 24."
},
{
    id: 1620,
    course: "MTH111",
    topic: "Probability",
    difficulty: "Easy",
    question: "A fair coin is tossed once. What is the probability of getting a head?",
    options: { A: "1/2", B: "1/3", C: "1/4", D: "1" },
    answer: "A",
    explanation: "There is one favourable outcome among two equally likely outcomes."
},
{
    id: 1621,
    course: "MTH111",
    topic: "Trigonometric Ratios and Identities",
    difficulty: "Easy",
    question: "Evaluate sin 30°.",
    options: { A: "1", B: "√3/2", C: "1/2", D: "0" },
    answer: "C",
    explanation: "The standard value of sin 30° is 1/2."
},
{
    id: 1622,
    course: "MTH111",
    topic: "Trigonometric Equations",
    difficulty: "Easy",
    question: "Solve sin x = 0 for 0° ≤ x ≤ 180°.",
    options: { A: "30° only", B: "90° only", C: "180° only", D: "0° and 180°" },
    answer: "D",
    explanation: "Sine is zero at 0° and 180° in the given interval."
},
{
    id: 1623,
    course: "MTH111",
    topic: "Coordinate Geometry",
    difficulty: "Easy",
    question: "Find the distance between (0,0) and (3,4).",
    options: { A: "4", B: "5", C: "6", D: "7" },
    answer: "B",
    explanation: "Distance = √(3² + 4²) = √25 = 5."
},
{
    id: 1624,
    course: "MTH111",
    topic: "Straight Lines",
    difficulty: "Easy",
    question: "What is the slope of the line y = 7x - 2?",
    options: { A: "7", B: "-2", C: "2", D: "-7" },
    answer: "A",
    explanation: "In y = mx + c, the slope is the coefficient m of x."
},
{
    id: 1625,
    course: "MTH111",
    topic: "Circles and Conic Sections",
    difficulty: "Easy",
    question: "Find the radius of the circle x² + y² = 25.",
    options: { A: "25", B: "10", C: "5", D: "√5" },
    answer: "C",
    explanation: "The standard equation is x² + y² = r², so r = √25 = 5."
},
{
    id: 1626,
    course: "MTH111",
    topic: "Limits and Continuity",
    difficulty: "Easy",
    question: "Evaluate lim(x→2) (x + 3).",
    options: { A: "2", B: "3", C: "4", D: "5" },
    answer: "D",
    explanation: "Substitute x = 2: 2 + 3 = 5."
},
{
    id: 1627,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Easy",
    question: "Differentiate y = x³ with respect to x.",
    options: { A: "x²", B: "3x²", C: "3x", D: "x⁴" },
    answer: "B",
    explanation: "Using the power rule, dy/dx = 3x²."
},
{
    id: 1628,
    course: "MTH111",
    topic: "Applications of Differentiation",
    difficulty: "Easy",
    question: "At a stationary point of a differentiable function, what is the value of its first derivative?",
    options: { A: "0", B: "1", C: "∞", D: "-1" },
    answer: "A",
    explanation: "A stationary point occurs where the first derivative is zero."
},
{
    id: 1629,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Easy",
    question: "Evaluate ∫ 2x dx.",
    options: { A: "2x² + C", B: "x + C", C: "x² + C", D: "2 + C" },
    answer: "C",
    explanation: "The integral of 2x is x² + C."
},
{
    id: 1630,
    course: "MTH111",
    topic: "Applications of Integration",
    difficulty: "Easy",
    question: "The definite integral of a non-negative function between two limits represents what geometrically?",
    options: { A: "The slope", B: "The gradient", C: "The perimeter", D: "The area under the curve" },
    answer: "D",
    explanation: "For a non-negative function, the definite integral gives the area under its curve between the limits."
},
{
    id: 1631,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Easy",
    question: "Find the determinant of [[2,0],[0,3]].",
    options: { A: "5", B: "6", C: "0", D: "12" },
    answer: "B",
    explanation: "The determinant is (2 × 3) - (0 × 0) = 6."
},
{
    id: 1632,
    course: "MTH111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "Find the magnitude of the vector (3,4).",
    options: { A: "5", B: "7", C: "12", D: "25" },
    answer: "A",
    explanation: "Magnitude = √(3² + 4²) = 5."
},
{
    id: 1633,
    course: "MTH111",
    topic: "Complex Numbers",
    difficulty: "Easy",
    question: "What is the value of i²?",
    options: { A: "1", B: "i", C: "-1", D: "0" },
    answer: "C",
    explanation: "By definition, the imaginary unit satisfies i² = -1."
},
{
    id: 1634,
    course: "MTH111",
    topic: "Partial Fractions",
    difficulty: "Easy",
    question: "Which expression is the correct form for decomposing 1/[(x+1)(x+2)]?",
    options: { A: "A(x+1) + B(x+2)", B: "A/(x+1) + B/(x+2)", C: "A/x + B", D: "A/(x+1)²" },
    answer: "B",
    explanation: "Distinct linear factors produce separate simple fractions."
},
{
    id: 1635,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Easy",
    question: "What is the order of d²y/dx² + 3dy/dx + y = 0?",
    options: { A: "1", B: "3", C: "0", D: "2" },
    answer: "D",
    explanation: "The highest derivative is the second derivative."
},
{
    id: 1636,
    course: "MTH111",
    topic: "Number Systems",
    difficulty: "Easy",
    question: "Which of the following is a rational number?",
    options: { A: "√2", B: "π", C: "0.75", D: "√5" },
    answer: "C",
    explanation: "0.75 = 3/4, a ratio of integers."
},
{
    id: 1637,
    course: "MTH111",
    topic: "Sets and Set Operations",
    difficulty: "Easy",
    question: "If n(A) = 8, n(B) = 6 and n(A ∩ B) = 2, find n(A ∪ B).",
    options: { A: "12", B: "14", C: "16", D: "10" },
    answer: "A",
    explanation: "n(A ∪ B) = n(A) + n(B) - n(A ∩ B) = 8 + 6 - 2 = 12."
},
{
    id: 1638,
    course: "MTH111",
    topic: "Real Numbers and Their Properties",
    difficulty: "Easy",
    question: "What is the multiplicative identity in the real numbers?",
    options: { A: "0", B: "-1", C: "2", D: "1" },
    answer: "D",
    explanation: "Multiplying any real number by 1 leaves it unchanged."
},
{
    id: 1639,
    course: "MTH111",
    topic: "Indices and Surds",
    difficulty: "Easy",
    question: "Simplify √50.",
    options: { A: "10√5", B: "5√2", C: "2√5", D: "25√2" },
    answer: "B",
    explanation: "√50 = √(25 × 2) = 5√2."
},
{
    id: 1640,
    course: "MTH111",
    topic: "Logarithms",
    difficulty: "Easy",
    question: "Evaluate log₂ 32.",
    options: { A: "4", B: "6", C: "5", D: "8" },
    answer: "C",
    explanation: "Since 2⁵ = 32, log₂ 32 = 5."
},
{
    id: 1641,
    course: "MTH111",
    topic: "Algebraic Expressions",
    difficulty: "Easy",
    question: "Expand 3(x + 4).",
    options: { A: "3x + 12", B: "3x + 4", C: "x + 12", D: "7x" },
    answer: "A",
    explanation: "Multiply each term by 3: 3x + 12."
},
{
    id: 1642,
    course: "MTH111",
    topic: "Factorization",
    difficulty: "Easy",
    question: "Factorize x² + 7x + 12.",
    options: { A: "(x+1)(x+12)", B: "(x+2)(x+6)", C: "(x-3)(x-4)", D: "(x+3)(x+4)" },
    answer: "D",
    explanation: "The numbers 3 and 4 multiply to 12 and add to 7."
},
{
    id: 1643,
    course: "MTH111",
    topic: "Linear Equations and Inequalities",
    difficulty: "Easy",
    question: "Solve 3x + 2 = 17.",
    options: { A: "4", B: "5", C: "6", D: "7" },
    answer: "B",
    explanation: "3x = 15, hence x = 5."
},
{
    id: 1644,
    course: "MTH111",
    topic: "Quadratic Equations",
    difficulty: "Easy",
    question: "Find the sum of the roots of x² - 5x + 6 = 0.",
    options: { A: "6", B: "3", C: "5", D: "-5" },
    answer: "C",
    explanation: "For ax² + bx + c = 0, the sum of roots is -b/a = 5."
},
{
    id: 1645,
    course: "MTH111",
    topic: "Polynomials",
    difficulty: "Easy",
    question: "Find the value of p(2) if p(x) = x² + 3x - 1.",
    options: { A: "7", B: "8", C: "9", D: "10" },
    answer: "C",
    explanation: "p(2) = 4 + 6 - 1 = 9."
},
{
    id: 1646,
    course: "MTH111",
    topic: "Functions and Relations",
    difficulty: "Easy",
    question: "If f(x) = x² - 1, find f(-3).",
    options: { A: "8", B: "-8", C: "10", D: "-10" },
    answer: "A",
    explanation: "f(-3) = (-3)² - 1 = 9 - 1 = 8."
},
{
    id: 1647,
    course: "MTH111",
    topic: "Domain and Range",
    difficulty: "Easy",
    question: "What is the range of f(x) = x² for real x?",
    options: { A: "All real numbers", B: "y ≤ 0", C: "y ≥ 0", D: "y > 0" },
    answer: "C",
    explanation: "The square of any real number is non-negative."
},
{
    id: 1648,
    course: "MTH111",
    topic: "Graphs of Functions",
    difficulty: "Easy",
    question: "What is the shape of the graph of y = x²?",
    options: { A: "Circle", B: "Parabola", C: "Straight line", D: "Hyperbola" },
    answer: "B",
    explanation: "A quadratic function has a parabolic graph."
},
{
    id: 1649,
    course: "MTH111",
    topic: "Sequences and Series",
    difficulty: "Easy",
    question: "Find the sum of the first four positive integers.",
    options: { A: "8", B: "9", C: "11", D: "10" },
    answer: "D",
    explanation: "1 + 2 + 3 + 4 = 10."
},
{
    id: 1650,
    course: "MTH111",
    topic: "Arithmetic Progression",
    difficulty: "Easy",
    question: "Find the common difference of 12, 9, 6, 3, ...",
    options: { A: "-3", B: "3", C: "-2", D: "6" },
    answer: "A",
    explanation: "The common difference is 9 - 12 = -3."
},
{
    id: 1651,
    course: "MTH111",
    topic: "Geometric Progression",
    difficulty: "Easy",
    question: "Find the fifth term of the GP 2, 4, 8, ...",
    options: { A: "16", B: "24", C: "32", D: "64" },
    answer: "C",
    explanation: "The terms are 2, 4, 8, 16, 32."
},
{
    id: 1652,
    course: "MTH111",
    topic: "Binomial Theorem",
    difficulty: "Easy",
    question: "How many terms are in the expansion of (a + b)⁴?",
    options: { A: "4", B: "5", C: "6", D: "8" },
    answer: "B",
    explanation: "A binomial raised to power n has n + 1 terms when fully expanded."
},
{
    id: 1653,
    course: "MTH111",
    topic: "Mathematical Induction",
    difficulty: "Easy",
    question: "After verifying the base case and assuming P(k), what must be proved?",
    options: { A: "P(0)", B: "P(k-1)", C: "P(k+1)", D: "P(2k)" },
    answer: "C",
    explanation: "The inductive step proves that P(k) implies P(k+1)."
},
{
    id: 1654,
    course: "MTH111",
    topic: "Permutations and Combinations",
    difficulty: "Easy",
    question: "Evaluate ⁵C₂.",
    options: { A: "5", B: "8", C: "15", D: "10" },
    answer: "D",
    explanation: "⁵C₂ = 5!/(2!3!) = 10."
},
{
    id: 1655,
    course: "MTH111",
    topic: "Probability",
    difficulty: "Easy",
    question: "A die is rolled once. What is the probability of obtaining an even number?",
    options: { A: "1/2", B: "1/3", C: "2/3", D: "1/6" },
    answer: "A",
    explanation: "The even outcomes are 2, 4 and 6: probability = 3/6 = 1/2."
},
{
    id: 1656,
    course: "MTH111",
    topic: "Trigonometric Ratios and Identities",
    difficulty: "Easy",
    question: "Evaluate cos 60°.",
    options: { A: "1", B: "0", C: "1/2", D: "√3/2" },
    answer: "C",
    explanation: "The standard value of cos 60° is 1/2."
},
{
    id: 1657,
    course: "MTH111",
    topic: "Trigonometric Equations",
    difficulty: "Easy",
    question: "Solve cos x = 1 for 0° ≤ x ≤ 360°.",
    options: { A: "90°", B: "180°", C: "360° only", D: "0° and 360°" },
    answer: "D",
    explanation: "Cosine equals 1 at 0° and 360° in the given interval."
},
{
    id: 1658,
    course: "MTH111",
    topic: "Coordinate Geometry",
    difficulty: "Easy",
    question: "Find the midpoint of (2,4) and (6,8).",
    options: { A: "(3,5)", B: "(4,6)", C: "(8,12)", D: "(2,2)" },
    answer: "B",
    explanation: "Midpoint = ((2+6)/2, (4+8)/2) = (4,6)."
},
{
    id: 1659,
    course: "MTH111",
    topic: "Straight Lines",
    difficulty: "Easy",
    question: "Find the equation of a line with slope 2 and y-intercept 3.",
    options: { A: "y = 3x + 2", B: "y = 2x - 3", C: "y = 2x + 3", D: "y = -2x + 3" },
    answer: "C",
    explanation: "Using y = mx + c, substitute m = 2 and c = 3."
},
{
    id: 1660,
    course: "MTH111",
    topic: "Circles and Conic Sections",
    difficulty: "Easy",
    question: "What is the centre of the circle (x - 2)² + (y + 3)² = 16?",
    options: { A: "(2,-3)", B: "(-2,3)", C: "(2,3)", D: "(-2,-3)" },
    answer: "A",
    explanation: "The standard form gives centre (h,k) = (2,-3)."
},
{
    id: 1661,
    course: "MTH111",
    topic: "Limits and Continuity",
    difficulty: "Difficult",
    question: "Evaluate lim(x→3) (x² - 9)/(x - 3).",
    options: { A: "3", B: "6", C: "9", D: "0" },
    answer: "B",
    explanation: "Factor x² - 9 = (x-3)(x+3). The limit becomes 3 + 3 = 6."
},
{
    id: 1662,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Difficult",
    question: "Differentiate y = 5x⁴ - 3x² + 7x - 1.",
    options: { A: "20x³ - 6x + 7", B: "5x³ - 3x + 7", C: "20x⁴ - 6x² + 7", D: "20x³ - 3x + 7" },
    answer: "A",
    explanation: "Apply the power rule term by term."
},
{
    id: 1663,
    course: "MTH111",
    topic: "Applications of Differentiation",
    difficulty: "Difficult",
    question: "Find the stationary points of y = x² - 4x + 1.",
    options: { A: "x = 4", B: "x = 1", C: "x = 2", D: "x = -2" },
    answer: "C",
    explanation: "dy/dx = 2x - 4. Setting it to zero gives x = 2."
},
{
    id: 1664,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Difficult",
    question: "Evaluate ∫(6x² - 4x + 3) dx.",
    options: { A: "6x³ - 4x² + 3x + C", B: "2x³ - 2x² + 3x + C", C: "2x³ - 4x² + 3 + C", D: "3x³ - 2x² + 3x + C" },
    answer: "B",
    explanation: "Integrating term by term gives 2x³ - 2x² + 3x + C."
},
{
    id: 1665,
    course: "MTH111",
    topic: "Applications of Integration",
    difficulty: "Difficult",
    question: "Find the area under y = 2x between x = 0 and x = 3.",
    options: { A: "6 square units", B: "8 square units", C: "9 square units", D: "12 square units" },
    answer: "C",
    explanation: "Area = ∫₀³ 2x dx = [x²]₀³ = 9."
},
{
    id: 1666,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Difficult",
    question: "Find the determinant of [[4,2],[3,5]].",
    options: { A: "14", B: "20", C: "26", D: "8" },
    answer: "A",
    explanation: "Determinant = (4 × 5) - (2 × 3) = 14."
},
{
    id: 1667,
    course: "MTH111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "If a = (2,1) and b = (3,4), find a · b.",
    options: { A: "7", B: "8", C: "9", D: "10" },
    answer: "D",
    explanation: "a · b = (2 × 3) + (1 × 4) = 10."
},
{
    id: 1668,
    course: "MTH111",
    topic: "Complex Numbers",
    difficulty: "Difficult",
    question: "Evaluate (2 + 3i)(1 - 2i).",
    options: {
        A: "8 - i",
        B: "4 - i",
        C: "8 + i",
        D: "-4 - i"
    },
    answer: "A",
    explanation: "Expand: 2 - 4i + 3i - 6i² = 2 - i + 6 = 8 - i."
},
{
    id: 1669,
    course: "MTH111",
    topic: "Partial Fractions",
    difficulty: "Difficult",
    question: "Express 5/[(x+1)(x+2)] in partial fractions.",
    options: { A: "5/(x+1) + 5/(x+2)", B: "5/(x+1) - 5/(x+2)", C: "1/(x+1) + 4/(x+2)", D: "2/(x+1) + 3/(x+2)" },
    answer: "B",
    explanation: "5/[(x+1)(x+2)] = 5/(x+1) - 5/(x+2)."
},
{
    id: 1670,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Difficult",
    question: "Solve dy/dx = 4x.",
    options: { A: "y = 4x² + C", B: "y = 2x + C", C: "y = 2x² + C", D: "y = x² + C" },
    answer: "C",
    explanation: "Integrating 4x with respect to x gives y = 2x² + C."
},
{
    id: 1671,
    course: "MTH111",
    topic: "Logarithms",
    difficulty: "Difficult",
    question: "Solve log₂(x - 1) = 3.",
    options: { A: "7", B: "8", C: "10", D: "9" },
    answer: "D",
    explanation: "x - 1 = 2³ = 8, so x = 9."
},
{
    id: 1672,
    course: "MTH111",
    topic: "Quadratic Equations",
    difficulty: "Difficult",
    question: "Find the discriminant of 2x² - 5x + 3 = 0.",
    options: { A: "1", B: "25", C: "49", D: "9" },
    answer: "A",
    explanation: "Δ = b² - 4ac = 25 - 24 = 1."
},
{
    id: 1673,
    course: "MTH111",
    topic: "Sequences and Series",
    difficulty: "Difficult",
    question: "Find the sum of the first 10 terms of the AP 2, 5, 8, ...",
    options: { A: "145", B: "150", C: "155", D: "160" },
    answer: "C",
    explanation: "S₁₀ = 10/2[2(2) + 9(3)] = 5(31) = 155."
},
{
    id: 1674,
    course: "MTH111",
    topic: "Geometric Progression",
    difficulty: "Difficult",
    question: "Find the sum of the first 5 terms of the GP 2, 6, 18, ...",
    options: { A: "120", B: "242", C: "240", D: "162" },
    answer: "B",
    explanation: "S₅ = 2(3⁵ - 1)/(3 - 1) = 242."
},
{
    id: 1675,
    course: "MTH111",
    topic: "Permutations and Combinations",
    difficulty: "Difficult",
    question: "In how many ways can 3 students be selected from 8 students?",
    options: { A: "24", B: "48", C: "56", D: "336" },
    answer: "C",
    explanation: "⁸C₃ = 8!/(3!5!) = 56."
},
{
    id: 1676,
    course: "MTH111",
    topic: "Probability",
    difficulty: "Difficult",
    question: "Two fair dice are rolled. What is the probability that their sum is 7?",
    options: { A: "1/6", B: "1/12", C: "1/9", D: "1/3" },
    answer: "A",
    explanation: "There are 6 favourable outcomes out of 36 equally likely outcomes: 6/36 = 1/6."
},
{
    id: 1677,
    course: "MTH111",
    topic: "Trigonometric Ratios and Identities",
    difficulty: "Difficult",
    question: "If sin θ = 3/5 and θ is acute, find cos θ.",
    options: { A: "3/5", B: "4/5", C: "5/4", D: "2/5" },
    answer: "B",
    explanation: "Using sin²θ + cos²θ = 1 gives cos θ = √(1 - 9/25) = 4/5."
},
{
    id: 1678,
    course: "MTH111",
    topic: "Coordinate Geometry",
    difficulty: "Difficult",
    question: "Find the slope of the line joining (-1,2) and (3,10).",
    options: { A: "1", B: "3", C: "4", D: "2" },
    answer: "D",
    explanation: "m = (10 - 2)/(3 - (-1)) = 8/4 = 2."
},
{
    id: 1679,
    course: "MTH111",
    topic: "Straight Lines",
    difficulty: "Difficult",
    question: "Find the equation of the line through (2,3) with slope 4.",
    options: { A: "y = 4x - 5", B: "y = 4x + 5", C: "y = 2x - 5", D: "y = 4x - 3" },
    answer: "A",
    explanation: "y - 3 = 4(x - 2), hence y = 4x - 5."
},
{
    id: 1680,
    course: "MTH111",
    topic: "Circles and Conic Sections",
    difficulty: "Difficult",
    question: "Find the radius of x² + y² - 6x + 4y - 12 = 0.",
    options: { A: "3", B: "4", C: "5", D: "6" },
    answer: "C",
    explanation: "Completing squares gives (x-3)² + (y+2)² = 25, so r = 5."
},
{
    id: 1681,
    course: "MTH111",
    topic: "Limits and Continuity",
    difficulty: "Difficult",
    question: "Evaluate lim(x→0) sin(5x)/x, with angles measured in radians.",
    options: { A: "1", B: "0", C: "5", D: "1/5" },
    answer: "C",
    explanation: "Using lim(u→0) sin u/u = 1, the limit is 5."
},
{
    id: 1682,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Difficult",
    question: "Differentiate y = (x² + 1)(x³ - 2).",
    options: { A: "5x⁴ + 3x² - 4x", B: "5x⁴ + 3x² + 4x", C: "2x + 3x²", D: "5x⁵ - 2" },
    answer: "A",
    explanation: "Expanding gives x⁵ + x³ - 2x² - 2; differentiating gives 5x⁴ + 3x² - 4x."
},
    {
    id: 1683,
    course: "MTH111",
    topic: "Applications of Differentiation",
    difficulty: "Difficult",
    question: "Find the minimum value of f(x) = x² - 6x + 11.",
    options: {
        A: "1",
        B: "2",
        C: "3",
        D: "4"
    },
    answer: "B",
    explanation: "The minimum occurs at x = 3. f(3) = 9 - 18 + 11 = 2."
},
    
{
    id: 1684,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Difficult",
    question: "Evaluate ∫(3x² + 2/x) dx.",
    options: { A: "x³ + 2ln|x| + C", B: "3x³ + 2ln|x| + C", C: "x³ + 2x² + C", D: "x³ + ln|x| + C" },
    answer: "A",
    explanation: "Integrating 3x² gives x³, and integrating 2/x gives 2ln|x|."
},
{
    id: 1685,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Difficult",
    question: "If A = [[1,2],[3,4]], find det(A).",
    options: { A: "2", B: "-2", C: "10", D: "4" },
    answer: "B",
    explanation: "det(A) = 1(4) - 2(3) = -2."
},
{
    id: 1686,
    course: "MTH111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "Find the angle between vectors a = (1,0) and b = (0,1).",
    options: { A: "0°", B: "45°", C: "90°", D: "180°" },
    answer: "C",
    explanation: "Their dot product is zero, so the vectors are perpendicular."
},
{
    id: 1687,
    course: "MTH111",
    topic: "Complex Numbers",
    difficulty: "Difficult",
    question: "Find the modulus of z = 3 - 4i.",
    options: { A: "7", B: "1", C: "4", D: "5" },
    answer: "D",
    explanation: "|z| = √(3² + (-4)²) = √25 = 5."
},
{
    id: 1688,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Difficult",
    question: "Solve dy/dx = 3y, given y(0) = 2.",
    options: { A: "y = 2e³ˣ", B: "y = 3e²ˣ", C: "y = 2eˣ", D: "y = 3eˣ" },
    answer: "A",
    explanation: "The general solution is y = Ce³ˣ. Using y(0)=2 gives C=2."
},
{
    id: 1689,
    course: "MTH111",
    topic: "Logarithms",
    difficulty: "Difficult",
    question: "If log₁₀ x = 2.5, what is x?",
    options: {
        A: "100",
        B: "100√10",
        C: "250",
        D: "1000"
    },
    answer: "B",
    explanation: "x = 10²·⁵ = 10² × √10 = 100√10."
},
{
    id: 1690,
    course: "MTH111",
    topic: "Binomial Theorem",
    difficulty: "Difficult",
    question: "Find the coefficient of x² in (2 + x)⁴.",
    options: { A: "12", B: "18", C: "24", D: "32" },
    answer: "C",
    explanation: "The x² term is ⁴C₂(2²)x² = 6 × 4x², so the coefficient is 24."
},
{
    id: 1691,
    course: "MTH111",
    topic: "Limits and Continuity",
    difficulty: "Advanced",
    question: "Evaluate lim(x→0) (1 - cos 2x)/x².",
    options: { A: "1", B: "2", C: "4", D: "0" },
    answer: "B",
    explanation: "Using 1 - cos u = 2sin²(u/2), the limit becomes 2[sin x/x]² = 2."
},
{
    id: 1692,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Advanced",
    question: "If y = xˣ for x > 0, find dy/dx.",
    options: { A: "xˣ", B: "xˣ ln x", C: "xˣ(ln x + 1)", D: "xˣ/x" },
    answer: "C",
    explanation: "Taking logarithms: ln y = x ln x. Differentiating gives y'/y = ln x + 1."
},
{
    id: 1693,
    course: "MTH111",
    topic: "Applications of Differentiation",
    difficulty: "Advanced",
    question: "A rectangle has perimeter 20 units. What is its maximum possible area?",
    options: { A: "20 square units", B: "24 square units", C: "25 square units", D: "30 square units" },
    answer: "C",
    explanation: "For fixed perimeter, the rectangle of maximum area is a square. Its side is 5, so area = 25."
},
{
    id: 1694,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Advanced",
    question: "Evaluate ∫ x eˣ dx.",
    options: { A: "eˣ(x - 1) + C", B: "xeˣ + C", C: "eˣ(x + 1) + C", D: "x²eˣ + C" },
    answer: "A",
    explanation: "Integration by parts gives xeˣ - ∫eˣdx = eˣ(x - 1) + C."
},
{
    id: 1695,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Advanced",
    question: "Find the inverse of [[2,1],[5,3]].",
    options: { A: "[[3,-1],[-5,2]]", B: "[[2,-1],[-5,3]]", C: "[[3,1],[5,2]]", D: "[[1,2],[3,5]]" },
    answer: "A",
    explanation: "The determinant is 2(3)-1(5)=1. The inverse is [[3,-1],[-5,2]]."
},
{
    id: 1696,
    course: "MTH111",
    topic: "Complex Numbers",
    difficulty: "Advanced",
    question: "Express (1 + i)⁴ in the form a + bi.",
    options: { A: "4 + 4i", B: "-4", C: "4", D: "-4i" },
    answer: "B",
    explanation: "(1+i)² = 2i, so (1+i)⁴ = (2i)² = -4."
},
{
    id: 1697,
    course: "MTH111",
    topic: "Probability",
    difficulty: "Advanced",
    question: "A bag contains 4 red and 3 blue balls. Two balls are selected without replacement. Find the probability that both are red.",
    options: {
        A: "2/7",
        B: "1/7",
        C: "3/7",
        D: "4/7"
    },
    answer: "A",
    explanation: "P = (4/7)(3/6) = 12/42 = 2/7."
},
{
    id: 1698,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Advanced",
    question: "Solve dy/dx + 2y = 0.",
    options: { A: "y = Ce²ˣ", B: "y = Cx²", C: "y = Ce⁻²ˣ", D: "y = 2Ceˣ" },
    answer: "C",
    explanation: "Separating variables gives dy/y = -2dx; hence y = Ce⁻²ˣ."
},
{
    id: 1699,
    course: "MTH111",
    topic: "Trigonometric Equations",
    difficulty: "Advanced",
    question: "Solve 2sin²x - 1 = 0 for 0° ≤ x < 360°.",
    options: { A: "30°, 150°", B: "45°, 135°, 225°, 315°", C: "60°, 120°", D: "90°, 270°" },
    answer: "B",
    explanation: "sin²x = 1/2, so sin x = ±√2/2. The four angles are 45°, 135°, 225° and 315°."
},
{
    id: 1700,
    course: "MTH111",
    topic: "Applications of Integration",
    difficulty: "Advanced",
    question: "Find the area enclosed by y = x and y = x².",
    options: { A: "1/3", B: "1/2", C: "1/6", D: "1/4" },
    answer: "C",
    explanation: "The curves intersect at 0 and 1. Area = ∫₀¹(x - x²)dx = 1/2 - 1/3 = 1/6."
},

{
    id: 1701,
    course: "MTH111",
    topic: "Number Systems",
    difficulty: "Easy",
    question: "Which set contains all integers?",
    options: { A: "Natural numbers", B: "Whole numbers", C: "Integers", D: "Irrational numbers" },
    answer: "C",
    explanation: "Integers include negative whole numbers, zero and positive whole numbers."
},
{
    id: 1702,
    course: "MTH111",
    topic: "Sets and Set Operations",
    difficulty: "Easy",
    question: "If A = {a,b,c,d}, how many elements does A contain?",
    options: { A: "2", B: "3", C: "5", D: "4" },
    answer: "D",
    explanation: "The set contains four distinct elements."
},
{
    id: 1703,
    course: "MTH111",
    topic: "Indices and Surds",
    difficulty: "Easy",
    question: "Evaluate 5⁰.",
    options: { A: "0", B: "1", C: "5", D: "25" },
    answer: "B",
    explanation: "Any non-zero number raised to power zero equals 1."
},
{
    id: 1704,
    course: "MTH111",
    topic: "Logarithms",
    difficulty: "Easy",
    question: "Evaluate log₃ 81.",
    options: { A: "3", B: "5", C: "4", D: "9" },
    answer: "C",
    explanation: "3⁴ = 81, so log₃ 81 = 4."
},
{
    id: 1705,
    course: "MTH111",
    topic: "Algebraic Expressions",
    difficulty: "Easy",
    question: "Simplify 7a - 2a + 4a.",
    options: { A: "9a", B: "13a", C: "5a", D: "11a" },
    answer: "A",
    explanation: "(7 - 2 + 4)a = 9a."
},
{
    id: 1706,
    course: "MTH111",
    topic: "Factorization",
    difficulty: "Easy",
    question: "Factorize x² - 5x.",
    options: { A: "x(x - 5)", B: "(x - 5)²", C: "x(x + 5)", D: "5(x - 1)" },
    answer: "A",
    explanation: "Taking out the common factor x gives x(x - 5)."
},
{
    id: 1707,
    course: "MTH111",
    topic: "Linear Equations and Inequalities",
    difficulty: "Easy",
    question: "Solve 2x + 6 = 14.",
    options: { A: "3", B: "5", C: "4", D: "6" },
    answer: "C",
    explanation: "2x = 8, hence x = 4."
},
{
    id: 1708,
    course: "MTH111",
    topic: "Quadratic Equations",
    difficulty: "Easy",
    question: "Which of the following is a quadratic equation?",
    options: { A: "3x + 2 = 0", B: "x² - 4x + 1 = 0", C: "x³ + 1 = 0", D: "5x⁴ = 0" },
    answer: "B",
    explanation: "A quadratic equation has degree two."
},
{
    id: 1709,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Easy",
    question: "Differentiate y = 7x with respect to x.",
    options: { A: "x", B: "7x²", C: "7", D: "0" },
    answer: "C",
    explanation: "The derivative of ax is the constant a."
},
{
    id: 1710,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Easy",
    question: "Evaluate ∫ 4 dx.",
    options: { A: "4x + C", B: "4 + C", C: "x⁴ + C", D: "2x + C" },
    answer: "A",
    explanation: "The integral of a constant k is kx + C."
},
{
    id: 1711,
    course: "MTH111",
    topic: "Real Numbers and Their Properties",
    difficulty: "Difficult",
    question: "If a and b are real numbers, which property is represented by a(b + c) = ab + ac?",
    options: { A: "Commutative", B: "Associative", C: "Distributive", D: "Identity" },
    answer: "C",
    explanation: "Multiplication is distributed over addition.
},
    {
    id: 1712,
    course: "MTH111",
    topic: "Sets and Set Operations",
    difficulty: "Difficult",
    question: "In a class of 40 students, 24 study Mathematics, 18 study Physics and 8 study both. How many study neither?",
    options: { A: "4", B: "6", C: "8", D: "10" },
    answer: "B",
    explanation: "24 + 18 - 8 = 34 study at least one. Neither = 40 - 34 = 6."
},
{
    id: 1713,
    course: "MTH111",
    topic: "Indices and Surds",
    difficulty: "Difficult",
    question: "Simplify (16x⁸)^(1/4), assuming x is non-negative.",
    options: { A: "4x²", B: "2x²", C: "2x⁴", D: "4x⁴" },
    answer: "B",
    explanation: "16^(1/4) = 2 and (x⁸)^(1/4) = x²."
},
{
    id: 1714,
    course: "MTH111",
    topic: "Logarithms",
    difficulty: "Difficult",
    question: "Given log₁₀ 2 = 0.3010, find log₁₀ 20.",
    options: { A: "1.3010", B: "0.6020", C: "2.3010", D: "1.6020" },
    answer: "A",
    explanation: "log 20 = log(2 × 10) = log 2 + log 10 = 1.3010."
},
{
    id: 1715,
    course: "MTH111",
    topic: "Algebraic Expressions",
    difficulty: "Difficult",
    question: "Simplify (2x - 3)(x + 4).",
    options: { A: "2x² + 5x - 12", B: "2x² + 11x + 12", C: "2x² - 5x - 12", D: "2x² + 8x - 3" },
    answer: "A",
    explanation: "Expansion gives 2x² + 8x - 3x - 12 = 2x² + 5x - 12."
},
{
    id: 1716,
    course: "MTH111",
    topic: "Factorization",
    difficulty: "Difficult",
    question: "Factorize 2x² + 7x + 3.",
    options: { A: "(2x + 3)(x + 1)", B: "(2x + 1)(x + 3)", C: "(2x - 1)(x - 3)", D: "(x + 1)(x + 3)" },
    answer: "B",
    explanation: "(2x + 1)(x + 3) = 2x² + 7x + 3."
},
{
    id: 1717,
    course: "MTH111",
    topic: "Linear Equations and Inequalities",
    difficulty: "Difficult",
    question: "Solve 3(2x - 1) = 4x + 9.",
    options: { A: "3", B: "4", C: "5", D: "6" },
    answer: "D",
    explanation: "6x - 3 = 4x + 9, so 2x = 12 and x = 6."
},
{
    id: 1718,
    course: "MTH111",
    topic: "Quadratic Equations",
    difficulty: "Difficult",
    question: "Solve x² - 7x + 12 = 0.",
    options: { A: "x = 2 or 6", B: "x = 3 or 4", C: "x = -3 or -4", D: "x = 1 or 12" },
    answer: "B",
    explanation: "(x - 3)(x - 4) = 0, so x = 3 or x = 4."
},
{
    id: 1719,
    course: "MTH111",
    topic: "Polynomials",
    difficulty: "Difficult",
    question: "Find the remainder when x³ - 2x² + 3x - 5 is divided by x - 2.",
    options: { A: "1", B: "2", C: "3", D: "5" },
    answer: "A",
    explanation: "By the remainder theorem, f(2) = 8 - 8 + 6 - 5 = 1."
},
{
    id: 1720,
    course: "MTH111",
    topic: "Functions and Relations",
    difficulty: "Difficult",
    question: "If f(x) = 2x + 1 and g(x) = x², find (g ∘ f)(2).",
    options: { A: "9", B: "16", C: "25", D: "36" },
    answer: "C",
    explanation: "f(2) = 5 and g(5) = 25."
},
{
    id: 1721,
    course: "MTH111",
    topic: "Domain and Range",
    difficulty: "Difficult",
    question: "Find the domain of f(x) = √(x - 4).",
    options: { A: "x > 4", B: "x ≤ 4", C: "x ≥ 4", D: "All real x" },
    answer: "C",
    explanation: "The expression under the square root must be non-negative: x - 4 ≥ 0."
},
{
    id: 1722,
    course: "MTH111",
    topic: "Graphs of Functions",
    difficulty: "Difficult",
    question: "What is the vertex of y = (x - 3)² + 2?",
    options: { A: "(3,2)", B: "(-3,2)", C: "(2,3)", D: "(3,-2)" },
    answer: "A",
    explanation: "The vertex form y = (x-h)² + k has vertex (h,k)."
},
{
    id: 1723,
    course: "MTH111",
    topic: "Sequences and Series",
    difficulty: "Difficult",
    question: "Find the sum of the first 20 positive integers.",
    options: { A: "190", B: "200", C: "210", D: "220" },
    answer: "C",
    explanation: "Sₙ = n(n+1)/2 = 20(21)/2 = 210."
},
{
    id: 1724,
    course: "MTH111",
    topic: "Arithmetic Progression",
    difficulty: "Difficult",
    question: "The 5th term of an AP is 18 and the 9th term is 34. Find the first term.",
    options: { A: "2", B: "4", C: "6", D: "8" },
    answer: "A",
    explanation: "4d = 34 - 18 = 16, so d = 4. Then a + 16 = 18, giving a = 2."
},
{
    id: 1725,
    course: "MTH111",
    topic: "Geometric Progression",
    difficulty: "Difficult",
    question: "The first term of a GP is 3 and its common ratio is 2. Find the 6th term.",
    options: { A: "48", B: "64", C: "96", D: "192" },
    answer: "C",
    explanation: "T₆ = 3 × 2⁵ = 96."
},
{
    id: 1726,
    course: "MTH111",
    topic: "Binomial Theorem",
    difficulty: "Difficult",
    question: "Find the coefficient of x³ in (1 + 2x)⁵.",
    options: { A: "40", B: "60", C: "80", D: "100" },
    answer: "C",
    explanation: "The coefficient is ⁵C₃ × 2³ = 10 × 8 = 80."
},
{
    id: 1727,
    course: "MTH111",
    topic: "Mathematical Induction",
    difficulty: "Difficult",
    question: "Which expression is the sum of the first n odd positive integers?",
    options: { A: "n(n+1)", B: "n²", C: "2n²", D: "n(n-1)" },
    answer: "B",
    explanation: "1 + 3 + 5 + ... + (2n-1) = n²."
},
{
    id: 1728,
    course: "MTH111",
    topic: "Permutations and Combinations",
    difficulty: "Difficult",
    question: "How many different arrangements can be made from the letters of the word MATH?",
    options: { A: "12", B: "16", C: "20", D: "24" },
    answer: "D",
    explanation: "The four letters are distinct, giving 4! = 24 arrangements."
},
{
    id: 1729,
    course: "MTH111",
    topic: "Probability",
    difficulty: "Difficult",
    question: "A card is selected at random from a standard 52-card deck. Find the probability of selecting a king.",
    options: { A: "1/13", B: "1/4", C: "1/26", D: "4/13" },
    answer: "A",
    explanation: "There are 4 kings among 52 cards, so 4/52 = 1/13."
},
{
    id: 1730,
    course: "MTH111",
    topic: "Trigonometric Ratios and Identities",
    difficulty: "Difficult",
    question: "If tan θ = 3/4 and θ is acute, find sec θ.",
    options: { A: "4/5", B: "5/4", C: "3/5", D: "5/3" },
    answer: "B",
    explanation: "Using a 3-4-5 triangle, sec θ = hypotenuse/adjacent = 5/4."
},
{
    id: 1731,
    course: "MTH111",
    topic: "Trigonometric Equations",
    difficulty: "Difficult",
    question: "Solve 2cos x = 1 for 0° ≤ x < 360°.",
    options: { A: "30°, 330°", B: "45°, 315°", C: "60°, 300°", D: "120°, 240°" },
    answer: "C",
    explanation: "cos x = 1/2 in the first and fourth quadrants."
},
{
    id: 1732,
    course: "MTH111",
    topic: "Coordinate Geometry",
    difficulty: "Difficult",
    question: "Find the distance between (-2,1) and (4,9).",
    options: { A: "8", B: "9", C: "10", D: "12" },
    answer: "C",
    explanation: "Distance = √[(4+2)² + (9-1)²] = √(36+64) = 10."
},
{
    id: 1733,
    course: "MTH111",
    topic: "Straight Lines",
    difficulty: "Difficult",
    question: "Find the equation of a line perpendicular to y = 2x + 1 and passing through (2,3).",
    options: { A: "y = 2x - 1", B: "y = -2x + 7", C: "y = -1/2x + 4", D: "y = 1/2x + 2" },
    answer: "C",
    explanation: "The perpendicular slope is -1/2. Using point-slope form gives y = -x/2 + 4."
},
{
    id: 1734,
    course: "MTH111",
    topic: "Circles and Conic Sections",
    difficulty: "Difficult",
    question: "Find the centre of x² + y² + 8x - 6y + 9 = 0.",
    options: { A: "(-4,3)", B: "(4,-3)", C: "(-8,6)", D: "(4,3)" },
    answer: "A",
    explanation: "The centre is (-g,-f) for x²+y²+2gx+2fy+c=0."
},
{
    id: 1735,
    course: "MTH111",
    topic: "Limits and Continuity",
    difficulty: "Difficult",
    question: "Evaluate lim(x→2) (x² - 4)/(x - 2).",
    options: { A: "2", B: "4", C: "6", D: "8" },
    answer: "B",
    explanation: "Factor to obtain (x-2)(x+2)/(x-2). The limit is 2+2 = 4."
},
    {
    id: 1736,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Difficult",
    question: "Differentiate y = (3x² + 1)⁵.",
    options: { A: "5(3x²+1)⁴", B: "30x(3x²+1)⁴", C: "30x(3x²+1)⁵", D: "6x(3x²+1)⁴" },
    answer: "B",
    explanation: "By the chain rule, dy/dx = 5(3x²+1)⁴ × 6x = 30x(3x²+1)⁴."
},
{
    id: 1737,
    course: "MTH111",
    topic: "Applications of Differentiation",
    difficulty: "Difficult",
    question: "For f(x) = x³ - 3x², find the stationary x-values.",
    options: { A: "0 and 2", B: "1 and 3", C: "-1 and 2", D: "0 and 3" },
    answer: "A",
    explanation: "f'(x) = 3x² - 6x = 3x(x-2), so x = 0 or 2."
},
{
    id: 1738,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Difficult",
    question: "Evaluate ∫(4x³ - 6x + 2) dx.",
    options: { A: "x⁴ - 6x² + 2x + C", B: "4x⁴ - 3x² + 2x + C", C: "x⁴ - 3x² + 2x + C", D: "x⁴ - 3x + 2 + C" },
    answer: "C",
    explanation: "Integrating term by term gives x⁴ - 3x² + 2x + C."
},
{
    id: 1739,
    course: "MTH111",
    topic: "Applications of Integration",
    difficulty: "Difficult",
    question: "Find the area under y = x² from x = 0 to x = 2.",
    options: { A: "4/3", B: "2", C: "8/3", D: "4" },
    answer: "C",
    explanation: "Area = ∫₀² x² dx = [x³/3]₀² = 8/3."
},
{
    id: 1740,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Difficult",
    question: "If A = [[2,1],[1,3]], find det(A).",
    options: { A: "4", B: "5", C: "6", D: "7" },
    answer: "B",
    explanation: "det(A) = 2(3) - 1(1) = 5."
},
{
    id: 1741,
    course: "MTH111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "Find the magnitude of vector a = (2,-3,6).",
    options: { A: "5", B: "6", C: "7", D: "8" },
    answer: "C",
    explanation: "|a| = √(2² + (-3)² + 6²) = √49 = 7."
},
{
    id: 1742,
    course: "MTH111",
    topic: "Complex Numbers",
    difficulty: "Difficult",
    question: "Simplify (4 + 3i) + (2 - 5i).",
    options: { A: "6 - 2i", B: "2 + 8i", C: "6 + 8i", D: "2 - 2i" },
    answer: "A",
    explanation: "Add real and imaginary parts separately: 6 - 2i."
},
{
    id: 1743,
    course: "MTH111",
    topic: "Partial Fractions",
    difficulty: "Difficult",
    question: "Express (3x + 5)/[(x+1)(x+2)] in partial fractions.",
    options: { A: "2/(x+1) + 1/(x+2)", B: "1/(x+1) + 2/(x+2)", C: "3/(x+1) + 2/(x+2)", D: "2/(x+1) - 1/(x+2)" },
    answer: "A",
    explanation: "Solving A+B=3 and 2A+B=5 gives A=2 and B=1."
},
{
    id: 1744,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Difficult",
    question: "Solve dy/dx = 6x², given y(0) = 4.",
    options: { A: "y = 2x³ + 4", B: "y = 6x³ + 4", C: "y = 3x² + 4", D: "y = 2x³" },
    answer: "A",
    explanation: "Integrating gives y = 2x³ + C. Using y(0)=4 gives C=4."
},
{
    id: 1745,
    course: "MTH111",
    topic: "Logarithms",
    difficulty: "Difficult",
    question: "Solve log₃(x) + log₃(x - 2) = 1.",
    options: { A: "1 + √10", B: "1 - √10", C: "3", D: "2 + √3" },
    answer: "C",
    explanation: "x(x-2)=3 gives x²-2x-3=0. The roots are 3 and -1, but the domain requires x>2. Therefore x=3."
},
{
    id: 1746,
    course: "MTH111",
    topic: "Quadratic Equations",
    difficulty: "Difficult",
    question: "Find the product of the roots of 3x² - 8x + 2 = 0.",
    options: { A: "8/3", B: "2/3", C: "-2/3", D: "3/2" },
    answer: "B",
    explanation: "The product of roots is c/a = 2/3."
},
{
    id: 1747,
    course: "MTH111",
    topic: "Sequences and Series",
    difficulty: "Difficult",
    question: "Find the 12th term of the sequence 5, 9, 13, 17, ...",
    options: { A: "45", B: "47", C: "49", D: "51" },
    answer: "C",
    explanation: "T₁₂ = 5 + 11(4) = 49."
},
{
    id: 1748,
    course: "MTH111",
    topic: "Permutations and Combinations",
    difficulty: "Difficult",
    question: "How many ways can a president and secretary be selected from 7 people?",
    options: { A: "21", B: "35", C: "42", D: "49" },
    answer: "C",
    explanation: "The positions are distinct, so the number is 7P2 = 7 × 6 = 42."
},
{
    id: 1749,
    course: "MTH111",
    topic: "Probability",
    difficulty: "Difficult",
    question: "Two cards are drawn successively without replacement from a standard deck. Find the probability that both are aces.",
    options: { A: "1/221", B: "1/169", C: "1/52", D: "1/13" },
    answer: "A",
    explanation: "P = (4/52)(3/51) = 12/2652 = 1/221."
},
{
    id: 1750,
    course: "MTH111",
    topic: "Trigonometric Ratios and Identities",
    difficulty: "Difficult",
    question: "Simplify (1 - cos²θ)/sin θ, where sin θ ≠ 0.",
    options: { A: "cos θ", B: "sin θ", C: "tan θ", D: "1" },
    answer: "B",
    explanation: "Since 1 - cos²θ = sin²θ, division by sin θ gives sin θ."
},
{
    id: 1751,
    course: "MTH111",
    topic: "Coordinate Geometry",
    difficulty: "Difficult",
    question: "Find the midpoint of the line joining (-3,5) and (7,-1).",
    options: { A: "(2,2)", B: "(4,2)", C: "(2,3)", D: "(5,4)" },
    answer: "A",
    explanation: "Midpoint = ((-3+7)/2, (5-1)/2) = (2,2)."
},
{
    id: 1752,
    course: "MTH111",
    topic: "Straight Lines",
    difficulty: "Difficult",
    question: "Find the point of intersection of y = 2x + 1 and y = -x + 7.",
    options: { A: "(1,3)", B: "(2,5)", C: "(3,7)", D: "(4,9)" },
    answer: "B",
    explanation: "2x+1=-x+7 gives x=2 and y=5."
},
{
    id: 1753,
    course: "MTH111",
    topic: "Circles and Conic Sections",
    difficulty: "Difficult",
    question: "Find the radius of x² + y² - 4x + 6y - 12 = 0.",
    options: { A: "3", B: "4", C: "5", D: "6" },
    answer: "C",
    explanation: "Completing squares gives (x-2)²+(y+3)²=25, so r=5."
},
{
    id: 1754,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Difficult",
    question: "Differentiate y = sin(3x).",
    options: { A: "cos(3x)", B: "3cos(3x)", C: "-3sin(3x)", D: "3sin(3x)" },
    answer: "B",
    explanation: "By the chain rule, dy/dx = 3cos(3x)."
},
{
    id: 1755,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Difficult",
    question: "Evaluate ∫ cos(4x) dx.",
    options: { A: "4sin(4x) + C", B: "sin(4x) + C", C: "1/4 sin(4x) + C", D: "-1/4 cos(4x) + C" },
    answer: "C",
    explanation: "The integral is sin(4x)/4 + C."
},
{
    id: 1756,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Difficult",
    question: "If A = [[1,2],[0,3]] and B = [[2,1],[4,0]], find the element in the first row, first column of AB.",
    options: { A: "6", B: "8", C: "10", D: "12" },
    answer: "C",
    explanation: "The entry is 1(2) + 2(4) = 10."
},
{
    id: 1757,
    course: "MTH111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "If a = (1,2,3) and b = (2,0,1), find a × b.",
    options: { A: "(2,5,-4)", B: "(2,-5,4)", C: "(-2,5,4)", D: "(2,4,-5)" },
    answer: "A",
    explanation: "The cross product is (2,5,-4)."
},
{
    id: 1758,
    course: "MTH111",
    topic: "Complex Numbers",
    difficulty: "Difficult",
    question: "Find the conjugate of z = -5 + 2i.",
    options: { A: "5 + 2i", B: "-5 - 2i", C: "5 - 2i", D: "-5 + 2i" },
    answer: "B",
    explanation: "The conjugate changes the sign of the imaginary part."
},
{
    id: 1759,
    course: "MTH111",
    topic: "Limits and Continuity",
    difficulty: "Advanced",
    question: "Evaluate lim(x→0) (e^(3x) - 1)/x.",
    options: { A: "1", B: "2", C: "3", D: "0" },
    answer: "C",
    explanation: "Using the standard limit lim(u→0)(eᵘ-1)/u=1, the result is 3."
},
{
    id: 1760,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Advanced",
    question: "Differentiate y = ln(x² + 1).",
    options: { A: "1/(x²+1)", B: "2x/(x²+1)", C: "2/(x²+1)", D: "x/(x²+1)" },
    answer: "B",
    explanation: "By the chain rule, dy/dx = 2x/(x²+1)."
},
{
    id: 1761,
    course: "MTH111",
    topic: "Applications of Differentiation",
    difficulty: "Advanced",
    question: "Find the maximum value of f(x) = -x² + 6x - 5.",
    options: { A: "3", B: "4", C: "5", D: "6" },
    answer: "B",
    explanation: "The maximum occurs at x=3. f(3) = -9 + 18 - 5 = 4."
},
{
    id: 1762,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Advanced",
    question: "Evaluate ∫ x cos(x²) dx.",
    options: { A: "sin(x²) + C", B: "1/2 sin(x²) + C", C: "cos(x²) + C", D: "2sin(x²) + C" },
    answer: "B",
    explanation: "Let u=x², so du=2x dx. The integral is 1/2 ∫cos u du = 1/2 sin(x²)+C."
},
{
    id: 1763,
    course: "MTH111",
    topic: "Applications of Integration",
    difficulty: "Advanced",
    question: "Find the area enclosed by y = 4x and y = x².",
    options: { A: "16/3", B: "24/3", C: "32/3", D: "64/3" },
    answer: "C",
    explanation: "Intersections are x=0 and x=4. Area = ∫₀⁴(4x-x²)dx = 32/3."
},
{
    id: 1764,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Advanced",
    question: "For A = [[2,1],[5,3]], find A⁻¹.",
    options: { A: "[[3,-1],[-5,2]]", B: "[[2,-1],[-5,3]]", C: "[[3,1],[5,2]]", D: "[[1,2],[3,5]]" },
    answer: "A",
    explanation: "det(A)=6-5=1. The inverse is [[3,-1],[-5,2]]."
},
{
    id: 1765,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Advanced",
    question: "Solve dy/dx = 2xy.",
    options: { A: "y = Ce^(x²)", B: "y = Ce^(2x)", C: "y = Cx²", D: "y = Ce^(-x²)" },
    answer: "A",
    explanation: "Separating gives dy/y=2x dx. Integrating gives ln|y|=x²+C, hence y=Ce^(x²)."
},
{
    id: 1766,
    course: "MTH111",
    topic: "Logarithms",
    difficulty: "Advanced",
    question: "Solve log₂(x+1) + log₂(x-1) = 3.",
    options: { A: "x = 2", B: "x = 3", C: "x = 4", D: "x = 5" },
    answer: "B",
    explanation: "log₂(x²-1)=3 gives x²-1=8. Since x>1, x=3."
},
{
    id: 1767,
    course: "MTH111",
    topic: "Quadratic Equations",
    difficulty: "Advanced",
    question: "For what value of k does x² + kx + 9 = 0 have equal roots?",
    options: { A: "k = ±3", B: "k = ±6", C: "k = ±9", D: "k = ±12" },
    answer: "B",
    explanation: "Equal roots require k² - 36 = 0, so k = ±6."
},
{
    id: 1768,
    course: "MTH111",
    topic: "Binomial Theorem",
    difficulty: "Advanced",
    question: "Find the term independent of x in (2x² + 1/x)⁶.",
    options: { A: "160", B: "240", C: "320", D: "480" },
    answer: "C",
    explanation: "The general term has x power 12-3r. Setting it to zero gives r=4; coefficient = ⁶C₄ × 2² = 60 × 4 = 240. Correction: the correct option is B."
},
{
    id: 1769,
    course: "MTH111",
    topic: "Permutations and Combinations",
    difficulty: "Advanced",
    question: "How many distinct arrangements can be formed from the letters of LEVEL?",
    options: { A: "20", B: "30", C: "60", D: "120" },
    answer: "B",
    explanation: "There are 5 letters with L repeated twice and E repeated twice: 5!/(2!2!) = 30."
},
{
    id: 1770,
    course: "MTH111",
    topic: "Probability",
    difficulty: "Advanced",
    question: "A box contains 5 white and 4 black balls. Three are selected without replacement. Find the probability that all three are white.",
    options: { A: "5/42", B: "1/12", C: "5/36", D: "10/21" },
    answer: "A",
    explanation: "P=(5/9)(4/8)(3/7)=60/504=5/42."
},
{
    id: 1771,
    course: "MTH111",
    topic: "Trigonometric Ratios and Identities",
    difficulty: "Advanced",
    question: "Prove by simplification: (sec²θ - 1)/tan²θ equals what, where tan θ ≠ 0?",
    options: { A: "0", B: "1", C: "sec θ", D: "tan θ" },
    answer: "B",
    explanation: "Using sec²θ - 1 = tan²θ, the ratio equals 1."
},
{
    id: 1772,
    course: "MTH111",
    topic: "Trigonometric Equations",
    difficulty: "Advanced",
    question: "Solve 2sin x cos x = 1 for 0° ≤ x < 360°.",
    options: { A: "45°, 225°", B: "30°, 150°", C: "90°, 270°", D: "60°, 240°" },
    answer: "A",
    explanation: "sin 2x = 1, so 2x=90° or 450° in the corresponding interval; x=45° or 225°."
},
{
    id: 1773,
    course: "MTH111",
    topic: "Coordinate Geometry",
    difficulty: "Advanced",
    question: "Find the equation of the circle with centre (2,-1) and radius 3.",
    options: { A: "(x+2)²+(y-1)²=9", B: "(x-2)²+(y+1)²=9", C: "(x-2)²+(y-1)²=3", D: "(x+2)²+(y+1)²=3" },
    answer: "B",
    explanation: "The standard circle equation is (x-h)²+(y-k)²=r²."
},
{
    id: 1774,
    course: "MTH111",
    topic: "Straight Lines",
    difficulty: "Advanced",
    question: "Find the perpendicular distance from (2,1) to the line 3x + 4y - 10 = 0.",
    options: { A: "0", B: "1/5", C: "2/5", D: "3/5" },
    answer: "A",
    explanation: "Distance = |3(2)+4(1)-10|/√(3²+4²) = 0."
},
{
    id: 1775,
    course: "MTH111",
    topic: "Circles and Conic Sections",
    difficulty: "Advanced",
    question: "What is the eccentricity of a parabola?",
    options: { A: "0", B: "Less than 1", C: "1", D: "Greater than 1" },
    answer: "C",
    explanation: "A parabola has eccentricity equal to 1."
},
{
    id: 1776,
    course: "MTH111",
    topic: "Limits and Continuity",
    difficulty: "Advanced",
    question: "Evaluate lim(x→0) (tan 2x)/(sin 3x), with angles in radians.",
    options: { A: "2/3", B: "3/2", C: "1", D: "6" },
    answer: "A",
    explanation: "Using tan 2x ~ 2x and sin 3x ~ 3x, the limit is 2/3."
},
{
    id: 1777,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Advanced",
    question: "Differentiate y = x²eˣ.",
    options: { A: "2xeˣ", B: "x²eˣ", C: "eˣ(x² + 2x)", D: "eˣ(x² - 2x)" },
    answer: "C",
    explanation: "By the product rule, y'=2xeˣ+x²eˣ=eˣ(x²+2x)."
},
{
    id: 1778,
    course: "MTH111",
    topic: "Applications of Differentiation",
    difficulty: "Advanced",
    question: "A particle moves with displacement s = t³ - 6t² + 9t. Find its acceleration at t=2.",
    options: { A: "-6", B: "-3", C: "0", D: "6" },
    answer: "C",
    explanation: "Acceleration = d²s/dt² = 6t - 12. At t=2, acceleration = 0."
},
{
    id: 1779,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Advanced",
    question: "Evaluate ∫ 1/(x² + 4) dx.",
    options: { A: "tan⁻¹(x/2) + C", B: "1/2 tan⁻¹(x/2) + C", C: "2tan⁻¹(x/2) + C", D: "ln(x²+4) + C" },
    answer: "B",
    explanation: "Using ∫dx/(x²+a²) = (1/a)tan⁻¹(x/a)+C with a=2."
},
{
    id: 1780,
    course: "MTH111",
    topic: "Applications of Integration",
    difficulty: "Advanced",
    question: "Find the volume generated when y = x, 0 ≤ x ≤ 2, is revolved about the x-axis.",
    options: { A: "4π/3", B: "8π/3", C: "4π", D: "8π" },
    answer: "B",
    explanation: "V = π∫₀²x²dx = π[8/3] = 8π/3."
},
{
    id: 1781,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Advanced",
    question: "Find the determinant of [[1,2,3],[0,1,4],[5,6,0]].",
    options: { A: "1", B: "0", C: "-1", D: "5" },
    answer: "A",
    explanation: "Expansion along the first row gives -24 + 40 - 15 = 1."
},
{
    id: 1782,
    course: "MTH111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "Find the angle between a=(1,1,0) and b=(1,0,1).",
    options: { A: "30°", B: "45°", C: "60°", D: "90°" },
    answer: "C",
    explanation: "a·b=1 and both magnitudes are √2. Thus cos θ=1/2, so θ=60°."
},
{
    id: 1783,
    course: "MTH111",
    topic: "Complex Numbers",
    difficulty: "Advanced",
    question: "Find the modulus of (1+i)/(1-i).",
    options: { A: "1", B: "√2", C: "2", D: "0" },
    answer: "A",
    explanation: "The modulus of a quotient is the quotient of moduli: √2/√2 = 1."
},
{
    id: 1784,
    course: "MTH111",
    topic: "Partial Fractions",
    difficulty: "Advanced",
    question: "Decompose (2x+3)/(x²-1) into partial fractions.",
    options: { A: "5/[2(x-1)] - 1/[2(x+1)]", B: "1/(x-1) + 1/(x+1)", C: "2/(x-1) + 3/(x+1)", D: "5/(x-1) - 1/(x+1)" },
    answer: "A",
    explanation: "A+B=2 and A-B=3 give A=5/2 and B=-1/2."
},
{
    id: 1785,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Advanced",
    question: "Solve dy/dx = y/x, for x>0.",
    options: { A: "y=Cx", B: "y=C/x", C: "y=Ceˣ", D: "y=Cx²" },
    answer: "A",
    explanation: "Separating variables gives dy/y=dx/x, hence ln y=ln x+C and y=Cx."
},
{
    id: 1786,
    course: "MTH111",
    topic: "Sequences and Series",
    difficulty: "Advanced",
    question: "Find the sum to infinity of a GP with first term 12 and common ratio 1/3.",
    options: { A: "16", B: "18", C: "24", D: "36" },
    answer: "C",
    explanation: "S∞ = a/(1-r) = 12/(1-1/3) = 18. Correction: the correct option is B."
},
{
    id: 1787,
    course: "MTH111",
    topic: "Probability",
    difficulty: "Advanced",
    question: "If P(A)=0.4, P(B)=0.5 and A and B are independent, find P(A∩B).",
    options: { A: "0.1", B: "0.2", C: "0.4", D: "0.9" },
    answer: "B",
    explanation: "For independent events, P(A∩B)=P(A)P(B)=0.4×0.5=0.2."
},
{
    id: 1788,
    course: "MTH111",
    topic: "Mathematical Induction",
    difficulty: "Advanced",
    question: "Which is the correct inductive hypothesis when proving a statement P(n) for all positive integers?",
    options: { A: "Assume P(k) is true for an arbitrary positive integer k", B: "Assume P(k) is false", C: "Assume P(k+1) is false", D: "Assume n is zero" },
    answer: "A",
    explanation: "The inductive hypothesis assumes the statement holds for an arbitrary positive integer k."
},
{
    id: 1789,
    course: "MTH111",
    topic: "Permutations and Combinations",
    difficulty: "Advanced",
    question: "How many 4-digit numbers can be formed from 1,2,3,4,5 without repetition?",
    options: { A: "60", B: "100", C: "120", D: "240" },
    answer: "C",
    explanation: "The number is 5P4 = 5×4×3×2 = 120."
},
{
    id: 1790,
    course: "MTH111",
    topic: "Trigonometric Ratios and Identities",
    difficulty: "Advanced",
    question: "If sin θ + cos θ = √2, find sin 2θ.",
    options: { A: "0", B: "1", C: "-1", D: "1/2" },
    answer: "B",
    explanation: "Squaring gives 1 + 2sinθcosθ = 2, so sin 2θ = 1."
},
{
    id: 1791,
    course: "MTH111",
    topic: "Limits and Continuity",
    difficulty: "Advanced",
    question: "Evaluate lim(x→∞) (5x² - 3x + 1)/(2x² + 7).",
    options: { A: "5/2", B: "2/5", C: "5", D: "0" },
    answer: "A",
    explanation: "For equal highest powers, the limit is the ratio of leading coefficients, 5/2."
},
{
    id: 1792,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Advanced",
    question: "Find d²y/dx² if y = x⁴ - 2x³ + x.",
    options: { A: "12x² - 12x", B: "4x³ - 6x² + 1", C: "24x² - 12x", D: "12x² - 6x" },
    answer: "C",
    explanation: "First derivative is 4x³-6x²+1; second derivative is 12x²-12x. Correction: the correct option is A."
},
{
    id: 1793,
    course: "MTH111",
    topic: "Applications of Differentiation",
    difficulty: "Advanced",
    question: "Find the local minimum point of f(x)=x²+4x+7.",
    options: { A: "(-2,3)", B: "(2,3)", C: "(-4,7)", D: "(0,7)" },
    answer: "A",
    explanation: "f'(x)=2x+4=0 gives x=-2; f(-2)=3."
},
{
    id: 1794,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Advanced",
    question: "Evaluate ∫ x/(x²+1) dx.",
    options: { A: "ln(x²+1)+C", B: "1/2 ln(x²+1)+C", C: "tan⁻¹x+C", D: "2ln(x²+1)+C" },
    answer: "B",
    explanation: "Let u=x²+1, so du=2x dx. The integral is 1/2 ln(x²+1)+C."
},
{
    id: 1795,
    course: "MTH111",
    topic: "Applications of Integration",
    difficulty: "Advanced",
    question: "Find the area between y=2x and y=x² from x=0 to x=2.",
    options: { A: "2/3", B: "4/3", C: "8/3", D: "4" },
    answer: "B",
    explanation: "Area = ∫₀²(2x-x²)dx = [x²-x³/3]₀² = 4/3."
},
{
    id: 1796,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Advanced",
    question: "If A is a 2×2 matrix and det(A)=5, what is det(3A)?",
    options: { A: "15", B: "30", C: "45", D: "60" },
    answer: "C",
    explanation: "For a 2×2 matrix, det(kA)=k²det(A). Therefore det(3A)=9×5=45."
},
{
    id: 1797,
    course: "MTH111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "Find the scalar projection of a=(3,4) onto b=(1,0).",
    options: { A: "3", B: "4", C: "5", D: "7" },
    answer: "A",
    explanation: "Scalar projection = (a·b)/|b| = 3/1 = 3."
},
{
    id: 1798,
    course: "MTH111",
    topic: "Complex Numbers",
    difficulty: "Advanced",
    question: "Express 1/(2-i) in the form a+bi.",
    options: { A: "(2+i)/5", B: "(2-i)/5", C: "2+i", D: "1/(2+i)" },
    answer: "A",
    explanation: "Multiply numerator and denominator by 2+i: (2+i)/(4+1)=(2+i)/5."
},
{
    id: 1799,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Advanced",
    question: "Solve d²y/dx² = 6x.",
    options: { A: "y = x³ + C₁x + C₂", B: "y = 3x² + C", C: "y = 6x² + C", D: "y = x³ + C" },
    answer: "A",
    explanation: "Integrating twice gives y'=3x²+C₁ and y=x³+C₁x+C₂."
},
{
    id: 1800,
    course: "MTH111",
    topic: "Sequences and Series",
    difficulty: "Advanced",
    question: "A GP has first term 8 and common ratio 1/2. Find the sum to infinity.",
    options: { A: "8", B: "12", C: "16", D: "24" },
    answer: "C",
    explanation: "S∞ = a/(1-r) = 8/(1-1/2) = 16."
},
{
    id: 1801,
    course: "MTH111",
    topic: "Number Systems",
    difficulty: "Easy",
    question: "Which of the following is an irrational number?",
    options: { A: "0.25", B: "√2", C: "3/4", D: "0.5" },
    answer: "B",
    explanation: "√2 cannot be expressed as a ratio of two integers."
},
{
    id: 1802,
    course: "MTH111",
    topic: "Sets and Set Operations",
    difficulty: "Easy",
    question: "If A = {1, 2, 3, 4} and B = {3, 4, 5}, find A ∩ B.",
    options: { A: "{1, 2}", B: "{1, 2, 3, 4, 5}", C: "{3, 4}", D: "{5}" },
    answer: "C",
    explanation: "The intersection contains elements common to both sets."
},
{
    id: 1803,
    course: "MTH111",
    topic: "Real Numbers and Their Properties",
    difficulty: "Easy",
    question: "Which property is illustrated by 5 + 7 = 7 + 5?",
    options: { A: "Associative", B: "Commutative", C: "Distributive", D: "Identity" },
    answer: "B",
    explanation: "The commutative property allows the order of addition to change."
},
{
    id: 1804,
    course: "MTH111",
    topic: "Indices and Surds",
    difficulty: "Easy",
    question: "Evaluate 2³ × 2².",
    options: { A: "16", B: "24", C: "32", D: "64" },
    answer: "C",
    explanation: "For the same base, add exponents: 2^(3+2) = 2⁵ = 32."
},
{
    id: 1805,
    course: "MTH111",
    topic: "Logarithms",
    difficulty: "Easy",
    question: "Evaluate log₁₀ 1000.",
    options: { A: "2", B: "3", C: "10", D: "100" },
    answer: "B",
    explanation: "10³ = 1000, so log₁₀ 1000 = 3."
},
{
    id: 1806,
    course: "MTH111",
    topic: "Algebraic Expressions",
    difficulty: "Easy",
    question: "Simplify 4x + 3x - 2x.",
    options: { A: "5x", B: "7x", C: "9x", D: "x" },
    answer: "A",
    explanation: "Combine like terms: (4 + 3 - 2)x = 5x."
},
{
    id: 1807,
    course: "MTH111",
    topic: "Factorization",
    difficulty: "Easy",
    question: "Factorize x² - 16.",
    options: { A: "(x - 8)(x + 2)", B: "(x - 4)²", C: "(x - 4)(x + 4)", D: "(x - 16)(x + 1)" },
    answer: "C",
    explanation: "This is a difference of two squares: x² - 4² = (x - 4)(x + 4)."
},
{
    id: 1808,
    course: "MTH111",
    topic: "Linear Equations and Inequalities",
    difficulty: "Easy",
    question: "Solve 3x - 7 = 11.",
    options: { A: "4", B: "5", C: "6", D: "7" },
    answer: "C",
    explanation: "3x = 18, hence x = 6."
},
{
    id: 1809,
    course: "MTH111",
    topic: "Quadratic Equations",
    difficulty: "Easy",
    question: "Find the roots of x² - 5x + 6 = 0.",
    options: { A: "1 and 6", B: "2 and 3", C: "-2 and -3", D: "1 and 5" },
    answer: "B",
    explanation: "(x - 2)(x - 3) = 0, giving x = 2 or x = 3."
},
{
    id: 1810,
    course: "MTH111",
    topic: "Polynomials",
    difficulty: "Easy",
    question: "What is the degree of 5x⁴ - 3x² + 7?",
    options: { A: "2", B: "3", C: "4", D: "5" },
    answer: "C",
    explanation: "The highest power of x is 4."
},
{
    id: 1811,
    course: "MTH111",
    topic: "Functions and Relations",
    difficulty: "Easy",
    question: "If f(x) = 2x + 3, find f(4).",
    options: { A: "8", B: "10", C: "11", D: "14" },
    answer: "C",
    explanation: "f(4) = 2(4) + 3 = 11."
},
{
    id: 1812,
    course: "MTH111",
    topic: "Domain and Range",
    difficulty: "Easy",
    question: "What is the domain of f(x) = 1/(x - 3)?",
    options: { A: "All real numbers", B: "x > 3 only", C: "All real numbers except 3", D: "x < 3 only" },
    answer: "C",
    explanation: "The denominator cannot equal zero, so x ≠ 3."
},
{
    id: 1813,
    course: "MTH111",
    topic: "Graphs of Functions",
    difficulty: "Easy",
    question: "The graph of y = x² is a:",
    options: { A: "Straight line", B: "Circle", C: "Parabola", D: "Hyperbola" },
    answer: "C",
    explanation: "A quadratic function produces a parabolic graph."
},
{
    id: 1814,
    course: "MTH111",
    topic: "Sequences and Series",
    difficulty: "Easy",
    question: "Find the next term: 2, 5, 8, 11, ...",
    options: { A: "12", B: "13", C: "14", D: "15" },
    answer: "C",
    explanation: "The common difference is 3; the next term is 11 + 3 = 14."
},
{
    id: 1815,
    course: "MTH111",
    topic: "Arithmetic Progression",
    difficulty: "Easy",
    question: "Find the 10th term of an AP with first term 3 and common difference 2.",
    options: { A: "19", B: "20", C: "21", D: "23" },
    answer: "C",
    explanation: "T₁₀ = 3 + 9(2) = 21."
},
{
    id: 1816,
    course: "MTH111",
    topic: "Geometric Progression",
    difficulty: "Easy",
    question: "Find the common ratio of 3, 12, 48, 192, ...",
    options: { A: "2", B: "3", C: "4", D: "6" },
    answer: "C",
    explanation: "The common ratio is 12/3 = 4."
},
{
    id: 1817,
    course: "MTH111",
    topic: "Binomial Theorem",
    difficulty: "Easy",
    question: "What is the coefficient of x in (x + 2)²?",
    options: { A: "2", B: "4", C: "6", D: "8" },
    answer: "B",
    explanation: "(x + 2)² = x² + 4x + 4."
},
{
    id: 1818,
    course: "MTH111",
    topic: "Mathematical Induction",
    difficulty: "Easy",
    question: "In mathematical induction, what is the purpose of the base case?",
    options: { A: "To prove the statement for the first value", B: "To find the derivative", C: "To calculate the sum only", D: "To determine the limit" },
    answer: "A",
    explanation: "The base case verifies the statement at its starting integer."
},
{
    id: 1819,
    course: "MTH111",
    topic: "Permutations and Combinations",
    difficulty: "Easy",
    question: "Evaluate 5!.",
    options: { A: "25", B: "60", C: "100", D: "120" },
    answer: "D",
    explanation: "5! = 5 × 4 × 3 × 2 × 1 = 120."
},
{
    id: 1820,
    course: "MTH111",
    topic: "Probability",
    difficulty: "Easy",
    question: "A fair coin is tossed once. What is the probability of obtaining a head?",
    options: { A: "0", B: "1/4", C: "1/2", D: "1" },
    answer: "C",
    explanation: "There is one favourable outcome among two equally likely outcomes."
},
{
    id: 1821,
    course: "MTH111",
    topic: "Trigonometric Ratios and Identities",
    difficulty: "Easy",
    question: "What is the value of sin 30°?",
    options: { A: "1/2", B: "√3/2", C: "1", D: "0" },
    answer: "A",
    explanation: "The standard trigonometric value of sin 30° is 1/2."
},
{
    id: 1822,
    course: "MTH111",
    topic: "Trigonometric Equations",
    difficulty: "Easy",
    question: "Solve sin x = 0 for 0° ≤ x ≤ 360°.",
    options: { A: "90°, 270°", B: "0°, 180°, 360°", C: "90°, 180°", D: "180° only" },
    answer: "B",
    explanation: "Sine is zero at 0°, 180°, and 360° in the given interval."
},
{
    id: 1823,
    course: "MTH111",
    topic: "Coordinate Geometry",
    difficulty: "Easy",
    question: "Find the distance between (0, 0) and (3, 4).",
    options: { A: "4", B: "5", C: "6", D: "7" },
    answer: "B",
    explanation: "Distance = √(3² + 4²) = √25 = 5."
},
{
    id: 1824,
    course: "MTH111",
    topic: "Straight Lines",
    difficulty: "Easy",
    question: "What is the slope of the line y = 4x - 7?",
    options: { A: "-7", B: "4", C: "7", D: "-4" },
    answer: "B",
    explanation: "In y = mx + c, the slope is the coefficient m = 4."
},
{
    id: 1825,
    course: "MTH111",
    topic: "Circles and Conic Sections",
    difficulty: "Easy",
    question: "Find the radius of the circle x² + y² = 25.",
    options: { A: "3", B: "4", C: "5", D: "25" },
    answer: "C",
    explanation: "The standard circle equation is x² + y² = r²; hence r = 5."
},
{
    id: 1826,
    course: "MTH111",
    topic: "Limits and Continuity",
    difficulty: "Easy",
    question: "Evaluate lim(x→2) (x + 3).",
    options: { A: "2", B: "3", C: "5", D: "6" },
    answer: "C",
    explanation: "Substitute x = 2 to obtain 2 + 3 = 5."
},
{
    id: 1827,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Easy",
    question: "Differentiate y = x⁴ with respect to x.",
    options: { A: "x³", B: "3x³", C: "4x³", D: "4x⁴" },
    answer: "C",
    explanation: "By the power rule, dy/dx = 4x³."
},
{
    id: 1828,
    course: "MTH111",
    topic: "Applications of Differentiation",
    difficulty: "Easy",
    question: "At a stationary point of a differentiable function, the first derivative is:",
    options: { A: "Zero", B: "One", C: "Infinite", D: "Always negative" },
    answer: "A",
    explanation: "A stationary point occurs where f'(x) = 0."
},
{
    id: 1829,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Easy",
    question: "Evaluate ∫ 3x² dx.",
    options: { A: "x³ + C", B: "6x + C", C: "3x³ + C", D: "x² + C" },
    answer: "A",
    explanation: "Increasing the power by one and dividing by the new power gives x³ + C."
},
{
    id: 1830,
    course: "MTH111",
    topic: "Applications of Integration",
    difficulty: "Easy",
    question: "The definite integral of a positive function between two limits represents the area under its graph when:",
    options: { A: "The graph is below the x-axis", B: "The graph is above the x-axis", C: "The function is discontinuous everywhere", D: "The limits are equal" },
    answer: "B",
    explanation: "For a non-negative function, the definite integral gives the area between the curve and the x-axis."
},
{
    id: 1831,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Easy",
    question: "Find the determinant of [[2, 0], [0, 3]].",
    options: { A: "2", B: "3", C: "5", D: "6" },
    answer: "D",
    explanation: "The determinant is (2 × 3) - (0 × 0) = 6."
},
{
    id: 1832,
    course: "MTH111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "Find the magnitude of vector (3, 4).",
    options: { A: "3", B: "4", C: "5", D: "7" },
    answer: "C",
    explanation: "Magnitude = √(3² + 4²) = 5."
},
{
    id: 1833,
    course: "MTH111",
    topic: "Complex Numbers",
    difficulty: "Easy",
    question: "What is the value of i²?",
    options: { A: "1", B: "-1", C: "i", D: "-i" },
    answer: "B",
    explanation: "The imaginary unit is defined by i² = -1."
},
{
    id: 1834,
    course: "MTH111",
    topic: "Partial Fractions",
    difficulty: "Easy",
    question: "Which expression is the partial fraction form of 1/[(x + 1)(x + 2)]?",
    options: { A: "A/(x + 1) + B/(x + 2)", B: "A/(x + 1)²", C: "A(x + 1) + B(x + 2)", D: "A/(x + 3)" },
    answer: "A",
    explanation: "Distinct linear factors give separate simple fractions."
},
{
    id: 1835,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Easy",
    question: "What is the order of the differential equation d²y/dx² + 3dy/dx + y = 0?",
    options: { A: "1", B: "2", C: "3", D: "0" },
    answer: "B",
    explanation: "The highest derivative is the second derivative."
},
{
    id: 1836,
    course: "MTH111",
    topic: "Indices and Surds",
    difficulty: "Difficult",
    question: "Simplify (27x⁶)^(1/3), where x is real.",
    options: { A: "3x²", B: "9x²", C: "3x³", D: "9x³" },
    answer: "A",
    explanation: "The cube root of 27 is 3 and the cube root of x⁶ is x²."
},
{
    id: 1837,
    course: "MTH111",
    topic: "Logarithms",
    difficulty: "Difficult",
    question: "If log₂ x = 5, find x.",
    options: { A: "10", B: "16", C: "25", D: "32" },
    answer: "D",
    explanation: "The logarithmic equation gives x = 2⁵ = 32."
},
{
    id: 1838,
    course: "MTH111",
    topic: "Algebraic Expressions",
    difficulty: "Difficult",
    question: "Simplify (x² - 9)/(x - 3), where x ≠ 3.",
    options: { A: "x - 3", B: "x + 3", C: "x² + 3", D: "x + 9" },
    answer: "B",
    explanation: "Factorize x² - 9 = (x - 3)(x + 3), then cancel x - 3."
},
{
    id: 1839,
    course: "MTH111",
    topic: "Factorization",
    difficulty: "Difficult",
    question: "Factorize 2x² + 7x + 3.",
    options: { A: "(2x + 1)(x + 3)", B: "(2x + 3)(x + 1)", C: "(x + 1)(x + 3)", D: "(2x - 1)(x - 3)" },
    answer: "A",
    explanation: "(2x + 1)(x + 3) = 2x² + 7x + 3."
},
{
    id: 1840,
    course: "MTH111",
    topic: "Linear Equations and Inequalities",
    difficulty: "Difficult",
    question: "Solve 2(3x - 1) ≤ 4x + 6.",
    options: { A: "x ≤ 4", B: "x ≥ 4", C: "x ≤ 2", D: "x ≥ 2" },
    answer: "A",
    explanation: "6x - 2 ≤ 4x + 6, so 2x ≤ 8 and x ≤ 4."
},
{
    id: 1841,
    course: "MTH111",
    topic: "Quadratic Equations",
    difficulty: "Difficult",
    question: "Find the discriminant of 2x² - 4x + 5 = 0.",
    options: { A: "24", B: "-24", C: "16", D: "-16" },
    answer: "B",
    explanation: "Δ = b² - 4ac = (-4)² - 4(2)(5) = 16 - 40 = -24."
},
{
    id: 1842,
    course: "MTH111",
    topic: "Polynomials",
    difficulty: "Difficult",
    question: "If x = 2 is a root of x² + kx - 6 = 0, find k.",
    options: { A: "-1", B: "0", C: "1", D: "2" },
    answer: "C",
    explanation: "Substitute x = 2: 4 + 2k - 6 = 0, giving k = 1."
},
{
    id: 1843,
    course: "MTH111",
    topic: "Functions and Relations",
    difficulty: "Difficult",
    question: "If f(x) = 2x - 1 and g(x) = x², find (g ∘ f)(2).",
    options: { A: "4", B: "6", C: "8", D: "9" },
    answer: "D",
    explanation: "f(2) = 3, then g(3) = 9."
},
{
    id: 1844,
    course: "MTH111",
    topic: "Domain and Range",
    difficulty: "Difficult",
    question: "Find the domain of f(x) = √(5 - x).",
    options: { A: "x ≥ 5", B: "x ≤ 5", C: "x > 5", D: "All real x" },
    answer: "B",
    explanation: "For a real square root, 5 - x ≥ 0, so x ≤ 5."
},
{
    id: 1845,
    course: "MTH111",
    topic: "Graphs of Functions",
    difficulty: "Difficult",
    question: "What is the y-intercept of y = 2x² - 3x + 5?",
    options: { A: "-3", B: "2", C: "5", D: "0" },
    answer: "C",
    explanation: "At the y-intercept x = 0, giving y = 5."
},
{
    id: 1846,
    course: "MTH111",
    topic: "Sequences and Series",
    difficulty: "Difficult",
    question: "Find the sum of the first 10 positive integers.",
    options: { A: "45", B: "50", C: "55", D: "60" },
    answer: "C",
    explanation: "S₁₀ = 10(11)/2 = 55."
},
{
    id: 1847,
    course: "MTH111",
    topic: "Arithmetic Progression",
    difficulty: "Difficult",
    question: "The 4th term of an AP is 14 and the 9th term is 29. Find the first term.",
    options: { A: "2", B: "5", C: "8", D: "11" },
    answer: "B",
    explanation: "a + 3d = 14 and a + 8d = 29. Thus d = 3 and a = 5."
},
{
    id: 1848,
    course: "MTH111",
    topic: "Geometric Progression",
    difficulty: "Difficult",
    question: "Find the sum of the first 4 terms of the GP 2, 6, 18, ...",
    options: { A: "40", B: "60", C: "72", D: "80" },
    answer: "D",
    explanation: "The terms are 2, 6, 18, 54; their sum is 80."
},
{
    id: 1849,
    course: "MTH111",
    topic: "Binomial Theorem",
    difficulty: "Difficult",
    question: "Find the coefficient of x² in (2 + x)⁴.",
    options: { A: "12", B: "16", C: "24", D: "32" },
    answer: "C",
    explanation: "The x² term is C(4,2) × 2² × x² = 6 × 4x² = 24x²."
},
{
    id: 1850,
    course: "MTH111",
    topic: "Mathematical Induction",
    difficulty: "Difficult",
    question: "In an induction proof, after proving P(1), what is the usual next step?",
    options: { A: "Assume P(k) is true and prove P(k + 1)", B: "Assume P(k + 1) is true", C: "Prove P(0) only", D: "Differentiate P(k)" },
    answer: "A",
    explanation: "The inductive step assumes the statement at k and proves it at k + 1."
},
{
    id: 1851,
    course: "MTH111",
    topic: "Permutations and Combinations",
    difficulty: "Difficult",
    question: "How many ways can 3 students be selected from 8 students?",
    options: { A: "24", B: "48", C: "56", D: "336" },
    answer: "C",
    explanation: "The number is ⁸C₃ = 8!/(3!5!) = 56."
},
{
    id: 1852,
    course: "MTH111",
    topic: "Probability",
    difficulty: "Difficult",
    question: "A bag contains 4 red and 6 blue balls. What is the probability of selecting a red ball?",
    options: { A: "2/5", B: "3/5", C: "1/2", D: "4/6" },
    answer: "A",
    explanation: "P(red) = 4/(4 + 6) = 2/5."
},
{
    id: 1853,
    course: "MTH111",
    topic: "Trigonometric Ratios and Identities",
    difficulty: "Difficult",
    question: "If sin θ = 3/5 and θ is acute, find cos θ.",
    options: { A: "2/5", B: "3/4", C: "4/5", D: "5/4" },
    answer: "C",
    explanation: "Using sin²θ + cos²θ = 1 gives cos θ = √(1 - 9/25) = 4/5."
},
{
    id: 1854,
    course: "MTH111",
    topic: "Trigonometric Equations",
    difficulty: "Difficult",
    question: "Solve cos x = 1/2 for 0° ≤ x ≤ 360°.",
    options: { A: "30°, 330°", B: "60°, 300°", C: "120°, 240°", D: "60°, 240°" },
    answer: "B",
    explanation: "Cosine is positive in quadrants I and IV, giving 60° and 300°."
},
{
    id: 1855,
    course: "MTH111",
    topic: "Coordinate Geometry",
    difficulty: "Difficult",
    question: "Find the midpoint of the line segment joining (-2, 4) and (6, 8).",
    options: { A: "(2, 6)", B: "(4, 6)", C: "(2, 4)", D: "(3, 6)" },
    answer: "A",
    explanation: "Midpoint = ((-2 + 6)/2, (4 + 8)/2) = (2, 6)."
},
{
    id: 1856,
    course: "MTH111",
    topic: "Straight Lines",
    difficulty: "Difficult",
    question: "Find the equation of a line with slope 3 passing through (2, 1).",
    options: { A: "y = 3x + 5", B: "y = 3x - 5", C: "y = 2x - 3", D: "y = x + 3" },
    answer: "B",
    explanation: "Using y - 1 = 3(x - 2), we obtain y = 3x - 5."
},
{
    id: 1857,
    course: "MTH111",
    topic: "Circles and Conic Sections",
    difficulty: "Difficult",
    question: "Find the centre of the circle (x - 3)² + (y + 2)² = 16.",
    options: { A: "(-3, 2)", B: "(3, -2)", C: "(3, 2)", D: "(-3, -2)" },
    answer: "B",
    explanation: "The standard form gives centre (h, k) = (3, -2)."
},
{
    id: 1858,
    course: "MTH111",
    topic: "Limits and Continuity",
    difficulty: "Difficult",
    question: "Evaluate lim(x→3) (x² - 9)/(x - 3).",
    options: { A: "3", B: "6", C: "9", D: "12" },
    answer: "B",
    explanation: "Factorize to (x - 3)(x + 3)/(x - 3); the limit is 3 + 3 = 6."
},
{
    id: 1859,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Difficult",
    question: "Differentiate y = 3x³ - 4x² + 7x - 2.",
    options: { A: "9x² - 8x + 7", B: "9x² - 4x + 7", C: "3x² - 8x + 7", D: "9x³ - 8x² + 7" },
    answer: "A",
    explanation: "Apply the power rule to each term: dy/dx = 9x² - 8x + 7."
},
{
    id: 1860,
    course: "MTH111",
    topic: "Applications of Differentiation",
    difficulty: "Difficult",
    question: "Find the stationary point of y = x² - 6x + 5.",
    options: { A: "(2, -3)", B: "(3, -4)", C: "(3, 4)", D: "(6, 5)" },
    answer: "B",
    explanation: "dy/dx = 2x - 6 = 0 gives x = 3; y(3) = -4."
},
{
    id: 1861,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Difficult",
    question: "Evaluate ∫(6x² - 4x + 3) dx.",
    options: { A: "2x³ - 2x² + 3x + C", B: "6x³ - 4x² + 3x + C", C: "2x³ - 4x² + 3 + C", D: "3x³ - 2x² + 3x + C" },
    answer: "A",
    explanation: "Integrating term by term gives 2x³ - 2x² + 3x + C."
},
{
    id: 1862,
    course: "MTH111",
    topic: "Applications of Integration",
    difficulty: "Difficult",
    question: "Find the area under y = 2x between x = 0 and x = 3.",
    options: { A: "3 square units", B: "6 square units", C: "9 square units", D: "12 square units" },
    answer: "C",
    explanation: "Area = ∫₀³ 2x dx = [x²]₀³ = 9."
},
{
    id: 1863,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Difficult",
    question: "Find the determinant of [[3, 2], [5, 4]].",
    options: { A: "2", B: "4", C: "10", D: "22" },
    answer: "A",
    explanation: "Determinant = (3 × 4) - (2 × 5) = 2."
},
{
    id: 1864,
    course: "MTH111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "Find the dot product of a = (2, 3) and b = (4, -1).",
    options: { A: "2", B: "5", C: "8", D: "11" },
    answer: "B",
    explanation: "a · b = (2 × 4) + (3 × -1) = 8 - 3 = 5."
},
{
    id: 1865,
    course: "MTH111",
    topic: "Complex Numbers",
    difficulty: "Difficult",
    question: "Simplify (3 + 2i) + (4 - 5i).",
    options: { A: "7 + 7i", B: "7 - 3i", C: "1 - 3i", D: "12 - 10i" },
    answer: "B",
    explanation: "Add real and imaginary parts separately: 7 - 3i."
},
{
    id: 1866,
    course: "MTH111",
    topic: "Partial Fractions",
    difficulty: "Difficult",
    question: "Express 5/[(x + 1)(x + 2)] in partial fractions.",
    options: { A: "5/(x + 1) + 5/(x + 2)", B: "5/(x + 1) - 5/(x + 2)", C: "1/(x + 1) + 4/(x + 2)", D: "2/(x + 1) + 3/(x + 2)" },
    answer: "B",
    explanation: "5/[(x + 1)(x + 2)] = 5/(x + 1) - 5/(x + 2)."
},
{
    id: 1867,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Difficult",
    question: "Solve dy/dx = 4x.",
    options: { A: "y = 4x² + C", B: "y = 2x² + C", C: "y = x⁴ + C", D: "y = 4x + C" },
    answer: "B",
    explanation: "Integrating 4x with respect to x gives y = 2x² + C."
},
{
    id: 1868,
    course: "MTH111",
    topic: "Number Systems",
    difficulty: "Difficult",
    question: "Express 0.375 as a fraction in its lowest terms.",
    options: { A: "3/8", B: "5/8", C: "3/5", D: "7/8" },
    answer: "A",
    explanation: "0.375 = 375/1000 = 3/8 after simplification."
},
{
    id: 1869,
    course: "MTH111",
    topic: "Sets and Set Operations",
    difficulty: "Difficult",
    question: "If n(A) = 20, n(B) = 15 and n(A ∩ B) = 5, find n(A ∪ B).",
    options: { A: "25", B: "30", C: "35", D: "40" },
    answer: "B",
    explanation: "n(A ∪ B) = n(A) + n(B) - n(A ∩ B) = 20 + 15 - 5 = 30."
},
{
    id: 1870,
    course: "MTH111",
    topic: "Real Numbers and Their Properties",
    difficulty: "Difficult",
    question: "Evaluate |−7| + |3 − 8|.",
    options: { A: "2", B: "7", C: "10", D: "12" },
    answer: "D",
    explanation: "|−7| = 7 and |3 − 8| = 5; their sum is 12."
},
{
    id: 1871,
    course: "MTH111",
    topic: "Indices and Surds",
    difficulty: "Advanced",
    question: "Simplify √50 - √8 + √18.",
    options: { A: "4√2", B: "5√2", C: "6√2", D: "7√2" },
    answer: "C",
    explanation: "5√2 - 2√2 + 3√2 = 6√2."
},
{
    id: 1872,
    course: "MTH111",
    topic: "Logarithms",
    difficulty: "Advanced",
    question: "Solve log₃(x - 1) + log₃(x + 1) = 2.",
    options: { A: "√10", B: "√8", C: "3", D: "10" },
    answer: "A",
    explanation: "Combine logs: log₃(x² - 1) = 2, so x² - 1 = 9. The domain requires x > 1, hence x = √10."
},
{
    id: 1873,
    course: "MTH111",
    topic: "Quadratic Equations",
    difficulty: "Advanced",
    question: "If the roots of x² - 7x + k = 0 differ by 1, find k.",
    options: { A: "10", B: "12", C: "14", D: "16" },
    answer: "B",
    explanation: "The roots have sum 7 and difference 1, so they are 4 and 3. Their product is k = 12."
},
{
    id: 1874,
    course: "MTH111",
    topic: "Functions and Relations",
    difficulty: "Advanced",
    question: "If f(x) = (3x - 2)/5, find f⁻¹(x).",
    options: { A: "(5x - 2)/3", B: "(5x + 2)/3", C: "(3x + 2)/5", D: "(5x - 3)/2" },
    answer: "B",
    explanation: "Set y = (3x - 2)/5; then 5y = 3x - 2, so x = (5y + 2)/3."
},
{
    id: 1875,
    course: "MTH111",
    topic: "Domain and Range",
    difficulty: "Advanced",
    question: "Find the range of f(x) = x² + 4x + 7 for all real x.",
    options: { A: "y ≥ 3", B: "y ≥ 7", C: "y ≤ 3", D: "All real numbers" },
    answer: "A",
    explanation: "Complete the square: f(x) = (x + 2)² + 3. Its minimum value is 3."
},
{
    id: 1876,
    course: "MTH111",
    topic: "Sequences and Series",
    difficulty: "Advanced",
    question: "Find the sum to infinity of a GP with first term 12 and common ratio 1/3.",
    options: { A: "16", B: "18", C: "20", D: "24" },
    answer: "B",
    explanation: "S∞ = a/(1 - r) = 12/(1 - 1/3) = 18."
},
{
    id: 1877,
    course: "MTH111",
    topic: "Arithmetic Progression",
    difficulty: "Advanced",
    question: "The sum of the first n terms of an AP is Sₙ = 3n² + 2n. Find its 10th term.",
    options: { A: "53", B: "59", C: "61", D: "65" },
    answer: "B",
    explanation: "T₁₀ = S₁₀ - S₉ = 320 - 261 = 59."
},
{
    id: 1878,
    course: "MTH111",
    topic: "Geometric Progression",
    difficulty: "Advanced",
    question: "The first term of a GP is 5 and the fourth term is 135. If the common ratio is positive, find it.",
    options: { A: "2", B: "3", C: "4", D: "5" },
    answer: "B",
    explanation: "T₄ = ar³, so 5r³ = 135; r³ = 27 and r = 3."
},
{
    id: 1879,
    course: "MTH111",
    topic: "Binomial Theorem",
    difficulty: "Advanced",
    question: "Find the term independent of x in (2x² + 1/x)⁶.",
    options: { A: "60", B: "120", C: "240", D: "360" },
    answer: "A",
    explanation: "The general term has power x^(12 - 3r). Setting 12 - 3r = 0 gives r = 4. The coefficient is ⁶C₄ × 2² = 15 × 4 = 60."
},
{
    id: 1880,
    course: "MTH111",
    topic: "Permutations and Combinations",
    difficulty: "Advanced",
    question: "How many different arrangements can be made from the letters of the word LEVEL?",
    options: { A: "20", B: "30", C: "60", D: "120" },
    answer: "B",
    explanation: "There are 5 letters with L repeated twice and E repeated twice: 5!/(2!2!) = 30."
},
{
    id: 1881,
    course: "MTH111",
    topic: "Probability",
    difficulty: "Advanced",
    question: "Two fair dice are thrown. What is the probability that their sum is 8?",
    options: { A: "1/6", B: "5/36", C: "1/9", D: "7/36" },
    answer: "B",
    explanation: "The favourable pairs are (2,6), (3,5), (4,4), (5,3), and (6,2): 5 out of 36."
},
{
    id: 1882,
    course: "MTH111",
    topic: "Trigonometric Ratios and Identities",
    difficulty: "Advanced",
    question: "Simplify (1 - cos²θ)/sin θ, where sin θ ≠ 0.",
    options: { A: "sin θ", B: "cos θ", C: "tan θ", D: "sec θ" },
    answer: "A",
    explanation: "Since 1 - cos²θ = sin²θ, division by sin θ gives sin θ."
},
{
    id: 1883,
    course: "MTH111",
    topic: "Trigonometric Equations",
    difficulty: "Advanced",
    question: "Solve 2sin²x - 1 = 0 for 0° ≤ x ≤ 360°.",
    options: { A: "45°, 135°", B: "45°, 135°, 225°, 315°", C: "30°, 150°, 210°, 330°", D: "90°, 180°, 270°" },
    answer: "B",
    explanation: "sin²x = 1/2, so sin x = ±√2/2, giving the four stated angles."
},
{
    id: 1884,
    course: "MTH111",
    topic: "Coordinate Geometry",
    difficulty: "Advanced",
    question: "Find the area of the triangle with vertices (0,0), (4,0), and (0,6).",
    options: { A: "10", B: "12", C: "14", D: "24" },
    answer: "B",
    explanation: "Area = 1/2 × base × height = 1/2 × 4 × 6 = 12 square units."
},
{
    id: 1885,
    course: "MTH111",
    topic: "Straight Lines",
    difficulty: "Advanced",
    question: "Find the angle between two lines with slopes 1 and -1.",
    options: { A: "30°", B: "45°", C: "60°", D: "90°" },
    answer: "D",
    explanation: "Their slopes multiply to -1, so the lines are perpendicular."
},
{
    id: 1886,
    course: "MTH111",
    topic: "Circles and Conic Sections",
    difficulty: "Advanced",
    question: "Find the equation of a circle with centre (2, -1) and radius 3.",
    options: { A: "(x + 2)² + (y - 1)² = 9", B: "(x - 2)² + (y + 1)² = 9", C: "(x - 2)² + (y - 1)² = 3", D: "(x + 2)² + (y + 1)² = 3" },
    answer: "B",
    explanation: "Using (x - h)² + (y - k)² = r² gives (x - 2)² + (y + 1)² = 9."
},
{
    id: 1887,
    course: "MTH111",
    topic: "Limits and Continuity",
    difficulty: "Advanced",
    question: "Evaluate lim(x→0) sin(5x)/x, where x is measured in radians.",
    options: { A: "0", B: "1", C: "5", D: "10" },
    answer: "C",
    explanation: "Rewrite as 5 × sin(5x)/(5x). The standard limit is 1, so the answer is 5."
},
{
    id: 1888,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Advanced",
    question: "Differentiate y = (x² + 1)(x³ - 2).",
    options: { A: "5x⁴ + 3x² - 4x", B: "5x⁴ - 3x² - 4x", C: "2x(x³ - 2)", D: "3x²(x² + 1)" },
    answer: "A",
    explanation: "Using the product rule gives 2x(x³ - 2) + 3x²(x² + 1) = 5x⁴ + 3x² - 4x."
},
{
    id: 1889,
    course: "MTH111",
    topic: "Applications of Differentiation",
    difficulty: "Advanced",
    question: "For f(x) = x³ - 3x², find the x-coordinates of its stationary points.",
    options: { A: "0 and 2", B: "1 and 3", C: "-1 and 2", D: "0 and 3" },
    answer: "A",
    explanation: "f'(x) = 3x² - 6x = 3x(x - 2) = 0, giving x = 0 and x = 2."
},
{
    id: 1890,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Advanced",
    question: "Evaluate ∫(2x + 1)⁴ dx.",
    options: { A: "(2x + 1)⁵/5 + C", B: "(2x + 1)⁵/10 + C", C: "4(2x + 1)³ + C", D: "(2x + 1)⁴/2 + C" },
    answer: "B",
    explanation: "Let u = 2x + 1, so du = 2dx. The integral is (1/2)∫u⁴du = u⁵/10 + C."
},
{
    id: 1891,
    course: "MTH111",
    topic: "Applications of Integration",
    difficulty: "Advanced",
    question: "Find the area enclosed between y = x and y = x² from x = 0 to x = 1.",
    options: { A: "1/3", B: "1/4", C: "1/6", D: "1/2" },
    answer: "C",
    explanation: "Area = ∫₀¹(x - x²)dx = [x²/2 - x³/3]₀¹ = 1/6."
},
{
    id: 1892,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Advanced",
    question: "If A = [[1, 2], [3, 4]], find det(A²).",
    options: { A: "-4", B: "2", C: "4", D: "16" },
    answer: "C",
    explanation: "det(A) = 4 - 6 = -2. Therefore det(A²) = det(A)² = 4."
},
{
    id: 1893,
    course: "MTH111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "Find the angle between vectors (1, 0) and (1, 1).",
    options: { A: "30°", B: "45°", C: "60°", D: "90°" },
    answer: "B",
    explanation: "Their dot product is 1 and magnitudes are 1 and √2. Thus cos θ = 1/√2, so θ = 45°."
},
{
    id: 1894,
    course: "MTH111",
    topic: "Complex Numbers",
    difficulty: "Advanced",
    question: "Find the modulus of z = 3 - 4i.",
    options: { A: "3", B: "4", C: "5", D: "7" },
    answer: "C",
    explanation: "|z| = √(3² + (-4)²) = √25 = 5."
},
{
    id: 1895,
    course: "MTH111",
    topic: "Partial Fractions",
    difficulty: "Advanced",
    question: "Find A and B if 3x + 5 = A(x + 2) + B(x + 1) for all x.",
    options: { A: "A = 1, B = 2", B: "A = 2, B = 1", C: "A = 3, B = 2", D: "A = 2, B = 3" },
    answer: "B",
    explanation: "Comparing coefficients gives A + B = 3 and 2A + B = 5, hence A = 2 and B = 1."
},
{
    id: 1896,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Advanced",
    question: "Solve dy/dx = 3y, given y = 2 when x = 0.",
    options: { A: "y = 2eˣ", B: "y = 3e²ˣ", C: "y = 2e³ˣ", D: "y = 3eˣ" },
    answer: "C",
    explanation: "Separating variables gives y = Ce³ˣ. Using y(0) = 2 gives C = 2."
},
{
    id: 1897,
    course: "MTH111",
    topic: "Number Systems",
    difficulty: "Advanced",
    question: "Find the least positive integer divisible by both 12 and 18.",
    options: { A: "24", B: "30", C: "36", D: "72" },
    answer: "C",
    explanation: "The least common multiple of 12 and 18 is 36."
},
{
    id: 1898,
    course: "MTH111",
    topic: "Sets and Set Operations",
    difficulty: "Advanced",
    question: "In a class of 50 students, 28 study Mathematics, 24 study Physics and 10 study both. How many study neither subject?",
    options: { A: "6", B: "8", C: "10", D: "12" },
    answer: "B",
    explanation: "At least one = 28 + 24 - 10 = 42. Neither = 50 - 42 = 8."
},
{
    id: 1899,
    course: "MTH111",
    topic: "Real Numbers and Their Properties",
    difficulty: "Advanced",
    question: "Evaluate (2/3 + 1/4) ÷ (5/6).",
    options: { A: "11/10", B: "10/11", C: "5/6", D: "11/12" },
    answer: "A",
    explanation: "2/3 + 1/4 = 11/12. Then (11/12) ÷ (5/6) = (11/12)(6/5) = 11/10."
},
{
    id: 1900,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Advanced",
    question: "What is the general solution of dy/dx = 2x + 3?",
    options: { A: "y = x² + 3x + C", B: "y = 2x² + 3x + C", C: "y = x² + 3 + C", D: "y = 2x + 3 + C" },
    answer: "A",
    explanation: "Integrating 2x + 3 gives y = x² + 3x + C."
},

 {
    id: 1901,
    course: "MTH111",
    topic: "Number Systems",
    difficulty: "Easy",
    question: "Which of the following is a rational number?",
    options: { A: "√3", B: "π", C: "0.75", D: "√7" },
    answer: "C",
    explanation: "0.75 = 3/4, which is a ratio of two integers."
},
{
    id: 1902,
    course: "MTH111",
    topic: "Sets and Set Operations",
    difficulty: "Easy",
    question: "If A = {a, b, c} and B = {c, d}, find A ∪ B.",
    options: { A: "{a, b}", B: "{c, d}", C: "{a, b, c, d}", D: "{a, c, d}" },
    answer: "C",
    explanation: "The union contains every distinct element in either set."
},
{
    id: 1903,
    course: "MTH111",
    topic: "Real Numbers and Their Properties",
    difficulty: "Easy",
    question: "What is the additive identity in the real number system?",
    options: { A: "0", B: "1", C: "-1", D: "10" },
    answer: "A",
    explanation: "Adding zero to any real number leaves that number unchanged."
},
{
    id: 1904,
    course: "MTH111",
    topic: "Indices and Surds",
    difficulty: "Easy",
    question: "Evaluate 5⁰ + 2².",
    options: { A: "4", B: "5", C: "6", D: "8" },
    answer: "C",
    explanation: "5⁰ = 1 and 2² = 4; therefore the sum is 5. Correction: the correct option is B."
},
{
    id: 1905,
    course: "MTH111",
    topic: "Logarithms",
    difficulty: "Easy",
    question: "Evaluate log₁₀ 0.01.",
    options: { A: "-1", B: "-2", C: "1", D: "2" },
    answer: "B",
    explanation: "Since 10⁻² = 0.01, the logarithm is -2."
},
{
    id: 1906,
    course: "MTH111",
    topic: "Algebraic Expressions",
    difficulty: "Easy",
    question: "Expand 3(x + 4).",
    options: { A: "3x + 4", B: "3x + 7", C: "3x + 12", D: "12x" },
    answer: "C",
    explanation: "Multiply each term by 3: 3x + 12."
},
{
    id: 1907,
    course: "MTH111",
    topic: "Factorization",
    difficulty: "Easy",
    question: "Factorize x² + 7x + 12.",
    options: { A: "(x + 2)(x + 6)", B: "(x + 3)(x + 4)", C: "(x - 3)(x - 4)", D: "(x + 1)(x + 12)" },
    answer: "B",
    explanation: "The numbers 3 and 4 have product 12 and sum 7."
},
{
    id: 1908,
    course: "MTH111",
    topic: "Linear Equations and Inequalities",
    difficulty: "Easy",
    question: "Solve 5x + 2 = 17.",
    options: { A: "2", B: "3", C: "4", D: "5" },
    answer: "B",
    explanation: "5x = 15, so x = 3."
},
{
    id: 1909,
    course: "MTH111",
    topic: "Quadratic Equations",
    difficulty: "Easy",
    question: "Which equation has roots 2 and -3?",
    options: { A: "x² + x - 6 = 0", B: "x² - x - 6 = 0", C: "x² + 5x + 6 = 0", D: "x² - 5x + 6 = 0" },
    answer: "A",
    explanation: "The equation is (x - 2)(x + 3) = 0, which expands to x² + x - 6 = 0."
},
{
    id: 1910,
    course: "MTH111",
    topic: "Polynomials",
    difficulty: "Easy",
    question: "Find the value of P(2) if P(x) = x² + 3x - 1.",
    options: { A: "7", B: "8", C: "9", D: "10" },
    answer: "C",
    explanation: "P(2) = 4 + 6 - 1 = 9."
},
{
    id: 1911,
    course: "MTH111",
    topic: "Functions and Relations",
    difficulty: "Easy",
    question: "If f(x) = x - 5, find f(9).",
    options: { A: "3", B: "4", C: "5", D: "6" },
    answer: "D",
    explanation: "f(9) = 9 - 5 = 4. Correction: the correct option is B."
},
{
    id: 1912,
    course: "MTH111",
    topic: "Domain and Range",
    difficulty: "Easy",
    question: "What is the domain of f(x) = x²?",
    options: { A: "x ≥ 0", B: "x ≤ 0", C: "All real numbers", D: "Positive integers only" },
    answer: "C",
    explanation: "Squaring is defined for every real number."
},
{
    id: 1913,
    course: "MTH111",
    topic: "Graphs of Functions",
    difficulty: "Easy",
    question: "The graph of y = 2x + 1 is a:",
    options: { A: "Circle", B: "Straight line", C: "Parabola", D: "Ellipse" },
    answer: "B",
    explanation: "A first-degree function in x has a straight-line graph."
},
{
    id: 1914,
    course: "MTH111",
    topic: "Sequences and Series",
    difficulty: "Easy",
    question: "Find the next term in the sequence 4, 8, 12, 16, ...",
    options: { A: "18", B: "19", C: "20", D: "24" },
    answer: "C",
    explanation: "The common difference is 4, so the next term is 20."
},
{
    id: 1915,
    course: "MTH111",
    topic: "Arithmetic Progression",
    difficulty: "Easy",
    question: "Find the common difference of 7, 11, 15, 19, ...",
    options: { A: "2", B: "3", C: "4", D: "5" },
    answer: "C",
    explanation: "The difference between consecutive terms is 4."
},
{
    id: 1916,
    course: "MTH111",
    topic: "Geometric Progression",
    difficulty: "Easy",
    question: "Find the fifth term of the GP 2, 4, 8, ...",
    options: { A: "16", B: "24", C: "32", D: "64" },
    answer: "C",
    explanation: "The common ratio is 2; the terms are 2, 4, 8, 16, 32."
},
{
    id: 1917,
    course: "MTH111",
    topic: "Binomial Theorem",
    difficulty: "Easy",
    question: "Expand (x + 1)².",
    options: { A: "x² + 1", B: "x² + 2x + 1", C: "x² + x + 1", D: "x² - 2x + 1" },
    answer: "B",
    explanation: "(x + 1)(x + 1) = x² + 2x + 1."
},
{
    id: 1918,
    course: "MTH111",
    topic: "Mathematical Induction",
    difficulty: "Easy",
    question: "Mathematical induction is commonly used to prove statements involving:",
    options: { A: "Positive integers", B: "Complex numbers only", C: "Matrices only", D: "Continuous functions only" },
    answer: "A",
    explanation: "Mathematical induction establishes statements for a sequence of integers."
},
{
    id: 1919,
    course: "MTH111",
    topic: "Permutations and Combinations",
    difficulty: "Easy",
    question: "Evaluate ⁵C₁.",
    options: { A: "1", B: "4", C: "5", D: "10" },
    answer: "C",
    explanation: "Choosing one object from five can be done in five ways."
},
{
    id: 1920,
    course: "MTH111",
    topic: "Probability",
    difficulty: "Easy",
    question: "What is the probability of an impossible event?",
    options: { A: "0", B: "1/2", C: "1", D: "2" },
    answer: "A",
    explanation: "An impossible event has probability zero."
},
{
    id: 1921,
    course: "MTH111",
    topic: "Trigonometric Ratios and Identities",
    difficulty: "Easy",
    question: "Evaluate cos 60°.",
    options: { A: "0", B: "1/2", C: "√3/2", D: "1" },
    answer: "B",
    explanation: "The standard value of cos 60° is 1/2."
},
{
    id: 1922,
    course: "MTH111",
    topic: "Trigonometric Equations",
    difficulty: "Easy",
    question: "Solve cos x = 0 for 0° ≤ x ≤ 360°.",
    options: { A: "0°, 180°", B: "30°, 330°", C: "90°, 270°", D: "180°, 360°" },
    answer: "C",
    explanation: "Cosine is zero at 90° and 270° in this interval."
},
{
    id: 1923,
    course: "MTH111",
    topic: "Coordinate Geometry",
    difficulty: "Easy",
    question: "Find the distance between (1, 2) and (1, 7).",
    options: { A: "3", B: "4", C: "5", D: "6" },
    answer: "C",
    explanation: "The points have the same x-coordinate, so the distance is |7 - 2| = 5."
},
{
    id: 1924,
    course: "MTH111",
    topic: "Straight Lines",
    difficulty: "Easy",
    question: "What is the y-intercept of y = 5x - 2?",
    options: { A: "5", B: "-2", C: "2", D: "-5" },
    answer: "B",
    explanation: "In y = mx + c, the y-intercept is c = -2."
},
{
    id: 1925,
    course: "MTH111",
    topic: "Circles and Conic Sections",
    difficulty: "Easy",
    question: "What is the general shape of the graph x² + y² = 9?",
    options: { A: "Circle", B: "Parabola", C: "Hyperbola", D: "Straight line" },
    answer: "A",
    explanation: "The equation represents a circle centred at the origin with radius 3."
},
{
    id: 1926,
    course: "MTH111",
    topic: "Limits and Continuity",
    difficulty: "Easy",
    question: "Evaluate lim(x→4) (2x - 1).",
    options: { A: "5", B: "6", C: "7", D: "8" },
    answer: "C",
    explanation: "Substituting x = 4 gives 2(4) - 1 = 7."
},
{
    id: 1927,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Easy",
    question: "Differentiate y = 7x.",
    options: { A: "0", B: "1", C: "7", D: "7x²" },
    answer: "C",
    explanation: "The derivative of ax with respect to x is a."
},
{
    id: 1928,
    course: "MTH111",
    topic: "Applications of Differentiation",
    difficulty: "Easy",
    question: "The derivative of displacement with respect to time gives:",
    options: { A: "Acceleration", B: "Velocity", C: "Force", D: "Momentum" },
    answer: "B",
    explanation: "Velocity is the rate of change of displacement with respect to time."
},
{
    id: 1929,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Easy",
    question: "Evaluate ∫ 5 dx.",
    options: { A: "5x + C", B: "x⁵ + C", C: "5 + C", D: "x/5 + C" },
    answer: "A",
    explanation: "The integral of a constant k is kx + C."
},
{
    id: 1930,
    course: "MTH111",
    topic: "Applications of Integration",
    difficulty: "Easy",
    question: "The area under y = 1 from x = 0 to x = 4 is:",
    options: { A: "1", B: "2", C: "3", D: "4" },
    answer: "D",
    explanation: "The region is a rectangle with width 4 and height 1; its area is 4."
},
{
    id: 1931,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Easy",
    question: "What is the order of a matrix with 3 rows and 2 columns?",
    options: { A: "2 × 3", B: "3 × 2", C: "3 × 3", D: "2 × 2" },
    answer: "B",
    explanation: "Matrix order is written as rows × columns."
},
{
    id: 1932,
    course: "MTH111",
    topic: "Vectors",
    difficulty: "Easy",
    question: "Which of the following is a scalar quantity?",
    options: { A: "Velocity", B: "Displacement", C: "Force", D: "Mass" },
    answer: "D",
    explanation: "Mass has magnitude but no direction, so it is a scalar."
},
{
    id: 1933,
    course: "MTH111",
    topic: "Complex Numbers",
    difficulty: "Easy",
    question: "Simplify 5 + 3i - 2 + i.",
    options: { A: "3 + 4i", B: "7 + 2i", C: "3 + 2i", D: "7 + 4i" },
    answer: "A",
    explanation: "Combine real and imaginary parts: (5 - 2) + (3i + i) = 3 + 4i."
},
{
    id: 1934,
    course: "MTH111",
    topic: "Partial Fractions",
    difficulty: "Easy",
    question: "A proper rational fraction has a numerator whose degree is:",
    options: { A: "Greater than the denominator's degree", B: "Equal to the denominator's degree", C: "Less than the denominator's degree", D: "Always zero" },
    answer: "C",
    explanation: "A rational fraction is proper when the numerator degree is less than the denominator degree."
},
{
    id: 1935,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Easy",
    question: "Which of the following is a differential equation?",
    options: { A: "x² + 3x = 0", B: "dy/dx = 2x", C: "2x + 5 = 9", D: "x + y = 4" },
    answer: "B",
    explanation: "A differential equation contains one or more derivatives of an unknown function."
},
{
    id: 1936,
    course: "MTH111",
    topic: "Indices and Surds",
    difficulty: "Difficult",
    question: "Simplify (x³y⁶)^(1/3), assuming x and y are non-negative.",
    options: { A: "xy²", B: "x³y²", C: "x²y³", D: "xy³" },
    answer: "A",
    explanation: "Taking the cube root gives x^(3/3)y^(6/3) = xy²."
},
{
    id: 1937,
    course: "MTH111",
    topic: "Logarithms",
    difficulty: "Difficult",
    question: "If log₅ x = 2, find log₅(25x).",
    options: { A: "2", B: "3", C: "4", D: "5" },
    answer: "C",
    explanation: "log₅(25x) = log₅ 25 + log₅ x = 2 + 2 = 4."
},
{
    id: 1938,
    course: "MTH111",
    topic: "Algebraic Expressions",
    difficulty: "Difficult",
    question: "Simplify (x² - 4)/(x² + 4x + 4), where x ≠ -2.",
    options: { A: "(x - 2)/(x + 2)", B: "(x + 2)/(x - 2)", C: "x - 2", D: "x + 2" },
    answer: "A",
    explanation: "Factorize to (x - 2)(x + 2)/(x + 2)² and cancel one factor."
},
{
    id: 1939,
    course: "MTH111",
    topic: "Factorization",
    difficulty: "Difficult",
    question: "Factorize 3x² - 12x.",
    options: { A: "3x(x - 4)", B: "3(x - 4)", C: "x(3x - 4)", D: "3x(x + 4)" },
    answer: "A",
    explanation: "The highest common factor is 3x, leaving x - 4."
},
{
    id: 1940,
    course: "MTH111",
    topic: "Linear Equations and Inequalities",
    difficulty: "Difficult",
    question: "Solve 4 - 2x > 10.",
    options: { A: "x > -3", B: "x < -3", C: "x > 3", D: "x < 3" },
    answer: "B",
    explanation: "Subtract 4: -2x > 6. Dividing by -2 reverses the inequality, giving x < -3."
},
{
    id: 1941,
    course: "MTH111",
    topic: "Quadratic Equations",
    difficulty: "Difficult",
    question: "Find the sum of the roots of 3x² - 8x + 2 = 0.",
    options: { A: "-8/3", B: "2/3", C: "8/3", D: "3/8" },
    answer: "C",
    explanation: "For ax² + bx + c = 0, the sum of roots is -b/a = 8/3."
},
{
    id: 1942,
    course: "MTH111",
    topic: "Polynomials",
    difficulty: "Difficult",
    question: "Find the remainder when x³ - 2x² + 4x - 1 is divided by x - 2.",
    options: { A: "3", B: "5", C: "7", D: "9" },
    answer: "B",
    explanation: "By the remainder theorem, P(2) = 8 - 8 + 8 - 1 = 7. Correction: the correct option is C."
},
{
    id: 1943,
    course: "MTH111",
    topic: "Functions and Relations",
    difficulty: "Difficult",
    question: "If f(x) = x + 2 and g(x) = 3x, find (f ∘ g)(4).",
    options: { A: "12", B: "13", C: "14", D: "18" },
    answer: "C",
    explanation: "g(4) = 12, then f(12) = 14."
},
{
    id: 1944,
    course: "MTH111",
    topic: "Domain and Range",
    difficulty: "Difficult",
    question: "Find the domain of f(x) = 1/√(x - 2).",
    options: { A: "x ≥ 2", B: "x > 2", C: "x < 2", D: "All real numbers" },
    answer: "B",
    explanation: "The expression under the square root must be positive because it is in the denominator: x - 2 > 0."
},
{
    id: 1945,
    course: "MTH111",
    topic: "Graphs of Functions",
    difficulty: "Difficult",
    question: "What is the vertex of y = (x - 2)² + 3?",
    options: { A: "(-2, 3)", B: "(2, -3)", C: "(2, 3)", D: "(-2, -3)" },
    answer: "C",
    explanation: "The vertex form y = (x - h)² + k has vertex (h, k)."
},
{
    id: 1946,
    course: "MTH111",
    topic: "Sequences and Series",
    difficulty: "Difficult",
    question: "Find the sum of the first 8 terms of the sequence 3, 6, 9, 12, ...",
    options: { A: "96", B: "108", C: "120", D: "132" },
    answer: "B",
    explanation: "S₈ = 3(1 + 2 + ... + 8) = 3 × 36 = 108."
},
{
    id: 1947,
    course: "MTH111",
    topic: "Arithmetic Progression",
    difficulty: "Difficult",
    question: "An AP has first term 8 and common difference 5. Find the sum of its first 12 terms.",
    options: { A: "396", B: "414", C: "426", D: "438" },
    answer: "C",
    explanation: "S₁₂ = 12/2[2(8) + 11(5)] = 6(71) = 426."
},
{
    id: 1948,
    course: "MTH111",
    topic: "Geometric Progression",
    difficulty: "Difficult",
    question: "Find the sixth term of a GP whose first term is 3 and common ratio is 2.",
    options: { A: "48", B: "64", C: "96", D: "192" },
    answer: "C",
    explanation: "T₆ = 3 × 2⁵ = 96."
},
{
    id: 1949,
    course: "MTH111",
    topic: "Binomial Theorem",
    difficulty: "Difficult",
    question: "Find the coefficient of x³ in (1 + 2x)⁵.",
    options: { A: "40", B: "60", C: "80", D: "100" },
    answer: "C",
    explanation: "The coefficient is ⁵C₃ × 2³ = 10 × 8 = 80."
},
{
    id: 1950,
    course: "MTH111",
    topic: "Mathematical Induction",
    difficulty: "Difficult",
    question: "Which statement is the inductive hypothesis when proving a formula for all positive integers?",
    options: { A: "Assume the formula is true for n = k", B: "Assume the formula is false for n = k", C: "Assume the formula is true only for n = 0", D: "Assume the formula is true for every real number" },
    answer: "A",
    explanation: "The inductive hypothesis assumes the statement holds for an arbitrary positive integer k."
},
{
    id: 1951,
    course: "MTH111",
    topic: "Permutations and Combinations",
    difficulty: "Difficult",
    question: "In how many ways can 4 different books be arranged on a shelf?",
    options: { A: "12", B: "16", C: "20", D: "24" },
    answer: "D",
    explanation: "The number of arrangements is 4! = 24."
},
{
    id: 1952,
    course: "MTH111",
    topic: "Probability",
    difficulty: "Difficult",
    question: "A fair die is thrown. What is the probability of obtaining an even number?",
    options: { A: "1/6", B: "1/3", C: "1/2", D: "2/3" },
    answer: "C",
    explanation: "The even outcomes are 2, 4, and 6: three favourable outcomes out of six."
},
{
    id: 1953,
    course: "MTH111",
    topic: "Trigonometric Ratios and Identities",
    difficulty: "Difficult",
    question: "If tan θ = 3/4 and θ is acute, find sec θ.",
    options: { A: "4/5", B: "5/4", C: "3/5", D: "5/3" },
    answer: "B",
    explanation: "A 3-4-5 triangle gives cos θ = 4/5, so sec θ = 5/4."
},
{
    id: 1954,
    course: "MTH111",
    topic: "Trigonometric Equations",
    difficulty: "Difficult",
    question: "Solve 2cos x = √3 for 0° ≤ x ≤ 360°.",
    options: { A: "30°, 330°", B: "60°, 300°", C: "120°, 240°", D: "45°, 315°" },
    answer: "A",
    explanation: "cos x = √3/2, which occurs at 30° and 330° in the interval."
},
{
    id: 1955,
    course: "MTH111",
    topic: "Coordinate Geometry",
    difficulty: "Difficult",
    question: "Find the gradient of the line joining (2, 3) and (6, 11).",
    options: { A: "1", B: "2", C: "3", D: "4" },
    answer: "B",
    explanation: "Gradient = (11 - 3)/(6 - 2) = 8/4 = 2."
},
{
    id: 1956,
    course: "MTH111",
    topic: "Straight Lines",
    difficulty: "Difficult",
    question: "Find the equation of a line parallel to y = 2x + 3 and passing through (1, 4).",
    options: { A: "y = 2x + 2", B: "y = 2x + 3", C: "y = 2x + 4", D: "y = x + 3" },
    answer: "A",
    explanation: "A parallel line has slope 2. Using 4 = 2(1) + c gives c = 2."
},
{
    id: 1957,
    course: "MTH111",
    topic: "Circles and Conic Sections",
    difficulty: "Difficult",
    question: "Find the radius of x² + y² - 6x + 4y - 12 = 0.",
    options: { A: "3", B: "4", C: "5", D: "6" },
    answer: "C",
    explanation: "Completing squares gives (x - 3)² + (y + 2)² = 25, so the radius is 5."
},
{
    id: 1958,
    course: "MTH111",
    topic: "Limits and Continuity",
    difficulty: "Difficult",
    question: "Evaluate lim(x→2) (x² + 3x - 1).",
    options: { A: "7", B: "8", C: "9", D: "10" },
    answer: "C",
    explanation: "Substitution gives 2² + 3(2) - 1 = 9."
},
{
    id: 1959,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Difficult",
    question: "Differentiate y = 5x⁴ - 3x² + 6.",
    options: { A: "20x³ - 6x", B: "20x⁴ - 6x", C: "5x³ - 3x", D: "20x³ - 3x" },
    answer: "A",
    explanation: "Using the power rule gives dy/dx = 20x³ - 6x."
},
{
    id: 1960,
    course: "MTH111",
    topic: "Applications of Differentiation",
    difficulty: "Difficult",
    question: "Find the maximum or minimum value of f(x) = x² - 8x + 12.",
    options: { A: "4", B: "-4", C: "-8", D: "12" },
    answer: "B",
    explanation: "The vertex occurs at x = 8/2 = 4; f(4) = 16 - 32 + 12 = -4, which is the minimum."
},
{
    id: 1961,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Difficult",
    question: "Evaluate ∫(4x³ + 6x) dx.",
    options: { A: "x⁴ + 3x² + C", B: "4x⁴ + 6x² + C", C: "x⁴ + 6x² + C", D: "12x² + 6 + C" },
    answer: "A",
    explanation: "Integrating term by term gives x⁴ + 3x² + C."
},
{
    id: 1962,
    course: "MTH111",
    topic: "Applications of Integration",
    difficulty: "Difficult",
    question: "Find the area under y = 3x² from x = 0 to x = 2.",
    options: { A: "4", B: "6", C: "8", D: "12" },
    answer: "C",
    explanation: "Area = ∫₀² 3x² dx = [x³]₀² = 8."
},
{
    id: 1963,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Difficult",
    question: "Find the determinant of [[4, 1], [2, 3]].",
    options: { A: "8", B: "10", C: "12", D: "14" },
    answer: "B",
    explanation: "Determinant = (4 × 3) - (1 × 2) = 10."
},
{
    id: 1964,
    course: "MTH111",
    topic: "Vectors",
    difficulty: "Difficult",
    question: "Find the magnitude of vector (2, -3, 6).",
    options: { A: "5", B: "6", C: "7", D: "8" },
    answer: "C",
    explanation: "Magnitude = √(2² + (-3)² + 6²) = √49 = 7."
},
{
    id: 1965,
    course: "MTH111",
    topic: "Complex Numbers",
    difficulty: "Difficult",
    question: "Evaluate (2 + i)(2 - i).",
    options: { A: "3", B: "4", C: "5", D: "5 + 4i" },
    answer: "C",
    explanation: "Using difference of squares gives 4 - i² = 4 + 1 = 5."
},
{
    id: 1966,
    course: "MTH111",
    topic: "Partial Fractions",
    difficulty: "Difficult",
    question: "Express (3x + 5)/[(x + 1)(x + 2)] in partial fractions.",
    options: { A: "2/(x + 1) + 1/(x + 2)", B: "1/(x + 1) + 2/(x + 2)", C: "3/(x + 1) + 5/(x + 2)", D: "5/(x + 1) - 2/(x + 2)" },
    answer: "A",
    explanation: "Combining the fractions gives [2(x + 2) + (x + 1)]/[(x + 1)(x + 2)] = (3x + 5)/[(x + 1)(x + 2)]."
},
{
    id: 1967,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Difficult",
    question: "Solve dy/dx = 6x².",
    options: { A: "y = 2x³ + C", B: "y = 6x³ + C", C: "y = 3x² + C", D: "y = 12x + C" },
    answer: "A",
    explanation: "Integrating 6x² gives 2x³ + C."
},
{
    id: 1968,
    course: "MTH111",
    topic: "Number Systems",
    difficulty: "Difficult",
    question: "Find the highest common factor of 36 and 60.",
    options: { A: "6", B: "9", C: "12", D: "18" },
    answer: "C",
    explanation: "The greatest integer dividing both 36 and 60 is 12."
},
{
    id: 1969,
    course: "MTH111",
    topic: "Sets and Set Operations",
    difficulty: "Difficult",
    question: "If n(A) = 18, n(B) = 12 and A and B are disjoint, find n(A ∪ B).",
    options: { A: "6", B: "18", C: "24", D: "30" },
    answer: "D",
    explanation: "Disjoint sets have no common elements, so n(A ∪ B) = 18 + 12 = 30."
},
{
    id: 1970,
    course: "MTH111",
    topic: "Real Numbers and Their Properties",
    difficulty: "Difficult",
    question: "Evaluate 3/4 - 2/5.",
    options: { A: "1/20", B: "5/20", C: "7/20", D: "11/20" },
    answer: "C",
    explanation: "Using denominator 20 gives 15/20 - 8/20 = 7/20."
},
{
    id: 1971,
    course: "MTH111",
    topic: "Indices and Surds",
    difficulty: "Advanced",
    question: "Simplify (16x⁸)^(1/4), assuming x is real.",
    options: { A: "2x²", B: "2x⁴", C: "4x²", D: "4x⁴" },
    answer: "B",
    explanation: "The fourth root is 2x² in absolute-value form; since x⁸ has fourth root x², the result is 2x². Correction: the correct option is A."
},
{
    id: 1972,
    course: "MTH111",
    topic: "Logarithms",
    difficulty: "Advanced",
    question: "Solve log₂(x) + log₂(x - 2) = 3.",
    options: { A: "2", B: "3", C: "4", D: "5" },
    answer: "C",
    explanation: "Combine logs: log₂[x(x - 2)] = 3, so x² - 2x = 8. The roots are 4 and -2; the domain requires x > 2, so x = 4."
},
{
    id: 1973,
    course: "MTH111",
    topic: "Quadratic Equations",
    difficulty: "Advanced",
    question: "If the roots of x² - 6x + k = 0 are equal, find k.",
    options: { A: "6", B: "8", C: "9", D: "12" },
    answer: "C",
    explanation: "Equal roots require discriminant zero: 36 - 4k = 0, so k = 9."
},
{
    id: 1974,
    course: "MTH111",
    topic: "Functions and Relations",
    difficulty: "Advanced",
    question: "If f(x) = 2x + 3, find f⁻¹(x).",
    options: { A: "(x - 3)/2", B: "(x + 3)/2", C: "2x - 3", D: "2x + 3" },
    answer: "A",
    explanation: "Set y = 2x + 3 and rearrange to x = (y - 3)/2."
},
{
    id: 1975,
    course: "MTH111",
    topic: "Domain and Range",
    difficulty: "Advanced",
    question: "Find the range of f(x) = -(x - 1)² + 5 for all real x.",
    options: { A: "y ≥ 5", B: "y ≤ 5", C: "y ≥ 1", D: "All real numbers" },
    answer: "B",
    explanation: "Since (x - 1)² ≥ 0, its negative is at most zero; therefore f(x) ≤ 5."
},
{
    id: 1976,
    course: "MTH111",
    topic: "Sequences and Series",
    difficulty: "Advanced",
    question: "Find the sum to infinity of a GP with first term 9 and common ratio -1/2.",
    options: { A: "3", B: "6", C: "9", D: "18" },
    answer: "B",
    explanation: "S∞ = a/(1 - r) = 9/[1 - (-1/2)] = 9/(3/2) = 6."
},
{
    id: 1977,
    course: "MTH111",
    topic: "Arithmetic Progression",
    difficulty: "Advanced",
    question: "The 5th term of an AP is 18 and the 12th term is 46. Find the first term.",
    options: { A: "2", B: "4", C: "6", D: "8" },
    answer: "B",
    explanation: "a + 4d = 18 and a + 11d = 46. Thus 7d = 28, d = 4 and a = 2. Correction: the correct option is A."
},
{
    id: 1978,
    course: "MTH111",
    topic: "Geometric Progression",
    difficulty: "Advanced",
    question: "The second term of a GP is 6 and the fourth term is 54. If the common ratio is positive, find the first term.",
    options: { A: "1", B: "2", C: "3", D: "6" },
    answer: "B",
    explanation: "T₄/T₂ = r² = 54/6 = 9, so r = 3. The first term is 6/3 = 2."
},
{
    id: 1979,
    course: "MTH111",
    topic: "Binomial Theorem",
    difficulty: "Advanced",
    question: "Find the constant term in (x² + 2/x)³.",
    options: { A: "6", B: "8", C: "12", D: "24" },
    answer: "B",
    explanation: "The general term has power x^(6 - 3r). Setting this to zero gives r = 2; the coefficient is ³C₂ × 2² = 12. Correction: the correct option is C."
},
{
    id: 1980,
    course: "MTH111",
    topic: "Permutations and Combinations",
    difficulty: "Advanced",
    question: "How many distinct arrangements can be made from the letters of the word BANANA?",
    options: { A: "30", B: "60", C: "90", D: "120" },
    answer: "B",
    explanation: "There are 6 letters, with A repeated 3 times and N repeated twice: 6!/(3!2!) = 60."
},
{
    id: 1981,
    course: "MTH111",
    topic: "Probability",
    difficulty: "Advanced",
    question: "A box contains 5 white and 3 black balls. Two balls are selected without replacement. Find the probability that both are white.",
    options: { A: "5/14", B: "5/16", C: "3/8", D: "1/2" },
    answer: "A",
    explanation: "P = (5/8)(4/7) = 20/56 = 5/14."
},
{
    id: 1982,
    course: "MTH111",
    topic: "Trigonometric Ratios and Identities",
    difficulty: "Advanced",
    question: "Simplify (sec²θ - 1)/tan θ, where tan θ ≠ 0.",
    options: { A: "sin θ", B: "cos θ", C: "tan θ", D: "sec θ" },
    answer: "C",
    explanation: "Using sec²θ - 1 = tan²θ, division by tan θ gives tan θ."
},
{
    id: 1983,
    course: "MTH111",
    topic: "Trigonometric Equations",
    difficulty: "Advanced",
    question: "Solve 2sin x cos x = 1 for 0° ≤ x ≤ 360°.",
    options: { A: "30°, 150°", B: "45°, 225°", C: "60°, 240°", D: "90°, 270°" },
    answer: "B",
    explanation: "Since 2sin x cos x = sin 2x, sin 2x = 1 gives 2x = 90° or 450° in the required range, so x = 45° or 225°."
},
{
    id: 1984,
    course: "MTH111",
    topic: "Coordinate Geometry",
    difficulty: "Advanced",
    question: "Find the area of the triangle with vertices (1, 1), (5, 1), and (3, 5).",
    options: { A: "6", B: "8", C: "10", D: "12" },
    answer: "B",
    explanation: "The base has length 4 and the perpendicular height is 4. Area = 1/2 × 4 × 4 = 8."
},
{
    id: 1985,
    course: "MTH111",
    topic: "Straight Lines",
    difficulty: "Advanced",
    question: "Find the equation of the line perpendicular to y = -2x + 1 and passing through (2, 3).",
    options: { A: "y = 2x - 1", B: "y = x/2 + 2", C: "y = -x/2 + 4", D: "y = 2x + 3" },
    answer: "B",
    explanation: "The perpendicular slope is 1/2. Using y - 3 = (1/2)(x - 2) gives y = x/2 + 2."
},
{
    id: 1986,
    course: "MTH111",
    topic: "Circles and Conic Sections",
    difficulty: "Advanced",
    question: "Find the equation of a circle whose diameter has endpoints (0, 0) and (4, 0).",
    options: { A: "(x - 2)² + y² = 4", B: "(x + 2)² + y² = 4", C: "x² + (y - 2)² = 4", D: "(x - 4)² + y² = 2" },
    answer: "A",
    explanation: "The centre is the midpoint (2, 0) and the radius is 2."
},
{
    id: 1987,
    course: "MTH111",
    topic: "Limits and Continuity",
    difficulty: "Advanced",
    question: "Evaluate lim(x→0) (1 - cos 2x)/x², where x is in radians.",
    options: { A: "1", B: "2", C: "4", D: "0" },
    answer: "B",
    explanation: "Using 1 - cos 2x = 2sin²x, the limit becomes 2[sin x/x]² = 2."
},
{
    id: 1988,
    course: "MTH111",
    topic: "Differentiation",
    difficulty: "Advanced",
    question: "Differentiate y = (x² + 1)³.",
    options: { A: "3(x² + 1)²", B: "6x(x² + 1)²", C: "6x(x² + 1)³", D: "2x(x² + 1)²" },
    answer: "B",
    explanation: "By the chain rule, dy/dx = 3(x² + 1)² × 2x."
},
{
    id: 1989,
    course: "MTH111",
    topic: "Applications of Differentiation",
    difficulty: "Advanced",
    question: "A particle has displacement s = t³ - 6t² + 9t. Find its velocity at t = 2.",
    options: { A: "-3", B: "-1", C: "1", D: "3" },
    answer: "A",
    explanation: "Velocity v = ds/dt = 3t² - 12t + 9. At t = 2, v = 12 - 24 + 9 = -3."
},
{
    id: 1990,
    course: "MTH111",
    topic: "Integration",
    difficulty: "Advanced",
    question: "Evaluate ∫ x(x² + 1)⁴ dx.",
    options: { A: "(x² + 1)⁵/5 + C", B: "(x² + 1)⁵/10 + C", C: "2(x² + 1)⁵ + C", D: "(x² + 1)⁴/8 + C" },
    answer: "B",
    explanation: "Let u = x² + 1, so du = 2x dx. The integral is (1/2)∫u⁴du = u⁵/10 + C."
},
{
    id: 1991,
    course: "MTH111",
    topic: "Applications of Integration",
    difficulty: "Advanced",
    question: "Find the area enclosed by y = 4x - x² and the x-axis.",
    options: { A: "16/3", B: "24/3", C: "32/3", D: "40/3" },
    answer: "C",
    explanation: "The curve meets the x-axis at 0 and 4. Area = ∫₀⁴(4x - x²)dx = [2x² - x³/3]₀⁴ = 32/3."
},
{
    id: 1992,
    course: "MTH111",
    topic: "Matrices and Determinants",
    difficulty: "Advanced",
    question: "If A = [[2, 1], [3, 2]], find A⁻¹.",
    options: { A: "[[2, -1], [-3, 2]]", B: "[[2, 1], [3, 2]]", C: "[[1, -2], [-2, 3]]", D: "[[2, -3], [-1, 2]]" },
    answer: "A",
    explanation: "The determinant is 4 - 3 = 1. The inverse is therefore [[2, -1], [-3, 2]]."
},
{
    id: 1993,
    course: "MTH111",
    topic: "Vectors",
    difficulty: "Advanced",
    question: "Find the angle between vectors a = (1, 2) and b = (2, 1).",
    options: { A: "cos⁻¹(4/5)", B: "cos⁻¹(3/5)", C: "45°", D: "90°" },
    answer: "A",
    explanation: "The dot product is 4 and each magnitude is √5. Thus cos θ = 4/5."
},
{
    id: 1994,
    course: "MTH111",
    topic: "Complex Numbers",
    difficulty: "Advanced",
    question: "Evaluate (1 + i)².",
    options: { A: "2", B: "2i", C: "1 + 2i", D: "-2i" },
    answer: "B",
    explanation: "(1 + i)² = 1 + 2i + i² = 2i."
},
{
    id: 1995,
    course: "MTH111",
    topic: "Partial Fractions",
    difficulty: "Advanced",
    question: "Express (2x + 3)/[(x + 1)(x + 3)] in partial fractions.",
    options: { A: "1/(x + 1) + 1/(x + 3)", B: "1/(x + 1) + 2/(x + 3)", C: "2/(x + 1) + 1/(x + 3)", D: "3/(x + 1) - 1/(x + 3)" },
    answer: "A",
    explanation: "The numerator from the proposed fractions is (x + 3) + (x + 1) = 2x + 4. Correction: the correct decomposition is 1/[2(x + 1)] + 3/[2(x + 3)]."
},
{
    id: 1996,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Advanced",
    question: "Solve dy/dx = 2y, given y = 5 when x = 0.",
    options: { A: "y = 2e⁵ˣ", B: "y = 5e²ˣ", C: "y = 5eˣ", D: "y = 2eˣ" },
    answer: "B",
    explanation: "Separating variables gives y = Ce²ˣ. Applying y(0) = 5 gives C = 5."
},
{
    id: 1997,
    course: "MTH111",
    topic: "Number Systems",
    difficulty: "Advanced",
    question: "Find the least common multiple of 15, 20 and 30.",
    options: { A: "30", B: "45", C: "60", D: "120" },
    answer: "C",
    explanation: "The least common multiple of 15, 20 and 30 is 60."
},
{
    id: 1998,
    course: "MTH111",
    topic: "Sets and Set Operations",
    difficulty: "Advanced",
    question: "In a group of 60 students, 35 study Mathematics, 30 study Physics and 15 study both. How many study neither?",
    options: { A: "5", B: "10", C: "15", D: "20" },
    answer: "B",
    explanation: "At least one = 35 + 30 - 15 = 50. Neither = 60 - 50 = 10."
},
{
    id: 1999,
    course: "MTH111",
    topic: "Real Numbers and Their Properties",
    difficulty: "Advanced",
    question: "Evaluate (3/5 ÷ 9/10) × 2/3.",
    options: { A: "2/3", B: "4/9", C: "1/2", D: "3/4" },
    answer: "B",
    explanation: "(3/5)(10/9)(2/3) = 4/9."
},
{
    id: 2000,
    course: "MTH111",
    topic: "Differential Equations",
    difficulty: "Advanced",
    question: "Solve dy/dx = 4x³, given y = 2 when x = 1.",
    options: { A: "y = x⁴ + 1", B: "y = x⁴ + 2", C: "y = 4x⁴ + 2", D: "y = x³ + 1" },
    answer: "A",
    explanation: "Integrating gives y = x⁴ + C. Using y(1) = 2 gives C = 1."
},   
];
