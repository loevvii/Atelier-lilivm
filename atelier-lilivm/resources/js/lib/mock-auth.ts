import type {
    Customer,
    CustomerProfileValues,
    MockAuthFailure,
    MockAuthField,
    MockAuthResult,
    RegistrationValues,
} from '@/types';

/**
 * Temporary frontend-only authentication for the portfolio demo.
 *
 * Passwords are stored as salted PBKDF2 hashes, never plaintext, but this is
 * NOT secure production authentication. Accounts and the session live in
 * localStorage and can be inspected or modified by the customer. Replace this
 * adapter with Laravel Sanctum API requests in a later phase.
 */

const ACCOUNTS_STORAGE_KEY = 'atelier-lilivm:auth-accounts';
const SESSION_STORAGE_KEY = 'atelier-lilivm:auth-session';
const PASSWORD_ITERATIONS = 100_000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const contactPattern = /^[+()\d\s-]{7,20}$/;

type MockAccountRecord = {
    id: string;
    name: string;
    email: string;
    contactNumber: string;
    salt: string;
    passwordHash: string;
};

function fail(error: string, field?: MockAuthField): MockAuthFailure {
    return { error, field };
}

function normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
}

function bytesToHex(bytes: Uint8Array): string {
    return Array.from(bytes, (byte) =>
        byte.toString(16).padStart(2, '0'),
    ).join('');
}

function hexToBytes(hex: string): Uint8Array<ArrayBuffer> {
    const bytes = new Uint8Array(new ArrayBuffer(hex.length / 2));

    for (let index = 0; index < bytes.length; index += 1) {
        bytes[index] = Number.parseInt(
            hex.slice(index * 2, index * 2 + 2),
            16,
        );
    }

    return bytes;
}

function randomHex(length: number): string {
    const webCrypto = globalThis.crypto;

    if (!webCrypto?.getRandomValues) {
        throw new Error(
            'Secure random values are unavailable in this browser.',
        );
    }

    const bytes = new Uint8Array(length);
    webCrypto.getRandomValues(bytes);

    return bytesToHex(bytes);
}

function generateId(): string {
    const webCrypto = globalThis.crypto;

    if (typeof webCrypto?.randomUUID === 'function') {
        return webCrypto.randomUUID();
    }

    return `customer_${Date.now().toString(36)}${Math.random()
        .toString(36)
        .slice(2, 10)}`;
}

async function derivePasswordHash(
    password: string,
    saltHex: string,
): Promise<string> {
    const webCrypto = globalThis.crypto;

    if (!webCrypto?.subtle) {
        throw new Error(
            'Secure password hashing is unavailable in this browser.',
        );
    }

    const encoder = new TextEncoder();
    const keyMaterial = await webCrypto.subtle.importKey(
        'raw',
        encoder.encode(password),
        { name: 'PBKDF2' },
        false,
        ['deriveBits'],
    );
    const bits = await webCrypto.subtle.deriveBits(
        {
            name: 'PBKDF2',
            salt: hexToBytes(saltHex),
            iterations: PASSWORD_ITERATIONS,
            hash: 'SHA-256',
        },
        keyMaterial,
        256,
    );

    return bytesToHex(new Uint8Array(bits));
}

function normalizeAccount(value: unknown): MockAccountRecord | null {
    if (typeof value !== 'object' || value === null) {
        return null;
    }

    const account = value as Partial<MockAccountRecord>;

    if (
        typeof account.id !== 'string' ||
        typeof account.name !== 'string' ||
        typeof account.email !== 'string' ||
        typeof account.salt !== 'string' ||
        typeof account.passwordHash !== 'string'
    ) {
        return null;
    }

    return {
        id: account.id,
        name: account.name,
        email: normalizeEmail(account.email),
        contactNumber:
            typeof account.contactNumber === 'string'
                ? account.contactNumber
                : '',
        salt: account.salt,
        passwordHash: account.passwordHash,
    };
}

function readAccounts(): MockAccountRecord[] {
    if (typeof window === 'undefined') {
        return [];
    }

    try {
        const raw = window.localStorage.getItem(ACCOUNTS_STORAGE_KEY);

        if (!raw) {
            return [];
        }

        const parsed: unknown = JSON.parse(raw);

        if (!Array.isArray(parsed)) {
            return [];
        }

        return parsed
            .map(normalizeAccount)
            .filter((account): account is MockAccountRecord => account !== null);
    } catch {
        return [];
    }
}

function persistAccounts(accounts: MockAccountRecord[]): boolean {
    if (typeof window === 'undefined') {
        return false;
    }

    try {
        window.localStorage.setItem(
            ACCOUNTS_STORAGE_KEY,
            JSON.stringify(accounts),
        );

        return true;
    } catch {
        return false;
    }
}

function readSessionId(): string | null {
    if (typeof window === 'undefined') {
        return null;
    }

    try {
        return window.localStorage.getItem(SESSION_STORAGE_KEY);
    } catch {
        return null;
    }
}

