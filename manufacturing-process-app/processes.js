window.PROCESS_DATA = [
  {
    "id": "sheet-metal",
    "title": "Sheet metal and forming",
    "short": "Cut, bend and form sheet stock",
    "image": "sheet-metal.jpg",
    "alt": "Sheet metal being bent in a press brake",
    "overviewLabel": "How do these processes work?",
    "overview": "Sheet metal processes start with flat or rolled metal stock and cut, bend, stretch or press it into shape.\n\n**&#xA0;    Process                                         How it works                                                                          Typical applications**\n\n1. Laser cutting / punching               Removes selected areas from sheet stock                              Panels, brackets, enclosures\n2. Press brake bending                    Uses a tool and die to bend sheet metal                                  Brackets, cabinets, channels\n3. Stamping / pressing                     Presses sheet into a shape using tooling                                 Automotive panels, appliance parts\n4. Deep drawing                              Pulls sheet into a die cavity to create a deeper shape             Cups, sinks, fuel tanks\n5. Roll forming                                 Passes metal through successive rollers                                  Rails, channels, long profiles",
    "dfm": [
      [
        "Material thickness",
        "Changes forming forces, stiffness and achievable bend radii",
        "Use consistent thickness where practical"
      ],
      [
        "Bend radius",
        "Tight bends can cause cracking or excessive thinning",
        "Use a suitable inside bend radius for the material and thickness"
      ],
      [
        "Bend relief",
        "Material can tear or distort at the ends of bends",
        "Provide bend reliefs where bends terminate near edges or adjacent features"
      ],
      [
        "Hole-to-bend distance",
        "Holes may distort when too close to a bend",
        "Keep holes sufficiently far from bend lines, based on material and process capability"
      ],
      [
        "Bend direction",
        "Multiple bends can complicate tooling access",
        "Plan bend sequence and avoid trapping the component in the tooling"
      ],
      [
        "Flanges and returns",
        "Short flanges may be difficult to form accurately",
        "Provide sufficient flange length for the selected tooling"
      ],
      [
        "Flat pattern",
        "Incorrect allowances lead to inaccurate formed dimensions",
        "Validate bend allowances and deductions with the manufacturing process"
      ],
      [
        "Feature placement",
        "Closely spaced features may distort during cutting or forming",
        "Position features to preserve strength and forming stability"
      ],
      [
        "Part count",
        "Multiple separate panels increase assembly effort",
        "Integrate features or use folded geometry where appropriate"
      ],
      [
        "Material utilisation",
        "Poor nesting increases scrap",
        "Design components to support efficient sheet nesting where practical"
      ]
    ],
    "example": "**Example:** A small electrical enclosure may be laser-cut from sheet steel, bent on a press brake, welded or fastened together, and then powder-coated.",
    "cost": [
      [
        "Raw material and thickness",
        "Thicker or specialised sheet increases material cost",
        "Select material and thickness to meet functional requirements without overdesign"
      ],
      [
        "Material waste",
        "Poor nesting increases scrap",
        "Optimise flat patterns and nesting"
      ],
      [
        "Cutting time",
        "Complex profiles and numerous holes increase machine time",
        "Simplify profiles and reduce unnecessary cut-outs"
      ],
      [
        "Tooling",
        "Dedicated stamping dies can require substantial investment",
        "Use flexible laser cutting and press-brake forming for lower volumes"
      ],
      [
        "Number of bends",
        "More bends increase machine time and handling",
        "Simplify geometry and bend sequence"
      ],
      [
        "Setup and changeover",
        "Frequent changes increase non-productive time",
        "Standardise tooling and group similar jobs"
      ],
      [
        "Joining and assembly",
        "Separate panels and brackets require extra operations",
        "Integrate features and reduce component count"
      ],
      [
        "Finishing",
        "Large surfaces, difficult access or masking add cost",
        "Design for coating access and minimise unnecessary finishing"
      ],
      [
        "Inspection and rework",
        "Distortion and springback can cause dimensional issues",
        "Validate bend allowances and control critical dimensions"
      ]
    ],
    "costNotes": "Sheet metal is often economical for relatively thin-walled parts, especially when the design minimises bends, material waste, special tooling and assembly operations.",
    "keyNote": "**Key Note:** Design the flat pattern, bend geometry, tooling access and assembly method together—not as separate decisions.",
    "notes": "Sheet metal is often economical for relatively thin-walled parts, especially when the design minimises bends, material waste, special tooling and assembly operations.\n\n**Key Note:** Design the flat pattern, bend geometry, tooling access and assembly method together—not as separate decisions.",
    "intro": "**Choosing the Correct Manufacturing Process:**\n\nA manufacturing process transforms raw material or semi-finished stock into a component or finished product.\n\nExamples include cutting and bending sheet metal, removing material with a milling machine, pouring molten metal into a mould, injecting molten polymer into a tool, joining components by welding, and building parts layer by layer using additive manufacturing.\n\nA component's design should be developed with its intended manufacturing process in mind. A design that works well for one process may be expensive, difficult or impossible to produce efficiently using another.\n\n\n\n**Why does process selection matter?**\n\nThe selected process affects:\n\n- **Material:** which metals, polymers, ceramics or composites can be used.\n- **Geometry:** what shapes, wall thicknesses, holes and features can be produced.\n- **Accuracy:** achievable dimensional tolerances and repeatability.\n- **Surface finish:** whether finishing or machining is needed.\n- **Cost:** tooling, labour, machine time, material waste and inspection.\n- **Production volume:** whether the process is economical for one part or millions.\n- **Lead time:** time required for tooling, setup, production and delivery.\n\nA useful DfM question to ask at the beginning of any design project is:\\\n \n\n***&#xA0;                                  What process can make this component reliably, at the required quality and volume, for an acceptable total cost?***",
    "tips": [
      "Agree the material, gauge, inside bend radius and bend allowance with the fabricator before fixing the flat pattern.",
      "Use a consistent bend radius and standard tooling where the function allows; special tooling can add setup cost.",
      "Keep holes and hardware clear of bend zones, and add reliefs at bend ends to reduce tearing or distortion.",
      "Review the folded model and flat pattern together, including tool access and bend sequence."
    ],
    "references": [
      {
        "title": "Protolabs — 7 ways to improve sheet metal parts",
        "url": "https://www.protolabs.com/resources/design-tips/7-ways-to-improve-sheet-metal-parts/"
      },
      {
        "title": "Protolabs — Sheet metal fabrication design guidelines",
        "url": "https://www.protolabs.com/services/sheet-metal-fabrication/design-guidelines/"
      }
    ]
  },
  {
    "id": "machining",
    "title": "Machining and subtractive processes",
    "short": "Remove material with cutting tools",
    "image": "machining.jpg",
    "alt": "CNC milling cutter removing material from a metal block",
    "overviewLabel": "How does machining work?",
    "overview": "Machining removes material from a workpiece to create the required shape. The starting material may be bar, plate, billet or a near-net-shape component.\n\n**Common processes include:**\n\n1. Milling: a rotating cutting tool removes material to create faces, slots, pockets and complex shapes.\n2. Turning: the workpiece rotates against a cutting tool to create cylindrical features.\n3. Drilling: creates holes.\n4. Grinding: removes small amounts of material to achieve accurate dimensions or surface finish.\n\nCNC (computer numerical control) machines follow programmed tool paths, enabling repeatable production of complex features.\n\n**Typical applications:**\\\nPrecision shafts, gears, housings, tooling, aerospace components, fixtures and low-volume custom parts.",
    "dfm": [
      [
        "Material removal",
        "Starting from oversized stock can create excessive waste",
        "Use near-net-shape stock or forming processes when they reduce total cost"
      ],
      [
        "Internal corners",
        "Rotary cutting tools leave radii rather than perfectly sharp internal corners",
        "Specify internal radii compatible with available cutters"
      ],
      [
        "Pocket depth",
        "Deep pockets require longer tools and may increase vibration",
        "Keep pockets as shallow as practical and avoid unnecessarily deep features"
      ],
      [
        "Pocket width",
        "Narrow pockets limit tool selection and access",
        "Use widths compatible with standard tooling"
      ],
      [
        "Hole geometry",
        "Deep, small-diameter holes can be difficult to machine",
        "Avoid excessive depth-to-diameter ratios where possible"
      ],
      [
        "Tool access",
        "Inaccessible features require special tools or extra setups",
        "Design features so standard tools can reach them"
      ],
      [
        "Setups and workholding",
        "Repositioning increases time and alignment risk",
        "Orient features to minimise setups where practical"
      ],
      [
        "Tolerances",
        "Tight tolerances may require slower machining and additional inspection",
        "Apply tight tolerances only to functionally critical features"
      ],
      [
        "Surface finish",
        "Fine finishes may require extra passes or grinding",
        "Specify finish according to functional need"
      ],
      [
        "Part stiffness",
        "Thin walls may deflect under cutting forces",
        "Increase local stiffness or plan appropriate machining and support strategies"
      ],
      [
        "Datum strategy",
        "Poor datum choices complicate measurement and machining",
        "Use consistent, accessible datums for manufacturing and inspection"
      ]
    ],
    "example": "**Example:** A precision aluminium housing could be CNC-machined when low quantities, complex geometry or tight tolerances justify the material waste and machine time.",
    "cost": [
      [
        "Material utilisation",
        "Large volumes of removed material increase waste and machining time",
        "Reduce unnecessary bulk and consider near-net-shape alternatives"
      ],
      [
        "Machine cycle time",
        "Long tool paths and complex features increase cost",
        "Simplify geometry and reduce unnecessary machining"
      ],
      [
        "Material machinability",
        "Hard or abrasive materials increase tool wear and cutting effort",
        "Select suitable materials and cutting strategies"
      ],
      [
        "Tooling and tool wear",
        "Special cutters and frequent replacements add cost",
        "Use standard tools and avoid inaccessible features"
      ],
      [
        "Number of setups",
        "Multiple setups add handling and alignment time",
        "Design for machining from fewer orientations"
      ],
      [
        "Tolerances",
        "Tight tolerances increase process control and inspection demands",
        "Use functional tolerances rather than uniformly tight tolerances"
      ],
      [
        "Surface finish",
        "Fine finishes can require extra operations",
        "Specify only the finish required for performance"
      ],
      [
        "Workholding",
        "Complex fixtures increase setup cost",
        "Provide practical clamping surfaces and stable datum features"
      ],
      [
        "Batch size",
        "Small batches spread setup costs across fewer parts",
        "Use flexible processes for prototypes and optimise setups for repeat batches"
      ],
      [
        "Inspection",
        "Complex geometry and critical dimensions require additional checks",
        "Design measurable features and establish clear datum references"
      ]
    ],
    "costNotes": "Machining costs are strongly influenced by machine time, material removal, setup complexity and required accuracy. A part that is easy to machine is not necessarily economical if it starts as a large block and requires extensive material removal.",
    "keyNote": "**Key Note:&#x20;**&#x55;se machining where accuracy and geometry justify it. Avoid unnecessary material removal and unnecessarily tight tolerances.",
    "notes": "Machining costs are strongly influenced by machine time, material removal, setup complexity and required accuracy. A part that is easy to machine is not necessarily economical if it starts as a large block and requires extensive material removal.\n\n**Key Note:&#x20;**&#x55;se machining where accuracy and geometry justify it. Avoid unnecessary material removal and unnecessarily tight tolerances.",
    "intro": "",
    "tips": [
      "Design internal corners around standard cutter radii; sharp internal corners usually need extra processes or special tools.",
      "Avoid deep, narrow pockets and very deep small-diameter holes unless function requires them.",
      "Give the machinist clear datums and practical clamping faces; try to machine related features in fewer setups.",
      "Apply tight tolerances and fine finishes only to features that need them, and identify those features explicitly."
    ],
    "references": [
      {
        "title": "Protolabs — CNC machining design fundamentals",
        "url": "https://www.protolabs.com/en-gb/resources/cnc-machining-design-fundamentals/"
      },
      {
        "title": "Protolabs — Design for machining toolkit",
        "url": "https://www.protolabs.com/en-gb/resources/design-for-machining-toolkit/"
      }
    ]
  },
  {
    "id": "casting",
    "title": "Casting",
    "short": "Shape metal in a mould",
    "image": "casting.jpg",
    "alt": "Molten metal being poured into a casting mould",
    "overviewLabel": "How does casting work?",
    "overview": "Metal is heated until molten, poured or injected into a mould cavity, then allowed to solidify. The mould defines the general shape of the component.\n\n**Major casting methods include:**\n\n1. Sand casting: uses a sand mould; flexible and useful for large parts and lower production volumes.\n2. Die casting: injects molten metal into a reusable metal die; often used for high-volume, repeatable components.\n3. Investment casting: uses a detailed expendable pattern and ceramic mould; useful for complex shapes and intricate features.\n\n**Typical applications**\\\nPump housings, engine blocks, valve bodies, machine bases, impellers and complex metal housings.\\",
    "dfm": [
      [
        "Wall thickness",
        "Uneven sections can cause different cooling rates and defects",
        "Aim for reasonably uniform walls where practical"
      ],
      [
        "Section transitions",
        "Thick-to-thin transitions can cause shrinkage and stress issues",
        "Use gradual transitions between sections"
      ],
      [
        "Draft angles",
        "Help release the part from the mould or pattern",
        "Provide suitable draft for the chosen casting process"
      ],
      [
        "Fillets and radii",
        "Sharp corners disrupt metal flow and concentrate stress",
        "Use appropriate radii at corners and intersections"
      ],
      [
        "Parting line",
        "Influences mould design, flash and component removal",
        "Keep the parting line simple and accessible where possible"
      ],
      [
        "Cores and internal passages",
        "Cores increase mould complexity and can introduce defects",
        "Simplify internal geometry and minimise unnecessary cores"
      ],
      [
        "Shrinkage allowance",
        "Metal contracts during solidification and cooling",
        "Account for process-specific shrinkage in tooling and pattern design"
      ],
      [
        "Machining allowance",
        "Cast surfaces may not meet final dimensional or finish requirements",
        "Add stock only to surfaces that require subsequent machining"
      ],
      [
        "Feeding and solidification",
        "Poor feeding can create shrinkage cavities or porosity",
        "Coordinate section design with the foundry's feeding and solidification strategy"
      ],
      [
        "Dimensional tolerance",
        "As-cast accuracy varies by process, material and component size",
        "Specify achievable as-cast tolerances and machine critical features"
      ],
      [
        "Inspection access",
        "Internal defects may not be visible externally",
        "Define suitable inspection and non-destructive testing where needed"
      ]
    ],
    "example": "**Example:&#x20;**&#x41; pump housing with internal passages may be cast close to its final shape, then machined at the mounting faces, bearing seats and sealing surfaces.",
    "cost": [
      [
        "Pattern, mould and die tooling",
        "Initial tooling can be expensive",
        "Select a process appropriate to the production volume"
      ],
      [
        "Component complexity",
        "Complex cavities and cores increase tooling and handling",
        "Simplify internal features and minimise core requirements"
      ],
      [
        "Metal yield",
        "Gating, risers and excess material increase metal consumption",
        "Optimise the gating and feeding system with the foundry"
      ],
      [
        "Material and melting",
        "Alloy choice and melting requirements influence cost",
        "Select a suitable alloy based on performance and process compatibility"
      ],
      [
        "Production volume",
        "Tooling costs are spread across the number of acceptable parts",
        "Compare sand casting and other flexible methods with reusable-die processes"
      ],
      [
        "Scrap and defects",
        "Porosity, misruns and other defects cause rejected parts",
        "Improve design for metal flow, feeding and solidification"
      ],
      [
        "Cooling and cycle time",
        "Longer cycles reduce throughput",
        "Optimise section design and the casting process"
      ],
      [
        "Post-casting machining",
        "Critical faces and bores may require extra operations",
        "Design near-net shapes and minimise machined surfaces"
      ],
      [
        "Finishing",
        "Cleaning, fettling, heat treatment and surface treatment add cost",
        "Reduce unnecessary finishing and plan accessible features"
      ],
      [
        "Inspection",
        "Internal defects or demanding quality requirements add cost",
        "Match inspection to component risk and functional requirements"
      ]
    ],
    "costNotes": "Casting is attractive for complex shapes and suitable production volumes, but tooling, material yield, defect rates and downstream machining can dominate total cost.",
    "keyNote": "**Key Note:&#x20;**&#x43;asting can produce complex near-net shapes, but critical features often still require machining and inspection.",
    "notes": "Casting is attractive for complex shapes and suitable production volumes, but tooling, material yield, defect rates and downstream machining can dominate total cost.\n\n**Key Note:&#x20;**&#x43;asting can produce complex near-net shapes, but critical features often still require machining and inspection.",
    "intro": "",
    "tips": [
      "Ask the foundry to review the concept before the mould or pattern is fixed; process choice affects draft, tolerances and secondary machining.",
      "Keep walls as uniform as function allows and use gradual section transitions and generous radii.",
      "Plan the parting line, cores, gates, vents and feeding strategy with the foundry; use simulation where it can resolve risk early.",
      "Identify only the faces that need machining, and leave suitable machining allowance on those faces."
    ],
    "references": [
      {
        "title": "American Foundry Society — Casting Design",
        "url": "https://www.afsinc.org/courses/casting-design"
      },
      {
        "title": "NADCA — Die-casting design FAQs",
        "url": "https://www.diecasting.org/faq/"
      }
    ]
  },
  {
    "id": "moulding",
    "title": "Moulding: plastics and polymers",
    "short": "Shape polymers with heat, pressure and tooling",
    "image": "moulding.jpg",
    "alt": "Polymer being injected into a closed mould",
    "overviewLabel": "How do these processes work?",
    "overview": "Moulding shapes polymer materials using heat, pressure and tooling. The material and process depend on whether the polymer is thermoplastic, thermosetting or elastomeric.\n\n**&#xA0;    Process                                        Principle                                                                                           Typical products**\n\n1. Injection moulding                      Molten polymer is injected into a closed mould                                 Housings, clips, consumer products\n2. Blow moulding                            Air expands softened polymer against a mould                                Bottles, tanks, hollow containers\n3. Thermoforming                           Heated plastic sheet is formed over or into a tool                             Packaging, trays, panels\n4. Compression moulding              Material is compressed in a heated mould                                        Selected thermoset and composite parts\n5. Extrusion                                    Material is pushed through a shaped die                                           Pipes, tubing, profiles\n6. Rotational moulding                   Heated polymer powder coats the inside of a rotating mould            Water tanks, fuel tanks, large containers, kayaks",
    "dfm": [
      [
        "Wall thickness",
        "Uneven thickness causes different cooling rates, sink marks and warpage",
        "Aim for uniform wall thickness where practical"
      ],
      [
        "Draft angles",
        "Help the part release from the mould",
        "Provide appropriate draft on moulded walls"
      ],
      [
        "Ribs",
        "Increase stiffness but can create sink marks if too thick",
        "Use appropriately proportioned ribs and avoid excessive thickness"
      ],
      [
        "Bosses",
        "Thick bosses can cool unevenly and cause sink or voids",
        "Design bosses with suitable wall proportions and supporting ribs"
      ],
      [
        "Undercuts",
        "Prevent straight release from the mould",
        "Avoid unnecessary undercuts or justify slides and lifters"
      ],
      [
        "Parting line",
        "Affects appearance, flash and tooling complexity",
        "Place parting lines in practical, non-critical locations"
      ],
      [
        "Gate location",
        "Influences flow, weld lines, appearance and packing",
        "Agree gate placement with the mould designer"
      ],
      [
        "Ejector locations",
        "Ejection forces can mark or distort the component",
        "Provide suitable ejector locations on robust surfaces"
      ],
      [
        "Hole design",
        "Moulded holes and side features can complicate tooling",
        "Prefer straightforward core directions where possible"
      ],
      [
        "Shrinkage and warpage",
        "Polymer contracts during cooling",
        "Account for material-specific shrinkage and validate the tool design"
      ],
      [
        "Material selection",
        "Polymer properties affect flow, strength, temperature resistance and cost",
        "Select material based on functional and processing requirements"
      ],
      [
        "Assembly features",
        "Snap-fits and screw bosses affect assembly and serviceability",
        "Design features for material behaviour, fatigue and assembly forces"
      ]
    ],
    "example": "**Example:&#x20;**&#x41; plastic electrical enclosure may be injection-moulded with integrated ribs, snap-fits and screw bosses, reducing the need for separate fasteners and assembly operations.",
    "cost": [
      [
        "Mould tooling",
        "Complex multi-part tools can require significant investment",
        "Simplify geometry and minimise unnecessary slides and lifters"
      ],
      [
        "Production volume",
        "Tooling is amortised across acceptable parts",
        "Check that expected demand justifies tooling investment"
      ],
      [
        "Material cost",
        "Resin grade, additives and colour influence cost",
        "Select the lowest-cost material that meets performance requirements"
      ],
      [
        "Cycle time",
        "Cooling often represents a major part of the moulding cycle",
        "Design for uniform wall thickness and effective cooling"
      ],
      [
        "Part weight",
        "More material increases cost and can extend cooling time",
        "Remove unnecessary mass without compromising performance"
      ],
      [
        "Defect rate",
        "Sink, warpage, flash and short shots create scrap or rework",
        "Validate wall sections, flow and process settings"
      ],
      [
        "Tool maintenance",
        "Wear, damage and contamination affect production",
        "Use suitable tooling design and maintenance planning"
      ],
      [
        "Colour changes",
        "Purging and cleaning can cause downtime and material waste",
        "Standardise colours or group production runs where practical"
      ],
      [
        "Assembly",
        "Separate components and fasteners add labour and parts",
        "Integrate features where function, reliability and serviceability permit"
      ],
      [
        "Secondary operations",
        "Painting, machining or insert installation adds cost",
        "Design to minimise secondary operations where feasible"
      ]
    ],
    "costNotes": "Injection moulding can deliver low unit costs at high volumes, but initial tooling investment, cycle time, part weight and yield must be considered together.",
    "keyNote": "**Key Note:&#x20;**&#x50;lastic moulding can achieve low unit costs at high volumes, but tooling investment and geometry constraints strongly influence the economics.",
    "notes": "Injection moulding can deliver low unit costs at high volumes, but initial tooling investment, cycle time, part weight and yield must be considered together.\n\n**Key Note:&#x20;**&#x50;lastic moulding can achieve low unit costs at high volumes, but tooling investment and geometry constraints strongly influence the economics.",
    "intro": "",
    "tips": [
      "Set nominal wall thickness early and keep it as uniform as practical to reduce sink, voids and warpage.",
      "Add draft to faces parallel to the mould opening direction; discuss texture, resin and ejection with the toolmaker.",
      "Use ribs to add stiffness instead of thickening whole walls, and keep bosses proportioned to avoid heavy sections.",
      "Confirm gate, parting-line and ejector locations with the mould designer before tooling is released."
    ],
    "references": [
      {
        "title": "Protolabs — Design essentials for injection moulding",
        "url": "https://www.protolabs.com/en-gb/resources/design-tips/design-essentials-for-injection-moulding/"
      },
      {
        "title": "Protolabs — Designing for mouldability",
        "url": "https://www.protolabs.com/en-gb/resources/guides-and-trend-reports/designing-for-mouldability-volume-1/"
      }
    ]
  },
  {
    "id": "additive",
    "title": "Additive manufacturing",
    "short": "Build parts layer by layer",
    "image": "additive.jpg",
    "alt": "A 3D printer building a component layer by layer",
    "overviewLabel": "How does additive manufacturing work?",
    "overview": "Additive manufacturing builds a component by adding material in successive layers, usually from a digital 3D model.\n\n**Common process types include:**\n\n1. Fused filament fabrication (FFF/FDM): melts and deposits polymer filament.\n2. Vat photopolymerisation (SLA/DLP): selectively cures liquid resin using light.\n3. Powder bed fusion: fuses selected regions of a powder bed; used for polymers and metals.\n4. Material jetting: deposits droplets of material, often with photopolymer curing.\n\n**Typical applications:**\\\nRapid prototypes, custom fixtures, low-volume parts, medical and dental components, lightweight structures and complex internal channels.\\",
    "dfm": [
      [
        "Build orientation",
        "Affects strength, surface quality, supports and build time",
        "Choose orientation based on loading, quality and cost requirements"
      ],
      [
        "Layer direction",
        "Mechanical properties may differ between directions",
        "Align the build and layer structure with expected loads, subject to process capability"
      ],
      [
        "Overhangs",
        "Unsupported features may sag or fail",
        "Design self-supporting geometry or provide suitable supports"
      ],
      [
        "Wall thickness",
        "Thin walls may be difficult to print consistently",
        "Respect process-specific minimum feature limits"
      ],
      [
        "Support structures",
        "Supports increase material use and post-processing",
        "Minimise supports through geometry and orientation"
      ],
      [
        "Internal channels",
        "Powder or resin may become trapped inside enclosed features",
        "Provide suitable drainage, access and cleaning routes"
      ],
      [
        "Hole accuracy",
        "Printed holes may deviate from nominal dimensions",
        "Allow for process capability and machine critical holes if necessary"
      ],
      [
        "Build volume",
        "Large parts may exceed machine capacity",
        "Fit the component within the build envelope or design practical segments"
      ],
      [
        "Thermal distortion",
        "Residual stresses and cooling can distort parts",
        "Consider orientation, geometry, process settings and post- processing"
      ],
      [
        "Material properties",
        "Printed materials may differ from bulk or conventionally formed materials",
        "Validate strength, temperature resistance and environmental suitability"
      ],
      [
        "Post-processing",
        "Supports, finishing or heat treatment add time and cost",
        "Design for access and minimise unnecessary secondary operations"
      ],
      [
        "Part consolidation",
        "Combining features can reduce assembly but complicate printing",
        "Consolidate only when the resulting geometry remains printable, inspectable and maintainable"
      ]
    ],
    "example": "**Example:** A custom sensor bracket could be 3D-printed for a one-off installation, avoiding dedicated tooling. For thousands of identical brackets, injection moulding or sheet-metal fabrication might be more economical.",
    "cost": [
      [
        "Build time",
        "Longer builds reduce machine throughput",
        "Reduce unnecessary height and optimise orientation"
      ],
      [
        "Material consumption",
        "Large solid sections and supports increase material use",
        "Use appropriate hollowing or lattice structures when structurally valid"
      ],
      [
        "Machine and material rates",
        "Industrial machines and qualified materials can be expensive",
        "Select a process and material matched to the application"
      ],
      [
        "Support generation",
        "Supports add material, build time and removal effort",
        "Design self-supporting features and suitable orientations"
      ],
      [
        "Post-processing",
        "Removal, cleaning, curing, machining or heat treatment add cost",
        "Design to minimise secondary operations"
      ],
      [
        "Build failure",
        "Failed builds waste machine time and material",
        "Validate orientation, supports and process parameters"
      ],
      [
        "Batch utilisation",
        "Poor packing leaves unused build capacity",
        "Nest compatible parts efficiently where feasible"
      ],
      [
        "Inspection and qualification",
        "Critical parts may require extensive testing",
        "Define quality requirements early and design for inspection"
      ],
      [
        "Design complexity",
        "Complex geometry may be economical, but can still be costly to print",
        "Exploit useful complexity without adding unnecessary volume or build time"
      ],
      [
        "Production volume",
        "Unit economics may be unfavourable for large quantities",
        "Compare with moulding, casting or conventional fabrication as volumes rise"
      ]
    ],
    "costNotes": "Additive manufacturing is often valuable for prototypes, custom parts and geometries that are difficult to produce conventionally. Cost depends heavily on build time, material, machine utilisation and post-processing—not simply the complexity of the shape.",
    "keyNote": "**Key Note:** Additive manufacturing changes the design possibilities, but it does not remove the need for process-aware design.",
    "notes": "Additive manufacturing is often valuable for prototypes, custom parts and geometries that are difficult to produce conventionally. Cost depends heavily on build time, material, machine utilisation and post-processing—not simply the complexity of the shape.\n\n**Key Note:** Additive manufacturing changes the design possibilities, but it does not remove the need for process-aware design.",
    "intro": "",
    "tips": [
      "Choose build orientation using load direction, surface requirements, support removal and build time together.",
      "Design overhangs and supports for the selected process; avoid supports in inaccessible cavities or on critical surfaces.",
      "For hollow resin or powder-bed parts, provide openings that allow uncured resin or loose powder to escape and be cleaned out.",
      "Check the build envelope, nesting, post-processing access and any critical features that may need machining or inspection."
    ],
    "references": [
      {
        "title": "Formlabs — Model orientation best practices for SLA printing",
        "url": "https://formlabs.com/support/Model-Orientation/"
      },
      {
        "title": "Formlabs — Design specifications for 3D models",
        "url": "https://formlabs.com/support/Design-specifications-for-3D-models-Form-4-generation/"
      }
    ]
  },
  {
    "id": "joining",
    "title": "Joining and assembly",
    "short": "Join components into functional products",
    "image": "joining.jpg",
    "alt": "Metal components being joined by welding",
    "overviewLabel": "How do components become a product?",
    "overview": "Joining and assembly bring components together to form a functional unit. The method chosen affects strength, serviceability, production time, inspection and repair.\n\n**&#xA0;   Method                                             Description                                                                                      Typical applications**\n\n1. Welding                                          Fuses materials using heat, pressure or both                                   Frames, brackets, tanks\n2. Brazing / soldering                        Joins materials using a filler metal                                                     Pipework, electrical connections\n3. Bolts and screws                           Mechanical fasteners allow clamping and often disassembly           Machinery, equipment\n4. Riveting                                         Permanent mechanical fastening                                                      Sheet-metal assemblies, structures\n5. Adhesive bonding                         Joins surfaces using an adhesive                                                      Composite parts, mixed materials\n6. Snap-fits / press-fits                      Features create a mechanical connection                                         Plastic housings, modular assemblies",
    "dfm": [
      [
        "Joint accessibility",
        "Restricted access makes joining slower and harder to inspect",
        "Provide access for tools, operators and inspection equipment"
      ],
      [
        "Part count",
        "More components increase handling, inventory and assembly effort",
        "Integrate components where technically and commercially sensible"
      ],
      [
        "Fastener selection",
        "Many fastener types increase inventory and error risk",
        "Standardise fastener types and sizes where possible"
      ],
      [
        "Fastener access",
        "Poor access increases assembly time",
        "Design clear tool access and practical fastening directions"
      ],
      [
        "Alignment features",
        "Poor alignment can cause assembly errors",
        "Use locating pins, shoulders, tabs or other self-locating features"
      ],
      [
        "Tolerance stack-up",
        "Variation across parts can prevent correct fit",
        "Establish datum schemes and allocate tolerances across the assembly"
      ],
      [
        "Weld access",
        "Restricted torch access can produce poor or inconsistent joints",
        "Design suitable joint geometry and welding access"
      ],
      [
        "Weld distortion",
        "Heat can deform parts and affect alignment",
        "Plan joint location, sequence and distortion control"
      ],
      [
        "Adhesive bonding",
        "Surface contamination and joint design affect bond quality",
        "Specify surface preparation, bond-line requirements and curing controls"
      ],
      [
        "Disassembly and repair",
        "Permanent joints may make maintenance difficult",
        "Select joining methods that suit service and replacement requirements"
      ],
      [
        "Inspection",
        "Hidden joints may be difficult to verify",
        "Provide inspection access or define appropriate test methods"
      ],
      [
        "Error-proofing",
        "Similar parts or orientations can be assembled incorrectly",
        "Use asymmetric features, clear identification and poka-yoke design where suitable\\"
      ]
    ],
    "example": "**Example:** A sheet-metal bracket may be welded to a frame for permanent strength or bolted on if replacement and adjustment are important.",
    "cost": [
      [
        "Component count",
        "Each part adds procurement, handling and tracking effort",
        "Reduce part count where practical"
      ],
      [
        "Assembly time",
        "Difficult access or complex sequences increase labour",
        "Design for simple, repeatable assembly"
      ],
      [
        "Fasteners and consumables",
        "Multiple fastener types increase stock and handling costs",
        "Standardise components"
      ],
      [
        "Fixtures and tooling",
        "Complex fixtures add investment and setup costs",
        "Use self-locating features and simple fixtures"
      ],
      [
        "Automation requirements",
        "Some joint designs are difficult to automate",
        "Design joints for the intended manual or automated process"
      ],
      [
        "Joining cycle time",
        "Welding, bonding or curing can constrain throughput",
        "Select suitable joining methods and optimise the sequence"
      ],
      [
        "Inspection and testing",
        "Critical joints may require specialist checks",
        "Design for inspectability and specify proportionate quality controls"
      ],
      [
        "Rework and scrap",
        "Poor fit or weak joints lead to additional labour and rejects",
        "Improve tolerance allocation and joint design"
      ],
      [
        "Maintenance",
        "Difficult-to-remove joints increase service costs",
        "Consider replaceable modules and appropriate fasteners"
      ],
      [
        "Supply chain",
        "Unique components and consumables increase purchasing complexity",
        "Use standard, available components where suitable"
      ]
    ],
    "costNotes": "Assembly cost depends heavily on part count, accessibility, joint complexity, cycle time and error risk. Optimising individual component cost alone may increase total product cost.",
    "keyNote": "**Key Note:&#x20;**&#x44;esign for assembly as well as manufacture. A cheap individual component can create an expensive product if it is difficult to assemble.",
    "notes": "Assembly cost depends heavily on part count, accessibility, joint complexity, cycle time and error risk. Optimising individual component cost alone may increase total product cost.\n\n**Key Note:&#x20;**&#x44;esign for assembly as well as manufacture. A cheap individual component can create an expensive product if it is difficult to assemble.",
    "intro": "",
    "tips": [
      "Select the joining method with strength, inspection, repair and disassembly needs in mind—not just initial assembly speed.",
      "Provide physical access for the tool, joining process and inspection method; verify the joint can be made in its intended sequence.",
      "Minimise weld metal to what the design requires and balance weld placement/sequence where distortion matters.",
      "Standardise fasteners and add self-locating features to make assembly repeatable and reduce orientation errors."
    ],
    "references": [
      {
        "title": "TWI — Distortion prevention by design",
        "url": "https://www.twi-global.com/technical-knowledge/job-knowledge/distortion-prevention-by-design-034"
      },
      {
        "title": "TWI — Design for welding",
        "url": "https://www.twi-global.com/technical-knowledge/job-knowledge/design-part-1-090"
      }
    ]
  },
  {
    "id": "forging",
    "title": "Forging",
    "short": "Shape metal under compressive force",
    "image": "forging.jpg",
    "alt": "A heated metal billet being shaped by a forging press",
    "overviewLabel": "What is forging?",
    "overview": "Forging is a metal-forming process in which a workpiece is shaped using compressive forces applied by a hammer, press or dies. Unlike machining, which removes material, forging primarily redistributes material to produce the desired shape.\n\nForging is commonly used for steel, aluminium, titanium and other alloys where strength, fatigue resistance and reliability are important. One of forging's main advantages is its ability to develop favourable grain flow and, depending on the material and process, a refined or controlled microstructure.\n\n\n\n**&#xA0;   Process                          Description                                                                     Best Suited to                                     DfM Focus**\n\n1. Open-Die Forging        The workpiece is compressed between relatively           Large components, shafts, rings          Offers flexibility in size and  shape, but usually                                        simple dies, with material able to flow laterally.              and lower-volume production                requires additional machining to achieve final                                                                                                                                                                                              geometry.\n2. Closed-Die Forging      Metal is compressed into shaped die cavities.               Repeat production of components        Produces more repeatable complex shapes,    (Impression-Die)         Excess material may form flash at the die parting          such as connecting rods, levers            but tooling costs and die design are significant.                                      line, which is trimmed off.                                               and automotive parts. \n3. Cold Forging                Metal is formed at or near room temperature, often       Fasteners, pins and smaller precision    Can achieve good dimensional consistency                                         using high forces.                                                            components, commonly at high              and surface finish, but requires suitable ductile                                                                                                                             production volumes.                                materials and robust tooling. \n4. Hot forging                  Metal is heated to improve its ability to deform               Components requiring substantial           Reduces forming forces but introduces                                                 before being compressed into shape.                             deformation or made from alloys             heating, oxidation, thermal control and                                                                                                                                         that are difficult to form cold.                    possible post-forging heat-treatment                                                                                                                                                                                                            requirements.",
    "dfm": [
      [
        "Parting line",
        "Determines how the dies separate and how material flows",
        "Keep the parting line simple and accessible where practical"
      ],
      [
        "Draft angles",
        "Help the part release from the die",
        "Provide suitable draft on faces parallel to the die-opening direction"
      ],
      [
        "Wall and section transitions",
        "Sudden changes can cause uneven material flow",
        "Use gradual transitions and generous radii"
      ],
      [
        "Fillets and radii",
        "Sharp corners impede material flow and raise stress concentrations",
        "Avoid unnecessarily sharp corners"
      ],
      [
        "Material distribution",
        "Large differences in section size can complicate filling and cooling",
        "Aim for balanced, smoothly varying sections"
      ],
      [
        "Flash and trimming",
        "Extra material may need to be removed",
        "Consider flash allowance, trimming access and material utilisation"
      ],
      [
        "Machining allowance",
        "Forging may not achieve final dimensions or finish",
        "Add stock only where subsequent machining is required"
      ],
      [
        "Grain flow",
        "Can affect strength and fatigue performance",
        "Orient the component and its critical load paths appropriately"
      ],
      [
        "Die complexity",
        "Complex cavities increase tooling cost and may make filling more difficult",
        "Simplify the forged geometry and avoid unnecessary die features"
      ],
      [
        "Forging temperature",
        "Temperature influences material flow, forming forces and final properties",
        "Select appropriate process temperatures and control them consistently"
      ],
      [
        "Section thickness",
        "Very thin or excessively thick regions may be difficult to forge consistently",
        "Use section sizes appropriate to the material, component and forging method"
      ],
      [
        "Defect prevention",
        "Poor material flow can cause laps, folds or incomplete filling",
        "Review material flow and validate the design with the forging supplier"
      ]
    ],
    "example": "**Example:&#x20;**&#x41; connecting rod transfers repeated loads between an engine piston and crankshaft. It must be strong, fatigue-resistant and relatively lightweight.\n\nA typical manufacturing route may include:\n\n1. Cut the starting billet or bar to length.\n2. Heat the material where hot forging is used.\n3. Forge the rough shape using one or more dies.\n4. Trim excess material.\n5. Apply controlled cooling and any required heat treatment.\n6. Machine bearing bores, faces and other critical features.\n7. Inspect dimensions, material properties and relevant defect conditions.",
    "cost": [
      [
        "Die tooling",
        "Dies require design, manufacture, maintenance and eventual replacement",
        "Simplify die geometry and select tooling appropriate to production volume"
      ],
      [
        "Raw material",
        "Starting stock size and alloy choice influence material cost",
        "Optimise the starting billet and select a suitable alloy"
      ],
      [
        "Material yield",
        "Flash and trimming waste increase material consumption",
        "Optimise material distribution and forging design"
      ],
      [
        "Heating and energy",
        "Hot forging requires energy to heat the workpiece",
        "Optimise heating cycles and production scheduling"
      ],
      [
        "Press or hammer cycle time",
        "Longer cycles reduce throughput",
        "Simplify the forming sequence and avoid unnecessary operations"
      ],
      [
        "Production volume",
        "Tooling investment must be recovered across the number of parts produced",
        "Compare forging with machining or other processes at the expected volume"
      ],
      [
        "Defects and scrap",
        "Incomplete filling, laps and other defects cause rejected parts",
        "Validate die design, material flow and process parameters"
      ],
      [
        "Trimming and finishing",
        "Flash removal, cleaning and surface finishing add operations",
        "Design for efficient trimming and minimise unnecessary finishing"
      ],
      [
        "Heat treatment",
        "Additional thermal processing increases cost and lead time",
        "Specify only the heat treatment required to meet material properties"
      ],
      [
        "Machining",
        "Critical faces, holes and bearing surfaces may require precision machining",
        "Design near-net shapes and minimise unnecessary machining allowances"
      ],
      [
        "Inspection",
        "Critical components may require dimensional, material or non-destructive testing",
        "Define inspection according to component risk and requirements"
      ],
      [
        "Tool maintenance and downtime",
        "Die wear and damage affect production efficiency",
        "Use suitable tooling materials, maintenance schedules and process controls"
      ]
    ],
    "costNotes": "Forging can deliver strong, repeatable components with favourable material flow, but tooling, material yield, production volume and downstream machining are major cost drivers. It is particularly attractive when the performance benefits justify the tooling investment.",
    "keyNote": "**Key Note:&#x20;**&#x54;he forging produces the main load-bearing shape and potentially favourable grain flow. Machining then establishes the precision surfaces needed for assembly. Designing the part as though it were simply machined from solid could miss the opportunity to optimise material flow, performance and cost.",
    "notes": "Forging can deliver strong, repeatable components with favourable material flow, but tooling, material yield, production volume and downstream machining are major cost drivers. It is particularly attractive when the performance benefits justify the tooling investment.\n\n**Key Note:&#x20;**&#x54;he forging produces the main load-bearing shape and potentially favourable grain flow. Machining then establishes the precision surfaces needed for assembly. Designing the part as though it were simply machined from solid could miss the opportunity to optimise material flow, performance and cost.",
    "intro": "",
    "tips": [
      "Involve a forging supplier while the shape is still flexible; parting line, draft and radii affect die design and material flow.",
      "Use generous fillets and smooth section transitions so material can flow into the die without sharp corners.",
      "Keep the parting line simple and provide draft appropriate to the alloy and forging route.",
      "Align the forged material flow with important load paths where practical, then reserve machining for functional faces and holes."
    ],
    "references": [
      {
        "title": "Forging Industry Association — Product Design Guide for Forging",
        "url": "https://www.forging.org/Common/Uploaded%20files/Design%20Engineering%20Center/Product%20Design%20Guide%20for%20Forging.pdf"
      },
      {
        "title": "Forging Industry Association — Product Design Guide for Forging",
        "url": "https://www.forging.org/Common/Uploaded%20files/Design%20Engineering%20Center/Product%20Design%20Guide%20for%20Forging.pdf"
      }
    ]
  },
  {
    "id": "composites",
    "title": "Composite manufacture",
    "short": "Combine materials for tailored performance",
    "image": "composites.jpg",
    "alt": "Carbon-fibre layers being placed into a component mould",
    "overviewLabel": "What is a composite material?",
    "overview": "A composite combines two or more constituent materials to achieve properties that are difficult to obtain from either constituent alone.\n\nIn fibre-reinforced composites, the two main constituents are:\n\n- **Reinforcement:** fibres that carry much of the load, such as carbon, glass or aramid fibres.\n- **Matrix:** a polymer resin that holds the fibres in position, transfers load between them, protects them and forms the component's shape.\n\nFor example, carbon-fibre-reinforced polymer (CFRP) combines carbon fibres with a polymer matrix to produce a lightweight material with high stiffness and strength in selected directions.\n\nOther composite systems include glass-fibre-reinforced polymer (GFRP), fibre-reinforced thermoplastics and structural sandwich panels with lightweight cores.\n\n**Why use composites?**\n\nComposites can offer:\n\n- High stiffness and strength relative to weight.\n- Tailored mechanical properties through fibre orientation.\n- Corrosion resistance in suitable environments.\n- The ability to combine several functions into one component.\n- Potential for complex shapes and reduced part count.\n- Good fatigue performance in appropriately designed structures.\n\nThey also introduce challenges:\n\n- Material and process costs can be high.\n- Properties are often direction-dependent.\n- Defects can be difficult to detect visually.\n- Repair and recycling can be more difficult than for some conventional materials.\n- Manufacturing quality depends heavily on process control.\n\nImportant distinction: A composite is not automatically stronger or lighter than every metal alternative. Its performance depends on the loading direction, laminate architecture, matrix, manufacturing quality and component design.\n\n**&#xA0;    Process                          Description                                                                    Applications                                       DfM Focus**\n\n1. Hand lay-up and           Fibres or pre-impregnated fibre sheets are placed         Aerospace panels, custom fairings,     Laminate orientation, ply overlaps, cutting          prepreg lay-up             onto a mould in defined orientations.                              sporting goods and specialist               patterns, operator access and repeatability                                                                                                                                    structures                                              need careful planning.\n2. Vacuum bagging          A sealed bag and vacuum pressure consolidate             Prototype and production composite    Bag sealing, vacuum paths, bridging over                                              the laminate and help remove trapped air. It is               panels and structures.                          corners and consumable placement affect                                              commonly used alongside lay-up and curing                                                                               quality.                                                                                                      processes. \n3. Autoclave curing          A composite lay-up is cured under controlled                 High-performance aerospace and         Autoclave size, cure-cycle time, energy, tooling                                     temperature and pressure, often to achieve                   other demanding structures.                  and process qualification can increase cost.                                           high-quality structural laminates. \n4. Pultrusion                   Continuous fibres are drawn through resin and a            Rods, ladders, cable trays and              Highly efficient for constant profiles, but less                                        heated shaping die to produce a constant cross-            structural profiles.                                   suitable for products whose cross-section                                            section.                                                                                                                                            changes along their length.\n5. Resin Transfer            A dry fibre preform is placed in a closed mould,               Shaped structural panels and                Resin flow, venting, fibre preform placement,    Moulding (RTM)         then resin is injected and cured.                                      composite components where               mould complexity and cure control are critical.                                                                                                                              repeatability and controlled surfaces                                                                                                                                                                                                            are important.  \n\nOther methods include filament winding for pressure vessels and tubular structures, and compression moulding for certain fibre-reinforced compounds and thermoplastic composites.\n\nA CAD model showing the correct external geometry does not fully define a composite component. The engineering definition may also need to specify fibre material, ply orientations, stacking sequence, thicknesses, core details, cure requirements and inspection criteria.",
    "dfm": [
      [
        "Fibre orientation",
        "Mechanical properties depend strongly on fibre direction",
        "Align fibres with principal loads and consider multidirectional loading"
      ],
      [
        "Laminate thickness",
        "Thickness affects stiffness, strength, weight and manufacturability",
        "Define suitable ply counts and thickness transitions based on structural requirements"
      ],
      [
        "Ply drops and overlaps",
        "Abrupt changes can create stress concentrations and manufacturing defects",
        "Use controlled transitions and follow qualified laminate design rules"
      ],
      [
        "Corner radii",
        "Tight corners can cause fibre wrinkling, bridging or poor consolidation",
        "Provide suitable radii for the reinforcement and lay-up method"
      ],
      [
        "Wall geometry",
        "Complex surfaces may be difficult to lay up or consolidate",
        "Simplify surfaces and ensure practical access for material placement"
      ],
      [
        "Undercuts and demoulding",
        "Features may trap the component in the mould",
        "Design for a suitable release direction or justify more complex tooling"
      ],
      [
        "Resin flow and venting",
        "Poor flow can cause dry areas, voids or incomplete impregnation",
        "Plan resin flow paths, vents and process-specific flow requirements"
      ],
      [
        "Core materials",
        "Sandwich panels can provide high stiffness at low mass, but introduce interfaces",
        "Select suitable core materials and design reliable core-to-skin transitions"
      ],
      [
        "Hole and insert design",
        "Drilling and concentrated loads can damage fibres or cause delamination",
        "Reinforce load-introduction regions and specify suitable machining and joining methods"
      ],
      [
        "Tooling and cure",
        "Tool geometry and cure conditions affect dimensional accuracy and quality",
        "Design tooling and cure cycles around the selected material system"
      ],
      [
        "Material compatibility",
        "Fibres, resins, cores and adhesives must work together",
        "Verify compatibility with operating temperatures, environment and loading"
      ],
      [
        "Inspection and repair",
        "Internal defects may not be visible on the surface",
        "Define suitable inspection methods, acceptance criteria and repair provisions"
      ]
    ],
    "example": "**Example:** A lightweight bicycle frame needs to carry repeated bending and torsional loads while keeping mass low.\n\nA typical development process might include:\n\n1. Establish load cases, stiffness targets, impact requirements and allowable mass.\n2. Select the fibre and resin system.\n3. Define the laminate architecture and local reinforcement around joints and load introduction points.\n4. Design mould tooling, component splits and lay-up access.\n5. Manufacture and cure the components under controlled conditions.\n6. Trim, drill and finish the frame while avoiding fibre damage.\n7. Inspect critical regions and validate structural performance.",
    "cost": [
      [
        "Fibre and resin materials",
        "High-performance fibres and specialised resin systems can be expensive",
        "Select materials that meet performance requirements without unnecessary over- specification"
      ],
      [
        "Tooling",
        "Moulds and tooling may require significant initial investment",
        "Simplify geometry and select tooling appropriate to production volume"
      ],
      [
        "Lay-up labour",
        "Manual placement of fibres or prepreg can be time-consuming",
        "Simplify ply shapes, reduce unnecessary ply changes and consider automation where justified"
      ],
      [
        "Cure cycle",
        "Long or tightly controlled cure cycles reduce production throughput",
        "Select a suitable material and curing process for the required performance and volume"
      ],
      [
        "Material waste",
        "Ply cutting, trimming and offcuts can increase material cost",
        "Optimise cutting patterns and nesting"
      ],
      [
        "Process equipment",
        "Autoclaves, controlled ovens and automated placement systems require",
        "Match equipment and process capability to investment and operating costs production needs"
      ],
      [
        "Defects and scrap",
        "Voids, wrinkles, delamination and cure defects can result in expensive rejected parts",
        "Design for manufacturability and control the process consistently"
      ],
      [
        "Post-processing",
        "Trimming, drilling, finishing and edge sealing add cost",
        "Design for accessible machining and minimise unnecessary secondary operations"
      ],
      [
        "Inspection and qualification",
        "Structural composites may require specialist inspection and validation",
        "Define appropriate risk-based inspection and qualification plans early"
      ],
      [
        "Joining and assembly",
        "Bonding, inserts and mechanical fasteners add labour and local reinforcement",
        "Consider part consolidation while retaining requirements repairability and inspection access"
      ],
      [
        "Production volume",
        "Low-volume manual processes and high-volume automation have different economics",
        "Select a process suited to demand, such as hand lay-up, RTM or automated fibre placement"
      ],
      [
        "Repair and lifecycle",
        "Repair, recycling and end-of-life handling can affect total lifecycle cost",
        "Consider durability, repair strategy and disposal or recovery options during design"
      ]
    ],
    "costNotes": "Composite manufacture can deliver excellent strength-to-weight performance and tailored structural properties, but material cost, labour, tooling, cure time and quality assurance can be significant. The most effective DfM approach is to design the fibre architecture, geometry and manufacturing process together, rather than treating the composite as a direct replacement for a metal part. Automated fibre placement or matched tooling may improve repeatability and reduce labour for suitable applications, but the investment only makes sense at the required scale and complexity.",
    "keyNote": "**Key Note:&#x20;**&#x53;imply making a metal frame's geometry from carbon fibre does not produce an equivalent design. The load paths, fibre orientations, laminate thicknesses, joint details and manufacturing route must all be designed together.",
    "notes": "Composite manufacture can deliver excellent strength-to-weight performance and tailored structural properties, but material cost, labour, tooling, cure time and quality assurance can be significant. The most effective DfM approach is to design the fibre architecture, geometry and manufacturing process together, rather than treating the composite as a direct replacement for a metal part. Automated fibre placement or matched tooling may improve repeatability and reduce labour for suitable applications, but the investment only makes sense at the required scale and complexity.\n\n**Key Note:&#x20;**&#x53;imply making a metal frame's geometry from carbon fibre does not produce an equivalent design. The load paths, fibre orientations, laminate thicknesses, joint details and manufacturing route must all be designed together.",
    "intro": "",
    "tips": [
      "Define load cases and fibre directions together: continuous fibres provide their strongest properties along the fibre direction.",
      "Design radii and tool access so plies can be laid without bridging, wrinkling or difficult compaction.",
      "Plan resin flow, vents and inspection access for the chosen process; hidden voids may not be obvious from the outer surface.",
      "Reinforce holes and inserts for concentrated loads, and validate the laminate and manufacturing route as one design."
    ],
    "references": [
      {
        "title": "Composites UK — Methods of composite manufacture",
        "url": "https://compositesuk.co.uk/composite-materials/processes/"
      },
      {
        "title": "Composites UK — Design, data and automation",
        "url": "https://compositesuk.co.uk/composite-materials/faq/design-data-and-automation/"
      }
    ]
  },
  {
    "id": "finishing",
    "title": "Finishing and surface treatment",
    "short": "Prepare and treat surfaces for final performance",
    "image": "finishing.jpg",
    "alt": "A metal component receiving a surface coating",
    "overviewLabel": "What is finishing?",
    "overview": "Finishing includes processes applied after primary forming or machining to achieve required surface characteristics, dimensions, appearance or material properties.\n\nIt can serve several different purposes:\n\n- **Protection**: reduce corrosion, wear or chemical attack.\n- **Appearance**: achieve colour, gloss, texture or a premium visual finish.\n- **Function**: reduce friction, improve sealing or create suitable electrical properties.\n- **Accuracy**: achieve final dimensions, flatness or surface roughness.\n- **Durability**: improve wear resistance, fatigue performance or surface hardness where the process is appropriate.\n\nA component may need more than one finishing operation. For example, a steel bracket could be deburred, cleaned, coated and then inspected.\n\n**&#xA0;    Process                          Description                                                                    Applications                                       DfM Focus**\n\n1. Painting and powder     Apply a protective or decorative coating. Powder          Enclosures, frames, furniture and        Provide coating access, allow for coating   coating                          coating uses charged powder that is deposited             machinery                                            thickness at mating faces and holes, and                                                 and cured to form a coating.                                                                                                       consider masking and cure temperatures.\n2. Anodising                      An electrochemical process that creates a                    Aluminium housings, consumer           Account for dimensional changes, electrical                                               controlled oxide layer on suitable metals,                     products and aerospace parts.            contact or grounding requirements, colour                                                 especially aluminium. (Converts a metal's                                                                                 variation and the need to protect selected                                                 outer layer.)                                                                                                                                surfaces.\n3. Electroplating               Deposits a metal coating, such as nickel,                     Corrosion protection, decorative            Consider coating thickness, coverage,                                                     chromium or zinc, onto a substrate using an                surfaces and selected wear or              dimensional effects, substrate compatibility and                                       electrochemical process. (Adds addtional layer)          electrical applications.                           environmental controls.\n4. Grinding, Polishing      Abrade or refine a surface to achieve dimensional        Precision shafts, sealing surfaces,        Specify these operations only where function      and lapping                 accuracy, smoothness or flatness.                                 bearings, optical components and         requires them; they can add machine time, cost                                                                                                                             tooling.                                                   and process complexity.\n5. Heat Treatment          Controlled heating and cooling change a material's        Tools, gears, shafts, forged parts          Consider distortion, residual stresses,                                                    microstructure and properties. Depending on the           and selected aluminium components.   dimensional changes, material condition and                                        material, treatments can improve hardness, strength,                                                                  whether critical machining occurs before or after                                    toughness or relieve residual stresses.                                                                                         treatment.  \n\n\n\n**Choosing the correct finish:**\n\nThe correct finish depends on what the surface must do—not just how it should look.\\\n \n\n**&#xA0;   Requirement                                                    Possible process                                                                            Important caveat**\n\n- Outdoor corrosion protection for steel           Appropriate paint system, powder coating or metallic coating         Environment, edges, joints and surface preparation                                                                                                                                                                                     affect durability\n- Improved corrosion resistance and               Anodising                                                                                          Not every alloy or application gives the same decorative finish on aluminium                                                                                                                                appearance or performance\n- Smooth, accurate sealing face                     Grinding, lapping or suitable precision machining                             Must be designed around flatness, roughness and                                                                                                                                                                                       sealing requirements\n- Wear resistance                                            Suitable heat treatment, coating or surface hardening                     The substrate and loading conditions determine                                                                                                                                                                                           suitability\n- Attractive coloured finish on a consumer      Painting, powder coating or suitable anodising                                 Colour consistency, masking and handling require product                                                                                                                                                                    control\n- Reduced burrs and sharp edges                   Deburring, tumbling or suitable edge-finishing process                    Critical edges and dimensions must not be                                                                                                                                                                                                   unintentionally altered",
    "dfm": [
      [
        "Surface preparation",
        "Contamination or poor preparation reduces coating adhesion",
        "Define cleaning and preparation requirements appropriate to the substrate and finish"
      ],
      [
        "Coating thickness",
        "Coatings can alter clearances and dimensions",
        "Include the coating allowance in the dimensional design where needed"
      ],
      [
        "Masking",
        "Selected surfaces may need to remain uncoated",
        "Identify electrical contacts, threads, sealing faces and precision interfaces"
      ],
      [
        "Geometry and access",
        "Recesses and enclosed regions may be difficult to coat uniformly",
        "Provide access for application, drainage and inspection"
      ],
      [
        "Edges and corners",
        "Coatings may be thinner or less uniform at sharp edges",
        "Consider suitable edge radii and process-specific edge preparation"
      ],
      [
        "Drainage and venting",
        "Trapped liquids or gases can cause defects or hazards",
        "Design drainage and vent paths where required by the treatment process"
      ],
      [
        "Surface roughness",
        "Affects friction, sealing, appearance and coating adhesion",
        "Specify texture according to functional requirements"
      ],
      [
        "Heat sensitivity",
        "Curing or treatment temperatures may damage parts or alter properties",
        "Check compatibility with materials, seals and previous treatments"
      ],
      [
        "Corrosion environment",
        "Incorrect coating selection can cause premature failure",
        "Define the operating environment and required protection"
      ],
      [
        "Handling and fixturing",
        "Contact marks or damage can affect appearance and coverage",
        "Provide suitable handling and hanging or fixturing points"
      ],
      [
        "Inspection",
        "Appearance alone may not demonstrate performance",
        "Specify suitable thickness, adhesion, dimensional or performance checks"
      ],
      [
        "Rework and repair",
        "Some finishes are difficult or costly to repair",
        "Consider repairability and maintenance requirements during selection"
      ]
    ],
    "example": "**Examples:**\n\n- A sealing face may need controlled roughness and flatness.\n- A sliding surface may require suitable texture, lubrication and wear behaviour.\n- A bonded surface may require a specific preparation rather than simply being polished.\n- A painted surface needs suitable cleanliness and surface preparation for adhesion.",
    "cost": [
      [
        "Surface preparation",
        "Cleaning, blasting and pretreatment add labour and equipment time",
        "Specify an appropriate preparation level and avoid unnecessary overprocessing"
      ],
      [
        "Coating material",
        "Specialised coatings may be expensive",
        "Match the finish to the real environmental and functional requirement"
      ],
      [
        "Surface area",
        "Larger surfaces require more coating and processing time",
        "Reduce unnecessary surface area where design allows"
      ],
      [
        "Geometry",
        "Recesses and complex shapes complicate coverage",
        "Design for process access and uniform application"
      ],
      [
        "Masking",
        "Masking critical surfaces adds manual effort",
        "Minimise masked regions and use practical masking features"
      ],
      [
        "Curing and cycle time",
        "Long cure cycles reduce throughput and increase energy use",
        "Select compatible processes and consolidate batches where appropriate"
      ],
      [
        "Batch size and handling",
        "Small or mixed batches can increase setup and handling costs",
        "Standardise finishes and group compatible production runs"
      ],
      [
        "Inspection",
        "Thickness, adhesion or performance tests add cost",
        "Define proportionate, risk-based inspection requirements"
      ],
      [
        "Defects and rework",
        "Poor adhesion, contamination or colour variation can cause rejects",
        "Control preparation and process parameters"
      ],
      [
        "Environmental compliance",
        "Waste treatment and emissions controls can add cost",
        "Select compliant processes and manage materials and waste efficiently"
      ]
    ],
    "costNotes": "Finishing costs can be reduced by specifying only the performance required, designing for access, limiting unnecessary masking and avoiding cosmetic requirements that do not add value.",
    "keyNote": "**Key Note:&#x20;**&#x53;pecify surface texture based on function, and confirm that the selected manufacturing route can achieve it economically and repeatably. Design the complete finishing route, including cleaning, preparation, masking, coating, curing, handling and inspection.",
    "notes": "Finishing costs can be reduced by specifying only the performance required, designing for access, limiting unnecessary masking and avoiding cosmetic requirements that do not add value.\n\n**Key Note:&#x20;**&#x53;pecify surface texture based on function, and confirm that the selected manufacturing route can achieve it economically and repeatably. Design the complete finishing route, including cleaning, preparation, masking, coating, curing, handling and inspection.",
    "intro": "",
    "tips": [
      "Specify the finish by its functional purpose—corrosion resistance, wear, electrical performance, appearance or another need.",
      "Mark masking zones, electrical contact points and critical dimensions before coating or plating is planned.",
      "Design hollow parts and recesses so the chosen cleaning, coating and drainage process can reach and clear them.",
      "Confirm substrate preparation, coating thickness, curing conditions and inspection criteria with the finishing supplier."
    ],
    "references": [
      {
        "title": "Powder Coating Institute — Frequently asked questions",
        "url": "https://www.powdercoating.org/page/FAQ"
      },
      {
        "title": "Powder Coating Institute — What is powder coating?",
        "url": "https://www.powdercoating.org/general/custom.asp?page=WhatIsPC"
      }
    ]
  }
];
