export const getUserData = async (token: string) => {
  const response = await fetch('https://sih-2025-backend-sandy.vercel.app/api/auth/get-user', {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  return response.json();
};
export const loginUser = async (aadhaarNumber: string, password: string) => {
  const response = await fetch('https://sih-2025-backend-sandy.vercel.app/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ AadhaarNumber: aadhaarNumber, password }),
  });
  return response.json();
};
// utils/api.ts

export const registerUser = async (userData: any) => {
  const response = await fetch('https://sih-2025-backend-sandy.vercel.app/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  return response.json();
};

// Add more API functions here as needed.