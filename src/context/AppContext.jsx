import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  user: {
    userId: '1',
    email: 'user@example.com',
    subscriptionTier: 'free',
    createdAt: new Date().toISOString(),
  },
  currentIdea: null,
  ideas: [],
  mvps: [],
  painPoints: [],
  launchPlans: [],
  validationTests: [],
};

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CURRENT_IDEA':
      return { ...state, currentIdea: action.payload };
    case 'ADD_IDEA':
      return { 
        ...state, 
        ideas: [...state.ideas, action.payload],
        currentIdea: action.payload 
      };
    case 'ADD_MVP':
      return { ...state, mvps: [...state.mvps, action.payload] };
    case 'ADD_PAIN_POINTS':
      return { ...state, painPoints: [...state.painPoints, ...action.payload] };
    case 'ADD_LAUNCH_PLAN':
      return { ...state, launchPlans: [...state.launchPlans, action.payload] };
    case 'ADD_VALIDATION_TEST':
      return { ...state, validationTests: [...state.validationTests, action.payload] };
    case 'UPDATE_SUBSCRIPTION':
      return { 
        ...state, 
        user: { ...state.user, subscriptionTier: action.payload } 
      };
    case 'LOAD_STATE':
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('ignite-launch-state');
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        dispatch({ type: 'LOAD_STATE', payload: parsedState });
      } catch (error) {
        console.error('Error loading saved state:', error);
      }
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('ignite-launch-state', JSON.stringify(state));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};