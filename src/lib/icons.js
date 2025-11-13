import React from 'react';
import {
  Home,
  ShoppingBag,
  Utensils,
  Car,
  Heart,
  BookOpen,
  Briefcase,
  Gift,
  Calendar,
  MoreVertical,
} from 'lucide-react';

// --- MOCK ICONS ---
export const categoryIcons = {
  Salary: <Briefcase className="h-5 w-5" />,
  Freelance: <BookOpen className="h-5 w-5" />,
  Food: <Utensils className="h-5 w-5" />,
  Rent: <Home className="h-5 w-5" />,
  Transport: <Car className="h-5 w-5" />,
  Shopping: <ShoppingBag className="h-5 w-5" />,
  Health: <Heart className="h-5 w-5" />,
  Gifts: <Gift className="h-5 w-5" />,
  Subscriptions: <Calendar className="h-5 w-5" />,
  Other: <MoreVertical className="h-5 w-5" />,
};

export const getCategoryIcon = (category) => {
  return categoryIcons[category] || <MoreVertical className="h-5 w-5" />;
};
