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
    }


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
}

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
    question: "What is the coefficient of H₂O when the equation Al + H₂SO₄ → Al₂(SO₄)₃ + H₂ is balanced?",
    options: {
        A: "1",
        B: "2",
        C: "3",
        D: "6"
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
}


];
