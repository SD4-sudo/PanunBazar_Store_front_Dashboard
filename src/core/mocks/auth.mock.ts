// This simulates the JSON response you will eventually get from your PostgreSQL/Prisma backend
export const MOCK_USER_PROFILE = {
  id: 'usr_12345',
  firstName: 'Adnan',
  lastName: 'Sofi',
  email: 'admin@panunbazar.com',
  role: 'SuperAdmin',
  avatarInitials: 'AD',
};

// We can also move your mock stores here to keep the components completely clean!
export const MOCK_USER_STORES = [
  { id: 'store-1', name: 'Shaheen Developers', role: 'Owner', status: 'Active', orders: 142 },
  { id: 'store-2', name: 'Drone Parts Hub', role: 'Admin', status: 'Active', orders: 89 },
  { id: 'store-3', name: 'Local Catering Co.', role: 'Editor', status: 'Inactive', orders: 0 },
];