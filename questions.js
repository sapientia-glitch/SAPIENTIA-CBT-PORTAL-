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



];
