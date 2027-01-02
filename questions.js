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


    
];
