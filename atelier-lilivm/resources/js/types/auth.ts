export type User = {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type Auth = {
    user: User;
};

export type Customer = {
    id: string;
    name: string;
    email: string;
    contactNumber?: string;
};

export type LoginValues = {
    email: string;
    password: string;
};

export type RegistrationValues = {
    name: string;
    email: string;
    password: string;
};

export type CustomerProfileValues = {
    name: string;
    email: string;
    contactNumber: string;
};

export type MockAuthField = 'name' | 'email' | 'password' | 'contactNumber';

export type MockAuthFailure = {
    error: string;
    field?: MockAuthField;
};

export type MockAuthResult = { customer: Customer } | MockAuthFailure;