function writeSession(customerId: string): boolean {
    if (typeof window === 'undefined') {
        return false;
    }

    try {
        window.localStorage.setItem(SESSION_STORAGE_KEY, customerId);

        return true;
    } catch {
        return false;
    }
}

function clearSession(): void {
    if (typeof window === 'undefined') {
        return;
    }

    try {
        window.localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
        // The in-memory customer is still cleared by the provider.
    }
}

function toCustomer(account: MockAccountRecord): Customer {
    const contactNumber = account.contactNumber.trim();

    return {
        id: account.id,
        name: account.name,
        email: account.email,
        ...(contactNumber !== '' ? { contactNumber } : {}),
    };
}

export function getCurrentCustomer(): Customer | null {
    const customerId = readSessionId();

    if (!customerId) {
        return null;
    }

    const account = readAccounts().find(
        (candidate) => candidate.id === customerId,
    );

    if (!account) {
        clearSession();

        return null;
    }

    return toCustomer(account);
}

export async function register(
    values: RegistrationValues,
): Promise<MockAuthResult> {
    const name = values.name.trim();
    const email = normalizeEmail(values.email);

    if (name.length < 2 || name.length > 100) {
        return fail(
            'Full name must be between 2 and 100 characters.',
            'name',
        );
    }

    if (!emailPattern.test(email)) {
        return fail('Please enter a valid email address.', 'email');
    }

    if (values.password.length < 8) {
        return fail(
            'Password must be at least 8 characters.',
            'password',
        );
    }

    const accounts = readAccounts();

    if (accounts.some((account) => account.email === email)) {
        return fail(
            'An account with this email already exists.',
            'email',
        );
    }

    let salt: string;
    let passwordHash: string;

    try {
        salt = randomHex(16);
        passwordHash = await derivePasswordHash(values.password, salt);
    } catch {
        return fail(
            'Secure password hashing is unavailable in this browser. Please use a modern browser over HTTPS.',
        );
    }

    const account: MockAccountRecord = {
        id: generateId(),
        name,
        email,
        contactNumber: '',
        salt,
        passwordHash,
    };

    if (!persistAccounts([...accounts, account])) {
        return fail(
            'We could not save your account on this device. Please check your browser storage settings and try again.',
        );
    }

    if (!writeSession(account.id)) {
        return fail(
            'Your account was created, but we could not start a session. Please sign in.',
        );
    }

    return { customer: toCustomer(account) };
}

export async function login(
    email: string,
    password: string,
): Promise<MockAuthResult> {
    const normalizedEmail = normalizeEmail(email);

    if (normalizedEmail === '' || password === '') {
        return fail('Email or password is incorrect.');
    }

    const account = readAccounts().find(
        (candidate) => candidate.email === normalizedEmail,
    );

    if (!account) {
        return fail('Email or password is incorrect.');
    }

    let passwordHash: string;

    try {
        passwordHash = await derivePasswordHash(password, account.salt);
    } catch {
        return fail(
            'Secure password hashing is unavailable in this browser. Please use a modern browser over HTTPS.',
        );
    }

    if (passwordHash !== account.passwordHash) {
        return fail('Email or password is incorrect.');
    }

    if (!writeSession(account.id)) {
        return fail(
            'We could not start your session on this device. Please check your browser storage settings and try again.',
        );
    }

    return { customer: toCustomer(account) };
}

export function logout(): void {
    clearSession();
}

export async function updateProfile(
    customerId: string,
    values: CustomerProfileValues,
): Promise<MockAuthResult> {
    const name = values.name.trim();
    const email = normalizeEmail(values.email);
    const contactNumber = values.contactNumber.trim();

    if (name.length < 2 || name.length > 100) {
        return fail(
            'Full name must be between 2 and 100 characters.',
            'name',
        );
    }

    if (!emailPattern.test(email)) {
        return fail('Please enter a valid email address.', 'email');
    }

    if (contactNumber !== '' && !contactPattern.test(contactNumber)) {
        return fail(
            'Use 7–20 digits; spaces, +, - and parentheses are allowed.',
            'contactNumber',
        );
    }

    const accounts = readAccounts();
    const accountIndex = accounts.findIndex(
        (account) => account.id === customerId,
    );

    if (accountIndex === -1) {
        return fail('Your session has expired. Please sign in again.');
    }

    if (
        accounts.some(
            (account) =>
                account.id !== customerId && account.email === email,
        )
    ) {
        return fail(
            'An account with this email already exists.',
            'email',
        );
    }

    const updatedAccount: MockAccountRecord = {
        ...accounts[accountIndex],
        name,
        email,
        contactNumber,
    };
    accounts[accountIndex] = updatedAccount;

    if (!persistAccounts(accounts)) {
        return fail(
            'We could not save your changes on this device. Please try again.',
        );
    }

    return { customer: toCustomer(updatedAccount) };
}
