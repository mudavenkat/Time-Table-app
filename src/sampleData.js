export const branches = [
  { id: "1", name: "Computer Science", department: "CSE", semester: 5 },
  { id: "2", name: "Mechanical Engineering", department: "ME", semester: 5 },
  { id: "3", name: "Electrical Engineering", department: "EE", semester: 5 },
  { id: "4", name: "Civil Engineering", department: "CE", semester: 5 },
  { id: "5", name: "Electronics & Communication", department: "ECE", semester: 5 }
];

export const faculty = [
  { id: "1", name: "Dr. Anil Kumar", department: "CSE", email: "anil.kumar@college.edu", phone: "9876543210" },
  { id: "2", name: "Prof. Priya Sharma", department: "CSE", email: "priya.sharma@college.edu", phone: "9876543211" },
  { id: "3", name: "Dr. Rajesh Singh", department: "ME", email: "rajesh.singh@college.edu", phone: "9876543212" },
  { id: "4", name: "Prof. Kavita Joshi", department: "ME", email: "kavita.joshi@college.edu", phone: "9876543213" },
  { id: "5", name: "Dr. Suresh Patel", department: "EE", email: "suresh.patel@college.edu", phone: "9876543214" },
  { id: "6", name: "Prof. Meena Gupta", department: "EE", email: "meena.gupta@college.edu", phone: "9876543215" },
  { id: "7", name: "Dr. Amit Verma", department: "CE", email: "amit.verma@college.edu", phone: "9876543216" },
  { id: "8", name: "Prof. Sunita Reddy", department: "CE", email: "sunita.reddy@college.edu", phone: "9876543217" },
  { id: "9", name: "Dr. Manoj Nair", department: "ECE", email: "manoj.nair@college.edu", phone: "9876543218" },
  { id: "10", name: "Prof. Neha Desai", department: "ECE", email: "neha.desai@college.edu", phone: "9876543219" }
];

export const subjects = [
  { id: "1", name: "Data Structures", code: "CS201", credits: 4 },
  { id: "2", name: "Algorithms", code: "CS202", credits: 4 },
  { id: "3", name: "Operating Systems", code: "CS203", credits: 4 },
  { id: "4", name: "Database Systems", code: "CS204", credits: 4 },
  { id: "5", name: "Thermodynamics", code: "ME201", credits: 4 },
  { id: "6", name: "Fluid Mechanics", code: "ME202", credits: 4 }
];

export const timeSlots = [
  { id: "1", startTime: "09:00", endTime: "10:00", duration: 60 },
  { id: "2", startTime: "10:00", endTime: "11:00", duration: 60 },
  { id: "3", startTime: "11:00", endTime: "12:00", duration: 60 },
  { id: "4", startTime: "12:00", endTime: "13:00", duration: 60 },
  { id: "5", startTime: "13:00", endTime: "14:00", duration: 60 },
  { id: "6", startTime: "14:00", endTime: "15:00", duration: 60 },
  { id: "7", startTime: "15:00", endTime: "16:00", duration: 60 },
  { id: "8", startTime: "16:00", endTime: "17:00", duration: 60 },
  { id: "9", startTime: "17:00", endTime: "18:00", duration: 60 },
];

