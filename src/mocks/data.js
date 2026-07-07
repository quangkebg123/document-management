export const screens = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  code: `SCR${i + 1}`,
  title: `Screen ${i + 1}`,
  category: i % 2 ? "Admin" : "System",
  status: i % 3 ? "ACTIVE" : "INACTIVE",
}));
