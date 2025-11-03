// Demo accounts for presentation (no backend required)
export const DEMO_ACCOUNTS = {
  farmer: {
    email: 'farmer@krishiraksha.com',
    password: 'farmer123',
    role: 'farmer',
    user: {
      id: 'farmer001',
      name: 'Rajesh Kumar',
      email: 'farmer@krishiraksha.com',
      role: 'farmer',
      avatar: '👨‍🌾',
      phone: '+91 98765 43210',
      location: 'Punjab, India'
    }
  },
  distributor: {
    email: 'distributor@krishiraksha.com',
    password: 'distributor123',
    role: 'distributor',
    user: {
      id: 'dist001',
      name: 'Amit Sharma',
      email: 'distributor@krishiraksha.com',
      role: 'distributor',
      avatar: '🚚',
      phone: '+91 98765 43211',
      location: 'Delhi, India'
    }
  },
  retailer: {
    email: 'retailer@krishiraksha.com',
    password: 'retailer123',
    role: 'retailer',
    user: {
      id: 'retail001',
      name: 'Priya Patel',
      email: 'retailer@krishiraksha.com',
      role: 'retailer',
      avatar: '🏪',
      phone: '+91 98765 43212',
      location: 'Mumbai, India'
    }
  },
  consumer: {
    email: 'consumer@krishiraksha.com',
    password: 'consumer123',
    role: 'consumer',
    user: {
      id: 'consumer001',
      name: 'Arjun Mehta',
      email: 'consumer@krishiraksha.com',
      role: 'consumer',
      avatar: '🛒',
      phone: '+91 98765 43213',
      location: 'Bangalore, India'
    }
  },
  government: {
    email: 'government@krishiraksha.com',
    password: 'government123',
    role: 'government',
    user: {
      id: 'gov001',
      name: 'Dr. Suresh Verma',
      email: 'government@krishiraksha.com',
      role: 'government',
      avatar: '🏛️',
      phone: '+91 98765 43214',
      location: 'New Delhi, India'
    }
  }
}

// Helper function to authenticate demo user
export function authenticateDemo(email, password) {
  const account = Object.values(DEMO_ACCOUNTS).find(
    acc => acc.email === email && acc.password === password
  )
  
  if (account) {
    return {
      success: true,
      user: account.user,
      token: `demo-token-${account.role}-${Date.now()}`,
      role: account.role
    }
  }
  
  return {
    success: false,
    message: 'Invalid email or password'
  }
}

// Get demo credentials as text for display
export function getDemoCredentialsText() {
  return Object.entries(DEMO_ACCOUNTS).map(([role, account]) => 
    `${role.toUpperCase()}:\nEmail: ${account.email}\nPassword: ${account.password}`
  ).join('\n\n')
}

