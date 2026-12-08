/* Learning strands supplied as the initial site taxonomy. These are not presented as official City & Guilds unit titles. */
window.PMT_DATA = {
 levels:["Foundation Knowledge – Very Simple","Basic Knowledge","Standard Knowledge","Mastered Knowledge – Very Challenging"],
 units:[
 "Working Within the Engineering and Manufacturing Sectors","Engineering and Manufacturing: Past, Present and Future","Engineering Representations","Essential Mathematics for Engineering and Manufacturing","Essential Science for Engineering","Materials and Their Properties","Mechanical Principles","Electrical and Electronic Principles","Mechatronics","Engineering and Manufacturing Control Systems","Quality Management","Health and Safety Principles","Business, Commercial and Financial Awareness","Professional Responsibilities, Attitudes and Behaviours","Stock and Asset Management","Continuous Improvement","Project and Programme Management"
 ],
 questions:[
 {id:'q001',unit:0,level:0,type:'mcq',q:'Which document sets out the agreed requirements that a design must meet?',a:['Design specification','Maintenance log','Delivery note','Timesheet'],correct:0,why:'A design specification records the required functions, constraints and performance criteria.',status:'verified'},
 {id:'q002',unit:2,level:0,type:'mcq',q:'Which view normally shows the front, plan and side of a component?',a:['Orthographic projection','Exploded view','Flow chart','Perspective sketch'],correct:0,why:'Orthographic projection uses separate 2D views to communicate the shape and dimensions accurately.',status:'verified'},
 {id:'q003',unit:3,level:1,type:'mcq',q:'A force of 120 N acts over an area of 0.006 m². What pressure is produced?',a:['20 Pa','200 Pa','2,000 Pa','20,000 Pa'],correct:3,why:'Pressure = force ÷ area = 120 ÷ 0.006 = 20,000 Pa.',status:'verified'},
 {id:'q004',unit:5,level:1,type:'mcq',q:'Which property describes a material’s resistance to indentation?',a:['Ductility','Hardness','Toughness','Conductivity'],correct:1,why:'Hardness is resistance to local plastic deformation, commonly assessed by indentation tests.',status:'verified'},
 {id:'q005',unit:6,level:2,type:'mcq',q:'A 30-tooth gear drives a 90-tooth gear. If the input speed is 600 rpm, what is the ideal output speed?',a:['1,800 rpm','600 rpm','200 rpm','90 rpm'],correct:2,why:'Output speed = input speed × driver teeth ÷ driven teeth = 600 × 30 ÷ 90 = 200 rpm.',status:'verified'},
 {id:'q006',unit:6,level:3,type:'mcq',q:'A shaft transmits 4.5 kW at 1,500 rpm. Which expression gives its torque before rounding?',a:['P × ω','P ÷ ω','ω ÷ P','P × 60'],correct:1,why:'Mechanical power P = torque T × angular speed ω, therefore T = P ÷ ω. Convert rpm to rad/s first.',status:'verified'},
 {id:'q007',unit:10,level:1,type:'mcq',q:'What is the main purpose of a calibration record?',a:['To prove equipment was painted','To provide traceability of measurement accuracy','To list staff holidays','To calculate machine energy use'],correct:1,why:'Calibration records provide evidence of measurement traceability and the instrument’s status.',status:'verified'},
 {id:'q008',unit:11,level:0,type:'mcq',q:'What should be completed before starting an unfamiliar workshop task?',a:['A risk assessment or task-specific safety check','A sales invoice','A stock valuation','A marketing plan'],correct:0,why:'Hazards and controls should be considered before work begins, following local procedures and supervision.',status:'verified'},
 {id:'q009',unit:15,level:2,type:'mcq',q:'In a continuous-improvement cycle, what follows checking whether a change achieved its intended result?',a:['Ignore the evidence','Act to standardise or adjust the change','Delete the records','Restart production without review'],correct:1,why:'In Plan–Do–Check–Act, the Act stage standardises successful changes or makes further adjustments.',status:'verified'},
 {id:'q010',unit:16,level:1,type:'mcq',q:'What is a key purpose of a project risk register?',a:['Record identified risks, impact and planned responses','Replace the project schedule','Store only supplier invoices','Record machine serial numbers only'],correct:0,why:'A risk register supports active monitoring and management of project uncertainties.',status:'verified'},
 {id:'q011',unit:7,level:1,type:'mcq',q:'In a simple series circuit, which quantity is the same through every component?',a:['Voltage','Resistance','Current','Power'],correct:2,why:'A series circuit has one path, so the same current passes through each component.',status:'verified'},
 {id:'q012',unit:8,level:2,type:'mcq',q:'What does a sensor do in a mechatronic system?',a:['Converts a measured physical condition into a usable signal','Stores all mechanical energy','Only increases supply voltage','Replaces the controller'],correct:0,why:'A sensor detects a physical variable and provides a signal for monitoring or control.',status:'verified'},
 {id:'q013',unit:4,level:1,type:'mcq',q:'Which law links voltage, current and resistance in an ohmic conductor at constant conditions?',a:['Hooke’s law','Ohm’s law','Newton’s second law','Boyle’s law'],correct:1,why:'Ohm’s law is V = I × R.',status:'verified'},
 {id:'q014',unit:12,level:2,type:'mcq',q:'A design change reduces material cost but increases assembly time. What should the engineer do first?',a:['Approve immediately','Compare whole-life and customer requirements using evidence','Ignore assembly time','Remove the design specification'],correct:1,why:'Trade-offs should be evaluated against the full specification, lifecycle impacts and stakeholder needs.',status:'verified'},
 {id:'q015',unit:14,level:0,type:'mcq',q:'What is the purpose of a bill of materials (BoM)?',a:['List components and material quantities needed for an assembly','Record employee appraisals','Show only finished-product prices','Replace an engineering drawing'],correct:0,why:'A BoM identifies the parts, materials and quantities required to make an assembly.',status:'verified'},
 {id:'q016',unit:13,level:1,type:'mcq',q:'Which behaviour best demonstrates professional engineering communication?',a:['Use clear, factual records and raise concerns promptly','Hide errors until the project ends','Use unexplained abbreviations with every audience','Change data to fit a preferred outcome'],correct:0,why:'Professional communication is clear, accurate, timely and appropriate to its audience.',status:'verified'}
 ],
 cards:[
 {id:'c1',unit:3,level:0,front:'What is the SI unit of force?',back:'Newton (N). One newton accelerates 1 kg at 1 m/s².'},
 {id:'c2',unit:3,level:1,front:'State the pressure equation.',back:'Pressure = force ÷ area; p = F/A. Unit: pascal (Pa).'},
 {id:'c3',unit:6,level:1,front:'What is the purpose of a flywheel?',back:'It stores rotational kinetic energy and helps smooth speed fluctuations.'},
 {id:'c4',unit:5,level:1,front:'Define ductility.',back:'A material’s ability to plastically deform in tension and be drawn into wire.'},
 {id:'c5',unit:2,level:0,front:'What does an isometric drawing show?',back:'A 3D pictorial view with three principal axes equally spaced, commonly 120° apart.'},
 {id:'c6',unit:6,level:2,front:'Formula: mechanical power in rotation?',back:'P = Tω. P in watts, T in N·m, ω in rad/s.'},
 {id:'c7',unit:7,level:1,front:'State Ohm’s law.',back:'V = IR. Voltage (V), current (A), resistance (Ω).'},
 {id:'c8',unit:10,level:1,front:'What is calibration?',back:'Comparing an instrument with a traceable reference to establish measurement error.'},
 {id:'c9',unit:15,level:0,front:'What does PDCA stand for?',back:'Plan, Do, Check, Act — a continuous-improvement cycle.'},
 {id:'c10',unit:11,level:0,front:'What is a hazard?',back:'Something with the potential to cause harm.'},
 {id:'c11',unit:5,level:2,front:'What is toughness?',back:'Ability to absorb energy and plastically deform before fracture.'},
 {id:'c12',unit:6,level:3,front:'Torque from power and angular speed?',back:'T = P/ω. Convert rotational speed to rad/s before calculating.'}
 ],
 formulas:[
 {name:'Pressure',eq:'p = F / A',symbols:'p = pressure (Pa); F = force (N); A = area (m²)',example:'F = 120 N; A = 0.006 m². p = 120 / 0.006 = 20,000 Pa.'},
 {name:'Ohm’s law',eq:'V = I R',symbols:'V = voltage (V); I = current (A); R = resistance (Ω)',example:'I = 2 A; R = 6 Ω. V = 2 × 6 = 12 V.'},
 {name:'Mechanical power (linear)',eq:'P = F v',symbols:'P = power (W); F = force (N); v = velocity (m/s)',example:'F = 50 N; v = 3 m/s. P = 50 × 3 = 150 W.'},
 {name:'Rotational power',eq:'P = T ω',symbols:'P = power (W); T = torque (N·m); ω = angular speed (rad/s)',example:'T = 10 N·m; ω = 20 rad/s. P = 200 W.'},
 {name:'Density',eq:'ρ = m / V',symbols:'ρ = density (kg/m³); m = mass (kg); V = volume (m³)',example:'m = 7.8 kg; V = 0.001 m³. ρ = 7,800 kg/m³.'},
 {name:'Gear speed ratio',eq:'n₂ = n₁ × z₁ / z₂',symbols:'n = rotational speed (rpm); z = number of teeth; 1 = driver; 2 = driven',example:'n₁ = 600 rpm; z₁ = 30; z₂ = 90. n₂ = 200 rpm.'}
 ]
};