export const timetable = [
  {
    branchId: 1,
    semester: 5,
    days: [
      {
        day: "Monday",
        periods: [
          { time: "09:00-10:00", subject: "Data Structures", facultyId: 1 },
          { time: "10:00-11:00", subject: "Algorithms", facultyId: 2 }
        ]
      },
      {
        day: "Tuesday",
        periods: [
          { time: "09:00-10:00", subject: "Operating Systems", facultyId: 1 },
          { time: "10:00-11:00", subject: "Database Systems", facultyId: 2 }
        ]
      },
      {
        day: "Wednesday",
        periods: [
          { time: "09:00-10:00", subject: "Computer Networks", facultyId: 1 },
          { time: "10:00-11:00", subject: "Software Engineering", facultyId: 2 }
        ]
      },
      {
        day: "Thursday",
        periods: [
          { time: "09:00-10:00", subject: "Web Technologies", facultyId: 1 },
          { time: "10:00-11:00", subject: "Artificial Intelligence", facultyId: 2 }
        ]
      },
      {
        day: "Friday",
        periods: [
          { time: "09:00-10:00", subject: "Machine Learning", facultyId: 1 },
          { time: "10:00-11:00", subject: "Compiler Design", facultyId: 2 }
        ]
      },
      {
        day: "Saturday",
        periods: [
          { time: "09:00-10:00", subject: "Project Work", facultyId: 1 },
          { time: "10:00-11:00", subject: "Seminar", facultyId: 2 }
        ]
      }
    ]
  },
  {
    branchId: 2,
    semester: 5,
    days: [
      {
        day: "Monday",
        periods: [
          { time: "09:00-10:00", subject: "Thermodynamics", facultyId: 3 },
          { time: "10:00-11:00", subject: "Fluid Mechanics", facultyId: 4 }
        ]
      },
      {
        day: "Tuesday",
        periods: [
          { time: "09:00-10:00", subject: "Machine Design", facultyId: 3 },
          { time: "10:00-11:00", subject: "Heat Transfer", facultyId: 4 }
        ]
      },
      {
        day: "Wednesday",
        periods: [
          { time: "09:00-10:00", subject: "Manufacturing Process", facultyId: 3 },
          { time: "10:00-11:00", subject: "Dynamics of Machines", facultyId: 4 }
        ]
      },
      {
        day: "Thursday",
        periods: [
          { time: "09:00-10:00", subject: "Automobile Engineering", facultyId: 3 },
          { time: "10:00-11:00", subject: "Industrial Engineering", facultyId: 4 }
        ]
      },
      {
        day: "Friday",
        periods: [
          { time: "09:00-10:00", subject: "Robotics", facultyId: 3 },
          { time: "10:00-11:00", subject: "CAD/CAM", facultyId: 4 }
        ]
      },
      {
        day: "Saturday",
        periods: [
          { time: "09:00-10:00", subject: "Workshop", facultyId: 3 },
          { time: "10:00-11:00", subject: "Seminar", facultyId: 4 }
        ]
      }
    ]
  },
  {
    branchId: 3,
    semester: 5,
    days: [
      {
        day: "Monday",
        periods: [
          { time: "09:00-10:00", subject: "Power Systems", facultyId: 5 },
          { time: "10:00-11:00", subject: "Electrical Machines", facultyId: 6 }
        ]
      },
      {
        day: "Tuesday",
        periods: [
          { time: "09:00-10:00", subject: "Control Systems", facultyId: 5 },
          { time: "10:00-11:00", subject: "Microprocessors", facultyId: 6 }
        ]
      },
      {
        day: "Wednesday",
        periods: [
          { time: "09:00-10:00", subject: "Power Electronics", facultyId: 5 },
          { time: "10:00-11:00", subject: "Signals & Systems", facultyId: 6 }
        ]
      },
      {
        day: "Thursday",
        periods: [
          { time: "09:00-10:00", subject: "Electrical Measurements", facultyId: 5 },
          { time: "10:00-11:00", subject: "Renewable Energy", facultyId: 6 }
        ]
      },
      {
        day: "Friday",
        periods: [
          { time: "09:00-10:00", subject: "Switchgear & Protection", facultyId: 5 },
          { time: "10:00-11:00", subject: "High Voltage Engg.", facultyId: 6 }
        ]
      },
      {
        day: "Saturday",
        periods: [
          { time: "09:00-10:00", subject: "Lab Work", facultyId: 5 },
          { time: "10:00-11:00", subject: "Seminar", facultyId: 6 }
        ]
      }
    ]
  },
  {
    branchId: 4,
    semester: 5,
    days: [
      {
        day: "Monday",
        periods: [
          { time: "09:00-10:00", subject: "Structural Analysis", facultyId: 7 },
          { time: "10:00-11:00", subject: "Concrete Technology", facultyId: 8 }
        ]
      },
      {
        day: "Tuesday",
        periods: [
          { time: "09:00-10:00", subject: "Geotechnical Engg.", facultyId: 7 },
          { time: "10:00-11:00", subject: "Transportation Engg.", facultyId: 8 }
        ]
      },
      {
        day: "Wednesday",
        periods: [
          { time: "09:00-10:00", subject: "Environmental Engg.", facultyId: 7 },
          { time: "10:00-11:00", subject: "Hydraulics", facultyId: 8 }
        ]
      },
      {
        day: "Thursday",
        periods: [
          { time: "09:00-10:00", subject: "Surveying", facultyId: 7 },
          { time: "10:00-11:00", subject: "Building Planning", facultyId: 8 }
        ]
      },
      {
        day: "Friday",
        periods: [
          { time: "09:00-10:00", subject: "Construction Mgmt.", facultyId: 7 },
          { time: "10:00-11:00", subject: "Design of Structures", facultyId: 8 }
        ]
      },
      {
        day: "Saturday",
        periods: [
          { time: "09:00-10:00", subject: "Lab Work", facultyId: 7 },
          { time: "10:00-11:00", subject: "Seminar", facultyId: 8 }
        ]
      }
    ]
  },
  {
    branchId: 5,
    semester: 5,
    days: [
      {
        day: "Monday",
        periods: [
          { time: "09:00-10:00", subject: "Analog Circuits", facultyId: 9 },
          { time: "10:00-11:00", subject: "Digital Electronics", facultyId: 10 }
        ]
      },
      {
        day: "Tuesday",
        periods: [
          { time: "09:00-10:00", subject: "Signals & Systems", facultyId: 9 },
          { time: "10:00-11:00", subject: "Microprocessors", facultyId: 10 }
        ]
      },
      {
        day: "Wednesday",
        periods: [
          { time: "09:00-10:00", subject: "Communication Systems", facultyId: 9 },
          { time: "10:00-11:00", subject: "Electromagnetics", facultyId: 10 }
        ]
      },
      {
        day: "Thursday",
        periods: [
          { time: "09:00-10:00", subject: "VLSI Design", facultyId: 9 },
          { time: "10:00-11:00", subject: "Embedded Systems", facultyId: 10 }
        ]
      },
      {
        day: "Friday",
        periods: [
          { time: "09:00-10:00", subject: "Wireless Communication", facultyId: 9 },
          { time: "10:00-11:00", subject: "Optical Fiber Comm.", facultyId: 10 }
        ]
      },
      {
        day: "Saturday",
        periods: [
          { time: "09:00-10:00", subject: "Lab Work", facultyId: 9 },
          { time: "10:00-11:00", subject: "Seminar", facultyId: 10 }
        ]
      }
    ]
  }
];

export const timetableEntries = [
  {
    id: "1",
    branchId: "1",
    facultyId: "1",
    subjectId: "1",
    timeSlotId: "1",
    day: "Monday",
    roomNumber: "A101",
    type: "lecture"
  },
  {
    id: "2",
    branchId: "1",
    facultyId: "2",
    subjectId: "2",
    timeSlotId: "2",
    day: "Monday",
    roomNumber: "A102",
    type: "lecture"
  },
  {
    id: "3",
    branchId: "1",
    facultyId: "1",
    subjectId: "3",
    timeSlotId: "1",
    day: "Tuesday",
    roomNumber: "A101",
    type: "lecture"
  },
  {
    id: "4",
    branchId: "2",
    facultyId: "3",
    subjectId: "5",
    timeSlotId: "1",
    day: "Monday",
    roomNumber: "B201",
    type: "lecture"
  },
  {
    id: "5",
    branchId: "2",
    facultyId: "4",
    subjectId: "6",
    timeSlotId: "2",
    day: "Monday",
    roomNumber: "B202",
  }]