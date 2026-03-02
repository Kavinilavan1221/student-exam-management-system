let projects = [
  {
    id: 1,
    title: "Web Development Fundamentals",
    subject: "Web Development",
    score: 85,
    date: "2026-01-15",
    description: "Basic HTML, CSS, and JavaScript concepts"
  },
  {
    id: 2,
    title: "Database Design",
    subject: "Database",
    score: 92,
    date: "2026-01-20",
    description: "Relational database design and SQL queries"
  },
  {
    id: 3,
    title: "Data Structures",
    subject: "Algorithms",
    score: 78,
    date: "2026-01-25",
    description: "Arrays, linked lists, and tree structures"
  }
];

let nextId = 4;

export const getAll = () => projects;

export const getById = (id) => {
  return projects.find(p => p.id === parseInt(id));
};

export const create = (data) => {
  const newProject = {
    id: nextId++,
    ...data
  };
  projects.push(newProject);
  return newProject;
};

export const update = (id, data) => {
  const index = projects.findIndex(p => p.id === parseInt(id));
  if (index === -1) return null;
  
  projects[index] = {
    ...projects[index],
    ...data,
    id: parseInt(id)
  };
  return projects[index];
};

export const remove = (id) => {
  const index = projects.findIndex(p => p.id === parseInt(id));
  if (index === -1) return null;
  
  const removed = projects[index];
  projects.splice(index, 1);
  return removed;
};
