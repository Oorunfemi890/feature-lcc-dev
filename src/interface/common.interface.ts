import  { ReactNode } from 'react'

export interface BaseModalProps  {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export interface CommonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface MemberData {
  [key: string]: string | string[] | number | boolean; 
}

export interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  dateOfBirth: string;
  maritalStatus: string;
  occupation: string;
  emergencyContact: string;
  emergencyPhone: string;
  interests: string[];
  previousChurch: string;
  baptized: string;
  howHeard: string;
}