import weederStudioImg from '../assets/projects/weeder-studio.jpg';
import weederCadImg from '../assets/projects/weeder-cad.jpg';
import biocompositePrototypeImg from '../assets/projects/biocomposite-prototype.jpg';
import biocompositeMultilayerImg from '../assets/projects/biocomposite-multilayer.jpg';

export const PROJECTS_DATA = [
  {
    id: 'electric-tracked-weeder',
    episode: 'PROJECT 01',
    category: 'Agricultural Mechanization & Drivetrain Design',
    title: 'Electric Single-Belt Tracked Weeding Machine',
    shortTitle: 'Electric Tracked Weeding Machine',
    description:
      'An electric-powered tracked agricultural machine focused on agricultural mechanization, soil preparation, and ploughing applications.',
    coverImage: weederStudioImg,
    tags: [
      'Electric Drivetrain',
      'Single-Belt Track',
      'SolidWorks CAD',
      'Soil Preparation',
      'Agricultural Mechanization',
    ],
    visuals: [
      {
        id: 'weeder-studio',
        label: 'Studio Render',
        caption:
          'Compact electric single-belt tracked chassis with front-mounted rotary weeding tines and ploughing attachment.',
        image: weederStudioImg,
      },
      {
        id: 'weeder-cad',
        label: '3D CAD Drivetrain Assembly',
        caption:
          'Exploded isometric CAD layout showing motor-gearbox coupling, drive sprockets, tensioner rollers, continuous belt track, and tine shaft.',
        image: weederCadImg,
      },
    ],
    sections: [
      {
        heading: 'Project Overview',
        content:
          'Designed as an electric-powered, compact tracked agricultural platform aimed at inter-row weeding, soil preparation, and light ploughing. Replacing conventional fuel-driven small tillers with a single continuous belt track and electric drive improves maneuverability in narrow crop rows while reducing local emissions and operator fatigue.',
      },
      {
        heading: 'Objectives',
        bullets: [
          'Develop a compact electric-powered tracked layout capable of stable traction on uneven agricultural soil.',
          'Integrate a single-belt track drive mechanism to minimize turning footprint and soil compaction.',
          'Enable modular front tool mounting for rotary weeding tines and shallow ploughing operations.',
          'Simplify mechanical transmission for reliable field maintenance and practical fabrication.',
        ],
      },
      {
        heading: 'Working Principle',
        content:
          'An onboard battery pack energizes a high-torque electric motor coupled to a reduction gearbox. Mechanical power is split between the central single-belt track drive sprocket—propelling the machine forward across loose or damp soil—and the front rotary weeding/ploughing shaft that loosens topsoil and uproots weeds cleanly between crop rows.',
      },
      {
        heading: 'Design & Development',
        bullets: [
          'Modeled the frame geometry, drive sprockets, tensioner rollers, and tine hub assemblies in 3D CAD.',
          'Positioned the battery enclosure and motor-gearbox unit to maintain a low center of gravity and balanced front-to-rear weight distribution.',
          'Evaluated belt tensioning paths and ground clearance to prevent soil clogging during continuous weeding and ploughing passes.',
        ],
      },
    ],
    technologies: [
      'SolidWorks 3D CAD',
      'AutoCAD Schematics',
      'Electric Motor & Gearbox Integration',
      'Single-Belt Track Mechanism',
      'Mechanical Power Transmission',
      'Rotary Tine & Plough Tooling',
    ],
  },
  {
    id: 'nano-biocomposite-prosthetics',
    episode: 'PROJECT 02',
    category: 'Advanced Biocomposites & ML Materials Engineering',
    title:
      'Fabrication, Characterization, and Machine Learning-Assisted Performance Prediction of Nano-Hydroxyapatite/Zinc Oxide-Coated Hemp Fiber-Reinforced Epoxy Biocomposites for Prosthetic Applications',
    shortTitle: 'nHA/ZnO-Coated Hemp-Epoxy Biocomposites',
    description:
      'Research-oriented engineering project involving fabrication and characterization of hemp fiber-reinforced epoxy biocomposites with nano-hydroxyapatite and zinc oxide coatings, along with machine-learning-assisted performance prediction for potential prosthetic applications.',
    coverImage: biocompositePrototypeImg,
    tags: [
      'Hemp Fiber Epoxy',
      'Nano-Hydroxyapatite',
      'Zinc Oxide Coating',
      'Materials Characterization',
      'ML Prediction',
    ],
    visuals: [
      {
        id: 'biocomposite-prototype',
        label: 'Biocomposite & Prosthetic Prototype',
        caption:
          'Woven hemp fiber-reinforced epoxy laminate coupons, coated test specimens, and prosthetic socket concept prototype.',
        image: biocompositePrototypeImg,
      },
      {
        id: 'biocomposite-multilayer',
        label: 'Multilayer Coating & Structural Visual',
        caption:
          'Cutaway structural model illustrating layered hemp fiber weaves in epoxy matrix topped with nano-hydroxyapatite and zinc oxide surface coatings.',
        image: biocompositeMultilayerImg,
      },
    ],
    sections: [
      {
        heading: 'Research Overview',
        content:
          'This research-oriented engineering project explores sustainable, lightweight natural-fiber biocomposites tailored for prosthetic structural applications. By reinforcing an epoxy matrix with treated hemp fibers and applying nano-hydroxyapatite (nHA) and zinc oxide (ZnO) functional coatings, the study investigates structural integrity alongside surface bio-compatibility and antimicrobial potential, supported by machine learning models to predict composite behavior.',
      },
      {
        heading: 'Material Composition',
        bullets: [
          'Reinforcement: Woven natural hemp fibers selected for high specific stiffness, low density, and renewability.',
          'Matrix Phase: Structural epoxy resin system providing load transfer and fiber-matrix bonding.',
          'Functional Surface Coatings: Nano-hydroxyapatite (nHA) for biocompatible surface characteristics and Zinc Oxide (ZnO) nanoparticles for protective and antimicrobial functionality.',
        ],
      },
      {
        heading: 'Fabrication Process',
        bullets: [
          'Surface preparation and drying of woven hemp fiber layers to promote resin wet-out.',
          'Controlled composite layup and epoxy impregnation using hand layup / compression molding workflows to prepare uniform laminate specimens.',
          'Application of nHA and ZnO nano-coatings onto cured composite surfaces and preparation of standardized test coupons.',
        ],
      },
      {
        heading: 'Characterization',
        content:
          'Prepared laminate samples are structured for mechanical and physical evaluation—including tensile, flexural, hardness, and surface morphology assessments—to study how fiber orientation and nHA/ZnO coating layers influence load-bearing reliability and interfacial integrity without relying on unverified synthetic assumptions.',
      },
      {
        heading: 'Machine Learning Approach',
        content:
          'Formulation variables (fiber loading, layering configuration, and nano-coating composition) are organized into structured datasets to train supervised regression/prediction workflows that estimate composite performance trends across untested material combinations and guide iterative design.',
      },
      {
        heading: 'Potential Applications',
        bullets: [
          'Lightweight lower-limb and upper-limb prosthetic socket shells.',
          'Orthotic braces and assistive structural supports requiring low mass and skin-friendly surface properties.',
          'Bio-inspired sustainable composite components for biomedical and rehabilitation hardware.',
        ],
      },
    ],
    technologies: [
      'Hemp Fiber-Reinforced Epoxy',
      'Nano-Hydroxyapatite (nHA)',
      'Zinc Oxide (ZnO) Nanoparticles',
      'Composite Layup & Molding',
      'Materials Characterization',
      'Machine Learning Prediction',
      'MS Excel Data Modeling',
    ],
  },
];
